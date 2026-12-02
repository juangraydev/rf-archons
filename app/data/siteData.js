import bellatoImage from '../../public/Images/bcc.webp';
import coraImage from '../../public/Images/ccc.webp';
import accretiaImage from '../../public/Images/acc.webp';
import { Shield, Users, Flame, Server, Sparkles, MessageSquare } from 'lucide-react';
import settings from './settings.json';
import server from './server.json';

export const SERVER_RATES = server.rates;
export const SERVER_CHECKLIST = server.checklist;
export const SERVER_CONTENT = server.content;

export const RACES_DATA = {
  bellato: {
    id: 'bellato',
    image: bellatoImage,
    tabLabel: 'BELLATO UNION',
    name: 'BELLATO UNION',
    tagline: 'MASTERS OF MECHANIZED WARFARE & ARCANE ENGINEERING',
    accent: '#fbbf24',
    badgeClass: 'text-amber-300 border-amber-400/35 bg-amber-500/10',
    signature: 'Goliath & Catapult MAUs • Holy Chandra Support',
    description:
      'A brilliant federation of engineers, merchants, and Force-sensitive pioneers. Bellato pilots command devastating Massive Armor Units (MAUs) while their Holy Chandras sustain entire legions across the volcanic trenches of Crag Mine.',
    perks: [
      'Exclusive Massive Armor Units (Catapult & Goliath MAUs)',
      'Unrivaled Healing & Buff Support via Holy Chandra',
      'Versatile Force Magic & Agile Berserker Fighters',
    ],
    stats: [
      { label: 'FIREPOWER', value: 85 },
      { label: 'DEFENSE', value: 84 },
      { label: 'MOBILITY', value: 88 },
      { label: 'UTILITY', value: 96 },
    ],
  },
  cora: {
    id: 'cora',
    image: coraImage,
    tabLabel: 'HOLY ALLIANCE CORA',
    name: 'HOLY ALLIANCE CORA',
    tagline: 'DEVOUT WIELDERS OF DARK FORCE & ANCIENT ANIMUS',
    accent: '#f97316',
    badgeClass: 'text-orange-300 border-orange-400/35 bg-orange-500/10',
    signature: 'Isis, Hecate, Paimon & Inanna Animus • Dark Force',
    description:
      'Bound by unwavering faith in Decem, the Holy Alliance Cora channels scorching Dark Force spells and summons colossal Animus guardians to overwhelm enemy lines with lethal burst damage and spiritual precision.',
    perks: [
      'Summonable Animus Guardians (Isis, Hecate, Paimon, Inanna)',
      'Highest Single-Target & AoE Force Burst Damage',
      'Lethal Evade Rangers & Assassin-Class Strikers',
    ],
    stats: [
      { label: 'FIREPOWER', value: 96 },
      { label: 'DEFENSE', value: 75 },
      { label: 'MOBILITY', value: 90 },
      { label: 'UTILITY', value: 86 },
    ],
  },
  accretia: {
    id: 'accretia',
    image: accretiaImage,
    tabLabel: 'ACCRETIA EMPIRE',
    name: 'ACCRETIA EMPIRE',
    tagline: 'RELENTLESS CYBERNETIC LEGIONS & HEAVY SIEGE ARTILLERY',
    accent: '#ef4444',
    badgeClass: 'text-red-300 border-red-400/35 bg-red-500/10',
    signature: 'Heavy Rocket Launchers • Siege Kits • Net Debuffs',
    description:
      'Having forged flesh into cold volcanic steel, the Accretia Empire marches as an unstoppable mechanized war machine. Equipped with Siege Kits and high-caliber Launchers, their concentrated fire reduces fortresses to ash.',
    perks: [
      'Exclusive Heavy Rocket Launchers & Siege Kits',
      'Highest Base HP & Physical Armor Durability',
      'Devastating Grenade Debuffs & Tactical Traps',
    ],
    stats: [
      { label: 'FIREPOWER', value: 95 },
      { label: 'DEFENSE', value: 94 },
      { label: 'MOBILITY', value: 74 },
      { label: 'UTILITY', value: 79 },
    ],
  },
};

export const WAR_FEATURES = [
  {
    icon: Shield,
    title: 'ANTI-CHEAT PROTECTION',
    description:
      'Kernel-level shield with real-time packet verification blocks speed hacks, fly hacks, and unauthorized macro automation.',
  },
  {
    icon: Sparkles,
    title: 'BALANCED ECONOMY',
    description:
      'Every end-game Relic, Leon, and +5/+6 upgrade is farmable through Pit Bosses, crafting, and player-driven trading.',
  },
  {
    icon: MessageSquare,
    title: '24/7 ACTIVE GM SUPPORT',
    description:
      'Dedicated Game Masters and rapid Discord ticket resolution keep daily events smooth and fair play strictly enforced.',
  },
  {
    icon: Flame,
    title: 'COMPETITIVE CHIP WARS',
    description:
      'Three daily Crag Mine wars with live Archon commands, Holystone Keeper battles, and lucrative Ore Mine control.',
  },
  {
    icon: Users,
    title: 'CUSTOM GUILD SYSTEMS',
    description:
      'Enhanced guild leaderboards, weekly 8v8 arena brackets, custom emblems, and shared Pit Boss raid bounties.',
  },
  {
    icon: Server,
    title: 'LOW-LATENCY ASIA / GLOBAL PROXY',
    description:
      'Enterprise DDoS-mitigated Singapore, PH, and Global routing delivers crisp sub-30ms response times in mass wars.',
  },
];

