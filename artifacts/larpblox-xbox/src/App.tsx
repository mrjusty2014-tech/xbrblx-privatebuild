import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Router as WouterRouter, useLocation } from 'wouter';
import { Search, Settings, X, ChevronRight, Gamepad2, Volume2, Heart, Sparkles, Plus, ArrowLeft, Star, ThumbsUp, ThumbsDown, AlertTriangle } from 'lucide-react';
import planeCrashCover from '@assets/larpblox-classic-plane-crash.jpg';
import wordmark from '@assets/Roblox-Logo-2010_1796406601377.png';
import busCover from '@assets/larpblox-classic-bus.jpg';
import robloxCover from '@assets/larpblox-classic-roblox-tile.jpg';
import slideCover from '@assets/larpblox-classic-slide-top.jpg';
import techQuestCover from '@assets/larpblox-classic-techquest.jpg';
import slideRecentCover from '@assets/larpblox-classic-slide-bottom.jpg';
import ragdollCover from '@assets/larpblox-classic-ragdoll.jpg';
import dpcCover from '@assets/larpblox-classic-dpc.jpg';
import bloxxburgCover from '@assets/larpblox-classic-bloxburg.jpg';
import myPlaceCover from '@assets/larpblox-classic-my-games.jpg';
import classicAtmosphere from '@assets/larpblox-classic-atmosphere.jpg';
import avatarRender from '@assets/larpblox-classic-avatar-render.jpg';
import naturalDisasterCover from '@assets/larpblox-classic-natural-disaster.jpg';
import naturalDisasterAltCover from '@assets/larpblox-classic-natural-disaster-alt.jpg';
import popularSkyCover from '@assets/larpblox-classic-popular-sky.jpg';
import hideBodyCover from '@assets/larpblox-classic-hide-body.jpg';
import featuredNaturalCover from '@assets/larpblox-classic-featured-natural.jpg';
import featuredNaturalAltCover from '@assets/larpblox-classic-featured-natural-alt.jpg';
import featuredSkyCover from '@assets/larpblox-classic-featured-sky.jpg';
import featuredHideBodyCover from '@assets/larpblox-classic-featured-hide-body.jpg';
import topRatedWorldCover from '@assets/larpblox-classic-top-rated-world.jpg';
import topRatedStudsCover from '@assets/larpblox-classic-top-rated-studs.jpg';
import topRatedPlatformCover from '@assets/larpblox-classic-top-rated-platform.jpg';
import topRatedPizzaCover from '@assets/larpblox-classic-top-rated-pizza.jpg';

type Game = {
  id: string;
  title: string;
  genre: string;
  players: string;
  glyph: string;
  color: string;
  description: string;
  cover?: string;
};

const games: Game[] = [
  { id: 'plane-crash', title: 'Plane Crash Sandbox', genre: 'Sandbox', players: '842 playing', glyph: 'CRASH', color: '#172b32', description: 'A physics playground for building, testing, and spectacularly breaking your aircraft.', cover: planeCrashCover },
  { id: 'grg', title: 'g.r.g.', genre: 'Driving', players: '420 playing', glyph: 'BUS', color: '#172b32', description: 'Take the old bus out for a drive in this community classic.', cover: busCover },
  { id: 'slide-down', title: "Slide Down a Hilln't", genre: 'Adventure', players: '2.1K playing', glyph: 'SLIDE', color: '#172b32', description: 'Find a hill, pick your ride, and see how far you can slide.', cover: slideCover },
  { id: 'ragdoll', title: 'Ragdoll Sandbox', genre: 'Sandbox', players: '1.4K playing', glyph: 'RAGDOLL', color: '#172b32', description: 'A playful physics sandbox full of wild jumps and soft landings.', cover: ragdollCover },
  { id: 'roblox', title: 'Roblox', genre: 'Classic', players: 'Online', glyph: 'ROBLOX', color: '#172b32', description: 'The familiar starting place for all your favorite worlds.', cover: robloxCover },
  { id: 'dpc', title: 'DPC', genre: 'Adventure', players: 'Online', glyph: 'DPC', color: '#172b32', description: 'Set off for another visit to a colorful little planet.', cover: dpcCover },
  { id: 'tech-quest', title: 'Tech Quest', genre: 'Adventure', players: 'Classic', glyph: 'TECH QUEST', color: '#172b32', description: 'A familiar adventure from the old games shelf.', cover: techQuestCover },
  { id: 'bloxxburg', title: 'Bloxburg', genre: 'Life sim', players: '5.7K playing', glyph: 'BLOXBURG', color: '#172b32', description: 'Build a place of your own and take a quiet afternoon in town.', cover: bloxxburgCover },
  { id: 'my-place', title: 'My Games', genre: 'Classic', players: 'Your collection', glyph: 'MY PLACE', color: '#172b32', description: 'Your saved worlds, waiting for another visit.', cover: myPlaceCover },
  { id: 'natural-disaster', title: 'Natural Disaster Survival', genre: 'Survival', players: 'Classic', glyph: 'NDS', color: '#168fc3', description: 'Find shelter and outlast the next disaster.', cover: naturalDisasterCover },
  { id: 'hide-body', title: 'Hide a Body and Stuff', genre: 'Classic', players: 'Classic', glyph: 'HIDE', color: '#192b35', description: 'A strange old-world favorite from the classic games list.', cover: hideBodyCover },
  { id: 'world-1', title: 'World 1', genre: 'Obby', players: 'Classic', glyph: 'WORLD 1', color: '#4b9ecc', description: 'Make your way through a classic obstacle course.', cover: topRatedWorldCover },
  { id: 'pizza-place', title: "Tiramini's Fresh Pizza", genre: 'Roleplay', players: 'Classic', glyph: 'PIZZA', color: '#63aec1', description: 'Step inside a familiar neighborhood pizza place.', cover: topRatedPizzaCover },
];

