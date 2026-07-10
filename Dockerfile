############################
# Stage 1 - Build React App
############################
FROM node:22-alpine AS frontend

WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm install

COPY frontend .
RUN npm run build


############################
# Stage 2 - Backend
############################
FROM node:22-alpine

WORKDIR /app

COPY backend/package*.json ./
RUN npm install --omit=dev

COPY backend .

# Copy React build into backend
COPY --from=frontend /app/frontend/dist ./public

ENV PORT=5000
ENV OLLAMA_URL=http://host.docker.internal:11434

EXPOSE 5000

CMD ["node", "server.js"]