"use client";

import { useState } from "react";
import AnimateViewAppear from "@/components/animation/AnimateViewAppear";

export default function FeatureShowcase({ features }) {
	const [activeIndex, setActiveIndex] = useState(0);

	return (
		<section className="w-full py-20 bg-gradient-to-br from-gray-50 to-white">
			<div className="container mx-auto px-4">
				<AnimateViewAppear delay={100}>
					<h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
						<span className="gradient-text">Why Choose Us</span>
					</h2>
				</AnimateViewAppear>

				<div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
					{/* Feature List */}
					<div className="space-y-4">
						{features.map((feature, idx) => (
							<AnimateViewAppear key={idx} delay={200 + idx * 100}>
								<div
									className={`p-6 rounded-xl cursor-pointer transition-all duration-300 ${
										activeIndex === idx
											? "bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-2xl scale-105"
											: "bg-white hover:bg-gray-50 shadow-md hover:shadow-lg"
									}`}
									onClick={() => setActiveIndex(idx)}
								>
									<div className="flex items-start gap-4">
										<div className={`p-3 rounded-lg ${activeIndex === idx ? 'bg-white/20' : 'bg-blue-100'}`}>
											{feature.icon}
										</div>
										<div>
											<h3 className={`text-xl font-bold mb-2 ${activeIndex === idx ? 'text-white' : 'text-gray-800'}`}>
												{feature.title}
											</h3>
											<p className={`text-sm ${activeIndex === idx ? 'text-white/90' : 'text-gray-600'}`}>
												{feature.description}
											</p>
										</div>
									</div>
								</div>
							</AnimateViewAppear>
						))}
					</div>

					{/* Feature Image */}
					<AnimateViewAppear delay={400}>
						<div className="relative">
							<div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-green-600 rounded-2xl blur-2xl opacity-20" />
							<div className="relative image-zoom-container shadow-2xl">
								<img
									src={features[activeIndex].image}
									alt={features[activeIndex].title}
									className="image-zoom w-full h-[400px] md:h-[500px] object-cover rounded-2xl"
								/>
							</div>
						</div>
					</AnimateViewAppear>
				</div>
			</div>
		</section>
	);
}
