//src/infrastructure/services/Email.Service.ts
//Implementacion de servicio de correo electronico usando nodemailer
import { Injectable, Logger } from "@nestjs/common";
import * as nodemailer from "nodemailer";
import { IEmailService } from "../../domain/ports/IEmailService";

@Injectable()
export class EmailService implements IEmailService {
    private transporter: nodemailer.Transporter;
    private readonly logger = new Logger(EmailService.name);

    constructor() {
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || "smtp.mailtrap.io",
            port: parseInt(process.env.SMTP_PORT || '2525', 10),
            auth: {
                user: process.env.SMTP_USER || "your_mailtrap_user",
                pass: process.env.SMTP_PASS || "your_mailtrap_pass"
            },
        });
    }

    //Metodo para enviar un correo de bienvenida
    async sendWelcomeEmail(email: string, name: string): Promise<void> {
        try{
            await this.transporter.sendMail({
                from: '"PrestaMype Exchange House" <no-reply@prestamype.com>',
                to: email,
                subject: '¡Bienvenido a nuestra Casa de Cambio Digital!',
                text: `Hola ${name},\n\n¡Gracias por registrarte en nuestra plataforma de cambio de divisas! Estamos emocionados de tenerte con nosotros.\nYa puedes iniciar sesión y comenzar a usar nuestros servicios.\n\nSaludos,\nEl equipo de PrestaMype Exchange House.`,
                html: `<p>Hola ${name},</p><p>¡Gracias por registrarte en nuestra plataforma de cambio de divisas! Estamos emocionados de tenerte con nosotros.</p><p>Ya puedes iniciar sesión y comenzar a usar nuestros servicios.</p><p>Saludos,<br>El equipo de PrestaMype Exchange House.</p>`
            });
            this.logger.log(`Correo de bienvenida enviado a ${email}`);
        } catch (error) {
            this.logger.error("Error al enviar correo de bienvenida", error);
        }
    }

    //Metodo para enviar un correo de restablecimiento de contraseña
    async sendPasswordResetEmail(email: string, name: string, resetToken: string): Promise<void> {
        try {
            const resetLink = `${process.env.FRONTEND_URL || "http://localhost:3000"}/reset-password?token=${resetToken}`;
            await this.transporter.sendMail({
                from: '"PrestaMype Exchange House" <no-reply@prestamype.com>',
                to: email,
                subject: 'Restablecimiento de contraseña',
                text: `Hola ${name},\n\nRecibimos una solicitud para restablecer tu contraseña. Si no fuiste tú, ignora este correo.\nSi deseas restablecer tu contraseña, haz clic en el siguiente enlace:\n${resetLink}\n\nSaludos,\nEl equipo de PrestaMype Exchange House.`,
                html: `<p>Hola ${name},</p><p>Recibimos una solicitud para restablecer tu contraseña. Si no fuiste tú, ignora este correo.</p><p>Si deseas restablecer tu contraseña, haz clic en el siguiente enlace:</p><p><a href="${resetLink}">Restablecer contraseña</a></p><p>Saludos,<br>El equipo de PrestaMype Exchange House.</p>`
            });
            this.logger.log(`Correo de restablecimiento de contraseña enviado a ${email}`);
        } catch (error) {
            this.logger.error("Error al enviar correo de restablecimiento de contraseña", error);
        }
    }
}