import { CustomException } from 'src/utils/custom-exception';

export class FileWorkflowException extends CustomException {
  code: FileWorkflowExceptionCode;
  constructor(message: string, code: FileWorkflowExceptionCode) {
    super(message, code);
  }
}

export enum FileWorkflowExceptionCode {
  UPLOAD_FAILED = 'UPLOAD_FAILED',
  FILE_NOT_FOUND = 'FILE_NOT_FOUND',
  FILE_DELETION_FAILED = 'FILE_DELETION_FAILED',
  TEMPORARY_FILE_NOT_ALLOWED = 'TEMPORARY_FILE_NOT_ALLOWED',
  INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
}
