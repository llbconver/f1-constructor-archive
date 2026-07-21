import type { LineageCatalog } from '../../../types'
import { car, era, named, ongoing, person, team, text } from '../helpers'

export const ferrariCatalog: LineageCatalog = {
  team: team(
    'ferrari', named('Ferrari', '法拉利'), '#e00018', 1950,
    text('The only constructor present in every World Championship season.', '唯一参加过每一届世界锦标赛赛季的制造商。'),
    [era('ferrari', 'Ferrari', '法拉利', 1950, null)],
    ['ferrari-125-f1', 'ferrari-312t', 'ferrari-f2004', 'ferrari-sf-26'],
  ),
  cars: [
    car({ id: 'ferrari-125-f1', name: 'Ferrari 125 F1', season: 1950, teamId: 'ferrari', eraId: 'ferrari', constructor: named('Ferrari', '法拉利'), engine: 'Ferrari 125 1.5 V12', drivers: [person('Alberto Ascari', '阿尔贝托·阿斯卡里'), person('Luigi Villoresi', '路易吉·维洛雷西')], summary: text('Ferrari’s first World Championship car established a direct line that still survives on the grid.', '法拉利首辆世界锦标赛赛车开启了一条延续至今、仍活跃在发车格上的传承。'), stats: { races: 6 } }),
    car({ id: 'ferrari-312t', name: 'Ferrari 312T', season: 1975, teamId: 'ferrari', eraId: 'ferrari', constructor: named('Ferrari', '法拉利'), engine: 'Ferrari 015 flat-12', drivers: [person('Niki Lauda', '尼基·劳达'), person('Clay Regazzoni', '克莱·雷加佐尼')], summary: text('The transverse-gearbox 312T opened one of Ferrari’s defining championship eras.', '采用横置变速箱的 312T 开启了法拉利最具代表性的冠军时代之一。'), stats: { races: 6, wins: 6, poles: 9, constructorsTitles: 1, driversTitles: 1 } }),
    car({ id: 'ferrari-f2004', name: 'Ferrari F2004', season: 2004, teamId: 'ferrari', eraId: 'ferrari', constructor: named('Ferrari', '法拉利'), engine: 'Ferrari 053 V10', drivers: [person('Michael Schumacher', '迈克尔·舒马赫'), person('Rubens Barrichello', '鲁本斯·巴里切罗')], summary: text('A relentless refinement of Ferrari’s early-2000s concept, remembered as one of the fastest cars of its generation.', 'F2004 将法拉利 21 世纪初的设计理念打磨到极致，被视为同代最快赛车之一。'), stats: { races: 18, wins: 15, poles: 12, constructorsTitles: 1, driversTitles: 1 } }),
    ongoing({ id: 'ferrari-sf-26', name: 'Ferrari SF-26', teamId: 'ferrari', eraId: 'ferrari', constructor: named('Ferrari', '法拉利'), engine: 'Ferrari', drivers: [person('Charles Leclerc', '夏尔·勒克莱尔'), person('Lewis Hamilton', '刘易斯·汉密尔顿')], summary: text('Ferrari’s first car for the 2026 rules cycle, continuing the championship’s longest unbroken constructor history.', '法拉利为 2026 技术规则打造的首款赛车，继续书写锦标赛中最长且从未中断的制造商历史。') }),
  ],
}
