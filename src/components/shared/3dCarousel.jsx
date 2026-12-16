import { useEffect, useRef, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleArrowLeft, faCircleArrowRight } from "@fortawesome/free-solid-svg-icons";

const ThreeDCarousel = ({ slides, delay = 4 }) => {
	const sectionRef = useRef(null);
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const el = sectionRef.current;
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

	const [sliderRef, instanceRef] = useKeenSlider({
		loop: true,
		mode: "snap",
		rubberband: true,

		// MOBILE
		slides: {
			perView: 1.15,
			spacing: 14
		},

		// TABLET
		breakpoints: {
			"(min-width: 768px)": {
				slides: {
					perView: 1,
					spacing: 24
				}
			}
		}
	});

	const handlePrev = (e) => {
		e.stopPropagation();
		instanceRef.current?.prev();
	};

	const handleNext = (e) => {
		e.stopPropagation();
		instanceRef.current?.next();
	};

	return (
		<section
			ref={sectionRef}
			style={{ transitionDelay: `${delay}ms` }}
			className={`relative w-full max-w-[1920px] mx-auto my-10 transition-all duration-700 ease-out ${
				isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-[0.98]"
			}`}
		>
			{/* Left control */}
			<div className="hidden sm:block absolute top-1/2 left-3 z-20 -translate-y-1/2">
				<button onClick={handlePrev} className="transition hover:scale-110 active:scale-95">
					<FontAwesomeIcon icon={faCircleArrowLeft} size="2x" className="text-white bg-black/40 rounded-full backdrop-blur-sm" />
				</button>
			</div>

			{/* Right control */}
			<div className="hidden sm:block absolute top-1/2 right-3 z-20 -translate-y-1/2">
				<button onClick={handleNext} className="transition hover:scale-110 active:scale-95">
					<FontAwesomeIcon icon={faCircleArrowRight} size="2x" className="text-white bg-black/40 rounded-full backdrop-blur-sm" />
				</button>
			</div>

			{/* Slider */}
			<div ref={sliderRef} className="keen-slider px-4 md:px-0">
				{slides.map((src, index) => (
					<div key={index} className="keen-slider__slide">
						<div
							className="
                                group
                                w-full
                                p-[3px]
                                rounded-3xl
                                bg-gradient-to-br
                                from-white/10
                                via-white/5
                                to-white/10
                                sm:from-white/25
                                sm:via-white/10
                                sm:to-white/25
                                lg:bg-none
                                lg:p-0
                                transition-all
                                duration-500
                            "
						>
							<div className="overflow-hidden rounded-[22px] bg-neutral-900">
								<img
									src={src}
									alt={`Slide ${index + 1}`}
									loading="lazy"
									className="
                                        w-full
                                        aspect-[16/9]
                                        object-cover
                                    "
								/>
							</div>
						</div>
					</div>
				))}
			</div>

			{/* Mobile hint */}
			<div className="sm:hidden flex justify-center mt-4">
				<div className="flex gap-1">
					<div className="w-8 h-1 rounded-full bg-black/80" />
					<div className="w-2 h-1 rounded-full bg-black/30" />
					<div className="w-2 h-1 rounded-full bg-black/30" />
				</div>
			</div>
		</section>
	);
};

export default ThreeDCarousel;
