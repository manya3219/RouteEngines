"use client";

import React, { Component } from "react";
import Link from "next/link";

export default class Button extends Component {
	constructor(props) {
		super(props);
		this.state = {};
	}

	render() {
		const {
			children,
			variant = "primary",
			className = "",
			size = "md",
			disabled = false,
			loading = false,
			icon,
			href,
			rounded = false,
			...rest
		} = this.props;

		const base =
			"flex items-center justify-center font-medium transition-all duration-300 whitespace-nowrap btn-animated relative overflow-hidden";

		const sizeClasses = {
			xs: "px-2 py-1 text-xs sm:px-3 sm:py-1.5 sm:text-xs",
			sm: "px-3 py-2 text-sm sm:px-4 sm:py-2 sm:text-sm",
			md: "px-4 py-2 text-base sm:px-5 sm:py-3 sm:text-base",
			lg: "px-5 py-3 text-lg sm:px-6 sm:py-4 sm:text-lg",
		};

		const variants = {
			primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-xl",
			secondary:
				"bg-white text-gray-800 border border-gray-300 hover:bg-gray-100 hover:border-gray-400 shadow-sm hover:shadow-md",
			green: "bg-green-500 text-white hover:bg-green-600 shadow-md hover:shadow-xl",
		};

		const variantClass = variants[variant] || variants.primary;

		const roundedClass =
			rounded === true
				? "rounded-full"
				: rounded
				? `rounded-${rounded}`
				: "rounded-md";

		const iconClass = icon ? "flex items-center justify-center" : "";

		const disabledClass = disabled ? "opacity-50 cursor-not-allowed" : "";

		const combinedClasses = `${base} ${sizeClasses[size]} ${variantClass} ${roundedClass} ${iconClass} ${disabledClass} ${className}`;

		const content = (
			<span className="relative z-10 flex items-center">
				{icon && <span className="mr-2">{icon}</span>}
				{children}
				{loading && (
					<span className="ml-2 inline-block">
						<svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
							<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
							<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
						</svg>
					</span>
				)}
			</span>
		);

		if (href) {
			return (
				<Link href={href}>
					<a className={combinedClasses} {...rest}>
						{content}
					</a>
				</Link>
			);
		}

		return (
			<button className={combinedClasses} disabled={disabled} {...rest}>
				{content}
			</button>
		);
	}
}
