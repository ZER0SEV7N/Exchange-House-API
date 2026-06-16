//src/infrastructure/http/controllers/DTO/CreateExchangeDto.ts
//DTO para crear una nueva solicitud de cambio
export class CreateExchangeDto {
    tipoCambio: 'compra' | 'venta'; //Tipo de cambio: compra o venta
    montoEnviar: number; //Monto a enviar
}