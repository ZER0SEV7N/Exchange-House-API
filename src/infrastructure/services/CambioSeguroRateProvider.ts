//src/infrastructure/services/CambioSeguroRateProvider.ts
//Implementacion de proveedor de tasas de cambio usando la API de CambioSeguro
import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { IExchangeRateProvider, ExchangeRateData } from '../../domain/ports/IExchangeRateProvider';

@Injectable()
export class CambioSeguroRateProvider implements IExchangeRateProvider {
    constructor(private readonly httpService: HttpService) {}

    //Metodo para obtener la tasa de cambio actual entre dos monedas usando la API de CambioSeguro
    async getCurrentExchangeRate(): Promise<ExchangeRateData> {
        try {
            const url = 'https://api.test.cambioseguro.com/api/v1.1/config/rates';
            const res = await firstValueFrom(this.httpService.get(url, {
                //Configurar el header para evitar bloqueos por CORS o User-Agent
                headers: {
                    'Accept': 'application/json',
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
                }
            }));
            //Extraer los datos de la respuesta
            const data = res.data;

            // Validar la respuesta no contenga errores y tenga los datos esperados
            if (data.error || !data.data) 
                throw new Error('Error al obtener la tasa de cambio de CambioSeguro');
            
            return {
                id: data.data._id,
                purchasePrice: data.data.purchase_price, 
                salePrice: data.data.sale_price          
            };
            
        } catch (error: any) {
            //Si ocurre un error al obtener la tasa de cambio, 
            //lanzar una excepcion HTTP con el mensaje de error
            console.error('--- ERROR REAL DE AXIOS ---');
            console.error('Mensaje interno:', error.message);
            console.error('Status HTTP:', error.response?.status);
            console.error('Data del servidor externo:', error.response?.data);
            console.error('---------------------------');
            throw new HttpException(
                'Servicio de tasas de cambio no disponible temporalmente',
                HttpStatus.SERVICE_UNAVAILABLE
            );
        }
    }
}