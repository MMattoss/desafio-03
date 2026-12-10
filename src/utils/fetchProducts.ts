import localProducts from "../../products.json";
import { dbApiBaseUrl } from "./baseUrls";

const productImages = import.meta.glob<string>("../assets/product-*.png", {
	eager: true,
	import: "default",
});

export interface Product {
	title: string;
	description: string;
	price: number;
	isNew: boolean;
	hasDiscount: boolean;
	discount: number;
	thumbnailUrl: string;
	id: string
}

export interface FetchProductsReturn {
	res: Product[] | null;
	error: boolean;
}

export const fetchProducts = async (
	quantity?: number
): Promise<FetchProductsReturn> => {
	try {
		const url = new URL(`${dbApiBaseUrl}/products`, window.location.origin);
		if (url.origin !== window.location.origin && url.protocol !== "https:") {
			throw new Error("The products API must use HTTPS.");
		}
		if (quantity) {
			url.searchParams.set("_limit", String(quantity));
		}

		const response = await fetch(url, { signal: AbortSignal.timeout(5000) });

		if (!response.ok) {
			throw new Error(`Products API returned HTTP ${response.status}.`);
		}

		const productData: Product[] = await response.json();
		if (!Array.isArray(productData)) {
			throw new Error("The products API did not return a product list.");
		}
		return {
			res: productData,
			error: false,
		};
	} catch (err) {
		console.warn("Using the local product catalog.", err);
		return {
			res: localProducts.slice(0, quantity || undefined).map((product) => ({
				...product,
				thumbnailUrl: productImages[`../assets/${product.thumbnailUrl}`] ?? product.thumbnailUrl,
			})),
			error: false,
		};
	}
};
