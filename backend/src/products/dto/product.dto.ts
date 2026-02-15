import { IsString, IsNumber, IsOptional, IsArray, Min } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsOptional()
  @IsNumber()
  comparePrice?: number;

  @IsString()
  categoryId: string;

  @IsNumber()
  @Min(0)
  stockQuantity: number;

  @IsOptional()
  @IsArray()
  images?: string[];

  @IsOptional()
  specifications?: Record<string, any>;
}

export class UpdateProductDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  @IsNumber()
  stockQuantity?: number;

  @IsOptional()
  @IsArray()
  images?: string[];

  @IsOptional()
  status?: 'active' | 'draft' | 'archived';
}
