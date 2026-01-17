import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  Get,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import type { AuthenticatedRequest } from 'src/auth/types/authenticated-request.types';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Req() req: AuthenticatedRequest, @Body() dto: CreateCategoryDto) {
    return this.categoryService.create(req.user.userId, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('user')
  async findAllByUserId(@Req() req: AuthenticatedRequest) {
    const categorys = await this.categoryService.findAllByUserId(
      req.user.userId,
    );
    return categorys;
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async findOneById(@Param('id') id: string) {
    const category = await this.categoryService.findOneById(id);
    return category;
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async updateCategory(
    @Param('id') id: string,
    @Body() dto: UpdateCategoryDto,
  ) {
    const updated = await this.categoryService.updateById(id, dto);
    return updated;
  }

  @UseGuards(JwtAuthGuard)
  @Delete('user')
  async removeAllCategory(@Req() req: AuthenticatedRequest) {
    const allDeleted = await this.categoryService.removeAllByUserId(
      req.user.userId,
    );
    return allDeleted;
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async removeCategory(@Param('id') id: string) {
    const deleted = await this.categoryService.removeCategory(id);
    return deleted;
  }
}
