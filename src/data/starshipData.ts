export type MediaPhotoKey =
  | 'heroPoster'
  | 'starshipLaunch'
  | 'starbasePad'
  | 'boosterCatch'
  | 'catchTower'
  | 'hotStage'
  | 'raptorFire'
  | 'raptorHardware'
  | 'raptorStudio'
  | 'starlinkV3'
  | 'starlinkOrbit'
  | 'reentryPlasma'
  | 'orbitalArc';

export interface HeroPillar {
  id: string;
  code: string;
  display: string;
  numericValue: number;
  decimals?: number;
  suffix: string;
  unitTag?: string;
  label: string;
  en: string;
}

export const HERO_PILLARS: HeroPillar[] = [
  {
    id: 'height',
    code: '01',
    display: '124.4 m',
    numericValue: 124.4,
    decimals: 1,
    suffix: ' m',
    label: 'Block 3 全箭高度',
    en: 'FULL STACK',
  },
  {
    id: 'raptors',
    code: '02',
    display: '39 RAPTOR 3',
    numericValue: 39,
    decimals: 0,
    suffix: '',
    unitTag: 'RAPTOR 3',
    label: '全箭猛禽引擎阵列',
    en: '33 BOOSTER + 6 SHIP',
  },
  {
    id: 'thrust',
    code: '03',
    display: '8,400+ tf',
    numericValue: 8400,
    decimals: 0,
    suffix: '+ tf',
    label: '海平面起飞推力',
    en: '82+ MN LIFTOFF',
  },
  {
    id: 'reusable',
    code: '04',
    display: '100% REUSABLE',
    numericValue: 100,
    decimals: 0,
    suffix: '%',
    unitTag: 'REUSABLE',
    label: '两级塔架双回收',
    en: 'RAPID TURNAROUND',
  },
];

export interface VehicleHotspot {
  id: string;
  code: string;
  name: string;
  en: string;
  section: 'ship' | 'interstage' | 'booster';
  /** Percentage coordinates mapped to vertical full-stack Starship photography (0–100) */
  xPct: number;
  yPct: number;
  specs: { label: string; value: string }[];
  note: string;
}

export const VEHICLE_HOTSPOTS: VehicleHotspot[] = [
  {
    id: 'pez-bay',
    code: 'S-01',
    name: 'Pez 载荷部署舱',
    en: 'PAYLOAD PEZ BAY',
    section: 'ship',
    xPct: 50,
    yPct: 16,
    specs: [
      { label: '舱内有效容积', value: '> 1,000 m³' },
      { label: '星链 V3 运载', value: '24–60 颗 / 发' },
      { label: '释放架构', value: '侧开滑轨舱门' },
    ],
    note: '侧开舱门，在轨滑出 24–60 颗星链 V3。',
  },
  {
    id: 'tps-tiles',
    code: 'S-02',
    name: '六边形陶瓷隔热瓦',
    en: 'HEXAGONAL TPS TILES',
    section: 'ship',
    xPct: 55,
    yPct: 28,
    specs: [
      { label: '全腹覆盖量', value: '~18,000 块' },
      { label: '再入峰值速度', value: 'Mach 25' },
      { label: '防护架构', value: '机械卡扣 + 烧蚀底衬' },
    ],
    note: '18,000 块陶瓷瓦直面 1,420°C 再入。',
  },
  {
    id: 'ship-raptors',
    code: 'S-03',
    name: '6× 飞船猛禽 3 代',
    en: 'SHIP 6× RAPTOR 3',
    section: 'ship',
    xPct: 50,
    yPct: 40,
    specs: [
      { label: '海平面矢量机', value: '3 台大摆角' },
      { label: '真空版 RVac', value: '3 台大扩张比' },
      { label: '核心工况', value: '入轨 + 肚皮翻转' },
    ],
    note: '3 台矢量机翻转着陆，3 台真空版轨道推进。',
  },
  {
    id: 'hot-stage',
    code: 'I-04',
    name: 'V3 一体化热分离环',
    en: 'V3 HOT-STAGE RING',
    section: 'interstage',
    xPct: 50,
    yPct: 48,
    specs: [
      { label: '结构形态', value: '助推器永久一体成型' },
      { label: '入轨运力增益', value: '+10% LEO' },
      { label: '泄压通道', value: '全向镂空桁架' },
    ],
    note: '助推器一体镂空泄压，提升 10% 入轨运力。',
  },
  {
    id: 'grid-fins',
    code: 'B-05',
    name: '3× V3 巨型栅格翼',
    en: '3× V3 GRID FINS',
    section: 'booster',
    xPct: 44,
    yPct: 56,
    specs: [
      { label: '布局演进', value: '4 片精简为 3 片' },
      { label: '单体翼面', value: '面积扩大 50%' },
      { label: '复合承载', value: '兼任塔架筷子挂点' },
    ],
    note: '3 片合金舵面滑翔控姿，兼任塔架挂点。',
  },
  {
    id: 'booster-cluster',
    code: 'B-06',
    name: '33× 超重猛禽阵列',
    en: '33× SUPER HEAVY CLUSTER',
    section: 'booster',
    xPct: 50,
    yPct: 86,
    specs: [
      { label: '阵列排布', value: '外 20 + 中 10 + 心 3' },
      { label: '总起飞推力', value: '8,400–9,200 tf' },
      { label: '推进剂装填', value: '3,650 吨 LOX/CH4' },
    ],
    note: '外 20 固定 + 内 13 矢量，8,400+ 吨推力。',
  },
];

