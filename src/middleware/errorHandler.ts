import { Request, Response, NextFunction } from 'express';
import { FinboticsInternalHTTPError } from '../errors';
import { ErrorMessageHelper } from '../errors/helpers';

export default (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  const error: FinboticsInternalHTTPError = ErrorMessageHelper.makeError(
    err as FinboticsInternalHTTPError
  );
  const { message, code, statusCode, details, stack } = error;

  _next();

  return res.status(statusCode || 500).send({
    code,
    msg: message,
    ...(process.env.NODE_ENV !== 'production' && {
      errorDetails: details,
      stack,
    }),
  });
};
