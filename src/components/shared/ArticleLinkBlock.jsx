import { useEffect, useState } from "react";

const ARTICLE_ITEMS = [
	{
		url: "https://3dtrek.gr/creatives-of-greece-part-iii",
		title: "Creatives of Greece Part III",
		date: "15/12/2026"
	},
	{
		url: "https://3dtrek.gr/animasyros-2026/",
		date: "24/09/2026",
		title: "Animasyros 2026, The heart of animation beats in Syros",
		image: "/img/Animasyros-2026.webp"
	},
	{
		url: "https://chaniafilmfestival.com/portfolio/unusual-mind/",
		date: "21/10/2026",
		title: "Official Selection at Chania Film Festival",
		source: "Chania Film Festival",
		image: "/img/Chania.jpg"
	},
	{
		url: "https://rejected.gr/Balkanoia",
		date: "17/12/2025",
		image: "https://rejected.gr/wp-content/uploads/2025/12/untitled-60-1-1200x800.jpg"
	},
	{
		url: "https://2025.adaf.gr/artworks/unusual-mind/",
		date: "03/04/2025",
		title: "Official Selection at Athens Digital Arts Festival",
		source: "Athens Digital Arts Festival",
		image: "/img/ADAF_21st_edition__Simulacra__Main_Event_816X465-2.webp"
	},
	{
		url: "https://rejected.gr/ampatzidis",
		title: "Κομιξάδες της Θεσσαλονίκης: Σάββας «The Pack» Αμπατζίδης",
		date: "05/11/2023",
		image: "/img/Photo-Rejected.webp"
	}
];

const CACHE_KEY = "article_link_blocks_v4";
const FALLBACK_IMAGE = "https://via.placeholder.com/800x450?text=No+Preview+Image";

const parseDateValue = (dateString) => {
	const trimmed = dateString.trim();

	const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
	if (isoMatch) {
		return new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]));
	}

	const euMatch = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(trimmed);
	if (euMatch) {
		return new Date(Number(euMatch[3]), Number(euMatch[2]) - 1, Number(euMatch[1]));
	}

	return new Date(trimmed);
};

const formatDate = (dateString) => {
	if (!dateString) return "";

	const date = parseDateValue(dateString);
	if (Number.isNaN(date.getTime())) return dateString;

	return date.toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
};

const normalizeItem = (item) => {
	const rawUrl = typeof item === "string" ? item : item?.url;
	const manualDate = typeof item === "object" ? item?.date?.trim() || "" : "";
	const manualTitle = typeof item === "object" ? item?.title?.trim() || "" : "";
	const manualImage = typeof item === "object" ? item?.image?.trim() || "" : "";
	const manualSource = typeof item === "object" ? item?.source?.trim() || "" : "";

	if (!rawUrl) return null;
	const trimmed = rawUrl.trim();
	const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

	try {
		return {
			url: new URL(withProtocol).toString(),
			manualDate,
			manualTitle,
			manualImage,
			manualSource
		};
	} catch {
		return null;
	}
};

export default function ArticleLinkBlock({ items = ARTICLE_ITEMS }) {
	const [articles, setArticles] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		let cancelled = false;

		const readCache = () => {
			try {
				return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
			} catch {
				return {};
			}
		};

		const writeCache = (cache) => {
			try {
				localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
			} catch {}
		};

		const loadArticles = async () => {
			setLoading(true);
			const normalizedItems = items.map(normalizeItem).filter(Boolean);
			const cache = readCache();

			const results = await Promise.all(
				normalizedItems.map(async ({ url, manualDate, manualTitle, manualImage, manualSource }) => {
					const fallbackSource = new URL(url).hostname.replace(/^www\./, "");
					let cached = cache[url];

					if (!cached) {
						try {
							const response = await fetch(`https://api.microlink.io/?url=${encodeURIComponent(url)}`);
							const result = await response.json();

							if (result.status !== "success" || !result.data) {
								throw new Error("Metadata lookup failed");
							}

							const data = result.data;
							cached = {
								url: data.url || url,
								title: data.title || fallbackSource,
								image: data.image?.url || FALLBACK_IMAGE,
								fetchedDate: data.date || "",
								source: data.publisher || fallbackSource
							};
						} catch {
							cached = {
								url,
								title: fallbackSource,
								image: FALLBACK_IMAGE,
								fetchedDate: "",
								source: fallbackSource
							};
						}

						cache[url] = cached;
					}

					return {
						...cached,
						title: manualTitle || cached.title,
						date: manualDate || cached.fetchedDate,
						image: manualImage || cached.image || FALLBACK_IMAGE,
						source: manualSource || cached.source || fallbackSource
					};
				})
			);

			writeCache(cache);

			if (!cancelled) {
				setArticles(results);
				setLoading(false);
			}
		};

		loadArticles();

		return () => {
			cancelled = true;
		};
	}, [items]);

	return (
		<section className="w-full max-w-6xl mx-auto px-4 py-8">
			{loading && articles.length === 0 ? (
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{items.map((_, idx) => (
						<div key={idx} className="h-72 rounded-xl border border-gray-200 bg-gray-100 animate-pulse" />
					))}
				</div>
			) : (
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{articles.map((article) => (
						<a
							key={article.url}
							href={article.url}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex flex-col bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300"
						>
							<div className="relative w-full aspect-video bg-gray-100 overflow-hidden">
								<img
									src={article.image}
									alt={article.title}
									loading="lazy"
									className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
									onError={(e) => {
										e.currentTarget.src = FALLBACK_IMAGE;
									}}
								/>
							</div>

							<div className="flex flex-col flex-1 p-5">
								<div className="flex items-center justify-between text-xs text-gray-500 mb-2 gap-2">
									<span className="font-medium uppercase tracking-wide truncate">{article.source}</span>
									{article.date && (
										<time dateTime={article.date} className="shrink-0">
											{formatDate(article.date)}
										</time>
									)}
								</div>

								<h3 className="text-base sm:text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
									{article.title}
								</h3>
							</div>
						</a>
					))}
				</div>
			)}
		</section>
	);
}
