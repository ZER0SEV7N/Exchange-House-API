//src/domain/ports/IUserRepository.ts
//Puerto de repositorio de usuarios
import { User } from "../entities/User";

export const I_USER_REPOSITORY = "IUserRepository";

export interface IUserRepository {
    findByEmail(email: string): Promise<User | null>; //Busca un usuario por su email, se utilizara en el login
    create(user: User): Promise<User>; //Crea un nuevo usuario, se utilizara en el registro
    findById(id: string): Promise<User | null>; //Busca un usuario por su ID, se utilizara para obtener los datos del usuario logueadoupdate(user: User): Promise<User>; //Actualiza un usuario, se utilizara para actualizar los datos del usuario logueado
}