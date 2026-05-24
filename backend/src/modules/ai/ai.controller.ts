import { Controller, Post, Body, UseGuards, Get, Delete, Param } from '@nestjs/common';
import { AiService } from './ai.service';
import { GenerateContentDto } from './dto/generate-content.dto';
import { GenerateTitleDto } from './dto/generate-title.dto';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('ai')
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('generate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  generate(@Body() generateContentDto: GenerateContentDto): Promise<any> {
    return this.aiService.generateContent(generateContentDto);
  }

  @Post('titles/generate')
  @ApiOperation({ summary: '生成爆款标题' })
  generateTitles(@Body() generateTitleDto: GenerateTitleDto): Promise<any> {
    return this.aiService.generateTitles(generateTitleDto);
  }

  @Get('history')
  @ApiOperation({ summary: '获取标题生成历史' })
  getHistory(): any {
    return this.aiService.getHistory();
  }

  @Post('history/:id/favorite')
  @ApiOperation({ summary: '切换收藏状态' })
  toggleFavorite(@Param('id') id: string): any {
    return this.aiService.toggleFavorite(id);
  }

  @Delete('history/:id')
  @ApiOperation({ summary: '删除历史记录' })
  deleteHistory(@Param('id') id: string): any {
    return this.aiService.deleteHistory(id);
  }

  @Delete('history')
  @ApiOperation({ summary: '清空历史记录' })
  clearHistory(): any {
    return this.aiService.clearHistory();
  }

  @Get('health')
  @ApiOperation({ summary: '健康检查' })
  healthCheck(): any {
    return { status: 'ok', service: 'ScriptAl Backend' };
  }
}
