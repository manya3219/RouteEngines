"use client";

import Button from "@/components/common/Button";
import { Check } from "lucide-react";
import SolutionFeature from "@/components/common/SolutionFeature";
import TestimonialCard from "@/components/common/TestimonialCard";
import VideoHeroSection from "@/components/common/Front";
import ContentBlock from "@/components/common/ContentBlock";
import StatsSection from "@/components/common/StatsSection";
import dynamic from "next/dynamic";

const AnimateViewAppear = dynamic(
	() => import("@/components/animation/AnimateViewAppear"),
	{ ssr: false }
);

export default function HomePage() {
	const solutionsList = [
		{
			number: 1,
			title: "Heavy Haul & Oversize Load Transport",
			imageSrc: "/images/construction-haul.webp",
		},
		{
			number: 2,
			title: "Flatbed & Step Deck Trucking",
			imageSrc: "/images/truck.webp",
		},
		{
			number: 3,
			title: "Power Only & Equipment Hauling",
			imageSrc: "/images/trucks.webp",
		},
		{
			number: 4,
			title: "Permit & Escort Coordination",
			imageSrc: "/images/about-hero.webp",
		},
		{
			number: 5,
			title: "Route Planning & Load Consulting",
			imageSrc: "/images/dispatcher-tablet.webp",
		},
	];

	const testimonials = [
		{
			text: "RouteEngine Dynamics moved our 80,000-lb machine from Texas to Illinois flawlessly — on time and without a scratch.",
			author: "Project Manager, Industrial Engineering Firm",
		},
		{
			text: "Excellent service and strong communication throughout. Highly recommended for any oversize project.",
			author: "Logistics Coordinator, Construction Company",
		},
	];

	return (
		<>
			<section className="w-full">
				
				<AnimateViewAppear effect="fade-up" translate={20}>
					<VideoHeroSection
						className="hero-banner"
						variant="default"
						imageSrc="/images/banners/home-banner.webp"
						showHeaderLine={false}
						titleLines={[
							"Heavy Haul RouteEngine",
							"Brokerage You Can Count On",
						]}
						subtitle={`Built to Move the Unmovable — RouteEngine Dynamics Inc delivers safe, reliable, and efficient heavy haul logistics across the India.`}
						/*buttons={[
							{
								label: "Request a Quote",
								variant: "primary",
								onClick: () => {},
							},
							{
								label: "Call Now",
								variant: "secondary",
								onClick: () => {},
							},
						]}*/
						showCompanySection={false}
					/>
				</AnimateViewAppear>
			</section>

			<hr className="border-gray-300" />

			<StatsSection />

			<section className="w-full bg-white py-8 sm:py-12 md:py-14 px-4 sm:px-6 lg:px-8">
				<AnimateViewAppear delay={100} translate={20}>
					<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-10 md:gap-12">
						<div className="flex-1 order-2 md:order-1">
							<AnimateViewAppear delay={150}>
								<div className="image-zoom-container shadow-2xl">
									<img
										src="/images/truck3.jpg"
										alt="RGN trailer loading heavy equipment for transport"
										className="image-zoom w-full h-[300px] sm:h-[400px] md:h-[450px] object-cover object-center"
									/>
								</div>
							</AnimateViewAppear>
						</div>

						<div className="flex-1 flex flex-col justify-center order-1 md:order-2">
							<AnimateViewAppear delay={250}>
								<ContentBlock
									listItems={["About RouteEngine Dynamics"]}
									headingLines={[
										"Precision. Power. Performance.",
									]}
									description={[
										"At RouteEngine Dynamics Inc, we specialize in connecting shippers with trusted carriers nationwide for heavy haul and oversize RouteEngine. From construction machinery to industrial superloads, our logistics experts ensure every shipment is handled with precision — safely, legally, and on time.",
										"Based in Naperville, Illinois, our experienced brokerage team manages end-to-end transport coordination, providing real-time support and permit management for even the toughest routes.",
									]}
									buttons={[
										{
											label: "Learn More About Us",
											variant: "green",
											onClick: () =>
												alert("Learn More clicked"),
										},
									]}
									align="left"
									spacingTop="mt-0"
									spacingBottom="mb-6"
								/>
							</AnimateViewAppear>
						</div>
					</div>
				</AnimateViewAppear>
			</section>

			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<AnimateViewAppear delay={150}>
					<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-10 md:gap-30">
						<div className="flex-1 md:sticky md:top-28 self-start">
							<ContentBlock
								listItems={["Our Core Services"]}
								headingLines={[
									"Nationwide Heavy Haul & Specialized RouteEngine Services",
								]}
								description="We manage a complete range of specialized transport services designed for oversized, overweight, and high-value RouteEngine. Through a nationwide carrier network, we secure the right equipment, permits, and escorts to deliver your load safely across any state line."
								buttons={[
									{
										label: "Explore Our Services",
										variant: "green",
									},
								]}
								align="left"
								spacingTop="mt-2"
								spacingBottom="mb-10"
							/>
						</div>

						{/* Features List */}
						<div className="flex-1 flex flex-col">
							{solutionsList.map((service, i) => (
								<AnimateViewAppear
									key={service.title}
									delay={200 + i * 100}
									translate={12}
								>
									<SolutionFeature
										number={service.number}
										title={service.title}
										imageSrc={service.imageSrc}
									/>
								</AnimateViewAppear>
							))}
						</div>
					</div>
				</AnimateViewAppear>
			</section>

			<hr className="border-gray-300" />

			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<AnimateViewAppear delay={150}>
					<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-10 md:gap-12">
						<div className="flex-1 order-2 md:order-1">
							<AnimateViewAppear delay={250}>
								<div className="image-zoom-container shadow-2xl">
									<img
										src="/images/industry-lowboy.jpeg"
										alt="heavy construction equipment on flatbed for delivery"
										className="image-zoom w-full h-[300px] sm:h-[400px] md:h-[450px] object-cover object-center"
									/>
								</div>
							</AnimateViewAppear>
						</div>

						<div className="flex-1 flex flex-col justify-center order-1 md:order-2">
							<AnimateViewAppear delay={200}>
								<ContentBlock
									listItems={["Industries We Serve"]}
									headingLines={[
										"Trusted by America’s Leading Industries",
									]}
									description="From infrastructure projects to renewable energy developments, RouteEngine Dynamics Inc supports industries that keep Delhi running. Our team understands the unique handling requirements of each project type and coordinates tailored logistics every time."
									align="left"
									spacingTop="mt-0"
									spacingBottom="mb-6"
								/>
							</AnimateViewAppear>

							<AnimateViewAppear delay={500}>
								<ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm sm:text-base">
									<li>Construction & Infrastructure</li>
									<li>Oil, Gas & Energy</li>
									<li>Mining & Industrial Equipment</li>
									<li>Wind & Renewable Energy Projects</li>
									<li>Agriculture & Heavy Machinery</li>
								</ul>
							</AnimateViewAppear>
						</div>
					</div>
				</AnimateViewAppear>
			</section>

			<hr className="border-gray-300" />

			<section className="w-full bg-gray-50 py-14 px-4 sm:px-6 lg:px-8">
				<AnimateViewAppear delay={150}>
					<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row-reverse gap-10 md:gap-12">
						<div className="flex-1">
							<AnimateViewAppear delay={250}>
								<div className="image-zoom-container shadow-2xl">
									<img
										src="/images/dispatch-team.png"
										alt="logistics team planning oversize shipment route"
										className="image-zoom w-full h-[300px] sm:h-[400px] md:h-[450px] object-cover object-center"
									/>
								</div>
							</AnimateViewAppear>
						</div>

						<div className="flex-1 flex flex-col justify-center">
							<AnimateViewAppear delay={200}>
								<ContentBlock
									listItems={["Why Choose RouteEngine Dynamics"]}
									headingLines={[
										"Why America’s Shippers Trust RouteEngine Dynamics",
									]}
									description="When the load is heavy and the timeline is tight, you need a partner that delivers more than promises. RouteEngine Dynamics Inc brings strength, coordination, and experience to every haul — ensuring your cargo reaches its destination safely and efficiently."
									buttons={[
										{
											label: "Get a Heavy Haul Quote",
											variant: "green",
										},
									]}
									align="left"
									spacingTop="mt-0"
									spacingBottom="mb-8"
								/>
							</AnimateViewAppear>

							<AnimateViewAppear delay={700}>
								<ul className="space-y-3 text-gray-700 text-sm sm:text-base">
									{[
										"Licensed, bonded, and insured RouteEngine brokerage",
										"Nationwide carrier network for all trailer types",
										"Permit and pilot car coordination expertise",
										"24/7 dispatch support and real-time tracking",
										"Proven safety and compliance record",
									].map((point, i) => (
										<li
											key={i}
											className="flex items-start gap-2"
										>
											<Check className="text-green-600 w-5 h-5 mt-1 shrink-0" />
											<span>{point}</span>
										</li>
									))}
								</ul>
							</AnimateViewAppear>
						</div>
					</div>
				</AnimateViewAppear>
			</section>

			<section className="w-full mb-3">
				<AnimateViewAppear delay={200} effect="fade">
					<VideoHeroSection
						variant="banner"
						imageSrc="/images/truck-sunrise-map.webp"
						useVideo={false}
						titleLines={[
							"Let’s Build Your Next Move",
							"Partner with a team that’s Built to Move the Unmovable.",
						]}
						subtitle="Our heavy haul specialists are ready to assist with your next project."
						buttons={[
							{
								label: "Contact Our Team",
								variant: "green",
								className:
									"bg-green-600 hover:bg-green-700 text-white",
							},
						]}
						showCompanySection={false}
					/>
				</AnimateViewAppear>
			</section>

			<hr className="border-gray-300" />

			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<AnimateViewAppear delay={150}>
					<div className="w-full max-w-[1160px] mx-auto">
						<ContentBlock
							listItems={["Testimonials"]}
							headingLines={["What Our Clients Say"]}
							align="left"
							spacingTop="mt-4"
							spacingBottom="mb-4"
						/>

						<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
							<div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
								{testimonials.map((t, idx) => (
									<AnimateViewAppear
										key={idx}
										delay={200 + idx * 100}
										translate={12}
									>
										<TestimonialCard {...t} />
									</AnimateViewAppear>
								))}
							</div>

							<AnimateViewAppear delay={400}>
								<div className="image-zoom-container flex items-center h-full min-h-[260px] shadow-xl">
									<img
										src="/images/client-handshake.webp"
										alt="client shaking hands with RouteEngine manager after successful heavy haul delivery"
										className="image-zoom w-full h-full object-cover object-center"
									/>
								</div>
							</AnimateViewAppear>
						</div>
					</div>
				</AnimateViewAppear>
			</section>
		</>
	);
}
