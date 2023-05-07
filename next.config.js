/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		domains: ["res.cloudinary.com"],
	},
	async rewrites() {
		return [
			{
				source: "/window-blinds-in-kenya",
				destination: "/window-blinds",
			},
		];
	},
};

module.exports = nextConfig;
