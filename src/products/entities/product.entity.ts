import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true })
export class Product {
    @Prop({ required: true, trim: true })
    name: string;

    @Prop({ required: true })
    description: string;

    @Prop({ required: true, min: 0 })
    price: number;

    @Prop({ required: true, index: true })
    category: string;

    @Prop({ type: [String], default: [] })
    tags: string[];

    // Flexible key-value specs (great for practicing MongoDB document modeling)
    @Prop({ type: Map, of: String, default: {} })
    specs: Record<string, string>;
}

export const ProductSchema = SchemaFactory.createForClass(Product);