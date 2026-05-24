import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Content } from './entities/content.entity';
import { CreateContentDto } from './dto/create-content.dto';
import { UpdateContentDto } from './dto/update-content.dto';

@Injectable()
export class ContentService {
  constructor(
    @InjectRepository(Content)
    private contentRepository: Repository<Content>,
  ) {}

  async create(createContentDto: CreateContentDto, userId: string): Promise<Content> {
    const content = this.contentRepository.create({
      ...createContentDto,
      userId,
    });
    return this.contentRepository.save(content);
  }

  async findAll(): Promise<Content[]> {
    return this.contentRepository.find({ where: { isPublic: true } });
  }

  async findByUserId(userId: string): Promise<Content[]> {
    return this.contentRepository.find({ where: { userId } });
  }

  async findOne(id: string): Promise<Content> {
    const content = await this.contentRepository.findOneBy({ id });
    if (!content) {
      throw new NotFoundException('Content not found');
    }
    return content;
  }

  async update(id: string, updateContentDto: UpdateContentDto, userId: string): Promise<Content> {
    const content = await this.findOne(id);
    if (content.userId !== userId) {
      throw new UnauthorizedException('You can only update your own content');
    }
    Object.assign(content, updateContentDto);
    return this.contentRepository.save(content);
  }

  async remove(id: string, userId: string): Promise<void> {
    const content = await this.findOne(id);
    if (content.userId !== userId) {
      throw new UnauthorizedException('You can only delete your own content');
    }
    await this.contentRepository.remove(content);
  }
}
