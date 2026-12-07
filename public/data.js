/* Örnek veri: etkinlikler, mekânlar ve fiyatlar prototip içindir. */

const CITIES = [
  { id: 'eskisehir', name: 'Eskişehir', loc: "Eskişehir'de", coord: [39.7667, 30.5256], emoji: '🌉', blurb: 'Porsuk kıyısı, Odunpazarı sokakları ve öğrenci enerjisi.', g: ['#5B3DF5', '#8F6BFF'] },
  { id: 'istanbul', name: 'İstanbul', loc: "İstanbul'da", coord: [41.037, 28.985], emoji: '🌁', blurb: 'İki kıta, bitmeyen program. Nereden başlayacağını biz söyleriz.', g: ['#E5384F', '#FF8A5B'] },
  { id: 'ankara', name: 'Ankara', loc: "Ankara'da", coord: [39.9208, 32.8541], emoji: '🏛️', blurb: 'Müzeler, parklar ve kampüs sahneleri.', g: ['#134E5E', '#3A8FA3'] },
  { id: 'izmir', name: 'İzmir', loc: "İzmir'de", coord: [38.4237, 27.1428], emoji: '🌅', blurb: 'Kordon, Kemeraltı ve açık hava sahneleri.', g: ['#0E9F6E', '#5AD1A0'] },
  { id: 'bursa', name: 'Bursa', loc: "Bursa'da", coord: [40.1885, 29.061], emoji: '🧵', blurb: 'İpek, han ve çarşı kültürü; her şey yürüme mesafesinde.', g: ['#E08A00', '#F6C343'] },
];

const CATS = [
  { id: 'konser', name: 'Konser', emoji: '🎵', g: ['#5B3DF5', '#B24BF3'] },
  { id: 'tiyatro', name: 'Tiyatro', emoji: '🎭', g: ['#E5384F', '#FF8A5B'] },
  { id: 'sinema', name: 'Sinema', emoji: '🎬', g: ['#134E5E', '#3A8FA3'] },
  { id: 'workshop', name: 'Workshop', emoji: '🛠️', g: ['#0E9F6E', '#5AD1A0'] },
  { id: 'sergi', name: 'Sergi', emoji: '🖼️', g: ['#E08A00', '#F6C343'] },
];

const SRC = {
  belediye: { n: 'Belediye', c: 'gov' },
  organizator: { n: 'Organizatör', c: 'org' },
  topluluk: { n: 'Topluluk', c: 'com' },
};

