import React, { useState } from "react";
import API from "../api";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { UserPlus, Mail, Lock, User, AlertCircle, Wallet } from "lucide-react";

const containerVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			duration: 0.5,
			staggerChildren: 0.1,
		},
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 10 },
	visible: { opacity: 1, y: 0 },
};

export default function Signup() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [err, setErr] = useState(null);
	const [isLoading, setIsLoading] = useState(false);
	const { setToken } = useAuth();
	const nav = useNavigate();

	const submit = async (e) => {
		e.preventDefault();
		setIsLoading(true);
		setErr(null);

		try {
			const res = await API.post("/api/auth/signup", {
				name,
				email,
				password,
			});
			setToken(res.data.token);
			nav("/");
		} catch (err) {
			setErr(
				err.response?.data?.msg || "Signup failed. Please try again."
			);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<motion.div
			variants={containerVariants}
			initial="hidden"
			animate="visible"
			className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
		>
			<div className="max-w-md w-full space-y-8">
				{/* Header */}
				<motion.div variants={itemVariants} className="text-center">
					<motion.div
						whileHover={{ rotate: 360 }}
						transition={{ duration: 0.5 }}
						className="mx-auto w-16 h-16 p-3 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/30 mb-4"
					>
						<Wallet className="w-full h-full text-white" />
					</motion.div>
					<h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
						Create Account
					</h2>
					<p className="mt-2 text-gray-600 dark:text-gray-400">
						Start tracking your expenses today
					</p>
				</motion.div>

				{/* Form Card */}
				<motion.div variants={itemVariants} className="card">
					{/* Error Message */}
					<AnimatePresence>
						{err && (
							<motion.div
								initial={{ opacity: 0, y: -10 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -10 }}
								className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-center space-x-3"
							>
								<AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
								<p className="text-sm font-medium text-red-800 dark:text-red-300">
									{err}
								</p>
							</motion.div>
						)}
					</AnimatePresence>

					<form onSubmit={submit} className="space-y-6">
						{/* Name Input */}
						<div className="input-group">
							<label htmlFor="name" className="label-floating">
								<User className="w-4 h-4 inline mr-1" />
								Full Name
							</label>
							<input
								id="name"
								required
								value={name}
								onChange={(e) => setName(e.target.value)}
								placeholder=" "
								className="input-floating pt-6"
							/>
						</div>

						{/* Email Input */}
						<div className="input-group">
							<label htmlFor="email" className="label-floating">
								<Mail className="w-4 h-4 inline mr-1" />
								Email
							</label>
							<input
								id="email"
								required
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder=" "
								className="input-floating pt-6"
							/>
						</div>

						{/* Password Input */}
						<div className="input-group">
							<label
								htmlFor="password"
								className="label-floating"
							>
								<Lock className="w-4 h-4 inline mr-1" />
								Password
							</label>
							<input
								id="password"
								required
								type="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								placeholder=" "
								className="input-floating pt-6"
							/>
						</div>

						{/* Submit Button */}
						<motion.button
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							type="submit"
							disabled={isLoading}
							className="w-full btn-primary flex items-center justify-center space-x-2"
						>
							{isLoading ? (
								<>
									<motion.div
										animate={{ rotate: 360 }}
										transition={{
											duration: 1,
											repeat: Infinity,
											ease: "linear",
										}}
										className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
									/>
									<span>Creating account...</span>
								</>
							) : (
								<>
									<UserPlus className="w-5 h-5" />
									<span>Sign Up</span>
								</>
							)}
						</motion.button>
					</form>

					{/* Login Link */}
					<div className="mt-6 text-center">
						<p className="text-sm text-gray-600 dark:text-gray-400">
							Already have an account?{" "}
							<Link
								to="/login"
								className="font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
							>
								Sign in
							</Link>
						</p>
					</div>
				</motion.div>
			</div>
		</motion.div>
	);
}
