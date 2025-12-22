function getEnv(name: string, options?: { required?: boolean }): string | undefined {
  const value = process.env[name];
  if (!value && options?.required) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value;
}

export const env = {
  nodeEnv: getEnv('NODE_ENV') ?? 'development',
};
