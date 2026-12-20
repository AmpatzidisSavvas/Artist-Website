import ArticleLinkBlock from "../components/shared/ArticleLinkBlock";
import AnimatedTitle from "../components/shared/AnimatedTitle";
import { useEffect, useRef, useState } from "react";

const News = ({ delay = 4 }) => {
	const cardRef = useRef(null);
	const [isVisible, setIsVisible] = useState(false);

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
		<section id="news" className="bg-black">
			<div className="px-5 py-10">
				<AnimatedTitle title="News" containerClass="mt-5 !text-yellow-300 text-center" />
			</div>
			<div
				ref={cardRef}
				style={{ transitionDelay: `${delay}ms` }}
				className={`relative size-full overflow-hidden transition-all duration-700 ease-out ${
					isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-[0.98]"
				}`}
			>
				<div className="container mx-auto px-3 md:px-10">
					<ArticleLinkBlock />
				</div>
			</div>
		</section>
	);
};

export default News;
