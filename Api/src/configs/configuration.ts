export const configuration = () => {
  return {
    NODE_ENV: process.env.NODE_ENV,
    port: parseInt(process.env.PORT!, 10) || 1111,
    accessTokenExpirationPeriod: 60 * 15,
    refreshTokenExpirationPeriod: 7 * 24 * 60 * 60,
  };
};