export interface BlockSpec {
  id: 'block1' | 'block2' | 'block3';
  code: string;
  name: string;
  en: string;
  tag: string;
  era: string;
  totalHeight: string;
  boosterHeight: string;
  shipHeight: string;
  propellant: string;
  liftoffThrust: string;
  payloadReusable: string;
  engineGen: string;
  gridFins: string;
  milestone: string;
}

export const BLOCK_GENERATIONS: BlockSpec[] = [
  {
    id: 'block1',
    code: 'BLK 01',
    name: 'Block 1 · 验证代',
    en: 'INITIAL FLIGHT TEST',
    tag: 'IFT-01 — IFT-06',
    era: '2023 – 2024',
    totalHeight: '121.3 m',
    boosterHeight: '71.0 m',
    shipHeight: '50.3 m',
    propellant: '4,600 t',
    liftoffThrust: '7,400 tf',
    payloadReusable: '40–50 t',
    engineGen: 'Raptor 2 (230 tf)',
    gridFins: '4× 钢制栅格翼',
    milestone: '首通热分离，IFT-05 达成首次筷子捕获。',
  },
  {
    id: 'block2',
    code: 'BLK 02',
    name: 'Block 2 · 强化代',
    en: 'ENHANCED REENTRY',
    tag: 'IFT-07 — IFT-13',
    era: '2025 – 2026',
    totalHeight: '123.1 m',
    boosterHeight: '71.0 m',
    shipHeight: '52.1 m',
    propellant: '4,900 t',
    liftoffThrust: '7,600 tf',
    payloadReusable: '100 t',
    engineGen: 'Raptor 2.5 / R3 试飞',
    gridFins: '4× 强化翼 + 后移前襟翼',
    milestone: '前襟翼后移降烧蚀，验证助推器整箭复飞。',
  },
  {
    id: 'block3',
    code: 'BLK 03',
    name: 'Block 3 (V3) · 现役旗舰',
    en: 'ORBITAL DUAL-CATCH',
    tag: 'IFT-14 — IFT-16+ ACTIVE',
    era: '2026+',
    totalHeight: '124.4 m',
    boosterHeight: '72.3 m',
    shipHeight: '52.1 m',
    propellant: '5,250 t',
    liftoffThrust: '8,400+ tf',
    payloadReusable: '100–150+ t',
    engineGen: '全箭 Raptor 3 (280–330 tf)',
    gridFins: '3× V3 巨型翼 + 一体热分离',
    milestone: '全箭猛禽 3 代，IFT-16 达成完整双回收。',
  },
];

export interface CatchPhase {
  id: number;
  code: string;
  title: string;
  en: string;
  time: string;
  altitudeKm: number;
  speedKmh: number;
  activeEngines: number;
  photoKey: MediaPhotoKey;
  callout: string;
}

export const CATCH_PHASES: CatchPhase[] = [
  {
    id: 0,
    code: 'PHASE 01',
    title: '返场倒推点火',
    en: 'BOOSTBACK BURN',
    time: 'T+02:55',
    altitudeKm: 72,
    speedKmh: 5400,
    activeEngines: 13,
    photoKey: 'hotStage',
    callout: '热分离后内 13 机重启，70 km 高空返场。',
  },
  {
    id: 1,
    code: 'PHASE 02',
    title: '超音速气动滑翔',
    en: 'SUPERSONIC GLIDE',
    time: 'T+05:30',
    altitudeKm: 18,
    speedKmh: 3100,
    activeEngines: 0,
    photoKey: 'starbasePad',
    callout: '全机关机，3 片 V3 栅格翼滑翔对准塔架。',
  },
  {
    id: 2,
    code: 'PHASE 03',
    title: '13→3 终极减速悬停',
    en: 'LANDING BURN',
    time: 'T+06:16',
    altitudeKm: 1.1,
    speedKmh: 980,
    activeEngines: 13,
    photoKey: 'catchTower',
    callout: '13→3 节流破音障，中心 3 机切入塔臂。',
  },
  {
    id: 3,
    code: 'PHASE 04',
    title: '筷子机械臂锁死',
    en: 'CATCH CONFIRMED',
    time: 'T+06:30',
    altitudeKm: 0.07,
    speedKmh: 0,
    activeEngines: 0,
    photoKey: 'boosterCatch',
    callout: '液压滑轨锁死挂销，250 吨巨箭凌空落位。',
  },
];

export interface RaptorGen {
  id: 'r1' | 'r2' | 'r3';
  name: string;
  en: string;
  year: string;
  tag: string;
  thrustTf: number;
  pressureBar: number;
  ispSec: number;
  engineMassKg: number;
  totalWithHardwareKg: number;
  twr: string;
  twrValue: number;
  note: string;
}

