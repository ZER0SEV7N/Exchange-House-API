//src/application/use-cases/test/CreateExchangeRequestUseCase.spec.ts
//Pruebas unitarias para el caso de uso de crear una nueva solicitud de cambio
import { CreateExchangeRequestUseCase } from "../CreateExchangeRequestUseCase";
import { ExchangeRequest } from "../../../domain/entities/ExchangeRequest";

describe("CreateExchangeRequestUseCase", () => {
    let useCase: CreateExchangeRequestUseCase;
    let mockRepository: any;
    let mockRateProvider: any;

    //Reiniciar los mocks antes de cada prueba
    beforeEach(() => {
        mockRepository = {
            create: jest.fn(),
        };
        mockRateProvider = {
            getCurrentExchangeRate: jest.fn()
        };

        useCase = new CreateExchangeRequestUseCase(mockRepository, mockRateProvider);
    });

    it('Debe calcular correctamente el monto a recibir para una COMPRA', async () => {
        //ARRANGE
        const dto = {
            userId: "user123",
            tipoCambio: 'compra' as const,
            montoEnviar: 100
        };

        //Simular la respuesta exacta del proveedor de tasas de cambio para una compra
        const apiResponse = {
            id: '6245ba6d1c15ea1f41a5d4fb',
            purchasePrice: 3.68,
            salePrice: 3.816
        };

        mockRateProvider.getCurrentExchangeRate.mockResolvedValue(apiResponse);
        mockRepository.create.mockImplementation((request: ExchangeRequest) => Promise.resolve(request));

        //ACT
        const result = await useCase.execute(dto);

        //ASSERT
        expect(mockRateProvider.getCurrentExchangeRate).toHaveBeenCalledTimes(1);
        expect(mockRepository.create).toHaveBeenCalledTimes(1);

        //Para compra: monto_recibir = monto_enviar * purchase_price -> 100 * 3.68 = 368
        expect(result.montoRecibir).toBeCloseTo(368);
        expect(result.tasaDeCambio.purchasePrice).toBe(3.68);
    });

    it('Debe calcular correctamente el monto a recibir para una VENTA', async () => {
        //ARRANGE
        const dto = {
            userId: "user123",
            tipoCambio: 'venta' as const,
            montoEnviar: 100
        };

        //Simular la respuesta exacta del proveedor de tasas de cambio para una venta
        const apiResponse = {
            id: '6245ba6d1c15ea1f41a5d4fb',
            purchasePrice: 3.68,
            salePrice: 3.816
        };
        mockRateProvider.getCurrentExchangeRate.mockResolvedValue(apiResponse);
        mockRepository.create.mockImplementation((request: ExchangeRequest) => Promise.resolve(request));
        
        //ACT
        const result = await useCase.execute(dto);

        //ASSERT
        expect(mockRateProvider.getCurrentExchangeRate).toHaveBeenCalledTimes(1);
        expect(mockRepository.create).toHaveBeenCalledTimes(1);

        //Para venta: monto_recibir = monto_enviar / sale_price -> 100 / 3.816 = 26.20545 (26.21 redondeado a 2 decimales)
        expect(result.montoRecibir).toBeCloseTo(26.21);
        expect(result.tasaDeCambio.salePrice).toBe(3.816);
    });

    it('Debe lanzar un error y NO guardar en base de datos si el proveedor de tasas falla', async () => {
        //ARRANGE
        const dto = {
            userId: "user123",
            tipoCambio: 'compra' as const,
            montoEnviar: 100
        };
        mockRateProvider.getCurrentExchangeRate.mockRejectedValue(new Error('Servicio no disponible'));

        //ACT & ASSERT
        await expect(useCase.execute(dto)).rejects.toThrow('Servicio no disponible');

        expect(mockRateProvider.getCurrentExchangeRate).toHaveBeenCalledTimes(1);
        expect(mockRepository.create).not.toHaveBeenCalled();
    });
})