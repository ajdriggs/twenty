import { CustomException } from 'src/utils/custom-exception';

export class FileCorePictureException extends CustomException {
  code: FileCorePictureExceptionCode;
  constructor(message: string, code: FileCorePictureExceptionCode) {
    super(message, code);
  }
}

export enum FileCorePictureExceptionCode {
  UPLOAD_FAILED = 'UPLOAD_FAILED',
  FILE_NOT_FOUND = 'FILE_NOT_FOUND',
  FILE_DELETION_FAILED = 'FILE_DELETION_FAILED',
  INVALID_CONFIG = 'INVALID_CONFIG',
  INVALID_PATH = 'INVALID_PATH',
  INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
}
