import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginAuthDto } from './dto/login-auth.dto';
import { UserService } from 'src/user/user.service';
import { HashingService } from 'src/common/hashing/hashing.service';
import { JwtPayload } from './types/jwt-payload.types';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly hashingService: HashingService,
    private readonly jwtService: JwtService,
  ) {}
  async login(dto: LoginAuthDto) {
    const err = new UnauthorizedException('Email or Password invalid');

    const user = await this.userService.findByEmail(dto.email);

    if (!user) {
      throw err;
    }

    const isPasswordValid = await this.hashingService.compare(
      dto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw err;
    }

    const payload: JwtPayload = {
      sub: user._id.toString(),
      email: user.email,
    };

    const access_token = this.jwtService.sign(payload);

    return { access_token };
  }
}
