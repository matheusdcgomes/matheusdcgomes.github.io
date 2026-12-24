import next from "eslint-config-next/core-web-vitals";
const config = [...next, { rules: { "@next/next/no-html-link-for-pages": "off" } }, { ignores: [".next/**", "out/**"] }];
export default config;
