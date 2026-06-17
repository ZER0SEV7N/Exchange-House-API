//src/app.module.ts
//Modulo principal de la aplicacion
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './infrastructure/database/Database.Module';
// Importamos los módulos que contienen tus controladores
import { UserModule } from './infrastructure/modules/User.Module';
import { ExchangeModule } from './infrastructure/modules/Exchange.Module';

@Module({
  imports: [
    DatabaseModule,
    UserModule,     
    ExchangeModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}