import { useEffect, useState } from 'react';

/**
 * A tiny translation layer, deliberately not a framework.
 *
 * The shell has one audience and two languages. English strings are the keys, so a component
 * that has not been translated yet still renders correctly, and `tests/i18n.test.mjs` keeps
 * the Turkish dictionary honest: no key may drift from a string the UI actually uses.
 *
 * The preference is local, like everything else here. The landing page and the trainings keep
 * their own language; this translates the hub, its dialogs and the shared chrome.
 */

export type Locale = 'en' | 'tr';

const STORAGE_KEY = 'grcall:locale:v1';
const CHANGE_EVENT = 'grcall:locale';

/** Keys are the English copy. `{name}` placeholders are filled by `translate`. */
const TR: Record<string, string> = {
  // Chrome
  Home: 'Ana sayfa',
  'All {count} trainings': 'Tüm {count} eğitim',
  '{done}/{total} done': '{done}/{total} tamamlandı',
  Hub: 'Merkez',
  'Training Hub': 'Eğitim Merkezi',
  Trainings: 'Eğitim',
  'Your favourites': 'Favorilerin',
  'Press {shortcut} to search from anywhere.': 'Her yerden aramak için {shortcut} tuşuna bas.',
  'All {count} GRC simulations in {categories} categories, unified under the GRCHub landing page. Pick a framework, launch it in the platform and track your progress locally in this browser.':
    'GRCHub ana sayfası altında birleşen {categories} kategoride {count} GRC simülasyonu. Bir çerçeve seç, platformda başlat ve ilerlemeni bu tarayıcıda izle.',
  'Progress is stored in this browser only — no account, no server, no cookie. Every training was built from its own upstream repository in the GRCHUB-NATION organization.':
    'İlerleme yalnızca bu tarayıcıda saklanır — hesap yok, sunucu yok, çerez yok. Her eğitim GRCHUB-NATION organizasyonundaki kendi deposundan derlendi.',
  'Reset your local progress, favourites, history and the answers saved inside trainings?':
    'Yerel ilerlemen, favorilerin, geçmişin ve eğitimlerin içinde kayıtlı yanıtlar sıfırlansın mı?',
  'Reset my progress': 'İlerlememi sıfırla',
  'Switch to English': 'İngilizceye geç',
  'Switch to Turkish': 'Türkçeye geç',
  'Training hub, {count} trainings': 'Eğitim merkezi, {count} eğitim',
  'Unknown training': 'Bilinmeyen eğitim',
  'Page not found': 'Sayfa bulunamadı',
  'Skip to content': 'İçeriğe atla',
  English: 'İngilizce',
  Turkish: 'Türkçe',
  'Interface language': 'Arayüz dili',

  // Dashboard
  'Your week': 'Haftan',
  'Continue where you left off': 'Kaldığın yerden devam et',
  'Next in the catalog': 'Katalogdaki sıradaki',
  'Nothing started yet. Pick any training below and it will appear here.':
    'Henüz başlanan bir eğitim yok. Aşağıdan birini seç, burada görünsün.',
  'Completed this week': 'Bu hafta tamamlananlar',
  'Weekly goal': 'Haftalık hedef',
  'Trainings you mark complete this week. A personal target, not a score.':
    'Bu hafta tamamladığın eğitimler. Kişisel bir hedef, bir puan değil.',
  '{remaining} to go.': '{remaining} kaldı.',
  'Goal reached — keep going if you like.': 'Hedefe ulaştın — istersen devam et.',
  Target: 'Hedef',
  'Lower weekly goal': 'Haftalık hedefi düşür',
  'Raise weekly goal': 'Haftalık hedefi yükselt',
  'Weekly goal in completions': 'Tamamlama sayısı olarak haftalık hedef',
  'Weekly goal: {done}/{total} completions': 'Haftalık hedef: {done}/{total} tamamlama',
  'Reset to {value}': '{value} değerine sıfırla',
  'Last backup {date}': 'Son yedek {date}',
  'Never backed up': 'Hiç yedek alınmadı',

  // Reviews
  'Review queue': 'Tekrar kuyruğu',
  'No reviews due. Completed trainings come back here after a day, then after three, seven, twenty-one and forty-five.':
    'Şu anda tekrar yok. Tamamlanan eğitimler bir gün sonra, ardından üç, yedi, yirmi bir ve kırk beş gün sonra buraya döner.',
  '{count} due': '{count} tekrar',
  'Mark reviewed': 'Tekrar edildi',
  'Next review {date}': 'Sonraki tekrar {date}',
  'Due today': 'Bugün tekrar',
  'Reviewed {count} time(s)': '{count} kez tekrar edildi',
  'Overdue by {days} day(s)': '{days} gün gecikti',
  'Reviews are a private reminder, not a score or a completion.':
    'Tekrarlar özel bir hatırlatmadır; puan ya da tamamlama değildir.',

  // Backup
  'Back up your record': 'Kaydını yedekle',
  'Your progress lives in this browser only. You have {count} completion(s) since the last backup.':
    'İlerlemen yalnızca bu tarayıcıda. Son yedekten bu yana {count} tamamlama var.',
  'It has been {days} days since your last backup.':
    'Son yedeğinin üzerinden {days} gün geçti.',
  'You have completed trainings but never exported a backup.':
    'Eğitimler tamamladın ama hiç yedek dışa aktarmadın.',
  'Export now': 'Şimdi dışa aktar',
  Dismiss: 'Kapat',
  'Backup exported to {filename}.': 'Yedek {filename} dosyasına aktarıldı.',
  'Keep your progress': 'İlerlemeni koru',
  'Your record lives in this browser and nowhere else, so clearing site data or moving to another computer loses it. Export writes it to a JSON file you keep — the catalog record, each training’s own saved session, your private notes, the weekly goal, and the local error log. Importing a file adds all of it to what is already here, keeps existing sessions and notes as they are, and never removes anything.':
    'Kaydın bu tarayıcıda ve başka hiçbir yerde tutulmaz; site verilerini silmek veya başka bir bilgisayara geçmek onu kaybettirir. Dışa aktarma, saklayacağın bir JSON dosyasına yazar: katalog kaydı, her eğitimin kendi kaydettiği oturum, özel notların, haftalık hedef ve yerel hata günlüğü. İçe aktarma bunların hepsini buradakilere ekler, mevcut oturum ve notlara dokunmaz ve hiçbir şeyi silmez.',
  'Export progress': 'İlerlemeyi dışa aktar',
  'Import a backup': 'Yedek içe aktar',
  'Move to another device': 'Başka bir cihaza taşı',
  'Saved {completed} completion(s), {opened} opened training(s) and your notes to {filename}. The file stays on your device.':
    '{completed} tamamlama, {opened} açılmış eğitim ve notların {filename} dosyasına kaydedildi. Dosya cihazında kalır.',

  // Learning paths
  'Learning paths': 'Öğrenme yolları',
  'Suggested routes through the catalog. Follow one in order, or pick the steps you need.':
    'Katalog içinde önerilen rotalar. Birini sırayla izle ya da ihtiyacın olan adımları seç.',
  'Start path': 'Yola başla',
  'Continue path': 'Yola devam et',
  'Path complete': 'Yol tamamlandı',
  'Print path summary': 'Yol özetini yazdır',
  'Save path offline': 'Yolu çevrimdışı kaydet',
  'Saving {count} training(s)…': '{count} eğitim kaydediliyor…',
  'Saved {count} training(s) for offline use.': '{count} eğitim çevrimdışı kullanım için kaydedildi.',
  'Could not save the whole path offline.': 'Yolun tamamı çevrimdışı kaydedilemedi.',
  'Path summary': 'Yol özeti',
  'Suggested order, not a course. Completing a path is not a qualification.':
    'Önerilen sıra, bir kurs değil. Bir yolu bitirmek nitelik değildir.',
  'First step completed': 'İlk adım tamamlandı',
  'Last step completed': 'Son adım tamamlandı',
  'Days from first to last': 'İlk ve son adım arasındaki gün',
  'Not completed': 'Tamamlanmadı',

  // Training cards and detail
  'Start training': 'Eğitimi başlat',
  Continue: 'Devam et',
  'Continue training': 'Eğitime devam et',
  Unavailable: 'Kullanılamıyor',
  'Build failed': 'Derleme başarısız',
  Done: 'Tamam',
  Started: 'Başlandı',
  'Saved work': 'Kayıtlı çalışma',
  'Finish reported': 'Bitiş bildirildi',
  Built: 'Derlendi',
  'Build date of the bundle. Not a content review date.':
    'Paketin derlenme tarihi. İçerik inceleme tarihi değildir.',
  'Details and notes for {title}': '{title} ayrıntıları ve notları',
  'Open full screen in a new tab': 'Yeni sekmede tam ekran aç',
  'Full screen': 'Tam ekran',
  Favourite: 'Favori',
  Favourited: 'Favorilerde',
  'Add to favourites': 'Favorilere ekle',
  'Remove from favourites': 'Favorilerden çıkar',
  'Details, notes and offline copy': 'Ayrıntılar, notlar ve çevrimdışı kopya',
  'Close training details': 'Eğitim ayrıntılarını kapat',
  'Part of': 'Parçası olduğu yollar',
  'Saved work section': 'Kayıtlı çalışma',
  '{count} saved value(s) from this training on this device.':
    'Bu eğitimden bu cihazda kayıtlı {count} değer var.',
  'This training has not saved any answers on this device.':
    'Bu eğitim bu cihazda henüz bir yanıt kaydetmedi.',
  'Clear saved answers': 'Kayıtlı yanıtları sil',
  'Removed {count} saved value(s).': '{count} kayıtlı değer silindi.',
  Nothing: 'Hiçbir şey',
  'Nothing was saved.': 'Kayıtlı bir şey yoktu.',
  Completion: 'Tamamlama',
  'The simulation reported a finished run.': 'Simülasyon bitmiş bir oyun bildirdi.',
  'You marked this training complete.': 'Bu eğitimi tamamlandı olarak işaretledin.',
  'Not marked complete yet.': 'Henüz tamamlandı olarak işaretlenmedi.',
  'Recorded {date}': 'Kayıt tarihi {date}',
  'Remove completion': 'Tamamlamayı kaldır',
  'Mark complete': 'Tamamlandı işaretle',
  'Print record': 'Kaydı yazdır',
  Notes: 'Notlar',
  'Saved locally': 'Yerel olarak kaydedildi',
  'Notes for {title}': '{title} notları',
  'Private notes: what to revisit, questions for the team…':
    'Özel notlar: nelere dönmeli, ekip için sorular…',
  'Delete note': 'Notu sil',
  'Note deleted.': 'Not silindi.',
  Offline: 'Çevrimdışı',
  'This training is stored on this device.': 'Bu eğitim bu cihazda saklanıyor.',
  'Not saved for offline use yet.': 'Henüz çevrimdışı kullanım için kaydedilmedi.',
  Checking: 'Kontrol ediliyor',
  'Save for offline': 'Çevrimdışı kaydet',
  'Saving…': 'Kaydediliyor…',
  'Saved {count} file(s) for offline use.': 'Çevrimdışı kullanım için {count} dosya kaydedildi.',
  'Could not save this training offline.': 'Bu eğitim çevrimdışı kaydedilemedi.',
  'Content review': 'İçerik incelemesi',
  'Not recorded.': 'Kayıtlı değil.',
  'Last reviewed {date}': 'Son inceleme {date}',
  'Reviewed {date} — older than a year, the regulation may have changed.':
    '{date} tarihinde incelendi — bir yıldan eski, mevzuat değişmiş olabilir.',
  'Estimated time': 'Tahmini süre',
  'About {minutes} min (editorial estimate, not measured).':
    'Yaklaşık {minutes} dk (editoryal tahmin, ölçüm değil).',

  // Explorer
  'Search trainings': 'Eğitim ara',
  'Sort trainings': 'Eğitimleri sırala',
  'Curated order': 'Küratör sırası',
  'A → Z': 'A → Z',
  'Recently opened': 'Son açılanlar',
  Favourites: 'Favoriler',
  'All categories ({count})': 'Tüm kategoriler ({count})',
  Status: 'Durum',
  Any: 'Hepsi',
  'In progress': 'Devam eden',
  Completed: 'Tamamlanan',
  'Not opened': 'Açılmayan',
  'Landing page terms': 'Ana sayfa terimleri',
  'Clear filters': 'Filtreleri temizle',
  '1 training': '1 eğitim',
  '{count} trainings': '{count} eğitim',
  '{count} shown': '{count} gösteriliyor',
  'in {category}': '{category} içinde',
  'No training matches those filters': 'Bu filtrelerle eşleşen eğitim yok',
  'Try a different framework name or clear the filters.':
    'Başka bir çerçeve adı dene veya filtreleri temizle.',
  'Search {count} trainings — try “GDPR”, “ISO 27001”, “risk”, “AI Act”…':
    '{count} eğitimde ara — “GDPR”, “ISO 27001”, “risk”, “AI Act” dene…',

  // Palette
  'Search all trainings…': 'Tüm eğitimlerde ara…',
  'No training matches “{query}”.': '“{query}” ile eşleşen eğitim yok.',
  'Search trainings palette': 'Eğitim ara paleti',
  '↑↓ move · ↵ open': '↑↓ gez · ↵ aç',
  '⌘K / Ctrl+K': '⌘K / Ctrl+K',
  'Note · {title}': 'Not · {title}',
  'Notes are searched too': 'Notlar da aranıyor',

  // Notes panel
  'Your notes': 'Notların',
  '{count} note(s)': '{count} not',
  'No notes yet. Open a training and write what to revisit.':
    'Henüz not yok. Bir eğitim aç ve nelere dönmen gerektiğini yaz.',
  'Search notes': 'Notlarda ara',
  'Export notes (.md)': 'Notları dışa aktar (.md)',
  'Notes exported to {filename}.': 'Notlar {filename} dosyasına aktarıldı.',
  'Open training': 'Eğitimi aç',

  // Offline library
  'Offline library': 'Çevrimdışı kütüphanesi',
  '{count} training(s) stored on this device': 'Bu cihazda {count} eğitim saklanıyor',
  'No training is stored for offline use yet. Use “Save for offline” in a training’s details.':
    'Henüz çevrimdışı kullanım için eğitim saklanmıyor. Eğitim ayrıntılarında “Çevrimdışı kaydet”i kullan.',
  Remove: 'Kaldır',
  Removing: 'Kaldırılıyor',
  Removed: 'Kaldırıldı',
  'Remove the offline copy of {title}': '{title} çevrimdışı kopyasını kaldır',
  'Removed the offline copy.': 'Çevrimdışı kopya kaldırıldı.',
  'Save for offline is unavailable in this browser.':
    'Bu tarayıcıda çevrimdışı kaydetme kullanılamıyor.',

  // Assignment
  'Assigned trainings': 'Atanan eğitimler',
  'Due {date}': 'Teslim {date}',
  'Overdue': 'Gecikmiş',
  '{done}/{total} complete': '{done}/{total} tamamlandı',
  'Export CSV': 'CSV dışa aktar',
  'Assignment exported to {filename}.': 'Atama {filename} dosyasına aktarıldı.',
  'This list is shared as a link and tracked in this browser only. It is not an enrolment or a verified record.':
    'Bu liste bağlantı olarak paylaşılır ve yalnızca bu tarayıcıda izlenir. Kayıt ya da doğrulanmış bir belge değildir.',
  'Clear assignment': 'Atamayı temizle',

  // Transfer
  'Move your record': 'Kaydını taşı',
  'Scan this code with the other device, or copy the link. It carries your progress, notes and saved sessions, and is never uploaded.':
    'Bu kodu diğer cihazla tara veya bağlantıyı kopyala. İlerlemeni, notlarını ve kaydedilmiş oturumları taşır; hiçbir yere yüklenmez.',
  'Copy link': 'Bağlantıyı kopyala',
  Copied: 'Kopyalandı',
  'Too large for a QR code ({size} KB). Use the file export instead, or copy the link.':
    'QR kodu için çok büyük ({size} KB). Dosya dışa aktarmayı kullan veya bağlantıyı kopyala.',
  'Could not build the transfer code.': 'Aktarım kodu oluşturulamadı.',
  'That file is too large to be a GRCALL progress record.':
    'Bu dosya bir GRCALL ilerleme kaydı için fazla büyük.',
  'That file could not be read.': 'Bu dosya okunamadı.',
  'The file was valid, but this browser refused to save the record. Storage may be full or blocked.':
    'Dosya geçerliydi ama tarayıcı kaydı yazmayı reddetti. Depolama dolu veya engellenmiş olabilir.',
  'That file had nothing this browser did not already have.':
    'Bu dosyada bu tarayıcıda zaten olmayan bir şey yoktu.',
  'Imported {completed} completion(s), {opened} opened training(s), {notes} note(s) and {sessions} saved session(s).':
    '{completed} tamamlama, {opened} açılmış eğitim, {notes} not ve {sessions} kayıtlı oturum içe aktarıldı.',
  'Nothing already on this device was removed.': 'Bu cihazda zaten olan hiçbir şey silinmedi.',
  'The record could not be saved; storage may be blocked.':
    'Kayıt saklanamadı; depolama engellenmiş olabilir.',
  'Import progress from this link?': 'Bu bağlantıdaki ilerleme içe aktarılsın mı?',
  'Import and merge': 'İçe aktar ve birleştir',
  'Not now': 'Şimdi değil',
  'This link adds to what is already here and never removes anything.':
    'Bu bağlantı buradakilere ekler ve hiçbir şeyi silmez.',
  'Imported {completed} completion(s), {notes} note(s) and {sessions} saved session(s).':
    '{completed} tamamlama, {notes} not ve {sessions} kayıtlı oturum içe aktarıldı.',
  'The transfer link is not valid.': 'Aktarım bağlantısı geçerli değil.',

  // Completion record
  'Completion record': 'Tamamlama kaydı',
  'Close completion record': 'Tamamlama kaydını kapat',
  Category: 'Kategori',
  'Recorded by': 'Kaydeden',
  'Marked complete by the reader': 'Okuyucu tarafından tamamlandı işaretlendi',
  'Reported finished by the simulation': 'Simülasyon tarafından bitirildi bildirildi',
  Stored: 'Saklandığı yer',
  'In this browser only': 'Yalnızca bu tarayıcıda',
  'This is a local, self-reported training record. It is not a certificate, a qualification or an assessment, and GRCALL has no accredited certification body.':
    'Bu, yerel ve kişinin kendi bildirimine dayanan bir eğitim kaydıdır. Sertifika, nitelik veya değerlendirme değildir; GRCALL’ın akredite bir sertifika kurumu yoktur.',
  Close: 'Kapat',

  // Common
  Cancel: 'Vazgeç',
  'Show details': 'Ayrıntıları göster',
};

