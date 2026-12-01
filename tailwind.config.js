/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"] },
      colors: {
        navy: "#06142b", navy2: "#08233a", navy3: "#0a2f3d",
        panel: "#121e3c", night: "#050b1c", ink: "#04202a",
        mint: "#4fd1b8", minthi: "#6fe0c9", mintdark: "#2aa68f", deep: "#0f8f78",
        paper: "#f4f8fa",
      },
    },
  },
  plugins: [],
};
