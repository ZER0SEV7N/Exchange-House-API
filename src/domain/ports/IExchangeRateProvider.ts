//src/domain/ports/IExchangeRequestRepository.ts
//Puerto de la solicitud de cambio
export const I_EXCHANGE_RATE_PROVIDER = 'IExchangeRateProvider';

export interface ExchangeRateData {
    id: string; // _id del api
    purchasePrice: number; // precio de compra del api
    salePrice: number; // precio de venta del api
}

export interface IExchangeRateProvider {
    //Metodo para obtener la tasa de cambio actual
    getCurrentExchangeRate(): Promise<ExchangeRateData>;
}