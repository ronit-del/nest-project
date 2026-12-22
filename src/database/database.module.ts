import { Module } from '@nestjs/common';
import { PostgresDatabaseModule } from './postgres/postgres.module.ts';
import { MariaDbDatabaseModule } from './mariadb/mariadb.module.ts';
import { MongoDatabaseModule } from './mongodb/mongodb.module.ts';
import { RedisDatabaseModule } from './redis/redis.module.ts';

@Module({
    imports: [
        PostgresDatabaseModule,
        MariaDbDatabaseModule,
        MongoDatabaseModule,
        RedisDatabaseModule,
    ],
    exports: [
        PostgresDatabaseModule,
        MariaDbDatabaseModule,
        MongoDatabaseModule,
        RedisDatabaseModule,
    ],
})
export class DatabaseModule { }