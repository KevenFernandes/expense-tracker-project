import {
  BadGatewayException,
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
// import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { Model } from 'mongoose';
import { HashingService } from 'src/common/hashing/hashing.service';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly hashingService: HashingService,
  ) {}

  async create(dto: CreateUserDto): Promise<UserDocument> {
    const existUser = await this.existUserByEmail(dto.email);

    if (existUser) {
      throw new ConflictException(
        'Não foi possivel criar usuário, tente outro email',
      );
    }

    const hash = await this.hashingService.hash(dto.password);

    const newUser: Partial<User> = {
      username: dto.username,
      email: dto.email,
      password: hash,
    };

    const user = await this.userModel.create(newUser);

    return user;
  }

  async existUserByEmail(email: string): Promise<boolean> {
    const exist = await this.userModel.exists({ email: email });

    return !!exist;
  }

  async findByEmail(email: string): Promise<UserDocument> {
    const user = await this.userModel.findOne({ email: email });

    if (!user) {
      throw new BadRequestException('Usuário não encontrado.');
    }

    return user;
  }

  async findById(id: string): Promise<UserDocument | null> {
    const user = await this.userModel.findById(id);

    return user;
  }

  async findByIdOrFail(id: string): Promise<UserDocument> {
    const user = await this.findById(id);

    if (!user) {
      throw new BadRequestException('Usuário não encontrado.');
    }

    return user;
  }

  async updateUser(id: string, dto: UpdateUserDto) {
    if (dto.email) {
      const existNewEmail = await this.existUserByEmail(dto.email);

      if (existNewEmail) {
        throw new ConflictException('Esse novo email já existe.');
      }
    }

    const userUpdated = await this.userModel.findOneAndUpdate(
      { _id: id },
      { username: dto.username, email: dto.email, updatedAt: Date.now() },
      { new: true },
    );

    if (!userUpdated) {
      throw new UnauthorizedException(
        'Credenciais inválidas, faça login novamente.',
      );
    }

    return userUpdated;
  }

  async updatePassword(id: string, dto: UpdatePasswordDto) {
    const user = await this.findById(id);

    if (!user) {
      throw new UnauthorizedException('Usuário não encontrado.');
    }

    const isMatch = await this.hashingService.compare(
      dto.currentPassword,
      user.password,
    );

    if (!isMatch) {
      throw new BadRequestException('Senha atual fornecida incorreta.');
    }

    const newHashPass = await this.hashingService.hash(dto.newPassword);

    const userUpdated = await this.userModel.findOneAndUpdate(
      { _id: id },
      { password: newHashPass, updatedAt: Date.now() },
      { new: true },
    );

    if (!userUpdated) {
      throw new BadGatewayException('Erro ao atualizar password');
    }

    return userUpdated;
  }

  async deleteUser(id: string, { password }: Pick<CreateUserDto, 'password'>) {
    const existUser = await this.findById(id);

    if (!existUser) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    const isMatchPass = await this.hashingService.compare(
      password,
      existUser.password,
    );

    if (!isMatchPass) {
      throw new BadRequestException('Senha incorreta, informe sua senha.');
    }

    const userDeleted = await this.userModel.findByIdAndDelete({ _id: id });

    if (!userDeleted) {
      throw new InternalServerErrorException(
        'Não foi possível processar a exclusão agora.',
      );
    }

    return userDeleted;
  }
}