export const RAPTOR_GENERATIONS: RaptorGen[] = [
  {
    id: 'r1',
    name: 'Raptor 1',
    en: 'SN PROTOTYPE ERA',
    year: '2019 – 2021',
    tag: 'GEN 1 · 验证代',
    thrustTf: 185,
    pressureBar: 250,
    ispSec: 330,
    engineMassKg: 2080,
    totalWithHardwareKg: 3630,
    twr: '89 : 1',
    twrValue: 89,
    note: '首飞全流量分级燃烧，外露管路需防热裙。',
  },
  {
    id: 'r2',
    name: 'Raptor 2',
    en: 'MASS PRODUCTION',
    year: '2022 – 2025',
    tag: 'GEN 2 · 量产代',
    thrustTf: 230,
    pressureBar: 300,
    ispSec: 347,
    engineMassKg: 1630,
    totalWithHardwareKg: 2875,
    twr: '141 : 1',
    twrValue: 141,
    note: '焊接精简 40% 管路，300 bar 实现量产。',
  },
  {
    id: 'r3',
    name: 'Raptor 3',
    en: 'ZERO-SHIELD ARCHITECTURE',
    year: '2026+',
    tag: 'GEN 3 · 现役旗舰',
    thrustTf: 280,
    pressureBar: 350,
    ispSec: 350,
    engineMassKg: 1525,
    totalWithHardwareKg: 1525,
    twr: '184 : 1',
    twrValue: 184,
    note: '流路 3D 打印内嵌，主动液冷实现零防热罩。',
  },
];

export interface FfscNode {
  id: string;
  step: string;
  title: string;
  en: string;
  accent: 'cyan' | 'violet' | 'white';
  temp: string;
  pressure: string;
  note: string;
}

export const FFSC_NODES: FfscNode[] = [
  {
    id: 'lox-preburner',
    step: '01',
    title: '富氧预燃室',
    en: 'OXIDIZER-RICH PREBURNER',
    accent: 'cyan',
    temp: '~520°C',
    pressure: '> 600 bar',
    note: 'SX500 合金承压富氧燃气，驱动液氧涡轮。',
  },
  {
    id: 'ch4-preburner',
    step: '02',
    title: '富燃预燃室',
    en: 'FUEL-RICH PREBURNER',
    accent: 'violet',
    temp: '~600°C',
    pressure: '> 600 bar',
    note: '全流量甲烷驱动涡轮，零积碳适配高频复飞。',
  },
  {
    id: 'main-chamber',
    step: '03',
    title: '主燃烧室',
    en: 'MAIN COMBUSTION CHAMBER',
    accent: 'white',
    temp: '~3,500°C',
    pressure: '350 bar',
    note: '两路高压燃气气-气全量爆燃，逼近极限。',
  },
  {
    id: 'nozzle',
    step: '04',
    title: '再生冷却喷管',
    en: 'REGENERATIVE NOZZLE',
    accent: 'cyan',
    temp: '3,600+ m/s',
    pressure: '280–330 tf',
    note: '低温通道再生冷却，喷出蓝紫马赫激波环。',
  },
];

export interface EngineMode {
  id: string;
  label: string;
  en: string;
  boosterActive: 'all33' | 'inner13' | 'center3' | 'none';
  shipActive: 'all6' | 'rvac3' | 'center3' | 'none';
  activeCountLabel: string;
  thrustPct: string;
  note: string;
}

export const ENGINE_FIRE_MODES: EngineMode[] = [
  {
    id: 'liftoff',
    label: '全推力升空',
    en: '33 BOOSTER IGNITION',
    boosterActive: 'all33',
    shipActive: 'none',
    activeCountLabel: '33B + 0S',
    thrustPct: '100% · 8,400+ tf',
    note: '外 20 + 中 10 + 心 3 齐燃，82+ MN 推力。',
  },
  {
    id: 'hotstage',
    label: '高空热分离',
    en: '3B + 6S HOT-STAGE',
    boosterActive: 'center3',
    shipActive: 'all6',
    activeCountLabel: '3B + 6S',
    thrustPct: '9 机接力 · +10% 运力',
    note: '助推留心 3 机，飞船 6 机穿镂空环脱离。',
  },
  {
    id: 'boostback',
    label: '返场与入轨',
    en: '13B RTLS · 3S RVAC',
    boosterActive: 'inner13',
    shipActive: 'rvac3',
    activeCountLabel: '13B + 3S',
    thrustPct: '13 矢量 + 3 真空',
    note: '内 13 机矢量返场，飞船 3 真空机入轨。',
  },
  {
    id: 'catch',
    label: '塔架悬停捕获',
    en: '3 CENTER GIMBAL',
    boosterActive: 'center3',
    shipActive: 'center3',
    activeCountLabel: '3B / 3S',
    thrustPct: '毫米级终端控姿',
    note: '中心 3 机大摆角悬停微调，精准入筷锁死。',
  },
];

export interface StarlinkGen {
  id: 'v1' | 'v15' | 'v2mini' | 'v3';
  name: string;
  badge: string;
  year: string;
  vehicle: string;
  massKg: string;
  wingspan: string;
  capacityGbps: number;
  capacityDisplay: string;
  perLaunch: string;
  addedPerLaunchTbps: number;
  laserLinks: string;
  directToCell: string;
  headline: string;
}

