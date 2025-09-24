import type { NextApiRequest, NextApiResponse } from 'next'

export const dynamic = 'force-dynamic';

type Data = {
  msg?: string;
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.flushHeaders(); // flush the headers to establish SSE with client

  const sendEvent = (type: string, data: Data) => {
    res.write(`event: ${type}\n`);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  // Example of sending an event every second
  const intervalId = setInterval(() => {
    const data = { msg: `message: ${new Date().toISOString()}` };
    sendEvent('message', data);
  }, 1000);

  const customIntervalId = setInterval(() => {
    const data = { msg: `custom-event: ${new Date().toISOString()}` };
    sendEvent('custom-event', data);
  }, 3000);

  // Clean up when the connection is closed
  req.on('close', () => {
    console.log('Connection closed by client');
    clearInterval(intervalId);
    clearInterval(customIntervalId);
    res.end();
  });
}