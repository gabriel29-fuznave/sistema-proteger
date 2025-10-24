FROM node:18-alpine AS builder
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build || true

FROM node:18-alpine AS runner
WORKDIR /usr/src/app
# install a simple static server
RUN npm install -g serve@14.2.0
COPY --from=builder /usr/src/app/build ./build
EXPOSE 3000
RUN addgroup -S appgroup && adduser -S appuser -G appgroup || true
USER appuser
CMD ["serve", "-s", "build", "-l", "3000"]
