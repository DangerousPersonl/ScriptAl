from fastapi import APIRouter, HTTPException
from typing import Dict, Any
import json
from app.models.schemas import (
    ChatRequest,
    ChatResponse,
    PromptTemplateRequest,
    PromptTemplateResponse,
    HealthResponse,
    TitleGenerationRequest,
    TitleGenerationResponse,
    GeneratedTitle,
    ChatMessage,
    MessageRole,
)
from app.services.llm_service import chat_completion, LLMServiceFactory
from app.prompts.templates import prompt_manager
from app import __version__

router = APIRouter(prefix="/api/v1", tags=["v1"])


@router.get("/health", response_model=HealthResponse)
async def health_check():
    """健康检查接口"""
    return HealthResponse(status="ok", version=__version__)


@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    """聊天接口"""
    try:
        return await chat_completion(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/titles/generate", response_model=TitleGenerationResponse)
async def generate_titles(request: TitleGenerationRequest):
    """生成爆款标题接口"""
    try:
        # 选择模板
        template_name = "xiaohongshu_title" if request.platform == "xiaohongshu" else "viral_title_generator"
        
        # 渲染Prompt
        rendered_prompt = prompt_manager.render_template(
            template_name,
            {
                "keywords": request.keywords,
                "platform": request.platform,
                "count": str(request.count),
            }
        )
        
        # 构建聊天消息
        messages = [
            ChatMessage(role=MessageRole.USER, content=rendered_prompt)
        ]
        
        # 获取LLM服务
        service = LLMServiceFactory.get_service(request.provider)
        
        # 调用LLM
        chat_req = ChatRequest(messages=messages, provider=request.provider, temperature=0.9)
        response = await chat_completion(chat_req)
        
        # 解析JSON响应
        try:
            # 清理响应内容（有时LLM会包裹markdown代码块）
            content = response.content.strip()
            if content.startswith("```json"):
                content = content[7:]
            if content.startswith("```"):
                content = content[3:]
            if content.endswith("```"):
                content = content[:-3]
            
            result = json.loads(content.strip())
            
            # 标准化标题数据
            titles = []
            for item in result.get("titles", []):
                if isinstance(item, str):
                    titles.append(GeneratedTitle(text=item, score=0.8))
                elif isinstance(item, dict):
                    titles.append(GeneratedTitle(
                        text=item.get("text", ""),
                        score=item.get("score", 0.8),
                        reason=item.get("reason")
                    ))
            
            return TitleGenerationResponse(
                success=True,
                titles=titles,
                platform=request.platform,
                model=response.model,
                provider=response.provider,
                usage=response.usage
            )
        except json.JSONDecodeError:
            # 如果解析失败，尝试创建简单的标题
            fallback_titles = [GeneratedTitle(text=response.content[:30], score=0.7)]
            return TitleGenerationResponse(
                success=True,
                titles=fallback_titles,
                platform=request.platform,
                model=response.model,
                provider=response.provider
            )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/prompt/render", response_model=PromptTemplateResponse)
async def render_prompt(request: PromptTemplateRequest):
    """渲染Prompt模板"""
    try:
        rendered = prompt_manager.render_template(
            request.template_name,
            request.variables
        )
        return PromptTemplateResponse(
            success=True,
            template_name=request.template_name,
            rendered_prompt=rendered
        )
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/prompt/templates")
async def list_prompt_templates() -> Dict[str, Any]:
    """列出所有可用的Prompt模板"""
    templates = prompt_manager.list_templates()
    return {
        "success": True,
        "templates": list(templates.keys())
    }
