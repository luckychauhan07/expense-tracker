import React, { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
	PlusCircle,
	CheckCircle2,
	AlertCircle,
	DollarSign,
	Tag,
	Calendar,
	FileText,
	UtensilsCrossed,
	Plane,
	ShoppingBag,
	Receipt,
	Home,
	MoreHorizontal,
	ArrowLeft,
	Sparkles,
} from "lucide-react";

const categories = [
	{
		name: "Food",
		icon: UtensilsCrossed,
		color: "orange",
		bg: "bg-orange-100 dark:bg-orange-900/30",
		text: "text-orange-700 dark:text-orange-300",
		border: "border-orange-200 dark:border-orange-800",
	},
	{
		name: "Travel",
		icon: Plane,
		color: "blue",
		bg: "bg-blue-100 dark:bg-blue-900/30",
		text: "text-blue-700 dark:text-blue-300",
		border: "border-blue-200 dark:border-blue-800",
	},
	{
		name: "Shopping",
		icon: ShoppingBag,
		color: "pink",
		bg: "bg-pink-100 dark:bg-pink-900/30",
		text: "text-pink-700 dark:text-pink-300",
		border: "border-pink-200 dark:border-pink-800",
	},
	{
		name: "Bills",
		icon: Receipt,
		color: "red",
		bg: "bg-red-100 dark:bg-red-900/30",
		text: "text-red-700 dark:text-red-300",
		border: "border-red-200 dark:border-red-800",
	},
	{
		name: "Rent",
		icon: Home,
		color: "purple",
		bg: "bg-purple-100 dark:bg-purple-900/30",
		text: "text-purple-700 dark:text-purple-300",
		border: "border-purple-200 dark:border-purple-800",
	},
	{
		name: "Other",
		icon: MoreHorizontal,
		color: "gray",
		bg: "bg-gray-100 dark:bg-gray-700",
		text: "text-gray-700 dark:text-gray-300",
		border: "border-gray-200 dark:border-gray-600",
	},
];

const quickAmounts = [100, 500, 1000, 2000, 5000];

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

