import { NextFunction, Request, Response } from 'express';
import errorHandler from './errorHandler';
import { ErrorCode, HttpStatus } from '../errors/codes';
import { FinboticsInternalHTTPError } from '../errors';
import { ErrorMessageHelper } from '../errors/helpers';

jest.mock('../errors/helpers', () => ({
  ErrorMessageHelper: {
    makeError: jest.fn().mockReturnValue({
      message: 'I am an error message',
      code: 'BAD_REQUEST',
      statusCode: 400,
      isOperational: true,
    }),
  },
}));
jest.mock('../errors/codes', () => ({
  ErrorCode: {
    BAD_REQUEST: 'BAD_REQUEST',
  },
  HttpStatus: {
    BAD_REQUEST: 400,
  },
}));

let req: Partial<Request>;
let res: Partial<Response>;
let next: NextFunction;
let err = {} as FinboticsInternalHTTPError;
describe('error handler fn test', () => {
  beforeEach(() => {
    req = {};
    res = {};
    jest.clearAllMocks();
  });
  it('should send back an error (status 400)', () => {
    next = jest.fn();
    res.status = jest.fn().mockReturnValue({ send: jest.fn() });

    err = {
      name: 'Error',
      message: 'I am an error message',
      code: ErrorCode.BAD_REQUEST,
      statusCode: HttpStatus.BAD_REQUEST,
      isOperational: true,
      stack: 'I am a stackTrace',
    };

    errorHandler(
      err as FinboticsInternalHTTPError,
      req as Request,
      res as Response,
      next as NextFunction
    );

    expect(next).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledTimes(1);
    expect(res.status(400).send).toHaveBeenCalledWith({
      code: 'BAD_REQUEST',
      errorDetails: undefined,
      msg: 'I am an error message',
      stack: undefined,
    });
    expect(ErrorMessageHelper.makeError).toHaveBeenCalledTimes(1);
    expect(ErrorMessageHelper.makeError).toHaveBeenCalledWith(err);
  });

  it('should send back an error (status 404)', () => {
    next = jest.fn();
    res.status = jest.fn().mockReturnValue({ send: jest.fn() });

    err = {} as FinboticsInternalHTTPError;
    (ErrorMessageHelper.makeError as jest.Mock).mockReturnValueOnce({
      message: 'I am an error message',
      code: 'NOT_FOUND',
      statusCode: 404,
      isOperational: true,
    });

    errorHandler(
      err as FinboticsInternalHTTPError,
      req as Request,
      res as Response,
      next as NextFunction
    );
    expect(next).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledTimes(1);
    expect(res.status(404).send).toHaveBeenCalledWith({
      code: 'NOT_FOUND',
      msg: 'I am an error message',
    });
    expect(ErrorMessageHelper.makeError).toHaveBeenCalledTimes(1);
    expect(ErrorMessageHelper.makeError).toHaveBeenCalledWith(err);
  });

  it('should send back an error (status 403)', () => {
    next = jest.fn();
    res.status = jest.fn().mockReturnValue({ send: jest.fn() });

    err = {} as FinboticsInternalHTTPError;
    (ErrorMessageHelper.makeError as jest.Mock).mockReturnValueOnce({
      message: 'I am an error message',
      code: 'FORBIDDEN',
      statusCode: 403,
      isOperational: true,
    });

    errorHandler(
      err as FinboticsInternalHTTPError,
      req as Request,
      res as Response,
      next as NextFunction
    );
    expect(next).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledTimes(1);
    expect(res.status(403).send).toHaveBeenCalledWith({
      code: 'FORBIDDEN',
      msg: 'I am an error message',
    });
    expect(ErrorMessageHelper.makeError).toHaveBeenCalledTimes(1);
    expect(ErrorMessageHelper.makeError).toHaveBeenCalledWith(err);
  });
});
