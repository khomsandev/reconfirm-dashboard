/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],

  theme: {
    extend: {
      colors: {
        primary: "#2563eb",

        sidebar: "#ffffff",

        background: "#f5f7fb",
      },
    },
  },

  plugins: [],
};
