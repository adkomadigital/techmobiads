module.exports = {
  apps: [
    {
      name: "techmobiads",
      script: "npm",
      args: "start",
      cwd: __dirname,
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
