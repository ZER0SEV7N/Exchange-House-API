//src/infrastructure/database/repository/MongoExchangeRequestRepository.ts
//Implementacion de repositorio de solicitudes de cambio usando Mongoose
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { ExchangeRequest } from '../../../domain/entities/ExchangeRequest'; 
import { IExchangeRequestRepository } from '../../../domain/ports/IExchangeRequestRepository';
import { ExchangeRequestDocument, ExchangeRequestEntity } from "../schemas/ExchangeRequestSchema";

@Injectable()
export class MongoExchangeRequestRepository implements IExchangeRequestRepository {
    constructor(
        @InjectModel(ExchangeRequestEntity.name) 
        private readonly requestModel: Model<ExchangeRequestDocument> 
    ) {}

    //Metodo para crear una nueva solicitud de cambio en la base de datos
    async create(request: ExchangeRequest): Promise<ExchangeRequest> {
        const createdRequest = new this.requestModel({
            userId: request.userId,
            tipoCambio: request.tipoCambio,
            montoEnviar: request.montoEnviar,
            montoRecibir: request.montoRecibir,
            tasaDeCambio: {
                idTasa: request.tasaDeCambio.idTasa,
                purchasePrice: request.tasaDeCambio.purchasePrice,
                salePrice: request.tasaDeCambio.salePrice
            }
        });
        const savedRequest = await createdRequest.save();
        return this.mapToDomain(savedRequest);
    }

    //Metodo para listar todas las solicitudes de cambio de un usuario
    async findAllByUserId(userId: string, page: number, limit: number): Promise<ExchangeRequest[]> {
        const skip = (page - 1) * limit; //Calcular el numero de documentos a saltar para la paginacion

        const docs = await this.requestModel
            .find({ userId }) //Buscar las solicitudes de cambio por ID de usuario
            .skip(skip) //Aplicar la paginacion
            .limit(limit) //Limitar el numero de resultados por pagina
            .sort({ createdAt: -1 }) //Ordenar por fecha de creacion descendente
            .exec();

        return docs.map(doc => this.mapToDomain(doc)); //Mapear los documentos de Mongoose a entidades de dominio
    }

    //Metodo para ver el detalle de una solicitud de cambio por su ID
    async findById(id: string): Promise<ExchangeRequest | null> {
        const doc = await this.requestModel.findById(id).exec(); //Buscar la solicitud de cambio por su ID
        if (!doc) return null; //Si no se encuentra la solicitud de cambio, retornar null
        return this.mapToDomain(doc); //Mapear el documento de Mongoose a una entidad de dominio
    }

    //Metodo para eliminar una solicitud de cambio por su ID
    async delete(id: string): Promise<boolean> {
        const result = await this.requestModel.deleteOne({ _id: id }).exec();
        return result.deletedCount === 1;
    }

    //Metodo privado para mapear un documento de Mongoose a una entidad de dominio
    private mapToDomain(doc: ExchangeRequestDocument): ExchangeRequest {
        return new ExchangeRequest(
            doc._id.toString(), //ID de la solicitud de cambio
            doc.userId.toString(), //ID del usuario que realiza la solicitud de cambio
            doc.tipoCambio, //Tipo de cambio: compra o venta
            doc.montoEnviar, //Monto a enviar
            doc.montoRecibir, //Monto a recibir
            {
                idTasa: doc.tasaDeCambio.idTasa, //ID de la tasa de cambio utilizada para calcular el monto a recibir
                purchasePrice: doc.tasaDeCambio.purchasePrice, //Precio de compra de la tasa de cambio utilizada para calcular el monto a recibir
                salePrice: doc.tasaDeCambio.salePrice //Precio de venta de la tasa de cambio utilizada para calcular el monto a recibir
            }
        );
    }
}