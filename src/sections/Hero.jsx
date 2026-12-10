import React, { useEffect, useRef, useState, useCallback, useId } from "react";
import SimpleText from "../components/shared/SimpleText";

const TOTAL_VIDEOS = 4;

const shuffleArray = (array) => {
	const copy = [...array];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
};

// True only on desktop/laptop screens with a fine pointer (excludes phones & tablets)
const checkIsDesktopDevice = () => {
	if (typeof window === "undefined") return false;
	const isWideScreen = window.matchMedia("(min-width: 1024px)").matches;
	const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
	return isWideScreen && hasFinePointer;
};

const Hero = () => {
	const [playlist, setPlaylist] = useState([]);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isVideoReady, setIsVideoReady] = useState(false);
	const [loadedVideos, setLoadedVideos] = useState(0);
	const [isDesktop, setIsDesktop] = useState(checkIsDesktopDevice);

	const heroRef = useRef(null);
	const videoRef = useRef(null);
	const emberLayerRef = useRef(null);
	const holeFillLayerRef = useRef(null);
	const contentLayerRef = useRef(null);
	const frameLayerRef = useRef(null);
	const holeMatrixAlphaRef = useRef(null);
	const outerMatrixAlphaRef = useRef(null);

	const uid = useId().replace(/:/g, "");

	useEffect(() => {
		setPlaylist(shuffleArray(Array.from({ length: TOTAL_VIDEOS }, (_, i) => i + 1)));
		setCurrentIndex(0);
	}, []);

	// Listen for viewport / device capability changes
	useEffect(() => {
		const widthQuery = window.matchMedia("(min-width: 1024px)");
		const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

		const updateDevice = () => {
			setIsDesktop(widthQuery.matches && pointerQuery.matches);
		};

		updateDevice();
		widthQuery.addEventListener("change", updateDevice);
		pointerQuery.addEventListener("change", updateDevice);

		return () => {
			widthQuery.removeEventListener("change", updateDevice);
			pointerQuery.removeEventListener("change", updateDevice);
		};
	}, []);

	const handleVideoLoad = useCallback(() => {
		setLoadedVideos((prev) => prev + 1);
	}, []);

	const handleNextVideo = useCallback(() => {
		setCurrentIndex((prev) => {
			const next = prev + 1;
			if (next >= playlist.length) {
				setPlaylist(shuffleArray(Array.from({ length: TOTAL_VIDEOS }, (_, i) => i + 1)));
				return 0;
			}
			return next;
		});
	}, [playlist.length]);

	const handleCanPlay = useCallback(() => {
		setIsVideoReady(true);
	}, []);

	const getVideoSrc = (index) => (index === undefined ? "" : `videos/hero-${index}.webm`);

	useEffect(() => {
		// No scroll effect at all on mobile and tablet
		if (!isDesktop) {
			if (frameLayerRef.current) {
				frameLayerRef.current.style.visibility = "visible";
			}
			if (emberLayerRef.current) {
				emberLayerRef.current.style.display = "none";
			}
			if (holeFillLayerRef.current) {
				holeFillLayerRef.current.style.display = "none";
			}
			if (contentLayerRef.current) {
				contentLayerRef.current.style.filter = "none";
				contentLayerRef.current.style.opacity = "1";
			}
			return;
		}

		let rafId = null;

		const applyScrollEffect = () => {
			rafId = null;
			if (!heroRef.current) return;

			const rect = heroRef.current.getBoundingClientRect();
			const scrollableDistance = Math.max(1, rect.height * 0.55);
			const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
			const progress = scrolled / scrollableDistance;

			if (contentLayerRef.current) {
				contentLayerRef.current.style.opacity = "1";
			}

			const isBurning = progress > 0.001;
			const isBurnedOut = progress >= 0.995;

			if (frameLayerRef.current) {
				frameLayerRef.current.style.visibility = isBurnedOut ? "hidden" : "visible";
			}

			const instantProgress = Math.pow(progress, 0.72);
			const threshold = 0.38 - instantProgress * 1.15;
			const emberOpacity = Math.min(1, progress * 12) * (1 - Math.max(0, (progress - 0.85) / 0.15));

			const holeOffset = (threshold * 45 - 18).toFixed(2);
			const outerOffset = ((threshold - 0.035) * 45 - 18).toFixed(2);

			if (holeMatrixAlphaRef.current) {
				holeMatrixAlphaRef.current.setAttribute("values", `0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 45 ${holeOffset}`);
			}

			if (outerMatrixAlphaRef.current) {
				outerMatrixAlphaRef.current.setAttribute("values", `0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 45 ${outerOffset}`);
			}

			const displayMode = isBurning ? "block" : "none";

			if (emberLayerRef.current) {
				emberLayerRef.current.style.display = displayMode;
				emberLayerRef.current.style.opacity = String(emberOpacity);
			}

			if (holeFillLayerRef.current) {
				holeFillLayerRef.current.style.display = displayMode;
			}

			if (contentLayerRef.current) {
				contentLayerRef.current.style.filter = isBurning ? `url(#burn-hole-filter-${uid})` : "none";
			}
		};

		const onScroll = () => {
			if (rafId === null) {
				rafId = window.requestAnimationFrame(applyScrollEffect);
			}
		};

		applyScrollEffect();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });

		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			if (rafId !== null) {
				window.cancelAnimationFrame(rafId);
			}
		};
	}, [isDesktop, uid]);

	return (
		<div ref={heroRef} id="home" className="relative h-dvh w-screen overflow-x-hidden">
			{isDesktop && (
				<svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
					<defs>
						<filter id={`burn-hole-filter-${uid}`} x="0%" y="0%" width="100%" height="100%">
							<feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="3" seed="7" result="noise" />
							<feColorMatrix ref={holeMatrixAlphaRef} in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 45 0" result="burnAlpha" />
							<feComposite in="SourceGraphic" in2="burnAlpha" operator="in" />
						</filter>

						<filter id={`ember-outer-filter-${uid}`} x="0%" y="0%" width="100%" height="100%">
							<feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="3" seed="7" result="noise" />
							<feColorMatrix ref={outerMatrixAlphaRef} in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 45 -1.58" result="outerAlpha" />
							<feComposite in="SourceGraphic" in2="outerAlpha" operator="in" />
						</filter>
					</defs>
				</svg>
			)}

			<div ref={frameLayerRef} id="video-frame" className="relative z-10 h-dvh w-screen overflow-hidden bg-blue-50">
				{isDesktop && (
					<>
						<div
							ref={emberLayerRef}
							aria-hidden="true"
							style={{
								filter: `url(#ember-outer-filter-${uid})`,
								display: "none",
								willChange: "opacity"
							}}
							className="pointer-events-none absolute inset-0 z-10 size-full bg-gradient-to-t from-orange-600 via-amber-500 to-red-700"
						/>

						<div
							ref={holeFillLayerRef}
							aria-hidden="true"
							style={{
								filter: `url(#burn-hole-filter-${uid})`,
								display: "none"
							}}
							className="pointer-events-none absolute inset-0 z-20 size-full bg-blue-50"
						/>
					</>
				)}

				<div ref={contentLayerRef} style={{ willChange: isDesktop ? "filter" : "auto" }} className="relative z-30 size-full bg-blue-75">
					{!isVideoReady && (
						<div className="absolute inset-0 z-10 flex items-center justify-center">
							<div className="flex space-x-2">
								<div className="h-3 w-3 animate-bounce rounded-full bg-gray-800" />
								<div className="h-3 w-3 animate-bounce rounded-full bg-gray-800 [animation-delay:-0.3s]" />
								<div className="h-3 w-3 animate-bounce rounded-full bg-gray-800 [animation-delay:-0.6s]" />
							</div>
						</div>
					)}

					<video
						ref={videoRef}
						src={getVideoSrc(playlist[currentIndex])}
						autoPlay
						muted
						preload="auto"
						loop={false}
						playsInline
						onCanPlay={handleCanPlay}
						onEnded={handleNextVideo}
						style={{ pointerEvents: "none" }}
						className="absolute left-0 top-0 z-20 size-full object-cover object-center"
						onLoadedData={handleVideoLoad}
					/>

					<h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75">Portfolio</h1>

					<div className="absolute left-0 top-0 z-40 size-full">
						<div className="mt-24 px-5 sm:px-10">
							<h1 className="special-font hero-heading mb-2 cursor-default select-none text-blue-100">savvas ampatzidis</h1>
							<SimpleText sentence="Multidisciplinary Visual Designer" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Hero;
