import { ErrorCode, HttpStatus } from '../codes';
import { FinboticsInternalHTTPError } from '../index';

class BadRequest extends FinboticsInternalHTTPError {
  constructor(message: string) {
    super(message, ErrorCode.NOT_FOUND, HttpStatus.NOT_FOUND);
    this.message = message;
  }
}

export default BadRequest;
