const BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '') + '/';
const asset = (path: string): string => `${BASE}${path.replace(/^\/+/, '')}`;

export interface MediaVideo {
  id: string;
  src: string;
  poster: string;
  title: string;
  enTitle: string;
  tag: string;
  credit: string;
  durationSec: number;
  sizeMb: number;
  objectPosition?: string;
}

export interface MediaPhoto {
  id: string;
  src: string;
  fallbackSrc?: string;
  alt: string;
  title: string;
  enTitle: string;
  tag: string;
  credit: string;
  width: number;
  height: number;
  objectPosition: string;
}

export interface CinemaReelItem {
  id: string;
  src: string;
  videoSrc?: string;
  posterSrc?: string;
  kind: 'photo' | 'video';
  title: string;
  enTitle: string;
  tag: string;
  credit: string;
  objectPosition: string;
}

export interface MediaVideosCatalog {
  heroStarship?: MediaVideo;
  starshipFlight?: MediaVideo;
  raptorFire?: MediaVideo;
  starlinkOrbit?: MediaVideo;
  clips: MediaVideo[];
}

export interface MediaPhotosCatalog {
  heroPoster: MediaPhoto;
  starshipLaunch: MediaPhoto;
  starbasePad: MediaPhoto;
  boosterCatch: MediaPhoto;
  catchTower: MediaPhoto;
  hotStage: MediaPhoto;
  raptorFire: MediaPhoto;
  raptorHardware: MediaPhoto;
  raptorStudio: MediaPhoto;
  starlinkV3: MediaPhoto;
  starlinkOrbit: MediaPhoto;
  reentryPlasma: MediaPhoto;
  orbitalArc: MediaPhoto;
  shipCatch: MediaPhoto;
  boosterStaticFire: MediaPhoto;
  starlinkLaser: MediaPhoto;
  starhopper: MediaPhoto;
  mk1Update: MediaPhoto;
  sn8Flight: MediaPhoto;
  sn15Landing: MediaPhoto;
  earlyStarbase: MediaPhoto;
  ift1Liftoff: MediaPhoto;
}

/**
 * Existing verified project assets under /images/, cataloged cleanly as fallbacks
 * and studio complements alongside primary official SpaceX photography under /media/.
 */
export const LEGACY_MEDIA_ASSETS = {
  raptor3Studio: {
    id: 'legacy-raptor3-studio',
    src: asset('images/raptor3-studio.jpg'),
    alt: 'Raptor 3 engine studio hardware render on obsidian background',
    title: 'Raptor 3 暗室机身视图',
    enTitle: 'Raptor 3 Studio Profile',
    tag: 'STUDIO // RAPTOR 3',
    credit: 'Starship Atlas Archive',
    width: 1024,
    height: 1024,
    objectPosition: '50% 50%',
  },
  starbaseLaunch: {
    id: 'legacy-starbase-launch',
    src: asset('images/starbase-launch.jpg'),
    alt: 'Starship launch complex pad ignition fallback visual',
    title: '星舰基地发射瞬间',
    enTitle: 'Starbase Ignition Frame',
    tag: 'ARCHIVE // STARBASE',
    credit: 'Starship Atlas Archive',
    width: 1024,
    height: 1024,
    objectPosition: '50% 50%',
  },
  starlinkV3: {
    id: 'legacy-starlink-v3',
    src: asset('images/starlink-v3.png'),
    alt: 'Starlink V3 next-generation gigabit satellite deployed over Earth',
    title: 'Starlink V3 轨道展开构型',
    enTitle: 'Starlink V3 Orbital Array',
    tag: 'STARLINK // V3 1 TBPS',
    credit: 'SpaceX / Starlink',
    width: 2560,
    height: 1440,
    objectPosition: '50% 50%',
  },
  starshipOrbit: {
    id: 'legacy-starship-orbit',
    src: asset('images/starship-orbit.jpg'),
    alt: 'Starship spacecraft coasting in low Earth orbit',
    title: '星舰近地轨道巡航',
    enTitle: 'Starship LEO Cruise',
    tag: 'ARCHIVE // ORBIT',
    credit: 'Starship Atlas Archive',
    width: 1344,
    height: 756,
    objectPosition: '50% 50%',
  },
  starshipReentry: {
    id: 'legacy-starship-reentry',
    src: asset('images/starship-reentry.jpg'),
    alt: 'Starship hypersonic atmospheric reentry plasma envelope',
    title: '高超声速再入等离子体',
    enTitle: 'Hypersonic Reentry Arc',
    tag: 'ARCHIVE // REENTRY',
    credit: 'Starship Atlas Archive',
    width: 1344,
    height: 756,
    objectPosition: '50% 50%',
  },
} as const satisfies Record<string, MediaPhoto>;

