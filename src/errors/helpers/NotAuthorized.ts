import { ErrorCode, HttpStatus } from '../codes';
import { FinboticsInternalHTTPError } from '../index';

class NotAuthorized extends FinboticsInternalHTTPError {
  constructor(message: string) {
    super(message, ErrorCode.UNAUTHORIZED, HttpStatus.UNAUTHORIZED);
    this.message = message;
  }
}

export default NotAuthorized;
