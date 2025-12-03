"use client";

import React, { Component } from "react";
import Link from "next/link";
import { Menu, X, ChevronRight } from "lucide-react";
import dynamic from "next/dynamic";

const AnimateViewAppear = dynamic(
	() => import("@/components/animation/AnimateViewAppear"),
	{ ssr: false }
);

class Header extends Component{

	constructor(props) {
	
		super(props);
	
		this.state = {
			links: [
				{ page: "homepage", label: "Home", link: "/", seperator: true},
				{ page: "about", label: "About", link: "/about", seperator: true},
				{ page: "how-it-works", label: "How It Works", link: "/how-it-works", seperator: true},
				{ page: "solutions", label: "Solutions", link: "/solutions", seperator: true},
				{ page: "features", label: "Features", link: "/features", seperator: true},
				{ page: "resources", label: "Resources", link: "/resources", seperator: false},
			],
			mobileMenuOpen: false,
		};
	}

	toggleMobileMenu = () => {
		this.setState({ mobileMenuOpen: !this.state.mobileMenuOpen });
	};

	render() {
		const { mobileMenuOpen } = this.state;

		return (
			<header className="z-50">

				<div className="header-container">
					<div className="container mx-auto flex items-center justify-between px-4 md:px-0 relative overflow-hidden">
						<AnimateViewAppear delay={100} duration={300} y={10}>
							<h1>RouteEngine</h1>
						</AnimateViewAppear>

						<div className="flex items-center">

							{/* Desktop Navigation */}
							<nav className="hidden md:flex gap-6 lg:gap-6 text-gray-800 relative">
								
								{this.state.links.map((_link, index) => (
									
									<React.Fragment key={`nav_${index}`}>
										
										<AnimateViewAppear
											delay={150 * (index + 1)}
											duration={150}
											y={10}
										>
											<Link href={_link.link} className={`text-white hover:text-white hover:underline hover:underline-offset-10 transition text-sm font-bold ${this.props.active_page === _link.page ? "underline underline-offset-10" : ""}`}>
												{_link.label}
											</Link>
										</AnimateViewAppear>

										{_link.seperator &&
											
											<AnimateViewAppear
												delay={200 * (index + 1)}
												duration={150}
												y={10}
											>
												<span className="text-white">-</span>
											</AnimateViewAppear>
										}
									</React.Fragment>
								))}
							</nav>

							{/* Desktop Buttons */}
							<AnimateViewAppear delay={900} duration={900} y={10}>
								<div className="hidden md:flex gap-2 lg:gap-3 items-center ml-9">
									<Link href="/contact" className="bg-white hover:bg-blue-600 text-blue-900 hover:text-white rounded-full px-4 lg:px-6 py-2 font-semibold transition flex items-center">
										<span>Contact Us</span>
										<ChevronRight size={20} className="ml-3" />
									</Link>
								</div>
							</AnimateViewAppear>
						</div>

						{/* Mobile Menu Button */}
						<div className="md:hidden flex items-center">
							<button onClick={this.toggleMobileMenu}>
								{mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
							</button>
						</div>
					</div>
				</div>

				{/* Mobile Menu */}
				{mobileMenuOpen && (
					<div className="md:hidden bg-white w-full border-t border-gray-100 shadow-md">
						<nav className="flex flex-col gap-2 p-4 text-gray-800 font-medium">
							{this.state.links.map((_link, index) => (
								<Link
									key={`mobile_${index}`}
									href={_link.link}
									className={`py-2 px-2 rounded hover:bg-gray-50 block ${
										this.props.active_page === _link.page
											? "text-blue-700"
											: ""
									}`}
									onClick={this.toggleMobileMenu}
								>
									{_link.label}
								</Link>
							))}

							<div className="flex flex-col gap-2 mt-4">

								<Link href="/contact" onClick={this.toggleMobileMenu}>
									<button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-full py-2 font-semibold mt-1 flex items-center justify-center">
										<span>Contact Us</span>
										<ChevronRight size={20} className="ml-3" />
									</button>
								</Link>
							</div>
						</nav>
					</div>
				)}
			</header>
		);
	}
}

export default Header;
