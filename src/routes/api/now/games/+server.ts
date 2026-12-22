import { json } from "@sveltejs/kit";
import { SOCIALS } from "$lib/constants";
import type { Game, GamesApiResponse } from "$lib/types";

const LIMIT = 6;
const GAME_COVER_OVERRIDES: Record<string, string> = {
	"480": "/img/now/games/spacewar.webp",
};
const GODOT_APP_ID = "404790";
const STEAM_BLOCKLIST = [GODOT_APP_ID];

type RecentlyPlayedResponse = {
	games: {
		id: string;
		name: string;
		cover: string | null;
		cover2x: string | null;
		playtime2Weeks: number;
		lastPlayedAt: string | null;
		url: string;
	}[];
	updatedAt?: string;
};

export const GET = async ({ fetch }) => {
	try {
		const resp = await fetch(
			`https://wyd.doce.sh/api/steam/${SOCIALS.steam.handle}/recently-played`,
		);
		if (!resp.ok) throw new Error(`wyd responded with ${resp.status}`);
		const data = (await resp.json()) as RecentlyPlayedResponse;
		const games: Game[] = data.games
			.filter((game) => !STEAM_BLOCKLIST.includes(game.id))
			.slice(0, LIMIT)
			.map((game) => ({
				id: game.id,
				name: game.name,
				cover_url:
					GAME_COVER_OVERRIDES[game.id] ??
					game.cover2x ??
					game.cover ??
					`https://placehold.co/600x900?text=${encodeURIComponent(game.name)}`,
				store_url: game.url,
				playtime_2weeks: game.playtime2Weeks,
				last_played: game.lastPlayedAt,
			}));
		return json(
			{
				updatedAt: data.updatedAt ?? null,
				games,
			} satisfies GamesApiResponse,
			{
				headers: {
					"Cache-Control": resp.headers.get("Cache-Control") ?? "no-cache",
				},
			},
		);
	} catch (_error) {
		console.log(_error);
		return json({ updatedAt: null, games: [] } satisfies GamesApiResponse);
	}
};
