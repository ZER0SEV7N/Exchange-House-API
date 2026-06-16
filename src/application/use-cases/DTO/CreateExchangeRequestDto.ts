//src/application/use-cases/DTO/CreateExchangeRequestDto.ts
//DTO para crear una nueva solicitud de cambio
export class CreateExchangeRequestDto {
    userId: string; //ID del usuario que realiza la solicitud de cambio
    tipoCambio: 'compra' | 'venta'; //Tipo de cambio: compra o venta
    montoEnviar: number; //Monto a enviar
}