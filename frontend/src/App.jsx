import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import Expenses from "./pages/Expenses";
import { AuthProvider, useAuth } from "./context/AuthContext";

function Protected({ children }) {
	const { token } = useAuth();
	if (!token) return <Navigate to="/login" replace />;
	return children;
}

export default function App() {
	return (
		<AuthProvider>
			<div className="min-h-screen flex flex-col text-gray-900">
				<Navbar />
				<main className="flex-1">
					<Routes>
						<Route
							path="/"
							element={
								<Protected>
									<Dashboard />
								</Protected>
							}
						/>
						<Route
							path="/add"
							element={
								<Protected>
									<AddExpense />
								</Protected>
							}
						/>
						<Route
							path="/expenses"
							element={
								<Protected>
									<Expenses />
								</Protected>
							}
						/>
						<Route path="/login" element={<Login />} />
						<Route path="/signup" element={<Signup />} />
					</Routes>
				</main>
				<Footer />
			</div>
		</AuthProvider>
	);
}