const VIDEO_HERO_STARSHIP: MediaVideo = {
  id: 'vid-f16-launch',
  src: asset('media/starship-launch-hero.mp4'),
  poster: asset('media/starship-pad-night-hero.jpg'),
  title: 'Flight 16 全箭点火升空',
  enTitle: 'Starship Flight 16 Liftoff',
  tag: 'VIDEO // 1080P · FLIGHT 16',
  credit: 'SpaceX Official',
  durationSec: 18.9,
  sizeMb: 9.45,
  objectPosition: '50% 50%',
};

const VIDEO_MECHAZILLA_CATCH: MediaVideo = {
  id: 'vid-booster-catch',
  src: asset('media/mechazilla-booster-catch.mp4'),
  poster: asset('media/flight5-booster-catch.jpg'),
  title: '筷子机械臂凌空捕箭实拍',
  enTitle: 'Mechazilla Booster Catch Drone',
  tag: 'VIDEO // 1080P · CATCH TOWER',
  credit: 'SpaceX Official',
  durationSec: 15.6,
  sizeMb: 10.26,
  objectPosition: '50% 50%',
};

const VIDEO_RAPTOR_STAGE: MediaVideo = {
  id: 'vid-raptor-stage',
  src: asset('media/raptor-engine-stage.mp4'),
  poster: asset('media/raptor3-mcgregor-hardware.jpg'),
  title: 'Raptor 3 海平面版全向审视',
  enTitle: 'Raptor 3 Sea Level 360° Stage',
  tag: 'VIDEO // RAPTOR 3 · 350 BAR',
  credit: 'SpaceX Official',
  durationSec: 20.9,
  sizeMb: 36.16,
  objectPosition: '50% 50%',
};

const VIDEO_ORBIT_FLIGHT: MediaVideo = {
  id: 'vid-orbit-flight',
  src: asset('media/starship-orbit-flight.mp4'),
  poster: asset('media/flight13-ship-orbit.jpg'),
  title: 'Flight 13 热分离与入轨实景',
  enTitle: 'Flight 13 Hot-Stage & Orbital Burn',
  tag: 'VIDEO // 1080P · ONBOARD LEO',
  credit: 'SpaceX Official',
  durationSec: 8.1,
  sizeMb: 6.96,
  objectPosition: '50% 50%',
};

export const MEDIA_VIDEOS: MediaVideosCatalog = {
  heroStarship: VIDEO_HERO_STARSHIP,
  starshipFlight: VIDEO_MECHAZILLA_CATCH,
  raptorFire: VIDEO_RAPTOR_STAGE,
  starlinkOrbit: VIDEO_ORBIT_FLIGHT,
  clips: [
    VIDEO_HERO_STARSHIP,
    VIDEO_MECHAZILLA_CATCH,
    VIDEO_RAPTOR_STAGE,
    VIDEO_ORBIT_FLIGHT,
  ],
};

