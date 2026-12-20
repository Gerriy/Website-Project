import type { Locale } from '../utils/paths';

export interface TermsSection {
  id: string;
  heading: string;
  paragraphs: string[];
  email?: string;
}

export interface TermsDocument {
  title: string;
  description: string;
  subtitle?: string;
  articleAriaLabel: string;
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
  summary: string;
  sections: TermsSection[];
}

export const termsCopyByLocale: Record<Locale, TermsDocument> = {
  zh: {
    title: '條款及細則 — Masta Dan',
    description: '使用 Masta Dan 網站及網上商店時適用的條款及細則。',
    subtitle: '條款及細則',
    articleAriaLabel: 'Masta Dan 條款及細則',
    lastUpdatedLabel: '最後更新：',
    lastUpdatedDate: '2026年8月8日',
    summary:
      '本條款適用於 Masta Dan 網站、網上商店、相關訂單及場次領取安排。請在使用網站或提交訂單前仔細閱讀。',
    sections: [
      {
        id: 'terms-acceptance',
        heading: '1. 接納條款',
        paragraphs: [
          '本網站及商店由香港創作團隊 Masta Dan（下稱「我們」）營運。當你瀏覽本網站、建立購物車或提交訂單，即表示你同意受本條款約束。如你不同意本條款，請勿提交訂單。',
          '如你代表他人購物，你確認已獲授權接受本條款。你亦須確保所提供的姓名、聯絡、送貨、領取及付款資料完整而準確。',
        ],
      },
      {
        id: 'terms-products',
        heading: '2. 商品資料',
        paragraphs: [
          '我們會盡合理努力準確展示商品的名稱、圖片、尺寸、物料、顏色、價格及供應情況。不同螢幕、拍攝光線，以及手工或小批量製作可能造成合理色差或細微差異，該等差異本身不一定構成瑕疵。',
          '如商品資料或價格出現明顯錯誤，我們可在履行訂單前更正資料，並聯絡你選擇繼續或取消受影響商品。如已收取款項而訂單被取消，我們會按原付款方式安排退款。',
        ],
      },
      {
        id: 'terms-prices',
        heading: '3. 地區、價格及貨幣',
        paragraphs: [
          '網站可按你選擇或適用的地區，以不同貨幣顯示及結算。不同地區的商品、供應情況及價格可能不同，並以購物車及結帳頁面最終顯示為準。',
          '各地區價格可獨立設定，未必按匯率互相換算。部分地區、商品或價格只適用於指定活動、送貨或領取安排；實際供應方式以商品頁、購物車、結帳頁面或訂單通知為準。',
          '除非另有說明，送貨費、跨境費用、關稅、稅項或付款機構收費可能另行計算，並會在適用情況下於結帳時顯示或由買家承擔。',
        ],
      },
      {
        id: 'terms-orders',
        heading: '4. 訂單及合約成立',
        paragraphs: [
          '提交訂單代表你提出購買要約。自動發出的訂單確認只表示我們已收到訂單，並不保證接納。訂單於我們發出出貨、備妥領取或其他明確接納通知時成立。',
          '如商品缺貨、資料或價格明顯有誤、無法安排送貨或領取、付款未獲授權、我們合理懷疑欺詐或濫用，或訂單違反本條款，我們可拒絕或取消全部或部分訂單。如我們取消已付款訂單，會安排退回相應款項。',
        ],
      },
      {
        id: 'terms-payment',
        heading: '5. 付款',
        paragraphs: [
          '付款及結帳由第三方電子商務及付款服務供應商處理，並可能受該等服務的條款約束。你確認有權使用所選付款方式，並授權收取訂單所示金額。我們一般不會直接取得你的完整付款卡資料。',
        ],
      },
      {
        id: 'terms-fulfilment',
        heading: '6. 送貨及場取',
        paragraphs: [
          '送貨或備貨時間均為合理估算，並非絕對保證。我們會盡合理努力按通知安排履行訂單，但可能因物流、活動安排、天氣、供應、公共政策或其他非我們合理控制的情況而延誤。',
          '你須提供正確送貨資料並確保有人接收貨件。因資料錯誤、無人收件或拒收而產生的重新送貨費用，可由買家承擔。',
          '場取訂單須按確認通知所列的活動、日期、時間及地點領取，並可能需要出示訂單確認或身份資料。如你未能按時領取，請盡快聯絡我們；補領、改寄或退款安排會按商品性質、活動限制及實際情況處理，額外費用可能由買家承擔。',
        ],
      },
      {
        id: 'terms-cancellations',
        heading: '7. 更改及取消訂單',
        paragraphs: [
          '如需更改或取消訂單，請盡快以電郵聯絡我們。我們可酌情處理尚未出貨、製作或備妥領取的訂單，但不保證能夠更改或取消。訂單一經出貨、開始製作或備妥領取，通常不能更改或取消，但不影響適用法律下不可排除的權利。',
        ],
      },
      {
        id: 'terms-returns',
        heading: '8. 退貨、換貨及有問題商品',
        paragraphs: [
          '如收到錯誤、損壞、有瑕疵或與描述不符的商品，請在收貨或領取後七個曆日內電郵聯絡我們，並提供訂單編號、問題描述及清晰照片，以便我們盡快調查。七日期限是為協助及時處理，並不限制適用法律下不可放棄的權利。',
          '經確認後，我們可按情況安排修補、更換、退回相關商品款項或其他合理補救。因正常損耗、不當使用、意外、人為損壞、未按說明保存，或未經授權改裝造成的問題，可能不獲受理。',
          '單純改變心意的退換貨須事先取得我們書面同意；商品須保持未使用、完整及適合再次出售，相關運費通常由買家承擔。訂製、個人化、已開封衛生商品及明確標示為最終出售的商品，除非有瑕疵或法律另有規定，通常不接受改變心意退換。',
        ],
      },
      {
        id: 'terms-preorders',
        heading: '9. 預購及訂製商品',
        paragraphs: [
          '預購、訂製或按需製作商品的完成及供應日期只屬估算，可能因製作或物流情況調整。如同一訂單包含現貨及預購商品，我們可選擇一併出貨或分開處理，並會在產生額外費用前通知你。',
        ],
      },
      {
        id: 'terms-ip',
        heading: '10. 知識產權',
        paragraphs: [
          '除非另有標示，本網站的品牌、角色、圖像、插畫、文字、版面、商品設計及其他內容均由 Masta Dan、團隊成員或相關權利人擁有或獲授權使用。未經事先書面同意，不得複製、修改、轉售、公開展示、商業利用或製作衍生內容。',
          '同人創作所涉及的第三方角色、名稱及其他權利仍屬其各自權利人所有；本網站並不表示與該等權利人有官方關係，除非另有明確說明。',
        ],
      },
      {
        id: 'terms-use',
        heading: '11. 網站使用',
        paragraphs: [
          '你不得干擾網站或結帳服務、繞過安全措施、進行欺詐交易、冒用他人身份、使用自動化工具大量抓取內容，或以任何違法、侵權或損害他人的方式使用本網站。我們可限制明顯濫用網站或服務的使用者。',
        ],
      },
      {
        id: 'terms-third-party',
        heading: '12. 第三方服務及連結',
        paragraphs: [
          '本網站使用電子商務、付款、物流、社交平台及其他第三方功能。第三方服務可能受其各自條款及私隱政策約束。我們會合理選用服務供應商，但不控制第三方平台的持續可用性或其獨立內容。',
        ],
      },
      {
        id: 'terms-privacy',
        heading: '13. 個人資料',
        paragraphs: [
          '我們只會在合理所需範圍內使用訂單及聯絡資料，以處理付款、履行訂單、提供客戶服務、防止欺詐及遵守法律責任。資料可能按需要交由電子商務、付款、物流及其他協助履行訂單的服務供應商處理。請勿透過一般電郵傳送完整付款卡資料。',
        ],
      },
      {
        id: 'terms-liability',
        heading: '14. 責任限制',
        paragraphs: [
          '在法律容許的最大範圍內，我們不就無法合理預見、並非因我們違約直接造成，或由你未遵守本條款而引致的間接或衍生損失負責。我們就個別訂單所承擔的合約責任，一般不超過你就受影響商品實際支付的金額。',
          '本條款不排除或限制任何依法不能排除或限制的責任，包括欺詐、故意不當行為，以及適用消費者保障法律所賦予而不能合法豁免的權利。任何免責或限制均只在合理且法律容許的範圍內適用。',
        ],
      },
      {
        id: 'terms-general',
        heading: '15. 一般條款',
        paragraphs: [
          '如本條款任何部分被裁定無效或不能執行，其餘部分仍繼續有效。我們未有立即行使某項權利並不構成放棄該權利。我們可因營運、服務或法律要求更新本條款；更新版本會刊登於本頁並標示更新日期，且不會追溯削減已成立訂單的權利。',
        ],
      },
      {
        id: 'terms-law',
        heading: '16. 適用法律',
        paragraphs: [
          '本條款及與我們的交易受香港特別行政區法律管限。香港法院對相關爭議具有非專屬司法管轄權；如你所在地的強制性消費者保障法律適用，相關權利不受本條款影響。',
        ],
      },
      {
        id: 'terms-contact',
        heading: '17. 聯絡我們',
        paragraphs: ['如對訂單、本條款或商品有任何疑問，請電郵至：'],
        email: 'masterdlnm2025@gmail.com',
      },
    ],
  },
  en: {
    title: 'Terms & Conditions — Masta Dan',
    description: 'Terms and Conditions governing use of the Masta Dan website, online shop, orders and event pickup.',
    subtitle: 'Terms of Use & Sale',
    articleAriaLabel: 'Masta Dan Terms and Conditions',
    lastUpdatedLabel: 'Last updated: ',
    lastUpdatedDate: '8 August 2026',
    summary:
      'These Terms & Conditions apply to the Masta Dan website, online shop, related orders and event pickup arrangements. Please read them carefully before browsing the site or placing an order.',
    sections: [
      {
        id: 'terms-acceptance',
        heading: '1. Acceptance of Terms',
        paragraphs: [
          'This website and online shop are operated by Masta Dan (“we”, “us” or “our”), a Hong Kong creative team. By browsing this website, creating a cart or placing an order, you agree to be bound by these Terms. If you do not agree, please do not submit an order.',
          'If you purchase on behalf of another person, you confirm that you are authorised to accept these Terms on their behalf. You are also responsible for ensuring that all name, contact, shipping, pickup and payment details provided are complete and accurate.',
        ],
      },
      {
        id: 'terms-products',
        heading: '2. Product Information',
        paragraphs: [
          'We take reasonable care to display product titles, images, dimensions, materials, colours, prices and availability accurately. Differences across displays, photography lighting, and handmade or small-batch production may result in minor colour variations or subtle differences, which do not in themselves constitute a defect.',
          'If an obvious error occurs in product descriptions or pricing, we may correct the information before fulfilling your order and contact you to confirm whether you wish to proceed with or cancel the affected item(s). Where payment has already been taken for a cancelled order, we will arrange a refund via the original payment method.',
        ],
      },
      {
        id: 'terms-prices',
        heading: '3. Regions, Pricing & Currency',
        paragraphs: [
          'The site may display and settle prices in different currencies depending on your selected or applicable region. Product availability, assortment and pricing may vary by region, with the final amounts shown in your cart and at checkout prevailing.',
          'Regional prices may be set independently and are not necessarily converted directly by exchange rates. Certain regions, items or prices apply only to designated events, shipping methods or pickup arrangements, as specified on the product page, cart, checkout page or order confirmation.',
          'Unless stated otherwise, shipping charges, cross-border fees, customs duties, taxes or payment-processor charges may be calculated separately and either displayed at checkout where applicable or borne by the buyer.',
        ],
      },
      {
        id: 'terms-orders',
        heading: '4. Orders & Contract Formation',
        paragraphs: [
          'Submitting an order constitutes your offer to purchase. An automated order confirmation email acknowledges receipt of your order only and does not guarantee acceptance. A binding contract is formed when we send notice of dispatch, readiness for pickup or other express confirmation of acceptance.',
          'We reserve the right to decline or cancel an order in whole or in part where items are out of stock, product or pricing information contains an obvious error, shipping or pickup cannot be arranged, payment is not authorised, fraud or abuse is reasonably suspected, or the order breaches these Terms. If we cancel a paid order, a corresponding refund will be arranged.',
        ],
      },
      {
        id: 'terms-payment',
        heading: '5. Payment',
        paragraphs: [
          'Checkout and payment processing are handled by third-party e-commerce and payment service providers and may be subject to their respective terms. You confirm that you are authorised to use your chosen payment method and authorise payment of the total amount shown on your order. We do not ordinarily receive or store your full payment card number directly.',
        ],
      },
      {
        id: 'terms-fulfilment',
        heading: '6. Delivery & Event Pickup',
        paragraphs: [
          'Estimated dispatch, delivery or preparation times are given in good faith and are not guaranteed. While we make reasonable efforts to fulfil orders as notified, delays may arise from postal or courier schedules, event operations, weather, supply conditions, public regulations or other circumstances beyond our reasonable control.',
          'You must supply an accurate delivery address and ensure someone is available to receive the parcel. Re-delivery charges resulting from incorrect address details, unclaimed parcels or refusal of delivery may be borne by the buyer.',
          'Event pickup orders must be collected at the designated event, date, time and booth listed in your confirmation notice, and you may be asked to present your order confirmation or identification. If you are unable to collect on time, please contact us promptly; alternative collection, postal forwarding or refund options depend on product nature, event constraints and actual circumstances, and any extra costs may be borne by the buyer.',
        ],
      },
      {
        id: 'terms-cancellations',
        heading: '7. Order Changes & Cancellations',
        paragraphs: [
          'If you need to amend or cancel an order, please email us as soon as possible. We may accommodate requests at our discretion before an order has been dispatched, entered production or been packed for pickup, though changes cannot be guaranteed. Once an order is shipped, in production or ready for pickup, it generally cannot be changed or cancelled, without prejudice to any non-excludable statutory rights.',
        ],
      },
      {
        id: 'terms-returns',
        heading: '8. Returns, Exchanges & Faulty Items',
        paragraphs: [
          'If you receive an incorrect, damaged or defective item, or an item materially different from its description, please email us within seven (7) calendar days of delivery or pickup with your order number, a brief description of the issue and clear photographs so we can investigate promptly. This seven-day guideline helps us resolve issues quickly and does not restrict non-waivable rights under applicable law.',
          'Once verified, we may arrange a repair, replacement, refund of the affected item or other reasonable remedy as appropriate. Issues caused by normal wear and tear, misuse, accidents, deliberate damage, failure to follow care instructions or unauthorised modification may not be covered.',
          'Change-of-mind returns or exchanges require our prior written consent; items must remain unused, complete and in resalable condition, with return shipping normally borne by the buyer. Custom-made, personalised, unsealed hygiene items and goods expressly marked final sale are generally non-returnable for change of mind unless defective or required by law.',
        ],
      },
      {
        id: 'terms-preorders',
        heading: '9. Pre-Orders & Made-to-Order Goods',
        paragraphs: [
          'Completion and availability dates for pre-order, custom or made-to-order goods are estimates only and may shift due to manufacturing or logistics schedules. Where a single order combines in-stock and pre-order items, we may ship them together or separately and will notify you in advance if any additional shipping fee applies.',
        ],
      },
      {
        id: 'terms-ip',
        heading: '10. Intellectual Property',
        paragraphs: [
          'Unless otherwise indicated, all branding, original characters, graphics, illustrations, copy, page layouts, product designs and other content on this website are owned by or licensed to Masta Dan, its team members or respective rightsholders. None of this content may be reproduced, modified, resold, publicly displayed, commercially exploited or used to create derivative works without prior written permission.',
          'Third-party characters, titles and trademarks referenced in fanworks or doujin creations remain the property of their respective rightsholders; unless expressly stated otherwise, nothing on this site implies official affiliation with or endorsement by those rightsholders.',
        ],
      },
      {
        id: 'terms-use',
        heading: '11. Acceptable Use of the Website',
        paragraphs: [
          'You must not interfere with the website or checkout services, bypass security measures, engage in fraudulent transactions, impersonate others, scrape content at scale with automated tools, or use this site in any unlawful, infringing or harmful manner. We may restrict access for users who clearly abuse the site or our services.',
        ],
      },
      {
        id: 'terms-third-party',
        heading: '12. Third-Party Services & Links',
        paragraphs: [
          'This website relies on third-party e-commerce, payment, logistics, social-media and related features, each governed by its own terms and privacy policies. While we exercise reasonable care in selecting service providers, we do not control the continuous availability or independent content of third-party platforms.',
        ],
      },
      {
        id: 'terms-privacy',
        heading: '13. Personal Data',
        paragraphs: [
          'We use order and contact information solely to the extent reasonably necessary to process payments, fulfil orders, provide customer support, prevent fraud and comply with legal obligations. Where required for order fulfilment, data may be processed by our e-commerce, payment and shipping providers. Please never send full payment card details by ordinary email.',
        ],
      },
      {
        id: 'terms-liability',
        heading: '14. Limitation of Liability',
        paragraphs: [
          'To the maximum extent permitted by law, we shall not be liable for indirect or consequential losses that were not reasonably foreseeable, were not directly caused by a breach on our part, or arose from your failure to comply with these Terms. Our aggregate contractual liability in respect of any individual order will generally not exceed the amount actually paid by you for the affected item(s).',
          'Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited, including liability for fraud, wilful misconduct or mandatory consumer-protection rights that cannot be waived by contract. Every exclusion or limitation applies only to the extent reasonable and permitted by law.',
        ],
      },
      {
        id: 'terms-general',
        heading: '15. General Provisions',
        paragraphs: [
          'If any provision of these Terms is held invalid or unenforceable, the remaining provisions shall remain in full force and effect. Any delay or omission by us in exercising a right does not constitute a waiver of that right. We may update these Terms for operational, service or legal reasons; revised versions will be posted on this page with an updated effective date and will not retroactively diminish rights under already-formed orders.',
        ],
      },
      {
        id: 'terms-law',
        heading: '16. Governing Law',
        paragraphs: [
          'These Terms and any transactions with us are governed by the laws of the Hong Kong Special Administrative Region. The courts of Hong Kong have non-exclusive jurisdiction over related disputes, without affecting any mandatory consumer-protection rights applicable in your place of residence.',
        ],
      },
      {
        id: 'terms-contact',
        heading: '17. Contact Us',
        paragraphs: ['If you have any questions about an order, these Terms or our products, please email us at:'],
        email: 'masterdlnm2025@gmail.com',
      },
    ],
  },
  ja: {
    title: '利用規約 — Masta Dan（マスター団）',
    description: 'Masta Dan ウェブサイトおよびオンラインショップのご利用・ご注文・会場受取に関する利用規約。',
    subtitle: '利用規約',
    articleAriaLabel: 'Masta Dan 利用規約',
    lastUpdatedLabel: '最終更新日：',
    lastUpdatedDate: '2026年8月8日',
    summary:
      '本規約は、Masta Dan（マスター団）のウェブサイト、オンラインショップ、関連するご注文およびイベント会場受取に適用されます。当サイトのご利用またはご注文の前に必ずお読みください。',
    sections: [
      {
        id: 'terms-acceptance',
        heading: '1. 規約への同意',
        paragraphs: [
          '当ウェブサイトおよびオンラインショップは、香港のクリエイティブチーム Masta Dan（以下「当サークル」）が運営しています。当サイトの閲覧、カートの作成、またはご注文の送信をもって、お客様は本規約に同意したものとみなされます。本規約に同意されない場合は、ご注文をお控えください。',
          '第三者の代理として購入される場合、お客様は本規約に同意する正当な権限を有していることを保証するものとします。また、ご入力いただくお名前、連絡先、配送先、受取情報およびお支払い情報が正確かつ完全であることをご確認ください。',
        ],
      },
      {
        id: 'terms-products',
        heading: '2. 商品情報',
        paragraphs: [
          '当サークルは、商品の名称、画像、サイズ、素材、色味、価格および在庫状況を正確に表示するよう合理的な努力を払っています。ご利用のモニター環境や撮影時の照明、または手作業・小ロット生産の特性により、若干の色差や個体差が生じる場合がありますが、これらは直ちに不良品に該当するものではありません。',
          '商品情報または価格に明白な誤りがあった場合、当サークルは注文履行前に情報を訂正し、対象商品の注文を継続するかキャンセルするかをお客様へ確認させていただくことがあります。お支払い済みの注文がキャンセルとなった場合は、元のお支払い方法を通じて返金手続きを行います。',
        ],
      },
      {
        id: 'terms-prices',
        heading: '3. 地域・価格および通貨',
        paragraphs: [
          '当サイトでは、選択または適用される地域に応じて異なる通貨で価格を表示・決済する場合があります。取扱商品、在庫状況および価格は地域によって異なる場合があり、カートおよび決済画面に最終表示される金額が適用されます。',
          '各地域の価格は個別に設定されることがあり、必ずしも為替レートに連動して換算されるものではありません。一部の地域・商品・価格は特定のイベント、配送方法または会場受取にのみ適用される場合があり、詳細は商品ページ、カート、決済画面または注文確認通知に従います。',
          '特段の記載がない限り、送料、海外発送手数料、関税、税金または決済手数料は別途計算され、決済時に表示されるか、購入者のご負担となる場合があります。',
        ],
      },
      {
        id: 'terms-orders',
        heading: '4. ご注文および契約の成立',
        paragraphs: [
          'ご注文の送信は、お客様からの購入申込みにあたります。自動配信される注文受付メールは注文データの受領をお知らせするものであり、承諾を保証するものではありません。当サークルが発送通知、会場受取準備完了通知、その他明示的な承諾通知をお送りした時点で売買契約が成立します。',
          '在庫切れ、商品情報や価格の明白な誤り、配送・受取手配が困難な場合、決済が承認されない場合、不正利用や悪用が合理的に疑われる場合、または本規約への違反がある場合、当サークルはご注文の全部または一部をお断り、もしくはキャンセルできるものとします。お支払い済みの注文を当サークル都合でキャンセルする場合は、相当額を返金いたします。',
        ],
      },
      {
        id: 'terms-payment',
        heading: '5. お支払い',
        paragraphs: [
          '決済処理は外部のECプラットフォームおよび決済代行サービスによって行われ、各サービス提供者の規約が適用される場合があります。お客様は選択した決済手段を利用する正当な権限を有し、注文金額の請求を承認するものとします。当サークルがお客様のクレジットカード番号等の完全な決済情報を直接取得・保持することは原則としてありません。',
        ],
      },
      {
        id: 'terms-fulfilment',
        heading: '6. 配送およびイベント会場受取',
        paragraphs: [
          '発送時期や準備期間のご案内は合理的な目安であり、到着日を完全に保証するものではありません。ご案内どおりに手配できるよう努めますが、物流事情、イベント運営、天候、資材供給、公的規制その他当サークルの合理的管理を超える事由により遅延が生じる場合があります。',
          '配送先情報は正確にご入力のうえ、お受け取り可能な体制を整えてください。住所不備、長期不在、受取拒否等により生じた再発送費用は、購入者のご負担となる場合があります。',
          'イベント会場受取（取り置き）のご注文は、確認通知に記載された対象イベント・日時・スペースにてお受け取りください。お渡しの際、注文確認メールやご本人確認書類のご提示をお願いする場合があります。当日お受け取りいただけなかった場合は速やかにご連絡ください。後日配送への変更や返金等の対応は、商品の性質やイベント規定・実情に応じて判断し、追加費用が発生する場合は購入者のご負担となることがあります。',
        ],
      },
      {
        id: 'terms-cancellations',
        heading: '7. ご注文の変更・キャンセル',
        paragraphs: [
          'ご注文内容の変更またはキャンセルをご希望の場合は、お早めにメールにてご連絡ください。発送前・制作開始前・会場受取準備完了前のご注文については裁量により対応を検討いたしますが、変更・キャンセルを保証するものではありません。発送後、制作開始後または受取準備完了後のご注文は、適用法令上排除できない権利を除き、原則として変更・キャンセルをお受けできません。',
        ],
      },
      {
        id: 'terms-returns',
        heading: '8. 返品・交換および不良品対応',
        paragraphs: [
          'お届け・お渡しした商品に誤配送、破損、不良、または商品説明との著しい相違があった場合は、受領後7暦日以内に「注文番号・症状の説明・鮮明な写真」を添えてメールでご連絡ください。速やかに状況を確認いたします。なお、この7日間の目安は迅速な対応のためのものであり、適用法令上放棄できない消費者の権利を制限するものではありません。',
          '確認のうえ、状況に応じて補修、良品との交換、該当商品代金の返金その他合理的な方法で対応いたします。通常使用による摩耗、誤った取り扱い、事故、人為的破損、保管上の注意に従わない扱い、または無断改造に起因する不具合は対象外となる場合があります。',
          'お客様都合（イメージ違い・注文間違い等）による返品・交換には事前の書面（メール）による承諾が必要となり、未使用・完品かつ再販可能な状態である場合に限り、返送料等は原則として購入者負担となります。受注生産品、名入れ・カスタム品、開封後の衛生用品、および「返品不可（Final Sale）」と明記された商品は、不良品または法令で定められた場合を除き、お客様都合での返品・交換はお受けできません。',
        ],
      },
      {
        id: 'terms-preorders',
        heading: '9. 予約商品・受注生産品',
        paragraphs: [
          '予約商品、カスタム品または受注生産品の完成時期・お届け予定日は目安であり、製造や輸送の状況により前後する場合があります。通常在庫品と予約商品を同時にご注文いただいた場合、一括発送または分割発送のいずれかで手配し、追加送料が発生する際は事前にご連絡いたします。',
        ],
      },
      {
        id: 'terms-ip',
        heading: '10. 知的財産権',
        paragraphs: [
          '特段の記載がない限り、当サイト上のブランドロゴ、オリジナルキャラクター、画像、イラスト、テキスト、レイアウト、グッズデザインその他のコンテンツに関する権利は、Masta Dan、各メンバーまたは正当な権利者に帰属します。事前の書面による許諾なく、複製、改変、転売、公衆送信、商用利用、二次的著作物の作成を行うことを禁じます。',
          '同人作品・二次創作物に関わる第三者のキャラクター、作品名その他の権利は各権利者に帰属します。特段の明記がない限り、当サイトはそれら各権利者との公式な提携・公認関係を示すものではありません。',
        ],
      },
      {
        id: 'terms-use',
        heading: '11. サイトの利用制限',
        paragraphs: [
          '当サイトや決済機能への妨害行為、セキュリティ対策の回避、不正取引、なりすまし、自動化ツール等による大量スクレイピング、その他違法・権利侵害・他者に損害を与える態様での利用を禁じます。明らかな悪用が確認された場合、当サイトやサービスの利用を制限することがあります。',
        ],
      },
      {
        id: 'terms-third-party',
        heading: '12. 外部サービスおよびリンク',
        paragraphs: [
          '当サイトでは外部のEC・決済・物流・SNS等の機能を利用しており、それぞれ提供元の利用規約およびプライバシーポリシーが適用される場合があります。当サークルは提携先の選定に合理的な注意を払いますが、外部プラットフォームの継続的な稼働や独自コンテンツを管理・保証するものではありません。',
        ],
      },
      {
        id: 'terms-privacy',
        heading: '13. 個人情報の取り扱い',
        paragraphs: [
          'ご提供いただいた注文情報および連絡先は、決済処理、商品の発送・お渡し、カスタマーサポート、不正防止および法令遵守に必要な範囲内でのみ利用いたします。注文履行のため、EC・決済・配送等の委託先サービスで必要な範囲のデータ処理が行われる場合があります。なお、通常のメールでクレジットカード番号等の完全な決済情報を送信しないようご注意ください。',
        ],
      },
      {
        id: 'terms-liability',
        heading: '14. 責任の制限',
        paragraphs: [
          '法令で認められる最大限の範囲において、当サークルは、合理的に予見できない損害、当サークルの契約違反に直接起因しない損害、またはお客様の本規約違反によって生じた間接的・派生的損害について責任を負いません。個別の注文に関して当サークルが負う契約上の責任は、原則としてお客様が対象商品について実際にお支払いになった金額を上限とします。',
          'ただし、詐欺や故意の不法行為、ならびに適用される消費者保護法上契約によって排除・制限できない権利については、本規約のいかなる規定も責任を排除・制限するものではありません。',
        ],
      },
      {
        id: 'terms-general',
        heading: '15. 一般条項',
        paragraphs: [
          '本規約の一部が無効または執行不能と判断された場合でも、残りの規定は引き続き完全に効力を有します。当サークルが権利を直ちに行使しなかった場合でも、当該権利の放棄を意味するものではありません。運営・サービス内容・法令対応のため本規約を改定することがあり、改定版は更新日を付して本ページに掲載いたします（既に成立したご注文の権利を遡及的に制限することはありません）。',
        ],
      },
      {
        id: 'terms-law',
        heading: '16. 準拠法および管轄裁判所',
        paragraphs: [
          '本規約および当サークルとの取引は、香港特別行政区の法令に準拠します。関連する紛争については香港の裁判所を非専属的合意管轄裁判所としますが、お客様の居住地において強行法規としての消費者保護法が適用される場合、その権利は本規約によって損なわれません。',
        ],
      },
      {
        id: 'terms-contact',
        heading: '17. お問い合わせ',
        paragraphs: ['ご注文、本規約またはグッズに関するご質問は、下記メールアドレスまでご連絡ください：'],
        email: 'masterdlnm2025@gmail.com',
      },
    ],
  },
};

export function getTermsCopy(locale: Locale = 'zh'): TermsDocument {
  return termsCopyByLocale[locale] ?? termsCopyByLocale.zh;
}
