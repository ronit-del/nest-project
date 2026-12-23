import { Body, Controller, Delete, Get, Inject, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { OrdersService } from './orders.service.ts';
import { CreateOrderDto } from './dto/create-order.dto.ts';
import { UpdateOrderStatusDto } from './dto/update-order.dto.ts';

@ApiTags('Orders (MariaDB + Sequelize)')
@Controller('orders')
export class OrdersController {
    constructor(
        @Inject(OrdersService)
        private readonly ordersService: OrdersService,
    ) { }

    @Post()
    @ApiOperation({ summary: 'Create transactional order in MariaDB (validates User in PostgreSQL & Product in MongoDB)' })
    create(@Body() dto: CreateOrderDto) {
        return this.ordersService.create(dto);
    }

    @Get()
    @ApiOperation({ summary: 'List all orders from MariaDB' })
    findAll() {
        return this.ordersService.findAll();
    }

    @Get('user/:userId')
    @ApiOperation({ summary: 'Get order history for a PostgreSQL user UUID' })
    findByUser(@Param('userId', ParseUUIDPipe) userId: string) {
        return this.ordersService.findByUser(userId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get single order by UUID from MariaDB' })
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.ordersService.findOne(id);
    }

    @Patch(':id/status')
    @ApiOperation({ summary: 'Update order status inside a Sequelize transaction' })
    updateStatus(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() dto: UpdateOrderStatusDto,
    ) {
        return this.ordersService.updateStatus(id, dto.status);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete order from MariaDB' })
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.ordersService.remove(id);
    }
}