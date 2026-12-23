import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.ts';
import { AppService } from './app.service.ts';
import { AuthModule } from './auth/auth.module.ts';
import { ProductsModule } from './products/products.module.ts';
import { DatabaseModule } from './database/database.module.ts';
import { SearchModule } from './search/search.module.ts';
import { OrdersModule } from './orders/orders.module.ts';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        DatabaseModule,
        SearchModule,
        AuthModule,
        ProductsModule,
        OrdersModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }