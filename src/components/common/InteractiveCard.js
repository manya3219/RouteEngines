"use client";

import { useState } from "react";

export default function InteractiveCard({ 
	title, 
	description, 
	icon, 
	image,
	gradient = "from-blue-500 to-green-500" 
}) {
	const [isHovered, setIsHovered] = useState(false);

	return (
		<div
			className="relative group card-hover bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			<div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
			
			{image && (
				<div className="image-zoom-container h-48">
					<img 
						src={image} 
						alt={title}
						className="image-zoom w-full h-full object-cover"
					/>
				</div>
			)}
			
			<div className="p-6 relative z-10">
				{icon && (
					<div className={`mb-4 transform transition-transform duration-300 ${isHovered ? 'scale-110 rotate-6' : ''}`}>
						{icon}
					</div>
				)}
				
				<h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-blue-600 transition-colors">
					{title}
				</h3>
				
				<p className="text-gray-600 leading-relaxed">
					{description}
				</p>
				
				<div className={`mt-4 flex items-center text-blue-600 font-semibold transform transition-all duration-300 ${isHovered ? 'translate-x-2' : ''}`}>
					<span>Learn more</span>
					<svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
					</svg>
				</div>
			</div>
		</div>
	);
}
