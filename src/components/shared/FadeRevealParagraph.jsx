import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FadeRevealParagraph({ paragraphs = [], highlights = [], highlightColor = "#ff0000", className = "" }) {
	const containerRef = useRef(null);

	useEffect(() => {
		if (!containerRef.current || paragraphs.length === 0) return;

		const words = containerRef.current.querySelectorAll(".reveal-word");

		const ctx = gsap.context(() => {
			gsap.fromTo(
				words,
				{ opacity: 0.32 },
				{
					opacity: 1,
					stagger: 0.015,
					ease: "none",
					scrollTrigger: {
						trigger: containerRef.current,
						start: "top 85%",
						end: "bottom 55%",
						scrub: true
					}
				}
			);
		}, containerRef);

		return () => ctx.revert();
	}, [paragraphs]);

	const shouldHighlight = (word) => {
		const cleanWord = word
			.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()“”"'-]/g, "")
			.toLowerCase()
			.trim();
		if (!cleanWord) return false;

		return highlights.some((h) => {
			const cleanH = h.toLowerCase().trim();
			return cleanH && (cleanWord === cleanH || cleanWord.includes(cleanH));
		});
	};

	return (
		<div ref={containerRef} className={`w-full max-w-prose mx-auto ${className}`}>
			{paragraphs.map((paraText, paraIdx) => {
				const normalizedText = paraText.trim().replace(/\s+/g, " ");
				const words = normalizedText.split(" ");

				return (
					<p key={paraIdx} className="text-sm sm:text-base leading-relaxed md:leading-relaxed mb-6 last:mb-0">
						{words.map((word, wordIdx) => {
							const isHighlighted = shouldHighlight(word);

							return (
								<React.Fragment key={wordIdx}>
									<span className="reveal-word inline opacity-[0.32]" style={{ color: isHighlighted ? highlightColor : undefined }}>
										{word}
									</span>
									{wordIdx < words.length - 1 && " "}
								</React.Fragment>
							);
						})}
					</p>
				);
			})}
		</div>
	);
}
