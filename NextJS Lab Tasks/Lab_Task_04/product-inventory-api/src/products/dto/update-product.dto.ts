import { IsString, IsNumber, IsBoolean, IsNotEmpty,
         IsPositive, Min, ValidateIf } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateProductDto {

    @IsString()
    @IsNotEmpty()
    name: string;

    @ValidateIf((_, value) => value !== null)
    @IsString()
    description: string | null;

    @IsNumber()
    @IsPositive()
    @Type(() => Number)
    price: number;

    @IsNumber()
    @Min(0)
    @Type(() => Number)
    stock: number;

    @IsString()
    @IsNotEmpty()
    category: string;

    @IsBoolean()
    isActive: boolean;
}