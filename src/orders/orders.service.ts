import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { Order, OrderStatus } from './entities/order.entity.ts';
import { CreateOrderDto } from './dto/create-order.dto.ts';
import { AuthService } from '../auth/auth.service.ts';
import { ProductsService } from '../products/products.service.ts';

@Injectable()
export class OrdersService {
    constructor(
        @InjectModel(Order)
        private readonly orderModel: typeof Order,
        @Inject(Sequelize)
        private readonly sequelize: Sequelize,
        @Inject(AuthService)
        private readonly authService: AuthService,
        @Inject(ProductsService)
        private readonly productsService: ProductsService,
    ) { }

    async create(dto: CreateOrderDto): Promise<Order> {
        // 1. Validate User exists in PostgreSQL
        const user = await this.authService.findOne(dto.userId as any);
        if (!user) {
            throw new NotFoundException(`User ${dto.userId} does not exist in PostgreSQL`);
        }

        // 2. Fetch Product snapshot from MongoDB (throws NotFoundException if missing)
        const product = await this.productsService.findOne(dto.productId);
        const unitPrice = Number(product.price);
        const totalPrice = Number((unitPrice * dto.quantity).toFixed(2));

        // 3. Persist Order inside a MariaDB ACID Transaction via Sequelize
        return this.sequelize.transaction(async (transaction) => {
            return this.orderModel.create({
                userId: dto.userId,
                productId: dto.productId,
                productName: product.name,
                quantity: dto.quantity,
                unitPrice,
                totalPrice,
                status: OrderStatus.PENDING,
            }, { transaction });
        });
    }

    async findAll(): Promise<Order[]> {
        return this.orderModel.findAll({
            order: [['createdAt', 'DESC']],
        });
    }

    async findOne(id: string): Promise<Order> {
        const order = await this.orderModel.findByPk(id);
        if (!order) {
            throw new NotFoundException(`Order ${id} not found in MariaDB`);
        }
        return order;
    }

    async findByUser(userId: string): Promise<Order[]> {
        return this.orderModel.findAll({
            where: { userId },
            order: [['createdAt', 'DESC']],
        });
    }

    async updateStatus(id: string, status: OrderStatus): Promise<Order> {
        return this.sequelize.transaction(async (transaction) => {
            const order = await this.orderModel.findByPk(id, { transaction });
            if (!order) {
                throw new NotFoundException(`Order ${id} not found in MariaDB`);
            }

            if (order.status === OrderStatus.CANCELLED && status !== OrderStatus.CANCELLED) {
                throw new BadRequestException('Cannot transition a cancelled order');
            }

            order.status = status;
            await order.save({ transaction });
            return order;
        });
    }

    async remove(id: string): Promise<{ deleted: boolean; id: string }> {
        const deletedCount = await this.orderModel.destroy({ where: { id } });
        if (!deletedCount) {
            throw new NotFoundException(`Order ${id} not found in MariaDB`);
        }
        return { deleted: true, id };
    }
}