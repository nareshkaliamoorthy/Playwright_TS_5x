FROM mcr.microsoft.com/playwright:v1.63.0-noble

WORKDIR /app

# Copy package configuration
COPY package*.json ./

# Install dependencies
RUN npm ci

RUN mkdir -p /tmp/pw-output/junit-results /tmp/pw-output/blob-reports/merged-input /tmp/pw-output/playwright-report

# Copy framework source
COPY . .

# Default command
CMD ["npx", "playwright", "test"]