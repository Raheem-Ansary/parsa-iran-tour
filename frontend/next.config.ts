import type { NextConfig } from "next";

const preview = process.env.PARSA_STANDALONE === "1";
const policy = [
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
  "frame-src 'none'",
  "font-src 'self'",
  "img-src 'self' data: blob:",
];
if (process.env.NODE_ENV === "production") {
  // Statically rendered Next pages use inline hydration scripts and styles.
  policy.push(
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "connect-src 'self'",
  );
}

const config: NextConfig = {
  ...(preview ? { output: "standalone" } : {}),
  images: { localPatterns: [{ pathname: "/images/**", search: "" }] },
  experimental: { useTypeScriptCli: false },
  trailingSlash: true,
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    return [{ source: "/", destination: "/en/", permanent: false }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Content-Security-Policy",
            value: policy.join("; "),
          },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};
export default config;
