"use client";
import FeatureCard from "@/components/common/FeatureCard";
import VideoHeroSection from "@/components/common/Front";
import ContentBlock from "@/components/common/ContentBlock";
import Link from "next/link";
import dynamic from "next/dynamic";


const AnimateViewAppear = dynamic(
	() => import("@/components/animation/AnimateViewAppear"),
	{ ssr: false }
);

export default function FeaturePage() {


	 const highlightsData = [
	{
		imageSrc: "/images/permit-icon.png",
		altText: "Permit Coordination Icon",
		title: " Nationwide Flatbed Capacity",
        description:
				"",
		
	},
	{
		imageSrc: "/images/schedule-icon.png",
		altText: "Delivery Scheduling Icon",
		title: "Secure Load Strapping & Tarping",
        description:
				"",
		
	},
	{
		imageSrc: "/images/loading-icon.png",
		altText: "Secure Loading Icon",
		title: "Experienced Carriers with Clean Safety Records",
         description:""
	},
	{
		imageSrc: "/images/support-icon.png",
		altText: "24/7 Job Site Support Icon",
		title: " Fast Turnaround & Reliable ETAs",
        description:""
	},
];
 const highlightsData1 = [
	{
		imageSrc: "/images/permit-icon.png",
		altText: "Permit Coordination Icon",
		title: " Step Deck & Double Drop Deck Options",
        description:
				"",
		
	},
	{
		imageSrc: "/images/schedule-icon.png",
		altText: "Delivery Scheduling Icon",
		title: " Permitting for Overheight Loads",
        description:
				"",
		
	},
	{
		imageSrc: "/images/loading-icon.png",
		altText: "Secure Loading Icon",
		title: "Multi-Axle Capabilities for Heavier Freight",
         description:""
	},
	{
		imageSrc: "/images/support-icon.png",
		altText: "24/7 Job Site Support Icon",
		title: "Nationwide Coverage & 24/7 Support",
        description:""
	},
];
 const highlightsData2 = [
	{
		imageSrc: "/images/permit-icon.png",
		altText: "Permit Coordination Icon",
		title: "Nationwide Power Only Availability",
        description:
				"",
		
	},
	{
		imageSrc: "/images/schedule-icon.png",
		altText: "Delivery Scheduling Icon",
		title: "Single or Team Drivers for Expedited Runs",
        description:
				"",
		
	},
	{
		imageSrc: "/images/loading-icon.png",
		altText: "Secure Loading Icon",
		title: "24/7 Dispatch Support",
         description:""
	},
	{
		imageSrc: "/images/support-icon.png",
		altText: "24/7 Job Site Support Icon",
		title: " Specialized in Oversize Trailer Moves",
        description:""
	},
];
 const highlightsData3 = [
	{
		imageSrc: "/images/permit-icon.png",
		altText: "Permit Coordination Icon",
		title: "Tarps, Chains, Straps & Edge Protectors",
        description:
				"",
		
	},
	{
		imageSrc: "/images/schedule-icon.png",
		altText: "Delivery Scheduling Icon",
		title: "Pilot Car Coordination",
        description:
				"",
		
	},
	{
		imageSrc: "/images/loading-icon.png",
		altText: "Secure Loading Icon",
		title: "Real-Time GPS Tracking",
         description:""
	},
	
];
const highlightsData4 = [
	{
		imageSrc: "/images/permit-icon.png",
		altText: "Permit Coordination Icon",
		title: "Nationwide Capacity & Fast Response",
        description:
				"",
		
	},
	{
		imageSrc: "/images/schedule-icon.png",
		altText: "Delivery Scheduling Icon",
		title: "24/7 Dispatch & Support Team",
        description:
				"",
		
	},
	{
		imageSrc: "/images/loading-icon.png",
		altText: "Secure Loading Icon",
		title: "Competitive Pricing & Transparent Quotes",
         description:""
	},
	{
		imageSrc: "/images/loading-icon.png",
		altText: "Secure Loading Icon",
		title: " Trusted Network of Experienced Carriers",
         description:""
	},
	{
		imageSrc: "/images/loading-icon.png",
		altText: "Secure Loading Icon",
		title: " Licensed, Bonded & Insured Brokerage",
         description:""
	},
	
];

	return (
		<>
			<section>
				<AnimateViewAppear effect="fade-up" translate={20}>
					<VideoHeroSection
						variant="default"
						imageSrc="/images/banners/features-banner.webp"
						useVideo={false}
						showHeaderLine={false}
						titleLines={["Flatbed, Step Deck & Power Only RouteEngine Solutions"]}
						subtitle="Dependable, versatile transport for your RouteEngine — delivered by the team that’s Built to Move the Unmovable."
						paragraph="At RouteEngine Dynamics Inc, we provide flexible over-the-road solutions that go beyond heavy haul.
						Our flatbed, step deck, and power only trucking services are designed for shippers who need secure, reliable, and cost-effective transport for industrial equipment, steel, and machinery across the India."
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

			<section className="w-full bg-white py-16 px-4 flex flex-col items-center">
  <div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">

    {/* Left side: Image */}
    <div className="flex-1">
      <img
        src="/images/freight1.jpeg"
        alt="heavy construction equipment on flatbed for delivery"
        className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
      />
    </div>

    {/* Right side: Text Content */}
    <div className="flex-1 flex flex-col justify-center">
      <ContentBlock
        listItems={[" FLATBED RouteEngine SERVICES"]}
        headingLines={["Flatbed RouteEngine — Reliable, Secure & Versatile"]}
        description="Flatbed trucking is the backbone of American RouteEngine movement — and RouteEngine Dynamics Inc brings you the best of it.
       We coordinate flatbed and standard deck trailers for a wide range of commodities, ensuring your RouteEngine is secured, tarped, and delivered safely across the country."
        align="left"
        spacingTop="mt-0"
        spacingBottom="mb-6"
      />
    
       <AnimateViewAppear delay={700}>
    <h3 className="font-bold">Ideal for:</h3>
      <ul className="list-disc text-sm mt-1 pl-6 text-gray-700 space-y-2">
        
        <li>Machinery & Equipment</li>
        <li>Construction Materials & Lumber</li>
        <li>Steel Beams & Rebar</li>
        <li>Palletized Industrial Products</li>
        <li>Crated Cargo & Fabricated Structures</li>
      </ul>
     </AnimateViewAppear>
      
    
      
    </div>
    
  </div>
  
 <section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
	<div className="w-full max-w-[1160px] mx-auto flex flex-col items-center">
		{/* Section Heading using ContentBlock */}
		<AnimateViewAppear effect="fade-up" translate={20}>
			<ContentBlock
				headingLines={["Service Highlights"]}
				align="center"
				spacingTop="mt-0"
				spacingBottom="mb-10"
			/>
		</AnimateViewAppear>

		{/* Feature Cards Grid */}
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
  
</section>
<hr className=" border-gray-300" />
		<section className="w-full bg-white py-16 px-4">
  <div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">

    {/* Left side: Image */}
    <div className="flex-1">
      <img
        src="/images/freight2.webp"
        alt="heavy construction equipment on flatbed for delivery"
        className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
      />
    </div>

    {/* Right side: Text Content */}
    <div className="flex-1 flex flex-col justify-center">
      <ContentBlock
        listItems={["STEP DECK RouteEngine SERVICES"]}
        headingLines={["Step Deck RouteEngine — For Loads That Need Extra Clearance"]}
        description="When height restrictions make standard flatbeds impractical, step deck trailers (also known as drop decks) are the perfect solution.
                     RouteEngine Dynamics Inc specializes in managing step deck loads that require additional vertical space — ideal for moving taller machinery and industrial cargo safely within legal height limits."
        align="left"
        spacingTop="mt-0"
        spacingBottom="mb-6"
      />
    
       <AnimateViewAppear delay={700}>
    <h3 className="font-bold">Ideal for:</h3>
      <ul className="list-disc text-sm mt-1 pl-6 text-gray-700 space-y-2">
        
        <li>Construction Machinery</li>
        <li>Industrial Compressors & Tanks</li>
        <li>Farming Equipment</li>
        <li>Prefabricated Modules</li>
        <li>Large Crates & Skids</li>
      </ul>
	  </AnimateViewAppear>
      </div>
      </div>
	   <section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
	<div className="w-full max-w-[1160px] mx-auto flex flex-col items-center">
		{/* Section Heading using ContentBlock */}
		<AnimateViewAppear effect="fade-up" translate={20}>
			<ContentBlock
				headingLines={["Service Highlights"]}
				align="center"
				spacingTop="mt-0"
				spacingBottom="mb-10"
			/>
		</AnimateViewAppear>

		{/* Feature Cards Grid */}
		<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
			{highlightsData1.map((item, index) => (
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
</section>
<hr className=" border-gray-300" />
<section className="w-full bg-white py-16 px-4">
  <div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">

    {/* Left side: Image */}
    <div className="flex-1">
      <img
        src="/images/freight3.webp"
        alt="heavy construction equipment on flatbed for delivery"
        className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
      />
    </div>

    {/* Right side: Text Content */}
    <div className="flex-1 flex flex-col justify-center">
      <ContentBlock
        listItems={["POWER ONLY SERVICES"]}
        headingLines={["Power Only — Your Trailer, Our Power"]}
        description="With Power Only trucking, we connect our vetted drivers and tractors to move your preloaded trailers anywhere in the country.
This service is ideal for shippers, OEMs, or fleet owners who need flexible, on-demand power capacity without hiring dedicated assets."
        align="left"
        spacingTop="mt-0"
        spacingBottom="mb-6"
      />
  
       <AnimateViewAppear delay={700}>
    <h3 className="font-bold">Ideal for:</h3>
      <ul className="list-disc text-sm mt-1 pl-6 text-gray-700 space-y-2">
        
        <li>Shippers with Loaded Trailers</li>
        <li>Equipment Repositioning</li>
        <li>Seasonal or Surge Loads</li>
        <li>Drop Trailer Programs</li>
        <li>Emergency Load Recovery</li>
      </ul>
	  </AnimateViewAppear>
      </div>  
  </div>
  <section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
	<div className="w-full max-w-[1160px] mx-auto flex flex-col items-center">
		{/* Section Heading using ContentBlock */}
		<AnimateViewAppear effect="fade-up" translate={20}>
			<ContentBlock
				headingLines={["Service Highlights"]}
				align="center"
				spacingTop="mt-0"
				spacingBottom="mb-10"
			/>
		</AnimateViewAppear>

		{/* Feature Cards Grid */}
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
</section>
<hr className=" border-gray-300" />
<section className="w-full bg-white py-16 px-4">
  <div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">

    {/* Left side: Image */}
    <div className="flex-1">
      <img
        src="/images/freight4.jpg"
        alt="heavy construction equipment on flatbed for delivery"
        className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
      />
    </div>

    {/* Right side: Text Content */}
    <div className="flex-1 flex flex-col justify-center">
      <ContentBlock
        listItems={[" EQUIPMENT & CAPABILITIES"]}
        headingLines={["Equipment That Delivers Strength & Safety"]}
        description="Every load is different — that’s why we work with a nationwide network of carriers operating a range of DOT-compliant, heavy-duty trailers and tractors.
       All equipment meets industry safety standards and is routinely inspected for load security and mechanical reliability."
        align="left"
        spacingTop="mt-0"
        spacingBottom="mb-6"
      />
     
     <AnimateViewAppear delay={700}>   
    <h3 className="font-bold">List of Equipment Types:</h3>
      <ul className="list-disc text-sm mt-1 pl-6 text-gray-700 space-y-2">
        
        <li>48’ & 53’ Flatbeds</li>
        <li>Step Decks (Standard & Extendable)</li>
        <li>Double Drops & RGNs</li>
        <li>Multi-Axle Trailers for Overweight Loads</li>
        <li>Power Units for Power Only Operations</li>
      </ul>
	  </AnimateViewAppear>
      </div>
    
    </div>
    
  <section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
	<div className="w-full max-w-[1160px] mx-auto flex flex-col items-center">
		{/* Section Heading using ContentBlock */}
		<AnimateViewAppear effect="fade-up" translate={20}>
			<ContentBlock
				headingLines={["Service Add-ons"]}
				align="center"
				spacingTop="mt-0"
				spacingBottom="mb-10"
			/>
		</AnimateViewAppear>

		{/* Feature Cards Grid */}
		<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
			{highlightsData3.map((item, index) => (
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
</section>

<hr className=" border-gray-300" />
<section className="w-full bg-white py-16 px-4">
  <div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">

    {/* Left side: Image */}
    <div className="flex-1">
      <img
        src="/images/freight5.webp"
        alt="heavy construction equipment on flatbed for delivery"
        className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
      />
    </div>

    {/* Right side: Text Content */}
    <div className="flex-1 flex flex-col justify-center">
      <ContentBlock
        listItems={["WHY RouteEngine DYNAMICS"]}
        headingLines={["Why Choose RouteEngine Dynamics Inc for Flatbed & Step Deck RouteEngine"]}
        description="We combine reliability, expertise, and communication to deliver on-time performance every time.
                     RouteEngine Dynamics Inc is built on precision — and whether your load is 5,000 or 50,000 pounds, it receives the same expert handling."
        buttons={[
						{
							label: "Request a Flatbed Quote",
							variant: "green",
							onClick: () => alert("Know More clicked"),
						},
					]}
        align="left"
        spacingTop="mt-0"
        spacingBottom="mb-6"
		
      /> 
    </div>
  </div>
  <section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
	<div className="w-full max-w-[1160px] mx-auto flex flex-col items-center">
		{/* Section Heading using ContentBlock */}
		<AnimateViewAppear effect="fade-up" translate={20}>
			<ContentBlock
				headingLines={["Service Highlights"]}
				align="center"
				spacingTop="mt-0"
				spacingBottom="mb-10"
			/>
		</AnimateViewAppear>

		{/* Feature Cards Grid */}
		<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
			{highlightsData4.map((item, index) => (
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
</section>

<hr className=" border-gray-300" />
			<VideoHeroSection
				variant="banner"
				imageSrc="/images/sunset.jpg"
				useVideo={false}
				titleLines={["Need Flatbed, Step Deck, or Power Only Capacity?"]}
				subtitle="Get a fast, reliable quote today — our specialists will find the best carrier and equipment for your RouteEngine within 24 hours.
"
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
