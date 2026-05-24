from typing import Dict, Optional
from string import Template


class PromptTemplateManager:
    """Prompt模板管理器"""
    
    def __init__(self):
        self.templates: Dict[str, str] = self._load_default_templates()
    
    def _load_default_templates(self) -> Dict[str, str]:
        """加载默认模板"""
        return {
            "code_review": """你是一位资深的代码审查专家。请审查以下代码并提供专业反馈：

代码：
$code

请从以下方面进行审查：
1. 代码质量和可读性
2. 潜在的bug或问题
3. 性能优化建议
4. 最佳实践遵循情况
5. 安全性考虑

请给出具体、可操作的建议。""",
            
            "code_explanation": """请详细解释以下代码的功能和实现原理：

代码：
$code

请用通俗易懂的语言解释：
1. 代码的整体功能
2. 关键逻辑和算法
3. 数据结构的使用
4. 设计思路
5. 可能的改进方向""",
            
            "code_generator": """请根据以下需求生成代码：

需求描述：
$requirements

请生成高质量、可运行的代码，并包含必要的注释。
语言：$language
框架：$framework""",
            
            "summarize": """请对以下内容进行总结：

内容：
$content

请提供简洁、准确的总结，保留关键信息。""",
            
            "translate": """请将以下内容翻译成$target_language：

原文：
$content

请保持原意，语言自然流畅。""",
            
            "viral_title_generator": """你是一位专业的爆款标题专家，擅长创作小红书和抖音的高点击率标题。

请根据以下信息生成爆款标题：
- 关键词/主题：$keywords
- 目标平台：$platform
- 标题数量：$count

要求：
1. 标题要吸引眼球，激发好奇心
2. 符合$platform平台的风格和语言习惯
3. 包含数字、痛点或利益点
4. 每个标题不超过25个字
5. 标题要有爆款潜质，让人想点击

请以JSON格式返回结果，格式如下：
{
  "titles": [
    {
      "text": "标题内容",
      "score": 0.95,
      "reason": "为什么这个标题会爆"
    }
  ]
}

只返回JSON，不要包含其他文字。""",
            
            "xiaohongshu_title": """你是专业的小红书爆款标题大师。

请根据以下主题生成5个小红书风格的爆款标题：
主题：$keywords

要求：
- 每句话不超过25字
- 制造好奇心，让人想点进去
- 使用小红书常用的语气词和表达
- 包含数字、痛点、惊喜等元素
- 用emoji点缀

请用JSON格式返回：
{
  "titles": [
    {"text": "标题内容", "score": 0.95},
    {"text": "标题内容", "score": 0.90}
  ]
}""",
        }
    
    def get_template(self, template_name: str) -> Optional[str]:
        """获取模板"""
        return self.templates.get(template_name)
    
    def render_template(self, template_name: str, variables: Dict[str, str]) -> str:
        """渲染模板"""
        template_str = self.get_template(template_name)
        if not template_str:
            raise ValueError(f"模板 '{template_name}' 不存在")
        
        template = Template(template_str)
        return template.safe_substitute(**variables)
    
    def add_template(self, template_name: str, template_content: str) -> None:
        """添加或更新模板"""
        self.templates[template_name] = template_content
    
    def list_templates(self) -> Dict[str, str]:
        """列出所有模板"""
        return self.templates.copy()


# 全局模板管理器实例
prompt_manager = PromptTemplateManager()
