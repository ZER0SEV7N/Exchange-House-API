//src/infrastructure/services/ExternalExchangeRateProvider.ts
//Implementacion de proveedor de tasas de cambio usando la API de un proveedor externo
import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { IExchangeRateProvider, ExchangeRateData } from '../../domain/ports/IExchangeRateProvider';

@Injectable()
export class ExternalExchangeRateProvider implements IExchangeRateProvider {
    constructor(private readonly httpService: HttpService) {}

    //Metodo para obtener la tasa de cambio actual entre dos monedas usando la API de un proveedor externo
    async getCurrentExchangeRate(): Promise<ExchangeRateData> {
        try {
            //Usamos una variable de entorno más genérica
            const url = process.env.EXCHANGE_RATE_API_URL;
            
            //Si no hay URL configurada en el .env, forzamos el uso del Mock
            if (!url) throw new Error('MOCK_MODE');

            //Hacemos la petición HTTP al proveedor externo
            const res = await firstValueFrom(this.httpService.get(url, {
                headers: {
                    'Accept': 'application/json',
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
                }
            }));
            
            const data = res.data;

            if (data.error || !data.data) throw new Error('Error al obtener la tasa de cambio del proveedor externo');
            
            return {
                id: data.data._id,
                purchasePrice: data.data.purchase_price, 
                salePrice: data.data.sale_price          
            };
            
        } catch (error: any) {
            //Manejo elegante para portafolios: Si no hay API o falla, usamos datos simulados.
            if (error.message === 'MOCK_MODE' || error.code === 'ENOTFOUND') {
                console.warn('[Aviso] Ejecutando en modo local/mock. Usando tasas de cambio simuladas.');
                
                return {
                    id: 'mock-exchange-123',
                    purchasePrice: 3.75, //Precio de compra simulado
                    salePrice: 3.80,   //Precio de venta simulado
                };
            }

            //Si es un error real del servidor HTTP
            console.error('--- ERROR DE PROVEEDOR DE TASAS ---');
            console.error(error?.response?.data || error.message);
            
            throw new HttpException(
                'Servicio de tasas de cambio no disponible temporalmente',
                HttpStatus.SERVICE_UNAVAILABLE
            );
        }
    }
}