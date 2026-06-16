//src/infrastructure/database/schemas/UserSchema.ts
//Esquema de usuario para la base de datos
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

//Definicion del esquema de usuario
export type UserDocument = UserEntity & Document;

//Definicion de la clase de usuario para la base de datos
@Schema({ collection: 'users', timestamps: true })
export class UserEntity{
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    lastName: string;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true })
    password: string;
}

export const UserSchema = SchemaFactory.createForClass(UserEntity);