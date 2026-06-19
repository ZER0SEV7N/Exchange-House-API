//src/infrastructure/http/controllers/test/ExchangeController.spec.ts
//Pruebas unitarias para el controlador de solicitudes de cambio
//Importamos las dependencias necesarias para las pruebas
import { Test, TestingModule } from '@nestjs/testing';
import { ExchangeController } from '../Exchange.Controller';
import { CreateExchangeRequestUseCase } from '../../../../application/use-cases/CreateExchangeRequestUseCase';
import { I_EXCHANGE_REQUEST_REPOSITORY } from '../../../../domain/ports/IExchangeRequestRepository';
import { HttpException, HttpStatus } from '@nestjs/common';

describe('ExchangeController', () => {
    let exchangeController: ExchangeController;
    let mockUseCase: any;
    let mockRepository: any;

    //Simular el request de Express inyectado por JWT
    const mockRequest = {
        user: {
            userId: 'user123',
            email: 'test@test.com'
        }
    };

    //Reiniciar los mocks antes de cada prueba
    beforeEach(async () => {
        mockUseCase = { execute: jest.fn() };
        mockRepository = {
            findAllByUserId: jest.fn(),
            findById: jest.fn(),
            delete: jest.fn()
        };

        const module: TestingModule = await Test.createTestingModule({
            controllers: [ExchangeController],
            providers: [
                { provide: CreateExchangeRequestUseCase, useValue: mockUseCase },
                { provide: I_EXCHANGE_REQUEST_REPOSITORY, useValue: mockRepository }
            ],
        }).compile();

        exchangeController = module.get<ExchangeController>(ExchangeController);
    });

    //Prueba para crear una nueva solicitud de cambio utilizando el userId del token JWT
    describe('createRequest', () => {
        it('Debe crear una solicitud utilizando el userId del token', async () => {
            //ARRANGE
            const dto = {
                tipoCambio: 'compra' as const,
                montoEnviar: 100
            };
            mockUseCase.execute.mockResolvedValue({ id: 'req1', ...dto, montoRecibir: 736 });

            //ACT
            const result = await exchangeController.createRequest(dto, mockRequest);

            //ASSERT
            expect(mockUseCase.execute).toHaveBeenCalledWith({ 
                userId: 'user123',
                tipoCambio: dto.tipoCambio,
                montoEnviar: dto.montoEnviar
            });
            expect(result.message).toBe('Solicitud de cambio creada exitosamente');
            expect(result.data.id).toBe('req1');
        });
    });

    describe('getRequestDetail', () => {
        it('Debe devolver el detalle si la solicitud pertenece al usuario', async () => {
            //ARRANGE
            const mockDbRecord = { id: 'req1', userId: 'user123', montoEnviar: 100 };
            mockRepository.findById.mockResolvedValue(mockDbRecord);

            //ACT
            const result = await exchangeController.getRequestDetail('req1', mockRequest);

            //ASSERT
            expect(mockRepository.findById).toHaveBeenCalledWith('req1');
            expect(result.data.id).toBe('req1');
        });

        it('Debe lanzar HttpException (403) si la solicitud no pertenece a otro usuario', async () => {
            //ARRANGE
            const mockDbRecord = { id: 'req1', userId: 'otherUser', montoEnviar: 100 };
            mockRepository.findById.mockResolvedValue(mockDbRecord);

            //ACT & ASSERT
            await expect(exchangeController.getRequestDetail('req1', mockRequest)).rejects.toThrow(HttpException);

            try{
                await exchangeController.getRequestDetail('req1', mockRequest);
            }catch (error: any) {
                expect(error.getStatus()).toBe(HttpStatus.FORBIDDEN);
            }
        });

        it('Debe lanzar HttpException (404) si la solicitud no existe', async () => {
            mockRepository.findById.mockResolvedValue(null);
            
            await expect(exchangeController.getRequestDetail('nonExistentId', mockRequest)).rejects.toThrow(HttpException);
        });
    });

    //Prueba para listar las solicitudes de cambio de un usuario utilizando el userId del token JWT
    describe('listRequets', () => {
        it('Debe devolver una lista de solicitudes del usuario', async () => {
            //ARRANGE
            const mockRequestsList = [
                { id: 'req1', userId: 'user123', montoEnviar: 100 },
                { id: 'req2', userId: 'user123', montoEnviar: 200 }
            ];
            mockRepository.findAllByUserId.mockResolvedValue(mockRequestsList);

            //ACT
            const result = await exchangeController.listRequests(mockRequest, '1', '10');
            
            //ASSERT
            expect(mockRepository.findAllByUserId).toHaveBeenCalledWith('user123', 1, 10);
            expect(result.data.length).toBe(2);
        });
    });

    //Pruebas para eliminar una solicitud de cambio
    describe('deleteRequest', () => {
        it('Debe eliminar la solicitud si pertenece al usuario', async () => {
            //ARRANGE
            const mockDbRecord = { id: 'req1', userId: 'user123', montoEnviar: 100 };
            mockRepository.findById.mockResolvedValue(mockDbRecord);
            mockRepository.delete.mockResolvedValue(true);

            //ACT
            const result = await exchangeController.deleteRequest('req1', mockRequest);

            //ASSERT
            expect(mockRepository.findById).toHaveBeenCalledWith('req1');
            expect(mockRepository.delete).toHaveBeenCalledWith('req1');
            expect(result.message).toBe('Solicitud eliminada exitosamente');
        });

        it('Debe lanzar HttpException (404) si la solicitud no existe', async () => {
            mockRepository.findById.mockResolvedValue(null);
            await expect(exchangeController.deleteRequest('nonExistentId', mockRequest)).rejects.toThrow(HttpException);
        });
        
        it('Debe lanzar HttpException (403) si intenta eliminar la solicitud de otro usuario', async () => {
            // ARRANGE: La solicitud existe, pero pertenece a 'otherUser'
            const mockDbRecord = { id: 'req1', userId: 'otherUser', montoEnviar: 100 };
            mockRepository.findById.mockResolvedValue(mockDbRecord);

            // ACT & ASSERT
            await expect(exchangeController.deleteRequest('req1', mockRequest))
                .rejects.toThrow(new HttpException('No autorizado para eliminar esta solicitud de cambio', HttpStatus.FORBIDDEN));
            
            // Validamos que NO se haya llamado al método delete
            expect(mockRepository.delete).not.toHaveBeenCalled();
        });
    });
})