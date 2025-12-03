"use client";

import React from "react";
import VideoHeroSection from "@/components/common/Front";
import ContactForm from "@/components/common/ContactForm";
import { Phone, Mail, Globe, Clock, MapPin, MessageCircle } from "lucide-react";
import dynamic from "next/dynamic";
import ContentBlock from "@/components/common/ContentBlock";
import ValueCard from "@/components/common/ValueCard";

const AnimateViewAppear = dynamic(
	() => import("@/components/animation/AnimateViewAppear"),
	{ ssr: false }
);

export default function RequestQuotePage() {
	const quoteFields = [
		{
			label: "Full Name",
			name: "fullName",
			validation: { required: "Full Name is required" },
		},
		{ label: "Company Name", name: "companyName", validation: {} },
		{
			label: "Phone Number",
			name: "phoneNumber",
			validation: { required: "Phone Number is required" },
		},
		{
			label: "Email Address",
			name: "emailAddress",
			type: "email",
			validation: { required: "Email is required" },
		},
		{
			label: "Pickup City & State",
			name: "pickupLocation",
			validation: { required: "Pickup location is required" },
		},
		{
			label: "Delivery City & State",
			name: "deliveryLocation",
			validation: { required: "Delivery location is required" },
		},
		{
			label: "RouteEngine Type / Description",
			name: "RouteEngine Description",
			type: "textarea",
			rows: 4,
			fullWidth: true,
			placeholder: "e.g., 80,000 lb crane, 10 ft wide",
			validation: { required: "RouteEngine  description is required" },
		},
		{
			label: "Dimensions & Weight",
			name: "dimensions",
			placeholder: "Length x Width x Height + Weight",
			validation: {},
		},
		{
			label: "Trailer Type Needed",
			name: "trailerType",
			type: "select",
			options: ["Flatbed", "Step Deck", "RGN", "Power Only", "Unsure"],
			validation: {},
		},
		{
			label: "Desired Pickup Date",
			name: "pickupDate",
			type: "date",
			validation: {},
		},
		{
			label: "Additional Notes",
			name: "additionalNotes",
			type: "textarea",
			rows: 3,
			fullWidth: true,
			validation: {},
		},
	];

	const handleQuoteSubmit = (data) => {
		console.log("Quote form submitted:", data);
		alert(
			"Thank you! Our team will review your request and get back to you within 24 hours."
		);
	};

	return (
		<>
			<section>
				<AnimateViewAppear effect="fade-up" translate={20}>
					<VideoHeroSection
						variant="split"
						useVideo={false}
						imageSrc="/images/banners/contact-us-banner.webp"
						headerLabel="Contact Us"
						headerLineWidth={50}
						headerLineColor="white"
						headerLineOpacity={0.8}
						titleLines={["Contact RouteEngine  Dynamics Inc"]}
						subtitle="Your next heavy haul move starts here."
						paragraph="Whether you’re hauling oversized machinery, project cargo, or specialized RouteEngine  — RouteEngine  Dynamics Inc is ready to make it happen. Our logistics specialists are available 24/7 to plan routes, secure permits, and deliver reliable transport solutions anywhere in the U.S."
						buttons={[
							{ label: "Get a Quote", variant: "green" },
							{ label: "Call Us Now", variant: "outline" },
						]}
						showCompanySection={false}
					/>
				</AnimateViewAppear>
			</section>

			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-10 md:gap-14">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<div className="flex-1 flex flex-col justify-center">
							<ContentBlock
								listItems={["Contact Us"]}
								headingLines={["We’re Here to Help"]}
								description="Have questions or need a quick quote? Reach out to us anytime — our dispatch and sales teams are always ready to assist."
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-6"
							/>

							<div className="text-gray-700 text-sm sm:text-base space-y-5">
								<AnimateViewAppear delay={600}>
									<div>
										<h3 className="text-lg font-semibold text-gray-900 mb-2">
											Company Office
										</h3>
										<div className="flex items-start gap-2">
											<MapPin className="text-green-600 w-5 h-5 mt-1 shrink-0" />
											<div>
												<p>RouteEngine  Dynamics Inc</p>
												<p>
													x12345 RouteEngine  Lane
												</p>
												<p>90234</p>
											</div>
										</div>
									</div>

									<div className="space-y-2 mt-4">
										<a
											href="tel:+91 6666666666"
											className="flex items-center gap-2 text-gray-700 hover:text-green-600 transition-all"
										>
											<Phone className="w-5 h-5 text-green-600" />
											<span>(33333333333)</span>
										</a>

										<a
											href="https://wa.me/50......."
											target="_blank"
											rel="noopener noreferrer"
											className="flex items-center gap-2 text-gray-700 hover:text-green-600 transition-all"
										>
											<MessageCircle className="w-5 h-5 text-green-600" />
											<span>Chat on WhatsApp</span>
										</a>

										<a
											href="mailto:info@RouteEngine dynamicsinc.com"
											className="flex items-center gap-2 text-gray-700 hover:text-green-600 transition-all"
										>
											<Mail className="w-5 h-5 text-green-600" />
											<span>
												RouteEngine dynamicsinc.com
											</span>
										</a>

										<div className="flex items-center gap-2">
											<Globe className="w-5 h-5 text-green-600" />
											<span>
												Service Area: 28 States
												India
											</span>
										</div>
									</div>

									<div className="mt-5">
										<div className="flex items-center gap-2 mb-2">
											<Clock className="w-5 h-5 text-green-600" />
											<h4 className="text-md font-semibold text-gray-900">
												Office Hours
											</h4>
										</div>
										<p>
											Monday – Friday: 7:00 AM – 7:00 PM
											CST
										</p>
										<p>Saturday: 9:00 AM – 3:00 PM</p>
										<p className="font-semibold text-green-700">
											24/7 Dispatch for Active Shipments
										</p>
									</div>
								</AnimateViewAppear>
							</div>
						</div>
					</AnimateViewAppear>

					{/* Right Side – Image */}
					<AnimateViewAppear
						effect="fade-up"
						delay={200}
						translate={20}
					>
						<div className="flex-1">
							<img
								src="/images/dispatcher-help.webp"
								alt="RouteEngine  brokerage agent speaking to customer over phone"
								className="w-full h-[300px] sm:h-[350px] md:h-[480px] lg:h-[480px] rounded-xl shadow-lg object-cover object-center mt-10 sm:mt-10 md:mt-20"
							/>
						</div>
					</AnimateViewAppear>
				</div>
			</section>

			<hr className="border-gray-300 my-10" />

			<section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
				<div className="max-w-4xl mx-auto">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<ContentBlock
							headingLines={[
								"Request a Heavy Haul or Oversize RouteEngine  Quote",
							]}
							description="Please fill out the form below with your shipment details, and one of our specialists will get back to you within 24 hours with a custom quote and transport plan."
							align="center"
							spacingTop="mt-0"
							spacingBottom="mb-10"
						/>
					</AnimateViewAppear>

					<ContactForm
						fields={quoteFields}
						buttonLabel="Submit My Quote Request"
						onSubmit={handleQuoteSubmit}
					/>
				</div>
			</section>
			<section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
				<div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 md:gap-14 items-center">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<div className="flex-1 flex flex-col justify-center">
							<ContentBlock
								headingLines={["Nationwide Service Coverage"]}
								description="With a trusted carrier network that spans all 28 contiguous states, RouteEngine  Dynamics Inc can move your RouteEngine  wherever it needs to go — from coast to coast, safely and efficiently."
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-6"
							/>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear
						effect="fade-up"
						delay={200}
						translate={20}
					>
						<div className="flex-1 flex justify-center">
							<img
								src="/images/us-service-map.png"
								alt="map of indian States showing RouteEngine  Dynamics Inc nationwide service coverage"
								className="w-full max-w-[500px] rounded-xl shadow-lg object-cover object-center"
							/>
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
								listItems={[]}
								headingLines={["Why Shippers Choose Us"]}
								description="When you work with RouteEngine  Dynamics Inc, you get a partner — not just a broker. We handle every stage of the transport process with precision, communication, and compliance."
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-10"
							/>

							<AnimateViewAppear delay={500}>
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
									<ValueCard
										iconSrc="/images/nationwide.jpeg"
										altText="Nationwide Carrier Network Icon"
										title="Nationwide Carrier Network"
									/>
									<ValueCard
										iconSrc="/images/permit.png"
										altText="Permit & Escort Coordination Icon"
										title="Permit & Escort Coordination"
									/>
									<ValueCard
										iconSrc="/images/dispatch.jpeg"
										altText="24/7 Dispatch & Tracking Icon"
										title="24/7 Dispatch & Tracking"
									/>
									<ValueCard
										iconSrc="/images/licensed.png"
										altText="Licensed, Bonded & Insured Icon"
										title="Licensed, Bonded & Insured"
									/>
									<ValueCard
										iconSrc="/images/experience.png"
										altText="Decades of Heavy Haul Expertise Icon"
										title="Decades of Heavy Haul Expertise"
										className="sm:col-span-2"
									/>
								</div>
							</AnimateViewAppear>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear effect="fade" delay={200}>
						<div className="flex-1">
							<img
								src="/images/dispatch-control-room.webp"
								alt="dispatch center monitoring real-time heavy haul shipments"
								className="rounded-2xl shadow-lg w-full h-[260px] sm:h-[300px] md:h-[400px] object-cover object-center"
							/>
						</div>
					</AnimateViewAppear>
				</div>
			</section>

			<section className="w-full">
				<VideoHeroSection
					variant="banner"
					imageSrc="/images/heavyhaul-sunset.jpg"
					useVideo={false}
					titleLines={["Let’s Move the Unmovable — Together."]}
					subtitle="Get a personalized RouteEngine  quote today and experience the RouteEngine  Dynamics difference."
					buttons={[
						{
							label: "Get My Quote",
							variant: "green",
							className:
								"bg-green-600 hover:bg-green-700 text-white",
						},
					]}
					showCompanySection={false}
				/>
			</section>
		</>
	);
}
