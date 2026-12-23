import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { OrdersService } from './orders.service.ts';
import { OrdersController } from './orders.controller.ts';
import { Order } from './entities/order.entity.ts';
import { AuthModule } from '../auth/auth.module.ts';
import { ProductsModule } from '../products/products.module.ts';

@Module({
    imports: [
        SequelizeModule.forFeature([Order]),
        AuthModule,
        ProductsModule,
    ],
    controllers: [OrdersController],
    providers: [OrdersService],
    exports: [OrdersService],
})
export class OrdersModule { }