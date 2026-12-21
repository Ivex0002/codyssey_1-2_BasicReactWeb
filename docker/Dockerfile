FROM node:26.14.0

# deno
COPY --from=denoland/deno:2.9.9 /usr/bin/deno /usr/local/bin/deno

RUN npm install --global npm@11.21.3

WORKDIR /workspace

USER node