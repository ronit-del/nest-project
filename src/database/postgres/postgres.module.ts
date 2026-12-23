import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                type: 'postgres',
                url: config.get<string>('POSTGRES_URL'),
                autoLoadEntities: true,
                synchronize: config.get<string>('NODE_ENV') !== 'production',
            }),
        }),
    ],
    exports: [TypeOrmModule],
})
export class PostgresDatabaseModule { }
