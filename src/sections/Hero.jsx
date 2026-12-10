import React, { useEffect, useRef, useState, useCallback, useId } from "react";

import SimpleText from "../components/shared/SimpleText";

const Hero = () => {
	const [playlist, setPlaylist] = useState([]);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [loading, setLoading] = useState(true);
	const [isVideoReady, setIsVideoReady] = useState(false);
	const [loadedVideos, setLoadedVideos] = useState(0);
	const [scrollProgress, setScrollProgress] = useState(0);

	const totalVideos = 4;
	const heroRef = useRef(null);
	const videoRef = useRef(null);
	const uid = useId().replace(/:/g, "");

	const shuffleArray = (array) => {
		return array
			.map((value) => ({ value, sort: Math.random() }))
			.sort((a, b) => a.sort - b.sort)
			.map(({ value }) => value);
	};

	useEffect(() => {
		const initialPlaylist = shuffleArray([...Array(totalVideos)].map((_, i) => i + 1));
		setPlaylist(initialPlaylist);
		setCurrentIndex(0);
	}, []);

	const handleVideoLoad = () => {
		setLoadedVideos((prev) => prev + 1);
	};

	useEffect(() => {
		if (loadedVideos >= totalVideos) {
			setLoading(false);
		}
	}, [loadedVideos, totalVideos]);

	const handleNextVideo = useCallback(() => {
		let nextIndexInPlaylist = currentIndex + 1;

		if (nextIndexInPlaylist >= playlist.length) {
			const newPlaylist = shuffleArray([...Array(totalVideos)].map((_, i) => i + 1));
			setPlaylist(newPlaylist);
			nextIndexInPlaylist = 0;
		}

		setCurrentIndex(nextIndexInPlaylist);
	}, [currentIndex, playlist, totalVideos]);

	const handleCanPlay = () => {
		setIsVideoReady(true);
	};

	const getVideoSrc = (index) => {
		if (index === undefined) return "";
		return `videos/hero-${index}.webm`;
	};

	// Track scroll down through the Hero (0 = intact at top, 1 = completely burned away)
	useEffect(() => {
		const onScroll = () => {
			if (!heroRef.current) return;
			const rect = heroRef.current.getBoundingClientRect();
			const scrollableDistance = Math.max(1, rect.height * 0.55);
			const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
			setScrollProgress(scrolled / scrollableDistance);
		};

		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const isBurning = scrollProgress > 0.001;
	const isBurnedOut = scrollProgress >= 0.995;

	// Starts right at the noise threshold so holes punch through immediately on scroll
	const instantProgress = Math.pow(scrollProgress, 0.72);
	const threshold = 0.38 - instantProgress * 1.15;
	const emberOpacity = Math.min(1, scrollProgress * 12) * (1 - Math.max(0, (scrollProgress - 0.85) / 0.15));

	return (
		<div ref={heroRef} id="home" className="relative h-dvh w-screen overflow-x-hidden">
			{/* SVG Filters for Burning Hole Cutout & Thin Perimeter Ember */}
			<svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
				<defs>
					{/* 1. Crisp hole cutout: keeps hero content & fills hole interior with bg-blue-50 */}
					<filter id={`burn-hole-filter-${uid}`} x="0%" y="0%" width="100%" height="100%">
						<feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="5" seed="7" result="noise" />
						<feColorMatrix
							in="noise"
							type="matrix"
							values={`
								0 0 0 0 0
								0 0 0 0 0
								0 0 0 0 0
								0 0 0 45 ${(threshold * 45 - 18).toFixed(2)}
							`}
							result="burnAlpha"
						/>
						<feComposite in="SourceGraphic" in2="burnAlpha" operator="in" />
					</filter>

					{/* 2. Slightly wider cutout for the ember border around each hole */}
					<filter id={`ember-outer-filter-${uid}`} x="0%" y="0%" width="100%" height="100%">
						<feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="5" seed="7" result="noise" />
						<feColorMatrix
							in="noise"
							type="matrix"
							values={`
								0 0 0 0 0
								0 0 0 0 0
								0 0 0 0 0
								0 0 0 45 ${((threshold - 0.035) * 45 - 18).toFixed(2)}
							`}
							result="outerAlpha"
						/>
						<feComposite in="SourceGraphic" in2="outerAlpha" operator="in" />
					</filter>
				</defs>
			</svg>

			<div
				id="video-frame"
				style={{
					visibility: isBurnedOut ? "hidden" : "visible"
				}}
				className="relative z-10 h-dvh w-screen overflow-hidden bg-blue-50"
			>
				{/* Ember rim layer (clipped to outer edge; covered inside holes by bg-blue-50 below) */}
				{isBurning && (
					<div
						aria-hidden="true"
						style={{
							filter: `url(#ember-outer-filter-${uid})`,
							opacity: emberOpacity
						}}
						className="pointer-events-none absolute inset-0 z-10 size-full bg-gradient-to-t from-orange-600 via-amber-500 to-red-700"
					/>
				)}

				{/* Uniform bg-blue-50 hole fill across the exact inner cutout */}
				{isBurning && (
					<div
						aria-hidden="true"
						style={{
							filter: `url(#burn-hole-filter-${uid})`
						}}
						className="pointer-events-none absolute inset-0 z-20 size-full bg-blue-50"
					/>
				)}

				{/* Main Hero Content */}
				<div
					style={{
						filter: isBurning ? `url(#burn-hole-filter-${uid}) contrast(${1 + scrollProgress * 0.2}) brightness(${1 - scrollProgress * 0.12})` : "none",
						willChange: "filter"
					}}
					className="relative z-30 size-full bg-blue-75"
				>
					{/* Loading Indicator */}
					{!isVideoReady && (
						<div className="absolute inset-0 flex items-center justify-center z-10">
							<div className="flex space-x-2">
								<div className="w-3 h-3 bg-gray-800 rounded-full animate-bounce" />
								<div className="w-3 h-3 bg-gray-800 rounded-full animate-bounce [animation-delay:-0.3s]" />
								<div className="w-3 h-3 bg-gray-800 rounded-full animate-bounce [animation-delay:-0.6s]" />
							</div>
						</div>
					)}

					{/* Video Player */}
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
						className="absolute left-0 top-0 size-full object-cover object-center z-20"
						onLoadedData={handleVideoLoad}
					/>

					<h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75">Portfolio</h1>

					<div className="absolute left-0 top-0 z-40 size-full">
						<div className="mt-24 px-5 sm:px-10">
							<h1 className="special-font hero-heading text-blue-100 mb-2 cursor-default select-none">savvas ampatzidis</h1>
							<SimpleText sentence="Multidisciplinary Visual Designer" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Hero;
