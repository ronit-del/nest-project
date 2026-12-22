import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ElasticsearchModule } from '@nestjs/elasticsearch';

@Global()
@Module({
    imports: [
        ElasticsearchModule.registerAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                node: config.get<string>('ELASTICSEARCH_NODE'),
            }),
        }),
    ],
    exports: [ElasticsearchModule],
})
export class SearchModule { }