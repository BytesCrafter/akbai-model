# Developer documentation portal

A dependency-free, read-only Node.js documentation app. It does not execute commands, accept uploads, run models, or serve repository files.

```sh
cd portal
npm start
# open http://127.0.0.1:4173
npm test
```

Requires a supported Node.js version (22 or newer per package engines). Defaults to loopback and port 4173. For deployment, configure the host and port intentionally; use HTTPS through an approved reverse proxy and do not serve the repository root. E.g. set HOST=0.0.0.0 only within an explicitly configured container or protected host. This portal contains only static public-safe guidance. It is not a training console or a production model API.

Search runs locally across chapter content without external scripts, telemetry or queries. The HTTP server serves only the explicit routes and rejects mutations. Keep links and roadmap guidance synchronized with the canonical repository specs; mark unreleased training commands as planned.

`npm test` exercises the server entry point and route boundary. Visual and keyboard accessibility smoke checks should be performed in a browser before public hosting.
