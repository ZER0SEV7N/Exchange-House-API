//src/infrastructure/database/repository/MongoUserRepository.ts
//Repositorio de usuario para MongoDB
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User } from "../../../domain/entities/User";
import { IUserRepository } from "../../../domain/ports/IUserRepository";
import { UserEntity, UserDocument } from "../schemas/User.Schema";

@Injectable()
export class MongoUserRepository implements IUserRepository {
    constructor(
        @InjectModel(UserEntity.name) private readonly userModel: Model<UserDocument>
    ) {}

    //Metodo para encontrar un usuario por su email
    async findByEmail(email: string): Promise<User | null> {
        const userDoc = await this.userModel.findOne({ email }).exec();
        if (!userDoc) return null;

        return this.mapToDomain(userDoc);
    }

    //Metodo para mapear un documento de usuario a la entidad de dominio
    async create(user: User): Promise<User> {
        const createdUser = new this.userModel({
            name: user.name,
            lastName: user.lastName,
            email: user.email,
            password: user.password
        });

        const savedUser = await createdUser.save();
        return this.mapToDomain(savedUser);
    }

    //Funcion para encontrar un usuario por su ID
    async findById(id: string): Promise<User | null> {
        const userDoc = await this.userModel.findById(id).exec();
        if (!userDoc) return null;
        return this.mapToDomain(userDoc);
    }

    //Funcion auxiliar para mapear un documento de usuario a la entidad de dominio
    private mapToDomain(doc: UserDocument): User {
        return new User(
            doc._id.toString(),
            doc.name,
            doc.lastName,
            doc.email,
            doc.password
        );
    }
}