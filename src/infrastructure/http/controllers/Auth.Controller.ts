//src/infrastructure/http/controllers/Auth.Controller.ts
//Controlador de autenticacion para manejar las rutas de registro e inicio de sesion
import { Controller, Post, Body, } from "@nestjs/common";
import { RegisterUserDto } from "../../../application/use-cases/DTO/RegisterUserDto";
import { LoginUserDto } from "../../../application/use-cases/DTO/LoginUserDto";
import { RegisterUserUseCase } from "../../../application/use-cases/RegisterUserUseCase";
import { LoginUserUseCase } from "../../../application/use-cases/LoginUserUseCase";

//Controlador de autenticacion
//API: /api/auth
@Controller("api/auth")
export class AuthController {
    constructor (
        private readonly registerUserUseCase: RegisterUserUseCase, //Inyectamos el caso de uso para registrar un nuevo usuario
        private readonly loginUserUseCase: LoginUserUseCase //Inyectamos el caso de uso para iniciar sesion de un usuario
    ) {}

    //POST: /api/auth/registrar
    //Ruta para registrar un nuevo usuario
    //Solicita: name, lastName, email y password en el cuerpo de la solicitud
    //Devuelve: el usuario creado o un error si el correo ya esta registrado
    @Post("registrar") 
    async register(@Body() data: RegisterUserDto) {
        const user = await this.registerUserUseCase.execute(data);
        return {
            message: 'Usuario registrado exitosamente',
            data: { id: user.id, email: user.email }
        };
    }

    //POST: /api/auth/login
    //Ruta para iniciar sesion de un usuario
    //Solicita: email y password en el cuerpo de la solicitud
    //Devuelve: un token de acceso o un error si las credenciales son invalido
    @Post('login')
    async login(@Body() loginDto: LoginUserDto) {
        const result = await this.loginUserUseCase.execute(loginDto);
        return {
            message: 'Login exitoso',
            data: result
        };
    }
}