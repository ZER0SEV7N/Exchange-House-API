//src/infrastructure/modules/User.Module.ts
//Modulo de usuario
//En este modulo se registran los casos de uso, repositorios y servicios relacionados con el usuario
import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { JwtModule } from "@nestjs/jwt";

//Importamos los esquemas, repositorios, servicios y casos de uso para el modulo de usuario
import { UserEntity, UserSchema } from "../database/schemas/User.Schema";
import { MongoUserRepository } from "../database/repository/MongoUserRepository";
import { EmailService } from "../services/Email.Service";
import { BcryptService } from '../security/Bcrypt.Service';
import { NJwtService } from "../security/jwt/NJwt.Service";

//Importamos los casos de uso para el modulo de usuario
import { LoginUserUseCase } from "../../application/use-cases/LoginUserUseCase";
import { RegisterUserUseCase } from "../../application/use-cases/RegisterUserUseCase";

//Inyeccion de dependencias para el modulo de usuario
import { I_PASSWORD_HASHER } from "../../domain/ports/IPasswordHasher";
import { I_EMAIL_SERVICE } from "../../domain/ports/IEmailService";
import { I_USER_REPOSITORY } from "../../domain/ports/IUserRepository";
import { I_JWT_SERVICE } from "../../domain/ports/IJwtService";

//Importar el service de estrategia de autenticacion JWT para proteger las rutas que requieren autenticacion
import { JwtStrategy } from "../security/jwt/Jwt.Strategy";

//Importar el controlador de autenticacion para manejar las rutas de registro e inicio de sesion
import { AuthController } from "../http/controllers/Auth.Controller";

@Module({
    imports: [
        MongooseModule.forFeature([{ name: UserEntity.name, schema: UserSchema }]), //Importamos el esquema de usuario para MongoDB  
        JwtModule.register({
            secret: process.env.JWT_SECRET || "mi_clave_secreta", //Clave secreta para firmar los tokens JWT, se recomienda usar una variable de entorno
            signOptions: { expiresIn: '1h' } //Los tokens JWT expiraran en 1 hora
        }),
    ],
    controllers: [AuthController], //Registramos el controlador de autenticacion para manejar las rutas de registro e inicio de sesion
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
        {
            provide: I_JWT_SERVICE,
            useClass: NJwtService //Usamos el servicio de JWT para generar y verificar tokens
        },
        JwtStrategy, //Registramos la estrategia de autenticacion JWT para proteger las rutas que requieren autenticacion
        RegisterUserUseCase, //El caso de uso para registrar un nuevo usuario
        LoginUserUseCase //El caso de uso para iniciar sesion
    ],
    exports: [RegisterUserUseCase, LoginUserUseCase] //Exportamos los casos de uso para que puedan ser usados en otros modulos
})
export class UserModule {}
