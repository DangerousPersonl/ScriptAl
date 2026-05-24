from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from enum import Enum


class LLMProvider(str, Enum):
    """LLM提供商枚举"""
    OPENAI = "openai"
    QWEN = "qwen"


class MessageRole(str, Enum):
    """消息角色枚举"""
    SYSTEM = "system"
    USER = "user"
    ASSISTANT = "assistant"


class ChatMessage(BaseModel):
    """聊天消息模型"""
    role: MessageRole
    content: str


class ChatRequest(BaseModel):
    """聊天请求模型"""
    messages: List[ChatMessage] = Field(..., description="聊天消息列表")
    provider: Optional[LLMProvider] = Field(None, description="LLM提供商，不指定则使用默认")
    model: Optional[str] = Field(None, description="模型名称，不指定则使用默认")
    temperature: Optional[float] = Field(0.7, ge=0, le=2, description="温度参数")
    max_tokens: Optional[int] = Field(None, description="最大生成token数")
    stream: bool = Field(False, description="是否流式输出")


class ChatResponse(BaseModel):
    """聊天响应模型"""
    success: bool = True
    content: str
    model: str
    provider: LLMProvider
    usage: Optional[Dict[str, Any]] = None


class PromptTemplateRequest(BaseModel):
    """Prompt模板请求模型"""
    template_name: str
    variables: Dict[str, str] = Field(default_factory=dict)


class PromptTemplateResponse(BaseModel):
    """Prompt模板响应模型"""
    success: bool = True
    template_name: str
    rendered_prompt: str


class HealthResponse(BaseModel):
    """健康检查响应模型"""
    status: str = "ok"
    version: str


class GeneratedTitle(BaseModel):
    """生成的标题模型"""
    text: str = Field(..., description="标题内容")
    score: float = Field(..., description="爆款概率评分，0-1")
    reason: Optional[str] = Field(None, description="推荐理由")


class TitleGenerationRequest(BaseModel):
    """标题生成请求模型"""
    keywords: str = Field(..., description="关键词或主题描述")
    platform: str = Field(default="xiaohongshu", description="目标平台：xiaohongshu/douyin")
    count: int = Field(default=5, ge=1, le=10, description="生成数量")
    provider: Optional[LLMProvider] = Field(None, description="LLM提供商")


class TitleGenerationResponse(BaseModel):
    """标题生成响应模型"""
    success: bool = True
    titles: List[GeneratedTitle]
    platform: str
    model: Optional[str] = None
    provider: Optional[LLMProvider] = None
    usage: Optional[Dict[str, Any]] = None
