//src/application/use-cases/DTO/CreateExchangeRequestDto.ts
//DTO para crear una nueva solicitud de cambio
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
export class CreateExchangeRequestDto {

    @IsOptional()
    @IsString()
    userId: string; //ID del usuario que realiza la solicitud de cambio

    @IsNotEmpty({ message: 'El tipo de cambio (tipoCambio) es obligatorio' })
    tipoCambio: 'compra' | 'venta'; //Tipo de cambio: compra o venta

    @IsNotEmpty({ message: 'El monto a enviar (montoEnviar) es obligatorio' })
    montoEnviar: number; //Monto a enviar
}