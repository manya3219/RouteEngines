"use client";
import {Clock,MapPin,Package,ShieldCheck } from "lucide-react";
import FeatureCard from "@/components/common/FeatureCard";
import MissionQuoteBlock from "@/components/common/MissionQuoteBlock";
import VideoHeroSection from "@/components/common/Front";
import ContentBlock from "@/components/common/ContentBlock";;
import dynamic from "next/dynamic";

const AnimateViewAppear = dynamic(
	() => import("@/components/animation/AnimateViewAppear"),
	{ ssr: false }
);

export default function ResourcePage() {

	const featuresList = [
		{
			imageSrc: "/images/eye.jpg",
			title: "",
			description:
				" Nationwide Flatbed Capacity",
			className:
				"flex flex-col bg-gray-100 rounded-3xl shadow-lg items-start h-auto min-w-[220px] max-w-[290px]",
			imageClass: "mb-10 w-16 h-16 rounded-md",
			titleClass: "font-bold text-lg mb-2 text-black text-left",
			descriptionClass: "text-gray-700 text-sm mb-3 text-left",
			showLink: false,
		},
		{
			imageSrc: "/images/blue.jpg",
			title: "",
			description:
				"Secure Load Strapping & Tarping",
			className:
				"flex flex-col bg-gray-100 rounded-3xl shadow-lg items-start h-auto min-w-[220px] max-w-[290px]",
			imageClass: "mb-10 w-16 h-16 rounded-md",
			titleClass: "font-bold text-lg mb-2 text-black text-left",
			descriptionClass: "text-gray-700 text-sm mb-3 text-left",
			showLink: false,
		},
		{
			imageSrc: "/images/blue1.jpg",
			title: "",
			description:
				" Experienced Carriers with Clean Safety Records",
			className:
				"flex flex-col bg-gray-100 rounded-3xl shadow-lg items-start h-auto min-w-[220px] max-w-[290px]",
			imageClass: "mb-10 w-16 h-16 rounded-md",
			titleClass: "font-bold text-lg mb-2 text-black text-left",
			descriptionClass: "text-gray-700 text-sm mb-3 text-left",
			showLink: false,
		},
		{
			imageSrc: "/images/blue2.jpg",
			title: "",
			description:
				" Fast Turnaround & Reliable ETAs",
			className:
				"flex flex-col bg-gray-100 rounded-3xl shadow-lg items-start h-auto min-w-[220px] max-w-[290px]",
			imageClass: "mb-10 w-16 h-16 rounded-md",
			titleClass: "font-bold text-lg mb-2 text-black text-left",
			descriptionClass: "text-gray-700 text-sm mb-3 text-left",
			showLink: false,
		},
			
	];

    const highlightsData = [
	{
		imageSrc: "/images/permit-icon.png",
		altText: "Permit Coordination Icon",
		title: "Experience You Can Count On",
        description:
				"Decades of combined experience in heavy haul & oversize transport.",
		
	},
	{
		imageSrc: "/images/schedule-icon.png",
		altText: "Delivery Scheduling Icon",
		title: "Nationwide Network",
        description:
				" Access to certified carriers and specialized equipment across the India",
		
	},
	{
		imageSrc: "/images/loading-icon.png",
		altText: "Secure Loading Icon",
		title: "24/7 Dispatch",
         description:" Around-the-clock communication, tracking, and support."
	},
	{
		imageSrc: "/images/support-icon.png",
		altText: "24/7 Job Site Support Icon",
		title: "Permit Expertise",
        description:"Full coordination for oversize and overweight load permits."
	},
    {
		imageSrc: "/images/support-icon.png",
		altText: "24/7 Job Site Support Icon",
		title: "Safety First",
        description:"Strict compliance with DOT, FMCSA, and escort regulations."
	},
];


  const steps = [
    {
      id: 1,
      title: "Understand Your RouteEngine",
      description:
        "We analyze load details, dimensions, and weight to design the best transport plan.",
    },
    {
      id: 2,
      title: "Plan the Route",
      description:
        "We identify safe and compliant routes across states, bridges, and height restrictions.",
    },
    {
      id: 3,
      title: "Handle the Paperwork",
      description:
        "From oversize permits to escort scheduling — we take care of it all.",
    },
    {
      id: 4,
      title: "Execute with Confidence",
      description:
        "Your shipment moves on-time with constant visibility and updates.",
    },
    {
      id: 5,
      title: "Deliver Safely & On Schedule",
      description:
        "Our drivers and partners meet strict standards for safety and punctuality.",
    },
  ];

	return (
		<>
			<section>
        <AnimateViewAppear effect="fade-up" translate={20}>
          <VideoHeroSection
            variant="default"
            imageSrc="/images/banners/resources-banner.webp"
            useVideo={false}
            showHeaderLine={false}
            titleLines={["Why Choose RouteEngine Dynamics Inc"]}
            subtitle="Built to Move the Unmovable — and trusted by shippers nationwide."
            paragraph="At RouteEngine Dynamics Inc, we’re not just brokers — we’re problem solvers, planners, and partners.
                      From superloads to power-only hauls, our clients choose us because we combine precision, reliability, and communication to move RouteEngine that others can’t.
                      We’ve built our reputation on one thing: delivering results without excuses.					"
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
            <section className="w-full bg-white py-16 px-4 flex flex-col items-center">
              <div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">
                   <div className="flex-1">
                      <img
                         src="/images/why1.jpg"
                         alt="heavy construction equipment on flatbed for delivery"
                         className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
                       />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                        <ContentBlock
                           listItems={["OUR DIFFERENCE"]}
                           headingLines={["What Sets RouteEngine Dynamics Apart"]}
                           description="We understand that heavy haul logistics is about more than just trucks and trailers — it’s about trust, timing, and technical precision.
                                        That’s why RouteEngine Dynamics Inc brings together deep expertise, technology, and a carrier network built for complex projects across all 28 contiguous states."
                           align="left"
                           spacingTop="mt-0"
                           spacingBottom="mb-6"
                         />
                     </div>
               </div>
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
         </section>
	     <hr className=" border-gray-300" />		
         <section className="w-full bg-white py-16 px-4 flex flex-col items-center">
           <div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">
              <div className="flex-1">
                 <img
                   src="/images/why2.avif"
                   alt="heavy construction equipment on flatbed for delivery"
                   className="w-full h-[260px] sm:h-[400px] md:h-[350px] rounded-xl shadow-lg object-cover object-center"
                 />
               </div>
               <div className="flex-1 flex flex-col justify-center">
                 <ContentBlock
                    listItems={["OUR APPROACH"]}
                    headingLines={["Our Approach to Every Shipment"]}
                    description="Every load is unique — and we treat it that way.
                                At RouteEngine Dynamics Inc, we take a hands-on approach from start to finish, combining proactive communication with technical precision to guarantee smooth delivery."
                    align="left"
                    spacingTop="mt-0"
                    spacingBottom="mb-6"
                 />
                </div>
            </div>
           <AnimateViewAppear delay={700}>
              <section className=" py-16">
                <div className="max-w-5xl mx-auto px-6 text-center">
                  <h2 className="text-3xl font-semibold text-gray-800 mb-10">
                    How We Work
                  </h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                   {steps.map((step) => (
                     <div
                      key={step.id}
                      className="bg-white shadow-md rounded-lg p-6 text-left hover:shadow-lg transition duration-300"
                      >
                     <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white font-bold mb-4">
                      {step.id}
                     </div>
                      <h3 className="text-xl font-medium text-gray-800 mb-2">
                      {step.title}
                       </h3>
                      <p className="text-gray-600">{step.description}</p>
                   </div>
                   ))}
                 </div>
               </div>
           </section>
	          </AnimateViewAppear>
          </section>
		  <hr className=" border-gray-300" />
          <section className="w-full bg-white py-16 px-4 flex flex-col items-center">
            <div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">
              <div className="flex-1">
                <img
                   src="/images/why3.jpg"
                   alt="heavy construction equipment on flatbed for delivery"
                  className="w-full h-[260px] sm:h-[350px] md:h-[400px] rounded-xl shadow-lg object-cover object-center"
                />
               </div>
               <div className="flex-1 flex flex-col justify-center">
                 <ContentBlock
                    listItems={[" SAFETY & COMPLIANCE"]}
                    headingLines={["Safety That Never Takes a Back Seat"]}
                    description="Heavy haul logistics requires expertise and precision — one mistake in compliance can cost time and money.
                    At RouteEngine Dynamics Inc, safety and compliance are the backbone of every move.
                     We ensure every shipment meets or exceeds DOT and FMCSA regulations, and every carrier we work with is fully vetted, insured, and trained in securement for heavy and over-dimensional loads."
                    align="left"
                    spacingTop="mt-0"
                    spacingBottom="mb-6"
                 />
               </div>
            </div>
          <section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
	        <div className="w-full max-w-[1160px] mx-auto flex flex-col items-center">
		        <AnimateViewAppear effect="fade-up" translate={20}>
			     <ContentBlock
				    headingLines={["Safety Focus Highlights"]}
				    align="center"
				    spacingTop="mt-0"
			     	spacingBottom="mb-10"
			    />
		       </AnimateViewAppear>
		   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
			  {featuresList.map((item, index) => (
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
           <div className="flex-1">
             <img
               src="/images/why4.webp"
               alt="heavy construction equipment on flatbed for delivery"
               className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
              />
           </div>
           <div className="flex-1 flex flex-col justify-center">
             <ContentBlock
                 listItems={["TECHNOLOGY & TRACKING"]}
                  headingLines={["Visibility That Builds Confidence"]}
                 description="You shouldn’t have to wonder where your RouteEngine is — and with RouteEngine Dynamics Inc, you won’t.
                              Our real-time dispatch and tracking system keeps you updated from pickup to delivery, offering full transparency and instant communication throughout the journey."
                 align="left"
                 spacingTop="mt-0"
                 spacingBottom="mb-6"
             />
           <AnimateViewAppear delay={700}>
            <h3 className="font-bold">Features Include:</h3>
              <ul className="list-disc text-sm mt-1 pl-6 text-gray-700 space-y-2">
                <li>Live GPS Tracking</li>
                <li>24/7 Dispatcher Communication</li>
                <li>Instant Status Notifications</li>
                <li>Route Updates in Real Time</li>
                <li>Delivery Confirmation Reports</li>
             </ul>
            </AnimateViewAppear>
           </div>
         </div>
        </section>
        <hr className=" border-gray-300" />
        <section className="w-full bg-white py-16 px-4">
           <div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">
             <div className="flex-1">
              <img
               src="/images/why5.webp"
               alt="heavy construction equipment on flatbed for delivery"
               className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
              />
             </div>
             <div className="flex-1 flex flex-col justify-center">
               <ContentBlock
                   listItems={["CUSTOMER EXPERIENCE"]}
                    headingLines={["Driven by Service, Defined by Results"]}
                     description="At RouteEngine Dynamics Inc, we believe every client deserves personalized attention and proactive communication.
                     We’re known for fast response times, clear pricing, and consistent performance — no hidden surprises, no last-minute issues.
                     Whether you’re shipping one load or managing a full-scale project, we treat your RouteEngine like it’s our own.
"
                     align="left"
                      spacingTop="mt-0"
                     spacingBottom="mb-6"
                />
                <AnimateViewAppear delay={700}>
                <MissionQuoteBlock
	             quote="Built to Move the Unmovable isn’t just our tagline — it’s our mindset."
	             author="The RouteEngine Dynamics Team"
	            />
                </AnimateViewAppear>
              </div>
            </div>
            </section>
            <hr className=" border-gray-300" />
            <section className="w-full bg-white py-16 px-4">
              <div className="w-full max-w-[1160px] mx-auto flex flex-col md:flex-row gap-12">
                <div className="flex-1">
                 <img
                    src="/images/why6.png"
                    alt="heavy construction equipment on flatbed for delivery"
                    className="w-full h-[260px] sm:h-[400px] md:h-[480px] rounded-xl shadow-lg object-cover object-center"
                  />
                 </div>
                <div className="flex-1 flex flex-col justify-center">
                    <ContentBlock
                       listItems={["CLIENT TRUST & RELIABILITY"]}
                       headingLines={["Trusted by Clients Nationwide"]}
                       description="Our reputation is built on long-term partnerships with shippers, manufacturers, and contractors across multiple industries.
                       We earn that trust through reliability, consistency, and results — every single time."
        
                       align="left"
                       spacingTop="mt-0"
                       spacingBottom="mb-6"
                    />
	                 <AnimateViewAppear delay={700}>
                        <div className="text-gray-700 text-sm sm:text-base space-y-5">
                          <div>
                             <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                Mini Stats (Visual Idea):
                            </h3>
                        <div className="flex items-start gap-2">
                          <MapPin className="text-green-600 w-5 h-5 mt-1 shrink-0" />
                         <div>
                          <p>28 States Covered Nationwide</p>
                         </div>
                       </div>
				       <div className="flex items-start gap-2">
                          <Package className="text-green-600 w-5 h-5 mt-1 shrink-0" />
                       <div>
                        <p>10,000+ Loads Moved Safely</p>
                       </div>
                    </div>
				   <div className="flex items-start gap-2">
                       <Clock className="text-green-600 w-5 h-5 mt-1 shrink-0" />
                   <div>
                        <p>24/7 Active Dispatch Support</p>
                   </div>
                  </div>
				  <div className="flex items-start gap-2">
                       <ShieldCheck className="text-green-600 w-5 h-5 mt-1 shrink-0" />
                  <div>
                        <p>100% Licensed, Bonded, and Insured</p>
                  </div>
                   </div>
				
              </div>
			  </div>
			  </AnimateViewAppear>
           </div>
	      </div>
        </section>
        <hr className=" border-gray-300" />
               <VideoHeroSection
				variant="banner"
				imageSrc="/images/sunset.jpg"
				useVideo={false}
				titleLines={["Ready to Experience the RouteEngine Dynamics Difference?"]}
				subtitle="Let’s get your heavy haul project moving. Our team is ready 24/7 to plan, quote, and execute your shipment with precision."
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
