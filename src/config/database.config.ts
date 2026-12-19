import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  uri:
    process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/CNPM_19-12_Dat',
  dbName: process.env.MONGO_DB_NAME || 'CNPM_19-12_Dat',
}));
