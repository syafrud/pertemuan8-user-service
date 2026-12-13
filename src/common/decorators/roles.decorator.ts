import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

// Menandai role yang boleh mengakses sebuah route, dibaca oleh RolesGuard.
// Contoh: @Roles('admin')
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
