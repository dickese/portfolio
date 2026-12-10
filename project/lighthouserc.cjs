module.exports = {
  ci: {
    collect: {
      staticDistDir: "dist",
      url: ["/", "/projects/engolearn/", "/projects/vitaloom/"],
      numberOfRuns: 3,
      settings: {
        port: Number(process.env.PORTFOLIO_LIGHTHOUSE_DEBUG_PORT) || undefined,
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
        chromeFlags: "--no-proxy-server --disable-dev-shm-usage",
      },
    },
    assert: {
      assertions: {
        "categories:performance": [
          "error",
          { minScore: 0.95, aggregationMethod: "median" },
        ],
        "largest-contentful-paint": [
          "error",
          { maxNumericValue: 2500, aggregationMethod: "median" },
        ],
        "cumulative-layout-shift": [
          "error",
          { maxNumericValue: 0.1, aggregationMethod: "median" },
        ],
        "total-byte-weight": [
          "error",
          { maxNumericValue: 500000, aggregationMethod: "median" },
        ],
      },
    },
    upload: { target: "filesystem", outputDir: ".lighthouseci/reports" },
  },
};
