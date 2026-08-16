import { Institutions } from '../models/institutions-model';

export interface IConnector {
  getInstitutions(): Promise<Array<Institutions>>;
}

export interface ITokens {
  access: string;
  access_expires: number;
  refresh: string;
  refresh_expires: number;
}
