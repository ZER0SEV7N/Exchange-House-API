//src/application/use-cases/test/LoginUserUseCase.spec.ts
//Pruebas unitarias para el caso de uso de inicio de sesion de usuario
import { LoginUserUseCase } from "../LoginUserUseCase";
import { User } from "../../../domain/entities/User";

describe("LoginUserUseCase", () => {
    let mockLoginUserUseCase: LoginUserUseCase;
    let mockUserRepository: any;
    let mockPasswordHasher: any;
    let mockJwtService: any;

    //Reiniciar los mocks antes de cada prueba
    beforeEach(() => {
        mockUserRepository = {
            findByEmail: jest.fn()
        };

        mockPasswordHasher = {
            compare: jest.fn()
        };

        mockJwtService = {
            generateToken: jest.fn()
        };

        mockLoginUserUseCase = new LoginUserUseCase(
            mockUserRepository,
            mockPasswordHasher,
            mockJwtService
        );
    });

    //Prueba para iniciar sesion correctamente con credenciales validas
    it("Deberia iniciar sesion correctamente con credenciales validas", async () => {
        //Datos de prueba para iniciar sesion
        //ARRANGE
        const dto = {
            email: "test@example.com",
            password: "password123!"
        };
        const user = new User("123", "Test", "User", dto.email, "hashedPassword123!");

        mockUserRepository.findByEmail.mockResolvedValue(user);
        mockPasswordHasher.compare.mockResolvedValue(true);
        mockJwtService.generateToken.mockReturnValue("validToken123!");

        //ACT
        const result = await mockLoginUserUseCase.execute(dto);

        //ASSERT
        expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(dto.email); //Verificamos que se haya llamado al metodo para buscar un usuario por email
        expect(mockPasswordHasher.compare).toHaveBeenCalledWith(dto.password, user.password); //Verificamos que se haya llamado al metodo para verificar la contraseña con los datos correctos
        expect(mockJwtService.generateToken).toHaveBeenCalledWith({ sub: user.id, email: user.email }); //Verificamos que se haya llamado al metodo para generar un token con los datos correctos
        expect(result).toEqual({ accessToken: "validToken123!" }); //Verificamos que el resultado sea el token de acceso esperado
    });

    //Prueba para no iniciar sesion con credenciales invalidas
    it("No deberia iniciar sesion con credenciales invalidas", async () => {
        //Datos de prueba para iniciar sesion con credenciales invalidas
        //ARRANGE
        const dto = {
            email: "test@example.com",
            password: "wrongPassword!"
        };
        const user = new User("123", "Test", "User", dto.email, "hashedPassword123!");

        mockUserRepository.findByEmail.mockResolvedValue(user);
        mockPasswordHasher.compare.mockResolvedValue(false);

        //ACT & ASSERT
        await expect(mockLoginUserUseCase.execute(dto)).rejects.toThrow("Credenciales Invalidas"); //Verificamos que se lance una excepcion con el mensaje de error esperado

        expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(dto.email); //Verificamos que se haya llamado al metodo para buscar un usuario por email
        expect(mockPasswordHasher.compare).toHaveBeenCalledWith(dto.password, user.password); //Verificamos que se haya llamado al metodo para verificar la contraseña con los datos correctos
        expect(mockJwtService.generateToken).not.toHaveBeenCalled(); //Verificamos que no se haya llamado al metodo para generar un token
    });
});
