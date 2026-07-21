import { useLocale, usePageMeta } from '../i18n/locale'

const copy = {
  en: {
    eyebrow: 'About the archive', title: <>A selective map,<br />not a complete database.</>, lead: 'This project follows the eleven entries on the 2026 grid back through the organisations that preceded them.',
    sections: [
      ['01 · Lineage', 'Continuity is based on a combination of entry, factory, staff and operating organisation. A rename does not always mean a new team; a legal change does not always erase sporting continuity. Where that distinction matters—most notably Force India’s 2018 administration and asset sale—it is stated directly.'],
      ['02 · Selection', 'Cars were selected to show the debut of a lineage, major ownership or identity changes, championship landmarks and the current 2026 machine. The archive does not claim to contain every chassis or every specification used across a season.'],
      ['03 · Statistics', 'Historic totals describe the named car and its principal championship season. Shared chassis names, one-off substitutions and changing race-weekend formats make some totals source-dependent. The linked references are the final authority.'],
      ['04 · 2026 season', 'Current-season records are marked “Season in progress” and dated 21 July 2026. They list verified chassis, power-unit and driver information but deliberately avoid presenting mutable results as final.'],
      ['05 · Images and licensing', 'Historical photography is linked from Wikimedia Commons and credited under its open licence. The 2026 cars use locally stored images from Formula 1 or team media pages, labelled “Official media image”; these are not open-licensed and copyright remains with the original rights holder. Their editorial renders remain as technical fallbacks. No official logos are separately reproduced by the interface.'],
      ['06 · Status', 'F1 Constructor Archive is independent, unofficial and built for historical exploration. Team names, car names and championship marks remain the property of their respective owners.'],
    ],
  },
  zh: {
    eyebrow: '关于档案', title: <>一张精选地图，<br />而非完整数据库。</>, lead: '本项目从 2026 发车格上的十一支车队出发，追溯其前身组织与参赛谱系。',
    sections: [
      ['01 · 谱系', '连续性综合参赛实体、工厂、人员与运营组织判断。更名不一定意味着新车队，法律主体变化也不一定抹去竞技连续性。凡此区别影响理解之处——尤其是印度力量在 2018 年的托管、资产出售与新参赛实体——本站都会直接说明。'],
      ['02 · 选车', '入选赛车用于呈现谱系首秀、重要所有权或身份转变、冠军里程碑以及当前 2026 赛车。本站并不声称收录每一款底盘或一个赛季中使用过的每一种规格。'],
      ['03 · 统计', '历史总数对应所列赛车及其主要锦标赛赛季。共用底盘名称、临时替补和不断变化的比赛周末形式，会使部分数据依赖资料口径；页面所列来源具有最终参考意义。'],
      ['04 · 2026 赛季', '当季记录标记为“赛季进行中”，资料日期为 2026 年 7 月 21 日。本站列出已核验的底盘、动力单元和车手信息，但不会把仍会变化的成绩展示为最终赛季总数。'],
      ['05 · 图片与许可', '历史照片来自 Wikimedia Commons，并按开放许可标注作者。2026 赛车采用 Formula 1 或车队媒体页面的本地图片副本，明确标为“官方媒体图片”；这些素材并非开放许可，版权归原权利人所有，编辑渲染仅作为技术回退。网站界面不单独复制官方 Logo。'],
      ['06 · 定位', 'F1 制造商档案是一个独立、非官方的历史探索项目。车队名称、赛车名称与锦标赛标识归其各自权利人所有。'],
    ],
  },
}

export function MethodologyPage() {
  const { locale } = useLocale()
  const page = copy[locale]
  usePageMeta(locale === 'zh' ? '方法论 · F1 制造商档案' : 'Methodology · F1 Constructor Archive', page.lead, locale)
  return <article className="methodology page-width"><header><p className="eyebrow">{page.eyebrow}</p><h1>{page.title}</h1><p className="lead">{page.lead}</p></header>{page.sections.map(([title, body], index) => <section id={index === 4 ? 'images' : undefined} key={title}><h2>{title}</h2><p>{body}</p></section>)}</article>
}
