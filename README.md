# PrestaMype Exchange House API 

API REST para una casa de cambio digital, desarrollada como prueba tecnica. Implementado con NestJS, siguiendo los principios SOLID y estructurado bajo arquitectura Hexagonal.

## Tecnologias Utilizadas
* **Framework:** NestJS
* **Lenguaje:** TypeScript
* **Base de datos:** MongoDB (Mongoose)
* **Contenedores:** Docker & Docker Compose
* **Testing:** Jest
* **Autenticacion:** JWT (Json Web Tokens) & Brypt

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

2. **Levantar los contenedores:**
    En la raiz del proyecto, ejecuta el siguiente comando para construir la imagen de la API y levantar la base de datos de forma orquestada:
     ```bash
     docker compose up -d --build
     ```

3. **Verificar el estado:**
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

## Estructura del Proyecto (Arquitectura Hexagonal)
- /src/domain: Contiene las entidades puras y los puertos (interfaces) del negocio.
- /src/application: Contiene los Casos de Uso que orquestan el flujo de información.
- /src/infrastructure: Contiene los adaptadores de bases de datos (Mongoose), controladores HTTP, servicios externos (Axios) y configuraciones de seguridad (Passport/JWT).