export const STARLINK_GENERATIONS: StarlinkGen[] = [
  {
    id: 'v1',
    name: 'Starlink v1.0',
    badge: 'GEN 1',
    year: '2019 – 2021',
    vehicle: 'Falcon 9',
    massKg: '260 kg',
    wingspan: '8 m',
    capacityGbps: 20,
    capacityDisplay: '20 Gbps',
    perLaunch: '60 颗 / 发',
    addedPerLaunchTbps: 1.2,
    laserLinks: '无星间激光',
    directToCell: '不支持',
    headline: '扁平堆叠首创者，验证低轨宽带星座规模化部署。',
  },
  {
    id: 'v15',
    name: 'Starlink v1.5',
    badge: 'LASER MESH',
    year: '2021 – 2023',
    vehicle: 'Falcon 9',
    massKg: '307 kg',
    wingspan: '8.5 m',
    capacityGbps: 20,
    capacityDisplay: '20 Gbps',
    perLaunch: '52–54 颗 / 发',
    addedPerLaunchTbps: 1.1,
    laserLinks: '初代光学激光网',
    directToCell: '不支持',
    headline: '标配星间激光链路，实现远洋与极地无基站覆盖。',
  },
  {
    id: 'v2mini',
    name: 'Starlink v2 Mini',
    badge: 'DIRECT-TO-CELL',
    year: '2023 – 2026',
    vehicle: 'Falcon 9',
    massKg: '800 kg',
    wingspan: '13 m',
    capacityGbps: 96,
    capacityDisplay: '96 Gbps',
    perLaunch: '21–24 颗 / 发',
    addedPerLaunchTbps: 2.2,
    laserLinks: '100+ Gbps 激光',
    directToCell: '支持 (DTC)',
    headline: '氩气霍尔推进配合手机直连天线，承接百兆宽带扩张。',
  },
  {
    id: 'v3',
    name: 'Starlink V3',
    badge: 'STARSHIP EXCLUSIVE',
    year: '2026+ ACTIVE',
    vehicle: 'Starship Pez 专属',
    massKg: '~2,000 kg',
    wingspan: '35 m+',
    capacityGbps: 1000,
    capacityDisplay: '1 Tbps+',
    perLaunch: '24–60 颗 / 发',
    addedPerLaunchTbps: 60,
    laserLinks: '400+ Gbps 骨干',
    directToCell: '原生千兆 + DTC',
    headline: '单发新增 60 Tbps，等同 20 发猎鹰 9 号。',
  },
];

export interface FlightRecord {
  id: number;
  code: string;
  date: string;
  block: 'Block 1' | 'Block 2' | 'Block 3';
  vehicle: string;
  headline: string;
  boosterResult: 'splash' | 'catch' | 'lost';
  shipResult: 'splash' | 'catch' | 'lost';
  boosterLabel: string;
  shipLabel: string;
  milestone?: string;
}

