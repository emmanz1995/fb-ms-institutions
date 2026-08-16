import { CronJob } from 'cron';
import { APIConnector, InstitutionService } from './connector';
import { Service } from './api/service';
import { institutions } from './mongo';
import {
  BulkOps,
  GetList,
  SearchInstitutions,
  GetById,
} from './mongo/operations';
import { getCreds } from './helpers';

const { baseUrl } = getCreds();

// polymorphic api/filesystem switcher
const connector = new APIConnector(baseUrl);
const institutionService = new InstitutionService(connector);

const searchByName = new SearchInstitutions(institutions);
const getList = new GetList(institutions);
const getById = new GetById(institutions);
const bulkWriteToDB = new BulkOps(institutions);
export const service = new Service({
  searchByName,
  getList,
  getById,
  bulkWriteToDB,
});

const bulkOperation = new BulkOps(institutions);

export const startSyncingJob = () => {
  new CronJob(
    '* * 16 1 1 7',
    // '* * * * * *',
    async function () {
      await bulkOperation.bulkWriteInstitutions(
        await institutionService.getInstitutions()
      );
      console.log('Institutions sync successful 🚀');
    },
    null, // onComplete
    true
  );
};
