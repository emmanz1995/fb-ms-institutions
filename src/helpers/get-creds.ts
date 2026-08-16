export const getCreds = () => {
  const {
    BASE_URL: baseUrl,
    SECRET_ID: secretId,
    SECRET_KEY: secretKey,
  } = process.env;

  const envVars: any = {};

  envVars.baseUrl = baseUrl;
  envVars.secretId = secretId;
  envVars.secretKey = secretKey;

  return envVars;
};