/* Etkinlik öncesi/sonrası gezilecek yerler. dur: ortalama kalış süresi (dk), night: akşam saatlerinde de gezilebilir (aksi halde 09:00–18:00) */
const PLACES = [
  // Eskişehir
  { id: 'p-es1', night: true, city: 'eskisehir', name: 'Odunpazarı Evleri', emoji: '🏘️', dur: 60, coord: [39.7625, 30.5295], desc: 'Osmanlı dönemi ahşap evlerin arasında yürüyüş.' },
  { id: 'p-es2', city: 'eskisehir', name: 'Odunpazarı Modern Müze', emoji: '🖼️', dur: 60, coord: [39.7638, 30.53], desc: 'Çağdaş sanat, ahşap cephesiyle ikonik bir bina.' },
  { id: 'p-es3', city: 'eskisehir', name: 'Yılmaz Büyükerşen Balmumu Müzesi', emoji: '🕯️', dur: 40, coord: [39.764, 30.531], desc: 'Balmumu heykellerle kısa ve eğlenceli bir mola.' },
  { id: 'p-es4', city: 'eskisehir', name: 'Atlıhan Çarşısı', emoji: '🛍️', dur: 45, coord: [39.7622, 30.5286], desc: 'Lületaşı ve el sanatları; çay içilecek tarihî bir han.' },
  { id: 'p-es5', night: true, city: 'eskisehir', name: 'Porsuk Çayı ve Adalar', emoji: '🚣', dur: 40, coord: [39.7712, 30.516], desc: 'Nehir kıyısında yürüyüş, gondol ve çay.' },
  { id: 'p-es6', night: true, city: 'eskisehir', name: 'Haller Bölgesi: çibörek molası', emoji: '🥟', dur: 35, coord: [39.7655, 30.5208], desc: "Eskişehir'in imza lezzeti çibörek ve met helvası." },
  { id: 'p-es7', city: 'eskisehir', name: 'Sazova Bilim Sanat ve Kültür Parkı', emoji: '🏰', dur: 90, coord: [39.788, 30.4945], desc: 'Masalsı yapılar, göl ve geniş yeşil alan.' },
  // İstanbul
  { id: 'p-is1', night: true, city: 'istanbul', name: 'Galata Kulesi', emoji: '🗼', dur: 45, coord: [41.0256, 28.9742], desc: 'Şehrin 360 derece manzarası.' },
  { id: 'p-is2', night: true, city: 'istanbul', name: 'Karaköy kahve molası', emoji: '☕', dur: 40, coord: [41.0235, 28.977], desc: 'Dar sokaklarda üçüncü dalga kahve durakları.' },
  { id: 'p-is3', city: 'istanbul', name: 'Salt Galata', emoji: '🖼️', dur: 50, coord: [41.0243, 28.9739], desc: 'Sergiler, kütüphane ve tarihî banka binası.' },
  { id: 'p-is4', city: 'istanbul', name: 'Maçka Demokrasi Parkı', emoji: '🌳', dur: 35, coord: [41.0446, 28.9967], desc: 'Kalabalıktan uzak sakin bir yürüyüş.' },
  { id: 'p-is5', night: true, city: 'istanbul', name: 'Moda Sahili', emoji: '🌊', dur: 45, coord: [40.9832, 29.0266], desc: 'Gün batımında çay ve deniz kenarı.' },
  { id: 'p-is6', night: true, city: 'istanbul', name: 'Kadıköy Çarşısı', emoji: '🐟', dur: 50, coord: [40.9905, 29.023], desc: 'Balıkçılar, turşucular ve sokak lezzetleri.' },
  // Ankara
  { id: 'p-an1', city: 'ankara', name: 'Anadolu Medeniyetleri Müzesi', emoji: '🏺', dur: 75, coord: [39.941, 32.864], desc: 'Hititlerden Frigyalılara Anadolu tarihi.' },
  { id: 'p-an2', city: 'ankara', name: 'Ankara Kalesi ve Hisarpark', emoji: '🏰', dur: 50, coord: [39.9415, 32.8655], desc: 'Şehrin eski dokusu ve geniş manzara.' },
  { id: 'p-an3', night: true, city: 'ankara', name: 'Kuğulu Park', emoji: '🦢', dur: 35, coord: [39.9028, 32.859], desc: 'Çankaya’nın göbeğinde küçük bir kaçamak.' },
  { id: 'p-an4', night: true, city: 'ankara', name: 'Tunalı Hekimoğlu’nda kahve', emoji: '☕', dur: 45, coord: [39.9072, 32.8603], desc: 'Kafeler, kitapçılar ve sokak müzisyenleri.' },
  { id: 'p-an5', night: true, city: 'ankara', name: 'Gençlik Parkı', emoji: '🎡', dur: 45, coord: [39.9385, 32.847], desc: 'Havuz çevresinde yürüyüş ve lunapark.' },
  { id: 'p-an6', city: 'ankara', name: 'Anıtkabir', emoji: '🏛️', dur: 90, coord: [39.925, 32.837], desc: 'Müze ve anıt kompleksi; ayırdığın zamana değer.' },
  // İzmir
  { id: 'p-iz1', city: 'izmir', name: 'Kemeraltı Çarşısı', emoji: '🛍️', dur: 60, coord: [38.4196, 27.134], desc: 'Tarihî çarşıda kahve, şerbet ve baharat.' },
  { id: 'p-iz2', night: true, city: 'izmir', name: 'Konak Saat Kulesi', emoji: '⏰', dur: 25, coord: [38.419, 27.1287], desc: 'Şehrin sembolü, fotoğraf molası.' },
  { id: 'p-iz3', night: true, city: 'izmir', name: 'Kordon yürüyüşü', emoji: '🌅', dur: 45, coord: [38.435, 27.142], desc: 'Deniz kıyısında yürüyüş ve dondurma.' },
  { id: 'p-iz4', city: 'izmir', name: 'Kültürpark', emoji: '🌳', dur: 50, coord: [38.431, 27.1475], desc: 'Şehrin ortasında geniş bir yeşil alan.' },
  { id: 'p-iz5', city: 'izmir', name: 'Agora Açık Hava Müzesi', emoji: '🏛️', dur: 50, coord: [38.4108, 27.1382], desc: 'Antik Smyrna’dan kalan sütunlu alan.' },
  { id: 'p-iz6', city: 'izmir', name: 'Alsancak: boyoz ve gevrek molası', emoji: '🥐', dur: 30, coord: [38.437, 27.143], desc: "İzmir'in kahvaltı klasiği boyoz." },
  // Bursa
  { id: 'p-bu1', night: true, city: 'bursa', name: 'Ulu Cami', emoji: '🕌', dur: 30, coord: [40.1842, 29.0624], desc: 'Selçuklu mimarisinin Bursa’daki en büyük örneği.' },
  { id: 'p-bu2', city: 'bursa', name: 'Koza Han ve İpek Çarşısı', emoji: '🧵', dur: 45, coord: [40.1835, 29.0643], desc: 'İpek ürünleri ve avlusunda çay.' },
  { id: 'p-bu3', night: true, city: 'bursa', name: 'Tophane Saat Kulesi', emoji: '🌆', dur: 35, coord: [40.1844, 29.0586], desc: 'Şehrin üstünden Uludağ manzarası.' },
  { id: 'p-bu4', night: true, city: 'bursa', name: 'İskender molası', emoji: '🍽️', dur: 50, coord: [40.1835, 29.063], desc: 'Bursa’ya özgü İskender kebabı.' },
  { id: 'p-bu5', city: 'bursa', name: 'Muradiye Külliyesi', emoji: '🕌', dur: 40, coord: [40.188, 29.069], desc: 'Osmanlı türbeleri ve sakin bahçe.' },
  { id: 'p-bu6', night: true, city: 'bursa', name: 'Kent Meydanı çay molası', emoji: '☕', dur: 30, coord: [40.186, 29.0615], desc: 'Kalabalığı izlerken çay.' },
];

