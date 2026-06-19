//src/infrastructure/http/interceptors/TransformResponseInterceptor.ts
//Interceptor para transformar las respuestas de los controladores a un formato estandarizado
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

//Definir la interfaz estandarizada para TypeScript
export interface StandardResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

@Injectable()
export class TransformResponseInterceptor<T> implements NestInterceptor<T, StandardResponse<T>> {
    //Interceptar la respuesta del controlador y transformarla al formato estandarizado
    intercept(context: ExecutionContext, next: CallHandler): Observable<StandardResponse<T>> {
        return next.handle().pipe(
            map((res) => {
                //Extraer el mensaje si el controlador lo proporciona, de lo contrario ponemos uno por defecto
                const message = res?.message || 'Operación realizada con éxito';
                
                //Si el controlador ya anidó la data, la extraemos para evitar "data.data"
                const data = res?.data !== undefined ? res.data : res;
                return {
                    success: true,
                    message: message,
                    data: data,
                };
            }),
        );
    }
}