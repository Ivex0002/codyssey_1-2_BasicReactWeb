FROM node:26.14.0

# deno
COPY --from=denoland/deno:2.9.9 /usr/bin/deno /usr/local/bin/deno

ENV DENO_DIR=/opt/deno-cache

# board 기준으로 deno 의존성 다운로드 및 이미지 내부 캐싱
COPY supabase/functions/board/deno.json /tmp/deno/deno.json
COPY supabase/functions/board/index.ts /tmp/deno/index.ts
COPY supabase/functions/_shared/ /tmp/_shared/

# type, url copy
COPY src/types/ /src/types/
COPY src/api/MY_URLS.ts /src/api/MY_URLS.ts

RUN deno cache \
    --config /tmp/deno/deno.json \
    /tmp/deno/index.ts \
    && chown -R node:node /opt/deno-cache

RUN npm install --global npm@11.21.3

WORKDIR /workspace

USER node

RUN git config --global user.name "garam" \
    && git config --global user.email "garam199803@gmail.com"