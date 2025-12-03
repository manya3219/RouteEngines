"use client";

import React from "react";

const MissionQuoteBlock = ({ quote, author }) => {
	return (
		<div className="bg-white border-l-4 border-green-600 p-6 rounded-lg shadow-sm mt-4">
			<p className="italic text-gray-700 text-lg mb-2">“{quote}”</p>
			{author && <p className="text-gray-500 font-medium">— {author}</p>}
		</div>
	);
};

export default MissionQuoteBlock;
