export interface AppConfig {
  port: number;
  nodeEnv: string;
}

export function loadEnv(): AppConfig {
  const portRaw = process.env.PORT ?? '3000';
  const port = Number(portRaw);

  if (Number.isNaN(port)) {
    throw new Error(`Invalid PORT: ${portRaw}`);
  }

  return {
    port,
    nodeEnv: process.env.NODE_ENV ?? 'development',
  };
}
