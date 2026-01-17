import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  Patch,
  Get,
  Delete,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserResponse } from './dto/response-user.dto';
import type { AuthenticatedRequest } from 'src/auth/types/authenticated-request.types';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async create(@Body() dto: CreateUserDto) {
    const user = await this.userService.create(dto);
    return new UserResponse(user);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async getUser(@Req() req: AuthenticatedRequest) {
    const user = await this.userService.findByEmail(req.user.email);
    return new UserResponse(user);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('update')
  async update(@Req() req: AuthenticatedRequest, @Body() dto: UpdateUserDto) {
    const user = await this.userService.updateUser(req.user.userId, dto);
    return new UserResponse(user);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('update/password')
  async updatePassword(
    @Req() req: AuthenticatedRequest,
    @Body() dto: UpdatePasswordDto,
  ) {
    const user = await this.userService.updatePassword(req.user.userId, dto);
    return new UserResponse(user);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('delete')
  async deleteUser(
    @Req() req: AuthenticatedRequest,
    @Body() dto: Pick<CreateUserDto, 'password'>,
  ) {
    const user = await this.userService.deleteUser(req.user.userId, dto);
    return new UserResponse(user);
  }
}
