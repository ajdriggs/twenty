import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { FileEntity } from 'src/engine/core-modules/file/entities/file.entity';
import { JwtWrapperService } from 'src/engine/core-modules/jwt/services/jwt-wrapper.service';

@Injectable()
export class FileCorePictureGuard implements CanActivate {
  constructor(
    private readonly jwtWrapperService: JwtWrapperService,
    @InjectRepository(FileEntity)
    private readonly fileRepository: Repository<FileEntity>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const fileId = request.params.id;
    const token = request.query.token || request.headers.authorization;

    if (!token) {
      return false;
    }

    try {
      const file = await this.fileRepository.findOne({
        where: { id: fileId },
      });

      if (!file) {
        return false;
      }

      const payload = await this.jwtWrapperService.verifyWorkspaceToken(
        token,
        file.workspaceId,
      );

      request.workspaceId = payload.workspaceId;

      return true;
    } catch (error) {
      return false;
    }
  }
}
