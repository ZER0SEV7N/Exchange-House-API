//src/application/use-cases/RegisterUserUseCase.ts
//Caso de uso para registrar un nuevo usuario
import { Injectable, Inject, ConflictException } from "@nestjs/common";
import { User } from "../../domain/entities/User";
import type { IUserRepository } from "../../domain/ports/IUserRepository";
import { I_USER_REPOSITORY } from "../../domain/ports/IUserRepository";
import type { IPasswordHasher } from "../../domain/ports/IPasswordHasher";
import { I_PASSWORD_HASHER } from "../../domain/ports/IPasswordHasher";
import type { IEmailService } from "../../domain/ports/IEmailService";
import { I_EMAIL_SERVICE } from "../../domain/ports/IEmailService";
import { RegisterUserDto } from "./DTO/RegisterUserDto";

@Injectable()
export class RegisterUserUseCase {
    constructor (
        @Inject(I_USER_REPOSITORY) private readonly userRepository: IUserRepository, //Inyectamos el repositorio de usuarios
        @Inject(I_PASSWORD_HASHER) private readonly passwordHasher: IPasswordHasher, //Inyectamos el hasher de contraseñas
        @Inject(I_EMAIL_SERVICE) private readonly emailService: IEmailService //Inyectamos el servicio de correo electronico
    ) {}

    //Metodo para registrar un nuevo usuario
    async execute(data: RegisterUserDto): Promise<User> {
        const existingUser = await this.userRepository.findByEmail(data.email)
        if(existingUser) throw new ConflictException("El correo ya esta registrado"); //Si ya existe un usuario con el mismo correo, lanzamos un error

        const hashedPassword = await this.passwordHasher.hash(data.password); //Hasheamos la contraseña

        const newUser = new User(
            null, //ID Autogenerado
            data.name,
            data.lastName,
            data.email,
            hashedPassword
        );

        const createdUser = await this.userRepository.create(newUser); //Creamos el nuevo usuario en la base de datos

        await this.emailService.sendWelcomeEmail(createdUser.email, createdUser.name); //Enviamos un correo de bienvenida

        return createdUser; //Devolvemos el usuario creado
    }
}