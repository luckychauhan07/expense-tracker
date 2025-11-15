import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";
import CategoryChart from "../components/CategoryChart";
import { motion } from "framer-motion";
import {
	TrendingUp,
	Layers,
	PlusCircle,
	ArrowRight,
	PieChart,
	Activity,
} from "lucide-react";

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.1,
		},
	},
};

const itemVariants = {
	hidden: { y: 20, opacity: 0 },
	visible: {
		y: 0,
		opacity: 1,
		transition: {
			duration: 0.5,
		},
	},
};

export default function Dashboard() {
	const [summary, setSummary] = useState({});
	const [stats, setStats] = useState({ total: 0, count: 0 });

	useEffect(() => {
		load();
	}, []);

	async function load() {
		try {
			const res = await API.get("/api/expenses/summary/categories");
			setSummary(res.data);
			const list = await API.get("/api/expenses?page=1&pageSize=1");
			setStats({ total: list.data.total, count: list.data.items.length });
		} catch (err) {
			console.error(err);
		}
	}

	const totalAmount = Object.values(summary).reduce((s, v) => s + v, 0);
	const categoryCount = Object.keys(summary).length;

	return (
		<motion.div
			variants={containerVariants}
			initial="hidden"
			animate="visible"
			className="py-8 px-4 sm:px-6 lg:px-8"
		>
			<div className="max-w-7xl mx-auto space-y-8">
				{/* Header */}
				<motion.div
					variants={itemVariants}
					className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
				>
					<div>
						<h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
							Dashboard
						</h1>
						<p className="text-gray-600 dark:text-gray-400 mt-1">
							Track and manage your expenses efficiently
						</p>
					</div>
					<Link to="/add">
						<motion.button
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							className="flex items-center space-x-2 btn-primary"
						>
							<PlusCircle className="w-5 h-5" />
							<span>Add Expense</span>
						</motion.button>
					</Link>
				</motion.div>

				{/* Stats Cards */}
				<motion.div
					variants={itemVariants}
					className="grid grid-cols-1 md:grid-cols-3 gap-6"
				>
					{/* Total Amount Card */}
					<motion.div
						whileHover={{ y: -5 }}
						className="card relative overflow-hidden group"
					>
						<div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
						<div className="relative">
							<div className="flex items-center justify-between mb-4">
								<div className="p-3 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/30">
									<TrendingUp className="w-6 h-6 text-white" />
								</div>
								<span className="text-sm font-medium text-gray-500 dark:text-gray-400">
									Total Spent
								</span>
							</div>
							<h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
								₹{totalAmount.toFixed(2)}
							</h3>
							<p className="text-sm text-gray-500 dark:text-gray-400">
								Across {categoryCount} categories
							</p>
						</div>
					</motion.div>

					{/* Category Count Card */}
					<motion.div
						whileHover={{ y: -5 }}
						className="card relative overflow-hidden group"
					>
						<div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
						<div className="relative">
							<div className="flex items-center justify-between mb-4">
								<div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg shadow-purple-500/30">
									<Layers className="w-6 h-6 text-white" />
								</div>
								<span className="text-sm font-medium text-gray-500 dark:text-gray-400">
									Categories
								</span>
							</div>
							<h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
								{categoryCount}
							</h3>
							<p className="text-sm text-gray-500 dark:text-gray-400">
								Active categories
							</p>
						</div>
					</motion.div>

					{/* Total Expenses Card */}
					<motion.div
						whileHover={{ y: -5 }}
						className="card relative overflow-hidden group"
					>
						<div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
						<div className="relative">
							<div className="flex items-center justify-between mb-4">
								<div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-lg shadow-green-500/30">
									<Activity className="w-6 h-6 text-white" />
								</div>
								<span className="text-sm font-medium text-gray-500 dark:text-gray-400">
									Total Expenses
								</span>
							</div>
							<h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
								{stats.total}
							</h3>
							<p className="text-sm text-gray-500 dark:text-gray-400">
								All time expenses
							</p>
						</div>
					</motion.div>
				</motion.div>

				{/* Charts Section */}
				<motion.div
					variants={itemVariants}
					className="grid grid-cols-1 lg:grid-cols-2 gap-6"
				>
					{/* Category Chart */}
					<motion.div whileHover={{ y: -5 }} className="card">
						<div className="flex items-center space-x-2 mb-6">
							<div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
								<PieChart className="w-5 h-5 text-primary-600 dark:text-primary-400" />
							</div>
							<h3 className="text-xl font-bold text-gray-900 dark:text-white">
								Category Breakdown
							</h3>
						</div>
						{categoryCount > 0 ? (
							<CategoryChart data={summary} />
						) : (
							<div className="flex flex-col items-center justify-center py-12 text-gray-500 dark:text-gray-400">
								<PieChart className="w-16 h-16 mb-4 opacity-50" />
								<p>
									No expenses yet. Add your first expense to
									see the chart!
								</p>
							</div>
						)}
					</motion.div>

					{/* Quick Actions */}
					<motion.div whileHover={{ y: -5 }} className="card">
						<div className="flex items-center space-x-2 mb-6">
							<div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
								<Activity className="w-5 h-5 text-green-600 dark:text-green-400" />
							</div>
							<h3 className="text-xl font-bold text-gray-900 dark:text-white">
								Quick Actions
							</h3>
						</div>
						<div className="space-y-4">
							<Link to="/expenses">
								<motion.div
									whileHover={{ x: 5 }}
									className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer group"
								>
									<div className="flex items-center space-x-3">
										<div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
											<Layers className="w-5 h-5 text-primary-600 dark:text-primary-400" />
										</div>
										<div>
											<h4 className="font-semibold text-gray-900 dark:text-white">
												Manage Expenses
											</h4>
											<p className="text-sm text-gray-500 dark:text-gray-400">
												View and edit all your expenses
											</p>
										</div>
									</div>
									<ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" />
								</motion.div>
							</Link>
							<Link to="/add">
								<motion.div
									whileHover={{ x: 5 }}
									className="flex items-center mt-6 justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer group"
								>
									<div className="flex items-center space-x-3">
										<div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
											<PlusCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
										</div>
										<div>
											<h4 className="font-semibold text-gray-900 dark:text-white">
												Add New Expense
											</h4>
											<p className="text-sm text-gray-500 dark:text-gray-400">
												Record a new expense quickly
											</p>
										</div>
									</div>
									<ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" />
								</motion.div>
							</Link>
						</div>
					</motion.div>
				</motion.div>
			</div>
		</motion.div>
	);
}