export const TOP_PLAYERS_DATA = [];

export const TOP_GUILDS_RANKING = [];

export const ARCHONS_COUNCIL_DATA = [];

export const DISCORD_URL = settings.links.discord ?? process.env.NEXT_PUBLIC_DISCORD_URL;

export const DOWNLOADS_ENABLED = settings.links.downloadsEnabled ?? (process.env.NEXT_PUBLIC_DOWNLOADS_ENABLED === 'true');

export const GAMECP_LOGIN_URL = settings.links.gamecpLogin ?? process.env.NEXT_PUBLIC_GAMECP_LOGIN_URL;
export const GAMECP_REGISTER_URL = settings.links.gamecpRegister ?? process.env.NEXT_PUBLIC_GAMECP_REGISTER_URL;
export const FACEBOOK_URL = settings.links.facebook;
export const WEBSITE_URL = settings.links.website;
export const SITE_NAME = settings.site.name.trim() || 'RF Ragnarok';
export const SITE_TAGLINE = settings.site.tagline;

export const DOWNLOAD_MIRRORS = [
  {
    id: 'gdrive',
    name: 'Google Drive',
    badge: 'RECOMMENDED',
    speed: 'High Speed • Global',
    size: '2.45 GB',
    version: 'v2.2.3.2 Full',
    file: 'RF_ArchonsOfNovus_v2.2.3.2.rar',
    sha256: '8f4a2e91c7d3...b904e1',
    accent: 'from-amber-500 via-orange-600 to-red-600',
    url: settings.links.googleDrive ?? process.env.NEXT_PUBLIC_DOWNLOAD_GOOGLE_DRIVE_URL,
  },
  {
    id: 'mega',
    name: 'MEGA.nz',
    badge: 'MIRROR 1',
    speed: 'Encrypted • Fast SEA',
    size: '2.45 GB',
    version: 'v2.2.3.2 Full',
    file: 'RF_ArchonsOfNovus_v2.2.3.2.rar',
    sha256: '8f4a2e91c7d3...b904e1',
    accent: 'from-red-600 to-orange-700',
    url: settings.links.mega ?? process.env.NEXT_PUBLIC_DOWNLOAD_MEGA_URL,
  },
  {
    id: 'mediafire',
    name: 'MediaFire',
    badge: 'MIRROR 2',
    speed: 'Resume Supported',
    size: '2.45 GB',
    version: 'v2.2.3.2 Full',
    file: 'RF_ArchonsOfNovus_v2.2.3.2.rar',
    sha256: '8f4a2e91c7d3...b904e1',
    accent: 'from-orange-500 to-amber-700',
    url: settings.links.mediafire ?? process.env.NEXT_PUBLIC_DOWNLOAD_MEDIAFIRE_URL,
  },
];

export const SYSTEM_REQUIREMENTS = [
  { spec: 'Operating System', min: 'Windows 7 / 8 / 10 (64-bit)', rec: 'Windows 10 / 11 (64-bit)' },
  { spec: 'Processor (CPU)', min: 'Intel Core i3-4130 / AMD FX-6300', rec: 'Intel Core i5-9400F / Ryzen 5 3600' },
  { spec: 'Memory (RAM)', min: '4 GB RAM', rec: '8 GB RAM or higher' },
  { spec: 'Graphics (GPU)', min: 'NVIDIA GT 730 / Intel UHD 620', rec: 'NVIDIA GTX 1050 Ti / RX 570' },
  { spec: 'DirectX', min: 'Version 9.0c', rec: 'Version 9.0c + DirectX Runtime' },
  { spec: 'Storage Space', min: '8 GB Available HDD', rec: '10 GB Available SSD' },
];

export const INSTALL_STEPS = [
  {
    step: '01',
    title: 'Download & Extract Full Client',
    desc: 'Download the full client archive from any mirror above and extract it to a clean folder (e.g., C:\\Games\\RF_ArchonsOfNovus) using WinRAR or 7-Zip.',
  },
  {
    step: '02',
    title: 'Add Defender Exclusion',
    desc: 'Open Windows Security → Virus & Threat Protection → Exclusions, and add the game folder so the anti-cheat shield is not quarantined.',
  },
  {
    step: '03',
    title: 'Run Launcher as Admin',
    desc: 'Right-click ArchonsLauncher.exe and select "Run as Administrator". Allow the auto-updater to verify and apply the latest patch files.',
  },
  {
    step: '04',
    title: 'Configure & Enter Novus',
    desc: 'Open Settings in the launcher to pick Windowed or Borderless Fullscreen mode, set your audio device, and click PLAY NOW!',
  },
];
