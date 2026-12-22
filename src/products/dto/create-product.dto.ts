import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString, Min } from "class-validator";

export class CreateProductDto {
    @ApiProperty({ example: "Mechnical Keyword" })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 'Hot-swappable wireless tactile keyboard' })
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({ example: 123.99 })
    @IsNumber()
    @Min(0)
    price: number;

    @ApiProperty({ example: 'Electronics' })
    @IsString()
    @IsNotEmpty()
    category: string;

    @ApiPropertyOptional({ example: ['wireless', 'rgb', 'mechanical'] })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    tags?: string[];

    @ApiPropertyOptional({ example: { switch: 'Brown', battery: '4000mAh' } })
    @IsOptional()
    @IsObject()
    specs?: Record<string, string>;
}
