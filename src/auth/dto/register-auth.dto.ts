import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsNotEmpty, IsStrongPassword, MinLength, Matches } from 'class-validator';

export class CreateAuthDto {
    @ApiProperty({ example: 'John Doe' })
    @IsString({ message: 'Name must be in string' })
    @IsNotEmpty({ message: 'Name should not be empty' })
    name: string;

    @ApiProperty({ example: 'john@exmaple.com' })
    @IsNotEmpty({ message: 'Email should not be empty' })
    @IsEmail({}, { message: 'Email must be a valid email address' })
    email: string;

    @ApiProperty({ example: 'John@123' })
    @IsNotEmpty({ message: 'Password should not be empty' })
    @IsString({ message: 'Password must be a string' })
    @MinLength(8, {
        message: 'Password must be at least 8 characters long.',
    })
    @Matches(/[a-z]/, {
        message: 'Password must contain at least one lowercase letter.',
    })
    @Matches(/[A-Z]/, {
        message: 'Password must contain at least one uppercase letter.',
    })
    @Matches(/[0-9]/, {
        message: 'Password must contain at least one number.',
    })
    @Matches(/[^a-zA-Z0-9]/, {
        message: 'Password must contain at least one special character.',
    })
    password: string;
}
