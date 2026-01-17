import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  UseGuards,
  Patch,
  Delete,
  Param,
} from '@nestjs/common';
import { AccountService } from './account.service';
import { CreateAccountDto } from './dto/create-account.dto';
import type { AuthenticatedRequest } from 'src/auth/types/authenticated-request.types';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { ResponseAccount } from './dto/response-account.dto';
import { AccountDocument } from './schemas/account.schema';

@Controller('account')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @Req() req: AuthenticatedRequest,
    @Body() createAccountDto: CreateAccountDto,
  ) {
    return this.accountService.create(req.user.userId, createAccountDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('/user')
  async findByIdUser(@Req() req: AuthenticatedRequest) {
    const accounts = await this.accountService.findByUserId(req.user.userId);
    return accounts.map((acc) => new ResponseAccount(acc));
  }

  @UseGuards(JwtAuthGuard)
  @Patch()
  async updateById(@Body() dto: Partial<AccountDocument>) {
    const account = await this.accountService.updateById(dto);
    return new ResponseAccount(account);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deleteById(@Param('id') id: string) {
    const account = await this.accountService.deleteById(id);
    return new ResponseAccount(account);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('user')
  async deleteAllById(@Req() req: AuthenticatedRequest) {
    const accounts = await this.accountService.deleteAllById(req.user.userId);
    return accounts.map((acc) => new ResponseAccount(acc));
  }
}
