import { IsString, IsNotEmpty, IsNumber,Min, Max, IsOptional } from "class-validator";
import { Type } from "class-transformer";

export class CreateCourseDto{
    
    @IsNotEmpty()
    @IsString()
    name:string;

    @IsNotEmpty()
    @IsString()
    code: string;
    
    @IsNotEmpty()
    @IsString()
    instructor: string;
    
    @Type(()=> Number)
    @IsNumber()
    @Min(1)
    @Max(6)
    credits: number;
    
    @IsOptional()
    @IsString()
    description?: string;
}