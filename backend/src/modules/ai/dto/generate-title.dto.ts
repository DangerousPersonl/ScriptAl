import { IsString, IsOptional, IsInt, Min, Max, IsEnum } from 'class-validator';

export enum Platform {
  XIAOHONGSHU = 'xiaohongshu',
  DOUYIN = 'douyin',
  WECHAT = 'wechat',
  GENERAL = 'general',
}

export enum Style {
  GANHUO = 'ganhuo',
  ZHONGCAO = 'zhongcao',
  LIEQI = 'lieqi',
  TUCAO = 'tucao',
}

export class GenerateTitleDto {
  @IsString()
  keywords: string;

  @IsEnum(Platform)
  @IsOptional()
  platform?: Platform = Platform.XIAOHONGSHU;

  @IsEnum(Style)
  @IsOptional()
  style?: Style = Style.ZHONGCAO;

  @IsInt()
  @Min(1)
  @Max(10)
  @IsOptional()
  count?: number = 5;

  @IsInt()
  @Min(10)
  @Max(50)
  @IsOptional()
  maxLength?: number = 25;
}

export interface GeneratedTitle {
  text: string;
  score: number;
  reason?: string;
}

export interface TitleGenerationResult {
  success: boolean;
  titles: GeneratedTitle[];
  platform: Platform;
  style: Style;
  keywords: string;
  model?: string;
  provider?: string;
  usage?: Record<string, any>;
  timestamp: number;
}

export interface HistoryItem extends TitleGenerationResult {
  id: string;
  createdAt: number;
  favorites: boolean;
}
