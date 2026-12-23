import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ElasticsearchService } from '@nestjs/elasticsearch';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { Product, ProductDocument } from './entities/product.entity.ts';
import { CreateProductDto } from './dto/create-product.dto.ts';
import { UpdateProductDto } from './dto/update-product.dto.ts';

@Injectable()
export class ProductsService {
    private readonly esIndex = 'products';
    private readonly allProductsCacheKey = 'products:all';

    constructor(
        @InjectModel(Product.name)
        private readonly productModel: Model<ProductDocument>,
        @Inject(ElasticsearchService)
        private readonly elasticsearchService: ElasticsearchService,
        @Inject(CACHE_MANAGER)
        private readonly cacheManager: Cache,
    ) { }

    async create(dto: CreateProductDto) {
        // 1. Save in MongoDB
        const created = await this.productModel.create(dto);

        // 2. Index into Elasticsearch
        await this.elasticsearchService.index({
            index: this.esIndex,
            id: created._id.toString(),
            document: {
                name: created.name,
                description: created.description,
                price: created.price,
                category: created.category,
                tags: created.tags,
            },
            refresh: true,
        });

        // 3. Invalidate Redis list cache
        await this.cacheManager.del(this.allProductsCacheKey);

        return created;
    }

    async findAll() {
        // Check Redis cache first
        const cached = await this.cacheManager.get<Product[]>(this.allProductsCacheKey);
        if (cached) {
            return { source: 'redis-cache', data: cached };
        }

        // Fallback to MongoDB query and store in Redis for 60 seconds
        const products = await this.productModel.find().sort({ createdAt: -1 }).lean();
        await this.cacheManager.set(this.allProductsCacheKey, products, 60_000);

        return { source: 'mongodb', data: products };
    }

    async search(query: string) {
        // Step 1: Search products in Elasticsearch
        const result = await this.elasticsearchService.search({
            index: this.esIndex,
            query: {
                multi_match: {
                    query: query,
                    fields: ['name^3', 'description', 'category^2', 'tags'],
                    fuzziness: 'AUTO',
                },
            },
        });

        // Step 2: Get search results
        const hits = result.hits.hits;

        // If no results found, return an empty array
        if (hits.length === 0) return [];

        // Step 3: Get product IDs from Elasticsearch results
        const productIds = hits.map((hit) => hit._id).filter((id) => id !== undefined);

        // Step 4: Find which products actually exist in MongoDB
        const existingProducts = await this.productModel.find({ _id: { $in: productIds } }).select('_id').lean();

        // Step 5: Get IDs of existing products
        const existingProductIds = existingProducts.map((product) => product._id.toString());

        // Step 6: Return only products that exist in MongoDB
        const finalResults = hits.filter((hit) => typeof hit._id === 'string' && existingProductIds.includes(hit._id)).map((hit) => ({
            id: hit._id,
            score: hit._score,
            ...(hit._source as Record<string, unknown>),
        }));

        return finalResults;
    }

    async findOne(id: string) {
        const product = await this.productModel.findById(id).lean();
        if (!product) {
            throw new NotFoundException(`Product ${id} not found`);
        }

        return product;
    }

    async update(id: string, dto: UpdateProductDto) {
        const updated = await this.productModel.findByIdAndUpdate(id, dto, { new: true }).lean();
        if (!updated) {
            throw new NotFoundException(`Product ${id} not found`);
        }

        await this.elasticsearchService.update({
            index: this.esIndex,
            id,
            doc: dto,
            refresh: true,
        });

        await this.cacheManager.del(this.allProductsCacheKey);

        return updated;
    }

    async remove(id: string) {
        const deleted = await this.productModel.findByIdAndDelete(id).lean();
        if (!deleted) {
            throw new NotFoundException(`Product ${id} not found`);
        }

        await this.elasticsearchService.delete({
            index: this.esIndex,
            id,
            refresh: true,
        });

        await this.cacheManager.del(this.allProductsCacheKey);

        return { deleted: true, id };
    }
}