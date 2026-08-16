import { IConnector } from './type';
import { Institutions } from '../models/institutions-model';

class InstitutionService {
  constructor(private readonly connector: IConnector) {}

  async getInstitutions(): Promise<Institutions[]> {
    return this.connector.getInstitutions();
  }
}

export default InstitutionService;