const recentGameIds = ['roblox', 'slide-down', 'dpc'];
const ownedGameIds = ['bloxxburg', 'my-place'];

function gamesById(ids: string[]) {
  return ids
    .map((id) => games.find((game) => game.id === id))
    .filter((game): game is Game => game !== undefined);
}
const friends = [
  { name: 'retroRex', initials: 'RR', status: 'In a game', color: '#a45e52' },
  { name: 'MiloBuilds', initials: 'MB', status: 'In the lobby', color: '#547d77' },
  { name: 'pixel.pal', initials: 'PP', status: 'Online', color: '#7a6791' },
];
const classicGameGroups = [
  {
    title: 'POPULAR',
    games: [
      { title: 'Natural Disaster Survival', image: naturalDisasterCover, gameId: 'natural-disaster' },
      { title: 'Natural Disaster Survival', image: naturalDisasterAltCover, gameId: 'natural-disaster' },
      { title: 'Classic game', image: popularSkyCover, gameId: 'ragdoll' },
      { title: 'Hide a Body and Stuff', image: hideBodyCover, gameId: 'hide-body' },
    ],
  },
  {
    title: 'FEATURED',
    games: [
      { title: 'Natural Disaster Survival', image: featuredNaturalCover, gameId: 'natural-disaster' },
      { title: 'Natural Disaster Survival', image: featuredNaturalAltCover, gameId: 'natural-disaster' },
      { title: 'Classic game', image: featuredSkyCover, gameId: 'ragdoll' },
      { title: 'Hide a Body and Stuff', image: featuredHideBodyCover, gameId: 'hide-body' },
    ],
  },
  {
    title: 'TOP RATED',
    games: [
      { title: 'World 1', image: topRatedWorldCover, gameId: 'world-1' },
      { title: 'Classic obby', image: topRatedStudsCover, gameId: 'world-1' },
      { title: 'Classic building game', image: topRatedPlatformCover, gameId: 'world-1' },
      { title: "Tiramini's Fresh Pizza", image: topRatedPizzaCover, gameId: 'pizza-place' },
    ],
  },
];
const tabs = ['Home', 'Avatar', 'Games', 'Friends', 'Robux'];
const tabPaths: Record<string, string> = {
  Home: '/',
  Avatar: '/avatar',
  Games: '/games',
  Friends: '/friends',
  Robux: '/robux',
};
const pathTabs: Record<string, string> = Object.fromEntries(
  Object.entries(tabPaths).map(([name, path]) => [path, name]),
);

