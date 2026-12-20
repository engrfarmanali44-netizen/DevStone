/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets you open the dev server from your phone or another computer on your
  // network (http://192.168.100.207:3000) with live reload. Add your new address
  // here if your router gives this computer a different one.
  allowedDevOrigins: ["192.168.100.207"],
  experimental: {
    serverActions: {
      // Allows image uploads up to 5 MB from the admin panel.
      bodySizeLimit: "6mb",
    },
  },
  async redirects() {
    return [{ source: "/team", destination: "/about#team", permanent: true }];
  },
};

module.exports = nextConfig;
