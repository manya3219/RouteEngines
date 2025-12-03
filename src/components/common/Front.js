"use client";

import React, { Component } from "react";
import Button from "./Button";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";

const AnimateViewAppear = dynamic(
	() => import("@/components/animation/AnimateViewAppear"),
	{ ssr: false }
);

class VideoHeroSection extends Component {
	render() {
		const {
			videoSrc,
			imageSrc,
			useVideo = true,
			videoOverlayBlur = 0,
			videoOverlayOpacity = 0.7,
			headerLabel,
			showHeaderLine = true,
			headerLineWidth = 70,
			headerLineOpacity = 1,
			headerLineColor = "white",
			titleLines = [],
			subtitle,
			paragraph,
			buttons = [],
			companyLogos = [],
			className = "",
			companySectionText = "",
			showCompanySection = true,
			companyLogoWrapperClassName = "",
			companyLogoClassName = "",
			variant = "default",
		} = this.props;

		const variants = {
			default: {
				section: `bg-white flex flex-col items-center ${className}`,
				container: "w-full overflow-hidden",
				heroWrapper:
					"relative w-full h-[90vh] flex items-center justify-center",
				contentWrapper:
					"relative container mx-auto z-10 flex flex-col justify-center",
				title:
					"text-white text-[28px] sm:text-[38px] md:text-[50px] lg:text-[50px] font-extrabold leading-tight tracking-normal mb-4",
				subtitle:
					"text-white text-sm sm:text-lg md:text-xl max-w-2xl",
				paragraph:
					"text-white/90 text-xs sm:text-base leading-relaxed max-w-2xl mb-6 sm:mb-8",
				overlay: "absolute inset-0",
			},

			banner: {
				section: `w-full bg-white ${className}`, 
				container:
					"w-full max-w-[1440px] rounded-[16px] mx-auto px-4 sm:px-6 lg:px-8",
				heroWrapper:
					"relative rounded-2xl overflow-hidden w-full min-h-[360px] sm:min-h-[460px] md:min-h-[520px] flex items-center mb-4", // reduced height + margin
				contentWrapper:
					"relative z-10 px-4 sm:px-8 md:px-14 py-12 sm:py-14 flex flex-col max-w-full sm:max-w-[900px]",
				title:
					"text-white font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight drop-shadow-lg mb-5",
				subtitle:
					"text-white text-sm sm:text-base md:text-lg mb-4 drop-shadow max-w-[780px]",
				paragraph:
					"text-white/85 text-sm sm:text-base leading-relaxed mb-6 max-w-[770px]",
				overlay:
					"absolute inset-0 bg-gradient-to-r from-black/70 to-transparent rounded-2xl",
			},
		};

		const active = variants[variant] || variants.default;

		const baseDelay = 520;
		const titleDelay = baseDelay + 100;
		const subtitleDelay = baseDelay + 200;
		const paragraphDelay = baseDelay + 300;
		const buttonDelay = baseDelay + 400;

		return (
			<section className={active.section}>
				<div className={active.container}>
					<div className={active.heroWrapper}>
						{useVideo && videoSrc ? (
							<video
								autoPlay
								muted
								loop
								playsInline
								className="absolute inset-0 w-full h-full object-cover"
								style={{
									filter: `blur(${videoOverlayBlur}px)`,
									opacity: videoOverlayOpacity,
								}}
							>
								<source src={videoSrc} type="video/mp4" />
							</video>
						) : (
							imageSrc && (
								<div
									style={{ backgroundImage: `url(${imageSrc})` }}
									className="absolute top-0 left-0 w-full h-full bg-cover bg-center"
								></div>
							)
						)}

						{active.overlay && <div className={active.overlay} />}

						<div className={active.contentWrapper}>
							{showHeaderLine && headerLabel && (
								<AnimateViewAppear effect="fade-up" delay={baseDelay}>
									<div className="flex items-center gap-3 mb-2">
										<div
											className="h-px"
											style={{
												width: headerLineWidth,
												backgroundColor: headerLineColor,
												opacity: headerLineOpacity,
											}}
										/>
										<span className="text-white text-sm sm:text-base font-medium">
											{headerLabel}
										</span>
									</div>
								</AnimateViewAppear>
							)}

							{titleLines?.length > 0 && (
								<AnimateViewAppear effect="fade-up" delay={titleDelay}>
									<h1 className={active.title}>
										{titleLines.map((line, idx) => (
											<React.Fragment key={idx}>
												{line}
												<br />
											</React.Fragment>
										))}
									</h1>
								</AnimateViewAppear>
							)}

							{subtitle && (
								<AnimateViewAppear effect="fade-up" delay={subtitleDelay}>
									<div className="py-3 border-l-4 border-white mb-6 pl-5">
										<p className={active.subtitle}>{subtitle}</p>
									</div>
								</AnimateViewAppear>
							)}

							{paragraph && (
								<AnimateViewAppear effect="fade-up" delay={paragraphDelay}>
									<p className={active.paragraph}>{paragraph}</p>
								</AnimateViewAppear>
							)}

							{buttons?.length > 0 && (
								<AnimateViewAppear effect="fade-up" delay={buttonDelay}>
									<div className="flex flex-wrap gap-3 sm:gap-4">
										{buttons.map(
											(
												{ label, variant, onClick, className: btnClass },
												idx
											) => (
												<Button
													key={idx}
													variant={variant}
													className={`gap-2 ${btnClass || ""}`}
													onClick={onClick}
													rounded="full"
												>
													{label} <ArrowRight size={16} />
												</Button>
											)
										)}
									</div>
								</AnimateViewAppear>
							)}
						</div>
					</div>
				</div>

				{showCompanySection && companyLogos?.length > 0 && (
					<div
						className={`w-full max-w-[1440px] bg-white rounded-b-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 ${companyLogoWrapperClassName}`}
					>
						{companySectionText && (
							<p className="text-center text-gray-600 text-xs sm:text-sm md:text-base mb-6">
								{companySectionText}
							</p>
						)}

						<div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 md:gap-12">
							{companyLogos.map(({ src, alt }, idx) => (
								<img
									key={idx}
									src={src}
									alt={alt}
									className={`h-5 sm:h-6 md:h-7 object-contain ${companyLogoClassName}`}
								/>
							))}
						</div>
					</div>
				)}
			</section>
		);
	}
}

export default VideoHeroSection;