export default function AddExpense() {
	const [amount, setAmount] = useState("");
	const [category, setCategory] = useState(categories[0].name);
	const [description, setDescription] = useState("");
	const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
	const [msg, setMsg] = useState(null);
	const [msgType, setMsgType] = useState("success");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const nav = useNavigate();

	const selectedCategory = categories.find((c) => c.name === category);
	const totalAmount = amount ? Number(amount) : 0;

	const submit = async (e) => {
		e.preventDefault();
		setIsSubmitting(true);
		setMsg(null);

		try {
			await API.post("/api/expenses", {
				amount: Number(amount),
				category,
				description,
				date,
			});
			setMsg("Expense added successfully!");
			setMsgType("success");
			setTimeout(() => nav("/expenses"), 1500);
		} catch (err) {
			setMsg(err.response?.data?.msg || "Error adding expense");
			setMsgType("error");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<motion.div
			variants={containerVariants}
			initial="hidden"
			animate="visible"
			className="min-h-screen py-8 px-4 sm:px-6 lg:px-8"
		>
			<div className="max-w-5xl mx-auto">
				{/* Header */}
				<motion.div variants={itemVariants} className="mb-8">
					<div className="flex items-center gap-4 mb-4">
						<Link to="/">
							<motion.button
								whileHover={{ scale: 1.05, x: -3 }}
								whileTap={{ scale: 0.95 }}
								className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
							>
								<ArrowLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
							</motion.button>
						</Link>
						<div className="flex-1">
							<div className="flex items-center gap-2 mb-2">
								<motion.div
									animate={{ rotate: [0, 10, -10, 0] }}
									transition={{
										duration: 2,
										repeat: Infinity,
										repeatDelay: 3,
									}}
									className="p-2 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/30"
								>
									<Sparkles className="w-5 h-5 text-white" />
								</motion.div>
								<h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
									Add New Expense
								</h1>
							</div>
							<p className="text-gray-600 dark:text-gray-400 ml-12">
								Record your expense to track your spending
							</p>
						</div>
					</div>
				</motion.div>

				{/* Message Alert */}
				<AnimatePresence>
					{msg && (
						<motion.div
							initial={{ opacity: 0, y: -10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -10 }}
							className={`mb-6 p-4 rounded-xl flex items-center space-x-3 ${
								msgType === "success"
									? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
									: "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
							}`}
						>
							{msgType === "success" ? (
								<CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
							) : (
								<AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
							)}
							<p
								className={`font-medium ${
									msgType === "success"
										? "text-green-800 dark:text-green-300"
										: "text-red-800 dark:text-red-300"
								}`}
							>
								{msg}
							</p>
						</motion.div>
					)}
				</AnimatePresence>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					{/* Main Form */}
					<motion.div
						variants={itemVariants}
						className="lg:col-span-2 space-y-6"
					>
						{/* Form Card */}
						<motion.div variants={itemVariants} className="card">
							<form onSubmit={submit} className="space-y-6">
								{/* Amount Input */}
								<div>
									<label
										htmlFor="amount"
										className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3"
									>
										<div className="flex items-center gap-2">
											<DollarSign className="w-4 h-4 text-primary-600 dark:text-primary-400" />
											<span>Amount</span>
										</div>
									</label>
									<div className="relative">
										<input
											id="amount"
											required
											value={amount}
											onChange={(e) =>
												setAmount(e.target.value)
											}
											type="number"
											step="0.01"
											min="0"
											placeholder="0.00"
											className="input-modern text-2xl font-bold pr-12"
										/>
										<span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 font-medium">
											₹
										</span>
									</div>
									{/* Quick Amount Buttons */}
									<div className="flex flex-wrap gap-2 mt-3">
										{quickAmounts.map((amt) => (
											<motion.button
												key={amt}
												type="button"
												whileHover={{ scale: 1.05 }}
												whileTap={{ scale: 0.95 }}
												onClick={() =>
													setAmount(amt.toString())
												}
												className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
													amount === amt.toString()
														? "bg-primary-600 text-white shadow-lg shadow-primary-500/30"
														: "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
												}`}
											>
												₹{amt.toLocaleString()}
											</motion.button>
										))}
									</div>
								</div>

								{/* Category Selection */}
								<div>
									<label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
										<div className="flex items-center gap-2">
											<Tag className="w-4 h-4 text-primary-600 dark:text-primary-400" />
											<span>Category</span>
										</div>
									</label>
									<div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
										{categories.map((cat) => {
											const Icon = cat.icon;
											const isSelected =
												category === cat.name;
											return (
												<motion.button
													key={cat.name}
													type="button"
													whileHover={{
														scale: 1.05,
														y: -2,
													}}
													whileTap={{ scale: 0.95 }}
													onClick={() =>
														setCategory(cat.name)
													}
													className={`p-4 rounded-xl border-2 transition-all ${
														isSelected
															? `${cat.bg} ${cat.text} ${cat.border} shadow-lg`
															: "bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
													}`}
												>
													<div className="flex flex-col items-center gap-2">
														<Icon
															className={`w-6 h-6 ${
																isSelected
																	? cat.text
																	: "text-gray-500 dark:text-gray-400"
															}`}
														/>
														<span
															className={`text-xs font-medium ${
																isSelected
																	? cat.text
																	: "text-gray-600 dark:text-gray-400"
															}`}
														>
															{cat.name}
														</span>
													</div>
												</motion.button>
											);
										})}
									</div>
								</div>

								{/* Date and Description Grid */}
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									{/* Date Input */}
									<div>
										<label
											htmlFor="date"
											className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3"
										>
											<div className="flex items-center gap-2">
												<Calendar className="w-4 h-4 text-primary-600 dark:text-primary-400" />
												<span>Date</span>
											</div>
										</label>
										<input
											id="date"
											value={date}
											onChange={(e) =>
												setDate(e.target.value)
											}
											type="date"
											className="input-modern"
										/>
									</div>

									{/* Description Input */}
									<div>
										<label
											htmlFor="description"
											className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3"
										>
											<div className="flex items-center gap-2">
												<FileText className="w-4 h-4 text-primary-600 dark:text-primary-400" />
												<span>Description</span>
											</div>
										</label>
										<textarea
											id="description"
											value={description}
											onChange={(e) =>
												setDescription(e.target.value)
											}
											rows="3"
											placeholder="Add a note about this expense..."
											className="input-modern resize-none"
										/>
									</div>
								</div>

								{/* Submit Button */}
								<motion.button
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
									type="submit"
									disabled={isSubmitting || !amount}
									className="w-full btn-primary flex items-center justify-center space-x-2 text-lg py-4"
								>
									{isSubmitting ? (
										<>
											<motion.div
												animate={{ rotate: 360 }}
												transition={{
													duration: 1,
													repeat: Infinity,
													ease: "linear",
												}}
												className="w-6 h-6 border-[3px] border-white border-t-transparent rounded-full"
											/>
											<span>Adding Expense...</span>
										</>
									) : (
										<>
											<PlusCircle className="w-6 h-6" />
											<span>Add Expense</span>
										</>
									)}
								</motion.button>
							</form>
						</motion.div>
					</motion.div>

					{/* Preview Card */}
					<motion.div
						variants={itemVariants}
						className="lg:col-span-1"
					>
						<div className="card sticky top-24">
							<div className="flex items-center gap-2 mb-6">
								<div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
									<FileText className="w-5 h-5 text-primary-600 dark:text-primary-400" />
								</div>
								<h3 className="text-lg font-bold text-gray-900 dark:text-white">
									Expense Preview
								</h3>
							</div>

							<div className="space-y-4">
								{/* Amount Preview */}
								<div className="p-4 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 border border-primary-200 dark:border-primary-800">
									<p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
										Amount
									</p>
									<p className="text-3xl font-bold text-primary-700 dark:text-primary-300">
										₹
										{totalAmount.toLocaleString("en-IN", {
											minimumFractionDigits: 2,
											maximumFractionDigits: 2,
										})}
									</p>
								</div>

								{/* Category Preview */}
								{selectedCategory && (
									<div>
										<p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
											Category
										</p>
										<div
											className={`flex items-center gap-3 p-3 rounded-xl ${selectedCategory.bg} border ${selectedCategory.border}`}
										>
											<selectedCategory.icon
												className={`w-5 h-5 ${selectedCategory.text}`}
											/>
											<span
												className={`font-semibold ${selectedCategory.text}`}
											>
												{selectedCategory.name}
											</span>
										</div>
									</div>
								)}

								{/* Date Preview */}
								<div>
									<p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
										Date
									</p>
									<div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
										<p className="font-medium text-gray-900 dark:text-white">
											{new Date(date).toLocaleDateString(
												"en-US",
												{
													weekday: "long",
													year: "numeric",
													month: "long",
													day: "numeric",
												}
											)}
										</p>
									</div>
								</div>

								{/* Description Preview */}
								{description && (
									<div>
										<p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
											Description
										</p>
										<div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
											<p className="text-sm text-gray-700 dark:text-gray-300">
												{description}
											</p>
										</div>
									</div>
								)}

								{/* Empty State */}
								{!amount && !description && (
									<div className="flex flex-col items-center justify-center py-8 text-gray-400 dark:text-gray-500">
										<Sparkles className="w-12 h-12 mb-2 opacity-50" />
										<p className="text-sm text-center">
											Fill in the form to see preview
										</p>
									</div>
								)}
							</div>
						</div>
					</motion.div>
				</div>
			</div>
		</motion.div>
	);
}
