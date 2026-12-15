import React, { useState, useRef } from 'react';
import {
  Sparkles,
  ShoppingBag,
  ChevronRight,
  ChevronLeft,
  X,
  Check,
  MessageCircle,
  Search,
  Gift,
  Palette,
  Award,
  Heart,
} from 'lucide-react';

// ============================================================================
// CONFIGURACIÓN DEL TALLER (Cambia aquí el WhatsApp real de tu hermano)
// ============================================================================
const WHATSAPP_NUMBER = '584120000000'; // Formato internacional sin '+'
const BRAND_NAME = 'Alas Dulces';
const BRAND_TAGLINE = 'Taller Creativo · Sublimación & Regalos';

const CATALOG_ITEMS = [
  {
    id: 'cuadro-spotify',
    title: 'Cuadro Acrílico & Marco Musical',
    subtitle: 'Tu canción y foto favorita en alta definición',
    category: 'Cuadros',
    badge: 'MÁS PEDIDO',
    trendingRank: 1,
    price: 15,
    image:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1400&q=80',
    description:
      'Cuadro personalizado con código escaneable de Spotify, fotografía restaurada y dedicatoria impresa con tintas de alta durabilidad. Ideal para aniversarios y fechas especiales.',
    options: ['20x25 cm (Mesa)', '30x40 cm (Pared)', 'Con luz LED cálida'],
    turnaround: '24 a 48 horas',
  },
  {
    id: 'taza-magica',
    title: 'Taza Mágica Termosensible',
    subtitle: 'Revela tu diseño o foto al servir bebida caliente',
    category: 'Sublimación',
    badge: 'NUEVO',
    trendingRank: 2,
    price: 8,
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1200&q=80',
    description:
      'Cerámica AAA de acabado negro mate que cambia de color con el calor para descubrir fotografías, mensajes ocultos o ilustraciones a todo color.',
    options: ['11 oz Clásica', '11 oz Mágica Negra', 'Con caja de regalo'],
    turnaround: '24 horas',
  },
  {
    id: 'box-sorpresa',
    title: 'Box Deluxe Edición Especial',
    subtitle: 'Taza sublimada + mini cuadro + detalles personalizados',
    category: 'Combos',
    badge: 'EDICIÓN PREMIUM',
    trendingRank: 3,
    price: 25,
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80',
    description:
      'Caja rígida artesanal armada a medida con tarjeta dedicatoria, taza personalizada, portarretrato de escritorio y detalles dulces seleccionados.',
    options: ['Temática Cumpleaños', 'Temática Aniversario', 'Temática Corporativa'],
    turnaround: '48 horas',
  },
  {
    id: 'franela-sublimada',
    title: 'Franela Algodón Touch Full Color',
    subtitle: 'Estampado suave al tacto que no se cuartea ni destiñe',
    category: 'Sublimación',
    badge: 'PERSONALIZABLE',
    trendingRank: 4,
    price: 12,
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
    description:
      'Tela fresca de alta calidad sublimada por transferencia térmica de precisión. Perfecta para parejas, eventos, marcas o diseños ilustrados.',
    options: ['Talla S', 'Talla M', 'Talla L', 'Talla XL'],
    turnaround: '24 a 48 horas',
  },
  {
    id: 'collage-mosaico',
    title: 'Retablo Mosaico de Recuerdos',
    subtitle: 'Composición artística en madera MDF sellada',
    category: 'Cuadros',
    badge: 'DESTACADO',
    trendingRank: 5,
    price: 18,
    image:
      'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=1200&q=80',
    description:
      'Acabado brillante tipo vidrio líquido resistente a la humedad y al polvo. Diseñamos el collage con tus mejores fotos antes de imprimir.',
    options: ['Individual 30x40 cm', 'Tríptico 60x40 cm'],
    turnaround: '48 horas',
  },
  {
    id: 'termo-acero',
    title: 'Termo Térmico Personalizado',
    subtitle: 'Mantiene bebidas frías o calientes con tu nombre o logo',
    category: 'Sublimación',
    badge: 'USO DIARIO',
    price: 14,
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1200&q=80',
    description:
      'Acero inoxidable de doble pared sublimado en 360 grados con acabado brillante y tapa hermética antiderrame.',
    options: ['500 ml Blanco', '500 ml Plata', '600 ml Deportivo'],
    turnaround: '24 horas',
  },
  {
    id: 'cojin-personalizado',
    title: 'Cojín Decorativo Suave',
    subtitle: 'Impresión doble cara con relleno hipoalergénico',
    category: 'Combos',
    badge: 'REGALO IDEAL',
    price: 11,
    image:
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1200&q=80',
    description:
      'Funda con cierre invisible en tela suave de alta definición, lavable y con colores vibrantes que perduran.',
    options: ['40x40 cm Cuadrado', 'Diseño Doble Cara'],
    turnaround: '24 a 48 horas',
  },
];

