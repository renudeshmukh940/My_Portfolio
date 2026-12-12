/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack(config) {
    config.module.rules.push({
      test: /\.png$/i,
      include: require('path').resolve(__dirname, 'src/screenshots'),
      enforce: 'pre',
      loader: require.resolve('./screenshot-loader'),
    })
    return config
  },
}

module.exports = nextConfig
