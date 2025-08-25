# ---------- Base Stage ----------
FROM node:22-alpine AS base
WORKDIR /app

# Copy package.json and package-lock.json first to leverage Docker cache
COPY package*.json ./

# ---------- Development Stage ----------
FROM base AS development

# Install all dependencies (dev + prod)
RUN npm install

# Copy full source code
COPY . .

# Expose port for development
EXPOSE 3001

# Set environment variable
ENV NODE_ENV=development

# Command to run with nodemon
CMD ["npm", "run", "dev"]

# ---------- Production Stage ----------
FROM base AS production

# Install only production dependencies (safer than npm ci)
RUN npm install --omit=dev && npm cache clean --force

# Copy application code
COPY . .

# Create non-root user and switch to it
RUN addgroup -S nodejs && adduser -S backend -G nodejs
USER backend

# Set environment variable
ENV NODE_ENV=production

# Expose port
EXPOSE 3001

# Command to run app in production
CMD ["node", "src/app.js"]
