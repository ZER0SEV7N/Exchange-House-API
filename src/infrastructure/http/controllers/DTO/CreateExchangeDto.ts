//src/infrastructure/http/controllers/DTO/CreateExchangeDto.ts
//DTO para crear una nueva solicitud de cambio
import { IsEnum, IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';

export class CreateExchangeDto {
    @IsNotEmpty({ message: 'El tipoCambio (tipoCambio) es obligatorio' })
    @IsString()
    @IsEnum(['compra', 'venta'], { message: 'El tipoCambio (tipoCambio) debe ser "compra" o "venta"' })
    tipoCambio: 'compra' | 'venta'; //Tipo de cambio: compra o venta

    @IsNotEmpty({ message: 'El montoEnviar (montoEnviar) es obligatorio' })
    @IsNumber({}, { message: 'El monto a enviar (montoEnviar) debe ser un número' })
    @IsPositive({ message: 'El monto a enviar (montoEnviar) debe ser mayor a cero' })
    montoEnviar: number; //Monto a enviar
}