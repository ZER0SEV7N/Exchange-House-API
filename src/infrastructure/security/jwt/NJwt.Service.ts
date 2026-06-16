//src/infrastructure/security/NJwt.Service.ts
//Implementacion de servicio de JWT usando jsonwebtoken
import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { IJwtService } from "../../../domain/ports/IJwtService";

@Injectable()
export class NJwtService implements IJwtService {
    constructor(private readonly jwtService: JwtService) {}

    //Metodo para generar un token JWT
    async generateToken(payload: object): Promise<string> {
        return this.jwtService.signAsync(payload);
    }
}