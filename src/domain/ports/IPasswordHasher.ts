//src/domain/ports/IPasswordHasher.ts
//Puerto de hasher de contraseñas

export const I_PASSWORD_HASHER = "IPasswordHasher";

export interface IPasswordHasher {
    hash (password: string): Promise<string>; //Metodo para hashear una contraseña
    compare(password: string, hash: string): Promise<boolean>; //Metodo para comparar una contraseña con un hash
}