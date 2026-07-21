import type { LineageCatalog } from '../../../types'
import { car, era, named, ongoing, person, team, text } from '../helpers'

export const haasCatalog: LineageCatalog = {
  team: team('haas', named('Haas F1 Team', '哈斯车队'), '#c9c9c9', 2016, text('The newest American constructor before Cadillac, built around a pragmatic technical model.', '凯迪拉克加入前最新的美国制造商，以务实的技术合作模式立足围场。'), [era('haas', 'Haas F1 Team', '哈斯车队', 2016, null)], ['haas-vf-16', 'haas-vf-18', 'haas-vf-24', 'haas-vf-26']),
  cars: [
    car({ id: 'haas-vf-16', name: 'Haas VF-16', season: 2016, teamId: 'haas', eraId: 'haas', constructor: named('Haas', '哈斯'), engine: 'Ferrari 061 V6 turbo hybrid', drivers: [person('Romain Grosjean', '罗曼·格罗斯让'), person('Esteban Gutierrez', '埃斯特班·古铁雷斯')], summary: text('Haas scored points on debut, an unusually immediate result for a new Formula One constructor.', '哈斯在首秀即取得积分，这对新加入一级方程式的制造商而言极为罕见。'), stats: { races: 21 } }),
    car({ id: 'haas-vf-18', name: 'Haas VF-18', season: 2018, teamId: 'haas', eraId: 'haas', constructor: named('Haas', '哈斯'), engine: 'Ferrari 062 EVO V6 turbo hybrid', drivers: [person('Romain Grosjean', '罗曼·格罗斯让'), person('Kevin Magnussen', '凯文·马格努森')], summary: text('The VF-18 delivered Haas’ best constructors’ championship finish to date.', 'VF-18 帮助哈斯取得了迄今最佳的制造商积分榜名次。'), stats: { races: 21 } }),
    car({ id: 'haas-vf-24', name: 'Haas VF-24', season: 2024, teamId: 'haas', eraId: 'haas', constructor: named('Haas', '哈斯'), engine: 'Ferrari 066/12 V6 turbo hybrid', drivers: [person('Nico Hulkenberg', '尼科·霍肯伯格'), person('Kevin Magnussen', '凯文·马格努森'), person('Oliver Bearman', '奥利弗·贝尔曼')], summary: text('A stronger-than-expected car began the team’s recovery under Ayao Komatsu.', 'VF-24 的表现强于预期，开启了车队在小松礼雄带领下的复苏。'), stats: { races: 24 } }),
    ongoing({ id: 'haas-vf-26', name: 'Haas VF-26', teamId: 'haas', eraId: 'haas', constructor: named('Haas', '哈斯'), engine: 'Ferrari', drivers: [person('Esteban Ocon', '埃斯特班·奥康'), person('Oliver Bearman', '奥利弗·贝尔曼')], summary: text('Haas enters the 2026 formula with an established driver pairing and Ferrari power.', '哈斯以稳定的车手组合和法拉利动力进入 2026 技术规则周期。') }),
  ],
}
