import { useEffect, useRef, useState } from "react";

const SmallCard = ({ src, delay = 2 }) => {
	const [isVideoReady, setIsVideoReady] = useState(false);
	const [isVisible, setIsVisible] = useState(false);
	const cardRef = useRef(null);

	const handleCanPlay = () => {
		setIsVideoReady(true);
	};

	useEffect(() => {
		const el = cardRef.current;
		if (!el) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setIsVisible(true);
					observer.unobserve(el);
				}
			},
			{ threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
		);

		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	return (
		<div
			ref={cardRef}
			style={{ transitionDelay: `${delay}ms` }}
			className={`bento-tilt_2 overflow-hidden transition-all duration-700 ease-out ${
				isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-[0.98]"
			}`}
		>
			{!isVideoReady && (
				<div className="absolute inset-0 flex items-center justify-center z-20">
					<div className="flex space-x-2">
						<div className="w-3 h-3 bg-gray-300 rounded-full animate-bounce" />
						<div className="w-3 h-3 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.3s]" />
						<div className="w-3 h-3 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.6s]" />
					</div>
				</div>
			)}
			<video
				src={src}
				loop
				muted
				autoPlay
				preload="metadata"
				onCanPlay={handleCanPlay}
				playsInline
				style={{ pointerEvents: "none" }}
				className="size-full object-cover object-center"
			/>
		</div>
	);
};

export default SmallCard;
