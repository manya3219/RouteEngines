"use client";

import { useState } from "react";

export default function PageTransition({ children }) {
	const [isVisible] = useState(true);

	return (
		<div
			className={`transition-all duration-700 ${
				isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
			}`}
		>
			{children}
		</div>
	);
}
