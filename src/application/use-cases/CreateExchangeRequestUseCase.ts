//src/application/use-cases/CreateExchangeRequestUseCase.ts
//Caso de uso para crear una nueva solicitud de cambio
import { Injectable, Inject } from "@nestjs/common";
import { ExchangeRequest } from "../../domain/entities/ExchangeRequest";
import type { IExchangeRequestRepository } from "../../domain/ports/IExchangeRequestRepository";
import { I_EXCHANGE_REQUEST_REPOSITORY } from "../../domain/ports/IExchangeRequestRepository";
import type { IExchangeRateProvider } from "../../domain/ports/IExchangeRateProvider";
import { I_EXCHANGE_RATE_PROVIDER } from "../../domain/ports/IExchangeRateProvider";
import { CreateExchangeRequestDto } from "./DTO/CreateExchangeRequestDto";

@Injectable()
export class CreateExchangeRequestUseCase {
    constructor(
        @Inject(I_EXCHANGE_REQUEST_REPOSITORY) private readonly repository: IExchangeRequestRepository, //Inyectamos el repositorio de solicitudes de cambio para guardar la nueva solicitud
        @Inject(I_EXCHANGE_RATE_PROVIDER) private readonly rateProvider: IExchangeRateProvider //Inyectamos el proveedor de tasas de cambio para obtener la tasa de cambio actual
    ) {}

    //Metodo para ejecutar el caso de uso de crear una nueva solicitud de cambio
    async execute(data: CreateExchangeRequestDto): Promise<ExchangeRequest> {
        //Obtenemos la tasa de cambio actual del proveedor de tasas de cambio
        const currentRate = await this.rateProvider.getCurrentExchangeRate();
        
        //Crear la entidad de dominio de solicitud
        const exchangeRequest = new ExchangeRequest(
            null,
            data.userId, //ID del usuario que realiza la solicitud de cambio
            data.tipoCambio, //Tipo de cambio: compra o venta
            data.montoEnviar, //Monto a enviar
            0, //Monto a recibir se calculara luego segun la tasa de cambio actual. Inicializar en 0
            //Asignamos la tasa de cambio actual a la solicitud de cambio
            {
                idTasa: currentRate.id, //ID de la tasa de cambio actual del proveedor
                purchasePrice: currentRate.purchasePrice, //Precio de compra de la tasa de cambio actual del proveedor
                salePrice: currentRate.salePrice //Precio de venta de la tasa de cambio actual del proveedor
            }
        );

        //Ejecutar la logica de negocio
        exchangeRequest.calcularMontoRecibir();

        //Guardar la nueva solicitud de cambio en el repositorio
        return await this.repository.create(exchangeRequest);
    }
}