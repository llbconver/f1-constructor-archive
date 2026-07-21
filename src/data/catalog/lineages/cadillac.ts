import type { LineageCatalog } from '../../../types'
import { era, named, ongoing, person, team, text } from '../helpers'

export const cadillacCatalog: LineageCatalog = {
  team: team('cadillac', named('Cadillac', '凯迪拉克'), '#111111', 2026, text('A new General Motors-backed American entry joining the grid in 2026.', '由通用汽车支持、于 2026 年加入发车格的全新美国车队。'), [era('cadillac', 'Cadillac', '凯迪拉克', 2026, null)], ['cadillac-mac-26']),
  cars: [ongoing({ id: 'cadillac-mac-26', name: 'Cadillac MAC-26', teamId: 'cadillac', eraId: 'cadillac', constructor: named('Cadillac', '凯迪拉克'), engine: 'Ferrari', drivers: [person('Sergio Perez', '塞尔吉奥·佩雷兹'), person('Valtteri Bottas', '瓦尔特里·博塔斯')], summary: text('Cadillac’s inaugural chassis begins a new American works-backed chapter on the Formula One grid.', '凯迪拉克的首款底盘，为一级方程式发车格开启了由美国厂商支持的新篇章。') })],
}
