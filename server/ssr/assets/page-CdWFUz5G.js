import { a as require_react, o as __toESM, t as require_jsx_runtime } from "../index.js";
//#region app/page.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PLAYLIST_SIZE = 10;
var TIME_TRIAL_SECONDS = 60;
var SURVIVAL_SET_SIZE = 6;
var SURVIVAL_LIVES = 3;
var MULTI_MAX_PLAYERS = 4;
var COLORS = [
	{
		id: "ember",
		name: "Ember",
		glyph: "ᚲ",
		hex: "#db5b3f"
	},
	{
		id: "storm",
		name: "Storm",
		glyph: "ᛏ",
		hex: "#5b9fdb"
	},
	{
		id: "moon",
		name: "Moon",
		glyph: "ᛉ",
		hex: "#dbb75c"
	},
	{
		id: "grove",
		name: "Grove",
		glyph: "ᛒ",
		hex: "#75aa67"
	}
];
var MODE_INFO = {
	normal: {
		label: "NORMAL",
		title: "The Full Chronicle",
		description: "Complete a fixed playlist of 10 rune trials. No clock — focus on precision and consistency."
	},
	"time-trial": {
		label: "TIME TRIAL",
		title: "Race the Clock",
		description: "Complete the 10-trial playlist before the 60-second timer expires. Speed matters, mistakes hurt."
	},
	survival: {
		label: "SURVIVAL",
		title: "Endless Ascension",
		description: "Clear sets of 6 trials. Difficulty rises in measured steps: smaller runes, extra hits, faster movement and shorter decision windows. Three lives keep the run alive."
	}
};
var survivalProfile = (difficulty) => {
	const level = Math.max(1, difficulty);
	return {
		targetScale: level <= 1 ? 1 : level === 2 ? .96 : level === 3 ? .92 : level <= 5 ? .88 : level <= 7 ? .82 : .76,
		extraFortifiedHits: level >= 8 ? 2 : level >= 5 ? 1 : 0,
		moveSpeed: level <= 2 ? 0 : level <= 4 ? 4.8 : level <= 6 ? 3.8 : level <= 8 ? 3 : 2.4,
		challengeSeconds: level <= 2 ? 10 : level <= 4 ? 9 : level <= 6 ? 8 : level <= 8 ? 7 : 6,
		difficultyBonus: Math.min(24, Math.max(0, level - 1) * 2)
	};
};
var makeChallenge = (difficulty = 1, previous) => {
	const options = [
		"strike",
		"fortified",
		"drag"
	].filter((item) => item !== previous);
	const type = options[Math.floor(Math.random() * options.length)];
	const profile = survivalProfile(difficulty);
	const hits = type === "fortified" ? Math.min(6, 2 + profile.extraFortifiedHits) : 1;
	return {
		id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
		type,
		color: COLORS[Math.floor(Math.random() * COLORS.length)].id,
		x: 20 + Math.random() * 60,
		y: 24 + Math.random() * 48,
		hitsRemaining: hits,
		difficulty
	};
};
var makePlaylist = (size, difficulty = 1) => {
	const playlist = [];
	let previous;
	for (let i = 0; i < size; i += 1) {
		const challenge = makeChallenge(difficulty, previous);
		playlist.push(challenge);
		previous = challenge.type;
	}
	return playlist;
};
var DEFAULT_ROUND = {
	status: "waiting",
	startedAt: 0,
	challengeStartedAt: 0,
	roundId: 0,
	gameMode: "normal",
	playlist: makePlaylist(PLAYLIST_SIZE),
	playlistIndex: 0,
	setNumber: 1,
	difficulty: 1,
	lives: SURVIVAL_LIVES
};
var modeName = (mode) => MODE_INFO[mode].label;
function Home() {
	const [playReady, setPlayReady] = (0, import_react.useState)(false);
	const [playerMode, setPlayerMode] = (0, import_react.useState)("solo");
	const [gameMode, setGameMode] = (0, import_react.useState)("normal");
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [timeLeft, setTimeLeft] = (0, import_react.useState)(0);
	const [score, setScore] = (0, import_react.useState)(0);
	const [combo, setCombo] = (0, import_react.useState)(0);
	const [bestCombo, setBestCombo] = (0, import_react.useState)(0);
	const [correctActions, setCorrectActions] = (0, import_react.useState)(0);
	const [mistakes, setMistakes] = (0, import_react.useState)(0);
	const [completed, setCompleted] = (0, import_react.useState)(0);
	const [setsCompleted, setSetsCompleted] = (0, import_react.useState)(0);
	const [best, setBest] = (0, import_react.useState)(0);
	const [selectedColor, setSelectedColor] = (0, import_react.useState)(null);
	const [players, setPlayers] = (0, import_react.useState)([]);
	const [challenge, setChallenge] = (0, import_react.useState)(DEFAULT_ROUND.playlist[0]);
	const [playlistIndex, setPlaylistIndex] = (0, import_react.useState)(0);
	const [survivalDifficulty, setSurvivalDifficulty] = (0, import_react.useState)(1);
	const [survivalLives, setSurvivalLives] = (0, import_react.useState)(SURVIVAL_LIVES);
	const [sharedRound, setSharedRound] = (0, import_react.useState)(DEFAULT_ROUND);
	const [summary, setSummary] = (0, import_react.useState)(null);
	const [flash, setFlash] = (0, import_react.useState)(null);
	const [dragging, setDragging] = (0, import_react.useState)(false);
	const [dragPosition, setDragPosition] = (0, import_react.useState)(null);
	const [roundStartedAt, setRoundStartedAt] = (0, import_react.useState)(0);
	const [challengeStartedAt, setChallengeStartedAt] = (0, import_react.useState)(0);
	const [challengeTimeLeft, setChallengeTimeLeft] = (0, import_react.useState)(0);
	const [responseTotalMs, setResponseTotalMs] = (0, import_react.useState)(0);
	const [basePoints, setBasePoints] = (0, import_react.useState)(0);
	const [comboBonus, setComboBonus] = (0, import_react.useState)(0);
	const [difficultyBonus, setDifficultyBonus] = (0, import_react.useState)(0);
	const [penalties, setPenalties] = (0, import_react.useState)(0);
	const [peakDifficulty, setPeakDifficulty] = (0, import_react.useState)(1);
	const [endReason, setEndReason] = (0, import_react.useState)("");
	const channelRef = (0, import_react.useRef)(null);
	const arenaRef = (0, import_react.useRef)(null);
	const dropRef = (0, import_react.useRef)(null);
	const activeChallenge = playerMode === "multi" ? sharedRound.playlist[sharedRound.playlistIndex] ?? challenge : challenge;
	const activeRune = COLORS.find((color) => color.id === activeChallenge.color);
	const activeIndex = playerMode === "multi" ? sharedRound.playlistIndex : playlistIndex;
	const activeDifficulty = playerMode === "multi" ? sharedRound.difficulty : survivalDifficulty;
	const effectiveGameMode = playerMode === "multi" && sharedRound.status === "playing" ? sharedRound.gameMode : gameMode;
	const survivalTuning = survivalProfile(activeDifficulty);
	const survivalChallengeSeconds = effectiveGameMode === "survival" ? survivalTuning.challengeSeconds : 0;
	(0, import_react.useEffect)(() => {
		setDragging(false);
		setDragPosition(null);
		if (playing) {
			setChallengeStartedAt(Date.now());
			setChallengeTimeLeft(effectiveGameMode === "survival" ? survivalProfile(activeDifficulty).challengeSeconds : 0);
			setPeakDifficulty((value) => Math.max(value, activeDifficulty));
		}
	}, [activeChallenge.id]);
	(0, import_react.useEffect)(() => {
		const script = document.createElement("script");
		script.type = "module";
		script.textContent = `
      import { playhtml } from "https://unpkg.com/playhtml@2.14.1/dist/playhtml.es.js";
      playhtml.init().then(() => {
        window.playhtmlRuntime = playhtml;
        window.dispatchEvent(new Event("playhtml-ready"));
      }).catch(() => window.dispatchEvent(new Event("playhtml-error")));
    `;
		document.body.appendChild(script);
		const ready = () => setPlayReady(true);
		window.addEventListener("playhtml-ready", ready);
		return () => {
			window.removeEventListener("playhtml-ready", ready);
			script.remove();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!playReady || !window.playhtmlRuntime) return;
		const runtime = window.playhtmlRuntime;
		const updatePlayers = (presences) => {
			const next = [];
			presences.forEach((presence, id) => {
				const data = presence["rune-player"];
				if (data?.color) next.push({
					id,
					color: data.color,
					score: Number(data.score ?? 0),
					mistakes: Number(data.mistakes ?? 0),
					isMe: Boolean(presence.isMe)
				});
			});
			setPlayers(next.slice(0, MULTI_MAX_PLAYERS));
		};
		updatePlayers(runtime.presence.getPresences());
		const stopPresence = runtime.presence.onPresenceChange("rune-player", updatePlayers);
		const channel = runtime.createPageData("rune-strike-round-v4", DEFAULT_ROUND);
		channelRef.current = channel;
		setSharedRound(channel.getData());
		const stopRound = channel.onUpdate(setSharedRound);
		return () => {
			stopPresence();
			stopRound();
			channel.destroy();
			channelRef.current = null;
		};
	}, [playReady]);
	(0, import_react.useEffect)(() => {
		const presence = window.playhtmlRuntime?.presence;
		if (!presence) return;
		if (playerMode === "multi" && selectedColor) presence.setMyPresence("rune-player", {
			color: selectedColor,
			score,
			mistakes
		});
		else presence.setMyPresence("rune-player", null);
	}, [
		playerMode,
		selectedColor,
		score,
		mistakes,
		playReady
	]);
	(0, import_react.useEffect)(() => {
		if (playerMode === "multi") {
			setPlaying(sharedRound.status === "playing");
			if (sharedRound.status === "playing") {
				setGameMode(sharedRound.gameMode);
				setRoundStartedAt(sharedRound.startedAt);
				setChallengeStartedAt(sharedRound.challengeStartedAt || sharedRound.startedAt);
				setTimeLeft(sharedRound.gameMode === "time-trial" ? Math.max(0, TIME_TRIAL_SECONDS - Math.floor((Date.now() - sharedRound.startedAt) / 1e3)) : 0);
			}
		}
	}, [
		playerMode,
		sharedRound.status,
		sharedRound.gameMode,
		sharedRound.startedAt,
		sharedRound.challengeStartedAt
	]);
	const finishRound = (0, import_react.useCallback)((timeRemaining, livesRemaining, completedCount, total, sets, overrides = {}, reason = "Round complete") => {
		const used = roundStartedAt ? Math.max(0, Math.round((Date.now() - roundStartedAt) / 1e3)) : 0;
		const finalScore = overrides.score ?? score;
		const finalCorrect = overrides.correctActions ?? correctActions;
		const finalMistakes = overrides.mistakes ?? mistakes;
		const attempts = finalCorrect + finalMistakes;
		setSummary({
			mode: gameMode,
			score: finalScore,
			accuracy: attempts === 0 ? 100 : Math.round(finalCorrect / attempts * 100),
			correctActions: finalCorrect,
			mistakes: finalMistakes,
			completed: completedCount,
			total,
			setsCompleted: sets,
			bestCombo: overrides.bestCombo ?? bestCombo,
			averageResponse: overrides.averageResponse ?? (finalCorrect ? Math.round(responseTotalMs / finalCorrect) : 0),
			timeUsed: used,
			timeRemaining,
			livesRemaining,
			basePoints: overrides.basePoints ?? basePoints,
			comboBonus: overrides.comboBonus ?? comboBonus,
			difficultyBonus: overrides.difficultyBonus ?? difficultyBonus,
			penalties: overrides.penalties ?? penalties,
			peakDifficulty,
			endReason: reason
		});
		setPlaying(false);
		setBest((current) => Math.max(current, finalScore));
	}, [
		roundStartedAt,
		correctActions,
		mistakes,
		gameMode,
		score,
		bestCombo,
		responseTotalMs,
		basePoints,
		comboBonus,
		difficultyBonus,
		penalties,
		peakDifficulty
	]);
	(0, import_react.useEffect)(() => {
		if (!playing || gameMode !== "time-trial") return;
		const timer = window.setInterval(() => {
			const start = playerMode === "multi" ? sharedRound.startedAt : roundStartedAt;
			const elapsed = Math.floor((Date.now() - start) / 1e3);
			const remaining = Math.max(0, TIME_TRIAL_SECONDS - elapsed);
			setTimeLeft(remaining);
			if (remaining === 0) if (playerMode === "multi") channelRef.current?.setData((draft) => {
				draft.status = "ended";
			});
			else finishRound(0, survivalLives, completed, PLAYLIST_SIZE, setsCompleted, {}, "Time limit reached");
		}, 200);
		return () => window.clearInterval(timer);
	}, [
		playing,
		gameMode,
		roundStartedAt,
		playerMode,
		sharedRound.startedAt,
		survivalLives,
		completed,
		setsCompleted,
		finishRound
	]);
	(0, import_react.useEffect)(() => {
		if (playerMode !== "multi" || sharedRound.status !== "ended" || summary) return;
		sharedRound.startedAt && Math.max(0, Math.round((Date.now() - sharedRound.startedAt) / 1e3));
		const reason = sharedRound.gameMode === "survival" && sharedRound.lives <= 0 ? "All lives lost" : sharedRound.gameMode === "time-trial" ? "Time limit reached" : "Playlist completed";
		finishRound(0, sharedRound.lives, sharedRound.playlistIndex, sharedRound.playlist.length, Math.max(0, sharedRound.setNumber - 1), {}, reason);
		setTimeLeft(0);
	}, [
		playerMode,
		sharedRound.status,
		sharedRound.lives,
		sharedRound.playlistIndex,
		sharedRound.playlist.length,
		sharedRound.setNumber,
		sharedRound.startedAt,
		summary,
		finishRound
	]);
	const pulse = (kind) => {
		setFlash(kind);
		window.setTimeout(() => setFlash(null), 150);
	};
	const recordMistake = (0, import_react.useCallback)(() => {
		if (!playing) return;
		const nextMistakes = mistakes + 1;
		const nextScore = Math.max(0, score - 3);
		const nextPenalties = penalties + 3;
		setMistakes(nextMistakes);
		setCombo(0);
		setPenalties(nextPenalties);
		setScore(nextScore);
		pulse("miss");
		if (gameMode === "survival") if (playerMode === "multi") {
			const nextLives = Math.max(0, sharedRound.lives - 1);
			channelRef.current?.setData((draft) => {
				draft.lives = nextLives;
				if (nextLives === 0) draft.status = "ended";
			});
		} else {
			const nextLives = Math.max(0, survivalLives - 1);
			setSurvivalLives(nextLives);
			if (nextLives === 0) finishRound(0, 0, completed, completed, setsCompleted, {
				score: nextScore,
				mistakes: nextMistakes,
				penalties: nextPenalties
			}, "All lives lost");
		}
	}, [
		playing,
		gameMode,
		playerMode,
		sharedRound.lives,
		survivalLives,
		completed,
		setsCompleted,
		mistakes,
		score,
		penalties,
		finishRound
	]);
	const advancePlaylist = (0, import_react.useCallback)(() => {
		if (playerMode === "multi") {
			const nextIndex = sharedRound.playlistIndex + 1;
			if (nextIndex >= sharedRound.playlist.length) {
				if (gameMode === "survival") {
					const nextSet = sharedRound.setNumber + 1;
					const nextDifficulty = sharedRound.difficulty + 1;
					channelRef.current?.setData((draft) => {
						draft.playlist = makePlaylist(SURVIVAL_SET_SIZE, nextDifficulty);
						draft.playlistIndex = 0;
						draft.challengeStartedAt = Date.now();
						draft.setNumber = nextSet;
						draft.difficulty = nextDifficulty;
					});
					return;
				}
				channelRef.current?.setData((draft) => {
					draft.status = "ended";
					draft.playlistIndex = draft.playlist.length;
				});
				return;
			}
			channelRef.current?.setData((draft) => {
				draft.playlistIndex = nextIndex;
				draft.challengeStartedAt = Date.now();
			});
			return;
		}
		const nextIndex = playlistIndex + 1;
		if (nextIndex >= (gameMode === "survival" ? SURVIVAL_SET_SIZE : PLAYLIST_SIZE)) {
			if (gameMode === "survival") {
				setSetsCompleted((value) => value + 1);
				const nextDifficulty = survivalDifficulty + 1;
				setSurvivalDifficulty(nextDifficulty);
				setPlaylistIndex(0);
				setChallenge(makePlaylist(SURVIVAL_SET_SIZE, nextDifficulty)[0]);
			} else finishRound(gameMode === "time-trial" ? timeLeft : 0, survivalLives, PLAYLIST_SIZE, PLAYLIST_SIZE, setsCompleted);
			return;
		}
		setPlaylistIndex(nextIndex);
		setChallenge((current) => makeChallenge(gameMode === "survival" ? survivalDifficulty : 1, current.type));
	}, [
		playerMode,
		sharedRound.playlistIndex,
		sharedRound.playlist.length,
		sharedRound.setNumber,
		sharedRound.difficulty,
		gameMode,
		playlistIndex,
		survivalDifficulty,
		survivalLives,
		setsCompleted,
		finishRound,
		timeLeft
	]);
	const completeAction = (0, import_react.useCallback)(() => {
		if (!playing) return;
		if (playerMode === "multi" && selectedColor !== activeChallenge.color) {
			recordMistake();
			return;
		}
		const responseMs = challengeStartedAt ? Math.max(0, Date.now() - challengeStartedAt) : 0;
		const nextCombo = combo + 1;
		const base = 10;
		const comboPoints = Math.min(nextCombo, 10);
		const difficultyPoints = effectiveGameMode === "survival" ? survivalTuning.difficultyBonus : Math.max(0, activeChallenge.difficulty - 1) * 3;
		setCombo(nextCombo);
		setBestCombo((value) => Math.max(value, nextCombo));
		setCorrectActions((value) => value + 1);
		setResponseTotalMs((value) => value + responseMs);
		setBasePoints((value) => value + base);
		setComboBonus((value) => value + comboPoints);
		setDifficultyBonus((value) => value + difficultyPoints);
		const nextScore = score + base + comboPoints + difficultyPoints;
		const nextBestCombo = Math.max(bestCombo, nextCombo);
		const nextResponseTotal = responseTotalMs + responseMs;
		const nextBasePoints = basePoints + base;
		const nextComboBonus = comboBonus + comboPoints;
		const nextDifficultyBonus = difficultyBonus + difficultyPoints;
		setScore(nextScore);
		pulse("hit");
		if (activeChallenge.type === "fortified" && activeChallenge.hitsRemaining > 1) {
			if (playerMode === "multi") channelRef.current?.setData((draft) => {
				draft.playlist[draft.playlistIndex].hitsRemaining -= 1;
			});
			else setChallenge((current) => ({
				...current,
				hitsRemaining: current.hitsRemaining - 1
			}));
			return;
		}
		setCompleted(completed + 1);
		if (playerMode === "solo" && gameMode !== "survival" && playlistIndex >= PLAYLIST_SIZE - 1) {
			finishRound(gameMode === "time-trial" ? timeLeft : 0, survivalLives, PLAYLIST_SIZE, PLAYLIST_SIZE, setsCompleted, {
				score: nextScore,
				correctActions: correctActions + 1,
				bestCombo: nextBestCombo,
				averageResponse: nextResponseTotal ? Math.round(nextResponseTotal / (correctActions + 1)) : 0,
				basePoints: nextBasePoints,
				comboBonus: nextComboBonus,
				difficultyBonus: nextDifficultyBonus
			}, "Playlist completed");
			return;
		}
		advancePlaylist();
	}, [
		playing,
		playerMode,
		selectedColor,
		activeChallenge,
		recordMistake,
		challengeStartedAt,
		combo,
		score,
		bestCombo,
		responseTotalMs,
		basePoints,
		comboBonus,
		difficultyBonus,
		completed,
		playlistIndex,
		correctActions,
		advancePlaylist,
		finishRound,
		gameMode,
		timeLeft,
		survivalLives,
		setsCompleted
	]);
	(0, import_react.useEffect)(() => {
		if (!playing || effectiveGameMode !== "survival" || !challengeStartedAt) return;
		const timer = window.setInterval(() => {
			const elapsed = Math.max(0, (Date.now() - challengeStartedAt) / 1e3);
			const remaining = Math.max(0, survivalChallengeSeconds - elapsed);
			setChallengeTimeLeft(remaining);
			if (remaining <= 0) {
				const hadLives = playerMode === "multi" ? sharedRound.lives : survivalLives;
				if (!(playerMode !== "multi" || players.filter((p) => p.color).sort((a, b) => a.id.localeCompare(b.id))[0]?.isMe)) return;
				recordMistake();
				if (playerMode === "multi") {
					if (hadLives > 1) advancePlaylist();
				} else if (hadLives > 1) advancePlaylist();
			}
		}, 100);
		return () => window.clearInterval(timer);
	}, [
		playing,
		effectiveGameMode,
		challengeStartedAt,
		survivalChallengeSeconds,
		playerMode,
		sharedRound.lives,
		survivalLives,
		recordMistake,
		advancePlaylist,
		players
	]);
	const beginRound = () => {
		if (playerMode === "multi" && !selectedColor) return;
		setSummary(null);
		setScore(0);
		setCombo(0);
		setBestCombo(0);
		setCorrectActions(0);
		setMistakes(0);
		setCompleted(0);
		setSetsCompleted(0);
		setResponseTotalMs(0);
		setBasePoints(0);
		setComboBonus(0);
		setDifficultyBonus(0);
		setPenalties(0);
		setSurvivalLives(SURVIVAL_LIVES);
		setSurvivalDifficulty(1);
		setPlaylistIndex(0);
		setPeakDifficulty(1);
		setEndReason("");
		setChallengeTimeLeft(gameMode === "survival" ? survivalProfile(1).challengeSeconds : 0);
		const started = Date.now();
		setRoundStartedAt(started);
		setChallengeStartedAt(started);
		if (playerMode === "multi") {
			const playlist = gameMode === "survival" ? makePlaylist(SURVIVAL_SET_SIZE, 1) : makePlaylist(PLAYLIST_SIZE, 1);
			channelRef.current?.setData((draft) => {
				draft.status = "playing";
				draft.startedAt = started;
				draft.challengeStartedAt = started;
				draft.roundId += 1;
				draft.gameMode = gameMode;
				draft.playlist = playlist;
				draft.playlistIndex = 0;
				draft.setNumber = 1;
				draft.difficulty = 1;
				draft.lives = SURVIVAL_LIVES;
			});
			setTimeLeft(gameMode === "time-trial" ? TIME_TRIAL_SECONDS : 0);
			return;
		}
		setChallenge(makePlaylist(gameMode === "survival" ? SURVIVAL_SET_SIZE : PLAYLIST_SIZE, 1)[0]);
		setTimeLeft(gameMode === "time-trial" ? TIME_TRIAL_SECONDS : 0);
		setPlaying(true);
	};
	const chooseColor = (color) => {
		if (!players.some((player) => player.color === color && !player.isMe) && !playing) setSelectedColor(color);
	};
	const switchPlayerMode = (next) => {
		if (playing) return;
		setPlayerMode(next);
		setSummary(null);
		setScore(0);
		setCombo(0);
		setCorrectActions(0);
		setMistakes(0);
		setSelectedColor(next === "multi" ? selectedColor : null);
	};
	const switchGameMode = (next) => {
		if (playing) return;
		setGameMode(next);
		setSummary(null);
		setScore(0);
		setCombo(0);
		setCorrectActions(0);
		setMistakes(0);
		setCompleted(0);
		setSetsCompleted(0);
	};
	const arenaMiss = (event) => {
		if (!event.target.closest(".challenge-target, .drag-token, .drop-zone, .start-panel, .battle-standard")) recordMistake();
	};
	const moveDraggedRune = (event) => {
		if (!dragging || !arenaRef.current) return;
		const rect = arenaRef.current.getBoundingClientRect();
		setDragPosition({
			x: Math.max(5, Math.min(95, (event.clientX - rect.left) / rect.width * 100)),
			y: Math.max(8, Math.min(92, (event.clientY - rect.top) / rect.height * 100))
		});
	};
	const releaseDraggedRune = (event) => {
		if (!dragging) return;
		event.stopPropagation();
		setDragging(false);
		const drop = dropRef.current?.getBoundingClientRect();
		const landed = Boolean(drop && event.clientX >= drop.left && event.clientX <= drop.right && event.clientY >= drop.top && event.clientY <= drop.bottom);
		setDragPosition(null);
		if (landed) completeAction();
		else recordMistake();
	};
	const accuracy = (0, import_react.useMemo)(() => {
		const attempts = correctActions + mistakes;
		return attempts === 0 ? 100 : Math.round(correctActions / attempts * 100);
	}, [correctActions, mistakes]);
	const occupiedColors = new Set(players.map((player) => player.color));
	const currentPlaylistSize = effectiveGameMode === "survival" ? SURVIVAL_SET_SIZE : PLAYLIST_SIZE;
	const currentSetProgress = effectiveGameMode === "survival" ? playerMode === "multi" ? sharedRound.playlistIndex : completed % SURVIVAL_SET_SIZE : Math.min(activeIndex, currentPlaylistSize);
	const progressLabel = effectiveGameMode === "survival" ? `SET ${playerMode === "multi" ? sharedRound.setNumber : setsCompleted + 1}` : `${Math.min(currentSetProgress + 1, currentPlaylistSize)} / ${currentPlaylistSize}`;
	const isComplete = summary !== null;
	const canStart = playerMode === "solo" || Boolean(selectedColor && playReady && players.length <= MULTI_MAX_PLAYERS);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "game-shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "topbar",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "brand",
					href: "#game",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "brand-mark",
						children: "RS"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "RUNE STRIKE" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "connection",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: playReady ? "status-dot online" : "status-dot" }), playReady ? "Shared realm online" : "Connecting…"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "intro",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Precision trials in the shared realm"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
					"Choose your trial.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Master every rune." })
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "setup-panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "label",
						children: "1 · PLAYER TYPE"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "player-mode-switch",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: playerMode === "solo" ? "selected" : "",
							onClick: () => switchPlayerMode("solo"),
							disabled: playing,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "SINGLE PLAYER" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Your own performance run" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: playerMode === "multi" ? "selected" : "",
							onClick: () => switchPlayerMode("multi"),
							disabled: playing,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "MULTIPLAYER" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Up to four rune keepers" })]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "game-mode-panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mode-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "label",
						children: "2 · CHOOSE GAME MODE"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Select the ruleset before starting your round." })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "game-mode-grid",
					children: Object.keys(MODE_INFO).map((item, index) => {
						const info = MODE_INFO[item];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: `game-mode-card ${gameMode === item ? "selected" : ""}`,
							onClick: () => switchGameMode(item),
							disabled: playing,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: info.label }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: info.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: info.description })
							]
						}, item);
					})
				})]
			}),
			playerMode === "multi" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "lobby-strip",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "label",
						children: "3 · CLAIM YOUR RUNE"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pick one color before the round. Once the game starts, only that color is valid for you." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "color-slots",
						children: COLORS.map((color) => {
							const occupied = occupiedColors.has(color.id);
							const mine = selectedColor === color.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: `color-slot ${mine ? "mine" : ""} ${occupied && !mine ? "occupied" : ""}`,
								style: { "--rune-color": color.hex },
								onClick: () => chooseColor(color.id),
								disabled: occupied && !mine || playing,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: color.glyph }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: color.name }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: mine ? "YOUR RUNE" : occupied ? "TAKEN" : "AVAILABLE" })
								]
							}, color.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "player-count",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: players.length }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"/ 4",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"PLAYERS"
						] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "game",
				className: "game-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "arena-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "arena-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "label",
							children: [
								modeName(gameMode),
								" · ",
								playerMode === "solo" ? "SINGLE PLAYER" : `ROUND ${sharedRound.roundId}`
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: MODE_INFO[gameMode].title })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "timer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: effectiveGameMode === "time-trial" ? timeLeft.toString().padStart(2, "0") : progressLabel }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: effectiveGameMode === "time-trial" ? "SECONDS" : effectiveGameMode === "survival" ? `DIFFICULTY ${activeDifficulty}` : "PLAYLIST" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: arenaRef,
						className: `arena ${flash ? `arena-${flash}` : ""} ${effectiveGameMode === "survival" ? `survival-d${Math.min(10, activeDifficulty)}` : ""}`,
						onClick: arenaMiss,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "arena-grid-lines" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "moon" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mission-pill",
								children: [
									effectiveGameMode === "survival" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "survival-clock",
										children: [
											challengeTimeLeft.toFixed(1),
											"s · D",
											activeDifficulty
										]
									}),
									activeChallenge.type === "strike" && "CLICK THE RUNE ONCE",
									activeChallenge.type === "fortified" && `CLICK ${activeChallenge.hitsRemaining} MORE ${activeChallenge.hitsRemaining === 1 ? "TIME" : "TIMES"}`,
									activeChallenge.type === "drag" && "DRAG THE RUNE INTO THE ALTAR"
								]
							}),
							activeChallenge.type !== "drag" ? playerMode === "multi" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "multi-rune-board",
								children: COLORS.map((color, index) => {
									const isTarget = color.id === activeChallenge.color;
									const positions = [
										{
											left: "23%",
											top: "33%"
										},
										{
											left: "73%",
											top: "33%"
										},
										{
											left: "28%",
											top: "70%"
										},
										{
											left: "72%",
											top: "70%"
										}
									];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: `challenge-target rune-${color.id} ${isTarget ? "target-rune" : "decoy-rune"}`,
										style: {
											left: positions[index].left,
											top: positions[index].top,
											"--rune-color": color.hex,
											"--survival-scale": effectiveGameMode === "survival" ? survivalTuning.targetScale : 1,
											"--move-speed": `${Math.max(0, survivalTuning.moveSpeed)}s`
										},
										onClick: (event) => {
											event.stopPropagation();
											if (!playing) return;
											if (!isTarget) {
												recordMistake();
												return;
											}
											completeAction();
										},
										disabled: !playing,
										"aria-label": `${color.name} rune`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "target-core",
												children: color.glyph
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "target-ring" }),
											isTarget && activeChallenge.type === "fortified" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hit-pips",
												children: Array.from({ length: activeChallenge.hitsRemaining }).map((_, hitIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}, hitIndex))
											})
										]
									}, color.id);
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: `challenge-target rune-${activeRune.id}`,
								style: {
									left: `${activeChallenge.x}%`,
									top: `${activeChallenge.y}%`,
									"--rune-color": activeRune.hex,
									"--survival-scale": effectiveGameMode === "survival" ? survivalTuning.targetScale : 1,
									"--move-speed": `${Math.max(0, survivalTuning.moveSpeed)}s`
								},
								onClick: (event) => {
									event.stopPropagation();
									completeAction();
								},
								disabled: !playing,
								"aria-label": `${activeRune.name} rune target, ${activeChallenge.hitsRemaining} hits remaining`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "target-core",
										children: activeRune.glyph
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "target-ring" }),
									activeChallenge.type === "fortified" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hit-pips",
										children: Array.from({ length: activeChallenge.hitsRemaining }).map((_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}, index))
									})
								]
							}) : playerMode === "multi" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "multi-drag-board",
								children: COLORS.map((color, index) => {
									const positions = [
										{
											left: "22%",
											top: "34%"
										},
										{
											left: "73%",
											top: "34%"
										},
										{
											left: "27%",
											top: "66%"
										},
										{
											left: "72%",
											top: "66%"
										}
									];
									const isTarget = color.id === activeChallenge.color;
									const defaultX = Number.parseFloat(positions[index].left);
									const defaultY = Number.parseFloat(positions[index].top);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: `drag-token rune-${color.id} ${isTarget && dragging ? "dragging" : ""}`,
										style: {
											left: `${isTarget && dragging ? dragPosition?.x ?? defaultX : defaultX}%`,
											top: `${isTarget && dragging ? dragPosition?.y ?? defaultY : defaultY}%`,
											"--rune-color": color.hex,
											"--survival-scale": effectiveGameMode === "survival" ? survivalTuning.targetScale : 1,
											"--move-speed": `${Math.max(0, survivalTuning.moveSpeed)}s`
										},
										onClick: (event) => {
											event.stopPropagation();
											if (!playing) return;
											if (!isTarget) recordMistake();
										},
										onPointerDown: (event) => {
											event.stopPropagation();
											if (!playing) return;
											if (!isTarget) {
												recordMistake();
												return;
											}
											event.currentTarget.setPointerCapture(event.pointerId);
											setDragging(true);
										},
										onPointerMove: isTarget ? moveDraggedRune : void 0,
										onPointerUp: isTarget ? releaseDraggedRune : void 0,
										"aria-label": `Drag the ${color.name} rune to the altar`,
										children: [color.glyph, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: isTarget ? "DRAG" : "DECOY" })]
									}, color.id);
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: `drag-token rune-${activeRune.id} ${dragging ? "dragging" : ""}`,
								style: {
									left: `${dragPosition?.x ?? activeChallenge.x}%`,
									top: `${dragPosition?.y ?? activeChallenge.y}%`,
									"--rune-color": activeRune.hex,
									"--survival-scale": effectiveGameMode === "survival" ? survivalTuning.targetScale : 1,
									"--move-speed": `${Math.max(0, survivalTuning.moveSpeed)}s`
								},
								onPointerDown: (event) => {
									event.stopPropagation();
									if (!playing) return;
									event.currentTarget.setPointerCapture(event.pointerId);
									setDragging(true);
								},
								onPointerMove: moveDraggedRune,
								onPointerUp: releaseDraggedRune,
								"aria-label": `Drag the ${activeRune.name} rune to the altar`,
								children: [activeRune.glyph, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "DRAG" })]
							}) }),
							activeChallenge.type === "drag" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								ref: dropRef,
								className: `drop-zone ${dragging ? "ready" : ""}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "✧" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "ALTAR" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "shared-standard-v3",
								"can-move": "",
								className: "battle-standard",
								title: "Shared draggable war banner",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "⚑" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
									"SHARED",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"WAR BANNER"
								] })]
							}),
							!playing && !isComplete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "start-panel",
								onClick: (event) => event.stopPropagation(),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "start-rune",
										children: playerMode === "multi" && selectedColor ? COLORS.find((c) => c.id === selectedColor)?.glyph : "ᚱ"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: playerMode === "multi" && !selectedColor ? "Claim a rune first" : MODE_INFO[gameMode].title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: playerMode === "multi" ? "Choose your color above, then begin the shared round." : MODE_INFO[gameMode].description }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "primary-button",
										onClick: beginRound,
										disabled: !canStart,
										children: playerMode === "multi" ? "BEGIN MULTIPLAYER" : `BEGIN ${MODE_INFO[gameMode].label}`
									})
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "side-panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "score-block",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "label",
									children: "YOUR PERFORMANCE"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "big-score",
									children: score.toLocaleString()
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "metric-grid",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["COMBO ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: ["×", combo] })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["MISTAKES ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
											className: "danger",
											children: mistakes
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ACCURACY ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [accuracy, "%"] })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["BEST ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: best })] })
									]
								})
							]
						}),
						playerMode === "multi" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "leader-block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "section-heading",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "label",
									children: "LIVE PARTY"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Rune keepers" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "rune-count",
									children: [players.length, "/4"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "player-list",
								children: [players.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No rune keepers have joined." }), [...players].sort((a, b) => b.score - a.score).map((player, index) => {
									const rune = COLORS.find((color) => color.id === player.color);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "player-row",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "rank",
												children: ["0", index + 1]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
												style: { background: rune.hex },
												children: rune.glyph
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: player.isMe ? "YOU" : `${rune.name.toUpperCase()} PLAYER` }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: player.score }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [player.mistakes, " MISTAKES"] })
										]
									}, player.id);
								})]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mechanics-block",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "label",
									children: "CURRENT PLAYLIST"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "playlist-meter",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${Math.min(100, currentSetProgress / currentPlaylistSize * 100)}%` } })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "playlist-copy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [
										currentSetProgress,
										" / ",
										currentPlaylistSize
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: effectiveGameMode === "survival" ? `${playerMode === "multi" ? Math.max(0, sharedRound.setNumber - 1) : setsCompleted} sets cleared · difficulty ${activeDifficulty}` : "trials completed" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: activeChallenge.type === "strike" ? "active" : "",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "✦" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Swift strike" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "One precise click" })] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: activeChallenge.type === "fortified" ? "active" : "",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "◈" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Break the seal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Multiple rapid clicks" })] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: activeChallenge.type === "drag" ? "active" : "",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "✥" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Carry the rune" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Drag into the altar" })] })]
									})
								] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rules-block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "label",
								children: playerMode === "multi" ? "MULTIPLAYER RULES" : "MODE RULES"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: playerMode === "multi" ? "Every player chooses one rune color before starting. Only your claimed color is valid; touching another color is a mistake." : MODE_INFO[gameMode].description })]
						})
					]
				})]
			}),
			summary && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "summary-panel",
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "summary-hero",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "label",
								children: ["ROUND COMPLETE · ", modeName(summary.mode)]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Your chronicle is recorded." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								summary.accuracy,
								"% accuracy across ",
								summary.completed,
								" completed trials. ",
								summary.endReason
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "summary-grid",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "summary-score",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "label",
										children: "FINAL SCORE"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: summary.score.toLocaleString() }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: summary.mode === "survival" ? `${summary.setsCompleted} complete sets` : summary.timeRemaining ? `${summary.timeRemaining}s remaining` : `${summary.timeUsed}s used` })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "label",
								children: "PERFORMANCE"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Accuracy" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [summary.accuracy, "%"] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Correct actions" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: summary.correctActions })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Mistakes" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "danger",
									children: summary.mistakes
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Best combo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: ["×", summary.bestCombo] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Avg. response" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [summary.averageResponse, " ms"] })] })
							] })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "label",
								children: "SCORE ANALYSIS"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Base points" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: ["+", summary.basePoints] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Combo bonus" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: ["+", summary.comboBonus] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Difficulty bonus" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: ["+", summary.difficultyBonus] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Mistake penalties" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
									className: "danger",
									children: ["−", summary.penalties]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Lives remaining" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: summary.livesRemaining })] }),
								summary.mode === "survival" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Peak difficulty" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: ["D", summary.peakDifficulty] })] })
							] })] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "primary-button",
						onClick: () => {
							setSummary(null);
							setScore(0);
							setCompleted(0);
						},
						children: "BACK TO MODE SELECT"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "BUILT WITH PLAYHTML" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GAME MODES · PLAYLISTS · LIVE PRESENCE · MAXIMUM FOUR PLAYERS" })] })
		]
	});
}
//#endregion
export { Home as default };
