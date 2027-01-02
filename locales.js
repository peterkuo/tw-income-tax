'use strict';

const messages = {
  'zh-TW': {
    title: '台灣綜所稅股利 8.5% vs 28% 試算（2026 / 115年度）',
    skipToMain: '跳至試算表',
    appName: '台灣綜所稅股利 8.5% vs 28% 試算',
    appSub: '2026（115年度）免稅 10.1萬 · 標扣 13.6萬 · 薪扣 22.7萬 · 股利二擇一',
    langLabel: '語言',
    offlineSave: '離線版',
    offlineTitle: '下載單檔離線 HTML 版本',
    about: '關於',
    close: '關閉',
    lawBadge: '財政部 115年度（2026）：免稅額 10.1萬（70+ 15.15萬）· 標扣 13.6萬／27.2萬 · 薪扣 22.7萬 · 基本生活費 22萬 · 級距 61萬起',
    msOptimalTax: '最省應納',
    msDivSavings: '股利省稅',
    msMarginal: '邊際稅率',
    inputsHeading: '所得、股利與申報條件（115年度）',
    resetBtn: '重設',
    presetSingle1m: '單身百萬＋股利',
    presetFamily25m: '雙薪五口家庭',
    presetHighDiv: '高所得 28% 分開',
    presetTaxFree: '單身免稅門檻',
    lblTaxYear: '課稅年度（財政部公告）',
    year2026: '115年度 (2026) 新制',
    year2025: '114年度 (2025) 比較',
    hintTaxYear: '預設 115年度（2026 所得，2027年5月申報）；可切換 114年度比較省稅差異。',
    lblFiling: '申報身分',
    filingSingle: '單身申報',
    filingMarried: '夫妻合併申報',
    hintFiling: '單身標扣 13.6萬（114年 13.1萬）；夫妻合併標扣 27.2萬（114年 26.2萬）且計入配偶薪資。',
    lblSalary: '本人全年薪資所得（NT$）',
    hintSalary: '整數新台幣（0–100,000,000，不加逗號）。',
    lblSpouseSalary: '配偶全年薪資所得（NT$）',
    hintSpouseSalary: '夫妻合併申報時計入並另享薪資特別扣除額（單身自動忽略）。',
    lblDividend: '境內股利所得（NT$）',
    hintDividend: '台股／ETF 現金與股票股利總額，自動比較 8.5% 抵減與 28% 分開計稅。',
    lblDepUnder70: '未滿 70 歲扶養人數',
    hintDepUnder70: '0–10 人；每人免稅額 10.1萬（114年 9.7萬）。',
    lblDep70Plus: '年滿 70 歲扶養人數',
    hintDep70Plus: '0–10 人；每人免稅額 15.15萬（114年 14.55萬）。',
    saveToggle: '儲存在此瀏覽器',
    clearSaved: '清除儲存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: '2026 綜所稅與股利二擇一結果',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiOptimalTax: '最省方案應納稅額',
    kpiDivSavings: '股利二擇一省稅',
    kpiPlanA: '方案 A：8.5% 合併計稅',
    kpiPlanB: '方案 B：28% 分開計稅',
    breakdownHeading: '法定免稅額、扣除額與雙軌稅額明細',
    rowGrossMerged: '綜合所得總額（含股利）',
    rowExemptions: '免稅額合計',
    rowStdDed: '標準扣除額',
    rowSalaryDed: '薪資所得特別扣除額',
    rowBasicLiving: '基本生活費差額',
    rowTotalDed: '扣除額與免稅額總計',
    rowNetMerged: '方案 A 綜合所得淨額（含股利）',
    rowProgA: '方案 A 累進應納稅額',
    rowDivCredit: '方案 A 股利 8.5% 抵減（上限 8萬）',
    rowNetSep: '方案 B 綜合所得淨額（不含股利）',
    rowProgB: '方案 B 累進稅額 ＋ 28% 股利稅',
    rowRates: '適用邊際稅率 ／ 實質稅率',
    stMergedWins: '建議選擇方案 A（8.5% 合併計稅）：比 28% 分開計稅省下 {sav}。',
    stFlat28Wins: '建議選擇方案 B（28% 分開計稅）：比 8.5% 合併計稅省下 {sav}。',
    stNoDiv: '目前無股利所得，兩方案稅額相同；適用 {year} 累進級距試算。',
    stRefundTag: '（可退稅）',
    errInvalidInput: '輸入數值格式或範圍有誤，請檢查標示欄位。',
    copied: '已複製試算摘要',
    shared: '已複製工具連結',
    copyFailed: '剪貼簿受限，請從下方文字框手動複製',
    csvDone: '已匯出 CSV 試算表',
    manualCopyLabel: '剪貼簿受限 — 請手動選取並複製以下內容：',
    sourcesHeading: '法源依據（115年度 / 2026）與適用限制',
    caveatText: '本試算以財政部公告 115年度（2026）標準扣除額、個人免稅額、薪資特別扣除額、基本生活費差額及所得稅法第15條股利二擇一公式計算（可切換 114年度比較）。未含列舉扣除額、儲蓄／長照／幼兒／租金特別扣除額、海外所得及基本稅額（AMT），實際稅額請以國稅局申報系統為準。',
    aboutBody: '100% 本機離線運作的台灣 2026（115年度）綜合所得稅與股利 8.5% vs 28% 試算工具，不傳送任何財務資料至伺服器；所有數字預設不落地，僅在使用者主動勾選儲存時才寫入本機瀏覽器。',
    browserUpdates: '線上自動更新',
    checkUpdate: '檢查更新',
    fixedVersion: '此為獨立離線封裝版本，無需網路即可使用。',
    checking: '正在檢查更新…',
    latest: '已是最新版本',
    updated: '已更新，重新整理後套用',
    updateFailed: '檢查更新失敗',
    undoNotice: '已套用變更。',
    undoBtn: '復原',
    corruptNotice: '偵測到本機儲存資料損毀或格式不符，目前以預設值顯示。',
    recoverDefaults: '還原預設值',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除並重設輸入',
    clearFailedNotice: '無法清除瀏覽器儲存空間，請重試。',
    retryClear: '重試清除',
    conflictNotice: '其他分頁已更新儲存資料，請選擇載入最新資料或覆寫。',
    reloadLatest: '載入最新',
    overwriteSaved: '以此頁覆寫'
  },
  en: {
    title: 'Taiwan Tax & Dividend Optimizer (2026 / Year 115)',
    skipToMain: 'Skip to calculator',
    appName: 'Taiwan Tax & Dividend Optimizer',
    appSub: '2026 (Year 115) NT$101k Exemp · NT$136k Std · NT$227k Sal · 8.5% vs 28%',
    langLabel: 'Language',
    offlineSave: 'Offline HTML',
    offlineTitle: 'Download standalone offline HTML bundle',
    about: 'About',
    close: 'Close',
    lawBadge: 'Taiwan MOF 2026 (Year 115): Exemption NT$101k (70+ NT$151.5k) · Std NT$136k/272k · Salary NT$227k · Basic Living NT$220k · 5%–40% from NT$610k',
    msOptimalTax: 'Optimal Tax',
    msDivSavings: 'Div. Savings',
    msMarginal: 'Marginal',
    inputsHeading: 'Income, Dividends & Filing (2026)',
    resetBtn: 'Reset',
    presetSingle1m: 'Single 1M + Div',
    presetFamily25m: 'Family of 5',
    presetHighDiv: 'High Div 28%',
    presetTaxFree: 'NT$464k Floor',
    lblTaxYear: 'Tax Year (MOF Schedule)',
    year2026: '2026 (Year 115) New',
    year2025: '2025 (Year 114) Ref',
    hintTaxYear: 'Defaults to 2026 (Year 115, filed May 2027); switch to 2025 (Year 114) to compare.',
    lblFiling: 'Filing Status',
    filingSingle: 'Single',
    filingMarried: 'Married Joint',
    hintFiling: 'Single standard deduction NT$136k (2025: NT$131k); Married NT$272k (2025: NT$262k) + spouse salary.',
    lblSalary: 'Primary Annual Salary (TWD)',
    hintSalary: 'Whole NTD (0–100,000,000, ungrouped without commas).',
    lblSpouseSalary: 'Spouse Annual Salary (TWD)',
    hintSpouseSalary: 'Included with its own salary deduction when Married Joint (ignored when Single).',
    lblDividend: 'Domestic Dividends (TWD)',
    hintDividend: 'Taiwan stock/ETF dividends; automatically compares 8.5% credit vs 28% flat tax.',
    lblDepUnder70: 'Dependents Under Age 70',
    hintDepUnder70: '0–10 persons; NT$101,000 exemption each (2025: NT$97,000).',
    lblDep70Plus: 'Dependents Age 70+',
    hintDep70Plus: '0–10 persons; NT$151,500 exemption each (2025: NT$145,500).',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: '2026 Income Tax & Dividend Comparison',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiOptimalTax: 'Optimal Net Tax',
    kpiDivSavings: 'Dividend Tax Savings',
    kpiPlanA: 'Plan A: 8.5% Merged Credit',
    kpiPlanB: 'Plan B: 28% Separate Flat',
    breakdownHeading: 'Statutory Deductions & Dual-Track Tax Breakdown',
    rowGrossMerged: 'Gross Combined Income (incl. Dividends)',
    rowExemptions: 'Total Personal Exemptions',
    rowStdDed: 'Standard Deduction',
    rowSalaryDed: 'Salary Special Deduction',
    rowBasicLiving: 'Basic Living Expense Diff.',
    rowTotalDed: 'Total Exemptions & Deductions',
    rowNetMerged: 'Plan A Net Taxable Income (Merged)',
    rowProgA: 'Plan A Progressive Tax',
    rowDivCredit: 'Plan A 8.5% Dividend Credit (Cap NT$80k)',
    rowNetSep: 'Plan B Net Taxable Income (Excl. Div.)',
    rowProgB: 'Plan B Progressive + 28% Flat Dividend Tax',
    rowRates: 'Marginal Rate / Effective Tax Rate',
    stMergedWins: 'Plan A (8.5% Merged Credit) is optimal — saves {sav} vs 28% flat tax.',
    stFlat28Wins: 'Plan B (28% Separate Flat Tax) is optimal — saves {sav} vs 8.5% merged.',
    stNoDiv: 'No dividends entered; both plans equal under {year} MOF progressive brackets.',
    stRefundTag: ' (Refundable)',
    errInvalidInput: 'Invalid input format or range — check the highlighted field.',
    copied: 'Summary copied to clipboard',
    shared: 'Clean app link copied',
    copyFailed: 'Clipboard blocked — copy from the manual box below',
    csvDone: 'CSV exported',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    sourcesHeading: 'Legal Basis (2026 / Year 115) & Scope Limits',
    caveatText: 'Models Taiwan MOF 2026 (Year 115) standard deduction, personal exemptions, salary special deduction, basic living expense difference, and Income Tax Act Art. 15 dividend dual-track tax (with 2025 / Year 114 comparison). Excludes itemized deductions, special savings/tuition/preschool/LTC/rent deductions, overseas income, and AMT.',
    aboutBody: '100% client-side offline Taiwan 2026 (Year 115) individual income tax & dividend optimizer. Zero network calls; inputs are never stored unless you explicitly opt in.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    fixedVersion: 'Standalone offline HTML bundle — works without internet access.',
    checking: 'Checking for updates…',
    latest: 'Already up to date',
    updated: 'Updated — reload to apply',
    updateFailed: 'Update check failed',
    undoNotice: 'Changes applied.',
    undoBtn: 'Undo',
    corruptNotice: 'Saved browser data was corrupted; showing default values.',
    recoverDefaults: 'Recover defaults',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Failed to clear browser storage. Please retry.',
    retryClear: 'Retry clear',
    conflictNotice: 'Another tab updated saved data. Reload latest or overwrite.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite saved'
  }
};


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module === 'object' && module.exports) {
  module.exports = { messages };
}
