"use client";

import AnimatedCounter from "./AnimatedCounter";
import AnimateViewAppear from "@/components/animation/AnimateViewAppear";

export default function StatsSection() {
	const stats = [
		{ value: 500, suffix: "+", label: "Successful Deliveries", prefix: "" },
		{ value: 48, suffix: "", label: "States Covered", prefix: "" },
		{ value: 99, suffix: "%", label: "On-Time Delivery", prefix: "" },
		{ value: 24, suffix: "/7", label: "Support Available", prefix: "" },
	];

	return (
		<section className="w-full py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-green-600 relative overflow-hidden">
			{/* Animated Background Elements */}
			<div className="absolute inset-0 opacity-10">
				<div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse" />
				<div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
			</div>

			<div className="container mx-auto px-4 relative z-10">
				<AnimateViewAppear delay={100}>
					<h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-16">
						Trusted by Industry Leaders
					</h2>
				</AnimateViewAppear>

				<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
					{stats.map((stat, idx) => (
						<AnimateViewAppear key={idx} delay={200 + idx * 100}>
							<div className="text-center transform hover:scale-110 transition-transform duration-300">
								<AnimatedCounter 
									end={stat.value} 
									suffix={stat.suffix}
									prefix={stat.prefix}
								/>
								<p className="text-white/90 mt-3 text-sm md:text-base font-medium">
									{stat.label}
								</p>
							</div>
						</AnimateViewAppear>
					))}
				</div>
			</div>
		</section>
	);
}
