
const axios = require("axios");
const https = require("https");

console.log(
  "TMDB ACCESS TOKEN LOADED:",
  Boolean(process.env.TMDB_ACCESS_TOKEN)
);

const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  timeout: 20000,

  httpsAgent: new https.Agent({
    keepAlive: true,
    maxSockets: 10,
  }),

  headers: {
    Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Retry temporary network connection failures
tmdb.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;

    if (!config) {
      return Promise.reject(error);
    }

    const retryableErrors = [
      "ECONNRESET",
      "ETIMEDOUT",
      "ECONNABORTED",
      "EAI_AGAIN",
    ];

    if (
      retryableErrors.includes(error.code) &&
      (config._retryCount || 0) < 2
    ) {
      config._retryCount = (config._retryCount || 0) + 1;

      await new Promise((resolve) =>
        setTimeout(resolve, 1000 * config._retryCount)
      );

      return tmdb(config);
    }

    return Promise.reject(error);
  }
);

module.exports = tmdb;
