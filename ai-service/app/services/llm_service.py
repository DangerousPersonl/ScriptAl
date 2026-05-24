from typing import List, Optional, Dict, Any
from openai import OpenAI
from app.core.config import settings
from app.models.schemas import (
    ChatMessage,
    ChatRequest,
    ChatResponse,
    LLMProvider,
)


class BaseLLMService:
    """LLM服务基类"""
    
    async def chat(self, messages: List[ChatMessage], model: Optional[str] = None, 
                   temperature: float = 0.7, max_tokens: Optional[int] = None) -> ChatResponse:
        """聊天接口，子类需实现"""
        raise NotImplementedError


class OpenAIService(BaseLLMService):
    """OpenAI服务实现"""
    
    def __init__(self):
        self.client = OpenAI(
            api_key=settings.openai_api_key,
            base_url=settings.openai_api_base,
        )
        self.default_model = settings.openai_model
    
    async def chat(self, messages: List[ChatMessage], model: Optional[str] = None, 
                   temperature: float = 0.7, max_tokens: Optional[int] = None) -> ChatResponse:
        """调用OpenAI聊天接口"""
        model = model or self.default_model
        
        response = self.client.chat.completions.create(
            model=model,
            messages=[msg.model_dump() for msg in messages],
            temperature=temperature,
            max_tokens=max_tokens,
        )
        
        return ChatResponse(
            success=True,
            content=response.choices[0].message.content,
            model=model,
            provider=LLMProvider.OPENAI,
            usage=response.usage.model_dump() if response.usage else None,
        )


class QwenService(BaseLLMService):
    """通义千问服务实现（兼容OpenAI接口格式）"""
    
    def __init__(self):
        self.client = OpenAI(
            api_key=settings.qwen_api_key,
            base_url=settings.qwen_api_base,
        )
        self.default_model = settings.qwen_model
    
    async def chat(self, messages: List[ChatMessage], model: Optional[str] = None, 
                   temperature: float = 0.7, max_tokens: Optional[int] = None) -> ChatResponse:
        """调用通义千问聊天接口"""
        model = model or self.default_model
        
        response = self.client.chat.completions.create(
            model=model,
            messages=[msg.model_dump() for msg in messages],
            temperature=temperature,
            max_tokens=max_tokens,
        )
        
        return ChatResponse(
            success=True,
            content=response.choices[0].message.content,
            model=model,
            provider=LLMProvider.QWEN,
            usage=response.usage.model_dump() if response.usage else None,
        )


class LLMServiceFactory:
    """LLM服务工厂"""
    
    _services: Dict[LLMProvider, BaseLLMService] = {}
    
    @classmethod
    def get_service(cls, provider: Optional[LLMProvider] = None) -> BaseLLMService:
        """获取LLM服务实例"""
        provider = provider or LLMProvider(settings.default_llm_provider)
        
        if provider not in cls._services:
            if provider == LLMProvider.OPENAI:
                cls._services[provider] = OpenAIService()
            elif provider == LLMProvider.QWEN:
                cls._services[provider] = QwenService()
            else:
                raise ValueError(f"不支持的LLM提供商: {provider}")
        
        return cls._services[provider]


async def chat_completion(request: ChatRequest) -> ChatResponse:
    """聊天完成统一接口"""
    service = LLMServiceFactory.get_service(request.provider)
    return await service.chat(
        messages=request.messages,
        model=request.model,
        temperature=request.temperature,
        max_tokens=request.max_tokens,
    )