export const FLIGHT_CHRONICLE: FlightRecord[] = [
  {
    id: 1,
    code: 'IFT-01',
    date: '2023-04-20',
    block: 'Block 1',
    vehicle: 'B7 + S24',
    headline: '首次全箭离台起飞，验证超重升空载荷',
    boosterResult: 'lost',
    shipResult: 'lost',
    boosterLabel: 'T+04:00 终止',
    shipLabel: '未分离',
  },
  {
    id: 2,
    code: 'IFT-02',
    date: '2023-11-18',
    block: 'Block 1',
    vehicle: 'B9 + S25',
    headline: '33 机全亮与首次热分离，飞船抵达太空',
    boosterResult: 'lost',
    shipResult: 'lost',
    boosterLabel: '返场段损毁',
    shipLabel: '149 km 太空',
  },
  {
    id: 3,
    code: 'IFT-03',
    date: '2024-03-14',
    block: 'Block 1',
    vehicle: 'B10 + S28',
    headline: '首次轨道滑行、在轨燃料转移与再入直播',
    boosterResult: 'lost',
    shipResult: 'lost',
    boosterLabel: '软溅落失败',
    shipLabel: '再入段失联',
  },
  {
    id: 4,
    code: 'IFT-04',
    date: '2024-06-06',
    block: 'Block 1',
    vehicle: 'B11 + S29',
    headline: '两级双双完成精准可控海面软溅落',
    boosterResult: 'splash',
    shipResult: 'splash',
    boosterLabel: '墨西哥湾软溅落',
    shipLabel: '印度洋翻转溅落',
  },
  {
    id: 5,
    code: 'IFT-05',
    date: '2024-10-13',
    block: 'Block 1',
    vehicle: 'B12 + S30',
    headline: '人类首次发射塔筷子凌空捕获助推器',
    boosterResult: 'catch',
    shipResult: 'splash',
    boosterLabel: 'OLP-1 筷子捕获',
    shipLabel: '印度洋精准溅落',
    milestone: '首次塔架捕获',
  },
  {
    id: 6,
    code: 'IFT-06',
    date: '2024-11-19',
    block: 'Block 1',
    vehicle: 'B13 + S31',
    headline: '首次太空在轨重启猛禽与白昼高清溅落',
    boosterResult: 'splash',
    shipResult: 'splash',
    boosterLabel: '安全转场溅落',
    shipLabel: '在轨重启 + 溅落',
  },
  {
    id: 7,
    code: 'IFT-07',
    date: '2025-01-16',
    block: 'Block 2',
    vehicle: 'B14 + S33',
    headline: 'Block 2 首秀，B14 二次筷子捕获',
    boosterResult: 'catch',
    shipResult: 'lost',
    boosterLabel: 'OLP-1 塔架捕获',
    shipLabel: '上升段失联',
  },
  {
    id: 8,
    code: 'IFT-08',
    date: '2025-03-06',
    block: 'Block 2',
    vehicle: 'B15 + S34',
    headline: 'OLP-1 连续三次稳健捕获超重助推器',
    boosterResult: 'catch',
    shipResult: 'lost',
    boosterLabel: 'OLP-1 三次捕获',
    shipLabel: '上升末段失联',
  },
  {
    id: 9,
    code: 'IFT-09',
    date: '2025-05-27',
    block: 'Block 2',
    vehicle: 'B14-2 + S35',
    headline: 'B14 携 29 台旧引擎达成首次整箭复飞',
    boosterResult: 'splash',
    shipResult: 'splash',
    boosterLabel: 'B14 整箭复飞',
    shipLabel: '亚轨道全程达标',
    milestone: '首次整箭复飞',
  },
  {
    id: 10,
    code: 'IFT-10',
    date: '2025-08-26',
    block: 'Block 2',
    vehicle: 'B16 + S37',
    headline: 'Pez 舱门首释 8 颗模拟星链并安全溅落',
    boosterResult: 'catch',
    shipResult: 'splash',
    boosterLabel: 'OLP-1 精准捕获',
    shipLabel: '模拟部署 + 溅落',
  },
  {
    id: 11,
    code: 'IFT-11',
    date: '2025-10-13',
    block: 'Block 2',
    vehicle: 'B17 + S38',
    headline: 'Block 2 成熟定型，末端悬停收敛至米级',
    boosterResult: 'catch',
    shipResult: 'splash',
    boosterLabel: 'OLP-1 塔架捕获',
    shipLabel: '米级制导溅落',
  },
  {
    id: 12,
    code: 'IFT-12',
    date: '2026-01-20',
    block: 'Block 2',
    vehicle: 'B18 + S39',
    headline: '卡扣陶瓷瓦配烧蚀底衬全程零脱落再入',
    boosterResult: 'catch',
    shipResult: 'splash',
    boosterLabel: '塔架捕获',
    shipLabel: '全瓦完好溅落',
  },
  {
    id: 13,
    code: 'IFT-13',
    date: '2026-04-08',
    block: 'Block 2',
    vehicle: 'B19 + S40',
    headline: 'OLP-2 新塔首捕获，Block 2 收官',
    boosterResult: 'catch',
    shipResult: 'splash',
    boosterLabel: 'OLP-2 首次捕获',
    shipLabel: '印度洋精准溅落',
  },
  {
    id: 14,
    code: 'IFT-14',
    date: '2026-07-15',
    block: 'Block 3',
    vehicle: 'B21 + S41',
    headline: 'Block 3 首飞即完成星舰首次完整入轨',
    boosterResult: 'catch',
    shipResult: 'splash',
    boosterLabel: 'OLP-2 稳健捕获',
    shipLabel: '完整入轨离轨溅落',
    milestone: '首次完整入轨',
  },
  {
    id: 15,
    code: 'IFT-15',
    date: '2026-10-02',
    block: 'Block 3',
    vehicle: 'B22 + S42',
    headline: 'S42 轨道再入归来，首次实现飞船捕获',
    boosterResult: 'splash',
    shipResult: 'catch',
    boosterLabel: '高能海面溅落',
    shipLabel: 'S42 首次塔架捕获',
    milestone: '首次飞船捕获',
  },
  {
    id: 16,
    code: 'IFT-16',
    date: '2026-12-21',
    block: 'Block 3',
    vehicle: 'B23 + S43',
    headline: '双回收完全体：14 圈 + 24 星链 V3',
    boosterResult: 'catch',
    shipResult: 'catch',
    boosterLabel: 'B23 T+06:30 捕获',
    shipLabel: 'S43 T+22:30 捕获',
    milestone: '首次完整双回收',
  },
];

export interface TelemetryFrame {
  id: number;
  label: string;
  shortLabel: string;
  tPlus: string;
  progressPct: number;
  phaseBadge: string;
  shipSpeedKmh: number;
  shipAltKm: number;
  boosterSpeedKmh: number;
  boosterAltKm: number;
  shipLoxPct: number;
  shipCh4Pct: number;
  boosterLoxPct: number;
  boosterCh4Pct: number;
  boosterEngines: number;
  shipEngines: number;
  flapAngleDeg: number;
  tpsTempC: number;
  callout: string;
  photoSlot: MediaPhotoKey;
}

