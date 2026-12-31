// Part D2: JwtAuthGuard. This file is the security gate for creating
// a listing. The controller (Part B1/C2) puts @UseGuards(JwtAuthGuard)
// on the POST handler, so NestJS runs this guard BEFORE the handler.
// If canActivate returns false, the request is blocked and the
// controller method never runs.
// Authentication = who are you (this guard checks the token exists).
// Authorization = what are you allowed to do (e.g. only the seller who
// owns a listing may delete it). Token verification itself is assumed.
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  // Part D2: NestJS calls this for every guarded request.
  // We only check that an Authorization header with a Bearer token
  // is present; checking the token itself is assumed done elsewhere.
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    // Read the Authorization header sent by the React SellForm (Part I1).
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return false;
    }
    return true;
  }
}
