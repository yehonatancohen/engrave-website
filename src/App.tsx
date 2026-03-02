import { MessageCircle, Gift, Smartphone, Truck, Instagram } from 'lucide-react';

const WHATSAPP_NUMBER = "972500000000"; // Placeholder number

const generateWhatsAppLink = (text: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

const products = [
  {
    id: 1,
    name: "ארנק דמוי עור לגבר",
    price: "99 ש״ח",
    image: "https://picsum.photos/seed/wallet/600/600",
    message: "היי, הגעתי מהאתר ואני רוצה להזמין ארנק דמוי עור לגבר עם חריטה אישית."
  },
  {
    id: 2,
    name: "מחזיק מפתחות מעץ טבעי",
    price: "35 ש״ח",
    image: "https://picsum.photos/seed/keychain/600/600",
    message: "היי, אשמח להזמין מחזיק מפתחות מעץ טבעי עם חריטה."
  },
  {
    id: 3,
    name: "בלוק עץ עם תמונה והקדשה",
    price: "120 ש״ח",
    image: "https://picsum.photos/seed/woodblock/600/600",
    message: "היי, אני מעוניין להזמין בלוק עץ עם תמונה והקדשה אישית."
  },
  {
    id: 4,
    name: "מארז מתנה לחייל/ת",
    price: "150 ש״ח",
    image: "https://picsum.photos/seed/giftbox/600/600",
    message: "היי, אשמח לפרטים על מארז המתנה לחייל/ת."
  }
];

const galleryImages = [
  "https://picsum.photos/seed/gal1/400/400",
  "https://picsum.photos/seed/gal2/400/500",
  "https://picsum.photos/seed/gal3/400/400",
  "https://picsum.photos/seed/gal4/400/600",
  "https://picsum.photos/seed/gal5/400/400",
  "https://picsum.photos/seed/gal6/400/400",
];

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight text-zinc-900">EngraveIt.</div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-zinc-600">
            <a href="#how-it-works" className="hover:text-zinc-900 transition-colors">איך זה עובד</a>
            <a href="#catalog" className="hover:text-zinc-900 transition-colors">קולקציה</a>
            <a href="#gallery" className="hover:text-zinc-900 transition-colors">גלריה</a>
          </nav>
          <a 
            href={generateWhatsAppLink("היי, הגעתי מהאתר ואשמח להתייעץ לגבי מתנה.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-zinc-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>דברו איתנו</span>
          </a>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="max-w-2xl">
                <h1 className="text-5xl md:text-6xl font-bold text-zinc-900 leading-tight mb-6">
                  מתנות עם משמעות.<br />
                  <span className="text-wood-dark">חריטה אישית בלייזר.</span>
                </h1>
                <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
                  הפכו כל רגע לבלתי נשכח עם מתנות בעיצוב אישי. ארנקים, מחזיקי מפתחות ובלוקים מעץ עם חריטה מדויקת שתישאר לתמיד.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href={generateWhatsAppLink("היי, הגעתי מהאתר ואשמח להזמין מתנה בעיצוב אישי.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex justify-center items-center gap-2 bg-zinc-900 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-zinc-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-5 h-5" />
                    להזמנה מהירה בוואטסאפ
                  </a>
                  <a 
                    href="#catalog"
                    className="inline-flex justify-center items-center px-8 py-4 rounded-full text-lg font-medium text-zinc-900 bg-zinc-100 hover:bg-zinc-200 transition-colors"
                  >
                    צפייה בקולקציה
                  </a>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://picsum.photos/seed/laserengraving/800/600" 
                    alt="Laser engraving on wood" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-wood rounded-full mix-blend-multiply filter blur-3xl opacity-50 -z-10"></div>
                <div className="absolute -top-6 -left-6 w-48 h-48 bg-zinc-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -z-10"></div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-24 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">איך זה עובד?</h2>
              <p className="text-zinc-600 max-w-2xl mx-auto">שלושה שלבים פשוטים בדרך למתנה המושלמת שלכם.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-12 relative">
              {/* Connecting line for desktop */}
              <div className="hidden md:block absolute top-12 left-[16.666%] right-[16.666%] h-0.5 bg-zinc-200 -z-10"></div>
              
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm border border-zinc-100 mb-6 relative">
                  <Gift className="w-10 h-10 text-wood-dark" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-zinc-900 text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
                </div>
                <h3 className="text-xl font-bold text-zinc-900 mb-2">בוחרים פריט</h3>
                <p className="text-zinc-600">מציצים בקולקציה שלנו ובוחרים את המתנה שהכי מתאימה לכם.</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm border border-zinc-100 mb-6 relative">
                  <Smartphone className="w-10 h-10 text-wood-dark" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-zinc-900 text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                </div>
                <h3 className="text-xl font-bold text-zinc-900 mb-2">שולחים הודעה</h3>
                <p className="text-zinc-600">שולחים לנו בוואטסאפ את הטקסט או התמונה שתרצו לחרוט.</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm border border-zinc-100 mb-6 relative">
                  <Truck className="w-10 h-10 text-wood-dark" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-zinc-900 text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
                </div>
                <h3 className="text-xl font-bold text-zinc-900 mb-2">מקבלים את המתנה</h3>
                <p className="text-zinc-600">אנחנו מכינים באהבה ושולחים אליכם (או שאתם באים לאסוף).</p>
              </div>
            </div>
          </div>
        </section>

        {/* Product Catalog */}
        <section id="catalog" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">הקולקציה שלנו</h2>
                <p className="text-zinc-600 max-w-2xl">מוצרים נבחרים באיכות ללא פשרות, מחכים לחריטה האישית שלכם.</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.map((product) => (
                <div key={product.id} className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="aspect-square overflow-hidden bg-zinc-100">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-zinc-900 mb-2">{product.name}</h3>
                    <p className="text-xl font-medium text-wood-dark mb-6">{product.price}</p>
                    <div className="mt-auto">
                      <a 
                        href={generateWhatsAppLink(product.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex justify-center items-center gap-2 bg-zinc-100 text-zinc-900 px-4 py-3 rounded-xl font-medium hover:bg-zinc-900 hover:text-white transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        הזמן עכשיו
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery / Social Proof */}
        <section id="gallery" className="py-24 bg-zinc-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Instagram className="w-8 h-8 mx-auto mb-4 text-wood" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">קצת מהעבודות שלנו</h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">הצצה לרגעים המרגשים והמתנות המיוחדות שיצרנו לאחרונה.</p>
            </div>

            <div className="columns-2 md:columns-3 gap-4 space-y-4">
              {galleryImages.map((img, idx) => (
                <div key={idx} className="break-inside-avoid rounded-xl overflow-hidden group relative">
                  <img 
                    src={img} 
                    alt={`Gallery image ${idx + 1}`} 
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Gift className="w-8 h-8 text-white" />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <a 
                href="#" 
                className="inline-flex items-center gap-2 text-wood hover:text-wood-light transition-colors font-medium"
              >
                עקבו אחרינו באינסטגרם
                <span aria-hidden="true">&larr;</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-zinc-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold tracking-tight text-zinc-900">EngraveIt.</div>
          <div className="flex gap-6 text-sm text-zinc-500">
            <a href="#" className="hover:text-zinc-900 transition-colors">תקנון האתר</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">מדיניות פרטיות</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">צור קשר</a>
          </div>
          <div className="text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} EngraveIt. כל הזכויות שמורות.
          </div>
        </div>
      </footer>

      {/* WhatsApp FAB */}
      <a 
        href={generateWhatsAppLink("היי, הגעתי מהאתר ואשמח לעזרה.")}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        {/* Tooltip */}
        <span className="absolute right-full mr-4 bg-zinc-900 text-white text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          דברו איתנו!
        </span>
      </a>
    </div>
  );
}
