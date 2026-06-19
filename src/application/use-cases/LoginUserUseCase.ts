//src/application/use-cases/LoginUserUseCase.ts
//Caso de uso para iniciar sesión de un usuario
import { Injectable, Inject, UnauthorizedException } from "@nestjs/common";
import { I_USER_REPOSITORY } from "../../domain/ports/IUserRepository";
import type { IUserRepository } from "../../domain/ports/IUserRepository";
import { I_PASSWORD_HASHER } from "../../domain/ports/IPasswordHasher";
import type { IPasswordHasher } from "../../domain/ports/IPasswordHasher";
import { I_JWT_SERVICE } from "../../domain/ports/IJwtService";
import type { IJwtService } from "../../domain/ports/IJwtService";
import { LoginUserDto } from "./DTO/LoginUserDto";

@Injectable()
export class LoginUserUseCase {
    constructor (
        @Inject(I_USER_REPOSITORY) private readonly userRepository: IUserRepository, //Inyectamos el repositorio de usuarios
        @Inject(I_PASSWORD_HASHER) private readonly passwordHasher: IPasswordHasher, //Inyectamos el hasher de contraseñas
        @Inject(I_JWT_SERVICE) private readonly jwtService: IJwtService //Inyectamos el servicio de JWT
    ) {}

    async execute(data: LoginUserDto): Promise<{ accessToken: string }> {
        const user = await this.userRepository.findByEmail(data.email); //Buscamos el usuario por su email
        if (!user) throw new UnauthorizedException("Credenciales Invalidas"); //Si no existe el usuario, lanzamos un error

        const isPasswordValid = await this.passwordHasher.compare(data.password, user.password); //Comparamos la contraseña ingresada con el hash almacenado
        if(!isPasswordValid) throw new UnauthorizedException("Credenciales Invalidas"); //Si la contraseña no es valida, lanzamos un error

        const payload = { sub: user.id, email: user.email }; //Creamos el payload para el token JWT
        const accessToken = await this.jwtService.generateToken(payload); //Generamos el token JWT
        
        return { accessToken }; //Devolvemos el token JWT
    }
}