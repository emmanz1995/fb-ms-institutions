import axios, { AxiosInstance } from 'axios';
import { Institutions } from '../models/institutions-model';
import { IConnector, ITokens } from './type';
import { FinboticsInternalHTTPError } from '../errors';
import { ErrorCode, HttpStatus } from '../errors/codes';
import { NotAuthorized } from '../errors/helpers';
import { GcAuthManager } from '../helpers';

class ApiConnector implements IConnector {
  private readonly api: AxiosInstance;
  constructor(baseURL: string) {
    this.api = axios.create({
      baseURL,
    });
  }

  async getInstitutions(): Promise<Array<Institutions>> {
    const getToken = new GcAuthManager();
    const accessToken = await getToken.getGCToken();

    if (!accessToken) {
      throw new NotAuthorized('Access denied');
    }

    let data: Array<Institutions> = [];

    const searchParams = new URLSearchParams();
    searchParams.append('country', 'GB');

    try {
      ({ data } = await this.api({
        url: '/api/v2/institutions',
        method: 'GET',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        params: searchParams,
      }));
    } catch (err: any) {
      const errReason =
        err?.response?.data?.detail ||
        err.data?.message?.toString() ||
        err.message?.toString();
      throw new FinboticsInternalHTTPError(
        'Unable to get institutions',
        ErrorCode.INTERNAL,
        HttpStatus.INTERNAL_SERVER_ERROR,
        true,
        { errReason }
      );
    }
    return data;
  }
}

export default ApiConnector;
