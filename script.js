(() => {
    const root = document.documentElement;
    const bookScroll = document.querySelector(".book-scroll");
    const video = document.querySelector(".hero-video");
    const collection = document.querySelector(".collection");
    const skullButton = document.querySelector(".hero-skull-btn");
    const collectionBackButton =
        document.querySelector(".collection-back-btn");
    const searchInput =
        document.querySelector(".image-search-input");
    const searchButton =
        document.querySelector(".image-search-btn");
    const searchClearButton =
        document.querySelector(".image-search-clear");
    const searchStatus =
        document.querySelector(".image-search-status");
    const searchPopup =
        document.querySelector(".search-popup");
    const searchPopupGrid =
        document.querySelector(".search-popup-grid");
    const searchPopupSubtitle =
        document.querySelector(".search-popup-subtitle");
    const searchPopupCloseTargets = Array.from(
        document.querySelectorAll("[data-popup-close]")
    );
    const gameDetailPopup =
        document.querySelector(".game-detail-popup");
    const gameDetailCloseTargets = Array.from(
        document.querySelectorAll("[data-game-popup-close]")
    );
    const gameDetailTitle =
        document.querySelector(".game-detail-title");
    const gameDetailMedia =
        document.querySelector(".game-detail-media");
    const gameDetailGenre =
        document.querySelector(".game-detail-genre");
    const gameDetailStudio =
        document.querySelector(".game-detail-studio");
    const gameDetailPlatforms =
        document.querySelector(".game-detail-platforms");
    const gameDetailSection =
        document.querySelector(".game-detail-section");
    const gameDetailDescription =
        document.querySelector(".game-detail-description");
    const gameDetailSteamLink =
        document.querySelector(".game-detail-link-steam");
    const gameDetailEpicLink =
        document.querySelector(".game-detail-link-epic");
    const gameDetailWikiLink =
        document.querySelector(".game-detail-link-wiki");
    const gameDetailOfficialLink =
        document.querySelector(".game-detail-link-official");
    const gamePriceBody =
        document.querySelector(".game-price-body");
    const gamePriceNote =
        document.querySelector(".game-price-note");
    let artCards = Array.from(
        document.querySelectorAll(".collection-grid .art-card")
    );
    const isAndroidUser = /Android/i.test(navigator.userAgent);
    let popupScrollY = 0;
    const GENRE_PAGE_SIZE = 8;
    const genrePaginationState = new Map();
    const cardSearchIndex = new Map();
    let searchInputDebounce = 0;
    let coverObserver = null;
    const STEAM_STORE_ID = "1";
    const EPIC_STORE_ID = "25";
    const PRICE_TRACKER_STORAGE_KEY = "game-price-tracker-v1";
    const PRICE_TRACKER_MONTHS = 12;
    let latestPriceRequestId = 0;

    const refreshArtCards = () => {
        artCards = Array.from(
            document.querySelectorAll(".collection-grid .art-card")
        );
    };

    const toGenreKey = (value) =>
        (value || "").toLowerCase().replace(/\s+/g, " ").trim();

    const extraGenreGamesBySection = {
        "horror and scary games": [
            {
                id: "game-41",
                title: "Resident Evil 7: Biohazard",
                meta: "Genre: Horror, Survival | Studio: Capcom | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-k.jpg"
            },
            {
                id: "game-42",
                title: "Resident Evil Village",
                meta: "Genre: Horror, Survival | Studio: Capcom | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-l.jpg"
            },
            {
                id: "game-43",
                title: "Visage",
                meta: "Genre: Horror, Psychological | Studio: SadSquare Studio | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-m.jpg"
            },
            {
                id: "game-44",
                title: "SOMA",
                meta: "Genre: Horror, Sci-Fi | Studio: Frictional Games | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-n.jpg"
            },
            {
                id: "game-45",
                title: "Little Nightmares II",
                meta: "Genre: Horror, Puzzle | Studio: Tarsier Studios | Platforms: PC, PlayStation, Xbox, Switch",
                imageUrl: "listing-o.jpg"
            },
            {
                id: "game-46",
                title: "Until Dawn",
                meta: "Genre: Horror, Narrative | Studio: Supermassive Games | Platforms: PlayStation, PC",
                imageUrl: "listing-p.jpg"
            },
            {
                id: "game-47",
                title: "The Quarry",
                meta: "Genre: Horror, Story | Studio: Supermassive Games | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-q.jpg"
            },
            {
                id: "game-48",
                title: "Fatal Frame: Maiden of Black Water",
                meta: "Genre: Horror, Survival | Studio: Koei Tecmo | Platforms: PC, PlayStation, Xbox, Switch",
                imageUrl: "listing-r.jpg"
            }
        ],
        "story games": [
            {
                id: "game-49",
                title: "The Last of Us Part II",
                meta: "Genre: Story, Action Adventure | Studio: Naughty Dog | Platforms: PlayStation, PC",
                imageUrl: "listing-s.jpg"
            },
            {
                id: "game-50",
                title: "Ghost of Tsushima",
                meta: "Genre: Story, Open World | Studio: Sucker Punch | Platforms: PlayStation, PC",
                imageUrl: "listing-t.jpg"
            },
            {
                id: "game-51",
                title: "Mass Effect Legendary Edition",
                meta: "Genre: Story, RPG | Studio: BioWare | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-u.jpg"
            },
            {
                id: "game-52",
                title: "Firewatch",
                meta: "Genre: Story, Indie Narrative | Studio: Campo Santo | Platforms: PC, PlayStation, Xbox, Switch",
                imageUrl: "listing-v.jpg"
            },
            {
                id: "game-53",
                title: "Heavy Rain",
                meta: "Genre: Story, Choice-Based | Studio: Quantic Dream | Platforms: PC, PlayStation",
                imageUrl: "listing-w.jpg"
            },
            {
                id: "game-54",
                title: "Control",
                meta: "Genre: Story, Action | Studio: Remedy | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-x.jpg"
            },
            {
                id: "game-55",
                title: "Final Fantasy XVI",
                meta: "Genre: Story, Action RPG | Studio: Square Enix | Platforms: PlayStation, PC",
                imageUrl: "listing-y.jpg"
            },
            {
                id: "game-56",
                title: "The Walking Dead",
                meta: "Genre: Story, Episodic | Studio: Telltale Games | Platforms: PC, PlayStation, Xbox, Switch",
                imageUrl: "listing-z.jpg"
            }
        ],
        "aaa games": [
            {
                id: "game-57",
                title: "Baldur's Gate 3",
                meta: "Genre: AAA, RPG | Studio: Larian Studios | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-aa.jpg"
            },
            {
                id: "game-58",
                title: "Black Myth: Wukong",
                meta: "Genre: AAA, Action RPG | Studio: Game Science | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-ab.jpg"
            },
            {
                id: "game-59",
                title: "Call of Duty: Modern Warfare III",
                meta: "Genre: AAA, Shooter | Studio: Activision | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-ac.jpg"
            },
            {
                id: "game-60",
                title: "Battlefield 2042",
                meta: "Genre: AAA, FPS | Studio: DICE | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-ad.jpg"
            },
            {
                id: "game-61",
                title: "Diablo IV",
                meta: "Genre: AAA, Action RPG | Studio: Blizzard Entertainment | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-a.jpg"
            },
            {
                id: "game-62",
                title: "Destiny 2",
                meta: "Genre: AAA, Live Service Shooter | Studio: Bungie | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-b.jpg"
            },
            {
                id: "game-63",
                title: "Far Cry 6",
                meta: "Genre: AAA, Open World FPS | Studio: Ubisoft | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-c.jpg"
            },
            {
                id: "game-64",
                title: "Sekiro: Shadows Die Twice",
                meta: "Genre: AAA, Action | Studio: FromSoftware | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-d.jpg"
            },
            {
                id: "game-81",
                title: "Grand Theft Auto",
                meta: "Genre: AAA, Open World Action | Studio: DMA Design | Platforms: PC, PlayStation",
                imageUrl: "listing-e.jpg"
            },
            {
                id: "game-82",
                title: "Grand Theft Auto: London 1969",
                meta: "Genre: AAA, Open World Action | Studio: DMA Design | Platforms: PC, PlayStation",
                imageUrl: "listing-f.jpg"
            },
            {
                id: "game-83",
                title: "Grand Theft Auto: London 1961",
                meta: "Genre: AAA, Open World Action | Studio: Rockstar Canada | Platforms: PC",
                imageUrl: "listing-g.jpg"
            },
            {
                id: "game-84",
                title: "Grand Theft Auto 2",
                meta: "Genre: AAA, Open World Action | Studio: DMA Design | Platforms: PC, PlayStation",
                imageUrl: "listing-h.jpg"
            },
            {
                id: "game-85",
                title: "Grand Theft Auto III",
                meta: "Genre: AAA, Open World Action | Studio: Rockstar North | Platforms: PC, PlayStation, Xbox, Mobile",
                imageUrl: "listing-i.jpg"
            },
            {
                id: "game-86",
                title: "Grand Theft Auto: Vice City",
                meta: "Genre: AAA, Open World Action | Studio: Rockstar North | Platforms: PC, PlayStation, Xbox, Mobile",
                imageUrl: "listing-j.jpg"
            },
            {
                id: "game-87",
                title: "Grand Theft Auto: San Andreas",
                meta: "Genre: AAA, Open World Action | Studio: Rockstar North | Platforms: PC, PlayStation, Xbox, Mobile",
                imageUrl: "listing-k.jpg"
            },
            {
                id: "game-88",
                title: "Grand Theft Auto Advance",
                meta: "Genre: AAA, Open World Action | Studio: Digital Eclipse | Platforms: Game Boy Advance",
                imageUrl: "listing-l.jpg"
            },
            {
                id: "game-89",
                title: "Grand Theft Auto: Liberty City Stories",
                meta: "Genre: AAA, Open World Action | Studio: Rockstar Leeds | Platforms: PSP, PlayStation, Mobile",
                imageUrl: "listing-m.jpg"
            },
            {
                id: "game-90",
                title: "Grand Theft Auto: Vice City Stories",
                meta: "Genre: AAA, Open World Action | Studio: Rockstar Leeds | Platforms: PSP, PlayStation",
                imageUrl: "listing-n.jpg"
            },
            {
                id: "game-91",
                title: "Grand Theft Auto IV",
                meta: "Genre: AAA, Open World Action | Studio: Rockstar North | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-o.jpg"
            },
            {
                id: "game-92",
                title: "Grand Theft Auto: Chinatown Wars",
                meta: "Genre: AAA, Open World Action | Studio: Rockstar Leeds | Platforms: Nintendo DS, PSP, Mobile",
                imageUrl: "listing-p.jpg"
            },
            {
                id: "game-93",
                title: "Grand Theft Auto: Episodes from Liberty City",
                meta: "Genre: AAA, Open World Action | Studio: Rockstar North | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-q.jpg"
            },
            {
                id: "game-94",
                title: "Grand Theft Auto Online",
                meta: "Genre: AAA, Online Open World | Studio: Rockstar North | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-r.jpg"
            },
            {
                id: "game-95",
                title: "Grand Theft Auto: The Trilogy - The Definitive Edition",
                meta: "Genre: AAA, Open World Action | Studio: Rockstar Games | Platforms: PC, PlayStation, Xbox, Switch, Mobile",
                imageUrl: "listing-s.jpg"
            },
            {
                id: "game-96",
                title: "Grand Theft Auto VI",
                meta: "Genre: AAA, Open World Action | Studio: Rockstar Games | Platforms: PlayStation, Xbox",
                imageUrl: "listing-t.jpg"
            }
        ],
        "racing games": [
            {
                id: "game-65",
                title: "Forza Motorsport",
                meta: "Genre: Racing, Simulation | Studio: Turn 10 Studios | Platforms: PC, Xbox",
                imageUrl: "listing-e.jpg"
            },
            {
                id: "game-66",
                title: "Need for Speed Heat",
                meta: "Genre: Racing, Arcade | Studio: Ghost Games | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-f.jpg"
            },
            {
                id: "game-67",
                title: "WRC Generations",
                meta: "Genre: Racing, Rally | Studio: KT Racing | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-g.jpg"
            },
            {
                id: "game-68",
                title: "MotoGP 24",
                meta: "Genre: Racing, Motorcycle | Studio: Milestone | Platforms: PC, PlayStation, Xbox, Switch",
                imageUrl: "listing-h.jpg"
            },
            {
                id: "game-69",
                title: "Ride 5",
                meta: "Genre: Racing, Bike Sim | Studio: Milestone | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-i.jpg"
            },
            {
                id: "game-70",
                title: "BeamNG.drive",
                meta: "Genre: Racing, Vehicle Sim | Studio: BeamNG | Platforms: PC",
                imageUrl: "listing-j.jpg"
            },
            {
                id: "game-71",
                title: "iRacing",
                meta: "Genre: Racing, Esports Sim | Studio: iRacing.com Motorsport Simulations | Platforms: PC",
                imageUrl: "listing-k.jpg"
            },
            {
                id: "game-72",
                title: "Trackmania",
                meta: "Genre: Racing, Arcade | Studio: Ubisoft Nadeo | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-l.jpg"
            }
        ],
        "other genres": [
            {
                id: "game-73",
                title: "PUBG: Battlegrounds",
                meta: "Genre: Battle Royale, Shooter | Studio: Krafton | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-m.jpg"
            },
            {
                id: "game-74",
                title: "Rocket League",
                meta: "Genre: Sports, Competitive | Studio: Psyonix | Platforms: PC, PlayStation, Xbox, Switch",
                imageUrl: "listing-n.jpg"
            },
            {
                id: "game-75",
                title: "Rainbow Six Siege",
                meta: "Genre: Tactical FPS, Competitive | Studio: Ubisoft | Platforms: PC, PlayStation, Xbox",
                imageUrl: "listing-o.jpg"
            },
            {
                id: "game-76",
                title: "Overwatch 2",
                meta: "Genre: Hero Shooter, Multiplayer | Studio: Blizzard Entertainment | Platforms: PC, PlayStation, Xbox, Switch",
                imageUrl: "listing-p.jpg"
            },
            {
                id: "game-77",
                title: "Warframe",
                meta: "Genre: Action, Co-op | Studio: Digital Extremes | Platforms: PC, PlayStation, Xbox, Switch",
                imageUrl: "listing-q.jpg"
            },
            {
                id: "game-78",
                title: "Genshin Impact",
                meta: "Genre: RPG, Open World | Studio: HoYoverse | Platforms: PC, PlayStation, Mobile",
                imageUrl: "listing-r.jpg"
            },
            {
                id: "game-79",
                title: "Stardew Valley",
                meta: "Genre: Simulation, Indie | Studio: ConcernedApe | Platforms: PC, PlayStation, Xbox, Switch, Mobile",
                imageUrl: "listing-s.jpg"
            },
            {
                id: "game-80",
                title: "Terraria",
                meta: "Genre: Sandbox, Survival | Studio: Re-Logic | Platforms: PC, PlayStation, Xbox, Switch, Mobile",
                imageUrl: "listing-t.jpg"
            }
        ]
    };

    const gameImageByCardId = {
        "game-01": "https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg",
        "game-02": "https://cdn.cloudflare.steamstatic.com/steam/apps/1693980/header.jpg",
        "game-03": "https://cdn.cloudflare.steamstatic.com/steam/apps/108710/header.jpg",
        "game-04": "https://cdn.cloudflare.steamstatic.com/steam/apps/2124490/header.jpg",
        "game-05": "https://cdn.cloudflare.steamstatic.com/steam/apps/238320/header.jpg",
        "game-06": "https://cdn.cloudflare.steamstatic.com/steam/apps/1944430/header.jpg",
        "game-07": "https://cdn.cloudflare.steamstatic.com/steam/apps/601430/header.jpg",
        "game-08": "https://cdn.cloudflare.steamstatic.com/steam/apps/739630/header.jpg",
        "game-09": "https://cdn.cloudflare.steamstatic.com/steam/apps/1888930/header.jpg",
        "game-10": "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg",
        "game-11": "https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/header.jpg",
        "game-12": "https://cdn.cloudflare.steamstatic.com/steam/apps/1222140/header.jpg",
        "game-13": "https://cdn.cloudflare.steamstatic.com/steam/apps/1182900/header.jpg",
        "game-14": "https://cdn.cloudflare.steamstatic.com/steam/apps/319630/header.jpg",
        "game-15": "https://cdn.cloudflare.steamstatic.com/steam/apps/1659420/header.jpg",
        "game-16": "https://cdn.cloudflare.steamstatic.com/steam/apps/501300/header.jpg",
        "game-17": "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
        "game-18": "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
        "game-19": "https://cdn.cloudflare.steamstatic.com/steam/apps/3240220/header.jpg",
        "game-20": "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg",
        "game-21": "https://cdn.cloudflare.steamstatic.com/steam/apps/2208920/header.jpg",
        "game-22": "https://cdn.cloudflare.steamstatic.com/steam/apps/2420110/header.jpg",
        "game-23": "https://cdn.cloudflare.steamstatic.com/steam/apps/2651280/header.jpg",
        "game-24": "https://cdn.cloudflare.steamstatic.com/steam/apps/1716740/header.jpg",
        "game-25": "https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/header.jpg",
        "game-26": "https://cdn.cloudflare.steamstatic.com/steam/apps/2440510/header.jpg",
        "game-27": "https://cdn.cloudflare.steamstatic.com/steam/apps/2488620/header.jpg",
        "game-28": "https://cdn.cloudflare.steamstatic.com/steam/apps/1846380/header.jpg",
        "game-29": "https://cdn.cloudflare.steamstatic.com/steam/apps/2698940/header.jpg",
        "game-30": "https://cdn.cloudflare.steamstatic.com/steam/apps/690790/header.jpg",
        "game-31": "https://cdn.cloudflare.steamstatic.com/steam/apps/805550/header.jpg",
        "game-32": "https://cdn.cloudflare.steamstatic.com/steam/apps/212480/header.jpg",
        "game-33": "https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg",
        "game-34": "https://cdn.cloudflare.steamstatic.com/steam/apps/359550/header.jpg",
        "game-35": "https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg",
        "game-36": "https://cdn.cloudflare.steamstatic.com/steam/apps/1276800/header.jpg",
        "game-37": "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
        "game-38": "https://cdn.cloudflare.steamstatic.com/steam/apps/1928870/header.jpg",
        "game-39": "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg",
        "game-40": "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg",
        "game-41": "https://cdn.cloudflare.steamstatic.com/steam/apps/418370/header.jpg",
        "game-42": "https://cdn.cloudflare.steamstatic.com/steam/apps/1196590/header.jpg",
        "game-43": "https://cdn.cloudflare.steamstatic.com/steam/apps/594330/header.jpg",
        "game-44": "https://cdn.cloudflare.steamstatic.com/steam/apps/282140/header.jpg",
        "game-45": "https://cdn.cloudflare.steamstatic.com/steam/apps/860510/header.jpg",
        "game-46": "https://cdn.cloudflare.steamstatic.com/steam/apps/2172010/header.jpg",
        "game-47": "https://cdn.cloudflare.steamstatic.com/steam/apps/1577120/header.jpg",
        "game-48": "https://cdn.cloudflare.steamstatic.com/steam/apps/1732190/header.jpg",
        "game-49": "https://cdn.cloudflare.steamstatic.com/steam/apps/2531310/header.jpg",
        "game-50": "https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg",
        "game-51": "https://cdn.cloudflare.steamstatic.com/steam/apps/1328670/header.jpg",
        "game-52": "https://cdn.cloudflare.steamstatic.com/steam/apps/383870/header.jpg",
        "game-53": "https://cdn.cloudflare.steamstatic.com/steam/apps/960910/header.jpg",
        "game-54": "https://cdn.cloudflare.steamstatic.com/steam/apps/870780/header.jpg",
        "game-55": "https://cdn.cloudflare.steamstatic.com/steam/apps/2515020/header.jpg",
        "game-56": "https://cdn.cloudflare.steamstatic.com/steam/apps/207610/header.jpg",
        "game-57": "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg",
        "game-58": "https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg",
        "game-59": "https://cdn.cloudflare.steamstatic.com/steam/apps/1938090/header.jpg",
        "game-60": "https://cdn.cloudflare.steamstatic.com/steam/apps/1517290/header.jpg",
        "game-61": "https://cdn.cloudflare.steamstatic.com/steam/apps/2344520/header.jpg",
        "game-62": "https://cdn.cloudflare.steamstatic.com/steam/apps/1085660/header.jpg",
        "game-63": "https://cdn.cloudflare.steamstatic.com/steam/apps/2369390/header.jpg",
        "game-64": "https://cdn.cloudflare.steamstatic.com/steam/apps/814380/header.jpg",
        "game-65": "https://cdn.cloudflare.steamstatic.com/steam/apps/2440510/header.jpg",
        "game-66": "https://cdn.cloudflare.steamstatic.com/steam/apps/1222680/header.jpg",
        "game-67": "https://cdn.cloudflare.steamstatic.com/steam/apps/2074080/header.jpg",
        "game-68": "https://cdn.cloudflare.steamstatic.com/steam/apps/2581700/header.jpg",
        "game-69": "https://cdn.cloudflare.steamstatic.com/steam/apps/1650010/header.jpg",
        "game-70": "https://cdn.cloudflare.steamstatic.com/steam/apps/284160/header.jpg",
        "game-71": "https://cdn.cloudflare.steamstatic.com/steam/apps/266410/header.jpg",
        "game-72": "https://cdn.cloudflare.steamstatic.com/steam/apps/2225070/header.jpg",
        "game-73": "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
        "game-74": "https://cdn.cloudflare.steamstatic.com/steam/apps/252950/header.jpg",
        "game-75": "https://cdn.cloudflare.steamstatic.com/steam/apps/359550/header.jpg",
        "game-76": "https://cdn.cloudflare.steamstatic.com/steam/apps/2357570/header.jpg",
        "game-77": "https://cdn.cloudflare.steamstatic.com/steam/apps/230410/header.jpg",
        "game-78": "https://cdn.cloudflare.steamstatic.com/steam/apps/2064650/header.jpg",
        "game-79": "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/header.jpg",
        "game-80": "https://cdn.cloudflare.steamstatic.com/steam/apps/105600/header.jpg",
        "game-81": "https://upload.wikimedia.org/wikipedia/en/e/e7/GTA_-_Box_Front.jpg",
        "game-82": "https://upload.wikimedia.org/wikipedia/en/d/de/Grand_Theft_Auto_London_1969.jpg",
        "game-83": "https://upload.wikimedia.org/wikipedia/en/d/de/Grand_Theft_Auto_London_1969.jpg",
        "game-84": "https://upload.wikimedia.org/wikipedia/en/2/2e/GTA2_Box_art.jpg",
        "game-85": "https://upload.wikimedia.org/wikipedia/en/b/be/GTA3boxcover.jpg",
        "game-86": "https://upload.wikimedia.org/wikipedia/en/c/ce/Vice-city-cover.jpg",
        "game-87": "https://upload.wikimedia.org/wikipedia/en/c/c4/GTASABOX.jpg",
        "game-88": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Grand_Theft_Auto_Advance_logo.jpg/330px-Grand_Theft_Auto_Advance_logo.jpg",
        "game-89": "https://upload.wikimedia.org/wikipedia/en/e/ea/Grand_Theft_Auto_Liberty_City_Stories_box.jpg",
        "game-90": "https://upload.wikimedia.org/wikipedia/en/3/3e/GTA_Vice_City_Stories_PSP_boxart.jpg",
        "game-91": "https://upload.wikimedia.org/wikipedia/en/b/b7/Grand_Theft_Auto_IV_cover.jpg",
        "game-92": "https://upload.wikimedia.org/wikipedia/en/7/75/ChinatownWars.jpg",
        "game-93": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Grand_Theft_Auto_logo_series.svg/330px-Grand_Theft_Auto_logo_series.svg.png",
        "game-94": "https://upload.wikimedia.org/wikipedia/en/thumb/a/ab/Grand_Theft_Auto_Online.jpg/330px-Grand_Theft_Auto_Online.jpg",
        "game-95": "https://upload.wikimedia.org/wikipedia/en/7/7f/Grand_Theft_Auto_-_The_Trilogy_-_The_Definitive_Edition.jpg",
        "game-96": "https://upload.wikimedia.org/wikipedia/en/4/46/Grand_Theft_Auto_VI.png"
    };

    const buildPriceTimelineMonths = () => {
        const months = [];
        const now = new Date();

        for (let offset = PRICE_TRACKER_MONTHS - 1; offset >= 0; offset -= 1) {
            const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
            const key = `${date.getFullYear()}-${String(
                date.getMonth() + 1
            ).padStart(2, "0")}`;
            const label = date.toLocaleString("en-US", {
                month: "short",
                year: "numeric"
            });
            months.push({ key, label });
        }

        return months;
    };

    const priceTimelineMonths = buildPriceTimelineMonths();

    const loadPriceTracker = () => {
        try {
            const raw = localStorage.getItem(PRICE_TRACKER_STORAGE_KEY);
            if (!raw) return {};
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== "object") return {};
            return parsed;
        } catch (_error) {
            return {};
        }
    };

    const savePriceTracker = (tracker) => {
        try {
            localStorage.setItem(
                PRICE_TRACKER_STORAGE_KEY,
                JSON.stringify(tracker)
            );
        } catch (_error) {
            // Ignore storage failures.
        }
    };

    let gamePriceTracker = loadPriceTracker();

    const toPriceNumber = (value) => {
        if (value === null || value === undefined || value === "") return null;
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : null;
    };

    const formatPriceUsd = (value) =>
        Number.isFinite(value) ? `$${value.toFixed(2)}` : "N/A";

    const normalizeLookupText = (value) =>
        (value || "")
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, " ")
            .replace(/\s+/g, " ")
            .trim();

    const getSteamAppIdFromCardId = (cardId) => {
        const coverUrl = gameImageByCardId[cardId] || "";
        const appIdMatch = coverUrl.match(/\/apps\/(\d+)\//);
        return appIdMatch ? appIdMatch[1] : "";
    };

    const setExternalLink = (node, href) => {
        if (!node) return;
        node.href = href;
    };

    const applyGameReferenceLinks = (title, cardId) => {
        const steamAppId = getSteamAppIdFromCardId(cardId);
        const encodedTitle = encodeURIComponent(title);
        const steamLink = steamAppId
            ? `https://store.steampowered.com/app/${steamAppId}/`
            : `https://store.steampowered.com/search/?term=${encodedTitle}`;
        const epicLink = `https://store.epicgames.com/en-US/browse?q=${encodedTitle}&sortBy=relevancy&sortDir=DESC&count=40`;
        const wikiLink = `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(
            `${title} video game`
        )}`;
        const officialLink = `https://duckduckgo.com/?q=${encodeURIComponent(
            `${title} official game site`
        )}`;

        setExternalLink(gameDetailSteamLink, steamLink);
        setExternalLink(gameDetailEpicLink, epicLink);
        setExternalLink(gameDetailWikiLink, wikiLink);
        setExternalLink(gameDetailOfficialLink, officialLink);
    };

    const setGamePriceNote = (message) => {
        if (!gamePriceNote) return;
        gamePriceNote.textContent = message;
    };

    const renderGamePriceTable = (cardId) => {
        if (!gamePriceBody) return;
        gamePriceBody.innerHTML = "";

        const trackedGame = gamePriceTracker[cardId] || {};
        const monthMap = trackedGame.months || {};

        priceTimelineMonths.forEach((month) => {
            const monthValue = monthMap[month.key] || {};
            const row = document.createElement("tr");

            const monthCell = document.createElement("th");
            monthCell.scope = "row";
            monthCell.textContent = month.label;

            const steamCell = document.createElement("td");
            steamCell.textContent = formatPriceUsd(
                toPriceNumber(monthValue.steam)
            );

            const epicCell = document.createElement("td");
            epicCell.textContent = formatPriceUsd(
                toPriceNumber(monthValue.epic)
            );

            row.appendChild(monthCell);
            row.appendChild(steamCell);
            row.appendChild(epicCell);
            gamePriceBody.appendChild(row);
        });
    };

    const scoreCheapSharkGame = (item, normalizedTitle, steamAppId) => {
        if (!item) return 0;

        let score = 0;
        const itemTitle = normalizeLookupText(item.external || "");
        const itemInternal = normalizeLookupText(item.internalName || "");
        const itemSteamId = (item.steamAppID || "").toString().trim();

        if (steamAppId && itemSteamId && steamAppId === itemSteamId) {
            score += 200;
        }
        if (itemTitle === normalizedTitle) score += 120;
        if (itemTitle.includes(normalizedTitle)) score += 70;
        if (normalizedTitle.includes(itemTitle)) score += 45;
        if (itemInternal.includes(normalizedTitle.replace(/\s+/g, ""))) {
            score += 25;
        }

        return score;
    };

    const pickLowestPriceForStore = (deals, storeId) => {
        const values = deals
            .filter((deal) => (deal.storeID || "").toString() === storeId)
            .map((deal) => toPriceNumber(deal.price))
            .filter((price) => Number.isFinite(price));

        if (!values.length) return null;
        return Math.min(...values);
    };

    const fillMissingMonthsWithCurrentPrice = (cardId, title, steam, epic) => {
        if (!cardId) return;

        const currentMonth = priceTimelineMonths[priceTimelineMonths.length - 1];
        if (!currentMonth) return;

        if (!gamePriceTracker[cardId]) {
            gamePriceTracker[cardId] = { title, months: {} };
        }

        const tracked = gamePriceTracker[cardId];
        tracked.title = title;
        tracked.months = tracked.months || {};

        priceTimelineMonths.forEach((month) => {
            if (!tracked.months[month.key]) {
                tracked.months[month.key] = {
                    steam,
                    epic,
                    source: "current-snapshot"
                };
            }
        });

        tracked.months[currentMonth.key] = {
            steam,
            epic,
            source: "current-snapshot",
            updatedAt: Date.now()
        };

        savePriceTracker(gamePriceTracker);
    };

    const fetchCurrentStorePrices = async (title, cardId) => {
        const steamAppId = getSteamAppIdFromCardId(cardId);
        const response = await fetch(
            `https://www.cheapshark.com/api/1.0/games?title=${encodeURIComponent(
                title
            )}&limit=20`
        );
        if (!response.ok) {
            throw new Error(`Price search failed (${response.status}).`);
        }

        const games = await response.json();
        if (!Array.isArray(games) || !games.length) {
            return { steam: null, epic: null };
        }

        const normalizedTitle = normalizeLookupText(title);
        const match = games
            .map((item) => ({
                item,
                score: scoreCheapSharkGame(item, normalizedTitle, steamAppId)
            }))
            .sort((a, b) => b.score - a.score)[0]?.item;

        if (!match?.gameID) {
            return { steam: null, epic: null };
        }

        const detailResponse = await fetch(
            `https://www.cheapshark.com/api/1.0/games?id=${encodeURIComponent(
                match.gameID
            )}`
        );
        if (!detailResponse.ok) {
            throw new Error(`Price detail failed (${detailResponse.status}).`);
        }

        const details = await detailResponse.json();
        const deals = Array.isArray(details?.deals) ? details.deals : [];

        return {
            steam: pickLowestPriceForStore(deals, STEAM_STORE_ID),
            epic: pickLowestPriceForStore(deals, EPIC_STORE_ID)
        };
    };

    const createGameCardNode = (game) => {
        const article = document.createElement("article");
        article.className = "art-card";
        article.dataset.cardId = game.id;
        article.innerHTML = `
            <div class="art-card-media media-${game.id}" style="--listing-image-url: url('${game.imageUrl}');"></div>
            <h3>${game.title}</h3>
            <p>${game.meta}</p>
        `;
        return article;
    };

    const appendExtraGenreGames = () => {
        const sections = Array.from(
            document.querySelectorAll(".game-section")
        );

        sections.forEach((section) => {
            const title = section.querySelector(".genre-title");
            const grid = section.querySelector(".collection-grid");
            if (!title || !grid) return;

            const key = toGenreKey(title.textContent);
            const extras = extraGenreGamesBySection[key] || [];

            extras.forEach((game) => {
                if (
                    grid.querySelector(
                        `[data-card-id="${game.id}"]`
                    )
                ) {
                    return;
                }
                grid.appendChild(createGameCardNode(game));
            });
        });

        refreshArtCards();
    };

    const loadCoverForMedia = (media) => {
        if (!media || media.dataset.coverLoaded === "1") return;
        const coverUrl = media.dataset.coverUrl || "";
        if (!coverUrl) return;

        media.style.setProperty(
            "--listing-image-url",
            `url("${coverUrl}")`
        );
        media.dataset.coverLoaded = "1";
        media.classList.remove("is-cover-pending");
    };

    const setupCoverObserver = () => {
        if (
            coverObserver ||
            typeof window.IntersectionObserver !== "function"
        ) {
            return;
        }

        coverObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    loadCoverForMedia(entry.target);
                    coverObserver.unobserve(entry.target);
                });
            },
            {
                root: collection || null,
                rootMargin: "280px 0px",
                threshold: 0.01
            }
        );
    };

    const applyGameCoverImages = () => {
        setupCoverObserver();

        artCards.forEach((card) => {
            const cardId = card.dataset.cardId || "";
            const imageUrl = gameImageByCardId[cardId];
            if (!imageUrl) return;

            const media = card.querySelector(".art-card-media");
            if (!media) return;

            media.dataset.coverUrl = imageUrl;
            media.classList.add("is-cover-pending");

            if (coverObserver) {
                coverObserver.observe(media);
            } else {
                loadCoverForMedia(media);
            }
        });
    };

    const setupGenrePagination = () => {
        const sections = Array.from(
            document.querySelectorAll(".game-section")
        );

        sections.forEach((section) => {
            if (genrePaginationState.has(section)) return;

            const grid = section.querySelector(".collection-grid");
            if (!grid) return;

            const showMoreButton = document.createElement("button");
            showMoreButton.type = "button";
            showMoreButton.className = "genre-show-more";
            showMoreButton.textContent = "Show More...";
            section.appendChild(showMoreButton);

            const state = {
                section,
                grid,
                showMoreButton,
                visibleCount: GENRE_PAGE_SIZE,
                total: 0,
                forceExpanded: false,
                update() {
                    const cards = Array.from(
                        this.grid.querySelectorAll(".art-card")
                    );
                    this.total = cards.length;

                    cards.forEach((card, index) => {
                        const shouldHide =
                            !this.forceExpanded &&
                            index >= this.visibleCount;
                        card.classList.toggle(
                            "is-genre-hidden",
                            shouldHide
                        );
                    });

                    const hasMore =
                        this.total > this.visibleCount;
                    this.showMoreButton.hidden =
                        this.forceExpanded || !hasMore;
                }
            };

            showMoreButton.addEventListener("click", () => {
                state.visibleCount = state.total;
                state.update();
            });

            genrePaginationState.set(section, state);
        });
    };

    const collapseGenresToDefault = () => {
        genrePaginationState.forEach((state) => {
            state.forceExpanded = false;
            state.visibleCount = GENRE_PAGE_SIZE;
            state.update();
        });
    };

    const expandGenresForSearch = () => {
        genrePaginationState.forEach((state) => {
            state.forceExpanded = true;
            state.visibleCount = state.total || GENRE_PAGE_SIZE;
            state.update();
        });
    };

    const clamp = (value) => Math.max(0, Math.min(255, Math.round(value)));
    const blend = (from, to, amount) => from + (to - from) * amount;
    const blendRgb = (from, to, amount) =>
        from.map((channel, index) => blend(channel, to[index], amount));

    const updateScrollTheme = () => {
        const offsetTop = bookScroll ? bookScroll.offsetTop : 0;
        const totalScrollable = Math.max(
            1,
            (bookScroll
                ? bookScroll.offsetHeight
                : document.documentElement.scrollHeight) -
                window.innerHeight
        );

        const scrolled = Math.max(
            0,
            Math.min(totalScrollable, window.scrollY - offsetTop)
        );

        const progress = scrolled / totalScrollable;

        root.style.setProperty("--turn-progress", progress.toFixed(4));
        document.body.classList.toggle("is-second-active", progress > 0.5);

        if (progress >= 0.5) {
            isSecondPageBackLocked = true;
        }

        if (skullButton && isAndroidUser) {
            skullButton.classList.toggle(
                "is-hidden-by-scroll",
                progress > 0.42
            );
        }

        if (collectionBackButton) {
            collectionBackButton.classList.toggle(
                "is-visible",
                isSecondPageBackLocked && progress >= 0.5
            );
        }
    };

    const getBookBounds = () => {
        if (!bookScroll) return null;
        const start = bookScroll.offsetTop;
        const range = Math.max(
            1,
            bookScroll.offsetHeight - window.innerHeight
        );
        return { start, end: start + range, range };
    };

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    let autoScrollRaf = 0;
    let isAutoScrolling = false;
    let isSecondPageBackLocked = false;
    let touchStartY = null;

    const getCollectionScrollState = () => {
        if (!collection) {
            return { canScrollUp: false, canScrollDown: false };
        }

        const maxScrollTop =
            collection.scrollHeight - collection.clientHeight;
        return {
            canScrollUp: collection.scrollTop > 0,
            canScrollDown:
                maxScrollTop > 1 &&
                collection.scrollTop < maxScrollTop - 1
        };
    };

    const animateTo = (targetY) => {
        const startY = window.scrollY;
        const distance = targetY - startY;

        if (Math.abs(distance) < 1) {
            updateScrollTheme();
            return;
        }

        if (autoScrollRaf) {
            cancelAnimationFrame(autoScrollRaf);
        }

        const durationMs = 380;
        const startTime = performance.now();
        isAutoScrolling = true;

        const step = (now) => {
            const t = Math.min(1, (now - startTime) / durationMs);
            const eased = easeOutCubic(t);

            window.scrollTo({
                top: startY + distance * eased,
                behavior: "auto"
            });

            updateScrollTheme();

            if (t < 1) {
                autoScrollRaf = requestAnimationFrame(step);
                return;
            }

            isAutoScrolling = false;
            autoScrollRaf = 0;
        };

        autoScrollRaf = requestAnimationFrame(step);
    };

    const onWheelSnap = (event) => {
        const bounds = getBookBounds();
        if (!bounds) return;

        const withinBook =
            window.scrollY >= bounds.start - 2 &&
            window.scrollY <= bounds.end + 2;

        if (!withinBook) return;
        if (Math.abs(event.deltaY) < 8) return;

        const { canScrollUp, canScrollDown } =
            getCollectionScrollState();
        const secondPageActive =
            document.body.classList.contains("is-second-active");

        if (
            secondPageActive &&
            ((event.deltaY < 0 && canScrollUp) ||
                (event.deltaY > 0 && canScrollDown))
        ) {
            return;
        }

        if (
            isSecondPageBackLocked &&
            secondPageActive &&
            event.deltaY < 0 &&
            !canScrollUp
        ) {
            event.preventDefault();
            return;
        }

        if (isAutoScrolling) {
            event.preventDefault();
            return;
        }

        const progress = Math.max(
            0,
            Math.min(1, (window.scrollY - bounds.start) / bounds.range)
        );

        const currentPage = progress >= 0.5 ? 1 : 0;
        const targetPage = event.deltaY > 0 ? 1 : 0;
        const targetY =
            targetPage === 1 ? bounds.end : bounds.start;

        if (
            targetPage !== currentPage ||
            Math.abs(targetY - window.scrollY) > 1
        ) {
            event.preventDefault();
            animateTo(targetY);
        }
    };

    window.addEventListener("scroll", updateScrollTheme, {
        passive: true
    });
    window.addEventListener("resize", updateScrollTheme);
    window.addEventListener("wheel", onWheelSnap, {
        passive: false
    });

    const onTouchStart = (event) => {
        if (!event.touches || event.touches.length === 0) return;
        touchStartY = event.touches[0].clientY;
    };

    const onTouchMove = (event) => {
        if (!isSecondPageBackLocked) return;
        if (!event.touches || event.touches.length === 0) return;
        if (touchStartY === null) return;

        const bounds = getBookBounds();
        if (!bounds) return;

        const withinBook =
            window.scrollY >= bounds.start - 2 &&
            window.scrollY <= bounds.end + 2;
        if (!withinBook) return;

        const secondPageActive =
            document.body.classList.contains("is-second-active");
        if (!secondPageActive) return;

        const currentY = event.touches[0].clientY;
        const deltaY = currentY - touchStartY;
        touchStartY = currentY;

        const { canScrollUp } = getCollectionScrollState();

        if (deltaY > 6 && !canScrollUp) {
            event.preventDefault();
        }
    };

    const onTouchEnd = () => {
        touchStartY = null;
    };

    window.addEventListener("touchstart", onTouchStart, {
        passive: true
    });
    window.addEventListener("touchmove", onTouchMove, {
        passive: false
    });
    window.addEventListener("touchend", onTouchEnd, {
        passive: true
    });
    window.addEventListener("touchcancel", onTouchEnd, {
        passive: true
    });

    updateScrollTheme();

    if (skullButton && !isAndroidUser) {
        skullButton.remove();
    } else if (skullButton) {
        window.setTimeout(() => {
            skullButton.hidden = false;
            skullButton.classList.add("is-visible");
            updateScrollTheme();
        }, 1950);

        skullButton.addEventListener("click", () => {
            const bounds = getBookBounds();
            if (!bounds) return;
            animateTo(bounds.end);
        });
    }

    if (collectionBackButton) {
        collectionBackButton.addEventListener("click", () => {
            const bounds = getBookBounds();
            if (!bounds) return;

            isSecondPageBackLocked = false;
            collectionBackButton.classList.remove("is-visible");

            if (collection) {
                collection.scrollTo({
                    top: 0,
                    behavior: "auto"
                });
            }

            animateTo(bounds.start);
        });
    }

    appendExtraGenreGames();
    applyGameCoverImages();
    setupGenrePagination();
    collapseGenresToDefault();

    /* ============================= */
    /* COLLECTION IMAGE SEARCH */
    /* ============================= */

    const searchSynonymGroups = [
        ["horror", "scary", "terror", "survival", "creepy", "haunted"],
        ["story", "narrative", "campaign", "singleplayer", "cinematic"],
        ["aaa", "blockbuster", "mainstream", "bigbudget"],
        ["racing", "cars", "formula", "f1", "rally", "drift", "kart"],
        ["fps", "shooter", "gun", "tactical", "battle", "royale"],
        ["rpg", "roleplay", "openworld", "quest", "fantasy"],
        ["moba", "strategy", "arena", "esports"],
        ["multiplayer", "coop", "online", "squad", "team"],
        ["indie", "roguelike", "sandbox", "casual", "sim"],
        ["playstation", "xbox", "pc", "switch", "console"]
    ];

    const synonymAlias = new Map();
    searchSynonymGroups.forEach((group) => {
        const rootWord = group[0];
        group.forEach((word) => {
            synonymAlias.set(word, rootWord);
        });
    });

    const normalizeText = (text) =>
        (text || "")
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, " ")
            .replace(/\s+/g, " ")
            .trim();

    const tokenize = (text) => {
        const normalized = normalizeText(text);
        if (!normalized) return [];
        return Array.from(
            new Set(
                normalized
                    .split(" ")
                    .map((token) => token.trim())
                    .filter((token) => token.length > 1)
            )
        );
    };

    const expandTokens = (tokens) => {
        const expanded = new Set();

        tokens.forEach((token) => {
            expanded.add(token);

            const aliasRoot =
                synonymAlias.get(token) || null;
            if (aliasRoot) {
                expanded.add(aliasRoot);

                const siblingGroup = searchSynonymGroups.find(
                    (group) => group[0] === aliasRoot
                );
                if (siblingGroup) {
                    siblingGroup.forEach((word) => expanded.add(word));
                }
            }
        });

        return Array.from(expanded);
    };

    const buildCardSearchIndex = () => {
        cardSearchIndex.clear();

        artCards.forEach((card) => {
            const title = normalizeText(
                card.querySelector("h3")?.textContent
            );
            const description = normalizeText(
                card.querySelector("p")?.textContent
            );
            const tags = normalizeText(card.dataset.search || "");
            const fullText = `${title} ${description} ${tags}`.trim();

            cardSearchIndex.set(card, {
                title,
                description,
                tags,
                fullText
            });
        });
    };

    buildCardSearchIndex();

    const scoreCardForQuery = (card, query, queryTokens) => {
        const searchData = cardSearchIndex.get(card);
        if (!searchData) return 0;

        const { title, description, tags, fullText } =
            searchData;
        if (!fullText) return 0;

        let score = 0;
        if (query && fullText.includes(query)) {
            score += 22;
        }

        queryTokens.forEach((token) => {
            if (title.includes(token)) score += 10;
            if (tags.includes(token)) score += 7;
            if (description.includes(token)) score += 4;
        });

        if (score === 0 && query.length >= 3) {
            const compactQuery = query.replace(/\s/g, "");
            const compactTitle = title.replace(/\s/g, "");
            if (compactTitle.includes(compactQuery)) {
                score += 7;
            }
        }

        return score;
    };

    const lockPopupScroll = () => {
        popupScrollY = window.scrollY || window.pageYOffset || 0;
        document.body.classList.add("is-popup-open");
        document.body.style.position = "fixed";
        document.body.style.top = `-${popupScrollY}px`;
        document.body.style.left = "0";
        document.body.style.right = "0";
        document.body.style.width = "100%";
        if (bookScroll) {
            bookScroll.setAttribute("inert", "");
        }
    };

    const unlockPopupScroll = () => {
        document.body.classList.remove("is-popup-open");
        if (bookScroll) {
            bookScroll.removeAttribute("inert");
        }

        const restoreY =
            Math.abs(parseInt(document.body.style.top || "0", 10)) ||
            popupScrollY;
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.left = "";
        document.body.style.right = "";
        document.body.style.width = "";
        window.scrollTo(0, restoreY);
    };

    const resetSearchState = () => {
        artCards.forEach((card) => {
            card.classList.remove(
                "is-dim",
                "is-match",
                "is-best-match"
            );
            card.style.order = "";
        });

        if (searchStatus) {
            searchStatus.textContent = "";
        }

        if (searchClearButton) {
            searchClearButton.hidden = true;
        }

        collapseGenresToDefault();
    };

    const applyScoredResults = (scoredItems, message) => {
        const matches = scoredItems.filter((item) => item.score > 0);

        scoredItems.forEach((item, index) => {
            item.card.style.order = `${index + 1}`;
            item.card.classList.remove(
                "is-dim",
                "is-match",
                "is-best-match"
            );

            if (item.score > 0) {
                item.card.classList.add("is-match");
            } else {
                item.card.classList.add("is-dim");
            }
        });

        if (!matches.length) {
            if (searchStatus) {
                searchStatus.textContent = message;
            }
            if (searchClearButton) {
                searchClearButton.hidden = false;
            }
            return [];
        }

        const bestMatchCard = matches[0].card;
        bestMatchCard.classList.add("is-best-match");

        const bestTitle =
            bestMatchCard.querySelector("h3")?.textContent?.trim() ||
            "Best Match";
        if (searchStatus) {
            searchStatus.textContent =
                `${matches.length} result${matches.length === 1 ? "" : "s"} found. Best match: ${bestTitle}.`;
        }
        if (searchClearButton) {
            searchClearButton.hidden = false;
        }

        if (
            document.body.classList.contains("is-second-active")
        ) {
            bestMatchCard.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

        return matches;
    };

    const closeSearchPopup = () => {
        if (!searchPopup) return;
        const wasOpen = searchPopup.classList.contains("is-open");
        searchPopup.classList.remove("is-open");
        searchPopup.setAttribute("aria-hidden", "true");
        if (!wasOpen) return;
        unlockPopupScroll();
    };

    const closeGameDetailPopup = () => {
        if (!gameDetailPopup) return;
        const wasOpen = gameDetailPopup.classList.contains(
            "is-open"
        );
        gameDetailPopup.classList.remove("is-open");
        gameDetailPopup.setAttribute("aria-hidden", "true");
        if (!wasOpen) return;
        unlockPopupScroll();
    };

    const parseCardMetaText = (metaText) => {
        const segments = (metaText || "")
            .split("|")
            .map((part) => part.trim())
            .filter(Boolean);
        const parsed = {
            genre: "Unknown",
            studio: "Unknown",
            platforms: "Unknown"
        };

        segments.forEach((segment) => {
            const [label, ...rest] = segment.split(":");
            if (!label || !rest.length) return;
            const value = rest.join(":").trim();
            const key = label.toLowerCase().trim();

            if (key === "genre") parsed.genre = value;
            if (key === "studio") parsed.studio = value;
            if (key === "platforms") parsed.platforms = value;
        });

        return parsed;
    };

    const openGameDetailPopup = (card) => {
        if (!gameDetailPopup || !card) return;

        const cardId = card.dataset.cardId || "";
        const title =
            card.querySelector("h3")?.textContent?.trim() || "Game";
        const metaText =
            card.querySelector("p")?.textContent?.trim() || "";
        const details = parseCardMetaText(metaText);
        const sectionTitle =
            card
                .closest(".game-section")
                ?.querySelector(".genre-title")
                ?.textContent?.trim() || "Gaming";

        const media = card.querySelector(".art-card-media");
        if (media?.dataset.coverUrl) {
            loadCoverForMedia(media);
        }
        const mediaStyle = media
            ? getComputedStyle(media).backgroundImage
            : "none";

        if (gameDetailTitle) gameDetailTitle.textContent = title;
        if (gameDetailGenre) gameDetailGenre.textContent = details.genre;
        if (gameDetailStudio) gameDetailStudio.textContent = details.studio;
        if (gameDetailPlatforms) {
            gameDetailPlatforms.textContent = details.platforms;
        }
        if (gameDetailSection) gameDetailSection.textContent = sectionTitle;
        if (gameDetailMedia) {
            gameDetailMedia.style.backgroundImage = mediaStyle;
        }
        if (gameDetailDescription) {
            gameDetailDescription.textContent = `${title} is listed in ${sectionTitle}. ${metaText}`;
        }

        applyGameReferenceLinks(title, cardId);
        renderGamePriceTable(cardId);
        setGamePriceNote("Loading latest Steam and Epic prices...");

        const currentRequestId = ++latestPriceRequestId;
        fetchCurrentStorePrices(title, cardId)
            .then((prices) => {
                if (currentRequestId !== latestPriceRequestId) return;

                const hasAnyPrice =
                    Number.isFinite(prices.steam) ||
                    Number.isFinite(prices.epic);

                if (!hasAnyPrice) {
                    setGamePriceNote(
                        "No live Steam/Epic price found for this title right now. Links are still available above."
                    );
                    return;
                }

                fillMissingMonthsWithCurrentPrice(
                    cardId,
                    title,
                    prices.steam,
                    prices.epic
                );
                renderGamePriceTable(cardId);
                setGamePriceNote(
                    "Live prices loaded from CheapShark. Missing historical months are filled using the latest snapshot in static mode."
                );
            })
            .catch(() => {
                if (currentRequestId !== latestPriceRequestId) return;
                setGamePriceNote(
                    "Price service is temporarily unavailable. Use Steam/Epic links for current pricing."
                );
            });

        closeSearchPopup();
        lockPopupScroll();
        gameDetailPopup.classList.add("is-open");
        gameDetailPopup.setAttribute("aria-hidden", "false");
    };

    const openSearchPopup = (query, matches) => {
        if (!searchPopup || !searchPopupGrid || !searchPopupSubtitle) {
            return;
        }

        searchPopupGrid.innerHTML = "";
        const queryLabel = query || "your query";

        if (!matches.length) {
            const emptyNode = document.createElement("div");
            emptyNode.className = "search-popup-empty";
            emptyNode.textContent =
                `No related games found for "${queryLabel}".`;
            searchPopupGrid.appendChild(emptyNode);
            searchPopupSubtitle.textContent =
                "Try a different title, genre, or platform keyword.";
        } else {
            searchPopupSubtitle.textContent =
                `${matches.length} related game${matches.length === 1 ? "" : "s"} for "${queryLabel}".`;

            matches.forEach((item) => {
                const card = item.card;
                const title =
                    card.querySelector("h3")?.textContent?.trim() ||
                    "Game";
                const description =
                    card.querySelector("p")?.textContent?.trim() ||
                    "";
                const sourceMedia =
                    card.querySelector(".art-card-media");
                const computedMedia = sourceMedia
                    ? getComputedStyle(sourceMedia)
                    : null;

                const popupItem = document.createElement("article");
                popupItem.className = "search-popup-item";

                const media = document.createElement("div");
                media.className = "search-popup-media";
                if (computedMedia) {
                    media.style.backgroundImage =
                        computedMedia.backgroundImage;
                    media.style.backgroundSize =
                        computedMedia.backgroundSize;
                    media.style.backgroundPosition =
                        computedMedia.backgroundPosition;
                    media.style.backgroundRepeat =
                        computedMedia.backgroundRepeat;
                }

                const heading = document.createElement("h4");
                heading.textContent = title;

                const text = document.createElement("p");
                text.textContent = description;

                popupItem.appendChild(media);
                popupItem.appendChild(heading);
                popupItem.appendChild(text);
                searchPopupGrid.appendChild(popupItem);
            });
        }

        closeGameDetailPopup();
        lockPopupScroll();
        searchPopup.classList.add("is-open");
        searchPopup.setAttribute("aria-hidden", "false");
    };

    const runImageSearch = (rawQuery, options = {}) => {
        const { openPopup = false } = options;
        const query = normalizeText(rawQuery);
        if (!query) {
            resetSearchState();
            if (openPopup) {
                closeSearchPopup();
            }
            return;
        }

        expandGenresForSearch();

        const expandedTokens = expandTokens(tokenize(query));
        const scored = artCards
            .map((card) => ({
                card,
                score: scoreCardForQuery(
                    card,
                    query,
                    expandedTokens
                )
            }))
            .sort((a, b) => b.score - a.score);

        const matches = applyScoredResults(
            scored,
            'No close game match found. Try terms like "horror", "story", "racing", "aaa", or "fps".'
        );

        if (openPopup) {
            openSearchPopup(query, matches);
        }
    };

    if (
        searchInput &&
        searchButton &&
        searchClearButton &&
        artCards.length
    ) {
        searchButton.addEventListener("click", () => {
            runImageSearch(searchInput.value, {
                openPopup: true
            });
        });

        searchInput.addEventListener("keydown", (event) => {
            if (event.key !== "Enter") return;
            event.preventDefault();
            runImageSearch(searchInput.value, {
                openPopup: true
            });
        });

        searchInput.addEventListener("input", () => {
            if (!searchInput.value.trim()) {
                clearTimeout(searchInputDebounce);
                resetSearchState();
                closeSearchPopup();
                return;
            }

            clearTimeout(searchInputDebounce);
            searchInputDebounce = window.setTimeout(() => {
                runImageSearch(searchInput.value, {
                    openPopup: false
                });
            }, 120);
        });

        searchClearButton.addEventListener("click", () => {
            clearTimeout(searchInputDebounce);
            searchInput.value = "";
            resetSearchState();
            closeSearchPopup();
            closeGameDetailPopup();
            searchInput.focus();
        });
    }

    if (collection) {
        collection.addEventListener("click", (event) => {
            const card = event.target.closest(".art-card");
            if (!card || !collection.contains(card)) return;
            openGameDetailPopup(card);
        });
    }

    if (searchPopup) {
        searchPopupCloseTargets.forEach((node) => {
            node.addEventListener("click", () => {
                closeSearchPopup();
            });
        });
    }

    if (gameDetailPopup) {
        gameDetailCloseTargets.forEach((node) => {
            node.addEventListener("click", () => {
                closeGameDetailPopup();
            });
        });
    }

    if (searchPopup || gameDetailPopup) {
        window.addEventListener("keydown", (event) => {
            if (event.key !== "Escape") return;

            if (
                gameDetailPopup?.classList.contains("is-open")
            ) {
                closeGameDetailPopup();
                return;
            }

            if (searchPopup?.classList.contains("is-open")) {
                closeSearchPopup();
            }
        });
    }
    /* ============================= */
    /* GAME CATALOG ENRICHMENT */
    /* ============================= */


    /* ============================= */
    /* HERO BREAK SYSTEM */
    /* ============================= */

    const hero = document.querySelector(".hero");
    const fragmentContainer =
        document.querySelector(".hero-fragments");
    const bookStage = document.querySelector(".book-stage");

    if (hero && fragmentContainer && video) {
        const createFragments = () => {
            fragmentContainer.innerHTML = "";

            const rect = hero.getBoundingClientRect();
            const width = rect.width;
            const height = rect.height;

            const isMobile = window.innerWidth < 768;
            const totalPieces = isMobile ? 18 : 42;

            for (let i = 0; i < totalPieces; i++) {
                const piece = document.createElement("div");
                piece.classList.add("hero-fragment");

                const w =
                    width * (Math.random() * 0.18 + 0.08);
                const h =
                    height * (Math.random() * 0.18 + 0.08);

                const x = Math.random() * (width - w);
                const y = Math.random() * (height - h);

                piece.style.width = `${w}px`;
                piece.style.height = `${h}px`;
                piece.style.left = `${x}px`;
                piece.style.top = `${y}px`;

                // Use actual video frame as fragment surface
                piece.style.background = `url(${video.currentSrc})`;
                piece.style.backgroundSize = `${width}px ${height}px`;
                piece.style.backgroundPosition = `-${x}px -${y}px`;
                piece.style.backgroundRepeat = "no-repeat";

                piece.dataset.rotate =
                    (Math.random() * 60 - 30).toFixed(2);
                piece.dataset.drift =
                    (Math.random() * 120 - 60).toFixed(0);
                piece.dataset.depth =
                    (Math.random() * 300).toFixed(0);

                fragmentContainer.appendChild(piece);
            }
        };

        createFragments();
        window.addEventListener("resize", createFragments);

        window.addEventListener("scroll", () => {
            const progress = parseFloat(
                getComputedStyle(
                    document.documentElement
                ).getPropertyValue("--turn-progress")
            );

            const pieces =
                document.querySelectorAll(".hero-fragment");

            /* Crack phase */
            if (progress > 0.18 && progress < 0.30) {
                hero.classList.add("breaking");
                if (isAndroidUser)
                    hero.classList.add("rumble");
            } else {
                hero.classList.remove("breaking");
                hero.classList.remove("rumble");
            }

            /* Break phase */
            if (progress > 0.35) {
                pieces.forEach((piece) => {
                    piece.style.transform = `
                        translateY(130vh)
                        translateX(${piece.dataset.drift}px)
                        translateZ(${piece.dataset.depth}px)
                        rotate(${piece.dataset.rotate}deg)
                        scale(0.8)
                    `;

                    piece.style.opacity = "0";
                    piece.style.filter = "blur(6px)";
                });
            } else {
                pieces.forEach((piece) => {
                    piece.style.transform = `
                        translateY(0)
                        translateX(0)
                        translateZ(0)
                        rotate(0deg)
                        scale(1)
                    `;

                    piece.style.opacity = "1";
                    piece.style.filter = "blur(0)";
                });
            }

            /* 3D tilt */
            const tilt = progress * 8;
            bookStage.style.transform = `rotateX(${tilt}deg)`;
        });
    }

    window.addEventListener("beforeunload", () => {
        clearTimeout(searchInputDebounce);
        if (coverObserver) {
            coverObserver.disconnect();
        }
        if (autoScrollRaf)
            cancelAnimationFrame(autoScrollRaf);
    });
})();

