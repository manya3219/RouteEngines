"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const toggleVisibility = () => {
			if (window.pageYOffset > 300) {
				setIsVisible(true);
			} else {
				setIsVisible(false);
			}
		};

		window.addEventListener("scroll", toggleVisibility);

		return () => window.removeEventListener("scroll", toggleVisibility);
	}, []);

	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: "smooth",
		});
	};

	return (
		<>
			{isVisible && (
				<button
					onClick={scrollToTop}
					className="fixed bottom-8 left-8 z-50 bg-white text-blue-600 rounded-full p-4 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 border-2 border-blue-600 animate-bounce"
					aria-label="Scroll to top"
				>
					<ArrowUp className="w-5 h-5" />
				</button>
			)}
		</>
	);
}
