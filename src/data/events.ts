import type { Locale } from '../utils/paths';

export interface CreatorEvent {
  id: string;
  name: string;
  dateLabel: string;
  startDate?: string;
  endDate?: string;
  location: string;
  booth?: string;
  boothCode?: string;
  note?: string;
  isOverseas?: boolean;
  photo?: string;
  photoAlt?: string;
}

interface CreatorEventSource {
  id: string;
  name: string;
  startDate?: string;
  endDate?: string;
  boothCode?: string;
  isOverseas?: boolean;
  photo?: string;
  i18n: Record<
    Locale,
    {
      dateLabel: string;
      location: string;
      booth?: string;
      note?: string;
      photoAlt?: string;
    }
  >;
}

/**
 * Event dates use Hong Kong time. Undated entries remain visible as TBA stops.
 */
const creatorEventSources: CreatorEventSource[] = [
  {
    id: 'rg33',
    name: 'RG33',
    startDate: '2026-01-03T00:00:00+08:00',
    endDate: '2026-01-04T23:59:59+08:00',
    boothCode: 'D25–26',
    photo: 'assets/images/events/rg33.webp',
    i18n: {
      zh: {
        dateLabel: '2026年1月3–4日',
        location: 'AsiaWorld-Expo HALL 3–8',
        booth: '攤位：D25–26',
        photoAlt: 'Masta Dan team and display at RG33',
      },
      en: {
        dateLabel: '3–4 Jan 2026',
        location: 'AsiaWorld-Expo, Halls 3–8 (Hong Kong)',
        booth: 'Booth: D25–26',
        photoAlt: 'Masta Dan team and booth display at RG33',
      },
      ja: {
        dateLabel: '2026年1月3日–4日',
        location: 'アジアワールド・エキスポ Hall 3–8（香港）',
        booth: 'スペース：D25–26',
        photoAlt: 'RG33 会場での Masta Dan チームとブース展示',
      },
    },
  },
  {
    id: 'acghk-2026',
    name: 'ACGHK 2026',
    startDate: '2026-07-24T00:00:00+08:00',
    endDate: '2026-07-28T23:59:59+08:00',
    boothCode: 'CR14–15',
    photo: 'assets/images/events/acghk-2026.webp',
    i18n: {
      zh: {
        dateLabel: '2026年7月24–28日',
        location: '香港會議展覽中心 Hall 3',
        booth: '攤位：CR14–15',
        photoAlt: 'Masta Dan booth display at ACGHK 2026',
      },
      en: {
        dateLabel: '24–28 Jul 2026',
        location: 'Hong Kong Convention and Exhibition Centre, Hall 3',
        booth: 'Booth: CR14–15',
        photoAlt: 'Masta Dan booth display at ACGHK 2026',
      },
      ja: {
        dateLabel: '2026年7月24日–28日',
        location: '香港コンベンション＆エキシビション・センター Hall 3',
        booth: 'ブース：CR14–15',
        photoAlt: 'ACGHK 2026 での Masta Dan ブース展示',
      },
    },
  },
  {
    id: 'nice2',
    name: 'NiCE2',
    startDate: '2026-08-15T00:00:00+08:00',
    endDate: '2026-08-15T23:59:59+08:00',
    boothCode: 'L47-48',
    isOverseas: true,
    photo: 'assets/images/events/nice2.webp',
    i18n: {
      zh: {
        dateLabel: '2026年8月15日',
        location: '台北市南港展覽館 一館 一樓',
        booth: '攤位：L47-48',
        photoAlt: 'Masta Dan team and booth display at NiCE2',
      },
      en: {
        dateLabel: '15 Aug 2026',
        location: 'Taipei Nangang Exhibition Center, Hall 1 (1F)',
        booth: 'Booth: L47-48',
        photoAlt: 'Masta Dan team and booth display at NiCE2',
      },
      ja: {
        dateLabel: '2026年8月15日',
        location: '台北南港展覧館 第1館 1F',
        booth: 'スペース：L47-48',
        photoAlt: 'NiCE2 会場での Masta Dan チームとブース展示',
      },
    },
  },
  {
    id: 'ffk19',
    name: 'FFK19',
    startDate: '2026-12-05T00:00:00+08:00',
    endDate: '2026-12-06T23:59:59+08:00',
    boothCode: '午09-10',
    isOverseas: true,
    photo: 'assets/images/events/ffk19.jpg',
    i18n: {
      zh: {
        dateLabel: '2026年12月5–6日',
        location: '高雄駁二藝術特區',
        booth: '攤位：午09-10',
        photoAlt: 'Colourful Masta Dan plush toys held up in front of Kaohsiung Station for FFK19',
      },
      en: {
        dateLabel: '5–6 Dec 2026',
        location: 'The Pier-2 Art Center, Kaohsiung',
        booth: 'Booth: 午09-10',
        photoAlt: 'Colourful Masta Dan plush toys held up in front of Kaohsiung Station for FFK19',
      },
      ja: {
        dateLabel: '2026年12月5日–6日',
        location: '高雄・駁二芸術特区',
        booth: 'スペース：午09-10',
        photoAlt: 'FFK19 高雄駅前で掲げられたカラフルな Masta Dan ぬいぐるみたち',
      },
    },
  },
  {
    id: 'rg34',
    name: 'RG34',
    startDate: '2026-12-25T00:00:00+08:00',
    endDate: '2026-12-26T23:59:59+08:00',
    boothCode: 'O17-18',
    i18n: {
      zh: {
        dateLabel: '2026年12月25–26日',
        location: 'AsiaWorld-Expo HALL 3–8',
        booth: '攤位：O17-18',
        note: '確定參展！',
      },
      en: {
        dateLabel: '25–26 Dec 2026',
        location: 'AsiaWorld-Expo, Halls 3–8 (Hong Kong)',
        booth: 'Booth: O17-18',
        note: 'Confirmed — see you there!',
      },
      ja: {
        dateLabel: '2026年12月25日–26日',
        location: 'アジアワールド・エキスポ Hall 3–8（香港）',
        booth: 'スペース：O17-18',
        note: '出展決定！会場で会いましょう！',
      },
    },
  },
];

export function getCreatorEvents(locale: Locale = 'zh'): CreatorEvent[] {
  return creatorEventSources.map((source) => {
    const copy = source.i18n[locale] ?? source.i18n.zh;
    return {
      id: source.id,
      name: source.name,
      dateLabel: copy.dateLabel,
      startDate: source.startDate,
      endDate: source.endDate,
      location: copy.location,
      booth: copy.booth,
      boothCode: source.boothCode,
      note: copy.note,
      isOverseas: source.isOverseas,
      photo: source.photo,
      photoAlt: copy.photoAlt,
    };
  });
}

export const creatorEvents: CreatorEvent[] = getCreatorEvents('zh');
