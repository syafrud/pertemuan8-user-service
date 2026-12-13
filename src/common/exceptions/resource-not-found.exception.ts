import { NotFoundException } from '@nestjs/common';

// Custom exception untuk resource yang tidak ditemukan (HTTP 404).
// Contoh: new ResourceNotFoundException('User', 5)
//   -> "User dengan ID 5 tidak ditemukan"
export class ResourceNotFoundException extends NotFoundException {
  constructor(resource: string, id: number | string) {
    super({
      statusCode: 404,
      error: 'Not Found',
      message: `${resource} dengan ID ${id} tidak ditemukan`,
      resource,
    });
  }
}
