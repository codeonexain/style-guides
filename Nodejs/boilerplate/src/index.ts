import { createServer } from 'http';

import { createApp } from './app/app';
import { loadEnv } from './config/env';
import { logger } from './config/logger';

const config = loadEnv();
const app = createApp();

const server = createServer(app);
const port = config.port;

server.listen(port, () => {
  logger.info(`Server listening on http://localhost:${port}`);
});
