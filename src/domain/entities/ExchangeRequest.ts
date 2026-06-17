//src/domain/entities/ExchangeRequest.ts
//Entidad de la solicitud de cambio

export class ExchangeRequest {
    constructor(
        public readonly id: string | null, //ID de solicitud de cambio | null cuando recien se crea
        public readonly userId: string, //ID del usuario
        public readonly tipoCambio: 'compra' | 'venta', //Tipo de cambio: compra o venta
        public readonly montoEnviar: number,
        public montoRecibir: number,
        public readonly tasaDeCambio: {
            idTasa: string; // _id del api
            purchasePrice: number; // precio de compra del api
            salePrice: number; // precio de venta del api
        }
    ) {}

    //Metodo para calcular el monto a recibir segun el tipo de cambio
    public calcularMontoRecibir (): void {
        if(this.tipoCambio === 'compra') 
            //Formula: monto_recibir = monto_enviar * purchase_price
            this.montoRecibir = this.montoEnviar * this.tasaDeCambio.purchasePrice;
        else if (this.tipoCambio === 'venta')
            //Formula: monto_recibir = monto_enviar / sale_price
            this.montoRecibir = this.montoEnviar / this.tasaDeCambio.salePrice;

        //Redondear a 2 decimales
        this.montoRecibir = Math.round(this.montoRecibir * 100) / 100;
    }
}