/* day: bugünden kaç gün sonra (0 = bugün), time: HH:MM, dur: etkinlik süresi (dk) */
const EVENTS = [
  // Eskişehir
  { id: 'es-tiyatro', cat: 'tiyatro', city: 'eskisehir', title: 'Bir Yaz Gecesi Rüyası', venue: 'Şehir Tiyatrosu · Büyük Salon', coord: [39.7738, 30.5198], day: 1, time: '20:00', dur: 110, price: 450, src: 'belediye', org: 'Belediye Şehir Tiyatrosu', seats: 42, desc: 'Shakespeare’in büyülü komedisi bu sezon Eskişehir sahnesinde. Orman, âşıklar ve bir sürü yanlış anlaşılma.' },
  { id: 'es-caz', cat: 'konser', city: 'eskisehir', title: 'Porsuk Kıyısında Caz Akşamı', venue: 'Adalar Sahnesi', coord: [39.7712, 30.5165], day: 2, time: '19:30', dur: 100, price: 0, src: 'belediye', org: 'Belediye Kültür Müdürlüğü', seats: 300, desc: 'Nehir kıyısında açık hava caz. Battaniyeni ve sıcak bir içecek getirmeyi unutma.' },
  { id: 'es-workshop', cat: 'workshop', city: 'eskisehir', title: 'Seramik Atölyesi: İlk Kabını Yap', venue: 'Odunpazarı Sanat Atölyesi', coord: [39.7631, 30.5294], day: 1, time: '10:00', dur: 240, price: 1500, src: 'organizator', org: 'Odunpazarı Sanat Atölyesi', seats: 6, desc: 'Malzeme dahil, 4 saatlik uygulamalı atölye. Çamurdan kabını şekillendir; fırınlanıp sana teslim edilir.' },
  { id: 'es-sinema', cat: 'sinema', city: 'eskisehir', title: 'Kısa Film Gecesi: Bağımsız Sesler', venue: 'Haller Gençlik Merkezi · Sinema Salonu', coord: [39.7657, 30.5216], day: 1, time: '19:30', dur: 120, price: 180, src: 'organizator', org: 'Bağımsız Sinema Topluluğu', seats: 64, desc: 'Seçilmiş sekiz kısa film ve ardından yönetmenlerle söyleşi.' },
  { id: 'es-sergi', cat: 'sergi', city: 'eskisehir', title: 'Ahşabın Hafızası: Sergi Açılışı', venue: 'Odunpazarı Modern Müze', coord: [39.7638, 30.53], day: 0, time: '18:00', dur: 120, price: 120, src: 'organizator', org: 'Odunpazarı Modern Müze', seats: 90, desc: 'Ahşap işçiliğinin hikâyesini anlatan yeni sergi, açılışta sanatçı sunumuyla.' },
  { id: 'es-acik', cat: 'konser', city: 'eskisehir', title: 'Sazova’da Genç Orkestra', venue: 'Sazova Açık Hava Sahnesi', coord: [39.7878, 30.4952], day: 4, time: '18:00', dur: 90, price: 0, src: 'belediye', org: 'Belediye Kültür Müdürlüğü', seats: 500, desc: 'Üniversite öğrencilerinden oluşan orkestranın sonbahar programı.' },
  { id: 'es-gecmis', cat: 'konser', city: 'eskisehir', title: 'Sonbahar Nağmeleri', venue: 'Şehir Tiyatrosu · Büyük Salon', coord: [39.7738, 30.5198], day: -6, time: '20:00', dur: 100, price: 300, src: 'organizator', org: 'Gün Batımı Prodüksiyon', seats: 0, desc: 'Geçmiş etkinlik.' },
  // İstanbul
  { id: 'is-konser', cat: 'konser', city: 'istanbul', title: 'Gece Yarısı Senfonisi', venue: 'Cemal Reşit Rey Konser Salonu', coord: [41.0476, 28.9906], day: 2, time: '20:30', dur: 120, price: 1200, src: 'organizator', org: 'Gün Batımı Prodüksiyon', seats: 85, sponsored: true, desc: 'Orkestra ve solistlerle sinema müziklerinden bir seçki.' },
  { id: 'is-tiyatro', cat: 'tiyatro', city: 'istanbul', title: 'Moda’da Bir Akşam', venue: 'Moda Sahnesi', coord: [40.9871, 29.0262], day: 1, time: '20:30', dur: 100, price: 600, src: 'organizator', org: 'Moda Oyuncuları', seats: 27, desc: 'Kadıköy’de geçen, tek mekânlı, sürpriz sonlu bir komedi.' },
  { id: 'is-sergi', cat: 'sergi', city: 'istanbul', title: 'Işığın Peşinde: Fotoğraf Sergisi', venue: 'Salt Galata', coord: [41.0243, 28.9739], day: 0, time: '17:00', dur: 120, price: 0, src: 'organizator', org: 'Salt Galata', seats: 200, desc: 'Şehrin ışığını farklı saatlerde yakalayan fotoğraflar.' },
  { id: 'is-workshop', cat: 'workshop', city: 'istanbul', title: 'Fotoğrafla Şehri Oku', venue: 'Karaköy Fotoğraf Atölyesi', coord: [41.0228, 28.9768], day: 3, time: '14:00', dur: 180, price: 800, src: 'organizator', org: 'Karaköy Fotoğraf Atölyesi', seats: 10, desc: 'Karaköy sokaklarında rehberli çekim ve ardından kadraj değerlendirmesi.' },
  // Ankara
  { id: 'an-tiyatro', cat: 'tiyatro', city: 'ankara', title: 'Küçük Prens', venue: 'Küçük Tiyatro · Kızılay', coord: [39.9187, 32.8545], day: 2, time: '19:30', dur: 90, price: 300, src: 'belediye', org: 'Belediye Kültür Müdürlüğü', seats: 55, desc: 'Aile ve çocuk tiyatrosu: gezegenden gezegene bir yolculuk.' },
  { id: 'an-konser', cat: 'konser', city: 'ankara', title: 'Akustik Tunalı Geceleri', venue: 'Tunalı Sahne', coord: [39.907, 32.8608], day: 1, time: '21:00', dur: 100, price: 350, src: 'organizator', org: 'Tunalı Sahne', seats: 40, desc: 'Küçük salonda akustik performanslar, yakın dinleme deneyimi.' },
  { id: 'an-sinema', cat: 'sinema', city: 'ankara', title: 'Klasikler Perdede: Gece Seansı', venue: 'Gençlik Parkı Sinema Salonu', coord: [39.9385, 32.8465], day: 0, time: '19:00', dur: 130, price: 100, src: 'belediye', org: 'Belediye Kültür Müdürlüğü', seats: 120, desc: 'Yeşilçam klasikleri restore edilmiş kopyalarla beyaz perdede.' },
  { id: 'an-sergi', cat: 'sergi', city: 'ankara', title: 'Anadolu’nun Sesleri: Ses ve Görüntü Sergisi', venue: 'Anadolu Medeniyetleri Müzesi', coord: [39.941, 32.864], day: 4, time: '11:00', dur: 150, price: 150, src: 'organizator', org: 'Anadolu Medeniyetleri Müzesi', seats: 150, desc: 'Anadolu’nun müzik geleneğini ses ve görüntüyle anlatan sergi.' },
  // İzmir
  { id: 'iz-konser', cat: 'konser', city: 'izmir', title: 'Ege Esintileri: Akustik Akşam', venue: 'Kültürpark Açık Hava Sahnesi', coord: [38.4305, 27.148], day: 2, time: '20:00', dur: 110, price: 250, src: 'belediye', org: 'Belediye Kültür Müdürlüğü', seats: 220, desc: 'Ege türkülerinden modern düzenlemelere akustik bir akşam.' },
  { id: 'iz-workshop', cat: 'workshop', city: 'izmir', title: 'Ebru Atölyesi: Suda Resim', venue: 'Kemeraltı Ebru Atölyesi', coord: [38.42, 27.1342], day: 1, time: '13:00', dur: 150, price: 600, src: 'organizator', org: 'Kemeraltı Ebru Atölyesi', seats: 8, desc: 'Su üstünde desen yapmayı öğren, kendi ebru çalışmanı eve götür.' },
  { id: 'iz-tiyatro', cat: 'tiyatro', city: 'izmir', title: 'Kordon’da Tek Kişilik Oyun', venue: 'Kordon Sahne', coord: [38.4352, 27.1425], day: 3, time: '20:30', dur: 80, price: 400, src: 'organizator', org: 'Kordon Sahne', seats: 33, desc: 'Tek oyuncuyla yüzlerce karakter; küçük sahnede büyük performans.' },
  { id: 'iz-sinema', cat: 'sinema', city: 'izmir', title: 'Akdeniz Kısa Film Günleri', venue: 'Kültürpark Sinema Salonu', coord: [38.4312, 27.147], day: 0, time: '18:30', dur: 120, price: 150, src: 'belediye', org: 'Belediye Kültür Müdürlüğü', seats: 80, desc: 'Akdeniz havzasından seçilmiş kısa filmler.' },
  // Bursa
  { id: 'bu-konser', cat: 'konser', city: 'bursa', title: 'Koza Han’da Ney ve Kanun', venue: 'Koza Han', coord: [40.1835, 29.0643], day: 2, time: '19:00', dur: 90, price: 200, src: 'organizator', org: 'Koza Han Kültür Sanat', seats: 70, desc: 'Tarihî han avlusunda geleneksel enstrümanlarla dinleti.' },
  { id: 'bu-workshop', cat: 'workshop', city: 'bursa', title: 'İpek Dokuma Atölyesi', venue: 'Koza Han · Atölye', coord: [40.1836, 29.0641], day: 1, time: '11:00', dur: 180, price: 700, src: 'organizator', org: 'Koza Han Kültür Sanat', seats: 9, desc: 'Bursa ipeğinin hikâyesi ve küçük bir dokuma uygulaması.' },
  { id: 'bu-sergi', cat: 'sergi', city: 'bursa', title: 'Yeşil Bursa Fotoğraf Sergisi', venue: 'Kent Meydanı Sergi Salonu', coord: [40.186, 29.0615], day: 0, time: '17:00', dur: 120, price: 0, src: 'belediye', org: 'Belediye Kültür Müdürlüğü', seats: 200, desc: 'Şehrin doğasını ve eski sokaklarını anlatan fotoğraf seçkisi.' },
];

