# Usar una imagen ligera de Node.js
FROM node:20-alpine

# Instalar pnpm globalmente dentro del contenedor
RUN npm install -g pnpm

# Establecer el directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Copiar los archivos de dependencias y el lockfile para aprovechar la cache de Docker
COPY package.json pnpm-lock.yaml* ./

# Instalar las dependencias del proyecto
RUN pnpm install --frozen-lockfile

# Copiar el resto del código fuente al contenedor
COPY . .

# Exponer el puerto en el que la aplicación se ejecutará
EXPOSE 3000

# Comando para iniciar la aplicación
CMD ["pnpm", "run", "start:dev"]