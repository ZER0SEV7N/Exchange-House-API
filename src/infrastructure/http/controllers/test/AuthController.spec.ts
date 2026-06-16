//src/infrastructure/http/controllers/test/AuthController.spec.ts
//Pruebas unitarias para el controlador de autenticacion
import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from '../Auth.Controller';
import { RegisterUserUseCase } from '../../../../application/use-cases/RegisterUserUseCase';
import { LoginUserUseCase } from '../../../../application/use-cases/LoginUserUseCase';
import { HttpException, HttpStatus } from '@nestjs/common';

describe('AuthController', () => {
    let authController: AuthController;

    //Mocks para los casos de uso
    const mockRegisterUserUseCase = {
        execute: jest.fn()
    };

    const mockLoginUserUseCase = {
        execute: jest.fn()
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [AuthController],
            providers: [
                { provide: RegisterUserUseCase, useValue: mockRegisterUserUseCase },
                { provide: LoginUserUseCase, useValue: mockLoginUserUseCase }
            ]
        }).compile();

        authController = module.get<AuthController>(AuthController);
    });

    //Prueba para registrar un nuevo usuario correctamente
    describe('register', () => {
        it('Deberia registrar un nuevo usuario correctamente', async () => {
            //Datos de prueba para registrar un nuevo usuario
            //ARRANGE
            const dto = {
                name: "Juan",
                lastName: "Perez",
                email: "juan.perez@example.com",
                password: "password123!"
            }

            mockRegisterUserUseCase.execute.mockResolvedValue({
                id: "1",
                email: dto.email
            });

            //ACT
            const result = await authController.register(dto);

            //ASSERT
            expect(result.message).toBe('Usuario registrado exitosamente'); //Verificamos que el mensaje de respuesta sea el esperado
            expect(result.data.email).toBe('juan.perez@example.com'); //Verificamos que el email del usuario registrado sea el esperado
            expect(mockRegisterUserUseCase.execute).toHaveBeenCalledWith(dto); //Verificamos que se haya llamado al caso de uso con los datos correctos
        });

        it('deberia lanzar un error si el correo ya esta registrado', async () => {
            const dto = { name: 'Juan', lastName: 'Perez', email: 'juan.perez@example.com', password: 'password123!' };
            mockRegisterUserUseCase.execute.mockRejectedValue(new Error('El correo ya esta registrado'));

            //ASSERT
            await expect(authController.register(dto)).rejects.toThrow('El correo ya esta registrado');
        });
    });

    //Prueba para iniciar sesion correctamente con credenciales validas
    describe('login', () => {
        it('Deberia iniciar sesion correctamente con credenciales validas', async () => {
            //Datos de prueba para iniciar sesion
            //ARRANGE
            const dto = {
                email: "juan.perez@example.com",
                password: "password123!"
            };

            mockLoginUserUseCase.execute.mockResolvedValue({
                accessToken: "validToken123!"
            });
            //ACT
            const result = await authController.login(dto);
            //ASSERT
            expect(result.message).toBe('Login exitoso'); //Verificamos que el mensaje de respuesta sea el esperado
            expect(result.data.accessToken).toBe('validToken123!'); //Verificamos que el token de acceso devuelto sea el esperado
        });

        it('No deberia iniciar sesion con credenciales invalidas', async () => {
            const dto = { email: 'invalid@example.com', password: 'wrongpassword' };
            mockLoginUserUseCase.execute.mockRejectedValue(new Error('Credenciales invalidas'));

            //ASSERT
            await expect(authController.login(dto)).rejects.toThrow('Credenciales invalidas');
        });
    });
});
