import type { Locale } from '../utils/paths';

export interface Nice2Step {
  number: string;
  label: string;
  text: string;
  detail?: string;
  note?: string;
}

export interface Nice2FlowCopy {
  title: string;
  description: string;
  eventPill: string;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  introLine1: string;
  introLine2: string;
  listAriaLabel: string;
  footerLabel: string;
  footerVenue: string;
  steps: Nice2Step[];
}

export const nice2FlowCopyByLocale: Record<Locale, Nice2FlowCopy> = {
  zh: {
    title: 'NiCE2 場取流程 — Internal Design Reference',
    description: 'Masta Dan NiCE2 場取網上預訂流程內部設計參考。',
    eventPill: 'NiCE2 · 場取',
    eyebrow: 'ONLINE ORDER GUIDE',
    headingLine1: '網上預訂',
    headingLine2: '6 步完成！',
    introLine1: '揀好心水商品，',
    introLine2: '活動當日輕鬆取貨。',
    listAriaLabel: 'NiCE2 場取網上預訂流程',
    footerLabel: 'EVENT PICKUP',
    footerVenue: 'NiCE2 · L47-48',
    steps: [
      {
        number: '01',
        label: 'ENTER',
        text: '進入大師團線上商店：',
        detail: 'mastadan.com/shop',
      },
      {
        number: '02',
        label: 'CHOOSE',
        text: '選擇喜歡的商品，加入購物車',
      },
      {
        number: '03',
        label: 'CHECKOUT',
        text: '於購物車結帳並填寫聯絡資訊',
      },
      {
        number: '04',
        label: 'PICKUP',
        text: '付款方式請選擇',
        detail: '「NiCE2 場取」',
        note: '無須立即付款',
      },
      {
        number: '05',
        label: 'CONFIRM',
        text: '提交訂單後將收到確認電郵，並核對品項',
      },
      {
        number: '06',
        label: 'COLLECT',
        text: '於 NiCE2 當日前往攤位 (L47-48)，出示確認郵件並完成付款即可取貨！',
      },
    ],
  },
  en: {
    title: 'NiCE2 Booth Pickup Guide — Internal Design Reference',
    description: 'Masta Dan NiCE2 booth pickup online pre-order flow reference.',
    eventPill: 'NiCE2 · Booth Pickup',
    eyebrow: 'ONLINE ORDER GUIDE',
    headingLine1: 'Pre-Order',
    headingLine2: 'Done in 6 Steps!',
    introLine1: 'Pick your faves ahead of time,',
    introLine2: 'breeze through pickup on con day!',
    listAriaLabel: 'NiCE2 booth pickup online pre-order steps',
    footerLabel: 'EVENT PICKUP',
    footerVenue: 'NiCE2 · L47-48',
    steps: [
      {
        number: '01',
        label: 'ENTER',
        text: 'Head over to the Masta Dan online shop:',
        detail: 'mastadan.com/en/shop',
      },
      {
        number: '02',
        label: 'CHOOSE',
        text: 'Pick the goods you love and add them to your cart',
      },
      {
        number: '03',
        label: 'CHECKOUT',
        text: 'Proceed to checkout from your cart and fill in your contact details',
      },
      {
        number: '04',
        label: 'PICKUP',
        text: 'Under payment method, select',
        detail: '“NiCE2 場取” (Booth Pickup)',
        note: 'No upfront payment needed',
      },
      {
        number: '05',
        label: 'CONFIRM',
        text: 'Submit your order and double-check the items in your confirmation email',
      },
      {
        number: '06',
        label: 'COLLECT',
        text: 'Swing by Booth L47-48 on NiCE2 event day, show your confirmation email, pay on the spot and grab your loot!',
      },
    ],
  },
  ja: {
    title: 'NiCE2 会場受取ガイド — Internal Design Reference',
    description: 'Masta Dan NiCE2 会場受取オンライン取り置き予約フロー。',
    eventPill: 'NiCE2 · 会場受取',
    eyebrow: 'ONLINE ORDER GUIDE',
    headingLine1: '事前お取り置き',
    headingLine2: 'かんたん6ステップ！',
    introLine1: 'お気に入りグッズを先に選んで、',
    introLine2: 'イベント当日はスムーズにお受け取り♪',
    listAriaLabel: 'NiCE2 会場受取オンライン予約ステップ',
    footerLabel: 'EVENT PICKUP',
    footerVenue: 'NiCE2 · L47-48',
    steps: [
      {
        number: '01',
        label: 'ENTER',
        text: 'マスター団オンラインショップへアクセス：',
        detail: 'mastadan.com/ja/shop',
      },
      {
        number: '02',
        label: 'CHOOSE',
        text: '気になるグッズを選んでカートに追加',
      },
      {
        number: '03',
        label: 'CHECKOUT',
        text: 'カートからレジへ進み、連絡先情報を入力',
      },
      {
        number: '04',
        label: 'PICKUP',
        text: 'お支払い方法でこちらを選択：',
        detail: '「NiCE2 場取」（会場受取）',
        note: 'その場での事前決済は不要です',
      },
      {
        number: '05',
        label: 'CONFIRM',
        text: '注文確定後に届く確認メールで、予約アイテムをチェック',
      },
      {
        number: '06',
        label: 'COLLECT',
        text: 'NiCE2 当日、スペース (L47-48) で確認メールをご提示のうえお支払い＆グッズをお受け取りください！',
      },
    ],
  },
};

export function getNice2FlowCopy(locale: Locale = 'zh'): Nice2FlowCopy {
  return nice2FlowCopyByLocale[locale] ?? nice2FlowCopyByLocale.zh;
}
