import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginAuthDto {
    @ApiProperty({ example: 'john@exmaple.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'John@123' })
    @IsString()
    @MinLength(6)
    password: string;
}