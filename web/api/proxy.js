/**
 * Openify - CORS Relay Proxy
 * 
 * Web browsers enforce CORS restrictions when sending direct requests to YouTube InnerTube API 
 * endpoints (music.youtube.com) and Google audio stream servers (googlevideo.com).
 * 
 * This lightweight proxy relays requests from the Openify Web app, injecting required headers
 * (User-Agent, Origin, Referer) while attaching permissive Access-Control-Allow-Origin headers.
 */

const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

const PORT = process.env.PORT || 3001;
const TARGET_INNERTUBE = 'https://music.youtube.com';

// Relay InnerTube API POST requests
app.post('/api/innertube/*', async (req, res) => {
    try {
        const path = req.params[0];
        const targetUrl = `${TARGET_INNERTUBE}/${path}`;

        const response = await fetch(targetUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Referer': 'https://music.youtube.com/'
            },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        console.error('Proxy Error:', error);
        res.status(500).json({ error: 'CORS Proxy Relay Failed', details: error.message });
    }
});

// Relay Audio Stream Requests
app.get('/api/stream', async (req, res) => {
    try {
        const streamUrl = req.query.url;
        if (!streamUrl) {
            return res.status(400).json({ error: 'Missing stream URL' });
        }

        const response = await fetch(streamUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
            }
        });

        res.set({
            'Content-Type': response.headers.get('content-type') || 'audio/webm',
            'Content-Length': response.headers.get('content-length'),
            'Access-Control-Allow-Origin': '*'
        });

        response.body.pipe(res);
    } catch (error) {
        console.error('Stream Proxy Error:', error);
        res.status(500).json({ error: 'Audio Stream Proxy Failed' });
    }
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Openify CORS Proxy listening on port ${PORT}`);
    });
}

module.exports = app;
