import NodeCache from 'node-cache';
import axios, { AxiosInstance } from 'axios';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { NotAuthorized } from '../errors/helpers';
import { ITokens } from '../connector/type';
import { getCreds } from './get-creds';

const { baseUrl, secretKey, secretId } = getCreds();

class GcAuthManager {
  private readonly cacheInstance: NodeCache;
  private readonly api: AxiosInstance;
  constructor() {
    this.cacheInstance = new NodeCache({});
    this.api = axios.create({
      baseURL: baseUrl,
    });
  }

  async generateToken(): Promise<ITokens> {
    try {
      const { data } = await this.api({
        url: '/api/v2/token/new/',
        method: 'POST',
        data: {
          secret_id: secretId,
          secret_key: secretKey,
        },
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      });

      return data;
    } catch (err: any) {
      throw new NotAuthorized('Failed to get token');
    }
  }

  async getGCToken(): Promise<any> {
    if (this.cacheInstance.get('token')) {
      return this.cacheInstance.get('token');
    }
    const { access } = await this.generateToken();
    const decodedToken = jwt.decode(access) as JwtPayload;

    const { exp } = decodedToken as any;
    const ttl = exp - Math.floor(Date.now() / 1000);
    this.cacheInstance.set('token', access, ttl);

    return access;
  }
}

export default GcAuthManager;
