import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
    imports: [
        SequelizeModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                dialect: 'mariadb',
                uri: config.get<string>('MARIADB_URL'),
                autoLoadModels: true,
                synchronize: config.get<string>('NODE_ENV') !== 'production',
                logging: false,
            }),
        }),
    ],
    exports: [SequelizeModule],
})
export class MariaDbDatabaseModule { }