export const FLIGHT16_TELEMETRY: TelemetryFrame[] = [
  {
    id: 0,
    label: '升空 · LIFTOFF',
    shortLabel: 'LIFTOFF',
    tPlus: 'T+00:00:05',
    progressPct: 0,
    phaseBadge: '33 RAPTOR 3 IGNITION',
    shipSpeedKmh: 180,
    shipAltKm: 0.3,
    boosterSpeedKmh: 180,
    boosterAltKm: 0.3,
    shipLoxPct: 100,
    shipCh4Pct: 100,
    boosterLoxPct: 97,
    boosterCh4Pct: 97,
    boosterEngines: 33,
    shipEngines: 0,
    flapAngleDeg: 0,
    tpsTempC: 28,
    callout: 'OLP-2 33 机满推力起飞，离台 5,250 t。',
    photoSlot: 'starshipLaunch',
  },
  {
    id: 1,
    label: '最大动压 · MAX-Q',
    shortLabel: 'MAX-Q',
    tPlus: 'T+00:01:08',
    progressPct: 12,
    phaseBadge: 'PEAK AERODYNAMIC LOAD',
    shipSpeedKmh: 1460,
    shipAltKm: 13.8,
    boosterSpeedKmh: 1460,
    boosterAltKm: 13.8,
    shipLoxPct: 100,
    shipCh4Pct: 100,
    boosterLoxPct: 62,
    boosterCh4Pct: 63,
    boosterEngines: 33,
    shipEngines: 0,
    flapAngleDeg: 0,
    tpsTempC: 65,
    callout: '突破音速过最大动压，33 台猛禽平顺节流。',
    photoSlot: 'starbasePad',
  },
  {
    id: 2,
    label: '热分离 · HOT-STAGE',
    shortLabel: 'HOT-STAGE',
    tPlus: 'T+00:02:45',
    progressPct: 24,
    phaseBadge: 'STAGE SEPARATION',
    shipSpeedKmh: 5820,
    shipAltKm: 68.5,
    boosterSpeedKmh: 5640,
    boosterAltKm: 68.4,
    shipLoxPct: 98,
    shipCh4Pct: 98,
    boosterLoxPct: 18,
    boosterCh4Pct: 19,
    boosterEngines: 3,
    shipEngines: 6,
    flapAngleDeg: 0,
    tpsTempC: 120,
    callout: 'B23 留心 3 机，S43 全 6 机穿环脱离。',
    photoSlot: 'hotStage',
  },
  {
    id: 3,
    label: 'B23 返场 · BOOSTBACK',
    shortLabel: 'BOOSTBACK',
    tPlus: 'T+00:03:18',
    progressPct: 35,
    phaseBadge: 'B23 RTLS BURN',
    shipSpeedKmh: 9420,
    shipAltKm: 104.0,
    boosterSpeedKmh: 3820,
    boosterAltKm: 82.0,
    shipLoxPct: 76,
    shipCh4Pct: 77,
    boosterLoxPct: 9,
    boosterCh4Pct: 10,
    boosterEngines: 13,
    shipEngines: 6,
    flapAngleDeg: 0,
    tpsTempC: 95,
    callout: 'B23 13 机矢量返场，S43 冲破卡门线。',
    photoSlot: 'raptorFire',
  },
  {
    id: 4,
    label: 'B23 捕获 · BOOSTER CATCH',
    shortLabel: 'B23 CATCH',
    tPlus: 'T+00:06:30',
    progressPct: 48,
    phaseBadge: 'TOWER CATCH #1 CONFIRMED',
    shipSpeedKmh: 19650,
    shipAltKm: 176.0,
    boosterSpeedKmh: 0,
    boosterAltKm: 0.07,
    shipLoxPct: 32,
    shipCh4Pct: 34,
    boosterLoxPct: 2,
    boosterCh4Pct: 2,
    boosterEngines: 3,
    shipEngines: 6,
    flapAngleDeg: 0,
    tpsTempC: 45,
    callout: 'B23 13→3 悬停入臂，OLP-2 首捕获！',
    photoSlot: 'boosterCatch',
  },
  {
    id: 5,
    label: '入轨关机 · SECO',
    shortLabel: 'ORBIT SECO',
    tPlus: 'T+00:08:50',
    progressPct: 58,
    phaseBadge: '275 KM LEO INSERTION',
    shipSpeedKmh: 26850,
    shipAltKm: 226.0,
    boosterSpeedKmh: 0,
    boosterAltKm: 0,
    shipLoxPct: 9,
    shipCh4Pct: 10,
    boosterLoxPct: 0,
    boosterCh4Pct: 0,
    boosterEngines: 0,
    shipEngines: 0,
    flapAngleDeg: 0,
    tpsTempC: 18,
    callout: 'S43 6 机关机，切入 275 km 近地轨道。',
    photoSlot: 'orbitalArc',
  },
  {
    id: 6,
    label: '星链 V3 部署 · DEPLOY',
    shortLabel: 'STARLINK V3',
    tPlus: 'T+02:15:00',
    progressPct: 70,
    phaseBadge: '24 × V3 PEZ DEPLOYMENT',
    shipSpeedKmh: 27740,
    shipAltKm: 275.0,
    boosterSpeedKmh: 0,
    boosterAltKm: 0,
    shipLoxPct: 8,
    shipCh4Pct: 9,
    boosterLoxPct: 0,
    boosterCh4Pct: 0,
    boosterEngines: 0,
    shipEngines: 0,
    flapAngleDeg: 0,
    tpsTempC: -40,
    callout: 'Pez 侧舱门在轨开启，24 颗 V3 滑出。',
    photoSlot: 'starlinkV3',
  },
  {
    id: 7,
    label: '离轨点火 · DEORBIT',
    shortLabel: 'DEORBIT',
    tPlus: 'T+21:48:00',
    progressPct: 81,
    phaseBadge: 'ORBIT 14 RETRO BURN',
    shipSpeedKmh: 27100,
    shipAltKm: 262.0,
    boosterSpeedKmh: 0,
    boosterAltKm: 0,
    shipLoxPct: 5,
    shipCh4Pct: 6,
    boosterLoxPct: 0,
    boosterCh4Pct: 0,
    boosterEngines: 0,
    shipEngines: 3,
    flapAngleDeg: 18,
    tpsTempC: 35,
    callout: '绕地 14 圈对准星基地，S43 离轨点火。',
    photoSlot: 'starlinkOrbit',
  },
  {
    id: 8,
    label: '等离子再入 · ENTRY',
    shortLabel: 'PLASMA ENTRY',
    tPlus: 'T+22:14:00',
    progressPct: 90,
    phaseBadge: 'PEAK THERMAL 1,420°C',
    shipSpeedKmh: 21400,
    shipAltKm: 66.0,
    boosterSpeedKmh: 0,
    boosterAltKm: 0,
    shipLoxPct: 4,
    shipCh4Pct: 5,
    boosterLoxPct: 0,
    boosterCh4Pct: 0,
    boosterEngines: 0,
    shipEngines: 0,
    flapAngleDeg: 54,
    tpsTempC: 1420,
    callout: 'Mach 25 切入大气，1,420°C 等离子包覆。',
    photoSlot: 'reentryPlasma',
  },
  {
    id: 9,
    label: 'S43 捕获 · SHIP CATCH',
    shortLabel: 'S43 CATCH',
    tPlus: 'T+22:30:12',
    progressPct: 100,
    phaseBadge: 'FULL DOUBLE CATCH COMPLETE',
    shipSpeedKmh: 0,
    shipAltKm: 0.06,
    boosterSpeedKmh: 0,
    boosterAltKm: 0,
    shipLoxPct: 1,
    shipCh4Pct: 1,
    boosterLoxPct: 0,
    boosterCh4Pct: 0,
    boosterEngines: 0,
    shipEngines: 3,
    flapAngleDeg: 78,
    tpsTempC: 240,
    callout: 'S43 翻转中心 3 机锁臂，完整双回收达成！',
    photoSlot: 'catchTower',
  },
];

