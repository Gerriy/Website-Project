export interface CreatorEvent {
  id: string;
  name: string;
  dateLabel: string;
  startDate?: string;
  endDate?: string;
  location: string;
  booth?: string;
  note?: string;
  isOverseas?: boolean;
  photo?: string;
  photoAlt?: string;
}

/**
 * Event dates use Hong Kong time. Undated entries remain visible as TBA stops.
 */
export const creatorEvents: CreatorEvent[] = [
  {
    id: 'rg33',
    name: 'RG33',
    dateLabel: '2026年1月3–4日',
    startDate: '2026-01-03T00:00:00+08:00',
    endDate: '2026-01-04T23:59:59+08:00',
    location: 'AsiaWorld-Expo HALL 3–8',
    booth: '攤位：D25–26',
    photo: 'assets/images/events/rg33.webp',
    photoAlt: 'Masta Dan team and display at RG33',
  },
  {
    id: 'acghk-2026',
    name: 'ACGHK 2026',
    dateLabel: '2026年7月24–28日',
    startDate: '2026-07-24T00:00:00+08:00',
    endDate: '2026-07-28T23:59:59+08:00',
    location: '香港會議展覽中心 Hall 3',
    booth: '攤位：CR14–15',
    photo: 'assets/images/events/acghk-2026.webp',
    photoAlt: 'Masta Dan booth display at ACGHK 2026',
  },
  {
    id: 'nice2',
    name: 'NiCE2',
    dateLabel: '2026年8月15日',
    startDate: '2026-08-15T00:00:00+08:00',
    endDate: '2026-08-15T23:59:59+08:00',
    location: '台北市南港展覽館 一館 一樓',
    booth: '攤位：L47-48',
    isOverseas: true,
    photo: 'assets/images/events/nice2.webp',
    photoAlt: 'Masta Dan team and booth display at NiCE2',
  },
  {
    id: 'ffk19',
    name: 'FFK19',
    dateLabel: '2026年12月5–6日',
    startDate: '2026-12-05T00:00:00+08:00',
    endDate: '2026-12-06T23:59:59+08:00',
    location: '高雄駁二藝術特區',
    booth: '攤位：午09-10',
    isOverseas: true,
    photo: 'assets/images/events/ffk19.jpg',
    photoAlt: 'Colourful Masta Dan plush toys held up in front of Kaohsiung Station for FFK19',
  },
  {
    id: 'rg34',
    name: 'RG34',
    dateLabel: '2026年12月25–26日',
    startDate: '2026-12-25T00:00:00+08:00',
    endDate: '2026-12-26T23:59:59+08:00',
    location: 'AsiaWorld-Expo HALL 3–8',
    booth: '攤位：O17-18',
    note: '確定參展！',
  },
];
