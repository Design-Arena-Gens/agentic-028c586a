import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        night: "#0A1F33",
        dawn: "#FD5F00",
        sand: "#F5F1E8",
        sky: "#5BC0EB"
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at top left, rgba(93, 197, 228, 0.25), transparent 45%), radial-gradient(circle at top right, rgba(253, 95, 0, 0.3), transparent 45%), linear-gradient(135deg, #0A1F33 0%, #102B46 50%, #0A1F33 100%)"
      }
    }
  },
  plugins: []
};

export default config;
