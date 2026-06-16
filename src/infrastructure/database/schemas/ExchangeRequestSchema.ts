//src/infrastructure/database/schemas/ExchangeRequestSchema.ts
//Esquema de Mongoose para la solicitud de cambio
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

export type ExchangeRequestDocument = ExchangeRequestEntity & Document;

//Definir el esquema de Mongoose para la solicitud de cambio
@Schema({ _id: false }) //Deshabilitar el campo _id automatico de Mongoose
class TasaDeCambio {
    @Prop({ required: true })
    idTasa: string; //ID de la tasa de cambio obtenida del API

    @Prop({ required: true, type: Number })
    purchasePrice: number; //Precio de compra obtenido del API

    @Prop({ required: true, type: Number })
    salePrice: number; //Precio de venta obtenido del API
}

@Schema({ collection: 'exchange_requests', timestamps: true })
export class ExchangeRequestEntity {
    @Prop({ required: true, type: Types.ObjectId, ref: 'UserEntity' })
    userId: Types.ObjectId; //ID del usuario que realiza la solicitud de cambio

    @Prop({ required: true, enum: ['compra', 'venta'] })
    tipoCambio: 'compra' | 'venta'; //Tipo de cambio: compra o venta

    @Prop({ required: true, type: Number })
    montoEnviar: number; //Monto a enviar

    @Prop({ required: true, type: Number })
    montoRecibir: number; //Monto a recibir

    @Prop({ required: true, type: TasaDeCambio })
    tasaDeCambio: TasaDeCambio; //Tasa de cambio utilizada para calcular el monto a recibir
}

export const ExchangeRequestSchema = SchemaFactory.createForClass(ExchangeRequestEntity);