export const getCreds = () => {
  const {
    BASE_URL: baseUrl,
    SECRET_ID: secretId,
    SECRET_KEY: secretKey,
  } = process.env;

  const envVars: any = {
    baseUrl: baseUrl,
    secretId: secretId,
    secretKey: secretKey,
  };

  return envVars;
};
