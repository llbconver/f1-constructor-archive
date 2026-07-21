import type { LineageCatalog } from '../../../types'
import { car, era, named, ongoing, person, team, text } from '../helpers'

export const mclarenCatalog: LineageCatalog = {
  team: team(
    'mclaren', named('McLaren', '迈凯伦'), '#ff8000', 1966,
    text('From Bruce McLaren’s first works car to a modern title-winning operation.', '从布鲁斯·迈凯伦的首辆厂队赛车，到现代冠军级车队。'),
    [era('mclaren', 'McLaren', '迈凯伦', 1966, null)],
    ['mclaren-m2b', 'mclaren-mp4-4', 'mclaren-mp4-23', 'mclaren-mcl38', 'mclaren-mcl40'],
  ),
  cars: [
    car({ id: 'mclaren-m2b', name: 'McLaren M2B', season: 1966, teamId: 'mclaren', eraId: 'mclaren', constructor: named('McLaren', '迈凯伦'), engine: 'Ford / Serenissima V8', drivers: [person('Bruce McLaren', '布鲁斯·迈凯伦')], summary: text('The first McLaren Formula One car was experimental, distinctive and the beginning of a permanent institution.', '迈凯伦的首辆一级方程式赛车大胆而独特，也成为这支传奇车队的起点。'), stats: { races: 6 } }),
    car({ id: 'mclaren-mp4-4', name: 'McLaren MP4/4', season: 1988, teamId: 'mclaren', eraId: 'mclaren', constructor: named('McLaren', '迈凯伦'), engine: 'Honda RA168E V6 turbo', drivers: [person('Ayrton Senna', '艾尔顿·塞纳'), person('Alain Prost', '阿兰·普罗斯特')], summary: text('Low, compact and devastatingly effective, the MP4/4 won fifteen of sixteen Grands Prix.', '低矮、紧凑且极具统治力，MP4/4 赢下了 16 场大奖赛中的 15 场。'), stats: { races: 16, wins: 15, poles: 15, constructorsTitles: 1, driversTitles: 1 } }),
    car({ id: 'mclaren-mp4-23', name: 'McLaren MP4-23', season: 2008, teamId: 'mclaren', eraId: 'mclaren', constructor: named('McLaren', '迈凯伦'), engine: 'Mercedes FO 108V V8', drivers: [person('Lewis Hamilton', '刘易斯·汉密尔顿'), person('Heikki Kovalainen', '海基·科瓦莱宁')], summary: text('The final McLaren to deliver a drivers’ title before the team’s long rebuilding cycle.', '在车队随后漫长的重建周期之前，MP4-23 为迈凯伦带来了最后一个车手冠军。'), stats: { races: 18, wins: 6, poles: 8, driversTitles: 1 } }),
    car({ id: 'mclaren-mcl38', name: 'McLaren MCL38', season: 2024, teamId: 'mclaren', eraId: 'mclaren', constructor: named('McLaren', '迈凯伦'), engine: 'Mercedes-AMG F1 M15 E Performance', drivers: [person('Lando Norris', '兰多·诺里斯'), person('Oscar Piastri', '奥斯卡·皮亚斯特里')], summary: text('A highly efficient ground-effect car that returned McLaren to the constructors’ championship summit.', '这辆高效的地面效应赛车将迈凯伦重新带回制造商冠军之巅。'), stats: { races: 24, wins: 6, poles: 8, constructorsTitles: 1 } }),
    ongoing({ id: 'mclaren-mcl40', name: 'McLaren MCL40', teamId: 'mclaren', eraId: 'mclaren', constructor: named('McLaren', '迈凯伦'), engine: 'Mercedes', drivers: [person('Lando Norris', '兰多·诺里斯'), person('Oscar Piastri', '奥斯卡·皮亚斯特里')], summary: text('McLaren’s 2026 challenger carries the revived title-winning organisation into a new technical era.', '迈凯伦的 2026 赛车带着重返冠军行列的车队进入全新的技术时代。') }),
  ],
}