export interface NextLaunchInfo {
  missionCode: string;
  missionName: string;
  vehicle: string;
  pad: string;
  location: string;
  netIso: string;
  status: string;
  note: string;
  source: 'live-api' | 'cached-ll2';
}

export const DEFAULT_NEXT_LAUNCH: NextLaunchInfo = {
  missionCode: 'FLIGHT 17',
  missionName: 'Starship Flight 17 · Starlink V3',
  vehicle: 'Starship Block 3 (V3)',
  pad: 'LC-39A',
  location: 'Kennedy Space Center, FL',
  netIso: '2027-01-31T14:00:00Z',
  status: 'NET Q1 2027',
  note: 'LC-39A 首次执行星舰 V3 商业星链发射。',
  source: 'cached-ll2',
};

export type HistoryPhotoSlot =
  | 'starhopper'
  | 'sn8Flight'
  | 'sn15Landing'
  | 'ift1Liftoff'
  | 'boosterCatch'
  | 'starshipLaunch'
  | 'shipCatch'
  | 'orbitalArc'
  | 'starbasePad';

export interface HistoryEra {
  id: string;
  code: string;
  period: string;
  en: string;
  title: string;
  badge: string;
  caption: string;
  specs: { label: string; value: string }[];
  keyEvents: { date: string; label: string }[];
  photoSlot: HistoryPhotoSlot;
  secondaryPhotoSlot?: HistoryPhotoSlot;
  hasCatchVideo?: boolean;
  hasLaunchVideo?: boolean;
}

