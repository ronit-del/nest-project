import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsMongoId, IsUUID, Min } from 'class-validator';

export class CreateOrderDto {
    @ApiProperty({
        description: 'User UUID from PostgreSQL',
        example: 'a1b2c3d4-e5f6-4789-abcd-ef1234567890',
    })
    @IsUUID()
    userId: string;

    @ApiProperty({
        description: 'Product ObjectId from MongoDB',
        example: '6b2a7aa2a04ca71c1b74b5c5',
    })
    @IsMongoId()
    productId: string;

    @ApiProperty({ example: 2, minimum: 1 })
    @IsInt()
    @Min(1)
    quantity: number;
}