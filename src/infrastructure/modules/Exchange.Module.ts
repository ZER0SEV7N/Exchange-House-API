//src/infrastructure/modules/Exchange.Module.ts
import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { HttpModule } from "@nestjs/axios";

import { ExchangeRequestSchema, ExchangeRequestEntity } from "../database/schemas/ExchangeRequestSchema";
import { MongoExchangeRequestRepository } from "../database/repository/MongoExchangeRequestRepository";
import { ExternalExchangeRateProvider } from "../services/ExternalExchangeRateProvider";

import { CreateExchangeRequestUseCase } from "../../application/use-cases/CreateExchangeRequestUseCase";

import { I_EXCHANGE_REQUEST_REPOSITORY } from "../../domain/ports/IExchangeRequestRepository";
import { I_EXCHANGE_RATE_PROVIDER } from "../../domain/ports/IExchangeRateProvider";

import { ExchangeController } from "../http/controllers/Exchange.Controller";

@Module({
    imports: [
        //esquema de Mongoose
        MongooseModule.forFeature([{ name: ExchangeRequestEntity.name, schema: ExchangeRequestSchema }]),
        //modulo HttpModule para poder hacer peticiones HTTP al proveedor de tasas de cambio
        HttpModule,
    ],
    controllers: [ExchangeController],
    providers: [
        {
            provide: I_EXCHANGE_REQUEST_REPOSITORY,
            useClass: MongoExchangeRequestRepository //repositorio de solicitudes de cambio para MongoDB
        },
        {
            provide: I_EXCHANGE_RATE_PROVIDER,
            useClass: ExternalExchangeRateProvider //proveedor de tasas de cambio externo
        },
        CreateExchangeRequestUseCase //caso de uso para crear una nueva solicitud de cambio
    ],
})
export class ExchangeModule {}