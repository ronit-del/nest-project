import { Module } from '@nestjs/common';
import { ProductsService } from './products.service.ts';
import { ProductsController } from './products.controller.ts';
import { Product, ProductSchema } from './entities/product.entity.ts';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
    imports: [MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema }]),],
    controllers: [ProductsController],
    providers: [ProductsService],
    exports: [ProductsService],
})
export class ProductsModule { }
