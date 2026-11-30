import type {
	Beatmap,
	Beatmapset,
	Mappool,
	Match,
	OsuUser,
	Player,
	QualifierRoom,
	Score,
} from '#lib/server/db/schema.ts';

import type { DraftAction, DraftActor } from './enums';

// users
export type PlayerWithOsu<
	PlayerFields extends keyof Player = keyof Player,
	OsuFields extends keyof OsuUser = keyof OsuUser,
> = Pick<Player, PlayerFields> & {
	osu: Pick<OsuUser, OsuFields>;
};

// mappool
export type FullMappool = Mappool & {
	beatmap: Beatmap & { beatmapset: Beatmapset };
};

// qualifier rooms
export type QualifierRoomWithPlayers = QualifierRoom & {
	players: PlayerWithOsu<never, 'username'>[];
};

// matches
export type MatchWithPlayers = Match & {
	red: PlayerWithOsu | null;
	blue: PlayerWithOsu | null;
};

export type MatchWithPotentials = MatchWithPlayers & {
	potentialMatches: MatchWithPlayers[] | null;
};

export interface DraftEntry {
	action: DraftAction;
	actor: DraftActor;
	pick: string;
	winner?: DraftActor;
}

// stats
export type ScoreWithPlayer = Score & { player: PlayerWithOsu<'id', 'username'> };
export type NormalizedScoreWithPlayer = ScoreWithPlayer & { normalizedScore: number };

// home
export type MatchPlayer = PlayerWithOsu<'seed', 'id' | 'username'>;

export type NextMatch = Pick<Match, 'startTime'> & {
	red: MatchPlayer;
	blue: MatchPlayer;
};

export type LastMatch = Pick<Match, 'startTime' | 'teamRedPoints' | 'teamBluePoints'> & {
	red: MatchPlayer;
	blue: MatchPlayer;
};
