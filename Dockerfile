# Stage 1: Build the frontend
FROM node:20-alpine AS build-frontend
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Setup the backend and serve the frontend
FROM node:20-alpine
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm install --production
COPY backend/ ./

# Copy built frontend assets to the backend's public folder
COPY --from=build-frontend /app/frontend/dist ./public

# Expose the port the app runs on
EXPOSE 8080

# Environment variables
ENV NODE_ENV=production
ENV PORT=8080

CMD ["npm", "start"]
