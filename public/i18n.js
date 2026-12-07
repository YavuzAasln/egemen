/* Dil desteği: Türkçe (varsayılan) ve Almanca. Arayüz metinleri STR'de, örnek verinin çevirileri DATA_I18N'de. */

const LANGS = [
  { id: 'tr', name: 'Türkçe', flag: '🇹🇷', locale: 'tr-TR' },
  { id: 'de', name: 'Deutsch', flag: '🇩🇪', locale: 'de-DE' },
];
const LANG_KEY = 'kultour-lang';

let LANG = (() => {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (LANGS.some((l) => l.id === saved)) return saved;
  } catch (e) { /* depolama kapalı */ }
  const nav = (navigator.language || 'tr').slice(0, 2).toLowerCase();
  return nav === 'de' ? 'de' : 'tr';
})();

const LOCALE = () => (LANGS.find((l) => l.id === LANG) || LANGS[0]).locale;

const STR = {
  tr: {
    'meta.title': 'Kultour · Etkinlik keşfi ve bilet devri',
    'meta.desc': 'Kultour: şehrindeki etkinlikleri keşfet, etkinlik çevresinde rota planla, gidemediğin biletini sat.',

    today: 'Bugün', tomorrow: 'Yarın', started: 'başladı',
    'cd.d': '{d} gün {h} sa', 'cd.h': '{h} sa {m} dk', min: '{m} dk',
    free: 'Ücretsiz', noPrice: 'Fiyat bilgisi yok',
    'leg.walk': '🚶 {m} dk yürüyüş', 'leg.car': '🚕 {m} dk araçla',
    'plan.beThere': 'Salonda ol', 'plan.entry': '15 dk önce giriş', 'plan.ends': 'Etkinlik biter', 'plan.exit': '10 dk çıkış payı',
    'map.aria': 'Rota haritası (şematik)', 'map.cap': 'Şematik harita · ★ etkinlik mekânı',
    sponsored: 'Sponsorlu',
    'guide.tag': 'Şehir rehberi', 'guide.first': '{loc} ilk kez misin?',
    'guide.cardP': 'Nereye gideceğini bilmiyorsan etkinlikten önce ve sonra gezilecek yerleri biz önerelim.',
    nEvents: (v) => `${v.n} etkinlik`,

    'home.heroA': '{loc} bu hafta', 'home.heroB': 'neler oluyor?',
    'home.search': 'Etkinlik, mekân veya şehir ara', 'home.all': '✨ Hepsi', 'home.forYou': 'Sana özel',
    'home.emptyB': 'Bu ilgi alanında etkinlik yok', 'home.emptyT': 'Başka bir kategori seç ya da şehrini değiştir.',
    'home.addB': 'Duyduğun bir etkinlik mi var?', 'home.addS': 'Ekle, topluluğa duyur. Her etkinlik için +{n} jeton kazan.',
    'home.soon': 'Bugün ve yarın', 'home.noSoon': 'Yakın tarihte etkinlik yok.',
    'home.guideS': 'Etkinlikten önce ve sonra nereyi gezeceğini keşfet.',
    'home.gov': 'Belediye etkinlikleri', 'home.others': 'Başka şehirler', 'home.lang': 'Dil',

    'search.title': 'Ara', 'search.ph': 'Şehir, etkinlik veya mekân ara', 'search.allCities': '🇹🇷 Tüm şehirler',
    'search.allDays': 'Tümü', 'search.allCats': 'Tüm türler', 'search.allDates': 'Tüm tarihler',
    'search.emptyB': 'Bu aramada etkinlik bulunamadı', 'search.emptyT': 'Tarihi ya da şehri değiştirmeyi dene.', 'search.clear': 'Filtreleri temizle',

    'ev.notFound': 'Etkinlik bulunamadı.', back: 'Geri',
    'ev.tabInfo': 'Detay', 'ev.tabExplore': 'Çevre &amp; Rota', 'ev.tabTickets': 'Biletler',
    'cta.myTicket': 'Biletimi gör', 'cta.sell': 'Bileti sat', 'cta.entry': 'Katılım', 'cta.official': 'Resmî bilet', 'cta.reserve': 'Yerimi ayır', 'cta.buy': 'Bilet al',
    'info.about': 'Etkinlik hakkında', 'info.org': 'Düzenleyen', 'info.src': 'Kaynak', 'info.dur': 'Süre', 'info.hours': '~{h} saat', 'info.price': 'Fiyat', 'info.seats': 'Kalan kontenjan',
    'info.exploreB': 'Etkinlikten önce ve sonra ne yapılır?', 'info.exploreS': 'Mekâna {km} · {leg}. Rota hazırla.',
    'info.resaleB': (v) => `${v.n} devredilen bilet var`, 'info.resaleT': 'En düşük fiyat {p}. Biletler sekmesinden gör.',

    'exp.arrive': 'varış', 'exp.end': 'bitiş', 'exp.openMap': 'Haritada aç',
    'exp.leave': 'Yola çık', 'exp.event': 'Etkinlik', 'exp.tourDur': 'Gezi süresi', 'exp.routeEnds': 'Rota biter',
    'exp.locB': 'Konumundan etkinlik mekânına {km}',
    'exp.locS': '🚶 {w} dk yürüyüş · 🚕 ~{c} dk araçla. Uzaksa erken çıkıp çevreyi keşfetmeni öneririz.',
    'exp.before': 'Etkinlikten önce', 'exp.after': 'Etkinlikten sonra', 'exp.hours': '{h} saatim var',
    'exp.noStops': 'Bu saat aralığında açık ve yakın bir durak bulunamadı. Süreyi uzatmayı ya da önce/sonra seçimini değiştirmeyi dene.',
    'exp.yandex': 'Yandex Go ile git',
    'exp.note': "Duraklar etkinlik mekânına yakınlığa göre seçilir. Kultour rotayı planlar, ulaşım için Google Maps ve Yandex Go'ya yönlendirir.",

    'tk.official': 'Resmî satış', 'tk.quota': '{n} kontenjan', 'tk.reserve': 'Ayır', 'tk.buy': 'Al',
    'tk.yours': 'Senin ilanın', 'tk.verified': 'Kultour doğrulamalı bilet', 'tk.listed': 'İlanda',
    'tk.resaleH': 'Devredilen biletler', 'tk.noResaleB': 'Şu an devredilen bilet yok', 'tk.noResaleT': 'Resmî satıştan alabilirsin.',
    'tk.note': "Gidemeyenlerin biletleri Kultour'da ikinci el olarak satılır. Her bilet organizatör sistemiyle doğrulanır; sahte bilet riski yoktur.",

    'guide.p': '{blurb} Etkinliğe gitmeden önce ya da sonra bu duraklara uğrayabilirsin.',
    'guide.mustSee': 'Mutlaka gör', 'guide.nPlaces': '{n} yer', 'guide.walk': 'İlk 4 durak için yürüyüş rotası', 'guide.upcoming': 'Yaklaşan etkinlikler',

    'prof.toEvent': 'Etkinliğe {cd}', 'prof.started': 'Etkinlik başladı', 'prof.detail': 'Detay',
    'prof.listedAt': 'İlanda · {p}', 'prof.unlist': 'İlanı kaldır', 'prof.soldFor': 'Satıldı · {p} nakit', 'prof.used': 'Kullanıldı',
    'prof.emptyUp': ['Yaklaşan biletin yok', 'Etkinliklere göz atıp bilet alabilirsin.'],
    'prof.emptyOn': ['Satışta biletin yok', 'Gidemediğin bir bileti buradan satışa çıkarabilirsin.'],
    'prof.emptyPast': ['Geçmiş bilet yok', 'Kullanılan ve satılan biletlerin burada görünür.'],
    'prof.added': '{city} · {n} etkinlik ekledi',
    'prof.cash': 'Nakit bakiye', 'prof.cashNote': "Bilet satışlarından; IBAN'a çekilebilir", 'prof.withdraw': 'Hesabıma aktar',
    'prof.jeton': 'Jeton', 'prof.jetonNote': '= {p} uygulama içi harcama', 'prof.earn': '+ Jeton kazan',
    'prof.myTickets': 'Biletlerim', 'prof.active': '{n} aktif',
    'prof.segUp': 'Yaklaşan', 'prof.segOn': 'Satışta', 'prof.segPast': 'Geçmiş',
    'prof.account': 'Hesap', 'prof.addEvent': 'Etkinlik ekle', 'prof.myCity': 'Şehrim', 'prof.notifs': 'Bildirimler', 'prof.lang': 'Dil', 'prof.reset': 'Demo verisini sıfırla',

    'tkd.notFound': 'Bilet bulunamadı.',
    'tkd.countdown': 'Etkinliğe <b>{cd}</b> kaldı. Gidemeyeceksen biletin boşa gitmesin, şimdi sat.',
    'tkd.explore': 'Çevreni keşfet', 'tkd.directions': 'Yol tarifi',
    'tkd.listed': 'Biletin <b>{p}</b> fiyatla ilanda. Alıcı bulununca <b>{n}</b> nakit olarak bakiyene geçer.',
    'tkd.soldG': 'Kultour biletini garantili aldı', 'tkd.soldM': 'Biletin bir alıcıya devredildi', 'tkd.added': '<b>{p}</b> nakit bakiyene eklendi.',
    'tkd.done': 'Bu etkinlik tamamlandı.', 'tkd.transferred': 'Devredildi',
    'tkd.date': 'Tarih', 'tkd.time': 'Saat', 'tkd.seat': 'Koltuk / Yer', 'tkd.gate': 'Giriş',

    'city.h': 'Şehrini seç', 'city.lead': 'Etkinlikler ve rotalar seçtiğin şehre göre hazırlanır.', 'city.loc': 'Konumumu kullan',
    'lang.h': 'Dil seç', 'lang.lead': 'Uygulamanın dilini değiştir. Seçimin bu cihazda hatırlanır.',

    'add.h': 'Etkinlik ekle', 'add.lead': 'Duyduğun bir etkinliği topluluğa ekle. Onaylanınca <b>+{n} jeton</b> kazanırsın.',
    'add.reward': 'Jeton uygulama içinde harcanır (1 jeton = ₺1). Bilet satışından kazandığın para ise nakit gelir.',
    'add.title': 'Etkinlik adı', 'add.titlePh': 'Örn. Sokak Festivali', 'add.cat': 'Kategori', 'add.city': 'Şehir', 'add.date': 'Tarih',
    'add.time': 'Saat', 'add.price': 'Fiyat (₺)', 'add.pricePh': 'Ücretsizse 0', 'add.venue': 'Mekân', 'add.venuePh': 'Örn. Kent Meydanı',
    'add.btn': 'Ekle ve +{n} jeton kazan',

    'sell.h': 'Bileti sat', 'sell.face': 'Bilet bedeli {p}',
    'sell.listB': 'İlan ver, alıcı bul', 'sell.listTag': 'En yüksek kazanç', 'sell.listP': "Biletin Kultour'da ilana çıkar, etkinliği arayan biri satın alır.",
    'sell.price': 'Satış fiyatı', 'sell.comm': 'Kultour komisyonu (%{n})', 'sell.net': 'Sana kalan',
    'sell.nowB': "Kultour'a hemen sat", 'sell.nowTag': 'Garantili', 'sell.nowP': 'Alıcı beklemeden Kultour biletini satın alır. Etkinliğe 2 saat kalana kadar açıktır.',
    'sell.cashNote': 'Satıştan kazandığın para jeton değil, <b>nakit</b> olarak bakiyene geçer.',
    'sell.listBtn': 'İlana çıkar · sana {p} kalır', 'sell.nowBtn': "Kultour'a sat · {p} nakit",

    'buy.readyH': 'Biletin hazır', 'buy.readyP': "{t} biletin Biletlerim'e eklendi.", 'buy.show': 'Biletimi göster',
    'buy.resaleH': 'Devredilen bileti al', 'buy.h': 'Bilet al', 'buy.seller': 'Satıcı: {s} · Kultour doğrulamalı',
    'buy.ticket': 'Bilet', 'buy.jetonUse': 'Jeton kullanımı', 'buy.toPay': 'Ödenecek',
    'buy.useJ': 'Jeton kullan', 'buy.balJ': '{n} jeton bakiyen var', 'buy.card': 'Kayıtlı kart',
    'buy.pay': '{p} öde ve bileti al', 'buy.get': 'Bileti al',

    'tr.h': 'Ulaşım seç', 'tr.lead': '{v} için rotayı tercih ettiğin uygulamada aç.',
    'tr.yandex': 'Yandex Go · taksi', 'tr.yandexS': 'Varış noktası hazır olarak açılır',
    'tr.car': 'Google Maps · araç', 'tr.carS': 'Anlık trafikle en hızlı yol',
    'tr.transit': 'Google Maps · toplu taşıma', 'tr.transitS': 'Otobüs ve tramvay saatleriyle',
    'tr.walk': 'Google Maps · yürüyüş', 'tr.walkS': 'Yakınsa en keyifli seçenek',
    'tr.note': "Mobil uygulamada bu seçimler Yandex Go ve Google Maps'e varış noktasıyla birlikte devredilir.",

    'tab.home': 'Ana Sayfa', 'tab.search': 'Ara', 'tab.profile': 'Profil',

    'n.soldH': 'Biletin satıldı 🎉', 'n.soldMarket': '{t}: {p} nakit bakiyene eklendi.', 'n.soldG': 'Kultour biletini aldı. {p} nakit bakiyene eklendi.',
    'n.bellH': 'Bildirimler açık', 'n.bellB': 'Yakınında yeni etkinlik olunca haber veririz.',
    'n.noBalH': 'Bakiye yok', 'n.noBalB': 'Bir bilet sattığında nakit bakiyen burada görünür.',
    'n.wdH': 'Transfer talimatı alındı', 'n.wdB': '{p} IBAN hesabına aktarılacak.',
    'n.locH': 'Konumun bulundu', 'n.locB': "Eskişehir'desin. Etkinlikleri buna göre getirdik.",
    'n.addH': '+{n} jeton kazandın', 'n.addB': '"{t}" topluluk etkinliği olarak yayında.',
    'n.listH': 'İlanın yayında', 'n.listB': '{t} için {p} fiyatla alıcı aranıyor.',
    'n.unlistH': 'İlan kaldırıldı', 'n.unlistB': 'Biletin yine sende, etkinliğe gidebilirsin.',
    'n.reservedH': 'Yerin ayrıldı', 'n.reservedB': "{t} bileti Biletlerim'e eklendi.",
    'n.resetH': 'Demo sıfırlandı', 'n.resetB': 'Tüm bilet ve bakiyeler başlangıç durumunda.',
    'n.langH': 'Dil: Türkçe', 'n.langB': 'Uygulama artık Türkçe.',

    'ue.org': 'Deniz K. (topluluk)', 'ue.desc': 'Topluluk üyesi tarafından eklendi. Detaylar organizatörden doğrulanıyor.',
    'seat.free': 'Serbest giriş', 'seat.table': 'Masa {n}', 'seat.gate': 'Kapı {n}', 'seat.workshop': 'Atölye girişi',
  },

  de: {
    'meta.title': 'Kultour · Veranstaltungen entdecken und Tickets weitergeben',
    'meta.desc': 'Kultour: Entdecke Veranstaltungen in deiner Stadt, plane Routen rund um die Veranstaltung und verkaufe Tickets, die du nicht nutzen kannst.',

    today: 'Heute', tomorrow: 'Morgen', started: 'hat begonnen',
    'cd.d': '{d} T. {h} Std.', 'cd.h': '{h} Std. {m} Min.', min: '{m} Min.',
    free: 'Kostenlos', noPrice: 'Kein Preis angegeben',
    'leg.walk': '🚶 {m} Min. zu Fuß', 'leg.car': '🚕 {m} Min. mit dem Auto',
    'plan.beThere': 'Vor Ort sein', 'plan.entry': 'Einlass 15 Min. vorher', 'plan.ends': 'Veranstaltung endet', 'plan.exit': '10 Min. Puffer zum Rausgehen',
    'map.aria': 'Routenkarte (schematisch)', 'map.cap': 'Schematische Karte · ★ Veranstaltungsort',
    sponsored: 'Gesponsert',
    'guide.tag': 'Stadtführer', 'guide.first': 'Zum ersten Mal in {name}?',
    'guide.cardP': 'Du weißt nicht, wohin? Wir schlagen dir Orte für vor und nach der Veranstaltung vor.',
    nEvents: (v) => `${v.n} ${v.n === 1 ? 'Veranstaltung' : 'Veranstaltungen'}`,

    'home.heroA': 'Was ist diese Woche', 'home.heroB': 'in {name} los?',
    'home.search': 'Veranstaltung, Ort oder Stadt suchen', 'home.all': '✨ Alle', 'home.forYou': 'Für dich',
    'home.emptyB': 'Keine Veranstaltungen in dieser Kategorie', 'home.emptyT': 'Wähle eine andere Kategorie oder wechsle die Stadt.',
    'home.addB': 'Kennst du eine Veranstaltung?', 'home.addS': 'Füge sie hinzu und teile sie mit der Community. +{n} Jetons pro Veranstaltung.',
    'home.soon': 'Heute und morgen', 'home.noSoon': 'Demnächst keine Veranstaltungen.',
    'home.guideS': 'Entdecke, was du vor und nach der Veranstaltung besuchen kannst.',
    'home.gov': 'Veranstaltungen der Stadt', 'home.others': 'Andere Städte', 'home.lang': 'Sprache',

    'search.title': 'Suche', 'search.ph': 'Stadt, Veranstaltung oder Ort suchen', 'search.allCities': '🇹🇷 Alle Städte',
    'search.allDays': 'Alle', 'search.allCats': 'Alle Kategorien', 'search.allDates': 'Alle Termine',
    'search.emptyB': 'Keine Veranstaltungen gefunden', 'search.emptyT': 'Versuch es mit einem anderen Datum oder einer anderen Stadt.', 'search.clear': 'Filter zurücksetzen',

    'ev.notFound': 'Veranstaltung nicht gefunden.', back: 'Zurück',
    'ev.tabInfo': 'Details', 'ev.tabExplore': 'Umgebung &amp; Route', 'ev.tabTickets': 'Tickets',
    'cta.myTicket': 'Mein Ticket', 'cta.sell': 'Ticket verkaufen', 'cta.entry': 'Teilnahme', 'cta.official': 'Offizielles Ticket', 'cta.reserve': 'Platz reservieren', 'cta.buy': 'Ticket kaufen',
    'info.about': 'Über die Veranstaltung', 'info.org': 'Veranstalter', 'info.src': 'Quelle', 'info.dur': 'Dauer', 'info.hours': '~{h} Std.', 'info.price': 'Preis', 'info.seats': 'Freie Plätze',
    'info.exploreB': 'Was tun vor und nach der Veranstaltung?', 'info.exploreS': '{km} bis zum Veranstaltungsort · {leg}. Route planen.',
    'info.resaleB': (v) => (v.n === 1 ? '1 weiterverkauftes Ticket' : `${v.n} weiterverkaufte Tickets`), 'info.resaleT': 'Ab {p}. Im Tab „Tickets“ ansehen.',

    'exp.arrive': 'Ankunft', 'exp.end': 'Ende', 'exp.openMap': 'Auf Karte öffnen',
    'exp.leave': 'Losgehen', 'exp.event': 'Beginn', 'exp.tourDur': 'Tourdauer', 'exp.routeEnds': 'Route endet',
    'exp.locB': '{km} von deinem Standort zum Veranstaltungsort',
    'exp.locS': '🚶 {w} Min. zu Fuß · 🚕 ~{c} Min. mit dem Auto. Ist es weit, brich früher auf und erkunde die Umgebung.',
    'exp.before': 'Vor der Veranstaltung', 'exp.after': 'Nach der Veranstaltung', 'exp.hours': 'Ich habe {h} Std.',
    'exp.noStops': 'In diesem Zeitraum gibt es keinen geöffneten Stopp in der Nähe. Verlängere die Zeit oder wechsle zwischen vorher und nachher.',
    'exp.yandex': 'Mit Yandex Go fahren',
    'exp.note': 'Die Stopps werden nach Nähe zum Veranstaltungsort ausgewählt. Kultour plant die Route und leitet dich für die Anfahrt zu Google Maps und Yandex Go weiter.',

    'tk.official': 'Offizieller Verkauf', 'tk.quota': '{n} Plätze', 'tk.reserve': 'Reservieren', 'tk.buy': 'Kaufen',
    'tk.yours': 'Dein Angebot', 'tk.verified': 'Von Kultour verifiziertes Ticket', 'tk.listed': 'Angeboten',
    'tk.resaleH': 'Weiterverkaufte Tickets', 'tk.noResaleB': 'Derzeit keine weiterverkauften Tickets', 'tk.noResaleT': 'Du kannst im offiziellen Verkauf kaufen.',
    'tk.note': 'Tickets von Leuten, die nicht hingehen können, werden bei Kultour weiterverkauft. Jedes Ticket wird über das System des Veranstalters geprüft – kein Risiko gefälschter Tickets.',

    'guide.p': '{blurb} Vor oder nach der Veranstaltung kannst du an diesen Orten vorbeischauen.',
    'guide.mustSee': 'Unbedingt sehen', 'guide.nPlaces': '{n} Orte', 'guide.walk': 'Fußroute für die ersten 4 Stopps', 'guide.upcoming': 'Kommende Veranstaltungen',

    'prof.toEvent': 'Noch {cd}', 'prof.started': 'Veranstaltung hat begonnen', 'prof.detail': 'Details',
    'prof.listedAt': 'Angeboten · {p}', 'prof.unlist': 'Angebot entfernen', 'prof.soldFor': 'Verkauft · {p} Guthaben', 'prof.used': 'Verwendet',
    'prof.emptyUp': ['Keine anstehenden Tickets', 'Stöbere in den Veranstaltungen und kauf dir ein Ticket.'],
    'prof.emptyOn': ['Keine Tickets im Verkauf', 'Ein Ticket, das du nicht nutzen kannst, kannst du hier verkaufen.'],
    'prof.emptyPast': ['Keine vergangenen Tickets', 'Verwendete und verkaufte Tickets erscheinen hier.'],
    'prof.added': '{city} · {n} Veranstaltungen hinzugefügt',
    'prof.cash': 'Guthaben', 'prof.cashNote': 'Aus Ticketverkäufen; per IBAN auszahlbar', 'prof.withdraw': 'Auf mein Konto',
    'prof.jeton': 'Jetons', 'prof.jetonNote': '= {p} zum Ausgeben in der App', 'prof.earn': '+ Jetons verdienen',
    'prof.myTickets': 'Meine Tickets', 'prof.active': '{n} aktiv',
    'prof.segUp': 'Anstehend', 'prof.segOn': 'Im Verkauf', 'prof.segPast': 'Vergangen',
    'prof.account': 'Konto', 'prof.addEvent': 'Veranstaltung hinzufügen', 'prof.myCity': 'Meine Stadt', 'prof.notifs': 'Benachrichtigungen', 'prof.lang': 'Sprache', 'prof.reset': 'Demodaten zurücksetzen',

    'tkd.notFound': 'Ticket nicht gefunden.',
    'tkd.countdown': 'Noch <b>{cd}</b> bis zur Veranstaltung. Du kannst nicht hin? Lass dein Ticket nicht verfallen – verkauf es jetzt.',
    'tkd.explore': 'Umgebung entdecken', 'tkd.directions': 'Wegbeschreibung',
    'tkd.listed': 'Dein Ticket ist für <b>{p}</b> angeboten. Sobald es verkauft ist, werden dir <b>{n}</b> als Guthaben gutgeschrieben.',
    'tkd.soldG': 'Kultour hat dein Ticket garantiert gekauft', 'tkd.soldM': 'Dein Ticket wurde an einen Käufer übertragen', 'tkd.added': '<b>{p}</b> wurden deinem Guthaben gutgeschrieben.',
    'tkd.done': 'Diese Veranstaltung ist vorbei.', 'tkd.transferred': 'Übertragen',
    'tkd.date': 'Datum', 'tkd.time': 'Uhrzeit', 'tkd.seat': 'Sitz / Platz', 'tkd.gate': 'Eingang',

    'city.h': 'Stadt wählen', 'city.lead': 'Veranstaltungen und Routen richten sich nach der gewählten Stadt.', 'city.loc': 'Meinen Standort verwenden',
    'lang.h': 'Sprache wählen', 'lang.lead': 'Ändere die Sprache der App. Deine Wahl wird auf diesem Gerät gespeichert.',

    'add.h': 'Veranstaltung hinzufügen', 'add.lead': 'Füge eine Veranstaltung für die Community hinzu. Nach der Freigabe bekommst du <b>+{n} Jetons</b>.',
    'add.reward': 'Jetons gibst du in der App aus (1 Jeton = ₺1). Geld aus Ticketverkäufen bekommst du dagegen als echtes Guthaben.',
    'add.title': 'Name der Veranstaltung', 'add.titlePh': 'z. B. Straßenfest', 'add.cat': 'Kategorie', 'add.city': 'Stadt', 'add.date': 'Datum',
    'add.time': 'Uhrzeit', 'add.price': 'Preis (₺)', 'add.pricePh': '0, wenn kostenlos', 'add.venue': 'Ort', 'add.venuePh': 'z. B. Stadtplatz',
    'add.btn': 'Hinzufügen und +{n} Jetons verdienen',

    'sell.h': 'Ticket verkaufen', 'sell.face': 'Ticketpreis {p}',
    'sell.listB': 'Anbieten, Käufer finden', 'sell.listTag': 'Höchster Erlös', 'sell.listP': 'Dein Ticket wird bei Kultour angeboten; jemand, der die Veranstaltung sucht, kauft es.',
    'sell.price': 'Verkaufspreis', 'sell.comm': 'Kultour-Provision ({n} %)', 'sell.net': 'Du erhältst',
    'sell.nowB': 'Sofort an Kultour verkaufen', 'sell.nowTag': 'Garantiert', 'sell.nowP': 'Kultour kauft dein Ticket ohne Wartezeit. Möglich bis 2 Stunden vor Beginn.',
    'sell.cashNote': 'Der Erlös wird dir nicht als Jetons, sondern als <b>echtes Guthaben</b> gutgeschrieben.',
    'sell.listBtn': 'Anbieten · du erhältst {p}', 'sell.nowBtn': 'An Kultour verkaufen · {p}',

    'buy.readyH': 'Dein Ticket ist bereit', 'buy.readyP': 'Dein Ticket für {t} ist jetzt unter „Meine Tickets“.', 'buy.show': 'Ticket anzeigen',
    'buy.resaleH': 'Weiterverkauftes Ticket kaufen', 'buy.h': 'Ticket kaufen', 'buy.seller': 'Verkäufer: {s} · von Kultour verifiziert',
    'buy.ticket': 'Ticket', 'buy.jetonUse': 'Eingesetzte Jetons', 'buy.toPay': 'Zu zahlen',
    'buy.useJ': 'Jetons einsetzen', 'buy.balJ': 'Du hast {n} Jetons', 'buy.card': 'Gespeicherte Karte',
    'buy.pay': '{p} zahlen und Ticket kaufen', 'buy.get': 'Ticket holen',

    'tr.h': 'Anfahrt wählen', 'tr.lead': 'Öffne die Route zu {v} in der App deiner Wahl.',
    'tr.yandex': 'Yandex Go · Taxi', 'tr.yandexS': 'Öffnet mit eingetragenem Ziel',
    'tr.car': 'Google Maps · Auto', 'tr.carS': 'Schnellste Route mit aktuellem Verkehr',
    'tr.transit': 'Google Maps · ÖPNV', 'tr.transitS': 'Mit Bus- und Straßenbahnzeiten',
    'tr.walk': 'Google Maps · zu Fuß', 'tr.walkS': 'Bei kurzer Strecke die schönste Wahl',
    'tr.note': 'In der mobilen App werden diese Optionen samt Ziel an Yandex Go und Google Maps übergeben.',

    'tab.home': 'Start', 'tab.search': 'Suche', 'tab.profile': 'Profil',

    'n.soldH': 'Ticket verkauft 🎉', 'n.soldMarket': '{t}: {p} wurden deinem Guthaben gutgeschrieben.', 'n.soldG': 'Kultour hat dein Ticket gekauft. {p} wurden deinem Guthaben gutgeschrieben.',
    'n.bellH': 'Benachrichtigungen aktiv', 'n.bellB': 'Wir melden uns, wenn es in deiner Nähe neue Veranstaltungen gibt.',
    'n.noBalH': 'Kein Guthaben', 'n.noBalB': 'Sobald du ein Ticket verkaufst, erscheint dein Guthaben hier.',
    'n.wdH': 'Überweisung beauftragt', 'n.wdB': '{p} werden auf dein IBAN-Konto überwiesen.',
    'n.locH': 'Standort gefunden', 'n.locB': 'Du bist in Eskişehir. Wir zeigen dir die passenden Veranstaltungen.',
    'n.addH': '+{n} Jetons verdient', 'n.addB': '„{t}“ ist jetzt als Community-Veranstaltung online.',
    'n.listH': 'Dein Angebot ist online', 'n.listB': 'Für {t} wird ein Käufer zu {p} gesucht.',
    'n.unlistH': 'Angebot entfernt', 'n.unlistB': 'Das Ticket gehört wieder dir – viel Spaß bei der Veranstaltung.',
    'n.reservedH': 'Platz reserviert', 'n.reservedB': 'Dein Ticket für {t} ist jetzt unter „Meine Tickets“.',
    'n.resetH': 'Demo zurückgesetzt', 'n.resetB': 'Alle Tickets und Guthaben sind auf dem Ausgangsstand.',
    'n.langH': 'Sprache: Deutsch', 'n.langB': 'Die App ist jetzt auf Deutsch.',

    'ue.org': 'Deniz K. (Community)', 'ue.desc': 'Von einem Community-Mitglied hinzugefügt. Die Details werden beim Veranstalter geprüft.',
    'seat.free': 'Freie Platzwahl', 'seat.table': 'Tisch {n}', 'seat.gate': 'Eingang {n}', 'seat.workshop': 'Werkstatteingang',
  },
};

