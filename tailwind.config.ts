import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { fontFamily: { display: ["Georgia", "serif"] }, colors: { pine: "#10251d", holly: "#173b2d", ember: "#c83d35", gold: "#f2c14e", paper: "#fff4df" } } }, plugins: [] };
export default config;
