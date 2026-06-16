//src/domain/entities/User.ts
//Entidad de usuario
export class User {
    constructor(
        public readonly id: string | null, //ID del usuario | null cuando recien se crea
        public readonly name: string, //Nombre del usuario
        public readonly lastName: string, //Apellido del usuario
        public readonly email: string, //Email del usuario
        public readonly password: string, //Contraseña del usuario (Hasheada)
    ) {}
}