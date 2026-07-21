import type { ImageAsset } from '../../types'
import { EDITORIAL_METHOD } from './constants'

const cc = (path: string) => `https://creativecommons.org/licenses/${path}/`

function editorialImage(id: string, name: string): ImageAsset {
  return {
    kind: 'editorial-render',
    context: 'generated',
    src: `/images/editorial/${id}.webp`,
    sourcePage: EDITORIAL_METHOD,
    author: 'F1 Constructor Archive / APINebula Image2',
    license: 'Original editorial render',
    licenseUrl: EDITORIAL_METHOD,
    rightsStatus: 'archive-editorial',
    copyrightHolder: 'F1 Constructor Archive',
    alt: {
      en: `Editorial track render representing the ${name}; not a historical photograph or exact engineering reconstruction`,
      zh: `${name} 的赛道编辑渲染；非历史照片，也不代表精确工程复原`,
    },
  }
}

function commonsImage(
  src: string,
  sourcePage: string,
  author: string,
  license: string,
  licenseUrl: string,
  name: string,
  context: ImageAsset['context'] = 'static',
  objectPosition?: string,
): ImageAsset {
  return {
    kind: 'commons-photo',
    context,
    src,
    sourcePage,
    author,
    license,
    licenseUrl,
    rightsStatus: 'open-license',
    copyrightHolder: author,
    alt: { en: `${name}, photographed as a complete Formula One car`, zh: `${name} 一级方程式赛车整车照片` },
    objectPosition,
  }
}

function officialImage(
  id: string,
  name: string,
  sourcePage: string,
  copyrightHolder: string,
  context: ImageAsset['context'],
): ImageAsset {
  return {
    kind: 'official-media',
    context,
    src: `/images/2026/${id}.webp`,
    sourcePage,
    author: `${copyrightHolder} media`,
    license: 'Official media image — all rights reserved',
    licenseUrl: sourcePage,
    rightsStatus: 'all-rights-reserved',
    copyrightHolder,
    acquiredAt: '2026-07-21',
    alt: {
      en: `Official 2026 media photograph of the ${name}, shown as a complete Formula One car`,
      zh: `${name} 的 2026 官方媒体整车照片`,
    },
    fallback: editorialImage(id, name),
  }
}

