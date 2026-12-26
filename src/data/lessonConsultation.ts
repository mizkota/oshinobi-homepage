export const lessonLineUrl = 'https://lin.ee/2CKErIS';

export const lessonConsultations = {
  group: {
    title: '金曜①の入会・体験相談',
    label: '公式LINEで相談する',
    introduction: '金曜①（19:30〜21:00）のCDクラスでレギュラー会員を募集中です。「金曜①希望」とテニス経験をお送りください。ほかのクラスはキャンセル待ちです。ご希望の曜日と時間帯をお知らせください。',
    message: '金曜①希望です。19:30〜21:00のCDクラスについて相談したいです。\n・テニス経験：\n・入会または体験の希望：\n参加できる日程を教えてください。',
  },
  private: {
    title: '個別レッスンの料金・日時を相談する',
    label: 'LINEで料金・日時を相談',
    introduction: '希望日・開始時刻・練習時間・人数をお知らせください内容に応じて料金と実施できる日時をご案内します',
    message: 'プライベートレッスンについて相談したいです\n・希望日・開始時刻：\n・希望する練習時間：\n・人数：\n・練習したいこと：\n・予定しているコート（未定でも可）：\n料金と実施できる日時を教えてください',
  },
} as const;

export type LessonType = keyof typeof lessonConsultations;
