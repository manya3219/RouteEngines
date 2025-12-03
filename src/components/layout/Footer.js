"use client";

import React, { Component } from "react";
import Link from "next/link";
import { Mail, Phone, MessageCircle } from "lucide-react";

class Footer extends Component {
	constructor(props) {
		super(props);
		this.state = {
			links: [
				{ page: "about", label: "About", link: "/about", seperator: true },
				{ page: "how-it-works", label: "How It Works", link: "/how-it-works", seperator: true },
				{ page: "solutions", label: "Solutions", link: "/solutions", seperator: true },
				{ page: "features", label: "Features", link: "/features", seperator: true },
				{ page: "resources", label: "Resources", link: "/resources", seperator: false },
			],
		};
	}

	render() {
		return (
			<footer className="w-full bg-blue-600 text-white pt-12 pb-8">
				<div className="container mx-auto px-5">
					
					{/* Main Footer Grid */}
					<div className="grid grid-cols-1 md:grid-cols-12 gap-10">
						
						{/* Left Section */}
						<div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
							<h5>RouteEngines</h5>

							<div className="mt-8">
								<strong className="italic text-lg sm:text-xl font-medium opacity-80 block">
									Built to Move the Unmovable.
								</strong>

								<p className="text-sm mt-5 leading-snug tracking-normal opacity-70 max-w-lg">
									{`At Freight Dynamics Inc, we do more than move freight — we engineer logistics solutions for the loads that others can’t handle. Our experienced team of brokers and dispatchers partners with certified heavy haul carriers nationwide to move over-dimensional and overweight cargo safely and efficiently. Every project we take on — whether it’s a one-time superload or recurring industrial shipments — receives the same level of care, planning, and attention to detail that defines our reputation.`}
								</p>
							</div>
						</div>

						{/* Right Section */}
						<div className="md:col-span-7 pt-4 md:pt-9 md:pl-9">
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-9">
								
								{/* Links Column */}
								<div className="pt-4 md:pt-9 text-center sm:text-left">
									<strong className="text-base sm:text-lg">Important Links</strong>

									<ul className="mt-5">
										{this.state.links.map((_link, index) => (
											<li className="mb-3 sm:mb-4" key={`footer_link_${index}`}>
												<Link
													href={_link.link}
													className="text-sm group inline-flex items-center justify-center sm:justify-start"
												>
													<span>-</span>
													<span className="ml-3 transition group-hover:underline group-hover:underline-offset-4">
														{_link.label}
													</span>
												</Link>
											</li>
										))}
									</ul>
								</div>

								{/* Address Column */}
								<div className="pt-4 md:pt-9 text-center sm:text-left">
									<strong className="text-base sm:text-lg">Address</strong>

									<p className="text-sm leading-relaxed mb-4 mt-5">
										*****,haryana, India - *****
									</p>

									<div className="flex flex-col gap-3 text-sm items-center sm:items-start">
										<div className="flex items-center gap-2">
											<Mail size={16} className="text-white opacity-90" />
											<span>Manya****.com</span>
										</div>
										<div className="flex items-center gap-2">
											<Phone size={16} className="text-white opacity-90" />
											<span>(Add phone later)</span>
										</div>
										<div className="flex items-center gap-2">
											<MessageCircle size={16} className="text-white opacity-90" />
											<span>WhatsApp Chat (Add number later)</span>
										</div>
									</div>
								</div>

							</div>
						</div>
					</div>
				</div>

				<div className="mt-10 border-t border-blue-400 pt-4 text-center text-xs text-blue-100">
					© 2025 Manya Yadav. All Rights Reserved.
				</div>
			</footer>
		);
	}
}

export default Footer;