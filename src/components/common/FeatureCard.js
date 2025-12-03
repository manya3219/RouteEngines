"use client";

import React, { Component } from "react";
import { ArrowRight } from "lucide-react";

import dynamic from "next/dynamic";

const AnimateViewAppear = dynamic(
	() => import("@/components/animation/AnimateViewAppear"),
	{ ssr: false }
);

class FeatureCard extends Component {
	renderImage = () => {
		const { imageSrc, altText, imageClass } = this.props;
		return (
			<img
				src={imageSrc}
				alt={altText}
				className={imageClass || "w-16 h-16 mb-3"}
			/>
		);
	};

	renderTitle = () => {
		const { title, titleClass } = this.props;
		return (
			<h3
				className={`font-bold text-md text-[#222] text-[14px] mb-2 text-center ${
					titleClass || ""
				}`}
			>
				{title}
			</h3>
		);
	};

	renderDescription = () => {
		const { description, descriptionClass } = this.props;
		return (
			<p
				className={`text-gray-600 text-[12px] text-center mb-4 ${
					descriptionClass || ""
				}`}
			>
				{description}
			</p>
		);
	};

	renderLink = () => {
		const { showLink, linkUrl, linkLabel, linkClass } = this.props;
		if (!showLink) return null;

		return (
			<a
				href={linkUrl || "#"}
				className={`text-blue-600 font-semibold flex items-center gap-1 hover:underline ${
					linkClass || ""
				}`}
			>
				<ArrowRight size={16} /> {linkLabel || "Read More"}
			</a>
		);
	};

	render() {
		const { className, style } = this.props;

		return (
			<AnimateViewAppear delay={500}>
				<div
					className={`bg-gray-100 rounded-xl shadow-sm p-8 flex flex-col items-center ${
						className || ""
					}`}
					style={style}
				>
					{this.renderImage()}
					{this.renderTitle()}
					{this.renderDescription()}
					{this.renderLink()}
				</div>
			</AnimateViewAppear>
		);
	}
}

export default FeatureCard;
