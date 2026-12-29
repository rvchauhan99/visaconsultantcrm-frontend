# Test server only (production is on Vercel). Built from the repository root.
FROM node:22-alpine AS crm-build
WORKDIR /src/crm
COPY crm/package.json crm/package-lock.json crm/.npmrc ./
RUN npm ci --no-audit --no-fund
COPY packages /src/packages
COPY crm ./
# Empty: the CRM calls /api on its own address
RUN REACT_APP_BACKEND_URL= CI=false GENERATE_SOURCEMAP=false npm run build

FROM node:22-alpine AS customer-build
WORKDIR /src/customer
COPY customer/package.json customer/package-lock.json customer/.npmrc ./
RUN npm ci --no-audit --no-fund
COPY packages /src/packages
COPY customer ./
# Google sign-in: public web settings, from /opt/amaravisa-test/web.env
ARG FIREBASE_API_KEY="" FIREBASE_AUTH_DOMAIN="" FIREBASE_PROJECT_ID="" FIREBASE_APP_ID=""
ENV NEXT_PUBLIC_FIREBASE_API_KEY=$FIREBASE_API_KEY \
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=$FIREBASE_AUTH_DOMAIN \
    NEXT_PUBLIC_FIREBASE_PROJECT_ID=$FIREBASE_PROJECT_ID \
    NEXT_PUBLIC_FIREBASE_APP_ID=$FIREBASE_APP_ID
# The address is replaced by the real one when the container starts
ENV NEXT_PUBLIC_BACKEND_URL=https://amaravisa-test.invalid \
    NEXT_PUBLIC_SITE_URL=https://amaravisa-test.invalid \
    NEXT_PUBLIC_ALLOW_MOCK_PAYMENT=true \
    NEXT_PUBLIC_SHOW_TEST_CODES=true \
    NEXT_PUBLIC_SUPPORT_EMAIL=hello@amaravisa.com \
    NEXT_TELEMETRY_DISABLED=1
RUN npm run build && npm prune --omit=dev --no-audit --no-fund && mv .next built

FROM node:22-alpine AS customer
WORKDIR /src/customer
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
COPY --from=customer-build /src/packages /src/packages
COPY --from=customer-build /src/customer ./
COPY deploy/test/customer-start.sh /customer-start.sh
CMD ["sh", "/customer-start.sh"]

FROM caddy:2-alpine AS proxy
COPY deploy/test/Caddyfile /etc/caddy/Caddyfile
COPY --from=crm-build /src/crm/build /srv/crm
