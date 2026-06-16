//src/infrastructure/security/Jwt.Strategy.ts
//Estrategia de autenticacion JWT para proteger las rutas que requieren autenticacion
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), //Extraer el token JWT del encabezado de autorizacion
            ignoreExpiration: false, //No ignorar la expiracion del token
            secretOrKey: process.env.JWT_SECRET || 'mi_clave_secreta', //Clave secreta para verificar el token JWT
        });
    }

    //Validar el token JWT y devolver la informacion del usuario si el token es valido
    //El payload del token JWT contiene la informacion del usuario que se establecio al generar el token
    async validate(payload: any) {
        return { userId: payload.sub, email: payload.email };
    }
}