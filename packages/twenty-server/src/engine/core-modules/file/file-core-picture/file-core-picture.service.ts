import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Readable } from 'stream';

import { isNonEmptyString } from '@sniptt/guards';
import sharp from 'sharp';
import { FileFolder } from 'twenty-shared/types';
import { Repository } from 'typeorm';
import { v4 } from 'uuid';

import { settings } from 'src/engine/constants/settings';
import { FileStorageService } from 'src/engine/core-modules/file-storage/file-storage.service';
import { FileEntity } from 'src/engine/core-modules/file/entities/file.entity';
import { extractFileInfo } from 'src/engine/core-modules/file/utils/extract-file-info.utils';
import { removeFileFolderFromFileEntityPath } from 'src/engine/core-modules/file/utils/remove-file-folder-from-file-entity-path.utils';
import { sanitizeFile } from 'src/engine/core-modules/file/utils/sanitize-file.utils';
import { getCropSize } from 'src/utils/image';

import {
  FileCorePictureException,
  FileCorePictureExceptionCode,
} from './file-core-picture.exception';

@Injectable()
export class FileCorePictureService {
  constructor(
    private readonly fileStorageService: FileStorageService,
    @InjectRepository(FileEntity)
    private readonly fileRepository: Repository<FileEntity>,
  ) {}

  async uploadCorePicture({
    file,
    filename,
    workspaceId,
    pictureType,
  }: {
    file: Buffer;
    filename: string;
    workspaceId: string;
    pictureType: 'profile-picture' | 'workspace-logo' | 'person-picture';
  }): Promise<FileEntity> {
    const { mimeType, ext } = await extractFileInfo({ file, filename });
    const sanitizedFile = sanitizeFile({ file, ext, mimeType });
    const fileId = v4();
    const name = `${fileId}${isNonEmptyString(ext) ? `.${ext}` : ''}`;

    const fileFolder = FileFolder.CorePicture;
    const cropSizes = settings.storage.imageCropSizes[fileFolder];

    // If crop sizes exist, do image processing
    if (cropSizes && cropSizes.length > 0) {
      return await this.uploadWithResize({
        file: sanitizedFile,
        name,
        mimeType,
        fileFolder,
        cropSizes,
        workspaceId,
        fileId,
      });
    }

    // Otherwise, upload as-is
    return await this.fileStorageService.writeFile({
      sourceFile: sanitizedFile,
      resourcePath: name,
      mimeType,
      fileFolder,
      workspaceId,
      fileId,
      settings: {
        isTemporaryFile: false,
        toDelete: false,
      },
    });
  }

  private async uploadWithResize({
    file,
    name,
    mimeType,
    fileFolder,
    cropSizes,
    workspaceId,
    fileId,
  }: {
    file: Buffer;
    name: string;
    mimeType: string;
    fileFolder: FileFolder;
    cropSizes: string[];
    workspaceId: string;
    fileId: string;
  }): Promise<FileEntity> {
    const sizes = cropSizes.map((shortSize) => getCropSize(shortSize));

    // Process images with sharp
    const images = await Promise.all(
      sizes.map((size) =>
        sharp(file).resize({
          [size?.type || 'width']: size?.value ?? undefined,
        }),
      ),
    );

    // Upload each resized version
    const uploadPromises = images.map(async (image, index) => {
      const buffer = await image.toBuffer();
      const resourcePath = `${cropSizes[index]}/${name}`;

      return await this.fileStorageService.writeFile({
        sourceFile: buffer,
        resourcePath,
        mimeType,
        fileFolder,
        workspaceId,
        fileId: index === 0 ? fileId : v4(), // Main file gets the original fileId
        settings: {
          isTemporaryFile: false,
          toDelete: false,
        },
      });
    });

    const uploadedFiles = await Promise.all(uploadPromises);

    // Return the first (primary) file
    return uploadedFiles[0];
  }

  async getFileStream({
    fileId,
    workspaceId,
  }: {
    fileId: string;
    workspaceId: string;
  }): Promise<Readable> {
    const file = await this.fileRepository.findOneOrFail({
      where: { id: fileId, workspaceId },
    });

    return await this.fileStorageService.readFile({
      resourcePath: removeFileFolderFromFileEntityPath(file.path),
      fileFolder: FileFolder.CorePicture,
      workspaceId,
    });
  }

  async deleteCorePicture({
    fileId,
    workspaceId,
  }: {
    fileId: string;
    workspaceId: string;
  }): Promise<void> {
    await this.fileStorageService.deleteByFileId({
      fileId,
      workspaceId,
      fileFolder: FileFolder.CorePicture,
    });
  }
}
