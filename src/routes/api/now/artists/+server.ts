import { json } from "@sveltejs/kit";
import { SOCIALS } from "$lib/constants";
import type { Artist } from "$lib/types";

const LIMIT = 9;

type TopArtistsResponse = {
	artists: {
		name: string;
		image: string | null;
		url: string;
		plays: number;
	}[];
};

export const GET = async ({ fetch }) => {
	try {
		const resp = await fetch(
			`https://wyd.doce.sh/api/lastfm/${SOCIALS.lastfm.handle}/top-artists?limit=${LIMIT}&period=90d`,
		);
		if (!resp.ok) throw new Error(`wyd responded with ${resp.status}`);
		const data = (await resp.json()) as TopArtistsResponse;
		const artists: Artist[] = data.artists.map((artist) => ({
			name: artist.name,
			image: artist.image ?? "/img/now/lastfm-placeholder.webp",
			plays: artist.plays,
			url: artist.url,
		}));
		return json(artists, {
			headers: {
				"Cache-Control": resp.headers.get("Cache-Control") ?? "no-cache",
			},
		});
	} catch (_error) {
		console.log(_error);
		return json(null);
	}
};
