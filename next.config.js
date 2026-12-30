const graph = process.env.npm_lifecycle_event === "dev:graph";

module.exports = {
  turbopack: { root: __dirname },
  agentRules: false,
  devIndicators: false,
  experimental: graph ? { cssChunking: "graph" } : {},
};
