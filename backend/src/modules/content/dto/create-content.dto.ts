import { IsString, IsEnum, IsOptional, IsBoolean } from 'class-validator';
import { ContentType } from '../entities/content.entity';

export class CreateContentDto {
  @IsString()
  title: string;

  @IsString()
  content: string;

  @IsEnum(ContentType)
  @IsOptional()
  type?: ContentType;

  @IsBoolean()
  @IsOptional()
  isPublic?: boolean;
}
