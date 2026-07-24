# Echo Music - Web Application & CORS Proxy

This directory contains the web frontend and serverless CORS proxy for deploying **Echo Music** to the Web.

## Overview

Deploying Echo Music to Web browsers requires a CORS proxy because browsers block direct cross-origin API calls to `music.youtube.com` and `googlevideo.com` stream URLs.

```
Browser (Echo Music Web App) ---> CORS Proxy Relay ---> YouTube Music / Google Video
```

## Structure

* `api/proxy.js`: Lightweight CORS relay function. Can be hosted as a Node.js server, Vercel Serverless Function, or Cloudflare Worker.
* `package.json`: Dependency configuration for Vite web frontend and Node.js proxy server.

## Running Locally

1. **Install dependencies**:
   ```bash
   cd web
   npm install
   ```

2. **Start the CORS Proxy**:
   ```bash
   npm run proxy
   ```
   The proxy server will start on `http://localhost:3001`.

3. **Start the Web App Dev Server**:
   ```bash
   npm run dev
   ```

## Deploying the CORS Proxy to Vercel / Cloudflare
The proxy in `api/proxy.js` can be deployed for free to:
* **Vercel**: Deploy the repo; Vercel automatically exposes `api/proxy.js` as an edge function.
* **Cloudflare Workers**: Deploy as an edge worker to handle streaming CORS headers.
