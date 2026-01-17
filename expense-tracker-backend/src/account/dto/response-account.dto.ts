import { Types } from 'mongoose';
import { CurrencyTypes, TypeCardTypes } from '../types/account.types';
import { AccountDocument } from '../schemas/account.schema';

export class ResponseAccount {
  private readonly _id: Types.ObjectId;
  private readonly user:
    | {
        _id: Types.ObjectId;
        email: string;
        createdAt: Date;
      }
    | Types.ObjectId;
  private readonly name: string;
  private readonly type: TypeCardTypes;
  private readonly currency: CurrencyTypes;
  private readonly balance: number;
  private readonly createdAt: Date;
  constructor(account: AccountDocument) {
    this._id = account._id;
    if (account.user instanceof Types.ObjectId) {
      this.user = account.user;
    } else {
      this.user = {
        _id: account.user._id,
        email: account.user.email,
        createdAt: account.user.createdAt,
      };
    }
    this.name = account.name;
    this.type = account.type;
    this.currency = account.currency;
    this.balance = account.balance;
    this.createdAt = account.createdAt;
  }
}
