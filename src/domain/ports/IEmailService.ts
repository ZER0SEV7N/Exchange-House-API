//src/domain/ports/IEmailService.ts
//Puerto de servicio de correo electronico

export const I_EMAIL_SERVICE = "IEmailService";

export interface IEmailService {
    sendWelcomeEmail(email: string, name: string): Promise<void>; //Metodo para enviar un correo de bienvenida
}