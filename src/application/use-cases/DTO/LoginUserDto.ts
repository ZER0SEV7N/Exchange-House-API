//src/application/use-cases/DTO/LoginUserDto.ts
//DTO para iniciar sesión de un usuario
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
export class LoginUserDto {
    @IsEmail({}, { message: 'Debe proporcionar un email (email) válido' })
    @IsNotEmpty({ message: 'El email (email) es obligatorio' })
    email: string;

    @IsString({ message: 'La contraseña (password) debe ser un texto' })
    @IsNotEmpty({ message: 'La contraseña (password) es obligatoria' })
    password: string;
}