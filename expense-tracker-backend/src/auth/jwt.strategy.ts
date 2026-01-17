import {
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from './types/jwt-payload.types';
import { UserService } from 'src/user/user.service';
import { UserRequest } from './types/authenticated-request.types';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly configService: ConfigService,
    private readonly userService: UserService,
  ) {
    const secret = configService.get<string>('JWT_SECRET');

    if (!secret) {
      throw new InternalServerErrorException('Erro ao encontrar a jwt secret.');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }

  async validate(payload: JwtPayload): Promise<UserRequest> {
    const user = await this.userService.findById(payload.sub);

    if (!user) {
      throw new UnauthorizedException(
        'Credenciais inválidas, faça login novamente.',
      );
    }

    return {
      userId: user._id.toString(),
      email: user.email,
    };
  }
}
