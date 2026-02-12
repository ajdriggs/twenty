import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FileStorageModule } from 'src/engine/core-modules/file-storage/file-storage.module';
import { FileEntity } from 'src/engine/core-modules/file/entities/file.entity';
import { FileCorePictureController } from 'src/engine/core-modules/file/file-core-picture/controllers/file-core-picture.controller';
import { FileCorePictureService } from 'src/engine/core-modules/file/file-core-picture/file-core-picture.service';
import { FileCorePictureGuard } from 'src/engine/core-modules/file/file-core-picture/guards/file-core-picture.guard';
import { FileCorePictureResolver } from 'src/engine/core-modules/file/file-core-picture/resolvers/file-core-picture.resolver';
import { JwtModule } from 'src/engine/core-modules/jwt/jwt.module';
import { WorkspaceEntity } from 'src/engine/core-modules/workspace/workspace.entity';
import { PermissionsModule } from 'src/engine/metadata-modules/permissions/permissions.module';

@Module({
  imports: [
    JwtModule,
    TypeOrmModule.forFeature([FileEntity, WorkspaceEntity]),
    PermissionsModule,
    FileStorageModule,
  ],
  providers: [
    FileCorePictureService,
    FileCorePictureResolver,
    FileCorePictureGuard,
  ],
  exports: [FileCorePictureService],
  controllers: [FileCorePictureController],
})
export class FileCorePictureModule {}