function Home() {
  const [location, setLocation] = useLocation();
  const [tab, setTab] = useState(() => pathTabs[location] ?? 'Home');
  const [titlePhase, setTitlePhase] = useState<'title' | 'loading' | 'transitioning' | 'home'>('title');
  const selected = useMemo(() => {
    const match = location.match(/^\/game\/([^/]+)\/?$/);
    return match ? games.find(game => game.id === decodeURIComponent(match[1])) ?? null : null;
  }, [location]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [sound, setSound] = useState(true);
  const [motion, setMotion] = useState(true);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('larpblox-favorites');
      const parsed: unknown = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) && parsed.every(item => typeof item === 'string')
        ? parsed
        : ['plane-crash', 'grg', 'slide-down', 'ragdoll'];
    } catch {
      return ['plane-crash', 'grg', 'slide-down', 'ragdoll'];
    }
  });
  const [sentRequests, setSentRequests] = useState<string[]>([]);
  const [selectedFriendName, setSelectedFriendName] = useState(friends[0].name);
  const [featuredBrowseOpen, setFeaturedBrowseOpen] = useState(false);
  const selectedFriend = friends.find(friend => friend.name === selectedFriendName) ?? friends[0];
  const [notice, setNotice] = useState('');
  const avatarCollection = [
    { id: 'casey', name: 'Casey', image: 'avatar-collection-casey.png' },
    { id: 'pink', name: 'Summer', image: 'avatar-collection-pink.png' },
    { id: 'classic', name: 'Classic', image: 'avatar-collection-classic.png' },
    { id: 'redhead', name: 'Riley', image: 'avatar-collection-redhead.png' },
  ];
  const avatarCatalog = [
    { id: 'octopus', name: 'Octopus Pal', image: 'avatar-catalog-octopus.png' },
    { id: 'runner', name: 'Runner', image: 'avatar-catalog-runner.png' },
    { id: 'hood', name: 'Hooded Hero', image: 'avatar-catalog-hood.png' },
    { id: 'block', name: 'Block Buddy', image: 'avatar-catalog-block.png' },
  ];
  const [selectedAvatar, setSelectedAvatar] = useState('casey');
  const [ownedAvatars, setOwnedAvatars] = useState<string[]>(['casey', 'pink', 'classic', 'redhead']);
  const [equippedAvatar, setEquippedAvatar] = useState('current');
  const [avatarNotice, setAvatarNotice] = useState('');
  const audioRef = useRef<HTMLAudioElement>(null);
  const buttonPressAudioRef = useRef<HTMLAudioElement>(null);
  const screenChangeAudioRef = useRef<HTMLAudioElement>(null);
  const startSequenceRef = useRef(false);
  const soundRef = useRef(sound);
  soundRef.current = sound;

  const filteredGames = useMemo(() => games.filter(game => `${game.title} ${game.genre}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const toggleFavorite = (id: string) => setFavorites(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);

  useEffect(() => {
    try { localStorage.setItem('larpblox-favorites', JSON.stringify(favorites)); } catch { /* Storage may be unavailable in private browsing. */ }
  }, [favorites]);
  const openGame = (game: Game) => { setNotice(''); setLocation(`/game/${encodeURIComponent(game.id)}`); };
  const goBackFromGame = () => setLocation('/games');
  const beginExperience = () => {
    if (startSequenceRef.current) return;
    startSequenceRef.current = true;
    setTitlePhase('loading');
    const buttonPress = buttonPressAudioRef.current;
    if (buttonPress) {
      buttonPress.currentTime = 0;
      void buttonPress.play().catch(() => {});
    }
    window.setTimeout(() => {
      const screenChange = screenChangeAudioRef.current;
      if (screenChange) {
        screenChange.currentTime = 0;
        void screenChange.play().catch(() => {});
      }
      setTitlePhase('transitioning');
      window.setTimeout(() => setTitlePhase('home'), 450);
    }, 1000);
  };
  const toggleSound = () => {
    const nextSound = !sound;
    setSound(nextSound);
    const audio = audioRef.current;
    if (!audio) return;
    if (nextSound) void audio.play().catch(() => {});
    else audio.pause();
  };
  const navigateToTab = (nextTab: string) => {
    setTab(nextTab);
    setFeaturedBrowseOpen(false);
    setLocation(tabPaths[nextTab] ?? '/');
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.32;

    const startMusic = () => {
      if (soundRef.current) void audio.play().catch(() => {});
    };
    startMusic();
    window.addEventListener('pointerdown', startMusic, { once: true });
    window.addEventListener('keydown', startMusic, { once: true });
    return () => {
      window.removeEventListener('pointerdown', startMusic);
      window.removeEventListener('keydown', startMusic);
      audio.pause();
    };
  }, []);

  useEffect(() => {
    if (titlePhase !== 'title') return;
    const beginOnKeyPress = (event: KeyboardEvent) => {
      if (event.repeat || ['Tab', 'Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) return;
      event.preventDefault();
      beginExperience();
    };
    window.addEventListener('keydown', beginOnKeyPress);
    return () => window.removeEventListener('keydown', beginOnKeyPress);
  }, [titlePhase]);

  useEffect(() => {
    setTab(pathTabs[location] ?? 'Home');
  }, [location]);

  useEffect(() => {
    if (titlePhase !== 'home') return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { if (selected) goBackFromGame(); setSettingsOpen(false); setSearchOpen(false); return; }
      if (event.key === '/' && !selected && !settingsOpen) { event.preventDefault(); setSearchOpen(true); return; }
        if (selected || settingsOpen || searchOpen) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        const nextTab = tabs[(tabs.indexOf(tab) + direction + tabs.length) % tabs.length];
        setTab(nextTab);
        setLocation(tabPaths[nextTab]);
      }
      if (event.key === 'Enter' && tab === 'Home') openGame(games[0]);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected, settingsOpen, searchOpen, tab, setLocation, titlePhase]);

  const tile = (game: Game, compact = false, extraClass = '') => (
    <button key={`${game.id}-${extraClass}`} className={`game-tile ${selected?.id === game.id ? 'selected' : ''} ${game.cover ? 'has-cover' : ''} ${extraClass}`} onClick={() => openGame(game)} data-testid={`card-game-${game.id}`} aria-label={`View ${game.title}`}>
      <div className={`tile-art ${game.cover ? 'has-cover' : ''}`} style={{ '--tile': game.color } as CSSProperties}>
        {game.cover ? <img className="tile-cover" src={game.cover} alt="" /> : <div className="tile-glyph">{game.glyph}</div>}
      </div>
      <div className="tile-label">{game.title}<small>{compact ? game.genre : game.players}</small></div>
    </button>
  );

  return (
    <>
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/xbox-one-menu-2015.m4a`}
        preload="auto"
        loop
        aria-hidden="true"
      />
      <audio ref={buttonPressAudioRef} src={`${import.meta.env.BASE_URL}audio/title-button-press.mp3`} preload="auto" aria-hidden="true" />
      <audio ref={screenChangeAudioRef} src={`${import.meta.env.BASE_URL}audio/screen-change.mp3`} preload="auto" aria-hidden="true" />

      {titlePhase !== 'home' && <button
        type="button"
        className={`title-screen ${titlePhase === 'transitioning' ? 'is-transitioning' : ''}`}
        onClick={beginExperience}
        aria-label="Press any button to begin"
        aria-busy={titlePhase !== 'title'}
        data-testid="button-begin-experience"
      >
        <img src={`${import.meta.env.BASE_URL}images/larpblox-title-screen.png`} alt="" draggable={false} />
        {titlePhase === 'loading' && <span className="title-screen-spinner" role="status" aria-label="Loading" />}
      </button>}

      {titlePhase === 'home' && <main className={`console-shell experience-enter ${motion ? '' : 'motion-disabled'}`} data-testid="page-console-home">
      <div
        className={`screen-frame ${tab === 'Home' ? 'home-frame' : 'classic-page-frame'}`}
        style={tab === 'Home' ? undefined : {
          backgroundImage: `linear-gradient(180deg, rgba(4, 20, 31, .17), rgba(4, 17, 27, .24)), url("${classicAtmosphere}")`,
        }}
      >
        <div className={`dashboard ${tab === 'Home' ? 'home-dashboard' : `classic-dashboard ${tab.toLowerCase()}-dashboard`}`}>
          {!selected && <header className="masthead">
            <button className="brand" onClick={() => navigateToTab('Home')} data-testid="button-brand-home" aria-label="Go to Home">
              <img className="classic-wordmark" src={wordmark} alt="Roblox" />
            </button>
          </header>}
          {!selected && <nav className={`nav-row ${tab === 'Home' ? 'home-nav' : 'classic-nav'}`} aria-label="Main navigation" data-testid="navigation-main">
            {tabs.map((item) => <button key={item} className={`nav-tab ${tab === item ? 'active' : ''}`} onClick={() => navigateToTab(item)} data-testid={`tab-${item.toLowerCase()}`} aria-current={tab === item ? 'page' : undefined}>
              {item}
            </button>)}
          </nav>}

          {selected && <section className="game-details-screen" data-testid={`page-game-${selected.id}`}>
            <div className="detail-back-row">
              <button className="detail-back" onClick={goBackFromGame} data-testid="button-back-to-games"><ArrowLeft size={22}/><span>{tab === 'Games' ? 'POPULAR' : 'GAMES'}</span></button>
            </div>
            <h1 className="detail-heading" data-testid={`text-game-title-${selected.id}`}>{selected.title}</h1>
            <div className="detail-columns">
              <div className="detail-cover-wrap">
                <div className={`detail-cover ${selected.cover ? 'has-cover' : ''}`} style={{ '--tile': selected.color } as CSSProperties}>
                  {selected.cover ? <img src={selected.cover} alt={`${selected.title} cover art`} /> : <span>{selected.glyph}</span>}
                </div>
              </div>
              <section className="detail-rating" aria-label="Rating and description">
                <h2>Rating and description</h2>
                <div className="rating-meter"><span className="rating-icon like"><ThumbsUp size={18}/></span><div className="rating-bars"><i/><i/><i/><i/><i/></div><span className="rating-icon dislike"><ThumbsDown size={18}/></span></div>
                <div className="rating-counts"><b>628</b><strong>Liked</strong><b>20</b></div>
                <p>{selected.id === 'natural-disaster' ? 'Quickly, run around in circles! Your life depends on it!' : selected.description}</p>
                <p className="detail-url">https://www.roblox.com/games/{selected.id === 'natural-disaster' ? '189707' : selected.id}/{selected.title.replaceAll(' ', '-')}</p>
              </section>
              <section className="detail-related">
                <h2>Related games</h2>
                <div className="related-grid">
                  {classicGameGroups[0].games.map((game, index) => {
                    const related = games.find(item => item.id === game.gameId) ?? games[0];
                    return <button key={`related-${index}`} onClick={() => openGame(related)} aria-label={`View ${game.title}`} data-testid={`related-game-${index}`}><img src={game.image} alt={game.title}/></button>;
                  })}
                </div>
              </section>
              <section className="detail-more">
                <h2>More details</h2>
                <dl><dt>Last Updated</dt><dd>11/11/2026</dd><dt>Creation Date</dt><dd>9/17/2026</dd><dt>Max Players</dt><dd>20</dd><dt>Created By</dt><dd className="creator"><img src={wordmark} alt=""/> Fork</dd></dl>
                <button className="report-game" onClick={() => setNotice('Report received for review.')}><AlertTriangle size={20}/>Report Game</button>
              </section>
            </div>
            {notice && <p className="detail-notice" role="status" data-testid="status-game-action">{notice}</p>}
            <div className="detail-actions">
              <button className="play-button" onClick={() => setNotice('This is a revival preview. Game launching is not connected.')} data-testid={`button-launch-${selected.id}`}>Play</button>
              <button className="favorited-button" onClick={() => toggleFavorite(selected.id)} data-testid={`button-favorite-${selected.id}`}><Star size={18} fill={favorites.includes(selected.id) ? 'currentColor' : 'none'}/>{favorites.includes(selected.id) ? 'Favorited' : 'Favorite'}</button>
            </div>
          </section>}

          {tab === 'Home' && !selected && (featuredBrowseOpen ? <section className="featured-browse-page" data-testid="section-featured-browse">
            <div className="featured-browse-heading">
              <button type="button" className="featured-back-button" onClick={() => setFeaturedBrowseOpen(false)}><ArrowLeft size={20}/> HOME</button>
              <div><h1>Featured Games</h1><p>GAMES SELECTED FOR THE ROBLOX COMMUNITY</p></div>
            </div>
            <div className="featured-browse-grid" data-testid="grid-featured-browse">
              {games.map((game, index) => <button type="button" className="featured-browse-tile" key={game.id} onClick={() => openGame(game)} aria-label={`View ${game.title}`} data-testid={`featured-browse-${game.id}`}>
                <img src={game.cover ?? classicGameGroups[1].games[index % classicGameGroups[1].games.length].image} alt="" />
                <span>{game.title}</span>
              </button>)}
            </div>
          </section> : <section className="home-layout classic-home xbox-home-reference" data-testid="section-home-dashboard">
            <aside className="home-profile xbox-home-profile">
              <div className="section-eyebrow">BloxxxyCoola518</div>
              <div className="avatar-feature"><img src={avatarRender} alt="Your Roblox avatar" /></div>
              <div className="section-eyebrow friend-activity-title">Friend Activity</div>
              <div className="friend-activity-empty">Your friends are not online.</div>
            </aside>
            <section className="home-column xbox-home-games-column">
              <div className="xbox-column-heading">Favorites</div>
              <div className="xbox-home-game-grid xbox-home-favorites" data-testid="grid-home-favorites">
                {gamesById(favorites).slice(0, 4).map((game, index) => <button type="button" className={`xbox-home-game-tile ${index === 0 ? 'primary' : ''}`} key={game.id} onClick={() => openGame(game)} aria-label={`Open favorite ${game.title}`}>
                  <img src={game.cover ?? classicGameGroups[0].games[index % classicGameGroups[0].games.length].image} alt="" />
                  <span>{game.title}</span>
                </button>)}
              </div>
              <button type="button" className="xbox-column-more" onClick={() => navigateToTab('Games')} aria-label="Browse games">···</button>
            </section>
            <section className="home-column xbox-home-games-column">
              <div className="xbox-column-heading">Recently Played</div>
              <div className="xbox-home-game-grid xbox-home-recent" data-testid="grid-home-recent">
                {gamesById(recentGameIds).slice(0, 4).map((game, index) => <button type="button" className={`xbox-home-game-tile ${index === 0 ? 'primary' : ''}`} key={game.id} onClick={() => openGame(game)} aria-label={`Open recently played ${game.title}`}>
                  <img src={game.cover ?? classicGameGroups[0].games[index % classicGameGroups[0].games.length].image} alt="" />
                  <span>{game.title}</span>
                </button>)}
              </div>
              <button type="button" className="xbox-column-more" onClick={() => navigateToTab('Games')} aria-label="Browse games">···</button>
            </section>
            <section className="home-featured xbox-featured-panel">
              <div className="xbox-featured-heading">
                <div className="section-eyebrow">Featured</div>
                <button type="button" className="xbox-featured-more" onClick={() => setFeaturedBrowseOpen(true)} aria-label="Browse featured games" data-testid="button-browse-featured">···</button>
              </div>
              <div className="home-featured-grid xbox-home-featured-grid" data-testid="grid-featured-home">
                {classicGameGroups[1].games.slice(0, 3).map((game, index) => <button type="button" className="featured-tile xbox-featured-tile" key={`featured-${index}`} onClick={() => openGame(games.find(item => item.id === game.gameId) ?? games[0])} aria-label={`View ${game.title}`} data-testid={`home-featured-${index}`}>
                  <img src={game.image} alt={game.title} />
                  <span>{game.title}</span>
                </button>)}
                {classicGameGroups[1].games.slice(1, 3).map((game, index) => <button type="button" className="featured-tile xbox-featured-tile xbox-featured-small" key={`featured-small-${index}`} onClick={() => openGame(games.find(item => item.id === game.gameId) ?? games[0])} aria-label={`View ${game.title}`}>
                  <img src={game.image} alt={game.title} />
                  <span>{game.title}</span>
                </button>)}
              </div>
              <button type="button" className="xbox-column-more" onClick={() => setFeaturedBrowseOpen(true)} aria-label="Browse featured games">···</button>
            </section>
          </section>)}

          {tab === 'Games' && !selected && <section className="classic-games-page" data-testid="section-games">
            <div className="classic-game-columns" data-testid="grid-classic-games">
              {classicGameGroups.map((group) => <div className="classic-game-column" key={group.title}>
                <div className="classic-section-title">{group.title}</div>
                <div className="classic-game-grid">
                  {group.games.map((game, index) => {
                    const selectedGame = games.find((item) => item.id === game.gameId) ?? games[0];
                    return <button
                      className="classic-game-card"
                      key={`${group.title}-${index}`}
                      onClick={() => openGame(selectedGame)}
                      aria-label={`View ${game.title}`}
                      data-testid={`classic-game-${group.title.toLowerCase().replaceAll(' ', '-')}-${index + 1}`}
                    >
                      <img src={game.image} alt="" />
                    </button>;
                  })}
                </div>
                <div className="classic-pager" aria-hidden="true">···</div>
              </div>)}
            </div>
          </section>}

          {tab === 'Avatar' && !selected && <section className="classic-avatar-page avatar-workbench" data-testid="section-avatar">
            <div className="classic-avatar-username">BloxxxyCoola518</div>
            <div className="classic-avatar-render">
              <img src={equippedAvatar === 'current' ? avatarRender : `${import.meta.env.BASE_URL}images/${avatarCollection.concat(avatarCatalog).find(item => item.id === equippedAvatar)?.image ?? avatarCollection[0].image}`} alt="Your selected classic Roblox avatar" />
            </div>
            <div className="avatar-right-panel">
              <div className="avatar-shelf">
                <div className="avatar-shelf-title">MY COLLECTION</div>
                <div className="avatar-card-row" role="list" aria-label="My avatar collection">
                  {avatarCollection.concat(avatarCatalog).filter(item => ownedAvatars.includes(item.id)).map(item => <button type="button" role="listitem" key={item.id} className={`avatar-item-card ${selectedAvatar === item.id ? 'selected' : ''}`} onClick={() => { setSelectedAvatar(item.id); setAvatarNotice(''); }} aria-pressed={selectedAvatar === item.id} data-testid={`avatar-collection-${item.id}`}>
                    <img src={`${import.meta.env.BASE_URL}images/${item.image}`} alt={`${item.name} avatar`} />
                    {selectedAvatar === item.id && <span className="avatar-item-name">{item.name}</span>}
                  </button>)}
                  <div className="avatar-shelf-edge" aria-hidden="true" />
                </div>
              </div>
              <div className="avatar-shelf avatar-catalog-shelf">
                <div className="avatar-shelf-title">CATALOG</div>
                <div className="avatar-card-row" role="list" aria-label="Avatar catalog">
                  {avatarCatalog.map(item => {
                    const owned = ownedAvatars.includes(item.id);
                    return <button type="button" role="listitem" key={item.id} className={`avatar-item-card catalog-item ${owned ? 'owned' : ''}`} onClick={() => { if (!owned) { setOwnedAvatars(current => [...current, item.id]); setSelectedAvatar(item.id); setAvatarNotice(`${item.name} added to your collection.`); } else { setSelectedAvatar(item.id); setAvatarNotice(`${item.name} is already in your collection.`); } }} aria-label={`${owned ? 'Select' : 'Get free'} ${item.name}`} data-testid={`avatar-catalog-${item.id}`}>
                      <img src={`${import.meta.env.BASE_URL}images/${item.image}`} alt="" />
                      {!owned && <span className="avatar-free-tag">FREE</span>}
                      {owned && <span className="avatar-owned-tag">OWNED</span>}
                    </button>;
                  })}
                  <div className="avatar-shelf-edge" aria-hidden="true" />
                </div>
              </div>
              {avatarNotice && <div className="avatar-notice" role="status">{avatarNotice}</div>}
            </div>
            <button type="button" className="avatar-swap-button" onClick={() => { setEquippedAvatar(selectedAvatar); setAvatarNotice(`${avatarCollection.concat(avatarCatalog).find(item => item.id === selectedAvatar)?.name ?? 'Avatar'} equipped.`); }} data-testid="button-swap-avatar">
              <span className="avatar-x-icon">X</span><span>SWAP AVATAR</span>
            </button>
          </section>}

          {tab === 'Friends' && !selected && <section className="friends-page" data-testid="section-friends">
            <div className="friends-titlebar">
              <div><h1>Friends</h1><p>YOUR FRIENDS ON LARPBLOX</p></div>
              <div className="friends-online-count"><i />{friends.length} ONLINE</div>
            </div>
            <div className="friends-console-layout">
              <div className="friends-roster" role="list" aria-label="Friends list">
                {friends.map(friend => <button type="button" role="listitem" className={`friend-console-row ${selectedFriendName === friend.name ? 'selected' : ''}`} key={friend.name} onClick={() => setSelectedFriendName(friend.name)} data-testid={`card-friend-${friend.name}`}>
                  <span className="friend-console-avatar" style={{ background: friend.color }}>{friend.initials}</span>
                  <span className="friend-console-copy"><b>{friend.name}</b><small>{friend.status}</small></span>
                  <span className="friend-presence-dot" />
                  <span className="friend-row-chevron">›</span>
                </button>)}
              </div>
              <section className="friend-inspect-panel" aria-label={`Details for ${selectedFriend.name}`}>
                <div className="friend-inspect-topline">GAMER CARD</div>
                <div className="friend-inspect-main">
                  <div className="friend-inspect-avatar" style={{ background: selectedFriend.color }}>{selectedFriend.initials}</div>
                  <div className="friend-inspect-copy"><h2>{selectedFriend.name}</h2><span><i />{selectedFriend.status.toUpperCase()}</span></div>
                </div>
                <div className="friend-inspect-divider" />
                <div className="friend-inspect-section"><small>PLAYER STATUS</small><p>{selectedFriend.status === 'In a game' ? 'Playing a game in the Larpblox community.' : selectedFriend.status === 'In the lobby' ? 'Hanging out in the Larpblox lobby.' : 'Online and available.'}</p></div>
                <div className="friend-inspect-section"><small>FRIENDSHIP</small><p>Connected to your friends list.</p></div>
                <button className="friend-request-button" onClick={() => setSentRequests(current => current.includes(selectedFriend.name) ? current : [...current, selectedFriend.name])} data-testid={`button-add-friend-${selectedFriend.name}`}>{sentRequests.includes(selectedFriend.name) ? 'REQUEST SENT' : 'SEND FRIEND REQUEST'}</button>
              </section>
            </div>
          </section>}

          {tab === 'Robux' && !selected && <section className="classic-robux-page" data-testid="section-robux">
            <div className="classic-robux-empty">There are no items for purchase right now, please try again later</div>
            <div className="classic-robux-balance">
              <span>My Balance:</span>
              <span className="classic-robux-symbol">R$</span>
              <span className="classic-robux-amount">0</span>
            </div>
          </section>}

          {!selected && <footer className="bottom-hint">
            <div />
            <div className="bottom-actions"><button className="search-trigger" onClick={() => { setQuery(''); setSearchOpen(true); }} data-testid="button-open-search"><span className="keycap square-key">□</span>Search</button>{tab !== 'Home' && <button className="settings-trigger" onClick={() => setSettingsOpen(true)} data-testid="button-open-settings"><span className="keycap">X</span><Settings size={13}/>Settings</button>}</div>
          </footer>}
        </div>
      </div>

      {searchOpen && <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSearchOpen(false); }}>
        <section className="modal search-modal" role="dialog" aria-modal="true" aria-labelledby="search-title" data-testid="dialog-search">
          <button className="modal-close" onClick={() => setSearchOpen(false)} aria-label="Close search" data-testid="button-close-search"><X size={18}/></button><h2 id="search-title">Find a game</h2><p>Search the local demo library by title or genre.</p>
          <label className="search-box"><Search size={17}/><input autoFocus placeholder="Try “obby” or “survival”" value={query} onChange={event => setQuery(event.target.value)} data-testid="input-library-search" /></label>
          <div style={{ maxHeight: 260, overflow: 'auto', marginTop: 15 }}>{filteredGames.slice(0, 6).map(game => <button key={game.id} className="setting-row" style={{ width: '100%', background: 'transparent', border: 0, textAlign: 'left' }} onClick={() => { setSearchOpen(false); openGame(game); }} data-testid={`result-search-${game.id}`}><span>{game.title}<small style={{ display: 'block', color: '#789092', marginTop: 4 }}>{game.genre}</small></span><ChevronRight size={16}/></button>)}
            {!filteredGames.length && <div className="empty-state" data-testid="status-search-empty">Nothing in the library by that name.</div>}
          </div>
        </section>
      </div>}

      {settingsOpen && <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSettingsOpen(false); }}>
        <section className="modal" role="dialog" aria-modal="true" aria-labelledby="settings-title" data-testid="dialog-settings">
          <button className="modal-close" onClick={() => setSettingsOpen(false)} aria-label="Close settings" data-testid="button-close-settings"><X size={18}/></button><h2 id="settings-title">Console settings</h2><p>Fine-tune your little corner of the lobby.</p>
          <div className="setting-row"><span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Volume2 size={15}/> Background music</span><button className={`toggle ${sound ? 'on' : ''}`} role="switch" aria-checked={sound} onClick={toggleSound} data-testid="toggle-sound" aria-label="Toggle background music"/></div>
          <div className="setting-row"><span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Sparkles size={15}/> Motion effects</span><button className={`toggle ${motion ? 'on' : ''}`} role="switch" aria-checked={motion} onClick={() => setMotion(!motion)} data-testid="toggle-motion" aria-label="Toggle motion effects"/></div>
          <div className="setting-row"><span>Controller navigation</span><span style={{ color: '#8ce5b1', font: '10px DM Mono,monospace' }}>ACTIVE</span></div>
          <div className="modal-actions"><button className="action-button primary" onClick={() => setSettingsOpen(false)} data-testid="button-save-settings">Done</button></div>
        </section>
      </div>}


      </main>}
    </>
  );
}

function App() {
  return <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Home /></WouterRouter>;
}

export default App;
