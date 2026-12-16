# Runs the tests inside a container: the same result on any machine or server.
# Microsoft's official Playwright image already has the browsers installed.
# Keep the version here the same as @playwright/test in package.json.
FROM mcr.microsoft.com/playwright:v1.65.2-noble

WORKDIR /app

# Copy the dependency list first so Docker can cache the install step.
COPY package.json package-lock.json ./
RUN npm ci

# Then copy the tests and settings.
COPY playwright.config.ts tsconfig.json ./
COPY pages ./pages
COPY tests ./tests

# Default: run every test. Override, e.g.: docker run --rm qa-practice npx playwright test --grep @smoke
CMD ["npx", "playwright", "test"]
