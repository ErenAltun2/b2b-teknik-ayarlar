// Eski Teknik Ayarlar sayfasındaki (platform.b2bstore.com/DealerSystemSetting) kontrolleri listeler.
//
// Kullanım: sayfa açıkken F12 → Console → bu dosyanın içeriğini yapıştır → Enter.
// Script sadece okur; sayfada hiçbir şeyi değiştirmez ve kaydetmez.
//
// Çıktı: her kontrol için id, veritabanı kolon adı, türü, etiketi ve (açılır listelerde)
// "değer=etiket" biçiminde seçenekleri. Bitwise listelerde değerler bitlerin kendisidir.
// Bu liste, kolon tipleriyle (sema.csv) birlikte tools/build_catalog.py'ye girdi olarak kullanıldı.

const ONEK = 'ctl00_PageContent_';  // ASP.NET WebForms'un kontrollere verdiği önek

const kontroller = [...document.querySelectorAll(`[id^="${ONEK}"]`)]
  .filter(el => ['SELECT', 'INPUT', 'TEXTAREA'].includes(el.tagName) && el.type !== 'hidden')
  .map(el => {
    const id = el.id.replace(ONEK, '');                          // ör. ddlParameterStock
    const kolon = id.replace(/^(ddl|dd|txt|Txt|chk|img)/, '');   // ör. ParameterStock
    const etiket = el.closest('.form-group, tr, div')
                     ?.querySelector('label')?.innerText.trim() ?? '';
    const secenekler = el.tagName === 'SELECT'
      ? [...el.options].map(o => `${o.value}=${o.text.trim()}`).join(' | ')
      : '';
    return { id, kolon, tur: el.tagName.toLowerCase(), etiket, secenekler };
  });

console.table(kontroller);                    // tablo halinde gösterir
copy(JSON.stringify(kontroller, null, 2));    // sonucu panoya kopyalar (DevTools konsoluna özel)