export const HISTORY_ERAS: HistoryEra[] = [
  {
    id: 'era-01',
    code: 'ERA 01',
    period: '2016 – 2018',
    en: 'ITS → BFR',
    title: '碳纤维推翻 · 转向 304L 不锈钢',
    badge: 'MATERIAL PIVOT',
    caption: '放弃高价碳纤维，以露天焊接 304L 不锈钢重塑星舰。',
    specs: [
      { label: '材料成本', value: '$135 → $3 / kg' },
      { label: '箭体直径', value: '12 m → 9 m' },
      { label: '决策路线', value: '露天焊制 304L 钢' },
    ],
    keyEvents: [
      { date: '2016-09', label: '瓜达拉哈拉发布 12 m ITS 架构' },
      { date: '2017-09', label: '收敛为 9 m BFR 商业兼星际方案' },
      { date: '2018-12', label: '推翻碳纤维，全面切换 304L 不锈钢' },
    ],
    photoSlot: 'starbasePad',
  },
  {
    id: 'era-02',
    code: 'ERA 02',
    period: '2019',
    en: 'STARHOPPER',
    title: '会飞的“水塔” · 150 米首跃',
    badge: 'FIRST HOP',
    caption: '单台猛禽 SN6 驱动 57 秒悬停横移，博卡奇卡起航。',
    specs: [
      { label: '动力配置', value: '1× Raptor SN6' },
      { label: '飞行时长', value: '57 s 自由悬停' },
      { label: '着陆跨度', value: '150 m 横移落坪' },
    ],
    keyEvents: [
      { date: '2019-07-25', label: '20 m 系留点火，猛禽首次离地' },
      { date: '2019-08-27', label: '150 m 跃升并横向精准着陆' },
    ],
    photoSlot: 'starhopper',
  },
  {
    id: 'era-03',
    code: 'ERA 03',
    period: '2020 – 2021',
    en: 'SN8 → SN15',
    title: '10 公里肚皮翻滚 · 首次软着陆',
    badge: 'BELLY FLOP',
    caption: '5 个月密集 5 飞迭代，SN15 着陆验证翻滚闭环。',
    specs: [
      { label: '高空首飞', value: 'SN8 · 12.5 km 滑翔' },
      { label: '迭代速度', value: '5 个月 · 5 次高飞' },
      { label: '完美着陆', value: '2021-05-05 · SN15' },
    ],
    keyEvents: [
      { date: '2020-12-09', label: 'SN8 首次 12.5 km 水平再入与翻转' },
      { date: '2021-03-03', label: 'SN10 首次直立触地回收验证' },
      { date: '2021-05-05', label: 'SN15 零损软着陆，打通翻滚闭环' },
    ],
    photoSlot: 'sn15Landing',
    secondaryPhotoSlot: 'sn8Flight',
  },
  {
    id: 'era-04',
    code: 'ERA 04',
    period: '2021 – 2023',
    en: 'STARBASE & IFT-01/02',
    title: '全箭合体 · 33 机齐燃与热分离',
    badge: 'FULL STACK',
    caption: '146 米发射塔拔地而起，33 机齐燃并首通热分离。',
    specs: [
      { label: '星基地基建', value: 'Mega Bay + 146 m 塔' },
      { label: '全箭首飞', value: '2023-04-20 · IFT-01' },
      { label: '分离突破', value: 'IFT-02 · 33/33 + 热分离' },
    ],
    keyEvents: [
      { date: '2022-02', label: '星基地首次完成 120 m 全箭堆叠' },
      { date: '2023-04-20', label: 'IFT-01 人类史上最强火箭首次离台' },
      { date: '2023-11-18', label: 'IFT-02 33 机全亮并一次跑通热分离' },
    ],
    photoSlot: 'ift1Liftoff',
  },
  {
    id: 'era-05',
    code: 'ERA 05',
    period: '2024 – 2025',
    en: 'THE CATCH & REFLIGHT',
    title: '筷子凌空捕获 · 整箭复飞验证',
    badge: 'TOWER CATCH',
    caption: '机械臂凌空夹箭成真，B14 复飞并验证 Pez 舱部署。',
    specs: [
      { label: '首次捕箭', value: '2024-10-13 · B12' },
      { label: '首次复飞', value: '2025-05-27 · B14-2' },
      { label: '载荷释放', value: 'IFT-10 · Pez 部署' },
    ],
    keyEvents: [
      { date: '2024-10-13', label: 'IFT-05 OLP-1 首次凌空捕获 B12' },
      { date: '2025-05-27', label: 'IFT-09 B14 携 29 台旧机整箭复飞' },
      { date: '2025-08-26', label: 'IFT-10 Pez 侧舱首释模拟星链' },
    ],
    photoSlot: 'boosterCatch',
    hasCatchVideo: true,
  },
  {
    id: 'era-06',
    code: 'ERA 06',
    period: '2026+',
    en: 'BLOCK 3 (V3) & MARS',
    title: '轨道双回收 · 星链 V3 与深空纪元',
    badge: 'DOUBLE CATCH',
    caption: 'IFT-16 达成双回收与 V3 首布，迈向深空。',
    specs: [
      { label: '轨道双回收', value: '2026-12-21 · B23+S43' },
      { label: '商业星链', value: '24 颗星链 V3 入轨' },
      { label: '新发射台', value: 'LC-39A · Flight 17' },
    ],
    keyEvents: [
      { date: '2026-07-15', label: 'IFT-14 Block 3 首飞即达成首次入轨' },
      { date: '2026-10-02', label: 'IFT-15 S42 实现人类首次飞船捕获' },
      { date: '2026-12-21', label: 'IFT-16 全箭双回收并部署 24 颗 V3' },
    ],
    photoSlot: 'shipCatch',
    hasLaunchVideo: true,
  },
];

export interface EvolutionScalePoint {
  id: string;
  year: string;
  vehicle: string;
  label: string;
  heightM: number;
  engines: number;
  thrustTf: number;
  maxAltKm: number;
  recovery: string;
}

export const EVOLUTION_MILESTONES_SCALE: EvolutionScalePoint[] = [
  {
    id: 'scale-2019',
    year: '2019',
    vehicle: 'Starhopper',
    label: '2019 Starhopper',
    heightM: 39,
    engines: 1,
    thrustTf: 185,
    maxAltKm: 0.15,
    recovery: '150m 单机着陆',
  },
  {
    id: 'scale-2021',
    year: '2021',
    vehicle: 'SN15',
    label: '2021 SN15',
    heightM: 50,
    engines: 3,
    thrustTf: 555,
    maxAltKm: 10,
    recovery: '10km 翻滚着陆',
  },
  {
    id: 'scale-2023',
    year: '2023',
    vehicle: 'Block 1',
    label: '2023 Block 1',
    heightM: 121.3,
    engines: 39,
    thrustTf: 7400,
    maxAltKm: 149,
    recovery: '海面溅落验证',
  },
  {
    id: 'scale-2025',
    year: '2025',
    vehicle: 'Block 2',
    label: '2025 Block 2',
    heightM: 123.1,
    engines: 39,
    thrustTf: 7600,
    maxAltKm: 212,
    recovery: '助推器捕获+复飞',
  },
  {
    id: 'scale-2026',
    year: '2026',
    vehicle: 'Block 3 V3',
    label: '2026 Block 3 V3',
    heightM: 124.4,
    engines: 39,
    thrustTf: 8400,
    maxAltKm: 275,
    recovery: '全箭轨道双捕获',
  },
];
