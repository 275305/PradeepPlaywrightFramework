FROM mcr.microsoft.com/playwright:v1.44.0-jammy

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY actions ./actions
COPY config ./config
COPY fixtures ./fixtures
COPY pages ./pages
COPY src ./src
COPY support ./support
COPY test ./test
COPY test-data ./test-data
COPY UtilityLibrary ./UtilityLibrary
COPY cucumber.config.ts ./cucumber.config.ts
COPY playwright.config.ts ./playwright.config.ts
COPY tsconfig.json ./tsconfig.json

RUN npx playwright install --with-deps \
	&& mkdir -p downloads logs reports screenshots traces videos execution-summary test-results playwright-report \
	&& chown -R pwuser:pwuser /app

USER pwuser

CMD ["npm", "test"]
