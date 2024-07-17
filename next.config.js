/** @type { import('next').NextConfig } */
const nextConfig = {
    // output: "export",
    // images: {
    //     unoptimized: true
    // },
    webpack: (config, { isServer }) => {
        // Modify the default file loader to include video files
        config.module.rules.push({
            test: /\.(mp4|webm|ogg|swf|ogv)$/,
            use: {
                loader: 'file-loader',
                options: {
                    publicPath: `/_next/static/videos/`,
                    outputPath: `${isServer ? '../' : ''}static/videos/`,
                    name: '[name].[hash].[ext]',
                },
            },
        });

        return config;
    },
    serverRuntimeConfig: {
        NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL
    },
    distDir: "build"
};

module.exports = nextConfig
