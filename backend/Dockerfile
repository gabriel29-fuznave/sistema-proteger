FROM node:18-alpine
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --only=production || npm install
COPY . .
# If you need build steps (e.g. TypeScript), add them here
EXPOSE 8000
ENV NODE_ENV=production
CMD ["npm", "start"]

# Create a non-root user and switch to it
RUN addgroup -S appgroup && adduser -S appuser -G appgroup || true
USER appuser
