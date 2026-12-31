// Part (d)(ii): JwtAuthGuard.
// Authentication = who are you (this guard checks the token exists).
// Authorization = what are you allowed to do (e.g. only the seller who
// owns a listing may delete it). Token verification itself is assumed.
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return false;
    }
    return true;
  }
}
