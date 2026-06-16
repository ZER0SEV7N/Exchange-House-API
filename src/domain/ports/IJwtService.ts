//src/domain/ports/IJwtService.ts
//Puerto de servicio de JWT

export const I_JWT_SERVICE = "IJwtService";

export interface IJwtService {
    generateToken(payload: object): Promise<string>; //Metodo para generar un token JWT
}