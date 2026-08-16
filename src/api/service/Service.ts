import { Institutions } from '../../models/institutions-model';
import { FinboticsInternalHTTPError } from '../../errors';
import { ErrorCode, HttpStatus } from '../../errors/codes';
import { BadRequest } from '../../errors/helpers';

interface IInstitution {
  institutions: any;
  pagination: {
    pages: number;
    offset: number;
    limit: number;
    totalPages: number;
  };
}

interface IService {
  sync(institutions: IInstitution[]): Promise<string>;
  searchInstitutionsByName(text: string): Promise<Array<Institutions>>;
  lookupInstitutions(page: number, limit: number): Promise<IInstitution>;
  getInstitutionById(id: string): Promise<Object>;
}

class Service implements IService {
  private db: any;

  constructor(db: any) {
    this.db = db;
  }

  async sync(institutions: IInstitution[]): Promise<string> {
    try {
      this.db.bulkWriteToDB(institutions);
    } catch (err: any) {
      throw new FinboticsInternalHTTPError(
        'Internal Server Error',
        ErrorCode.INTERNAL,
        HttpStatus.INTERNAL_SERVER_ERROR,
        true,
        { errReason: err.message }
      );
    }

    return 'Inserted institutions';
  }

  async searchInstitutionsByName(text: any): Promise<Array<Institutions>> {
    let res;
    try {
      res = await this.db.searchByName.searchInstitutionByName(text);
    } catch (err: any) {
      throw new FinboticsInternalHTTPError(
        'Internal Server Error',
        ErrorCode.INTERNAL,
        HttpStatus.INTERNAL_SERVER_ERROR,
        true,
        { errReason: err.message }
      );
    }

    return res;
  }

  async lookupInstitutions(page: number, limit: number): Promise<IInstitution> {
    const offset: number = (page - 1) * limit;

    if (!page || !limit) {
      throw new BadRequest('Page or limit are provided');
    }

    const count = await this.db.getList.countInstitutions();
    const totalPages: number = Math.ceil(count / limit);

    try {
      const institutions = await this.db.getList.lookupInstitutions(
        limit,
        offset
      );

      return {
        institutions,
        pagination: {
          pages: page,
          limit,
          offset,
          totalPages,
        },
      };
    } catch (err: any) {
      throw new FinboticsInternalHTTPError(
        'Internal Server Error',
        ErrorCode.INTERNAL,
        HttpStatus.INTERNAL_SERVER_ERROR,
        true,
        { errReason: err.message }
      );
    }
  }

  async getInstitutionById(id: string) {
    let res;
    try {
      res = this.db.getById.getInstitutionById(id);
    } catch (err: any) {
      throw new FinboticsInternalHTTPError(
        'Internal Server Error',
        ErrorCode.INTERNAL,
        HttpStatus.INTERNAL_SERVER_ERROR,
        true,
        { errReason: err.message }
      );
    }
    return res;
  }
}

export default Service;
