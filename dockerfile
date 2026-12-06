FROM mcr.microsoft.com/playwright:v1.63.0-noble

WORKDIR /app

# Copy package configuration
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy framework source
COPY . .

# Default command
CMD ["npx", "playwright", "test"]