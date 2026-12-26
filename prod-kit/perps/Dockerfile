FROM node:24-bookworm-slim
WORKDIR /opt/world
COPY --chown=node:node backend/demo.mjs backend/demo.mjs
COPY --chown=node:node public public
ENV HOST=0.0.0.0 PORT=4312 NODE_ENV=production
USER node
EXPOSE 4312
HEALTHCHECK --interval=15s --timeout=4s --retries=3 CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node","backend/demo.mjs"]
