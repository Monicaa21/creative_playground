import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service.js';

export const SESSION_COOKIE = 'kc_session';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(@Inject(AuthService) private readonly auth: AuthService) {}

  async canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest();
    const token = req.cookies?.[SESSION_COOKIE];
    if (!token) throw new UnauthorizedException('Belum login');
    const user = await this.auth.getUserBySession(token);
    if (!user) throw new UnauthorizedException('Sesi habis, silakan login lagi');
    req.user = user;
    req.sessionToken = token;
    return true;
  }
}
