import React, { useEffect, useState } from "react";
import API from "../api";
import { motion, AnimatePresence } from "framer-motion";
import {
	Search,
	Filter,
	Trash2,
	Edit,
	ChevronLeft,
	ChevronRight,
	Calendar,
	Tag,
	DollarSign,
	FileText,
	X,
} from "lucide-react";

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.05,
		},
	},
};

const rowVariants = {
	hidden: { opacity: 0, x: -20 },
	visible: { opacity: 1, x: 0 },
	exit: { opacity: 0, x: 20 },
};

const categoryColors = {
	Food: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300",
	Travel: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
	Shopping:
		"bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300",
	Bills: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
	Rent: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
	Other: "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300",
};

export default function Expenses() {
	const [items, setItems] = useState([]);
	const [page, setPage] = useState(1);
	const [total, setTotal] = useState(0);
	const [pageSize] = useState(10);
	const [category, setCategory] = useState("");
	const [search, setSearch] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		load();
	}, [page, category]);

	async function load() {
		setIsLoading(true);
		try {
			const q = new URLSearchParams({ page, pageSize, category, search });
			const res = await API.get("/api/expenses?" + q.toString());
			setItems(res.data.items);
			setTotal(res.data.total);
		} catch (err) {
			console.error(err);
		} finally {
			setIsLoading(false);
		}
	}

	async function remove(id) {
		if (!window.confirm("Are you sure you want to delete this expense?"))
			return;
		await API.delete("/api/expenses/" + id);
		load();
	}

	const handleFilter = () => {
		setPage(1);
		load();
	};

	const clearFilters = () => {
		setSearch("");
		setCategory("");
		setPage(1);
		setTimeout(() => load(), 100);
	};

	const totalPages = Math.ceil(total / pageSize);

	return (
		<motion.div
			variants={containerVariants}
			initial="hidden"
			animate="visible"
			className="min-h-screen py-8 px-4 sm:px-6 lg:px-8"
		>
			<div className="max-w-7xl mx-auto space-y-6">
				{/* Header */}
				<motion.div
					variants={containerVariants}
					className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
				>
					<div>
						<h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
							Manage Expenses
						</h1>
						<p className="text-gray-600 dark:text-gray-400 mt-1">
							View, filter, and manage all your expenses
						</p>
					</div>
				</motion.div>

				{/* Filters Card */}
				<motion.div variants={containerVariants} className="card">
					<div className="flex flex-col sm:flex-row gap-4">
						<div className="flex-1 relative">
							<Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
							<input
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								onKeyPress={(e) =>
									e.key === "Enter" && handleFilter()
								}
								placeholder="Search by description..."
								className="input-modern pl-12"
							/>
						</div>
						<div className="relative flex-1">
							<Tag className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
							<select
								value={category}
								onChange={(e) => setCategory(e.target.value)}
								className="input-modern pl-12 appearance-none"
							>
								<option value="">All Categories</option>
								<option>Food</option>
								<option>Travel</option>
								<option>Shopping</option>
								<option>Bills</option>
								<option>Rent</option>
								<option>Other</option>
							</select>
						</div>
						<div className="flex gap-2">
							<motion.button
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
								onClick={handleFilter}
								className="btn-primary flex items-center space-x-2"
							>
								<Filter className="w-4 h-4" />
								<span>Filter</span>
							</motion.button>
							{(search || category) && (
								<motion.button
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
									onClick={clearFilters}
									className="btn-secondary flex items-center space-x-2"
								>
									<X className="w-4 h-4" />
									<span>Clear</span>
								</motion.button>
							)}
						</div>
					</div>
				</motion.div>

				{/* Table Card */}
				<motion.div
					variants={containerVariants}
					className="card overflow-hidden"
				>
					{isLoading ? (
						<div className="flex items-center justify-center py-12">
							<motion.div
								animate={{ rotate: 360 }}
								transition={{
									duration: 1,
									repeat: Infinity,
									ease: "linear",
								}}
								className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full"
							/>
						</div>
					) : items.length === 0 ? (
						<div className="flex flex-col items-center justify-center py-12 text-gray-500 dark:text-gray-400">
							<FileText className="w-16 h-16 mb-4 opacity-50" />
							<p className="text-lg font-medium">
								No expenses found
							</p>
							<p className="text-sm">
								Try adjusting your filters or add a new expense
							</p>
						</div>
					) : (
						<>
							<div className="overflow-x-auto">
								<table className="w-full">
									<thead>
										<tr className="border-b border-gray-200 dark:border-gray-700">
											<th className="text-left py-4 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">
												<div className="flex items-center space-x-2">
													<Calendar className="w-4 h-4" />
													<span>Date</span>
												</div>
											</th>
											<th className="text-left py-4 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">
												<div className="flex items-center space-x-2">
													<Tag className="w-4 h-4" />
													<span>Category</span>
												</div>
											</th>
											<th className="text-left py-4 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">
												<div className="flex items-center space-x-2">
													<FileText className="w-4 h-4" />
													<span>Description</span>
												</div>
											</th>
											<th className="text-left py-4 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">
												<div className="flex items-center space-x-2">
													<DollarSign className="w-4 h-4" />
													<span>Amount</span>
												</div>
											</th>
											<th className="text-right py-4 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">
												Actions
											</th>
										</tr>
									</thead>
									<tbody>
										<AnimatePresence>
											{items.map((it, index) => (
												<motion.tr
													key={it.id}
													variants={rowVariants}
													initial="hidden"
													animate="visible"
													exit="exit"
													transition={{
														delay: index * 0.05,
													}}
													className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
												>
													<td className="py-4 px-4">
														<div className="text-sm font-medium text-gray-900 dark:text-white">
															{new Date(
																it.date
															).toLocaleDateString(
																"en-US",
																{
																	year: "numeric",
																	month: "short",
																	day: "numeric",
																}
															)}
														</div>
													</td>
													<td className="py-4 px-4">
														<span
															className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
																categoryColors[
																	it.category
																] ||
																categoryColors.Other
															}`}
														>
															{it.category}
														</span>
													</td>
													<td className="py-4 px-4">
														<div className="text-sm text-gray-700 dark:text-gray-300 max-w-xs truncate">
															{it.description ||
																"—"}
														</div>
													</td>
													<td className="py-4 px-4">
														<div className="text-sm font-semibold text-gray-900 dark:text-white">
															₹
															{Number(
																it.amount
															).toFixed(2)}
														</div>
													</td>
													<td className="py-4 px-4">
														<div className="flex items-center justify-end space-x-2">
															<motion.button
																whileHover={{
																	scale: 1.1,
																}}
																whileTap={{
																	scale: 0.9,
																}}
																onClick={() =>
																	remove(
																		it.id
																	)
																}
																className="p-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
																title="Delete"
															>
																<Trash2 className="w-4 h-4" />
															</motion.button>
														</div>
													</td>
												</motion.tr>
											))}
										</AnimatePresence>
									</tbody>
								</table>
							</div>

							{/* Pagination */}
							<div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
								<div className="text-sm text-gray-600 dark:text-gray-400">
									Showing{" "}
									<span className="font-semibold">
										{(page - 1) * pageSize + 1}
									</span>{" "}
									to{" "}
									<span className="font-semibold">
										{Math.min(page * pageSize, total)}
									</span>{" "}
									of{" "}
									<span className="font-semibold">
										{total}
									</span>{" "}
									expenses
								</div>
								<div className="flex items-center space-x-2">
									<motion.button
										whileHover={{ scale: 1.05 }}
										whileTap={{ scale: 0.95 }}
										onClick={() =>
											setPage((p) => Math.max(1, p - 1))
										}
										disabled={page === 1}
										className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
									>
										<ChevronLeft className="w-5 h-5" />
									</motion.button>
									<span className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300">
										Page {page} of {totalPages || 1}
									</span>
									<motion.button
										whileHover={{ scale: 1.05 }}
										whileTap={{ scale: 0.95 }}
										onClick={() => setPage((p) => p + 1)}
										disabled={page >= totalPages}
										className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
									>
										<ChevronRight className="w-5 h-5" />
									</motion.button>
								</div>
							</div>
						</>
					)}
				</motion.div>
			</div>
		</motion.div>
	);
}
