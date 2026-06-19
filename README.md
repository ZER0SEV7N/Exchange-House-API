# PrestaMype Exchange House API 

API REST para una casa de cambio digital, desarrollada como prueba tecnica. Implementado con NestJS, siguiendo los principios SOLID y estructurado bajo arquitectura Hexagonal.

## Tecnologias Utilizadas
* **Framework:** NestJS
* **Lenguaje:** TypeScript
* **Base de datos:** MongoDB (Mongoose)
* **Contenedores:** Docker & Docker Compose
* **Testing:** Jest
* **Autenticacion:** JWT (Json Web Tokens) & Brypt

## Estructura del Proyecto (Arquitectura Hexagonal)
- **/src/domain:** Contiene las entidades puras y los puertos (interfaces) del negocio.
- **/src/application:** Contiene los Casos de Uso que orquestan el flujo de información.
- **/src/infrastructure:** Contiene los adaptadores de bases de datos (Mongoose), controladores HTTP, servicios externos (Axios) y configuraciones de seguridad (Passport/JWT).

## Requisitos Previos
Para ejecutar este proyecto, requieres tener instalado:
* [Docker](https://www.docker.com/)
* [Docker Compose](https://docs.docker.com/compose/install)

## Pasos para ejecutar el proyecto localmente

1. **Clonar el repositorio:**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd prestamype-exchange-house
   ```

2. **Definir las variables de entorno:**
   El proyecto incluye un archivo de plantilla llamado `.env.example`. Debes crear un archivo `.env` en la raíz del proyecto (al mismo nivel que el `package.json`) y copiar su contenido, ajustando las credenciales necesarias.

   Puedes hacerlo manualmente o ejecutar:
    ```bash
    cp .env.example .env
    ```
    
    Asegúrate de que tu archivo .env tenga la siguiente estructura:
    ```
     # Configuración del Servidor
     PORT=3000

     # Base de Datos (El host 'mongo' hace referencia al contenedor)
     MONGO_URI=mongodb://mongo:27017/prestamype_db

     # Seguridad y Autenticación JWT
     JWT_SECRET=tu_secreto_super_seguro_aqui
     JWT_EXPIRES_IN=1h
 
     # Configuración del Servicio de Correos (Nodemailer)
     SMTP_HOST=smtp.gmail.com # o smtp.mailtrap.io para pruebas
     SMTP_PORT=587
     SMTP_USER=tu_correo@ejemplo.com
     SMTP_PASS=tu_password_o_contraseña_de_aplicacion
    ```

3. **Levantar los contenedores:**
    En la raiz del proyecto, ejecuta el siguiente comando para construir la imagen de la API y levantar la base de datos de forma orquestada:
     ```bash
     docker compose up -d --build
     ```

4. **Verificar el estado:**
    La aplicación estará disponible en http://localhost:3000.
    Puedes verificar que los contenedores están corriendo con:
     ```bash
     docker ps
     ```

## Pruebas Unitarias

El proyecto cuenta con una suite de pruebas unitarias para los casos de uso y controladores principales. Para ejecutar las pruebas (requiere tener Node.js/pnpm instalado localmente):
 ```bash
 pnpm install
 pnpm run test
 ```

