"use client";
import React from "react";

export default function ValueCard({
	iconSrc,
	altText,
	title,
	description,
	className = "",
}) {
	return (
		<div
			className={`flex items-start space-x-4 bg-white rounded-2xl shadow-md p-5 ${className}`}
		>
			<img src={iconSrc} alt={altText} className="w-10 h-10" />
			<div>
				<h3 className="font-semibold text-lg text-gray-800">{title}</h3>
				<p className="text-gray-600 text-sm">{description}</p>
			</div>
		</div>
	);
}
