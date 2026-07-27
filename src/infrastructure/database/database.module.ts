//src/infrastructure/database/database.module.ts
//Modulo de la base de datos
//Importamos los modulos necesarios
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
    imports: [
        MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/exchange_db'), 
    ]
})

//Exportar el modulo
export class DatabaseModule {}
