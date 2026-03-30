// next.config.mjs
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

if (process.env.NODE_ENV === 'development') {
  const { initOpenNextCloudflareForDev } = await import("@opennextjs/cloudflare");
  initOpenNextCloudflareForDev();
}

const nextConfig = {
    images: { unoptimized: true },
};

export default withNextIntl(nextConfig);
