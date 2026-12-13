import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { ROLES_KEY } from '../decorators/roles.decorator.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Ambil role yang diwajibkan dari @Roles() di method atau class
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // Route tanpa @Roles() bebas diakses
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    // Simulasi: role dikirim lewat header 'x-user-role'
    // (dalam implementasi nyata, role dibaca dari JWT token)
    const request = context.switchToHttp().getRequest<Request>();
    const userRole = request.headers['x-user-role'];

    if (typeof userRole !== 'string' || !requiredRoles.includes(userRole)) {
      throw new ForbiddenException(
        `Akses ditolak. Role yang diizinkan: ${requiredRoles.join(', ')}`,
      );
    }

    return true;
  }
}
