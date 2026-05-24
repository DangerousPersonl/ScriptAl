import { Injectable } from '@nestjs/common';
import { GenerateContentDto } from './dto/generate-content.dto';
import { GenerateTitleDto, TitleGenerationResult, GeneratedTitle, Platform, Style, HistoryItem } from './dto/generate-title.dto';

@Injectable()
export class AiService {
  private readonly aiServiceBaseUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';
  private history: HistoryItem[] = [];

  constructor() {}

  async generateContent(generateContentDto: GenerateContentDto) {
    // Placeholder for AI integration
    const { prompt, type, tone } = generateContentDto;
    
    return {
      success: true,
      generatedContent: `AI-generated content based on prompt: "${prompt}"`,
      type: type || 'script',
      tone: tone || 'neutral',
    };
  }

  async generateTitles(generateTitleDto: GenerateTitleDto): Promise<TitleGenerationResult> {
    let result: TitleGenerationResult;
    
    try {
      const response = await fetch(
        `${this.aiServiceBaseUrl}/api/v1/titles/generate`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(generateTitleDto),
        }
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      result = await response.json();
    } catch (error) {
      console.error('AI Service error:', error);
      // 回退方案：如果 AI 服务不可用，返回一些示例标题
      result = {
        success: true,
        titles: this.generateFallbackTitles(generateTitleDto.keywords, generateTitleDto.count || 5),
        platform: generateTitleDto.platform || Platform.XIAOHONGSHU,
        style: generateTitleDto.style || Style.ZHONGCAO,
        keywords: generateTitleDto.keywords,
        model: 'fallback',
        provider: 'local',
        timestamp: Date.now(),
      };
    }
    
    // 保存到历史记录
    const historyItem: HistoryItem = {
      ...result,
      id: Date.now().toString(),
      createdAt: Date.now(),
      favorites: false,
    };
    this.history.unshift(historyItem);
    
    // 只保留最近 50 条历史
    if (this.history.length > 50) {
      this.history = this.history.slice(0, 50);
    }
    
    return result;
  }

  // 获取历史记录
  getHistory() {
    return {
      success: true,
      history: this.history,
    };
  }

  // 切换收藏
  toggleFavorite(id: string) {
    const item = this.history.find(h => h.id === id);
    if (item) {
      item.favorites = !item.favorites;
      return { success: true, item };
    }
    return { success: false, message: 'Item not found' };
  }

  // 删除历史记录
  deleteHistory(id: string) {
    const index = this.history.findIndex(h => h.id === id);
    if (index > -1) {
      this.history.splice(index, 1);
      return { success: true };
    }
    return { success: false, message: 'Item not found' };
  }

  // 清空历史记录
  clearHistory() {
    this.history = [];
    return { success: true };
  }

  private generateFallbackTitles(keywords: string, count: number): GeneratedTitle[] {
    const templates = [
      `${keywords}｜这几点你一定要知道！`,
      `别划走！关于${keywords}的干货都在这里`,
      `${keywords}｜新手必看的保姆级教程`,
      `后悔没早知道！${keywords}的隐藏用法`,
      `${keywords}｜解决了我多年的困扰`,
      `天呐！原来${keywords}这么好用`,
      `${keywords}｜普通人也能轻松上手`,
      `建议收藏！关于${keywords}的全部知识`,
    ];
    
    return templates.slice(0, count).map((text, i) => ({
      text,
      score: 0.9 - (i * 0.05),
      reason: '基于热门模板生成的标题',
    }));
  }
}
