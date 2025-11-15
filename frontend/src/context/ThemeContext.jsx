import React, { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
	const [dark, setDark] = useState(() => {
		const v = localStorage.getItem("theme");
		return v
			? v === "dark"
			: window.matchMedia &&
					window.matchMedia("(prefers-color-scheme: dark)").matches;
	});

	useEffect(() => {
		const root = document.documentElement;

		if (dark) root.classList.add("dark");
		else root.classList.remove("dark");

		localStorage.setItem("theme", dark ? "dark" : "light");
	}, [dark]);

	function toggle() {
		setDark((prev) => !prev);
	}

	return (
		<ThemeContext.Provider value={{ dark, toggle }}>
			{children}
		</ThemeContext.Provider>
	);
}