export function dictionary(locale: Locale): Record<string, string> {
  return locale === 'tr' ? TR : {};
}

export function translate(
  locale: Locale,
  key: string,
  vars?: Record<string, string | number>
): string {
  const template = locale === 'tr' ? (TR[key] ?? key) : key;
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) =>
    vars[name] === undefined ? `{${name}}` : String(vars[name])
  );
}

export function readLocale(): Locale {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'tr' ? 'tr' : 'en';
  } catch {
    return 'en';
  }
}

export function setLocale(next: Locale): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* A blocked store only means the choice lasts for this visit. */
  }
  document.documentElement.lang = next;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function localeTag(locale: Locale): string {
  return locale === 'tr' ? 'tr-TR' : 'en-GB';
}

export interface I18n {
  locale: Locale;
  t: (key: string, vars?: Record<string, string | number>) => string;
  setLocale: (next: Locale) => void;
  localeTag: string;
}

export function useLocale(): I18n {
  const [locale, setState] = useState<Locale>(() =>
    typeof window === 'undefined' ? 'en' : readLocale()
  );

  useEffect(() => {
    const sync = () => setState(readLocale());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return {
    locale,
    t: (key, vars) => translate(locale, key, vars),
    setLocale,
    localeTag: localeTag(locale),
  };
}
