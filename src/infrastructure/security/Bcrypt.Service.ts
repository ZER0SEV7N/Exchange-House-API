//src/ingrastructure/security/Bcrypt.Service.ts
//Implementacion de hasher de contraseñas usando bcrypt
import { Injectable } from "@nestjs/common";
import * as bcrypt from "bcrypt";
import { IPasswordHasher } from "../../domain/ports/IPasswordHasher";

@Injectable()
export class BcryptService implements IPasswordHasher {
    private readonly saltRounds = 10; //Numero de rondas de sal para bcrypt

    //Metodo para hashear una contraseña
    async hash(password: string): Promise<string> {
        return bcrypt.hash(password, this.saltRounds);
    }

    //Metodo para comparar una contraseña con un hash
    async compare(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password, hash);
    }
}