/* Örnek verinin çevirileri. Mekân ve organizatör özel adları çoğunlukla olduğu gibi kalır. */
const DATA_I18N = {
  de: {
    cats: { konser: 'Konzert', tiyatro: 'Theater', sinema: 'Kino', workshop: 'Workshop', sergi: 'Ausstellung' },
    src: { belediye: 'Stadt', organizator: 'Veranstalter', topluluk: 'Community' },
    cities: {
      eskisehir: { blurb: 'Das Porsuk-Ufer, die Gassen von Odunpazarı und studentische Energie.' },
      istanbul: { blurb: 'Zwei Kontinente, ein Programm ohne Ende. Wir sagen dir, wo du anfängst.' },
      ankara: { blurb: 'Museen, Parks und Bühnen rund um den Campus.' },
      izmir: { blurb: 'Kordon, Kemeraltı und Open-Air-Bühnen.' },
      bursa: { blurb: 'Seide, Karawansereien und Basarkultur – alles fußläufig erreichbar.' },
    },
    places: {
      'p-es1': { name: 'Odunpazarı-Häuser', desc: 'Spaziergang zwischen Holzhäusern aus osmanischer Zeit.' },
      'p-es2': { name: 'Odunpazarı Modern Museum', desc: 'Zeitgenössische Kunst in einem ikonischen Bau mit Holzfassade.' },
      'p-es3': { name: 'Yılmaz-Büyükerşen-Wachsfigurenmuseum', desc: 'Ein kurzer, unterhaltsamer Abstecher zu Wachsfiguren.' },
      'p-es4': { name: 'Atlıhan-Basar', desc: 'Meerschaum und Kunsthandwerk; ein historischer Han für eine Tasse Tee.' },
      'p-es5': { name: 'Porsuk-Fluss und Inseln', desc: 'Spaziergang am Flussufer, Gondelfahrt und Tee.' },
      'p-es6': { name: 'Haller-Viertel: Çibörek-Pause', desc: 'Eskişehirs Spezialitäten: Çibörek und Met-Helva.' },
      'p-es7': { name: 'Sazova Wissenschafts-, Kunst- und Kulturpark', desc: 'Märchenhafte Bauten, ein See und viel Grün.' },
      'p-is1': { name: 'Galataturm', desc: 'Rundumblick über die ganze Stadt.' },
      'p-is2': { name: 'Kaffeepause in Karaköy', desc: 'Third-Wave-Cafés in engen Gassen.' },
      'p-is3': { desc: 'Ausstellungen, Bibliothek und ein historisches Bankgebäude.' },
      'p-is4': { name: 'Maçka-Demokratiepark', desc: 'Ein ruhiger Spaziergang abseits der Menge.' },
      'p-is5': { name: 'Uferpromenade Moda', desc: 'Tee am Meer bei Sonnenuntergang.' },
      'p-is6': { name: 'Markt von Kadıköy', desc: 'Fischhändler, Eingelegtes und Streetfood.' },
      'p-an1': { name: 'Museum für Anatolische Zivilisationen', desc: 'Anatolische Geschichte von den Hethitern bis zu den Phrygern.' },
      'p-an2': { name: 'Zitadelle Ankara und Hisarpark', desc: 'Die Altstadt und ein weiter Ausblick.' },
      'p-an3': { name: 'Kuğulu-Park', desc: 'Eine kleine Auszeit mitten in Çankaya.' },
      'p-an4': { name: 'Kaffee in der Tunalı Hekimoğlu', desc: 'Cafés, Buchläden und Straßenmusiker.' },
      'p-an5': { name: 'Gençlik-Park', desc: 'Spaziergang rund um den Teich und Vergnügungspark.' },
      'p-an6': { desc: 'Museum und Mausoleum – plane genug Zeit ein.' },
      'p-iz1': { name: 'Kemeraltı-Basar', desc: 'Kaffee, Scherbet und Gewürze im historischen Basar.' },
      'p-iz2': { name: 'Uhrturm von Konak', desc: 'Wahrzeichen der Stadt, ideal für ein Foto.' },
      'p-iz3': { name: 'Spaziergang am Kordon', desc: 'Am Meer entlang spazieren und ein Eis essen.' },
      'p-iz4': { desc: 'Eine große Grünfläche mitten in der Stadt.' },
      'p-iz5': { name: 'Agora-Freilichtmuseum', desc: 'Säulenhallen aus dem antiken Smyrna.' },
      'p-iz6': { name: 'Alsancak: Boyoz- und Gevrek-Pause', desc: 'Boyoz, der Frühstücksklassiker aus İzmir.' },
      'p-bu1': { name: 'Große Moschee (Ulu Cami)', desc: 'Das größte Beispiel seldschukischer Architektur in Bursa.' },
      'p-bu2': { name: 'Koza Han und Seidenbasar', desc: 'Seidenwaren und Tee im Innenhof.' },
      'p-bu3': { name: 'Uhrturm Tophane', desc: 'Blick über die Stadt bis zum Uludağ.' },
      'p-bu4': { name: 'İskender-Pause', desc: 'Der für Bursa typische İskender-Kebab.' },
      'p-bu5': { name: 'Muradiye-Komplex', desc: 'Osmanische Grabbauten und ein ruhiger Garten.' },
      'p-bu6': { name: 'Teepause am Stadtplatz', desc: 'Bei einem Tee das Treiben beobachten.' },
    },
    events: {
      'es-tiyatro': { title: 'Ein Sommernachtstraum', desc: 'Shakespeares zauberhafte Komödie diese Saison auf der Bühne in Eskişehir. Ein Wald, Liebende und jede Menge Missverständnisse.' },
      'es-caz': { title: 'Jazzabend am Porsuk', desc: 'Open-Air-Jazz am Flussufer. Vergiss Decke und ein warmes Getränk nicht.' },
      'es-workshop': { title: 'Keramik-Workshop: Deine erste Schale', desc: '4-stündiger Praxis-Workshop inklusive Material. Forme deine Schale aus Ton; sie wird gebrannt und dir übergeben.' },
      'es-sinema': { title: 'Kurzfilmnacht: Unabhängige Stimmen', desc: 'Acht ausgewählte Kurzfilme, danach ein Gespräch mit den Regisseurinnen und Regisseuren.' },
      'es-sergi': { title: 'Das Gedächtnis des Holzes: Ausstellungseröffnung', desc: 'Neue Ausstellung über die Geschichte der Holzhandwerkskunst, zur Eröffnung mit einer Präsentation der Künstler.' },
      'es-acik': { title: 'Junges Orchester in Sazova', desc: 'Das Herbstprogramm eines Orchesters aus Studierenden der Universität.' },
      'es-gecmis': { title: 'Herbstklänge', desc: 'Vergangene Veranstaltung.' },
      'is-konser': { title: 'Mitternachtssinfonie', desc: 'Eine Auswahl an Filmmusik mit Orchester und Solisten.' },
      'is-tiyatro': { title: 'Ein Abend in Moda', desc: 'Eine Komödie in Kadıköy mit nur einem Schauplatz – und einem überraschenden Ende.' },
      'is-sergi': { title: 'Dem Licht auf der Spur: Fotoausstellung', desc: 'Fotos, die das Licht der Stadt zu verschiedenen Tageszeiten einfangen.' },
      'is-workshop': { title: 'Die Stadt mit der Kamera lesen', desc: 'Geführtes Fotografieren in den Gassen von Karaköy, danach eine Bildbesprechung.' },
      'an-tiyatro': { title: 'Der kleine Prinz', desc: 'Familien- und Kindertheater: eine Reise von Planet zu Planet.' },
      'an-konser': { title: 'Akustische Tunalı-Nächte', desc: 'Akustik-Auftritte im kleinen Saal – ganz nah dran.' },
      'an-sinema': { title: 'Klassiker auf der Leinwand: Spätvorstellung', desc: 'Yeşilçam-Klassiker in restaurierten Kopien auf der großen Leinwand.' },
      'an-sergi': { title: 'Klänge Anatoliens: Ton- und Bildausstellung', desc: 'Eine Ausstellung über die Musiktradition Anatoliens in Ton und Bild.' },
      'iz-konser': { title: 'Ägäische Brise: Akustikabend', desc: 'Ein Akustikabend von ägäischen Volksliedern bis zu modernen Arrangements.' },
      'iz-workshop': { title: 'Ebru-Workshop: Malen auf Wasser', desc: 'Lerne, Muster auf Wasser zu malen, und nimm dein eigenes Ebru-Bild mit nach Hause.' },
      'iz-tiyatro': { title: 'Ein-Personen-Stück am Kordon', desc: 'Ein Darsteller, hunderte Figuren – große Performance auf kleiner Bühne.' },
      'iz-sinema': { title: 'Mittelmeer-Kurzfilmtage', desc: 'Ausgewählte Kurzfilme aus dem Mittelmeerraum.' },
      'bu-konser': { title: 'Ney und Kanun im Koza Han', desc: 'Konzert mit traditionellen Instrumenten im Innenhof einer historischen Karawanserei.' },
      'bu-workshop': { title: 'Seidenweberei-Workshop', desc: 'Die Geschichte der Bursa-Seide und eine kleine Webübung.' },
      'bu-sergi': { title: 'Grünes Bursa: Fotoausstellung', desc: 'Eine Fotoauswahl über die Natur und die alten Gassen der Stadt.' },
    },
    orgs: {
      'Belediye Şehir Tiyatrosu': 'Städtisches Theater',
      'Belediye Kültür Müdürlüğü': 'Kulturamt der Stadt',
      'Bağımsız Sinema Topluluğu': 'Unabhängige Filmgemeinschaft',
    },
  },
};

/* Arayüz metni: t('anahtar', { degisken }) */
function t(key, vars = {}) {
  const v = (STR[LANG] && STR[LANG][key]) ?? STR.tr[key];
  if (v == null) return key;
  if (typeof v === 'function') return v(vars);
  if (typeof v !== 'string') return v;
  return v.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
}

/* Veri alanının seçili dildeki karşılığı; çeviri yoksa özgün Türkçe metin döner. */
function dt(kind, id, field, fallback) {
  const d = DATA_I18N[LANG] && DATA_I18N[LANG][kind];
  if (!d) return fallback;
  const e = d[id];
  if (e == null) return fallback;
  if (typeof e === 'string') return e;
  return e[field] ?? fallback;
}

function setLang(id) {
  if (!LANGS.some((l) => l.id === id)) return;
  LANG = id;
  try { localStorage.setItem(LANG_KEY, id); } catch (e) { /* yoksay */ }
  applyDocLang();
}

function applyDocLang() {
  document.documentElement.lang = LANG;
  document.title = t('meta.title');
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', t('meta.desc'));
}
applyDocLang();
