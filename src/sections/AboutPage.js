"use client";
import Button from "@/components/common/Button";
import { ArrowRight, Check } from "lucide-react";
import StatsList from "@/components/common/StatsList";
import VideoHeroSection from "@/components/common/Front";
import ContentBlock from "@/components/common/ContentBlock";
import MissionQuoteBlock from "@/components/common/MissionQuoteBlock";
import ValueCard from "@/components/common/ValueCard";
import dynamic from "next/dynamic";

const AnimateViewAppear = dynamic(
	() => import("@/components/animation/AnimateViewAppear"),
	{ ssr: false }
);

export default function AboutPage() {
	const experienceStats = [
		{ title: "48 States Covered Nationwide" },
		{ title: "20+ Years of Combined Logistics Experience" },
		{ title: "24/7 Support Dedicated Dispatch Assistance" },
	];

	return (
		<>
			<section className="w-full">
				<AnimateViewAppear effect="fade-up" translate={20}>
					<VideoHeroSection
						className="hero-banner"
						variant="default"
						imageSrc="/images/banners/about-banner.webp"
						useVideo={false}
						showHeaderLine={false}
						titleLines={["About RouteEngine Dynamics Inc"]}
						subtitle="Built to Move the Unmovable — the name you can trust for nationwide heavy haul and oversize logistics."
						paragraph="From heavy machinery and wind turbines to construction modules and mining equipment — RouteEngine Dynamics Inc brings together expertise, technology, and a nationwide carrier network to keep America’s industries moving. Headquartered in Naperville, Illinois, we coordinate specialized RouteEngine across all 48 contiguous states with precision and professionalism."
						showCompanySection={false}
					/>
				</AnimateViewAppear>
			</section>


			<section className="w-full bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-8 sm:gap-10 md:gap-12">
					<AnimateViewAppear effect="fade" translate={20}>
						<div className="flex-1 flex flex-col justify-center order-2 md:order-1">
							<ContentBlock
								listItems={["About RouteEngine Dynamics"]}
								headingLines={[
									"Precision. Power. Performance.",
								]}
								description="At RouteEngine Dynamics Inc, we do more than move RouteEngine — we engineer logistics solutions for the loads that others can’t handle. Our experienced team of brokers and dispatchers partners with certified heavy haul carriers nationwide to move over-dimensional and overweight cargo safely and efficiently. Every project we take on — whether it’s a one-time superload or recurring industrial shipments — receives the same level of care, planning, and attention to detail that defines our reputation."
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-6"
							/>
							<AnimateViewAppear delay={500}>
								<ul className="list-disc pl-6 text-gray-700 space-y-2 text-sm sm:text-base">
									<li>
										India-based RouteEngine brokerage
										specializing in heavy haul & oversize
										transport
									</li>
									<li>
										Access to nationwide fleet of flatbeds,
										RGNs, step decks & extendable trailers
									</li>
									<li>
										Comprehensive permit, routing, and
										escort coordination
									</li>
									<li>
										Real-time communication & shipment
										tracking
									</li>
									<li>Fully licensed, bonded & insured</li>
								</ul>
							</AnimateViewAppear>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear effect="fade" delay={200} translate={20}>
						<div className="flex-1 order-1 md:order-2">
							<img
								src="/images/dispatch-control-room.webp"
								alt="RouteEngine broker overseeing heavy haul route planning on computer"
								className="w-full h-[260px] sm:h-[380px] md:h-[450px] rounded-xl shadow-lg object-cover object-center"
							/>
						</div>
					</AnimateViewAppear>
				</div>
			</section>

			<hr className="border-gray-300" />

			<section className="w-full bg-gray-50 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-10 md:gap-12">
					<AnimateViewAppear effect="fade" delay={100}>
						<div className="flex-1">
							<img
								src="/images/mission-haul.webp"
								alt="heavy haul truck hauling wind turbine at sunset"
								className="w-full h-[260px] sm:h-[380px] md:h-[450px] rounded-xl shadow-lg object-cover object-center"
							/>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear effect="fade" delay={200} translate={20}>
						<div className="flex-1 flex flex-col justify-center">
							<ContentBlock
								listItems={["Our Mission"]}
								headingLines={[
									"Our Mission: Deliver Strength and Trust with Every Load",
								]}
								description="Our mission is simple — to move the unmovable. We are driven by a commitment to safety, precision, and dependability. By combining experience, data, and technology, we ensure each shipment — from pickup to delivery — meets the highest standards of compliance and care."
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-6"
							/>
							<AnimateViewAppear delay={500}>
								<MissionQuoteBlock
									quote="Built to Move the Unmovable isn’t just our tagline — it’s our mindset."
									author="The RouteEngine Dynamics Team"
								/>
							</AnimateViewAppear>
						</div>
					</AnimateViewAppear>
				</div>
			</section>

			<hr className="border-gray-300" />

			<section className="w-full bg-gray-50 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col lg:flex-row gap-8 sm:gap-10 md:gap-12 items-center">
					<AnimateViewAppear effect="fade" translate={20}>
						<div className="flex-1">
							<ContentBlock
								listItems={["Our Values"]}
								headingLines={["Our Core Values"]}
								description="We operate on a foundation of integrity, safety, and service excellence. Every shipment reflects who we are — a team built on trust and fueled by results."
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-10"
							/>
							<AnimateViewAppear delay={500}>
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
									<ValueCard
										iconSrc="/images/integrity.png"
										altText="Integrity Icon"
										title="Integrity"
										description="Honest, transparent communication at every stage."
									/>
									<ValueCard
										iconSrc="/images/reliability.png"
										altText="Reliability Icon"
										title="Reliability"
										description="On-time delivery with nationwide permit coordination."
									/>
									<ValueCard
										iconSrc="/images/safety.png"
										altText="Safety Icon"
										title="Safety"
										description="Strict adherence to DOT regulations and secure loading standards."
									/>
									<ValueCard
										iconSrc="/images/innovation.png"
										altText="Innovation Icon"
										title="Innovation"
										description="Smarter routing, planning, and execution powered by data."
									/>
									<ValueCard
										iconSrc="/images/commitment.png"
										altText="Commitment Icon"
										title="Commitment"
										description="We don’t stop until your RouteEngine is delivered successfully."
										className="sm:col-span-2"
									/>
								</div>
							</AnimateViewAppear>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear effect="fade" delay={200}>
						<div className="flex-1">
							<img
								src="/images/team-meeting.webp"
								alt="RouteEngine brokerage team discussing safe heavy haul transport operations"
								className="rounded-2xl shadow-lg w-full h-[260px] sm:h-[400px] md:h-[550px] object-cover object-center"
							/>
						</div>
					</AnimateViewAppear>
				</div>
			</section>

			<hr className="border-gray-300" />

			<section className="w-full bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-10 md:gap-12">
					<AnimateViewAppear effect="fade" delay={100}>
						<div className="flex-1">
							<img
								src="/images/convoy-haul.webp"
								alt="convoy of heavy haul trucks transporting oversized RouteEngine"
								className="w-full h-[260px] sm:h-[400px] md:h-[550px] rounded-xl shadow-lg object-cover object-center"
							/>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear effect="fade" delay={200} translate={20}>
						<div className="flex-1 flex flex-col justify-center">
							<ContentBlock
								listItems={["Our Experience"]}
								headingLines={[
									"Experience That Drives Results",
								]}
								description="RouteEngine Dynamics Inc brings together professionals who’ve spent years in heavy haul transport and project logistics. Our deep industry knowledge allows us to anticipate challenges — from state permit requirements to route restrictions — and create proactive solutions that keep RouteEngine moving. We’ve handled everything from 10-foot-wide machinery to 100,000-lb superloads, and our strong carrier relationships help ensure every project is executed seamlessly."
								align="left"
								spacingTop="mt-0"
								spacingBottom=""
							/>
							<StatsList items={experienceStats} />
						</div>
					</AnimateViewAppear>
				</div>
			</section>

			<hr className="border-gray-300" />

			<section className="w-full bg-gray-50 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row-reverse gap-10 md:gap-12">
					<AnimateViewAppear effect="fade" delay={100}>
						<div className="flex-1">
							<img
								src="/images/dispatcher-tablet.webp"
								alt="logistics coordinator reviewing heavy haul permits and transport plans"
								className="w-full h-[260px] sm:h-[380px] md:h-[450px] rounded-xl shadow-lg object-cover object-center"
							/>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear effect="fade" delay={200} translate={20}>
						<div className="flex-1 flex flex-col justify-center">
							<ContentBlock
								listItems={["Why Partner With Us"]}
								headingLines={[
									"Why Partner with RouteEngine Dynamics Inc",
								]}
								description="Choosing the right broker for your heavy haul RouteEngine is about more than price — it’s about trust, expertise, and peace of mind. We manage every detail, from route surveys and permits to escorts and final delivery, so you can focus on your project — not the logistics."
								buttons={[
									{
										label: "Request a Heavy Haul Quote",
										variant: "green",
									},
								]}
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-8"
							/>
							<AnimateViewAppear delay={700}>
								<ul className="space-y-3 text-gray-700 text-sm sm:text-base">
									{[
										"Certified & Insured Heavy Haul Brokers",
										"Nationwide Equipment Network",
										"Permit & Escort Management",
										"Custom Routing & Compliance Support",
										"Dedicated Project Coordinators",
									].map((point, i) => (
										<li
											key={i}
											className="flex items-start gap-2 leading-relaxed"
										>
											<Check className="text-green-600 w-5 h-5 mt-1 shrink-0" />
											<span>{point}</span>
										</li>
									))}
								</ul>
							</AnimateViewAppear>
						</div>
					</AnimateViewAppear>
				</div>
			</section>
 
			<AnimateViewAppear effect="fade" delay={100}>
				<section className="w-full">
					<VideoHeroSection
						variant="banner"
						imageSrc="/images/truck-sunrise-map.webp"
						useVideo={false}
						titleLines={["Let’s Build Your Next Move"]}
						subtitle="Partner with a team that’s Built to Move the Unmovable.Our heavy haul specialists are ready to assist with your next project. "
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
				</section>
			</AnimateViewAppear>
		</>
	);
}
