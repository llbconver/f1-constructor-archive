import type { Locale } from '../types'

export interface Messages {
  skip: string; teams: string; methodology: string; primaryNav: string; homeLabel: string; footer: string; snapshot: string
  heroEyebrow: string; heroTitle: string; heroCopy: string; archiveSummary: string; cars: string; season: string; currentGrid: string; gridOrder: string; lineageDebut: string; featuredCars: string
  allTeams: string; entryLineage: string; present: string; lineage: string; lineageRule: string; selectedCars: string; milestones: (count: number) => string; openRecord: string
  seasonInProgress: string; image: string; visual: string; source: string; editorialRender: string; photo: string; officialMedia: string; rightsReserved: string; acquired: string; imageUnavailable: string
  constructor: string; powerUnit: string; drivers: string; lineageEra: string; status2026: string; seasonRecord: string; provisional: string; carStatistics: string
  races: string; wins: string; poles: string; constructorsTitles: string; driversTitles: string; asOf: string; sources: string; official: string; reference: string; imageKind: string; adjacentCars: string; previous: string; next: string
  notFoundEyebrow: string; notFoundTitle: string; returnTeams: string; now: string; language: string; languageAria: string
}

const en: Messages = {
  skip: 'Skip to content', teams: 'Teams', methodology: 'Methodology', primaryNav: 'Primary navigation', homeLabel: 'F1 Constructor Archive home',
  footer: 'Curated, independent and unofficial. Formula One names belong to their respective owners.', snapshot: 'Catalog snapshot · 21 July 2026',
  heroEyebrow: '1950—2026 · A curated constructor history', heroTitle: 'Eleven teams.\nDecades of reinvention.', heroCopy: 'Follow every current Formula One entry through the cars, names and organisations that shaped its place on the 2026 grid.',
  archiveSummary: 'Archive summary', cars: 'Cars', season: 'Season', currentGrid: 'Current grid', gridOrder: 'Ordered by the first season in each organisation’s lineage.', lineageDebut: 'Lineage debut', featuredCars: 'Featured cars',
  allTeams: 'All teams', entryLineage: 'Entry lineage', present: 'present', lineage: 'Lineage', lineageRule: 'Names follow sporting and operational continuity.', selectedCars: 'Selected cars', milestones: (count: number) => `${count} milestones, chosen to show the entry’s evolution.`, openRecord: 'Open record',
  seasonInProgress: 'Season in progress', image: 'Image', visual: 'Visual', source: 'source', editorialRender: 'Editorial render', photo: 'Open-license photo', officialMedia: 'Official media image', rightsReserved: 'Copyright remains with the original rights holder', acquired: 'Acquired', imageUnavailable: 'Image unavailable',
  constructor: 'Constructor', powerUnit: 'Power unit', drivers: 'Drivers', lineageEra: 'Lineage era', status2026: '2026 status', seasonRecord: 'Season record', provisional: 'Statistics remain provisional and are intentionally not presented as final totals.', carStatistics: 'Car statistics',
  races: 'Races', wins: 'Wins', poles: 'Poles', constructorsTitles: "Constructors' titles", driversTitles: "Drivers' titles", asOf: 'As of', sources: 'Sources', official: 'official', reference: 'reference', imageKind: 'image', adjacentCars: 'Adjacent cars', previous: 'Previous', next: 'Next',
  notFoundEyebrow: '404 / Archive gap', notFoundTitle: 'This record is not in the curated archive.', returnTeams: 'Return to all teams', now: 'now', language: '中文', languageAria: 'Switch to Chinese',
}

const zh: Messages = {
  skip: '跳到主要内容', teams: '车队', methodology: '方法论', primaryNav: '主导航', homeLabel: 'F1 制造商档案首页',
  footer: '本站为独立、非官方的精选档案。一级方程式及各车队名称归其权利人所有。', snapshot: '资料快照 · 2026年7月21日',
  heroEyebrow: '1950—2026 · 精选制造商历史', heroTitle: '十一支车队。\n数十年重塑。', heroCopy: '沿着赛车、名称与组织变迁，追溯 2026 发车格上每一支一级方程式车队的来路。',
  archiveSummary: '档案概览', cars: '赛车', season: '赛季', currentGrid: '当前阵容', gridOrder: '按每条组织谱系的首次参赛赛季排序。', lineageDebut: '谱系首赛季', featuredCars: '代表赛车',
  allTeams: '全部车队', entryLineage: '参赛谱系', present: '至今', lineage: '谱系', lineageRule: '名称依据竞技与运营连续性排列。', selectedCars: '代表赛车', milestones: (count: number) => `精选 ${count} 个节点，呈现这支车队的演变。`, openRecord: '查看档案',
  seasonInProgress: '赛季进行中', image: '图片', visual: '视觉素材', source: '来源', editorialRender: '编辑渲染', photo: '开放许可照片', officialMedia: '官方媒体图片', rightsReserved: '版权归原权利人所有', acquired: '获取日期', imageUnavailable: '图片暂不可用',
  constructor: '制造商', powerUnit: '动力单元', drivers: '车手', lineageEra: '所属时期', status2026: '2026 状态', seasonRecord: '赛季成绩', provisional: '统计仍会变化，因此本站不将其作为最终赛季总数展示。', carStatistics: '赛车统计',
  races: '参赛', wins: '胜场', poles: '杆位', constructorsTitles: '制造商冠军', driversTitles: '车手冠军', asOf: '截至', sources: '资料来源', official: '官方', reference: '参考', imageKind: '图片', adjacentCars: '相邻赛车', previous: '上一辆', next: '下一辆',
  notFoundEyebrow: '404 / 档案空缺', notFoundTitle: '这条记录尚未收入精选档案。', returnTeams: '返回全部车队', now: '至今', language: 'EN', languageAria: '切换到英文',
}

export const messages: Record<Locale, Messages> = { en, zh }
