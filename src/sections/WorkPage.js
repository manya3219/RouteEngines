"use client";
import Button from "@/components/common/Button";
import { ArrowRight, Check } from "lucide-react";
import FeatureCard from "@/components/common/FeatureCard";
import VideoHeroSection from "@/components/common/Front";
import ContentBlock from "@/components/common/ContentBlock";
import Link from "next/link";
import dynamic from "next/dynamic";

const AnimateViewAppear = dynamic(
	() => import("@/components/animation/AnimateViewAppear"),
	{ ssr: false }
);

export default function WorkPage() {
	const highlightsData = [
		{
			imageSrc: "/images/permit-icon.png",
			altText: "Permit Coordination Icon",
			title: "Permit Coordination For Oversize Construction Equipment",
		},
		{
			imageSrc: "/images/schedule-icon.png",
			altText: "Delivery Scheduling Icon",
			title: "On-Site Scheduling Precise job-site delivery coordination",
		},
		{
			imageSrc: "/images/loading-icon.png",
			altText: "Secure Loading Icon",
			title: "Secure Loading With RGN & Step Deck Trailers",
		},
		{
			imageSrc: "/images/support-icon.png",
			altText: "24/7 Job Site Support Icon",
			title: "24/7 Support Continuous job-site and logistics support",
		},
	];
	const highlightsData2 = [
		{
			imageSrc: "/images/multiaxle-icon.png",
			altText: "Multi-Axle Trailer Icon",
			title: "Multi-Axle & Extendable Trailers Coordination",
		},
		{
			imageSrc: "/images/routesurvey-icon.png",
			altText: "Route Survey Icon",
			title: "Route Surveys for Height & Weight Restrictions",
		},
		{
			imageSrc: "/images/escort-icon.png",
			altText: "Escort Vehicle Management Icon",
			title: "Escort Vehicle Management Nationwide",
		},
		{
			imageSrc: "/images/renewable-icon.png",
			altText: "Renewable Project Coverage Icon",
			title: "Nationwide Renewable Project Coverage",
		},
	];
	const miningHighlights = [
		{
			imageSrc: "/images/permit-heavy-icon.png",
			altText: "Overweight Permitting Icon",
			title: "Overweight & Superload Permitting",
		},
		{
			imageSrc: "/images/securement-icon.png",
			altText: "Securement Consultation Icon",
			title: "Securement Consultation for Complex Loads",
		},
		{
			imageSrc: "/images/routecheck-icon.png",
			altText: "Route Verification Icon",
			title: "Route & Bridge Capacity Verification",
		},
		{
			imageSrc: "/images/monitoring-icon.png",
			altText: "Movement Monitoring Icon",
			title: "24/7 Oversize Movement Monitoring",
		},
	];
	const oilGasHighlights = [
		{
			imageSrc: "/images/permit-oil-icon.png",
			altText: "Oilfield Permit Icon",
			title: "Experienced with Oilfield Permit Routes",
		},
		{
			imageSrc: "/images/coordination-icon.png",
			altText: "Coordination Icon",
			title: "Coordination with Site Engineers & Contractors",
		},
		{
			imageSrc: "/images/trailer-icon.png",
			altText: "Trailer Access Icon",
			title: "Heavy-Duty Multi-Axle Trailer Access",
		},
		{
			imageSrc: "/images/safety-icon.png",
			altText: "Safety Icon",
			title: "Safety-Compliant Securement & Handling",
		},
	];

	const agricultureHighlights = [
		{
			imageSrc: "/images/permit-agri-icon.png",
			altText: "Permit Icon",
			title: "Oversize Load Permits for Agricultural Machinery",
		},
		{
			imageSrc: "/images/delivery-icon.png",
			altText: "Delivery Icon",
			title: "Door-to-Farm & Dealer Delivery",
		},
		{
			imageSrc: "/images/schedule-flex-icon.png",
			altText: "Flexible Schedule Icon",
			title: "Flexible Scheduling During Harvest & Planting Seasons",
		},
		{
			imageSrc: "/images/nationwide-icon.png",
			altText: "Coverage Icon",
			title: "Nationwide Coverage",
		},
	];

	const manufacturingHighlights = [
		{
			imageSrc: "/images/ontime-icon.png",
			altText: "On-Time Icon",
			title: "On-Time Pickup & Delivery Scheduling",
		},
		{
			imageSrc: "/images/securement-icon.png",
			altText: "Securement Icon",
			title: "Equipment-Specific Securement Solutions",
		},
		{
			imageSrc: "/images/ltl-icon.png",
			altText: "Coordination Icon",
			title: "Experienced Oversize & LTL Coordination",
		},
		{
			imageSrc: "/images/contract-icon.png",
			altText: "Contract Icon",
			title: "Long-Term Contract Support",
		},
	];

	return (
		<>
			<section className="w-full">
				<AnimateViewAppear effect="fade-up" translate={20}>
					<VideoHeroSection
						variant="default"
						imageSrc="/images/banners/how-it-works-banner.webp"
						useVideo={false}
						showHeaderLine={false}
						titleLines={["Industries We Serve"]}
						subtitle="From construction to energy — we keep America’s industries moving."
						paragraph="RouteEngine Dynamics Inc provides nationwide heavy haul and specialized RouteEngine brokerage services for industries that build, power, and move the nation forward. With experience in complex logistics, oversize permitting, and route planning, we tailor every transport solution to meet the exact needs of your sector."
						buttons={[
							{
								label: "Get a Quote",
								variant: "green",
								className:
									"bg-green-600 hover:bg-green-700 text-white",
								onClick: () => {},
							},
							{
								label: "Speak to an Expert",
								variant: "secondary",
								className:
									"border border-gray-300 text-gray-800 hover:bg-gray-100",
								onClick: () => {},
							},
						]}
						showCompanySection={false}
					/>
				</AnimateViewAppear>
			</section>
			<hr className=" border-gray-300" />
			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-10 md:gap-14">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<div className="flex-1">
							<img
								src="/images/construction-haul.webp"
								alt="heavy haul trucks transporting construction machinery and materials"
								className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
							/>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear
						effect="fade-up"
						delay={200}
						translate={20}
					>
						<div className="flex-1 flex flex-col justify-center">
							<ContentBlock
								listItems={["CONSTRUCTION & INFRASTRUCTURE"]}
								headingLines={[
									"Construction & Infrastructure Logistics",
								]}
								description="From bridges and steel beams to excavators and cranes, we deliver the heavy freight that keeps America’s infrastructure growing. Our expertise in oversize permits, route surveys, and specialized trailers ensures that every construction component reaches the job site on time and within regulation."
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-6"
							/>
							<AnimateViewAppear delay={500}>
								<h3 className="text-lg font-semibold text-gray-800 mb-3">
									Ideal Loads:
								</h3>
								<ul className="list-disc pl-6 text-gray-700 space-y-2 text-sm sm:text-base">
									<li>Cranes, Excavators & Dozers</li>
									<li>Concrete & Steel Structures</li>
									<li>Precast Modules & Bridge Components</li>
									<li>Paving & Road Machinery</li>
								</ul>
							</AnimateViewAppear>
						</div>
					</AnimateViewAppear>
				</div>
			</section>

			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col items-center">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<ContentBlock
							headingLines={["Service Highlights"]}
							align="center"
							spacingTop="mt-0"
							spacingBottom="mb-10"
						/>
					</AnimateViewAppear>

					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
						{highlightsData.map((item, index) => (
							<AnimateViewAppear
								key={index}
								effect="fade-up"
								delay={100 * (index + 1)}
								translate={20}
							>
								<FeatureCard
									imageSrc={item.imageSrc}
									altText={item.altText}
									title={item.title}
									description={item.description}
								/>
							</AnimateViewAppear>
						))}
					</div>
				</div>
			</section>
			<hr className=" border-gray-300 " />
			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-10 md:gap-14">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<div className="flex-1">
							<img
								src="/images/energy-haul.webp"
								alt="oversize wind turbine blade hauled on heavy haul truck through highway"
								className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
							/>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear
						effect="fade-up"
						delay={200}
						translate={20}
					>
						<div className="flex-1 flex flex-col justify-center">
							<ContentBlock
								listItems={["ENERGY & POWER GENERATION"]}
								headingLines={["Energy, Wind & Power Projects"]}
								description="Freight Dynamics Inc supports energy companies, EPC contractors, and renewable project developers with reliable heavy haul logistics. We’ve handled components like turbines, transformers, generators, and tanks — all requiring careful route planning and multi-state permit management."
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-6"
							/>
							<AnimateViewAppear delay={500}>
								<h3 className="text-lg font-semibold text-gray-800 mb-3">
									Ideal Loads:
								</h3>
								<ul className="list-disc pl-6 text-gray-700 space-y-2 text-sm sm:text-base">
									<li>Wind Turbine Blades & Towers</li>
									<li>Electrical Transformers</li>
									<li>Power Generators & Compressors</li>
									<li>Solar Farm Equipment</li>
								</ul>
							</AnimateViewAppear>
						</div>
					</AnimateViewAppear>
				</div>
			</section>

			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col items-center">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<ContentBlock
							headingLines={["Service Highlights"]}
							align="center"
							spacingTop="mt-0"
							spacingBottom="mb-10"
						/>
					</AnimateViewAppear>

					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
						{highlightsData2.map((item, index) => (
							<AnimateViewAppear
								key={index}
								effect="fade-up"
								delay={100 * (index + 1)}
								translate={20}
							>
								<FeatureCard
									imageSrc={item.imageSrc}
									altText={item.altText}
									title={item.title}
									description={item.description}
								/>
							</AnimateViewAppear>
						))}
					</div>
				</div>
			</section>
			<hr className=" border-gray-300 " />
			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-10 md:gap-14">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<div className="flex-1">
							<img
								src="/images/mining-haul.jpg"
								alt="mining dump truck being hauled on multi-axle lowboy trailer"
								className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
							/>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear
						effect="fade-up"
						delay={200}
						translate={20}
					>
						<div className="flex-1 flex flex-col justify-center">
							<ContentBlock
								listItems={["MINING & INDUSTRIAL EQUIPMENT"]}
								headingLines={[
									"Mining, Industrial & Heavy Machinery Transport",
								]}
								description="Mining and industrial operations rely on equipment that’s as massive as it is valuable. We handle the logistics behind the movement of crushers, loaders, drills, and plant components, ensuring compliance and safety every mile of the way."
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-6"
							/>
							<AnimateViewAppear delay={500}>
								<h3 className="text-lg font-semibold text-gray-800 mb-3">
									Ideal Loads:
								</h3>
								<ul className="list-disc pl-6 text-gray-700 space-y-2 text-sm sm:text-base">
									<li>Crushers, Mills & Mining Drills</li>
									<li>Earthmovers & Dump Trucks</li>
									<li>
										Processing Equipment & Plant Modules
									</li>
								</ul>
							</AnimateViewAppear>
						</div>
					</AnimateViewAppear>
				</div>
			</section>

			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col items-center">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<ContentBlock
							headingLines={["Service Highlights"]}
							align="center"
							spacingTop="mt-0"
							spacingBottom="mb-10"
						/>
					</AnimateViewAppear>

					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
						{miningHighlights.map((item, index) => (
							<AnimateViewAppear
								key={index}
								effect="fade-up"
								delay={100 * (index + 1)}
								translate={20}
							>
								<FeatureCard
									imageSrc={item.imageSrc}
									altText={item.altText}
									title={item.title}
									description={item.description}
								/>
							</AnimateViewAppear>
						))}
					</div>
				</div>
			</section>
			<hr className=" border-gray-300" />
			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-10 md:gap-14">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<div className="flex-1">
							<img
								src="/images/oilgas-haul.jpg"
								alt="oilfield tank equipment loaded on specialized heavy haul trailer"
								className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
							/>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear
						effect="fade-up"
						delay={200}
						translate={20}
					>
						<div className="flex-1 flex flex-col justify-center">
							<ContentBlock
								listItems={["OIL, GAS & PETROCHEMICAL"]}
								headingLines={["Oil & Gas Equipment Hauling"]}
								description="RouteEngine Dynamics Inc is a trusted partner for oilfield and energy clients requiring specialized equipment transport. We manage the movement of rigs, tanks, skids, and processing units — with expertise in navigating the tight regulations of oil and gas corridors."
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-6"
							/>
							<AnimateViewAppear delay={500}>
								<h3 className="text-lg font-semibold text-gray-800 mb-3">
									Ideal Loads:
								</h3>
								<ul className="list-disc pl-6 text-gray-700 space-y-2 text-sm sm:text-base">
									<li>Oil Rigs & Derricks</li>
									<li>Skids, Tanks & Pumps</li>
									<li>Compressors & Process Modules</li>
									<li>Fabricated Pipe Sections</li>
								</ul>
							</AnimateViewAppear>
						</div>
					</AnimateViewAppear>
				</div>
			</section>

			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col items-center">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<ContentBlock
							headingLines={["Service Highlights"]}
							align="center"
							spacingTop="mt-0"
							spacingBottom="mb-10"
						/>
					</AnimateViewAppear>

					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
						{oilGasHighlights.map((item, index) => (
							<AnimateViewAppear
								key={index}
								effect="fade-up"
								delay={100 * (index + 1)}
								translate={20}
							>
								<FeatureCard
									imageSrc={item.imageSrc}
									altText={item.altText}
									title={item.title}
									description={item.description}
								/>
							</AnimateViewAppear>
						))}
					</div>
				</div>
			</section>
			<hr className=" border-gray-300" />
			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-10 md:gap-14">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<div className="flex-1">
							<img
								src="/images/agriculture-haul.jpg"
								alt="large farm tractor being transported on step deck trailer"
								className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
							/>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear
						effect="fade-up"
						delay={200}
						translate={20}
					>
						<div className="flex-1 flex flex-col justify-center">
							<ContentBlock
								listItems={[" AGRICULTURE & FARM MACHINERY"]}
								headingLines={[
									"Agriculture & Farm Equipment Transport",
								]}
								description="Farmers and agricultural distributors trust Freight Dynamics Inc to move tractors, combines, planters, and irrigation machinery safely across state lines. Our access to step decks, double drops, and extendable trailers ensures the flexibility needed for non-standard dimensions."
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-6"
							/>
							<AnimateViewAppear delay={500}>
								<h3 className="text-lg font-semibold text-gray-800 mb-3">
									Ideal Loads:
								</h3>
								<ul className="list-disc pl-6 text-gray-700 space-y-2 text-sm sm:text-base">
									<li>Tractors & Combines</li>
									<li>Planters, Seeders & Balers</li>
									<li>Irrigation Equipment</li>
									<li>Farm Implements & Attachments</li>
								</ul>
							</AnimateViewAppear>
						</div>
					</AnimateViewAppear>
				</div>
			</section>

			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col items-center">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<ContentBlock
							headingLines={["Service Highlights"]}
							align="center"
							spacingTop="mt-0"
							spacingBottom="mb-10"
						/>
					</AnimateViewAppear>

					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
						{agricultureHighlights.map((item, index) => (
							<AnimateViewAppear
								key={index}
								effect="fade-up"
								delay={100 * (index + 1)}
								translate={20}
							>
								<FeatureCard
									imageSrc={item.imageSrc}
									altText={item.altText}
									title={item.title}
									description={item.description}
								/>
							</AnimateViewAppear>
						))}
					</div>
				</div>
			</section>
			<hr className=" border-gray-300" />
			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-10 md:gap-14">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<div className="flex-1">
							<img
								src="/images/manufacturing-haul.jpg"
								alt="industrial manufacturing equipment loaded on flatbed trailer for transport"
								className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
							/>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear
						effect="fade-up"
						delay={200}
						translate={20}
					>
						<div className="flex-1 flex flex-col justify-center">
							<ContentBlock
								listItems={[
									"MANUFACTURING & INDUSTRIAL PRODUCTS",
								]}
								headingLines={[
									"Manufacturing & Plant Equipment",
								]}
								description="We work closely with manufacturers to move finished equipment, fabrication modules, and machinery safely between plants, warehouses, and job sites. Our heavy haul and flatbed network handles everything from single shipments to recurring B2B RouteEngine."
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-6"
							/>
							<AnimateViewAppear delay={500}>
								<h3 className="text-lg font-semibold text-gray-800 mb-3">
									Ideal Loads:
								</h3>
								<ul className="list-disc pl-6 text-gray-700 space-y-2 text-sm sm:text-base">
									<li>CNC & Production Machinery</li>
									<li>Industrial Presses & Molds</li>
									<li>Steel Fabrication Structures</li>
									<li>Assembly Line Components</li>
								</ul>
							</AnimateViewAppear>
						</div>
					</AnimateViewAppear>
				</div>
			</section>

			<section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col items-center">
					<AnimateViewAppear effect="fade-up" translate={20}>
						<ContentBlock
							headingLines={["Service Highlights"]}
							align="center"
							spacingTop="mt-0"
							spacingBottom="mb-10"
						/>
					</AnimateViewAppear>

					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
						{manufacturingHighlights.map((item, index) => (
							<AnimateViewAppear
								key={index}
								effect="fade-up"
								delay={100 * (index + 1)}
								translate={20}
							>
								<FeatureCard
									imageSrc={item.imageSrc}
									altText={item.altText}
									title={item.title}
									description={item.description}
								/>
							</AnimateViewAppear>
						))}
					</div>
				</div>
			</section>
			<hr className=" border-gray-300" />
			<section className="w-full bg-gray-50 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row-reverse gap-10 md:gap-12">
					<AnimateViewAppear effect="fade" delay={100}>
						<div className="flex-1">
							<img
								src="/images/industry-convoy.jpg"
								alt="convoy of heavy haul trucks representing multiple industry shipments"
								className="w-full h-[260px] sm:h-[380px] md:h-[450px] rounded-xl shadow-lg object-cover object-center"
							/>
						</div>
					</AnimateViewAppear>

					<AnimateViewAppear effect="fade" delay={200} translate={20}>
						<div className="flex-1 flex flex-col justify-center">
							<ContentBlock
								listItems={["WHY RouteEngine DYNAMICS"]}
								headingLines={["Your Industry, Our Expertise"]}
								description="No matter the sector, RouteEngine Dynamics Inc delivers the same promise of reliability, safety, and precision. We understand the stakes of every project — and our mission is to move your equipment safely, efficiently, and on time."
								buttons={[
									{
										label: "Request a RouteEngine Quote",
										variant: "green",
									},
								]}
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-8"
							/>

							<AnimateViewAppear delay={300}>
								<ul className="space-y-3 text-gray-700 text-sm sm:text-base">
									{[
										"Licensed, Bonded & Insured Brokerage",
										"Nationwide Carrier Network",
										"Heavy Haul, Oversize & Specialized RouteEngine Expertise",
										"Real-Time Tracking & 24/7 Dispatch Support",
										"Trusted by Industry Leaders Nationwide",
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
			<section className="w-full">
				<VideoHeroSection
					variant="banner"
					imageSrc="/images/industry-truck-convoy.jpg"
					useVideo={false}
					titleLines={[
						"Need a Heavy Haul Partner for Your Industry?",
					]}
					subtitle="Let our experts tailor a logistics plan that fits your sector’s freight needs. Get a custom quote within 24 hours."
					buttons={[
						{
							label: "Get a Quote",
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
