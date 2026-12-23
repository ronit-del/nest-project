import { Body, Controller, Delete, Get, Inject, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ProductsService } from './products.service.ts';
import { CreateProductDto } from './dto/create-product.dto.ts';
import { UpdateProductDto } from './dto/update-product.dto.ts';

@ApiTags('Products (MongoDB + ElasticSearch + Redis)')
@Controller('products')
export class ProductsController {
    constructor(
        @Inject(ProductsService)
        private readonly productsService: ProductsService,
    ) { }

    @ApiOperation({ summary: 'Create product in MongoDB & index in Elasticsearch' })
    @Post()
    create(@Body() dto: CreateProductDto) {
        return this.productsService.create(dto);
    }

    @ApiOperation({ summary: 'List products (cached in Redis)' })
    @Get()
    findAll() {
        return this.productsService.findAll();
    }

    @ApiOperation({ summary: 'Fuzzy full-text search via Elasticsearch' })
    @Get('search')
    @ApiQuery({ name: 'q', example: 'keybord' })
    search(@Query('q') q: string) {
        return this.productsService.search(q);
    }

    @ApiOperation({ summary: 'Fetch an existing product by ID' })
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.productsService.findOne(id);
    }

    @ApiOperation({ summary: 'Update an existing product by ID' })
    @Patch(':id')
    update(@Param('id') id: string, @Body() dto: UpdateProductDto) {
        return this.productsService.update(id, dto);
    }

    @ApiOperation({ summary: 'Delete an existing product by ID' })
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.productsService.remove(id);
    }
}