export const imageAssets: Record<string, ImageAsset> = {
  'ferrari-125-f1': editorialImage('ferrari-125-f1', 'Ferrari 125 F1'),
  'ferrari-312t': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/7/7c/Niki_Lauda_Ferrari_312T_JPGP_S_75_2.jpg',
    'https://commons.wikimedia.org/wiki/File:Niki_Lauda_Ferrari_312T_JPGP_S_75_2.jpg', 'Gillfoto', 'CC BY-SA 3.0', cc('by-sa/3.0'), 'Ferrari 312T', 'race',
  ),
  'ferrari-f2004': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Michael_Schumacher_Ferrari_2004.jpg/960px-Michael_Schumacher_Ferrari_2004.jpg',
    'https://commons.wikimedia.org/wiki/File:Michael_Schumacher_Ferrari_2004.jpg', 'Rick Dikeman', 'CC BY-SA 3.0', cc('by-sa/3.0'), 'Ferrari F2004', 'race',
  ),
  'ferrari-sf-26': officialImage('ferrari-sf-26', 'Ferrari SF-26', 'https://www.formula1.com/en/latest/article/gallery-ferraris-new-sf-26-hits-the-track-at-fiorano.awFkAgCZZBRfUNryIznuz', 'Formula 1 / Ferrari', 'test'),

  'mclaren-m2b': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/F1_maclaren_m2b_1966_maclaren.jpg/960px-F1_maclaren_m2b_1966_maclaren.jpg',
    'https://commons.wikimedia.org/wiki/File:F1_maclaren_m2b_1966_maclaren.jpg', 'Eric Manesse', 'CC BY-SA 4.0', cc('by-sa/4.0'), 'McLaren M2B', 'static',
  ),
  'mclaren-mp4-4': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/1988_McLaren-Honda_MP4_4_Goodwood%2C_2009_%2801%29.jpg/1920px-1988_McLaren-Honda_MP4_4_Goodwood%2C_2009_%2801%29.jpg',
    'https://commons.wikimedia.org/wiki/File:1988_McLaren-Honda_MP4_4_Goodwood,_2009_(01).jpg', 'Bahnfrend', 'CC BY-SA 4.0', cc('by-sa/4.0'), 'McLaren MP4/4', 'static',
  ),
  'mclaren-mp4-23': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Pedro_de_la_Rosa_2008_test.jpg/1920px-Pedro_de_la_Rosa_2008_test.jpg',
    'https://commons.wikimedia.org/wiki/File:Pedro_de_la_Rosa_2008_test.jpg', 'Mypoorbrain', 'CC BY 2.0', cc('by/2.0'), 'McLaren MP4-23', 'test',
  ),
  'mclaren-mcl38': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/2024_McLaren_MCL38.jpg/960px-2024_McLaren_MCL38.jpg',
    'https://commons.wikimedia.org/wiki/File:2024_McLaren_MCL38.jpg', 'Calreyn88', 'CC BY-SA 4.0', cc('by-sa/4.0'), 'McLaren MCL38', 'static',
  ),
  'mclaren-mcl40': officialImage('mclaren-mcl40', 'McLaren MCL40', 'https://www.formula1.com/en/latest/article/first-look-mclaren-unveil-new-livery-for-2026-season.2kEsCDmaFP6o3GJlAe7jBZ', 'Formula 1 / McLaren', 'static'),

  'williams-fw06': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Williams_FW06.jpg/960px-Williams_FW06.jpg',
    'https://commons.wikimedia.org/wiki/File:Williams_FW06.jpg', 'Darren', 'CC BY 2.0', cc('by/2.0'), 'Williams FW06', 'static',
  ),
  'williams-fw14b': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Williams_FW14B.jpg/1920px-Williams_FW14B.jpg',
    'https://commons.wikimedia.org/wiki/File:Williams_FW14B.jpg', 'Mikelo', 'CC BY-SA 2.0', cc('by-sa/2.0'), 'Williams FW14B', 'static',
  ),
  'williams-fw19': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Williams_FW19_Autosport.jpg/960px-Williams_FW19_Autosport.jpg',
    'https://commons.wikimedia.org/wiki/File:Williams_FW19_Autosport.jpg', 'williamsdb', 'CC BY-SA 2.0', cc('by-sa/2.0'), 'Williams FW19', 'static',
  ),
  'williams-fw48': officialImage('williams-fw48', 'Williams FW48', 'https://www.formula1.com/en/latest/article/first-look-williams-show-off-their-new-livery-for-2026-f1-season.4tY1qBa2lWI35hqxV6AH1g', 'Formula 1 / Williams', 'static'),

  'haas-vf-16': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Santino_Ferrucci_-_Haas_%2832261240544%29.jpg/960px-Santino_Ferrucci_-_Haas_%2832261240544%29.jpg',
    'https://commons.wikimedia.org/wiki/File:Santino_Ferrucci_-_Haas_(32261240544).jpg', 'Jake Archibald', 'CC BY 2.0', cc('by/2.0'), 'Haas VF-16', 'test',
  ),
  'haas-vf-18': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Romain_Grosjean_Haas_VF-18_Barcelona_testing.jpg/960px-Romain_Grosjean_Haas_VF-18_Barcelona_testing.jpg',
    'https://commons.wikimedia.org/wiki/File:Romain_Grosjean_Haas_VF-18_Barcelona_testing.jpg', 'Artes Max', 'CC BY-SA 2.0', cc('by-sa/2.0'), 'Haas VF-18', 'test',
  ),
  'haas-vf-24': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3959_by_Stepro.jpg/960px-2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3959_by_Stepro.jpg',
    'https://commons.wikimedia.org/wiki/File:2024-08-25_Motorsport,_Formel_1,_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3959_by_Stepro.jpg', 'Steffen Prossdorf', 'CC BY-SA 4.0', cc('by-sa/4.0'), 'Haas VF-24', 'race',
  ),
  'haas-vf-26': officialImage('haas-vf-26', 'Haas VF-26', 'https://www.formula1.com/en/latest/article/first-look-haas-show-off-their-new-livery-for-2026-f1-season.5h7RFMnGXxpcmIVY3D56Xi', 'Formula 1 / Haas', 'static'),
  'cadillac-mac-26': officialImage('cadillac-mac-26', 'Cadillac MAC-26', 'https://www.formula1.com/en/latest/article/gallery-cadillac-reveal-special-livery-for-barcelona-shakedown-week.2Vwr3amcEHmeSMh9Hvjrj5', 'Formula 1 / Cadillac', 'static'),

  'tyrrell-001': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Tyrrell_001_Goodwood_2008.jpg/960px-Tyrrell_001_Goodwood_2008.jpg',
    'https://commons.wikimedia.org/wiki/File:Tyrrell_001_Goodwood_2008.jpg', 'Brian Snelson', 'CC BY 2.0', cc('by/2.0'), 'Tyrrell 001', 'static',
  ),
  'bar-01': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/4/41/Jacques_Villeneuve_1999_Canada.jpg',
    'https://commons.wikimedia.org/wiki/File:Jacques_Villeneuve_1999_Canada.jpg', 'Paul Lannuier', 'CC BY-SA 2.0', cc('by-sa/2.0'), 'BAR 01', 'race',
  ),
  'honda-ra106': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/0/07/Honda_2006_F1_RA106_Race_Car_At_Speed.jpg',
    'https://commons.wikimedia.org/wiki/File:Honda_2006_F1_RA106_Race_Car_At_Speed.jpg', 'edvvc', 'CC BY 2.0', cc('by/2.0'), 'Honda RA106', 'race',
  ),
  'brawn-bgp-001': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Jenson_Button_2009_Germany.jpg/1280px-Jenson_Button_2009_Germany.jpg',
    'https://commons.wikimedia.org/wiki/File:Jenson_Button_2009_Germany.jpg', 'Cord Rodefeld', 'CC BY-SA 2.0', cc('by-sa/2.0'), 'Brawn BGP 001', 'race',
  ),
  'mercedes-w05': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/3/3c/Lewis_Hamilton_2014_Singapore_Race%28L02%29.jpg',
    'https://commons.wikimedia.org/wiki/File:Lewis_Hamilton_2014_Singapore_Race(L02).jpg', 'Morio', 'CC BY-SA 4.0', cc('by-sa/4.0'), 'Mercedes F1 W05 Hybrid', 'race',
  ),
  'mercedes-w17': officialImage('mercedes-w17', 'Mercedes W17', 'https://www.formula1.com/en/latest/article/gallery-check-out-the-first-on-track-appearance-of-mercedes-2026-challenger.EK0RXdstIImc2qdsFsX9e', 'Formula 1 / Mercedes', 'test'),

  'stewart-sf1': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Stewart_SF_1_01.jpg/960px-Stewart_SF_1_01.jpg',
    'https://commons.wikimedia.org/wiki/File:Stewart_SF_1_01.jpg', 'Milner46', 'CC BY-SA 3.0', cc('by-sa/3.0'), 'Stewart SF1', 'static',
  ),
  'jaguar-r5': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/e/ea/Jaguar_R5.jpg',
    'https://commons.wikimedia.org/wiki/File:Jaguar_R5.jpg', 'jtstewart', 'CC BY-SA 2.0', cc('by-sa/2.0'), 'Jaguar R5', 'static',
  ),
  'red-bull-rb9': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/2013_Red_Bull_RB9.jpg/960px-2013_Red_Bull_RB9.jpg',
    'https://commons.wikimedia.org/wiki/File:2013_Red_Bull_RB9.jpg', 'Calreyn88', 'CC BY-SA 4.0', cc('by-sa/4.0'), 'Red Bull RB9', 'static',
  ),
  'red-bull-rb19': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/FIA_F1_Austria_2023_Race_%282%29.jpg/1920px-FIA_F1_Austria_2023_Race_%282%29.jpg',
    'https://commons.wikimedia.org/wiki/File:FIA_F1_Austria_2023_Race_(2).jpg', 'Lukas Raich', 'CC BY-SA 4.0', cc('by-sa/4.0'), 'Red Bull RB19', 'race',
  ),
  'red-bull-rb22': officialImage('red-bull-rb22', 'Red Bull RB22', 'https://www.formula1.com/en/latest/article/gallery-red-bull-release-rb22-images-ahead-of-barcelona-shakedown-week.71dMxUc0hX6LVsz3G56sV7', 'Formula 1 / Red Bull Racing', 'static'),

  'minardi-m185': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/5/5d/2005_Brands_Hatch_A1GP_25_Sept_Rodrigo_Gallego_Minardi_F1_185.jpg',
    'https://commons.wikimedia.org/wiki/File:2005_Brands_Hatch_A1GP_25_Sept_Rodrigo_Gallego_Minardi_F1_185.jpg', 'edvvc', 'CC BY 2.0', cc('by/2.0'), 'Minardi M185', 'static',
  ),
  'toro-rosso-str3': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/c/c7/Sebastian_Vettel_2008_Canada.jpg',
    'https://commons.wikimedia.org/wiki/File:Sebastian_Vettel_2008_Canada.jpg', 'Mark McArdle', 'CC BY-SA 2.0', cc('by-sa/2.0'), 'Toro Rosso STR3', 'race',
  ),
  'alphatauri-at01': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Daniil_Kvyat_2020_Tuscan_Grand_Prix_-_race_day.jpg/1920px-Daniil_Kvyat_2020_Tuscan_Grand_Prix_-_race_day.jpg',
    'https://commons.wikimedia.org/wiki/File:Daniil_Kvyat_2020_Tuscan_Grand_Prix_-_race_day.jpg', 'Eustace Bagge', 'CC BY-SA 4.0', cc('by-sa/4.0'), 'AlphaTauri AT01', 'race',
  ),
  'racing-bulls-vcarb-03': officialImage('racing-bulls-vcarb-03', 'Racing Bulls VCARB 03', 'https://www.formula1.com/en/latest/article/first-look-racing-bulls-showcase-2026-livery-at-launch-event-in-detroit.ObKtbPEmmdtrnfMHw34pd', 'Formula 1 / Racing Bulls', 'static'),

  'jordan-191': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Bertrand_Gachot_1991_USA.jpg/960px-Bertrand_Gachot_1991_USA.jpg',
    'https://commons.wikimedia.org/wiki/File:Bertrand_Gachot_1991_USA.jpg', 'Stuart Seeger', 'CC BY 2.0', cc('by/2.0'), 'Jordan 191', 'race',
  ),
  'force-india-vjm02': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/2009_Force_India_VJM02_-4R.jpg/960px-2009_Force_India_VJM02_-4R.jpg',
    'https://commons.wikimedia.org/wiki/File:2009_Force_India_VJM02_-4R.jpg', 'Calreyn88', 'CC BY-SA 4.0', cc('by-sa/4.0'), 'Force India VJM02', 'static',
  ),
  'force-india-vjm10': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Esteban_Ocon_2017_Malaysia_FP2_1.jpg/1920px-Esteban_Ocon_2017_Malaysia_FP2_1.jpg',
    'https://commons.wikimedia.org/wiki/File:Esteban_Ocon_2017_Malaysia_FP2_1.jpg', 'Morio', 'CC BY-SA 4.0', cc('by-sa/4.0'), 'Force India VJM10', 'test',
  ),
  'racing-point-rp20': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/2020_F1_Pre-Season_Testing_Catalonia_%2849629548796%29.jpg/960px-2020_F1_Pre-Season_Testing_Catalonia_%2849629548796%29.jpg',
    'https://commons.wikimedia.org/wiki/File:2020_F1_Pre-Season_Testing_Catalonia_(49629548796).jpg', 'Jen Ross', 'CC BY 2.0', cc('by/2.0'), 'Racing Point RP20', 'test',
  ),
  'aston-martin-amr23': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/FIA_F1_Austria_2023_Nr._14_%28Post-Race%29.jpg/1920px-FIA_F1_Austria_2023_Nr._14_%28Post-Race%29.jpg',
    'https://commons.wikimedia.org/wiki/File:FIA_F1_Austria_2023_Nr._14_(Post-Race).jpg', 'Lukas Raich', 'CC BY-SA 4.0', cc('by-sa/4.0'), 'Aston Martin AMR23', 'race',
  ),
  'aston-martin-amr26': officialImage('aston-martin-amr26', 'Aston Martin AMR26', 'https://www.formula1.com/en/latest/article/first-look-aston-martin-present-new-livery-for-2026-f1-season.HUgB4dvw9PWse9SbIFPKV', 'Formula 1 / Aston Martin', 'static'),

  'sauber-c12': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Sauber_C12.JPG/960px-Sauber_C12.JPG',
    'https://commons.wikimedia.org/wiki/File:Sauber_C12.JPG', 'Lutz H', 'CC BY 2.0 DE', 'https://creativecommons.org/licenses/by/2.0/de/', 'Sauber C12', 'static',
  ),
  'bmw-sauber-f1-08': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/0/0a/Andy_Priaulx_BMW_Sauber_F1-08_Brands_Hatch_WTCC08-3266.jpg',
    'https://commons.wikimedia.org/wiki/File:Andy_Priaulx_BMW_Sauber_F1-08_Brands_Hatch_WTCC08-3266.jpg', 'KevBow', 'CC BY 2.0', cc('by/2.0'), 'BMW Sauber F1.08', 'static',
  ),
  'alfa-romeo-c42': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/C42_Circuit_Paul_Ricard_2022.jpg/960px-C42_Circuit_Paul_Ricard_2022.jpg',
    'https://commons.wikimedia.org/wiki/File:C42_Circuit_Paul_Ricard_2022.jpg', 'SFarfield', 'CC BY-SA 4.0', cc('by-sa/4.0'), 'Alfa Romeo C42', 'test',
  ),
  'audi-r26': officialImage('audi-r26', 'Audi R26', 'https://www.formula1.com/en/latest/article/gallery-all-the-angles-of-audis-2026-f1-car.4i5FnqGOoH5jo67PRpyEud', 'Formula 1 / Audi', 'static'),

  'toleman-tg184': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Toleman_TG184_Johansson.jpg/960px-Toleman_TG184_Johansson.jpg',
    'https://commons.wikimedia.org/wiki/File:Toleman_TG184_Johansson.jpg', "Uploader's father / Mr.choppers", 'CC BY-SA 3.0', cc('by-sa/3.0'), 'Toleman TG184', 'race',
  ),
  'benetton-b195': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/1995_Benetton_B195.jpg/960px-1995_Benetton_B195.jpg',
    'https://commons.wikimedia.org/wiki/File:1995_Benetton_B195.jpg', 'Calreyn88', 'CC BY-SA 4.0', cc('by-sa/4.0'), 'Benetton B195', 'static',
  ),
  'renault-r25': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Fisichella_%28Renault%29_qualifying_at_USGP_2005.jpg/960px-Fisichella_%28Renault%29_qualifying_at_USGP_2005.jpg',
    'https://commons.wikimedia.org/wiki/File:Fisichella_(Renault)_qualifying_at_USGP_2005.jpg', 'Wikimedia Commons contributor', 'CC BY-SA 2.0', cc('by-sa/2.0'), 'Renault R25', 'race',
  ),
  'lotus-e20': commonsImage(
    'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/2012_Singapore_GP_-_Lotus.jpg/1920px-2012_Singapore_GP_-_Lotus.jpg',
    'https://commons.wikimedia.org/wiki/File:2012_Singapore_GP_-_Lotus.jpg', 'suran2007', 'CC BY 2.0', cc('by/2.0'), 'Lotus E20', 'race',
  ),
  'alpine-a526': officialImage('alpine-a526', 'Alpine A526', 'https://www.formula1.com/en/latest/article/first-look-alpine-unveil-new-car-ahead-of-2026-f1-season.4sRaEq3lWrZqcMxVCQ6Ub5', 'Formula 1 / Alpine', 'static'),
}
