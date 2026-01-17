import { Request } from 'express';

export type UserRequest = {
  userId: string;
  email: string;
};

export interface AuthenticatedRequest extends Request {
  user: UserRequest;
}
