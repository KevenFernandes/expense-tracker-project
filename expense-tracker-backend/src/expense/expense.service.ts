import {
  BadGatewayException,
  BadRequestException,
  Injectable,
} from '@nestjs/common';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Expense } from './schemas/expense.schema';
import { Model, Types } from 'mongoose';

@Injectable()
export class ExpenseService {
  constructor(
    @InjectModel(Expense.name) private readonly expenseModel: Model<Expense>,
  ) {}

  async create(id: string, dto: CreateExpenseDto) {
    const created = await this.expenseModel.create({
      user: new Types.ObjectId(id),
      value: dto.value,
      limitDate: dto.limitDate,
      description: dto.description,
      status: dto.status,
      recurring: dto.recurring,
      tags: dto.tags,
      account: dto.account ?? null,
      category: dto.category ?? null,
    });

    if (!created) {
      throw new BadRequestException('Error ao criar uma expense');
    }

    return created;
  }

  async findAll(userId: string) {
    const expenses = await this.expenseModel
      .find({
        user: new Types.ObjectId(userId),
      })
      .populate('account')
      .populate('category')
      .exec();

    if (!expenses) {
      throw new BadRequestException('Error ao encontrar expenses.');
    }

    return expenses;
  }

  async findOneById(id: string) {
    const expense = await this.expenseModel.findById({
      _id: new Types.ObjectId(id),
    });

    if (!expense) {
      throw new BadRequestException(
        'Error ao encontrar "expense" com id fornecido',
      );
    }

    return expense;
  }

  async update(id: string, dto: UpdateExpenseDto) {
    const editExpense = await this.expenseModel.findByIdAndUpdate(
      { _id: id },
      {
        account: dto.account,
        category: dto.category,
        value: dto.value,
        limitDate: dto.limitDate,
        description: dto.description,
        status: dto.status,
        recurring: dto.recurring,
        tags: dto.tags,
        updatedAt: Date.now(),
      },
      { new: true },
    );

    if (!editExpense) {
      throw new BadRequestException('Não foi possível atualizar o expense');
    }

    return editExpense;
  }

  async remove(id: string) {
    const expense = await this.findOneById(id);

    const deleted = await this.expenseModel.findByIdAndDelete({
      _id: new Types.ObjectId(id),
    });

    if (!deleted) {
      throw new BadGatewayException('Error ao deletar "expense"');
    }

    return expense;
  }
}
