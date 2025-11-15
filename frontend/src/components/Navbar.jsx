import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
	LayoutDashboard,
	PlusCircle,
	List,
	LogOut,
	LogIn,
	UserPlus,
	Wallet,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
	const { token, setToken } = useAuth();
	const nav = useNavigate();
	const location = useLocation();

	const logout = () => {
		setToken(null);
		nav("/login");
	};

	const navLinks = [
		{ to: "/", label: "Dashboard", icon: LayoutDashboard },
		{ to: "/add", label: "Add Expense", icon: PlusCircle },
		{ to: "/expenses", label: "Manage", icon: List },
	];

	const isActive = (path) => location.pathname === path;

	return (
		<nav className="sticky top-0 z-50 glass border-b border-gray-200/50">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16">
					{/* Logo */}
					<Link to="/" className="flex items-center space-x-2 group">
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

					{/* Navigation Links */}
					{token && (
						<div className="hidden md:flex items-center space-x-2">
							{navLinks.map((link) => {
								const Icon = link.icon;
								return (
									<Link
										key={link.to}
										to={link.to}
										className={`relative flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
											isActive(link.to)
												? "text-primary-600 bg-primary-50"
												: "text-gray-600 hover:bg-gray-100"
										}`}
									>
										<Icon className="w-4 h-4" />
										<span>{link.label}</span>
										{isActive(link.to) && (
											<motion.div
												layoutId="activeTab"
												className="absolute inset-0 rounded-xl bg-primary-100 -z-10"
												transition={{
													type: "spring",
													bounce: 0.2,
													duration: 0.6,
												}}
											/>
										)}
									</Link>
								);
							})}
						</div>
					)}

					{/* Right Side Actions */}
					<div className="flex items-center space-x-3">
						{/* Auth Buttons */}
						{token ? (
							<motion.button
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
								onClick={logout}
								className="flex items-center space-x-2 px-4 py-2.5 rounded-xl font-medium bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40 transition-all"
							>
								<LogOut className="w-4 h-4" />
								<span className="hidden sm:inline">Logout</span>
							</motion.button>
						) : (
							<div className="flex items-center space-x-2">
								<Link
									to="/login"
									className="flex items-center space-x-2 px-4 py-2.5 rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition-colors"
								>
									<LogIn className="w-4 h-4" />
									<span className="hidden sm:inline">
										Login
									</span>
								</Link>
								<Link
									to="/signup"
									className="flex items-center space-x-2 px-4 py-2.5 rounded-xl font-medium btn-primary"
								>
									<UserPlus className="w-4 h-4" />
									<span className="hidden sm:inline">
										Signup
									</span>
								</Link>
							</div>
						)}
					</div>
				</div>
			</div>
		</nav>
	);
}
