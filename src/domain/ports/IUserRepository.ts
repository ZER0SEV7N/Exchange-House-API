//src/domain/ports/IUserRepository.ts
//Puerto de repositorio de usuarios
import { User } from "../entities/User";

export const I_USER_REPOSITORY = "IUserRepository";

export interface IUserRepository {
    findByEmail(email: string): Promise<User | null>; //Busca un usuario por su email, se utilizara en el login
    create(user: User): Promise<User>; //Crea un nuevo usuario, se utilizara en el registro
}