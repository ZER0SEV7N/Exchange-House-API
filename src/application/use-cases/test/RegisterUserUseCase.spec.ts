//src/application/use-cases/test/RegisterUserUseCase.spec.ts
//Pruebas unitarias para el caso de uso de registrar un nuevo usuario
import { RegisterUserUseCase } from "../RegisterUserUseCase";
import { User } from "../../../domain/entities/User";

describe("RegisterUserUseCase", () => {
    let mockRegisterUserUseCase: RegisterUserUseCase;
    let mockUserRepository: any;
    let mockPasswordHasher: any;
    let mockEmailService: any;

    //Reiniciar los mocks antes de cada prueba
    beforeEach(() => {
        mockUserRepository = {
            findByEmail: jest.fn(),
            create: jest.fn()
        };

        mockPasswordHasher = {
            hash: jest.fn()
        };

        mockEmailService = {
            sendWelcomeEmail: jest.fn()
        };

        mockRegisterUserUseCase = new RegisterUserUseCase(
            mockUserRepository, 
            mockPasswordHasher, 
            mockEmailService
        );
    });

    //Prueba para registrar un nuevo usuario correctamente
    it("Deberia registrar un nuevo usuario correctamente", async () => {
        //Datos de prueba para registrar un nuevo usuario 
        //ARRANGE
        const dto = {
            name: "Juan",
            lastName: "Perez",
            email: "juan@test.com",
            password: "password123!",
        };

        const hashedPassword = "hashedPassword123!";
        const createdUser = new User("123", dto.name, dto.lastName, dto.email, hashedPassword);

        mockUserRepository.findByEmail.mockResolvedValue(null);
        mockPasswordHasher.hash.mockResolvedValue(hashedPassword);
        mockUserRepository.create.mockResolvedValue(createdUser);

        //ACT
        const result = await mockRegisterUserUseCase.execute(dto);

        //ASSERT
        expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(dto.email); //Verificamos que se haya llamado al metodo para buscar un usuario por email
        expect(mockPasswordHasher.hash).toHaveBeenCalledWith(dto.password); //Verificamos que se haya llamado al metodo para hashear la contraseña 
        expect(mockUserRepository.create).toHaveBeenCalledTimes(1); //Verificamos que se haya llamado al metodo para crear un nuevo usuario con los datos correctos
        expect(mockEmailService.sendWelcomeEmail).toHaveBeenCalledWith(dto.email, dto.name); //Verificamos que se haya llamado al metodo para enviar un correo de bienvenida con los datos correctos

        expect(result.id).toBe("123"); //Verificamos que el ID del usuario creado sea el mismo que el del usuario devuelto
        expect(result.name).toBe(dto.name); //Verificamos que el nombre del usuario creado sea el mismo que el del usuario devuelto
        expect(result.password).toBe(hashedPassword); //Verificamos que la contraseña del usuario creado sea el mismo que el del usuario devuelto
    });

    it("Deberia lanzar un error si el email ya esta registrado", async () => {
        //Arrange
        const dto = {
            name: "Ana",
            lastName: "Gonzalez",
            email: "ana@test.com",
            password: "password123!",
        };

        const existingUser = new User('999', 'Ana', 'Gómez', dto.email, 'old_hash');
        mockUserRepository.findByEmail.mockResolvedValue(existingUser);

        //Act & Assert
        await expect(mockRegisterUserUseCase.execute(dto)).rejects.toThrow("El correo ya esta registrado"); //Verificamos que se lance un error con el mensaje correcto

        //Verificamos que no se haya llamado a los metodos para hashear la contraseña, crear un nuevo usuario o enviar un correo de bienvenida
        expect(mockPasswordHasher.hash).not.toHaveBeenCalled(); //Verificamos que no se haya llamado al metodo para hashear la contraseña
        expect(mockUserRepository.create).not.toHaveBeenCalled(); //Verificamos que no se haya llamado al metodo para crear un nuevo usuario
        expect(mockEmailService.sendWelcomeEmail).not.toHaveBeenCalled(); //Verificamos que no se haya llamado al metodo para enviar un correo de bienvenida
    });
});