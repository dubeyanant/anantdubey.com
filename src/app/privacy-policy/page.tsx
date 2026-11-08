import React from "react";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
	title: "Privacy Policy",
	description: "How Infinite Ants' mobile apps collect, use and protect your information.",
	path: "/privacy-policy",
});

const PrivacyPolicy = () => {
	return (
		<div className="max-w-3xl mx-auto p-6">
			<h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
			<p className="text-ink-mute mb-4">Effective Date: 18/03/2025</p>

			<section className="mb-6">
				<h2 className="text-xl font-semibold">1. Introduction</h2>
				<p>
					Infinite Ants ("we," "our," or "us") respects your privacy
					and is committed to protecting any personal information you
					provide while using our mobile applications (collectively,
					the "Apps"). This Privacy Policy explains how we collect,
					use, and protect your information.
				</p>
			</section>

			<section className="mb-6">
				<h2 className="text-xl font-semibold">
					2. Scope of This Privacy Policy
				</h2>
				<p>
					This Privacy Policy applies to all applications developed
					and published by Infinite Ants. Certain apps may have
					additional data collection requirements based on their
					functionality, which will be disclosed within the respective
					app or in supplementary notices.
				</p>
			</section>

			<section className="mb-6">
				<h2 className="text-xl font-semibold">
					3. Information We Collect
				</h2>
				<ul className="list-disc ml-6">
					<li>
						<strong>Personal Information:</strong> If you
						voluntarily provide it, such as your name, email
						address, or other identifiable data.
					</li>
					<li>
						<strong>Usage Data:</strong> Information about how you
						interact with the Apps, such as device information, IP
						address, and app usage analytics.
					</li>
					<li>
						<strong>Stored Data:</strong> If applicable, any
						information you save within the Apps for your personal
						use.
					</li>
				</ul>
			</section>

			<section className="mb-6">
				<h2 className="text-xl font-semibold">
					4. How We Use Your Information
				</h2>
				<ul className="list-disc ml-6">
					<li>Improve and personalize the user experience.</li>
					<li>Provide customer support and respond to inquiries.</li>
					<li>
						Monitor and analyze app usage to enhance functionality.
					</li>
					<li>Ensure security and prevent fraudulent activity.</li>
				</ul>
			</section>

			<section className="mb-6">
				<h2 className="text-xl font-semibold">5. Contact Us</h2>
				<p>
					If you have any questions about this Privacy Policy, please
					contact us at:
					<br />
					contact@anantdubey.com
				</p>
			</section>
		</div>
	);
};

export default PrivacyPolicy;
