import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

// Modern color palette
const colorPalette = [
	"#3b82f6", // blue-500
	"#f97316", // orange-500
	"#ef4444", // red-500
	"#10b981", // green-500
	"#f59e0b", // amber-500
	"#8b5cf6", // violet-500
	"#ec4899", // pink-500
	"#06b6d4", // cyan-500
];

export default function CategoryChart({ data }) {
	const labels = Object.keys(data);
	const values = Object.values(data);
	const colors = colorPalette;

	const chartData = {
		labels,
		datasets: [
			{
				data: values,
				backgroundColor: colors.slice(0, labels.length),
				borderWidth: 0,
				hoverOffset: 8,
			},
		],
	};

	const options = {
		responsive: true,
		maintainAspectRatio: true,
		plugins: {
			legend: {
				position: "bottom",
				labels: {
					padding: 15,
					usePointStyle: true,
					pointStyle: "circle",
					font: {
						size: 12,
						weight: "500",
					},
					color: "#374151",
				},
			},
			tooltip: {
				backgroundColor: "rgba(255, 255, 255, 0.95)",
				titleColor: "#111827",
				bodyColor: "#4b5563",
				borderColor: "rgba(229, 231, 235, 0.3)",
				borderWidth: 1,
				padding: 12,
				displayColors: true,
				callbacks: {
					label: function (context) {
						const label = context.label || "";
						const value = context.parsed || 0;
						const total = context.dataset.data.reduce(
							(a, b) => a + b,
							0
						);
						const percentage = ((value / total) * 100).toFixed(1);
						return `${label}: ₹${value.toFixed(
							2
						)} (${percentage}%)`;
					},
				},
			},
		},
		animation: {
			animateRotate: true,
			animateScale: true,
			duration: 1000,
			easing: "easeOutQuart",
		},
	};

	return (
		<div className="h-[300px] flex items-center justify-center">
			<Pie data={chartData} options={options} />
		</div>
	);
}