function MediaRow({ title, subtitle, items, onSelect, showRank = false }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (!rowRef.current) return;
    const amount = direction === 'left' ? -520 : 520;
    rowRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section className="relative py-6">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 mb-3.5 flex items-end justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white flex items-center gap-1.5">
            {title}
            <ChevronRight className="w-5 h-5 text-white/40" />
          </h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-white/55 mt-0.5">{subtitle}</p>
          )}
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            aria-label="Deslizar a la izquierda"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 text-white" />
          </button>
          <button
            onClick={() => scroll('right')}
            aria-label="Deslizar a la derecha"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar px-5 sm:px-10 pb-3 scroll-smooth"
      >
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item)}
            className="group relative flex-shrink-0 w-[265px] sm:w-[320px] text-left focus:outline-none cursor-pointer"
          >
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 shadow-2xl transition-all duration-300 group-hover:scale-[1.03] group-hover:border-white/30">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

              {item.badge && (
                <span className="absolute top-3 left-3 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-white/95">
                  {item.badge}
                </span>
              )}

              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-white/60 font-medium">
                    {item.category}
                  </p>
                  <h3 className="text-sm sm:text-base font-semibold text-white leading-snug truncate">
                    {item.title}
                  </h3>
                </div>
                <span className="flex-shrink-0 px-2.5 py-1 rounded-lg bg-white/15 backdrop-blur-md text-xs font-semibold text-white border border-white/15">
                  ${item.price}
                </span>
              </div>
            </div>

            {showRank ? (
              <div className="mt-2.5 flex items-center gap-3 px-1">
                <span className="text-4xl font-bold tracking-tighter text-white/30 group-hover:text-white/75 transition">
                  {item.trendingRank}
                </span>
                <p className="text-xs text-white/60 line-clamp-2 leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            ) : (
              <p className="mt-2 px-1 text-xs text-white/55 truncate">
                {item.subtitle}
              </p>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedOption, setSelectedOption] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  const heroItem = CATALOG_ITEMS[0];
  const categories = ['Todos', 'Cuadros', 'Sublimación', 'Combos'];

  const openModal = (item) => {
    setSelectedItem(item);
    setSelectedOption(item.options?.[0] || 'Estándar');
    setCustomNote('');
    setQuantity(1);
  };

  const handleWhatsAppOrder = () => {
    if (!selectedItem) return;
    const total = selectedItem.price * quantity;
    const message = [
      `Hola *${BRAND_NAME}*, quiero encargar un detalle personalizado:`,
      `• *Producto:* ${selectedItem.title}`,
      `• *Opción:* ${selectedOption}`,
      `• *Cantidad:* ${quantity}`,
      `• *Total estimado:* $${total}`,
      customNote.trim() ? `• *Idea / Dedicatoria:* ${customNote.trim()}` : null,
      `\n¿Me confirman disponibilidad para enviar la foto o diseño?`,
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const filteredItems = CATALOG_ITEMS.filter((item) => {
    const matchesCat =
      activeCategory === 'Todos' || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const trendingItems = CATALOG_ITEMS.filter((i) => i.trendingRank).sort(
    (a, b) => a.trendingRank - b.trendingRank
  );
  const sublimacionItems = CATALOG_ITEMS.filter(
    (i) => i.category === 'Sublimación'
  );
  const cuadrosItems = CATALOG_ITEMS.filter((i) => i.category === 'Cuadros');

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <header className="fixed top-0 inset-x-0 z-40 bg-black/75 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-white text-black flex items-center justify-center font-bold shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="font-semibold tracking-tight text-base sm:text-lg block leading-none">
                {BRAND_NAME}
              </span>
              <span className="text-[10px] text-white/50 tracking-wider uppercase hidden sm:block">
                {BRAND_TAGLINE}
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-white text-black shadow'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>

          <div className="relative w-40 sm:w-56">
            <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar regalo..."
              className="w-full pl-8 pr-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-white/30"
            />
          </div>
        </div>
      </header>

      <section className="relative pt-16">
        <div className="relative h-[72vh] min-h-[480px] max-h-[720px] w-full overflow-hidden">
          <img
            src={heroItem.image}
            alt={heroItem.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent" />

          <div className="absolute inset-0 max-w-7xl mx-auto px-5 sm:px-10 flex flex-col justify-end pb-12 sm:pb-16">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/15 text-[11px] font-semibold tracking-wider uppercase mb-4">
                <Award className="w-3.5 h-3.5 text-amber-300" />
                Colección Destacada · {BRAND_NAME}
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                Regalos que cuentan tu historia.
              </h1>

              <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                Sublimación de alta definición, cuadros personalizados y cajas
                sorpresa diseñadas a medida en nuestro taller creativo.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => openModal(heroItem)}
                  className="px-6 py-3 rounded-xl bg-white text-black font-semibold text-sm flex items-center gap-2 hover:bg-white/90 transition shadow-lg cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Personalizar ahora
                </button>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hola ${BRAND_NAME}, quiero cotizar un regalo personalizado.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/15 text-white font-medium text-sm flex items-center gap-2 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  Hablar con el taller
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="md:hidden px-5 pt-3 pb-3 flex gap-2 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium flex-shrink-0 border transition cursor-pointer ${
              activeCategory === cat
                ? 'bg-white text-black border-white'
                : 'bg-white/5 text-white/70 border-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <main className="pb-20">
        {activeCategory !== 'Todos' || searchQuery.trim() !== '' ? (
          <section className="max-w-7xl mx-auto px-5 sm:px-10 pt-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-semibold">
                {searchQuery
                  ? `Resultados para "${searchQuery}"`
                  : `Categoría: ${activeCategory}`}
              </h2>
              <button
                onClick={() => {
                  setActiveCategory('Todos');
                  setSearchQuery('');
                }}
                className="text-xs text-white/60 hover:text-white underline cursor-pointer"
              >
                Ver todo el catálogo
              </button>
            </div>

            {filteredItems.length === 0 ? (
              <div className="py-16 text-center rounded-3xl bg-white/5 border border-white/10">
                <p className="text-white/60 text-sm">
                  No encontramos productos con ese filtro. Escríbenos por
                  WhatsApp y lo diseñamos a medida.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => openModal(item)}
                    className="group text-left rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 hover:border-white/30 transition cursor-pointer"
                  >
                    <div className="aspect-[16/10] overflow-hidden relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md text-xs font-semibold border border-white/10">
                        ${item.price}
                      </span>
                    </div>
                    <div className="p-4">
                      <span className="text-[11px] uppercase tracking-wider text-white/50">
                        {item.category}
                      </span>
                      <h3 className="text-base font-semibold mt-0.5">
                        {item.title}
                      </h3>
                      <p className="text-xs text-white/60 mt-1 line-clamp-2">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            <MediaRow
              title="Top 5 en Alas Dulces"
              subtitle="Los detalles más encargados esta semana"
              items={trendingItems}
              onSelect={openModal}
              showRank={true}
            />

            <MediaRow
              title="Sublimación Personalizada"
              subtitle="Tazas mágicas, franelas y termos con acabado profesional"
              items={sublimacionItems}
              onSelect={openModal}
            />

            <MediaRow
              title="Cuadros & Arte para Regalar"
              subtitle="Piezas decorativas listas para colgar o regalar"
              items={cuadrosItems}
              onSelect={openModal}
            />
          </>
        )}

        <section className="max-w-7xl mx-auto px-5 sm:px-10 mt-12">
          <div className="rounded-3xl bg-zinc-950/90 border border-white/10 p-6 sm:p-10">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight mb-6">
              Tu regalo listo en 3 pasos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <Gift className="w-6 h-6 text-white mb-3" />
                <h3 className="font-semibold text-base">1. Elige la base</h3>
                <p className="text-xs sm:text-sm text-white/60 mt-1.5 leading-relaxed">
                  Selecciona el cuadro, taza, franela o box sorpresa que más se
                  adapte a la ocasión.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <Palette className="w-6 h-6 text-white mb-3" />
                <h3 className="font-semibold text-base">
                  2. Envía tu foto o idea
                </h3>
                <p className="text-xs sm:text-sm text-white/60 mt-1.5 leading-relaxed">
                  Nos escribes por WhatsApp con tu imagen, canción o frase y te
                  mostramos una vista previa digital.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <Heart className="w-6 h-6 text-white mb-3" />
                <h3 className="font-semibold text-base">
                  3. Producimos y entregamos
                </h3>
                <p className="text-xs sm:text-sm text-white/60 mt-1.5 leading-relaxed">
                  Sublimamos y armamos cada pieza en nuestro taller con
                  acabado impecable listo para sorprender.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 px-5 sm:px-10 text-center sm:text-left">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>
            © {new Date().getFullYear()} {BRAND_NAME} · Taller Creativo. Todos
            los derechos reservados.
          </p>
          <p>Sublimación · Cuadros Personalizados · Regalos a Medida</p>
        </div>
      </footer>

      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl bg-zinc-950 border border-white/15 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItem(null)}
              aria-label="Cerrar"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/65 hover:bg-black text-white border border-white/15 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-60 sm:h-72 w-full">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-[11px] uppercase tracking-wider text-white/60 font-semibold">
                  {selectedItem.category} · Entrega en {selectedItem.turnaround}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-0.5">
                  {selectedItem.title}
                </h2>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-white/75 leading-relaxed">
                {selectedItem.description}
              </p>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2">
                  Elige presentación o medida
                </label>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedOption(opt)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition cursor-pointer ${
                        selectedOption === opt
                          ? 'bg-white text-black border-white'
                          : 'bg-white/5 text-white/80 border-white/10 hover:border-white/25'
                      }`}
                    >
                      {selectedOption === opt && <Check className="w-3.5 h-3.5" />}
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/50 font-semibold mb-2">
                  Dedicatoria, canción o idea (opcional)
                </label>
                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Ej: Foto juntos + canción 'Yellow' + frase corta..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-white/30"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-white/10">
                <div className="flex items-center justify-between sm:justify-start gap-4">
                  <div className="flex items-center rounded-xl bg-white/5 border border-white/10">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3 py-2 text-sm font-bold text-white/80 hover:text-white cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-3 text-sm font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3 py-2 text-sm font-bold text-white/80 hover:text-white cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <div>
                    <span className="text-[11px] text-white/50 block">
                      Total estimado
                    </span>
                    <span className="text-xl font-bold text-white">
                      ${selectedItem.price * quantity}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleWhatsAppOrder}
                  className="px-6 py-3.5 rounded-xl bg-white text-black font-semibold text-sm flex items-center justify-center gap-2 hover:bg-white/90 transition shadow-lg cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Encargar por WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}