import {
	BlueskyLineLogos,
	DiscordLineLogos,
	GithubLineLogos,
	InstagramLineLogos,
	LinkedinBoxLineLogos,
	MastodonLineLogos,
	RedditLineLogos,
	SoundcloudLineLogos,
	SteamLineLogos,
	TwitchLineLogos,
	WhatsappLineLogos,
	YoutubeLineLogos,
} from "svelte-remix";
import { m } from "$lib/paraglide/messages";
import { siBandcamp, siDiscogs, siLastdotfm, siLetterboxd } from "simple-icons";

export const DOMAIN = "doce.sh";

export const MY_LOCATION: [number, number] = [-43.938, -19.92]; // Belo Horizonte

export const DEBUG_LOCATION: [number, number] = [-71.077, -8.797]; // Acre

export const SOCIALS = {
	github: {
		icon: GithubLineLogos,
		url: "https://github.com/doceazedo",
		label: "GitHub",
		handle: "doceazedo",
	},
	linkedin: {
		icon: LinkedinBoxLineLogos,
		url: "https://www.linkedin.com/in/doceazedo",
		label: "LinkedIn",
	},
	bluesky: {
		icon: BlueskyLineLogos,
		url: "https://bsky.app/profile/doceazedo.com",
		label: "Bluesky",
		handle: "doceazedo.com",
		id: "did:plc:uthii4i7zrmqnbxex5esjxzp",
	},
	mastodon: {
		icon: MastodonLineLogos,
		instance: "https://bolha.us",
		url: "https://bolha.us/@doceazedo",
		label: "Mastodon",
		handle: "doceazedo@bolha.us",
		id: "110323544038456583",
	},
	instagram: {
		icon: InstagramLineLogos,
		url: "https://instagram.com/doceazedo911",
		label: "Instagram",
		handle: "doceazedo911",
	},
	discord: {
		icon: DiscordLineLogos,
		url: "https://discord.gg/vEGRe2kq8B",
		label: "Discord",
	},
	reddit: {
		icon: RedditLineLogos,
		url: "https://www.reddit.com/user/doceazedo911",
		label: "Reddit",
		handle: "doceazedo911",
		id: "brmi94vu",
	},
	steam: {
		icon: SteamLineLogos,
		url: "https://steamcommunity.com/id/doceazedo911",
		label: "Steam",
		handle: "doceazedo911",
	},
	youtube: {
		icon: YoutubeLineLogos,
		url: "https://www.youtube.com/@DoceAzedo",
		label: "YouTube",
	},
	twitch: {
		icon: TwitchLineLogos,
		url: "https://www.twitch.tv/doceazedo911",
		label: "Twitch",
	},
	soundcloud: {
		icon: SoundcloudLineLogos,
		url: "https://soundcloud.com/doceazedo",
		label: "SoundCloud",
		handle: "doceazedo",
	},
	bandcamp: {
		icon: siBandcamp.svg,
		url: "https://doceazedo.bandcamp.com",
		label: "Bandcamp",
	},
	lastfm: {
		icon: siLastdotfm.svg,
		url: "https://www.last.fm/user/doceazedo911",
		label: "Last.fm",
		handle: "doceazedo911",
	},
	discogs: {
		icon: siDiscogs.svg,
		url: "https://www.discogs.com/user/doceazedo",
		label: "Discogs",
	},
	letterboxd: {
		icon: siLetterboxd.svg,
		url: "https://letterboxd.com/doceazedo911",
		label: "Letterboxd",
		handle: "doceazedo911",
	},
};

export const WHATSAPP = {
	icon: WhatsappLineLogos,
	url: "https://wa.me/5531988696043",
	label: "WhatsApp",
	handle: "(31) 98869-6043",
};

export const WORK = {
	company: "Rail Europe",
	url: "https://www.linkedin.com/company/1528184",
	position: m.work_position(),
	description: m.work_description({ since: 2024 }),
};

export const EMAIL = "agridoce.fer@gmail.com";

export const MEMOJI_HOVER_ACHIEVEMENT_THRESHOLD = 5;

export const BIRTHDAY = new Date("2003/01/21");
