import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			new URL("https://shibboleth.csun.edu/idp/images/body_bg_jet.jpg"),
			new URL("https://shibboleth.csun.edu/idp/images/csun_208_56.png"),
		],
	},
};

export default nextConfig;
