import { type Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        /**
         * #919eab / 32%
         */
        input: "#919eab52",
        gray: {
          800: "#212b36",
        },
        "tran-gray": "#919eab",
      },
      boxShadow: {
        "dropdown-box":
          "0 0px 2px 0px rgba(145, 158, 171, 0.2), -10px 12px 24px -4px rgba(145, 158, 171, 0.12)",
      },
    },
  },
  plugins: [],
} satisfies Config;
