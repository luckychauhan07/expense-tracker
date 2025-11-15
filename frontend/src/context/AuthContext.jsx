import React, { createContext, useContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode"; // ✅ FIXED

const AuthContext = createContext();

export function AuthProvider({ children }) {
	const [token, setToken] = useState(() => localStorage.getItem("token"));
	const [user, setUser] = useState(() => {
		try {
			return token ? jwtDecode(token) : null;
		} catch {
			return null;
		}
	});

	useEffect(() => {
		if (token) {
			localStorage.setItem("token", token);
			try {
				setUser(jwtDecode(token));
			} catch {
				setUser(null);
			}
		} else {
			localStorage.removeItem("token");
			setUser(null);
		}
	}, [token]);

	return (
		<AuthContext.Provider value={{ token, setToken, user }}>
			{children}
		</AuthContext.Provider>
	);
}

export function useAuth() {
	return useContext(AuthContext);
}
