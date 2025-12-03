"use client";

import { useState } from "react";
import { Phone, X, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function FloatingContactButton() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className="fixed bottom-8 right-8 z-50">
			{/* Action Buttons */}
			<div className={`flex flex-col gap-3 mb-4 transition-all duration-300 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
				<Link href="/contact">
					<button className="bg-white text-gray-800 rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center gap-2 group">
						<Mail className="w-5 h-5 text-blue-600" />
						<span className="text-sm font-medium max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">
							Email Us
						</span>
					</button>
				</Link>
				
				<a href="tel:+1234567890">
					<button className="bg-white text-gray-800 rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center gap-2 group">
						<Phone className="w-5 h-5 text-green-600" />
						<span className="text-sm font-medium max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">
							Call Now
						</span>
					</button>
				</a>
			</div>

			{/* Main Button */}
			<button
				onClick={() => setIsOpen(!isOpen)}
				className={`bg-gradient-to-br from-blue-600 to-green-600 text-white rounded-full p-5 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 ${isOpen ? 'rotate-90' : ''}`}
			>
				{isOpen ? (
					<X className="w-6 h-6" />
				) : (
					<MessageCircle className="w-6 h-6" />
				)}
			</button>
		</div>
	);
}
