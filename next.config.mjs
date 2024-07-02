/** @type {import('next').NextConfig} */
import path from 'path'

const nextConfig = {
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
};

export default nextConfig;
