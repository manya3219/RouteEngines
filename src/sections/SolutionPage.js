"use client";

import FeatureCard from "@/components/common/FeatureCard";
import StatsList from "@/components/common/StatsList";
import SolutionFeature from "@/components/common/SolutionFeature";
import VideoHeroSection from "@/components/common/Front";
import ContentBlock from "@/components/common/ContentBlock";
import dynamic from "next/dynamic";

const AnimateViewAppear = dynamic(
	() => import("@/components/animation/AnimateViewAppear"),
	{ ssr: false }
);

export default function SolutionPage() {
	const statsData = [
		{
			title: "Load Evaluation:",
			subtitle: "We assess your cargo’s weight, dimensions, and handling needs.",
		},
		{
			title: "Route Planning:",
			subtitle: " Our logistics experts plan the safest and most efficient route, considering height restrictions and bridge laws.",
		},
		{ title: "Permit Coordination:", subtitle: "We secure all necessary state and local oversize permits." },
		{
			title: "Carrier Assignment:",
			subtitle: "RouteEngine Dynamics matches your shipment with a vetted, specialized carrier.",
		},
		{ title: "Escort Scheduling:", subtitle: "If required, pilot cars and escort vehicles are arranged for safe transit." },
		{
			title: "Dispatch & Tracking:",
			subtitle: " You’ll receive real-time updates and 24/7 support until delivery.",
		},
	];

	const solutionsList = [
		{ number: 1, title: "Construction", imageSrc: "/images/construction.jpeg" },
		{ number: 2, title: "Energy", imageSrc: "/images/energy.jpeg" },
		{ number: 3, title: "Mining", imageSrc: "/images/mining.webp" },
		{
			number: 4,
			title: "Oil & Gas",
			imageSrc: "/images/oil.webp",
		},
		{ number: 5, title: "Agriculture", imageSrc: "/images/farming.jpg" },
	
	];

	const featuresList = [
		{
			imageSrc: "/images/eye.jpg",
			title: "RGN (Removable Gooseneck)",
			description:
				"Ideal for tall or heavy machinery; allows front-end loading.",
			className:
				"flex flex-col bg-gray-100 rounded-3xl shadow-lg items-start h-auto min-w-[220px] max-w-[290px]",
			imageClass: "mb-10 w-16 h-16 rounded-md",
			titleClass: "font-bold text-lg mb-2 text-black text-left",
			descriptionClass: "text-gray-700 text-sm mb-3 text-left",
			showLink: false,
		},
		{
			imageSrc: "/images/blue.jpg",
			title: "Step Deck / Drop Deck",
			description:
				"Perfect for loads requiring extra height clearance.",
			className:
				"flex flex-col bg-gray-100 rounded-3xl shadow-lg items-start h-auto min-w-[220px] max-w-[290px]",
			imageClass: "mb-10 w-16 h-16 rounded-md",
			titleClass: "font-bold text-lg mb-2 text-black text-left",
			descriptionClass: "text-gray-700 text-sm mb-3 text-left",
			showLink: false,
		},
		{
			imageSrc: "/images/blue1.jpg",
			title: "Double Drop",
			description:
				"For extremely tall cargo that needs a low center deck height.",
			className:
				"flex flex-col bg-gray-100 rounded-3xl shadow-lg items-start h-auto min-w-[220px] max-w-[290px]",
			imageClass: "mb-10 w-16 h-16 rounded-md",
			titleClass: "font-bold text-lg mb-2 text-black text-left",
			descriptionClass: "text-gray-700 text-sm mb-3 text-left",
			showLink: false,
		},
		{
			imageSrc: "/images/blue2.jpg",
			title: "Extendable Flatbed",
			description:
				"Handles long components like beams, turbines, and oversized pipes.",
			className:
				"flex flex-col bg-gray-100 rounded-3xl shadow-lg items-start h-auto min-w-[220px] max-w-[290px]",
			imageClass: "mb-10 w-16 h-16 rounded-md",
			titleClass: "font-bold text-lg mb-2 text-black text-left",
			descriptionClass: "text-gray-700 text-sm mb-3 text-left",
			showLink: false,
		},
			{
			imageSrc: "/images/blue2.jpg",
			title: "Multi-Axle Heavy Haul",
			description:
				"Designed for ultra-heavy or superload projects exceeding state weight limits.",
			className:
				"flex flex-col bg-gray-100 rounded-3xl shadow-lg items-start h-auto min-w-[220px] max-w-[290px]",
			imageClass: "mb-10 w-16 h-16 rounded-md",
			titleClass: "font-bold text-lg mb-2 text-black text-left",
			descriptionClass: "text-gray-700 text-sm mb-3 text-left",
			showLink: false,
		},
	];

	return (
		<>
			<section>
				<AnimateViewAppear effect="fade-up" translate={20}>
					<VideoHeroSection
						variant="default"
						imageSrc="/images/banners/solutions-banner.webp"
						useVideo={false}
						showHeaderLine={false}
						titleLines={["Heavy Haul & Oversize RouteEngine Brokerage"]}
						subtitle="Built to Move the Unmovable — from superloads to specialized RouteEngine, we handle the heavy work so you don’t have to."
						paragraph="RouteEngine Dynamics Inc provides nationwide heavy haul brokerage services designed for oversized, over-dimensional, and overweight cargo.
						Our experts coordinate every step — securing the right trailer, permits, pilot cars, and routing — to ensure your shipment arrives safely, legally, and on schedule."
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

			<section className="w-full bg-white py-16 px-4">
                <div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">
                    <div className="flex-1">
                         <img
                            src="/images/truck.webp"
                            alt="heavy construction equipment on flatbed for delivery"
                            className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
                         />
                     </div>
                   <div className="flex-1 flex flex-col justify-center">
                        <ContentBlock
                        listItems={["WHAT WE DO"]}
                         headingLines={["Specialized Heavy Haul Transport, Done Right"]}
                        description="When your RouteEngine is too tall, too wide, or too heavy for standard transport, RouteEngine Dynamics Inc delivers specialized solutions that make the impossible — possible.Our team works with trusted heavy haul carriers nationwide to move loads requiring route surveys, state permits, and escort vehicles.
                         We don’t just book a truck — we manage every moving piece of the process to guarantee safety and compliance."
                        align="left"
                        spacingTop="mt-0"
                       spacingBottom="mb-6"
                        />
                   <AnimateViewAppear delay={700}>
                   <h3 className="font-bold">Our Heavy Haul Services Include:</h3>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                     <li>Construction & Infrastructure</li>
                     <li>Oil, Gas & Energy</li>
                      <li>Mining & Industrial Equipment</li>
                      <li>Wind & Renewable Energy Projects</li>
                   <li>Agriculture & Heavy Machinery</li>
		
                  </ul>
	                </AnimateViewAppear>
                    </div>
                </div>
           </section>
            <hr className=" border-gray-300" />

                 <section className="w-full bg-white py-10 px-4 flex flex-col  items-center">
				<ContentBlock
					listItems={["TRAILER TYPES WE MANAGE"]}
					headingLines={["Trailer Options for Every Oversize Need"]}
					description="RouteEngine Dynamics Inc connects you with a full range of heavy haul trailers, ensuring your shipment is matched with the safest and most cost-effective equipment for the job."
				
					align="center"
					spacingTop="mt-6"
					spacingBottom="mb-8"
				/>
				<div className="w-full max-w-[1160px] mx-auto grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 px-4 sm:px-6 lg:px-0">
                  {featuresList.map((feature, idx) => (
                  <FeatureCard key={idx} {...feature} />
                  ))}
                </div>

			</section>
			<hr className=" border-gray-300" />

			

			<hr className=" border-gray-300" />

			<section className="w-full bg-white py-16 px-4">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">
					<div className="flex-1">
						<img
							src="/images/info.jpg"
							alt="Logistics container"
							className="w-full h-[260px] sm:h-[400px] md:h-[650px] rounded-xl shadow-lg object-cover object-center"
						/>
					</div>
					<div className="flex-1 flex flex-col justify-center">
						<AnimateViewAppear delay={500}>
							<ContentBlock
								listItems={["OUR PROCESS"]}
								headingLines={[
									"From Planning to Delivery — We Handle It All",
									"",
								]}
								description="Every heavy haul move is unique. That’s why we approach each project with a structured process that ensures compliance, efficiency, and safety from start to finish."
							
								align="left"
								spacingTop="mt-0"
								spacingBottom="mb-6"
							/>
						</AnimateViewAppear>
						<StatsList items={statsData} />
					</div>
				</div>
			</section>
			<hr className=" border-gray-300" />
			<section className="w-full bg-white py-16 px-4">
                 <div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">
                    <div className="flex-1">
                         <img
                             src="/images/cantainer.webp"
                              alt="heavy construction equipment on flatbed for delivery"
                              className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
                           />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                        <ContentBlock
                           listItems={["SAFETY, COMPLIANCE & PERMITS"]}
                             headingLines={["Safety and Compliance: Our Top Priority"]}
                            description="Moving heavy and over-dimensional freight requires strict adherence to federal and state regulations.RouteEngine Dynamics Inc ensures that every shipment complies with DOT, FMCSA, and state-by-state oversize load guidelines.
                                        We handle all permitting and compliance tasks so your shipment moves without delays or penalties."
                             align="left"
                             spacingTop="mt-0"
                             spacingBottom="mb-6"
                            />
                        <AnimateViewAppear delay={700}>
                          <h3 className="font-bold">Highlights:</h3>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                             <li>Comprehensive Oversize Permitting</li>
                             <li> Pilot Car & Escort Service Coordination</li>
                             <li> Bridge Law & Axle Weight Compliance</li>
                             <li> Load Securement & Safety Checks</li>
                             <li>Real-Time Oversight from Pickup to Delivery</li>
                            </ul>
	                    </AnimateViewAppear>
                    </div>
                 </div>
            </section>
            <hr className=" border-gray-300" />
            <section className="w-full bg-white py-10 px-4">
				<div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-50">
					<div className="flex-1 md:sticky md:top-28 self-start">
						<ContentBlock
							listItems={["INDUSTRIES WE SERVE"]}
							headingLines={[
								"We Haul for Every Industry That Builds America",
								
							]}
							description="Our expertise extends across multiple industries where heavy, complex RouteEnginet is part of the job. From mining and manufacturing to energy and construction, RouteEngine Dynamics Inc provides dependable transport solutions nationwide."
						
							align="left"
							spacingTop="mt-4"
							spacingBottom="mb-10"
						/>
					</div>
					<div className="flex-1 flex flex-col ">
						{solutionsList.map((solution) => (
							<SolutionFeature
								key={solution.title}
								number={solution.number}
								title={solution.title}
								imageSrc={solution.imageSrc}
							/>
						))}
					</div>
				</div>
			</section>
             <hr className=" border-gray-300" />
			 <section className="w-full bg-white py-16 px-4">
               <div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">
                  <div className="flex-1">
                    <img
                     src="/images/section6.webp"
                     alt="heavy construction equipment on flatbed for delivery"
                     className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-center">
                     <ContentBlock
                        listItems={["WHY RouteEngine DYNAMICS"]}
                        headingLines={["WHY RouteEngine DYNAMICS"]}
                        description="We’re not just another RouteEngine broker — we’re your logistics partner.
                                    RouteEngine Dynamics Inc combines decades of experience, nationwide resources, and a safety-first culture to deliver reliability for every heavy load."
		                buttons={[
						{
							label: "Request a Heavy Haul Quote",
							variant: "primary",
							onClick: () => {},
						},
					
					]}			  
                        align="left"
                        spacingTop="mt-0"
                        spacingBottom="mb-6"
                    />
                   <AnimateViewAppear delay={700}>
                      <h3 className="font-bold">Our Heavy Haul Services Include:</h3>
                        <ul className="list-disc pl-6 text-gray-700 space-y-2">
                          <li> Licensed, Bonded & Insured Heavy Haul Brokerage</li>
                          <li> Nationwide Carrier & Equipment Network</li>
                          <li> 24/7 Dispatch & Project Management</li>
                          <li>Proven Oversize Load Expertise</li>
                          <li> Customer-Centric Approach with Real-Time Support</li>
                        </ul>
	               </AnimateViewAppear>
                  </div>
             </div>
           </section>
           <hr className=" border-gray-300" />
			   <VideoHeroSection
				variant="banner"
				imageSrc="/images/sunset.jpg"
				useVideo={false}
				titleLines={["Let’s Move Your Heavy RouteEngine Today"]}
				subtitle="Get a custom quote from our heavy haul specialists. We’ll respond within 24 hours with the best route and equipment plan for your load."
				buttons={[
					{
						label: "Get a Quote",
						variant: "primary",
						className: "bg-blue-700 hover:bg-blue-800 text-white",
					},
					
				]}
				showCompanySection={false}
			/>
		</>
	);
}
