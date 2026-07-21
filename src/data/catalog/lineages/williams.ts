import type { LineageCatalog } from '../../../types'
import { car, era, named, ongoing, person, team, text } from '../helpers'

export const williamsCatalog: LineageCatalog = {
  team: team('williams', named('Williams', '威廉姆斯'), '#005aff', 1978, text('An independent British constructor shaped by engineering ambition and nine team titles.', '一支以工程雄心塑造历史、赢得九次车队冠军的英国独立制造商。'), [era('williams', 'Williams', '威廉姆斯', 1978, null)], ['williams-fw06', 'williams-fw14b', 'williams-fw19', 'williams-fw48']),
  cars: [
    car({ id: 'williams-fw06', name: 'Williams FW06', season: 1978, teamId: 'williams', eraId: 'williams', constructor: named('Williams', '威廉姆斯'), engine: 'Ford-Cosworth DFV V8', drivers: [person('Alan Jones', '阿兰·琼斯')], summary: text('The first car entered by Williams Grand Prix Engineering gave the independent team its true starting point.', 'FW06 是 Williams Grand Prix Engineering 首次参赛的赛车，也是真正属于这支独立车队的起点。'), stats: { races: 16 } }),
    car({ id: 'williams-fw14b', name: 'Williams FW14B', season: 1992, teamId: 'williams', eraId: 'williams', constructor: named('Williams', '威廉姆斯'), engine: 'Renault RS3C V10', drivers: [person('Nigel Mansell', '奈杰尔·曼塞尔'), person('Riccardo Patrese', '里卡多·帕特雷塞')], summary: text('Active suspension and a superb aerodynamic platform made the FW14B a technical landmark.', '主动悬架与出色的空气动力平台，让 FW14B 成为一级方程式技术史上的里程碑。'), stats: { races: 16, wins: 10, poles: 15, constructorsTitles: 1, driversTitles: 1 } }),
    car({ id: 'williams-fw19', name: 'Williams FW19', season: 1997, teamId: 'williams', eraId: 'williams', constructor: named('Williams', '威廉姆斯'), engine: 'Renault RS9 V10', drivers: [person('Jacques Villeneuve', '雅克·维伦纽夫'), person('Heinz-Harald Frentzen', '海因茨-哈拉尔德·弗伦岑')], summary: text('Williams’ last championship car sealed both titles after a season-long fight with Ferrari.', 'FW19 在与法拉利持续整个赛季的较量后包揽双冠，也是威廉姆斯迄今最后一辆冠军赛车。'), stats: { races: 17, wins: 8, poles: 11, constructorsTitles: 1, driversTitles: 1 } }),
    ongoing({ id: 'williams-fw48', name: 'Williams FW48', teamId: 'williams', eraId: 'williams', constructor: named('Williams', '威廉姆斯'), engine: 'Mercedes', drivers: [person('Carlos Sainz', '卡洛斯·塞恩斯'), person('Alexander Albon', '亚历山大·阿尔本')], summary: text('The FW48 represents Williams’ attempt to convert its recent rebuilding work into 2026 momentum.', 'FW48 承载着威廉姆斯把近年重建成果转化为 2026 赛季竞争力的希望。') }),
  ],
}
