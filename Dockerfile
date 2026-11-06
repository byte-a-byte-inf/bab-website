FROM node:20-alpine AS base

# Dependências de sistema necessárias para Prisma e pacotes nativos em Alpine
RUN apk add --no-cache libc6-compat openssl

WORKDIR /app

# Instalação de dependências
COPY package.json package-lock.json* ./
RUN npm ci

# Copia o código-fonte do projeto
COPY . .

# Se já houver schema Prisma, gera o Prisma Client no build da imagem
RUN if [ -f prisma/schema.prisma ]; then npx prisma generate; fi

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["npm", "run", "dev"]
