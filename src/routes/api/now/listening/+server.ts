import { json } from "@sveltejs/kit";
import { SOCIALS } from "$lib/constants";
import type { Track } from "$lib/types";

type WydTrack = {
	name: string;
	artist: string;
	image: string | null;
	url: string;
	playedAt?: string | null;
};

type RecentTracksResponse = {
	nowPlaying: WydTrack | null;
	tracks: WydTrack[];
};

const toTrack = (track: WydTrack, nowPlaying: boolean): Track => ({
	artist: track.artist,
	track: track.name,
	cover_url: track.image ?? "/img/album-cover-fallback.webp",
	url: track.url,
	now_playing: nowPlaying,
	played: track.playedAt ?? null,
});

export const GET = async ({ fetch, url }) => {
	const limit = parseInt(url.searchParams.get("limit") || "1") || 1;
	try {
		const resp = await fetch(
			`https://wyd.doce.sh/api/lastfm/${SOCIALS.lastfm.handle}/recent-tracks?limit=${limit}`,
		);
		if (!resp.ok) throw new Error(`wyd responded with ${resp.status}`);
		const data = (await resp.json()) as RecentTracksResponse;
		const tracks = [
			...(data.nowPlaying ? [toTrack(data.nowPlaying, true)] : []),
			...data.tracks.map((track) => toTrack(track, false)),
		].slice(0, limit);
		return json(limit === 1 && tracks.length ? tracks[0] : tracks, {
			headers: {
				"Cache-Control": resp.headers.get("Cache-Control") ?? "no-cache",
			},
		});
	} catch (_error) {
		console.log(_error);
		return json(null);
	}
};
