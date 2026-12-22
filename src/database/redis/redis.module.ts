import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { ConfigService } from '@nestjs/config';
import KeyvRedis from '@keyv/redis';

@Module({
    imports: [
        CacheModule.registerAsync({
            isGlobal: true,
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                stores: [new KeyvRedis(config.get<string>('REDIS_URL'))],
            }),
        }),
    ],
    exports: [CacheModule],
})
export class RedisDatabaseModule { }