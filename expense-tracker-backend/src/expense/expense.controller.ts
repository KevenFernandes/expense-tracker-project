import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  Get,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';
import { ExpenseService } from './expense.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import type { AuthenticatedRequest } from 'src/auth/types/authenticated-request.types';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { UpdateExpenseDto } from './dto/update-expense.dto';

@Controller('expense')
export class ExpenseController {
  constructor(private readonly expenseService: ExpenseService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(
    @Req() req: AuthenticatedRequest,
    @Body() dto: CreateExpenseDto,
  ) {
    const created = await this.expenseService.create(req.user.userId, dto);
    return created;
  }

  @UseGuards(JwtAuthGuard)
  @Get('user')
  findAll(@Req() req: AuthenticatedRequest) {
    const expenses = this.expenseService.findAll(req.user.userId);
    return expenses;
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const expense = await this.expenseService.findOneById(id);
    return expense;
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateExpenseDto) {
    console.log(dto);
    const editExpense = await this.expenseService.update(id, dto);
    return editExpense;
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const expense = await this.expenseService.remove(id);
    return expense;
  }
}
