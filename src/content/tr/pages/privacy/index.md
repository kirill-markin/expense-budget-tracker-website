---
title: Gizlilik Politikası
description: Nentaf gizlilik politikası.
slug: privacy
sections:
  - type: legal_page
    lastUpdated: Kasım 2026
---
## Topladığımız veriler

Bulut sürümünü kullandığınızda girdiğiniz finansal verileri (işlemler, bütçeler, hesap adları) ve kimlik doğrulama için e-posta adresinizi saklarız. Kendi sunucunuzda barındırdığınız kurulumlar bize veri göndermez.

## İşletmeci

Barındırılan Nentaf hizmetini SAMO DANNI EOOD (KDV No BG207395566) işletir. [kirill-markin.com](https://kirill-markin.com/), Nentaf'ı geliştiren Kirill Markin'in ürünle bağlantılı kişisel sitesidir.

Bu politika, barındırıp işlettiğimiz web sitesi, uygulama, API ve uzak MCP hizmeti için geçerlidir. Uygulamayı kendi sunucusunda barındıranlar kurulumlarını kendileri yönetir.

## Verilerinizi nasıl kullanıyoruz?

Finansal verilerinizi yalnızca hizmeti sunmak için kullanırız. Verilerinizi satmayız ve reklam amacıyla kullanmayız. Yalnızca sizin talimatınızla üçüncü taraf bir istemciyle veri paylaşırız. Bir MCP bağlantısına erişim izni vermeniz buna bir örnektir. Postgres'in satır düzeyinde güvenliği her çalışma alanını ayrı tutar.

## MCP ve üçüncü taraf yapay zekâ istemcileri

Barındırılan MCP hizmetine bir yapay zekâ istemcisi bağladığınızda Nentaf, OAuth yetkilendirme isteğini, istenen aracı ve araca gönderilen parametreleri, seçili çalışma alanını ve okuma isteğini karşılamak veya onaylanan yazma işlemini gerçekleştirmek için gereken finansal kayıtları işler. MCP üzerinden yaptığınız değişiklikler, web uygulamasında yaptığınız değişikliklerle aynı bulut verilerine işlenir.

Hizmet, kayıtlı istemcinin adını ve yönlendirme URL'lerini, bağlantıya ve izin kapsamına ait meta verileri, oluşturma, etkinlik ve iptal zamanlarını saklar. OAuth yetkilendirme kodlarını ve erişim ile yenileme belirteçlerini tek yönlü özet olarak saklar. Ham OAuth belirteçlerini saklamaz. MCP hizmeti her araç isteğini alır ve istenen sonucu döndürür. İstemcide geçen konuşmayı uygulamanın sohbet geçmişine kaydetmez.

Yapay zekâ istemcisi ayrı bir üçüncü taraf hizmetidir. İstemlerinizi, araç parametrelerini ve döndürülen finansal verileri kendi koşulları ve gizlilik politikası uyarınca işleyebilir veya saklayabilir. Bağlanmadan önce istemcinin politikasını inceleyin. MCP bağlantısını **Ayarlar → Yapay zekâ ajanı ve program erişimi** bölümünden dilediğiniz zaman iptal edebilirsiniz. Barındırılan hizmetteki hesabınızın silinmesini nasıl talep edeceğinizi aşağıdaki “Verilerin silinmesi” bölümünde bulabilirsiniz.

## Verilerin saklanması

Bulut verilerini AWS RDS (Postgres) üzerinde eu-central-1 bölgesinde saklarız ve her gün otomatik olarak yedekleriz. Veriler depolanırken ve aktarım sırasında şifrelenir.

## Çerezler

Kimlik doğrulama için bir `session` çerezi kullanırız (HttpOnly, Secure, SameSite=Lax). İzleme çerezleri veya üçüncü taraf analiz araçları kullanmayız. Kendi web sitesi analizimiz için tercihlerinizi ve kullanımına izin verildiğinde ziyaretçi kimliği belirtecini tarayıcının yerel depolama alanında saklarız.

## Web sitesi analizi

İnsanların nentaf.com’u nasıl bulduğunu ve kullandığını anlamak, sitenin sayfalarını ve gezinmeyi iyileştirmek için kendi analiz aracımızı kullanırız.

Tarayıcınızda web sitesi analizi açıkken belirli herkese açık sayfaların görüntülenmesini, bir sayfanın toplamda en az 10 saniye görünür olduğunu ve o sayfayla etkileşim kurduğunuzu belirten bir sinyali ve uygulamayı açan bağlantı gibi belirli bağlantılara yapılan tıklamaları kaydederiz. Her olayda gerçekleşme zamanı ve önceden belirlenmiş bir sayfa kimliği bulunur. Tıklamalarda önceden belirlenmiş bir bağlantı kimliği de kaydedilir. Sayfa görüntülemelerinde sayfanın dilini, genel cihaz türünü ve sayfaya nasıl ulaştığınızı, örneğin arama yoluyla geldiğinizi kaydederiz. Sizi yönlendiren siteyi önceden belirlenmiş bir listeden tanırsak sitenin adını da kaydederiz.

Analiz istekleri oturum açma çerezlerini, Nentaf uygulamasındaki etkinlikleri, hesap verilerini, finansal verileri, girdiğiniz metni, yönlendiren sayfanınki dahil tam URL’leri veya URL parametrelerini içermez.

Analiz açıkken izin istememiz gerekip gerekmediğini belirlemek için bağlantınızın hangi ülkeden geldiğini tahmin ederiz. Avrupa Ekonomik Alanı (AEA), Birleşik Krallık, Åland, Fransız Guyanası, Guadeloupe, Martinik, Saint Martin’in Fransa’ya ait kısmı, Réunion ve Mayotte’de kalıcı ziyaretçi kimliğini yalnızca izninizle kullanırız. Ülkeyi belirleyemediğimizde de aynı kural geçerlidir. Bu durumlarda henüz bir seçim yapmadıysanız bir izin bildirimi gösteririz. Belirleyebildiğimiz diğer ülkelerde, analiz ayarlarınız izin veriyorsa ve kimliği reddetmediyseniz, kendi ziyaretçi kimliğimizi otomatik olarak atarız.

Rastgele oluşturulan kimlik, aynı tarayıcıdan yapılan sonraki ziyaretleri tanımamıza yardımcı olur. Kimliğe ait belirteci tarayıcının yerel depolama alanında (`localStorage`) saklarız. Her belirteç 90 gün geçerlidir. Bazı etkileşimleri ve tıklamaları ilgili sayfa görüntülemesiyle de ilişkilendirebiliriz.

Kalıcı ziyaretçi kimliği olmadan toplanan olaylar için, henüz karar vermediğinizde veya kimliği reddettiğinizde de, hizmetimiz geçici bir takma kimlik oluşturabilir. Bunun için bağlantının IP adresini güvenilir bir kaynaktan almış olmamız ve hem bu adresin hem de tarayıcının kullanıcı aracısı bilgisinin (user-agent) kullanılabilir olması gerekir. Takma kimlik, etkinlikleri yalnızca UTC’ye göre aynı takvim günü içinde ilişkilendirebilir. Her gün yeni bir rastgele anahtar kullanır ve gün bittikten kısa süre sonra bu anahtarı sileriz. Anahtar silindiğinde IP adresi ve kullanıcı aracısı bilgisiyle o günün takma kimliği yeniden oluşturulamaz. O gün daha önce kaydedilen olaylar aynı takma kimliği taşımaya devam edebilir. IP adresi ve kullanıcı aracısı bilgisinin ham hâlini analiz verilerinde saklamayız.

Kimliği izin bildiriminde reddedebilirsiniz. İzni geri almak ve kayıtlı belirteci kaldırmak için bu sayfanın altında veya sitenin alt bilgisindeki **Analiz ayarları** bölümünde **Ziyaretçi kimliği kullanılmasına izin ver** seçeneğini kapatın. Bu tarayıcıdan gelen tüm analiz isteklerini durdurmak için **Web sitesi analizi** seçeneğini kapatın. Kullanımına hâlâ izin verilen belirteç yerel depolama alanında kalır. Süresi dolunca belirteç kullanılamaz. Tercihleriniz bu tarayıcıda saklanır. Global Privacy Control (GPC) veya Do Not Track (DNT) sinyali algılarsak analiz isteklerini durdurur, kayıtlı belirteci kaldırır ve daha önce verdiğiniz izni sileriz. Kimliği daha önce reddettiyseniz bu tercihinizi saklarız.

Etkin analiz veritabanındaki tekil olay kayıtları 90 gün sonra silinebilir. Temizleme işlemi beş dakikada bir çalışacak şekilde planlanmıştır. Başarılı olduğunda bu süreyi dolduran kayıtları gruplar hâlinde siler. Şifreli işleme kuyruğu, mesajları bir gün saklayacak şekilde yapılandırılmıştır. İşlenemeyen mesajlar için kullanılan şifreli kuyrukta bu süre üç gündür. RDS yedekleri yedi gün, günlük AWS Backup kopyaları ise 35 gün saklanır.

Web sitesi analiziyle ilgili soru veya talepleriniz için [Destek](/tr/support/) üzerinden bize ulaşın. Aşağıda açıklanan uygulama içi hesap silme süreci, barındırılan hesap verilerini kapsar.

## Verilerin silinmesi

Uygulamadaki **Ayarlar** bölümünden barındırılan hizmetteki hesabınızın silinmesini talep edebilirsiniz. Talebi kabul ettiğimizde hesabınızı ve özel kayıtlarınızı canlı veritabanından siler, tek üyesi olduğunuz çalışma alanlarını da kaldırırız. Talebi kabul ettikten sonra oturum açmak için kullandığınız kimliği ve saklanan sohbet dosyalarını ayrı olarak sileriz.

Paylaşılan çalışma alanlarındaki finansal kayıtlar ve herkese açık bağlantılar korunur. Diğer üyelerin erişimi devam eder. Tek üyesi olduğunuz bir çalışma alanında başka bir hesaba ait özel veriler veya başka bir hesapla hâlâ bağlantılı aylık paylaşım ayarları varsa, paylaşım kapalı olsa bile silme talebinizin incelenmesi için destek ekibiyle iletişime geçin.

Düzenli veritabanı yedekleri, verilerin kopyalarını 35 güne kadar saklayabilir. Diğer yedekler, hizmet ve denetim günlükleri ve üçüncü tarafların elindeki kopyalar için ayrı saklama süreleri geçerlidir. Kendi sunucunuzda barındırdığınız kurulumlarda veritabanını doğrudan siz yönetirsiniz.

## Açık kaynak

Kodun tamamı açık kaynaklıdır. Uygulamanın verilerinizle tam olarak ne yaptığını inceleyebilirsiniz.