export const MEDIA_PHOTOS: MediaPhotosCatalog = {
  heroPoster: {
    id: 'photo-hero-poster',
    src: asset('media/starship-pad-night-hero.jpg'),
    fallbackSrc: LEGACY_MEDIA_ASSETS.starbaseLaunch.src,
    alt: 'Starship full stack on Starbase orbital launch mount at night in cryogenic LOX vapor plumes',
    title: '星舰夜间加注待发',
    enTitle: 'Starship Night Cryo Load',
    tag: 'STARBASE // OLM NIGHT',
    credit: 'SpaceX Official',
    width: 2048,
    height: 1152,
    objectPosition: '50% 45%',
  },
  starshipLaunch: {
    id: 'photo-starship-launch',
    src: asset('media/starship-flight11-liftoff.jpg'),
    fallbackSrc: LEGACY_MEDIA_ASSETS.starbaseLaunch.src,
    alt: 'Starship full stack ascending over Starbase bay with 33 Raptor methalox plume and Mach diamonds',
    title: '全箭 33 发满推穿云',
    enTitle: 'Full-Stack Ascent Over Starbase',
    tag: 'FLIGHT 11 // 33× RAPTOR',
    credit: 'SpaceX Official',
    width: 2600,
    height: 1200,
    objectPosition: '50% 42%',
  },
  starbasePad: {
    id: 'photo-starbase-pad',
    src: asset('media/starship-flight13-twilight-pad.jpg'),
    fallbackSrc: LEGACY_MEDIA_ASSETS.starbaseLaunch.src,
    alt: 'Starship V3 stacked inside Mechazilla chopsticks at Starbase beneath pink-violet twilight clouds',
    title: '星舰基地暮色合体',
    enTitle: 'Starship V3 Twilight Stack',
    tag: 'FLIGHT 13 // STARBASE PAD',
    credit: 'SpaceX Official',
    width: 2600,
    height: 1200,
    objectPosition: '50% 35%',
  },
  boosterCatch: {
    id: 'photo-booster-catch',
    src: asset('media/flight5-booster-catch.jpg'),
    fallbackSrc: LEGACY_MEDIA_ASSETS.starbaseLaunch.src,
    alt: 'Super Heavy Booster hovering into the Mechazilla chopsticks arms at sunrise during Flight 5',
    title: '超重助推器首次筷子捕获',
    enTitle: 'Flight 5 Historic Booster Catch',
    tag: 'FLIGHT 05 // MECHAZILLA',
    credit: 'SpaceX Official',
    width: 2600,
    height: 1200,
    objectPosition: '50% 45%',
  },
  catchTower: {
    id: 'photo-catch-tower',
    src: asset('media/flight7-chopsticks-catch.jpg'),
    fallbackSrc: LEGACY_MEDIA_ASSETS.starbaseLaunch.src,
    alt: 'Close-up from the Mechazilla catch tower looking up as Super Heavy settles into the catch arms on Raptor thrust',
    title: '捕箭臂近距对接瞬间',
    enTitle: 'Chopsticks Arms Terminal Capture',
    tag: 'FLIGHT 07 // TOWER CAM',
    credit: 'SpaceX Official',
    width: 2600,
    height: 1200,
    objectPosition: '50% 50%',
  },
  hotStage: {
    id: 'photo-hot-stage',
    src: asset('media/flight8-hotstage-separation.jpg'),
    fallbackSrc: LEGACY_MEDIA_ASSETS.starshipOrbit.src,
    alt: 'Onboard Starship view of Super Heavy Booster separating during hot-staging above curved blue Earth',
    title: '平流层热级间分离实拍',
    enTitle: 'Hot-Staging Separation Onboard',
    tag: 'FLIGHT 08 // HOT-STAGE',
    credit: 'SpaceX Official',
    width: 2048,
    height: 1060,
    objectPosition: '50% 45%',
  },
  raptorFire: {
    id: 'photo-raptor-fire',
    src: asset('media/raptor-33-ignition-plume.jpg'),
    fallbackSrc: LEGACY_MEDIA_ASSETS.raptor3Studio.src,
    alt: 'Close-up tower photograph of 33 Super Heavy Raptor engines firing at full thrust with electric-blue methalox shock diamonds',
    title: '33 台猛禽甲烷激波尾焰',
    enTitle: '33-Raptor Cluster Full Ignition',
    tag: 'PROPULSION // METHALOX',
    credit: 'SpaceX Official',
    width: 2600,
    height: 1200,
    objectPosition: '50% 35%',
  },
  raptorHardware: {
    id: 'photo-raptor-hardware',
    src: asset('media/raptor3-mcgregor-hardware.jpg'),
    fallbackSrc: LEGACY_MEDIA_ASSETS.raptor3Studio.src,
    alt: 'Real Raptor 3 Serial #1 engine hardware mounted at SpaceX McGregor test facility showing integrated internal manifolds',
    title: 'Raptor 3 SN1 麦格雷戈真机',
    enTitle: 'Raptor 3 SN1 Hardware at McGregor',
    tag: 'HARDWARE // 350 BAR · 280 TF',
    credit: 'SpaceX Official',
    width: 3840,
    height: 2561,
    objectPosition: '50% 48%',
  },
  raptorStudio: {
    ...LEGACY_MEDIA_ASSETS.raptor3Studio,
    fallbackSrc: asset('media/raptor3-mcgregor-hardware.jpg'),
  },
  starlinkV3: {
    ...LEGACY_MEDIA_ASSETS.starlinkV3,
    fallbackSrc: asset('media/starlink-orbit-deploy.webp'),
  },
  starlinkOrbit: {
    id: 'photo-starlink-orbit',
    src: asset('media/starlink-orbit-deploy.webp'),
    fallbackSrc: LEGACY_MEDIA_ASSETS.starlinkV3.src,
    alt: 'Real in-orbit SpaceX photograph of stacked Starlink satellites separating above sunlit Earth horizon',
    title: '星链卫星群轨释放实景',
    enTitle: 'Starlink Orbital Stack Deployment',
    tag: 'STARLINK // LEO DEPLOY',
    credit: 'SpaceX / Starlink Official',
    width: 1728,
    height: 960,
    objectPosition: '50% 50%',
  },
  reentryPlasma: {
    id: 'photo-reentry-plasma',
    src: asset('media/flight11-reentry-plasma.jpg'),
    fallbackSrc: LEGACY_MEDIA_ASSETS.starshipReentry.src,
    alt: 'Real onboard camera of Starship S38 aft flap glowing inside incandescent magenta-orange hypersonic reentry plasma',
    title: '25 马赫再入等离子鞘套',
    enTitle: 'Ship 38 Hypersonic Plasma Sheath',
    tag: 'FLIGHT 11 // 1,430 °C TPS',
    credit: 'SpaceX Official',
    width: 1842,
    height: 1067,
    objectPosition: '50% 50%',
  },
  orbitalArc: {
    id: 'photo-orbital-arc',
    src: asset('media/flight13-ship-orbit.jpg'),
    fallbackSrc: LEGACY_MEDIA_ASSETS.starshipOrbit.src,
    alt: 'Real 4K onboard camera looking along Starship S40 stainless steel hull and heat shield tiles over Earth horizon',
    title: 'S40 轨道俯瞰蓝色地球弧线',
    enTitle: 'Ship 40 Stainless Hull in Orbit',
    tag: 'FLIGHT 13 // 4K ONBOARD',
    credit: 'SpaceX Official',
    width: 3840,
    height: 2160,
    objectPosition: '50% 50%',
  },
  shipCatch: {
    id: 'photo-ship-catch',
    src: asset('media/flight15-ship-catch.jpg'),
    fallbackSrc: asset('media/flight5-booster-catch.jpg'),
    alt: 'Starship upper stage executing terminal landing flip toward the Mechazilla catch tower at Starbase',
    title: '星舰上面级垂直回塔捕获',
    enTitle: 'Flight 15 Upper-Stage Tower Catch',
    tag: 'FLIGHT 15 // SHIP CATCH',
    credit: 'SpaceX Official',
    width: 2600,
    height: 1200,
    objectPosition: '48% 45%',
  },
  boosterStaticFire: {
    id: 'photo-booster-static-fire',
    src: asset('media/booster19-static-fire.jpg'),
    fallbackSrc: asset('media/raptor-33-ignition-plume.jpg'),
    alt: 'Super Heavy Booster 19 V3 static fire test at Starbase Pad 2 erupting with incandescent flame trench exhaust',
    title: 'B19 V3 发射台静态点火',
    enTitle: 'Booster 19 V3 Pad 2 Static Fire',
    tag: 'STATIC FIRE // BOOSTER 19',
    credit: 'SpaceX Official',
    width: 3840,
    height: 2160,
    objectPosition: '40% 50%',
  },
  starlinkLaser: {
    id: 'photo-starlink-laser',
    src: asset('media/starlink-space-laser.webp'),
    fallbackSrc: asset('media/starlink-orbit-deploy.webp'),
    alt: 'Real in-orbit photograph of a Starlink optical inter-satellite space laser terminal above Earth',
    title: '星链星间光激光终端实拍',
    enTitle: 'Starlink Optical Space Laser In Orbit',
    tag: 'OPTICAL MESH // 200 GBPS',
    credit: 'SpaceX / Starlink Official',
    width: 1200,
    height: 1200,
    objectPosition: '50% 50%',
  },
  starhopper: {
    id: 'photo-history-starhopper',
    src: asset('media/history-starhopper-2019.jpg'),
    fallbackSrc: asset('media/starship-flight13-twilight-pad.jpg'),
    alt: 'Starhopper stainless steel prototype flying 150 meters above Boca Chica beach on a single Raptor engine in August 2019',
    title: 'Starhopper 150 米凌空首跃',
    enTitle: 'Starhopper 150m Hop (Aug 2019)',
    tag: '2019-08 // STARHOPPER · 1× RAPTOR',
    credit: 'SpaceX Official',
    width: 1575,
    height: 885,
    objectPosition: '50% 32%',
  },
  mk1Update: {
    id: 'photo-history-mk1-musk',
    src: asset('media/history-mk1-musk-2019.jpg'),
    fallbackSrc: asset('media/history-starhopper-2019.jpg'),
    alt: 'Elon Musk presenting the mirror-polished stainless steel Starship Mk1 prototype at Boca Chica in September 2019',
    title: '马斯克与不锈钢 Mk1 发布会',
    enTitle: 'Elon Musk & Starship Mk1 Keynote (Sep 2019)',
    tag: '2019-09 // 304L STEEL PIVOT',
    credit: 'SpaceX Official',
    width: 1575,
    height: 885,
    objectPosition: '55% 42%',
  },
  sn8Flight: {
    id: 'photo-history-sn8',
    src: asset('media/history-sn8-flight-2020.jpg'),
    fallbackSrc: asset('media/history-sn15-landing-2021.webp'),
    alt: 'Starship SN8 lifting off into golden exhaust plumes for the first 12.5 km high-altitude belly-flop test flight in December 2020',
    title: 'SN8 12.5 公里高空首飞点火',
    enTitle: 'Starship SN8 12.5 km Flight Test (Dec 2020)',
    tag: '2020-12 // SN8 · 12.5 KM',
    credit: 'SpaceX Official',
    width: 1575,
    height: 885,
    objectPosition: '50% 38%',
  },
  sn15Landing: {
    id: 'photo-history-sn15',
    src: asset('media/history-sn15-landing-2021.webp'),
    fallbackSrc: asset('media/history-sn8-flight-2020.jpg'),
    alt: 'Starship SN15 descending vertically on Raptor thrust through low coastal clouds for the first clean 10 km soft landing in May 2021',
    title: 'SN15 穿云垂直软着陆成功',
    enTitle: 'Starship SN15 Clean Soft Landing (May 2021)',
    tag: '2021-05 // SN15 · 5.5K ARCHIVE',
    credit: 'SpaceX Official',
    width: 5465,
    height: 3310,
    objectPosition: '50% 35%',
  },
  earlyStarbase: {
    id: 'photo-history-early-starbase',
    src: asset('media/history-early-starbase-2022.webp'),
    fallbackSrc: asset('media/starship-flight13-twilight-pad.jpg'),
    alt: 'First full-stack Starship Ship 20 and Super Heavy Booster 4 stacked inside the OLP-1 Mechazilla tower over Boca Chica in February 2022',
    title: 'OLP-1 塔架首次全箭合体',
    enTitle: 'First Full-Stack Integration at Starbase (Feb 2022)',
    tag: '2022-02 // S20 + B4 · 4K ARCHIVE',
    credit: 'SpaceX Official',
    width: 3840,
    height: 2160,
    objectPosition: '52% 40%',
  },
  ift1Liftoff: {
    id: 'photo-history-ift2-liftoff',
    src: asset('media/history-ift2-liftoff-2023.jpg'),
    fallbackSrc: asset('media/starship-flight11-liftoff.jpg'),
    alt: 'Starship full stack clearing OLP-1 tower during the November 2023 IFT-02 flight test with all 33 Raptor engines burning cleanly',
    title: '2023 全箭 33 机齐燃冲塔',
    enTitle: 'IFT-02 33-Raptor Full-Stack Liftoff (Nov 2023)',
    tag: '2023-11 // IFT-02 · 33/33 RAPTOR',
    credit: 'SpaceX Official',
    width: 3485,
    height: 2160,
    objectPosition: '50% 42%',
  },
};

