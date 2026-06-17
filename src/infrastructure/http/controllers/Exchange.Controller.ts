//src/infrastructure/http/controllers/Exchange.Controller.ts
//Controlador de solicitudes de cambio para manejar las rutas de crear, listar y eliminar solicitudes de cambio
import { Controller, Post, Get, Delete, Body, Param, Query, UseGuards, Req, Inject, HttpException, HttpStatus } from "@nestjs/common";
import { Request } from "express";
import { JwtAuthGuard } from "../../security/jwt/JwtAuth.Guard";
import { CreateExchangeRequestUseCase } from "../../../application/use-cases/CreateExchangeRequestUseCase";
import type { IExchangeRequestRepository } from "../../../domain/ports/IExchangeRequestRepository";
import { I_EXCHANGE_REQUEST_REPOSITORY } from "../../../domain/ports/IExchangeRequestRepository";
import { CreateExchangeDto } from "./DTO/CreateExchangeDto";

//Controlador de solicitudes de cambio
//API: /api/exchange
@Controller("api/exchange")
@UseGuards(JwtAuthGuard) //Guard de autenticacion JWT
export class ExchangeController {
    constructor(
        private readonly createExchangeRequestUseCase: CreateExchangeRequestUseCase, //caso de uso para crear una nueva solicitud de cambio
        @Inject(I_EXCHANGE_REQUEST_REPOSITORY) private readonly repository: IExchangeRequestRepository //Inyectamos el repositorio de solicitudes de cambio para listar y eliminar solicitudes de cambio
    ) {}

    //POST: /api/exchange
    //Ruta para crear una nueva solicitud de cambio
    //Solicita: tipoCambio y montoEnviar en el cuerpo de la solicitud
    //Devuelve: la solicitud de cambio creada o un error si no se pudo crear
    @Post()
    async createRequest(@Body() body: CreateExchangeDto, @Req() req: any) {
        //obtener el ID del usuario autenticado desde el token JWT
        const userId = req.user.userId;
        //crear la solicitud de cambio usando el caso de uso
        const exchangeRequest = await this.createExchangeRequestUseCase.execute({
            userId,
            tipoCambio: body.tipoCambio,
            montoEnviar: body.montoEnviar
        });

        return {
            message: 'Solicitud de cambio creada exitosamente',
            data: exchangeRequest
        };
    }

    //GET: /api/exchange
    //Ruta para obtener todas las solicitudes de cambio de un usuario
    //Solicita: page y limit como query params para paginacion
    //Devuelve: un array de solicitudes de cambio o un error si no se pudo obtener
    @Get()
    async listRequests(
        @Req() req: any,
        @Query('page') page: string = '1', //pagina por defecto 1
        @Query('limit') limit: string = '10' //limite por defecto 10
    ) {
        const userId = req.user.userId;
        const pageNumber = parseInt(page, 10);
        const limitNumber = parseInt(limit, 10); //obtener el ID del usuario autenticado desde el token JWT

        const results = await this.repository.findAllByUserId(userId, pageNumber, limitNumber);

        return {
            message: 'Solicitudes de cambio obtenidas exitosamente',
            data: results
        };
    }

    //Get: /api/exchange/:id
    //Ruta para obtener el detalle de una solicitud de cambio por su ID
    //Solicita: id como parametro de ruta
    //Devuelve: la solicitud de cambio o un error si no se encontro
    @Get(':id')
    async getRequestDetail(@Param('id') id: string, @Req() req: any) {
        const userId = req.user.userId;
        const request = await this.repository.findById(id);

        //Verificar si la solicitud de cambio existe y pertenece al usuario autenticado
        if(!request) throw new HttpException('Solicitud de cambio no encontrada', HttpStatus.NOT_FOUND);

        //Verificar si la solicitud de cambio pertenece al usuario autenticado
        if(request.userId !== userId) throw new HttpException('No autorizado para ver esta solicitud de cambio', HttpStatus.FORBIDDEN);

        return {
            message: 'Solicitud de cambio obtenida exitosamente',
            data: request
        };
    }

    //DELETE: /api/exchange/:id
    //Ruta para eliminar una solicitud de cambio por su ID
    //Solicita: id como parametro de ruta
    //Devuelve: un mensaje de exito o un error si no se encontro o no se pudo eliminar
    @Delete(':id')
    async deleteRequest(@Param('id') id: string, @Req() req: any) {
        const userId = req.user.userId;
        const request = await this.repository.findById(id);

        //Verificar si la solicitud de cambio existe y pertenece al usuario autenticado
        if(!request) throw new HttpException('Solicitud de cambio no encontrada', HttpStatus.NOT_FOUND);

        //Verificar si la solicitud de cambio pertenece al usuario autenticado
        if(request.userId !== userId) throw new HttpException('No autorizado para eliminar esta solicitud de cambio', HttpStatus.FORBIDDEN);

        const isDeleted = await this.repository.delete(id);

        return {
            message: isDeleted ? 'Solicitud eliminada exitosamente' : 'No se pudo eliminar la solicitud',
            data: { id },
        };
    }
}