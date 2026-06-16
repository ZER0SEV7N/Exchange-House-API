//src/infrastructure/modules/User.Module.ts
//Modulo de usuario
import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { UserEntity, UserSchema } from "../database/schemas/User.Schema";
import { MongoUserRepository } from "../database/repository/MongoUserRepository";
import { BcryptService } from '../security/Bcrypt.Service';
import { I_PASSWORD_HASHER } from "../../domain/ports/IPasswordHasher";
import { I_EMAIL_SERVICE } from "../../domain/ports/IEmailService";
import { I_USER_REPOSITORY } from "../../domain/ports/IUserRepository";
import { RegisterUserUseCase } from "../../application/use-cases/RegisterUserUseCase";
import { EmailService } from "../services/Email.Service";

@Module({
    imports: [
        MongooseModule.forFeature([{ name: UserEntity.name, schema: UserSchema }]) //Importamos el esquema de usuario para MongoDB  
    ],
    providers: [
        {
            provide: I_USER_REPOSITORY,
            useClass: MongoUserRepository //Usamos el repositorio de usuario para MongoDB
        },
        {
            provide: I_PASSWORD_HASHER,
            useClass: BcryptService //Usamos el servicio de bcrypt para hashear las contraseñas
        },
        {
            provide: I_EMAIL_SERVICE,
            useClass: EmailService, //Usamos el servicio de correo electronico para enviar correos de bienvenida y restablecimiento de contraseña
        },
        RegisterUserUseCase //El caso de uso para registrar un nuevo usuario
    ],
    exports: [RegisterUserUseCase] //Exportamos el caso de uso para que pueda ser usado en otros modulos
})
export class UserModule {}
