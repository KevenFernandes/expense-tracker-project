import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateAccountDto } from './dto/create-account.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Account, AccountDocument } from './schemas/account.schema';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AccountService {
  constructor(
    @InjectModel(Account.name) private readonly accountModel: Model<Account>,
    private readonly userService: UserService,
  ) {}
  async create(userId: string, dto: CreateAccountDto) {
    const userObjectId = new Types.ObjectId(userId);
    console.log(userObjectId);

    const newAccount: Omit<Account, 'createdAt' | 'updatedAt'> = {
      user: userObjectId,
      name: dto.name,
      type: dto.type,
      currency: dto.currency,
      balance: dto.balance,
    };

    const account = await this.accountModel.create(newAccount);

    if (!account) {
      throw new BadRequestException('Dados fornecidos incorretos.');
    }

    return account;
  }

  async findByUserId(userId: string) {
    const objectId = new Types.ObjectId(userId);
    const accounts = await this.accountModel
      .find({ user: objectId })
      .populate('user');

    return accounts;
  }

  async findById(id: string) {
    const account = await this.accountModel.findById({ id }).populate('user');

    if (!account) {
      throw new BadRequestException('Nenhuma accounnt encontrada.');
    }

    return account;
  }

  async updateById(dto: Partial<AccountDocument>) {
    console.log(dto);
    const updated = await this.accountModel.findByIdAndUpdate(
      { _id: dto._id },
      {
        name: dto.name,
        type: dto.type,
        currency: dto.currency,
        balance: dto.balance,
        updatedAt: Date.now(),
      },
      { new: true },
    );

    if (!updated) {
      throw new NotFoundException('Account não encontrada.');
    }

    return updated;
  }

  async deleteById(id: string) {
    const objectId = new Types.ObjectId(id);

    const exist = await this.accountModel.exists({ _id: objectId });

    if (!exist) {
      throw new BadRequestException('Accoount não encontrada.');
    }

    const account = await this.accountModel.findByIdAndDelete({
      _id: objectId,
    });

    if (!account) {
      throw new NotFoundException('Account não encontrada');
    }

    return account;
  }

  async deleteAllById(userId: string) {
    await this.findByUserId(userId);

    const objectId = new Types.ObjectId(userId);

    const accounts = await this.findByUserId(userId);

    const deleted = await this.accountModel.deleteMany({
      user: objectId,
    });

    if (deleted.deletedCount === 0) {
      throw new NotFoundException('Error ao deletar todas accounts');
    }

    return accounts;
  }
}
