import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
// import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Category } from './schemas/category.schema';
import { Model, Types } from 'mongoose';
import { UserService } from 'src/user/user.service';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(
    @InjectModel(Category.name) private readonly categoyModel: Model<Category>,
    private readonly userService: UserService,
  ) {}
  async create(userId: string, dto: CreateCategoryDto) {
    await this.userService.findByIdOrFail(userId);

    const objectId = new Types.ObjectId(userId);

    const newCategory: Omit<Category, 'createdAt' | 'updatedAt'> = {
      name: dto.name,
      user: objectId,
      type: dto.type,
      icon: dto.icon,
      color: dto.color,
    };

    const created = await this.categoyModel.create(newCategory);

    if (!created) {
      throw new BadRequestException(
        'Error ao criar category, confira os dados enviados.',
      );
    }

    return created;
  }

  async findAllByUserId(userId: string) {
    const objectId = new Types.ObjectId(userId);
    const categorys = await this.categoyModel.find({ user: objectId });

    if (!categorys) {
      throw new BadRequestException('Error ao buscar categorias do usuário.');
    }

    return categorys;
  }

  async findOneById(id: string) {
    const objectId = new Types.ObjectId(id);
    const category = await this.categoyModel.findById({ _id: objectId });
    if (!category) {
      throw new NotFoundException('Category não encontrada.');
    }
    return category;
  }

  async updateById(id: string, dto: UpdateCategoryDto) {
    const updated = await this.categoyModel.findByIdAndUpdate(
      {
        _id: id,
      },
      {
        name: dto.name,
        type: dto.type,
        icon: dto.icon,
        color: dto.color,
        updatedAt: Date.now(),
      },
      { new: true },
    );

    if (!updated) {
      throw new BadRequestException('Error ao atualizar category.');
    }

    return updated;
  }

  async removeCategory(id: string) {
    const objectId = new Types.ObjectId(id);
    const deleted = await this.categoyModel.findByIdAndDelete({
      _id: objectId,
    });

    if (!deleted) {
      throw new BadRequestException('Error ao deletar category.');
    }

    return deleted;
  }

  async removeAllByUserId(userId: string) {
    const categories = await this.findAllByUserId(userId);

    const objectId = new Types.ObjectId(userId);

    const allDeleted = await this.categoyModel.deleteMany({ user: objectId });

    if (!allDeleted.deletedCount) {
      throw new BadRequestException('Error ao deletar todas categorys');
    }

    return categories;
  }
}
