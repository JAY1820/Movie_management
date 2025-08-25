# ---------- Base Stage ----------
FROM node:22-alpine AS base
WORKDIR /app

# Copy package.json and package-lock.json first to leverage caching
COPY package*.json ./

# ---------- Development Stage ----------
FROM base AS development
# Install all dependencies (dev + prod)
RUN npm ci

# Copy the full source code
COPY . .

# Expose the port for development
EXPOSE 3001

# Set environment variable for development
ENV NODE_ENV=development

# Command to run with nodemon
CMD ["npm", "run", "dev"]

# ---------- Production Stage ----------
FROM base AS production
# Install only production dependencies
RUN npm ci --only=production && npm cache clean --force

# Copy application code and set ownership for non-root user
COPY --chown=backend:nodejs . .

# Create non-root user and switch to it
RUN addgroup -S nodejs && adduser -S backend -G nodejs
USER backend

# Set environment variable for production
ENV NODE_ENV=production

# Expose the port
EXPOSE 3001

# Command to run in production
CMD ["node", "src/app.js"]
