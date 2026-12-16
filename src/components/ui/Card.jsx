import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Button from "./Button";

const LazyVideo = lazy(() => import("../shared/LazyVideo"));

const Card = ({ src, title, description, titleButton, href, delay = 4 }) => {
	const cardRef = useRef(null);
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const el = cardRef.current;
		if (!el) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setIsVisible(true);
					observer.unobserve(el); // animate once on scroll into view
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
			className={`relative size-full overflow-hidden transition-all duration-700 ease-out ${
				isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-[0.98]"
			}`}
		>
			<Suspense
				fallback={
					<div className="absolute inset-0 flex items-center justify-center z-20">
						<div className="flex space-x-2">
							<div className="w-3 h-3 bg-gray-300 rounded-full animate-bounce" />
							<div className="w-3 h-3 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.3s]" />
							<div className="w-3 h-3 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.6s]" />
						</div>
					</div>
				}
			>
				<LazyVideo src={src} loop muted autoPlay playsInline preload="metadata" className="absolute left-0 top-0 size-full object-cover object-center" />
			</Suspense>

			<div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50">
				<div>
					<h1 className="bento-title special-font">{title}</h1>
					{description && <p className="mt-3 max-w-64 text-xs md:text-base">{description}</p>}
				</div>
				{titleButton && href && <Button title={titleButton} containerClass="!bg-yellow-300 flex-center gap-1" href={href} />}
			</div>
		</div>
	);
};

export default Card;
