//src/application/use-cases/DTO/RegisterUserDto.ts
//DTO para registrar un nuevo usuario
import { IsString, IsEmail, IsNotEmpty, MinLength } from 'class-validator';
export class RegisterUserDto {
    @IsString({ message: 'El nombre (name) debe ser un texto' })
    @IsNotEmpty({ message: 'El nombre (name) es obligatorio' })
    name: string; //Nombre del usuario

    @IsString({ message: 'El apellido (lastName) debe ser un texto' })
    @IsNotEmpty({ message: 'El apellido (lastName) es obligatorio' })
    lastName: string; //Apellido del usuario

    @IsEmail({}, { message: 'Debe proporcionar un email (email) válido' })
    @IsNotEmpty({ message: 'El email (email) es obligatorio' })
    email: string; //Email del usuario

    @IsString({ message: 'La contraseña (password) debe ser un texto' })
    @IsNotEmpty({ message: 'La contraseña (password) es obligatoria' })
    @MinLength(6, { message: 'La contraseña (password) debe tener al menos 6 caracteres' })
    password: string; //Contraseña del usuario
}