/* Başka kullanıcıların devrettiği biletler (ikinci el pazar yeri) */
const SEED_LISTINGS = [
  { id: 'l1', eventId: 'is-konser', seller: 'Mert K.', price: 1050 },
  { id: 'l2', eventId: 'is-tiyatro', seller: 'Selin A.', price: 540 },
  { id: 'l3', eventId: 'es-tiyatro', seller: 'Burak T.', price: 405 },
  { id: 'l4', eventId: 'iz-konser', seller: 'Ece D.', price: 225 },
  { id: 'l5', eventId: 'an-konser', seller: 'Can Y.', price: 315 },
  { id: 'l6', eventId: 'es-sinema', seller: 'Zeynep A.', price: 160 },
];

/* Kullanıcının başlangıçtaki biletleri: yarın için tiyatro, sinema ve workshop */
const SEED_TICKETS = [
  { id: 't1', eventId: 'es-tiyatro', seat: 'C-14', gate: 'Kapı 2', face: 450, status: 'active' },
  { id: 't2', eventId: 'es-sinema', seat: 'F-7', gate: 'Kapı 1', face: 180, status: 'active' },
  { id: 't3', eventId: 'es-workshop', seat: 'Masa 6', gate: 'Atölye girişi', face: 1500, status: 'active' },
  { id: 't0', eventId: 'es-gecmis', seat: 'B-3', gate: 'Kapı 2', face: 300, status: 'used' },
];

const COMMISSION = 0.1; // alıcı bulunan satışlarda platform komisyonu
const GUARANTEE_RATIO = 2 / 3; // garantili alımda bilet değerinin oranı (1500 → 1000)
const JETON_PER_EVENT = 25; // etkinlik ekleyene verilen jeton (1 jeton = ₺1, uygulama içi)
