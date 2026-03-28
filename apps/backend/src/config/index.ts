import dotenv from 'dotenv';
dotenv.config();

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3000', 10),
  db: {
    postgres: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/learnflow',
    mongo: process.env.MONGO_URI || 'mongodb://root:example@localhost:27017/learnflow_docs?authSource=admin',
    redis: process.env.REDIS_URL || 'redis://localhost:6379'
  }
};
