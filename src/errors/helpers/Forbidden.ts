import { ErrorCode, HttpStatus } from '../codes';
import { FinboticsInternalHTTPError } from '../index';

class Forbidden extends FinboticsInternalHTTPError {
  constructor(message: string) {
    super(message, ErrorCode.FORBIDDEN, HttpStatus.FORBIDDEN);
    this.message = message;
  }
}

export default Forbidden;
