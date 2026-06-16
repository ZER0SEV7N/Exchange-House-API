//src/domain/ports/IExchangeRequestRepository.ts
//Puerto de la solicitud de cambio
import { ExchangeRequest } from "../entities/ExchangeRequest";

//Interfaz del repositorio de la solicitud de cambio
export const I_EXCHANGE_REQUEST_REPOSITORY = 'IExchangeRequestRepository';

export interface IExchangeRequestRepository {
    //Metodo para crear una solicitud de cambio
    create(request: ExchangeRequest): Promise<ExchangeRequest>;
    //Metodo para obtener una solicitud de cambio por su ID
    findById(id: string): Promise<ExchangeRequest | null>;
    //Metodo para obtener todas las solicitudes de cambio de un usuario
    findAllByUserId(userId: string, page: number, limit: number): Promise<ExchangeRequest[]>;
    //Metodo para actualizar una solicitud de cambio
    update(exchangeRequest: ExchangeRequest): Promise<ExchangeRequest>;
    //Metodo para eliminar una solicitud de cambio
    delete(id: string): Promise<void>;
}