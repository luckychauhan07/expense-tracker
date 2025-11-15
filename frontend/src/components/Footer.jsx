import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
	Wallet,
	Github,
	Mail,
	Linkedin,
	Twitter,
	Heart,
	ArrowUp,
} from "lucide-react";

export default function Footer() {
	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const currentYear = new Date().getFullYear();

	const footerLinks = [
		{
			title: "Quick Links",
			links: [
				{ to: "/", label: "Dashboard" },
				{ to: "/add", label: "Add Expense" },
				{ to: "/expenses", label: "Manage Expenses" },
			],
		},
		{
			title: "Resources",
			links: [
				{ href: "#", label: "Documentation" },
				{ href: "#", label: "Support" },
				{ href: "#", label: "Privacy Policy" },
			],
		},
	];

	const socialLinks = [
		{ icon: Github, href: "#", label: "GitHub" },
		{ icon: Twitter, href: "#", label: "Twitter" },
		{ icon: Linkedin, href: "#", label: "LinkedIn" },
		{ icon: Mail, href: "#", label: "Email" },
	];

	return (
		<footer className="relative mt-auto border-t border-gray-200/50 glass">
			{/* Decorative gradient background */}
			<div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-purple-500/5 pointer-events-none" />
			
			<div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
					{/* Brand Section */}
					<div className="lg:col-span-1">
						<Link
							to="/"
							className="flex items-center space-x-2 group mb-4"
						>
							<motion.div
								whileHover={{ rotate: 360 }}
								transition={{ duration: 0.5 }}
								className="p-2 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/30"
							>
								<Wallet className="w-5 h-5 text-white" />
							</motion.div>
							<span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
								ExpenseTracker
							</span>
						</Link>
						<p className="text-gray-600 text-sm mb-4">
							Track and manage your expenses efficiently. 
							Take control of your finances with ease.
						</p>
						{/* Social Links */}
						<div className="flex items-center space-x-3">
							{socialLinks.map((social) => {
								const Icon = social.icon;
								return (
									<motion.a
										key={social.label}
										href={social.href}
										whileHover={{ scale: 1.1, y: -2 }}
										whileTap={{ scale: 0.95 }}
										className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors group"
										aria-label={social.label}
									>
										<Icon className="w-4 h-4 text-gray-600 group-hover:text-primary-600 transition-colors" />
									</motion.a>
								);
							})}
						</div>
					</div>

					{/* Links Sections */}
					{footerLinks.map((section, idx) => (
						<div key={idx}>
							<h3 className="text-sm font-semibold text-gray-900 mb-4">
								{section.title}
							</h3>
							<ul className="space-y-3">
								{section.links.map((link, linkIdx) => (
									<li key={linkIdx}>
										{link.to ? (
											<Link
												to={link.to}
												className="text-sm text-gray-600 hover:text-primary-600 transition-colors flex items-center group"
											>
												<span className="group-hover:translate-x-1 transition-transform">
													{link.label}
												</span>
											</Link>
										) : (
											<a
												href={link.href}
												className="text-sm text-gray-600 hover:text-primary-600 transition-colors flex items-center group"
											>
												<span className="group-hover:translate-x-1 transition-transform">
													{link.label}
												</span>
											</a>
										)}
									</li>
								))}
							</ul>
						</div>
					))}

					{/* Newsletter/Contact Section */}
					<div>
						<h3 className="text-sm font-semibold text-gray-900 mb-4">
							Stay Updated
						</h3>
						<p className="text-sm text-gray-600 mb-4">
							Get the latest updates and tips on managing your expenses.
						</p>
						<motion.button
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							className="w-full px-4 py-2.5 rounded-xl font-medium bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transition-all text-sm"
						>
							Subscribe
						</motion.button>
					</div>
				</div>

				{/* Bottom Bar */}
				<div className="pt-8 border-t border-gray-200/50">
					<div className="flex flex-col sm:flex-row items-center justify-between gap-4">
						<div className="flex items-center space-x-1 text-sm text-gray-600">
							<span>© {currentYear} ExpenseTracker. Made with</span>
							<motion.span
								animate={{ scale: [1, 1.2, 1] }}
								transition={{
									repeat: Infinity,
									duration: 1.5,
									ease: "easeInOut",
								}}
								className="text-red-500"
							>
								<Heart className="w-4 h-4 inline" />
							</motion.span>
							<span>by you</span>
						</div>
						<div className="flex items-center space-x-6 text-sm text-gray-600">
							<a
								href="#"
								className="hover:text-primary-600 transition-colors"
							>
								Terms
							</a>
							<a
								href="#"
								className="hover:text-primary-600 transition-colors"
							>
								Privacy
							</a>
							<motion.button
								whileHover={{ scale: 1.1, y: -2 }}
								whileTap={{ scale: 0.95 }}
								onClick={scrollToTop}
								className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 transition-colors"
								aria-label="Scroll to top"
							>
								<span className="text-sm">Back to top</span>
								<ArrowUp className="w-4 h-4" />
							</motion.button>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}

