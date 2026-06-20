import { defineConfig, loadEnv } from "vite";

export default ({ mode }) => {
  const env = { ...process.env, ...loadEnv(mode, process.cwd()) };
  return defineConfig({
    base: env.VITE_BASE,
  });
};
