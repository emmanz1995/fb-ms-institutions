import axios, { AxiosError } from 'axios';
import { ZodError } from 'zod';
import { Error } from 'mongoose';
import _ from 'lodash';
import { ErrorCode, HttpStatus } from '../codes';
import { FinboticsInternalHTTPError } from '../index';

class ErrorMessageHelper {
  static makeError(
    err: FinboticsInternalHTTPError
  ): FinboticsInternalHTTPError {
    if (err instanceof FinboticsInternalHTTPError) {
      return err;
    }

    if (this.isAxiosError(err)) {
      return this.handleAxiosErrors(err);
    }

    if (this.isZodError(err)) {
      return this.handleZodErrors(err);
    }

    if (this.isMongooseError(err)) {
      return this.handleMongooseErrors(err);
    }

    return new FinboticsInternalHTTPError(
      'An unexpected error occurred.',
      ErrorCode.INTERNAL,
      HttpStatus.INTERNAL_SERVER_ERROR
    );
  }

  private static isMongooseError(err: any): boolean {
    return err instanceof Error.ValidationError;
  }

  private static handleMongooseErrors(err: any): FinboticsInternalHTTPError {
    const errors = Object.values(err.errors).map((e: any) => ({
      path: e.path,
      message: e.message,
    }));

    console.log('...errors:', errors);
    console.log('...err:', err);
    const message = err.message;
    return new FinboticsInternalHTTPError(
      message,
      ErrorCode.DATABASE_ERROR,
      HttpStatus.BAD_GATEWAY,
      true,
      { errors }
    );
  }

  private static isAxiosError(err: any): boolean {
    return axios.isAxiosError(err);
  }

  private static handleAxiosErrors(
    err: AxiosError
  ): FinboticsInternalHTTPError {
    const message =
      (err?.response?.data as any)?.message ||
      err.message ||
      'External service error';
    const error = new FinboticsInternalHTTPError(
      message,
      ErrorCode.AXIOS_ERROR,
      err.response
        ? (err.response.status as HttpStatus)
        : HttpStatus.BAD_GATEWAY,
      true,
      {
        url: err.config?.url,
        method: err.config?.method,
        response: err.response?.data,
      }
    );
    return error;
  }

  private static isZodError(err: any): boolean {
    return err instanceof ZodError;
  }

  private static handleZodErrors(err: ZodError): FinboticsInternalHTTPError {
    const details = _.map(err.issues, issue => ({
      path: issue.path,
      message: issue.message,
    }));
    const message = err.message || 'Validation error';

    return new FinboticsInternalHTTPError(
      message,
      ErrorCode.BAD_REQUEST,
      HttpStatus.BAD_REQUEST,
      true,
      {
        validationErrors: details,
      }
    );
  }
}

export default ErrorMessageHelper;