/**
 * Chronological Starship development photography contact sheet (2019 -> 2026)
 * for Chapter 06: Evolution (/history).
 */
export const HISTORY_ARCHIVE: MediaPhoto[] = [
  MEDIA_PHOTOS.starhopper,
  MEDIA_PHOTOS.mk1Update,
  MEDIA_PHOTOS.sn8Flight,
  MEDIA_PHOTOS.sn15Landing,
  MEDIA_PHOTOS.earlyStarbase,
  MEDIA_PHOTOS.ift1Liftoff,
  MEDIA_PHOTOS.boosterCatch,
  MEDIA_PHOTOS.hotStage,
  MEDIA_PHOTOS.reentryPlasma,
  MEDIA_PHOTOS.boosterStaticFire,
  MEDIA_PHOTOS.orbitalArc,
  MEDIA_PHOTOS.shipCatch,
];

export const CINEMA_REEL: CinemaReelItem[] = [
  {
    id: 'reel-f16-launch-video',
    src: MEDIA_PHOTOS.heroPoster.src,
    videoSrc: VIDEO_HERO_STARSHIP.src,
    posterSrc: MEDIA_PHOTOS.heroPoster.src,
    kind: 'video',
    title: 'Flight 16 全箭升空实拍',
    enTitle: 'Flight 16 Liftoff Footage',
    tag: 'VIDEO // FLIGHT 16',
    credit: 'SpaceX Official',
    objectPosition: '50% 50%',
  },
  {
    id: 'reel-booster-catch-video',
    src: MEDIA_PHOTOS.boosterCatch.src,
    videoSrc: VIDEO_MECHAZILLA_CATCH.src,
    posterSrc: MEDIA_PHOTOS.boosterCatch.src,
    kind: 'video',
    title: '筷子臂空中捕箭航拍',
    enTitle: 'Mechazilla Catch Drone',
    tag: 'VIDEO // CATCH',
    credit: 'SpaceX Official',
    objectPosition: '50% 50%',
  },
  {
    id: 'reel-flight11-liftoff',
    src: MEDIA_PHOTOS.starshipLaunch.src,
    kind: 'photo',
    title: '全箭飞越星舰基地海湾',
    enTitle: 'Full-Stack Over Starbase',
    tag: 'FLIGHT 11 // ASCENT',
    credit: 'SpaceX Official',
    objectPosition: '50% 42%',
  },
  {
    id: 'reel-raptor-33-ignition',
    src: MEDIA_PHOTOS.raptorFire.src,
    kind: 'photo',
    title: '33 发猛禽电蓝甲烷尾焰',
    enTitle: '33-Engine Ignition Close-Up',
    tag: 'FLIGHT 08 // TOWER CAM',
    credit: 'SpaceX Official',
    objectPosition: '50% 35%',
  },
  {
    id: 'reel-raptor3-mcgregor',
    src: MEDIA_PHOTOS.raptorHardware.src,
    kind: 'photo',
    title: 'Raptor 3 SN1 实体真机',
    enTitle: 'Raptor 3 SN1 McGregor',
    tag: '4K // RAPTOR 3',
    credit: 'SpaceX Official',
    objectPosition: '50% 48%',
  },
  {
    id: 'reel-flight7-chopsticks',
    src: MEDIA_PHOTOS.catchTower.src,
    kind: 'photo',
    title: '塔顶视角超重精准入臂',
    enTitle: 'Tower-Arm Booster Recovery',
    tag: 'FLIGHT 07 // CHOPSTICKS',
    credit: 'SpaceX Official',
    objectPosition: '50% 50%',
  },
  {
    id: 'reel-flight15-ship-catch',
    src: MEDIA_PHOTOS.shipCatch.src,
    kind: 'photo',
    title: '星舰上面级垂直捕回',
    enTitle: 'Ship Upper-Stage Catch',
    tag: 'FLIGHT 15 // SHIP CATCH',
    credit: 'SpaceX Official',
    objectPosition: '48% 45%',
  },
  {
    id: 'reel-flight8-hotstage',
    src: MEDIA_PHOTOS.hotStage.src,
    kind: 'photo',
    title: '热级间分离星上实景',
    enTitle: 'Hot-Stage Separation',
    tag: 'FLIGHT 08 // ONBOARD',
    credit: 'SpaceX Official',
    objectPosition: '50% 45%',
  },
  {
    id: 'reel-flight13-orbit',
    src: MEDIA_PHOTOS.orbitalArc.src,
    videoSrc: VIDEO_ORBIT_FLIGHT.src,
    posterSrc: MEDIA_PHOTOS.orbitalArc.src,
    kind: 'video',
    title: 'S40 入轨与地球弧线',
    enTitle: 'Ship 40 Orbital Arc',
    tag: 'VIDEO // 4K ORBIT',
    credit: 'SpaceX Official',
    objectPosition: '50% 50%',
  },
  {
    id: 'reel-flight11-plasma',
    src: MEDIA_PHOTOS.reentryPlasma.src,
    kind: 'photo',
    title: '再入段高温等离子鞘套',
    enTitle: 'Hypersonic Reentry Plasma',
    tag: 'FLIGHT 11 // 25 MACH',
    credit: 'SpaceX Official',
    objectPosition: '50% 50%',
  },
  {
    id: 'reel-starlink-deploy',
    src: MEDIA_PHOTOS.starlinkOrbit.src,
    kind: 'photo',
    title: '星链轨道部署实景',
    enTitle: 'Starlink Orbital Deploy',
    tag: 'STARLINK // LEO',
    credit: 'SpaceX / Starlink Official',
    objectPosition: '50% 50%',
  },
  {
    id: 'reel-b19-static-fire',
    src: MEDIA_PHOTOS.boosterStaticFire.src,
    kind: 'photo',
    title: 'B19 V3 发射台静态点火',
    enTitle: 'Booster 19 V3 Static Fire',
    tag: '4K // STATIC FIRE',
    credit: 'SpaceX Official',
    objectPosition: '40% 50%',
  },
];
