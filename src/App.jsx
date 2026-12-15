import React, { useState, useRef, useEffect } from 'react';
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
  Trash2,
  Plus,
  Minus,
  Clock,
  FileText,
  Share2,
  ChevronDown,
  MapPin,
  Calendar,
} from 'lucide-react';

// Número de WhatsApp destino en formato internacional (Venezuela: 58 + 4125113763)
const WHATSAPP_NUMBER = '584125113763';
const WHATSAPP_DISPLAY = '0412-5113763';
const BRAND_NAME = 'Alas Dulces';
const BRAND_TAGLINE = 'Taller Creativo · Sublimación, Detalles & Regalos';
const CART_STORAGE_KEY = 'alas_dulces_cart_v1';

const ADDON_EXTRAS = [
  { id: 'tarjeta', label: 'Tarjeta dedicatoria impresa', price: 1 },
  { id: 'globo', label: 'Globo metalizado / burbuja', price: 3 },
  { id: 'envoltura', label: 'Envoltura especial / bolsa', price: 2 },
];

const FAQ_ITEMS = [
  {
    q: '¿Con cuánta anticipación debo encargar?',
    a: 'La mayoría de piezas salen en 24 a 48 horas según la carga del taller y el nivel de personalización. Si necesitas algo para hoy mismo, escríbenos por WhatsApp para confirmar disponibilidad inmediata.',
  },
  {
    q: '¿Cómo envío la foto, nombre o diseño para sublimar o armar?',
    a: 'Armas tu pedido aquí, descargas tu recibo en PDF si deseas guardarlo y al abrir WhatsApp envías la foto en buena resolución junto con tu nota, nombre, edad o temática.',
  },
  {
    q: '¿Hacen entregas o retiro en el taller?',
    a: 'Puedes coordinar retiro en el taller o delivery según tu ubicación. En el resumen del pedido puedes indicar si prefieres retiro o entrega y tu zona de referencia.',
  },
  {
    q: '¿Qué métodos de pago aceptan?',
    a: 'Coordinamos directamente por WhatsApp al confirmar tu pedido y los detalles finales antes de iniciar la producción.',
  },
];

const CATALOG_ITEMS = [
  {
    id: 'ramos-detalles',
    title: 'Ramos Temáticos & Flores',
    subtitle: 'Arreglos armados a mano para cumpleaños, mamá o sorpresas',
    category: 'Arreglos y Ramos',
    occasions: ['Para mamá', 'Cumpleaños'],
    occasionTag: 'Ideal Mamá & Cumpleaños',
    badge: 'MÁS PEDIDO',
    trendingRank: 1,
    featured: true,
    price: 15,
    image:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=85',
    description:
      'Ramos personalizados con flores, detalles dulces, cinta y envoltura cuidada al detalle. Se adaptan al color, temática y presupuesto que busques.',
    options: ['Ramo Pequeño', 'Ramo Mediano', 'Ramo Especial con Globo'],
    turnaround: '24 horas',
  },
  {
    id: 'cajas-regalo',
    title: 'Cajas Sorpresa & Detalles',
    subtitle: 'Presentaciones listas para regalar con dedicatoria',
    category: 'Cajas y Regalos',
    occasions: ['Para mamá', 'Cumpleaños', 'Graduación'],
    occasionTag: 'Listas para Sorprender',
    badge: 'NUEVO',
    trendingRank: 2,
    featured: true,
    price: 20,
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1600&q=85',
    description:
      'Cajas decoradas y armadas a medida para cumpleaños, aniversarios, graduaciones o fechas especiales, combinando detalles impresos y complementos.',
    options: ['Cumpleaños / Aniversario', 'Mamá / Fechas Especiales', 'Graduación / Combo'],
    turnaround: '24 a 48 horas',
  },
  {
    id: 'tazas-sublimadas',
    title: 'Tazas Personalizadas',
    subtitle: 'Fotos, frases, personajes o diseños a todo color',
    category: 'Sublimación',
    occasions: ['Cumpleaños', 'Graduación', 'Detalles rápidos'],
    occasionTag: 'Con Foto o Frase',
    badge: 'CLÁSICO',
    trendingRank: 3,
    featured: true,
    price: 8,
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1600&q=85',
    description:
      'Tazas sublimadas con imágenes nítidas y colores vivos. Ideales para regalos personalizados, recuerdos o detalles corporativos.',
    options: ['11 oz Estándar', 'Con Foto o Frase', 'Con Caja de Regalo'],
    turnaround: '24 horas',
  },
  {
    id: 'franelas-sublimadas',
    title: 'Franelas Personalizadas',
    subtitle: 'Estampados con fotos, ilustraciones o diseños especiales',
    category: 'Sublimación',
    occasions: ['Cumpleaños', 'Graduación'],
    occasionTag: 'Diseño a Medida',
    badge: 'PERSONALIZABLE',
    trendingRank: 4,
    price: 12,
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=85',
    description:
      'Franelas estampadas por encargo para regalos, parejas, celebraciones o diseños exclusivos del taller.',
    options: ['Talla S', 'Talla M', 'Talla L', 'Talla XL'],
    turnaround: '24 a 48 horas',
  },
  {
    id: 'cake-toppers',
    title: 'Toppers para Tortas',
    subtitle: 'Diseños en capas con nombre, edad y temática favorita',
    category: 'Toppers y Papelería',
    occasions: ['Cumpleaños', 'Graduación', 'Detalles rápidos'],
    occasionTag: 'Nombre, Edad & Brillo',
    badge: 'DESTACADO',
    trendingRank: 5,
    price: 7,
    image:
      'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=1400&q=85',
    description:
      'Toppers decorativos elaborados a mano con personajes, brillos y detalles personalizados para coronar tortas infantiles o de celebración.',
    options: ['Infantil / Personaje', 'Cumpleaños / Nombre', 'Graduación / Brillo'],
    turnaround: '24 horas',
  },
  {
    id: 'llaveros-stickers',
    title: 'Llaveros & Stickers Personalizados',
    subtitle: 'Recuerdos pequeños, etiquetas y planchas hechas a medida',
    category: 'Toppers y Papelería',
    occasions: ['Graduación', 'Detalles rápidos'],
    occasionTag: 'Recuerdos & Etiquetas',
    badge: 'DETALLE RÁPIDO',
    price: 6,
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1400&q=85',
    description:
      'Llaveros con foto o diseño y planchas de stickers/etiquetas personalizadas para regalos, marcas o eventos.',
    options: ['Llavero Personalizado', 'Plancha de Stickers', 'Pack Combinado'],
    turnaround: '24 horas',
  },
];

function escapeHtml(text = '') {
  return String(text)
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '"');
}

function MediaRow({ title, subtitle, items, onSelect, showRank = false }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (!rowRef.current) return;
    const amount = direction === 'left' ? -560 : 560;
    rowRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section className="group/row relative py-7">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white flex items-center gap-1.5">
            {title}
            <ChevronRight className="w-5 h-5 text-[#EE2C5A]" />
          </h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-white/55 mt-0.5">{subtitle}</p>
          )}
        </div>

        <div className="hidden sm:flex items-center gap-2 opacity-0 group-hover/row:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => scroll('left')}
            aria-label="Deslizar a la izquierda"
            className="p-2 rounded-full bg-[#19152F]/90 hover:bg-[#EE2C5A] border border-white/15 text-white transition-all duration-300 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            aria-label="Deslizar a la derecha"
            className="p-2 rounded-full bg-[#19152F]/90 hover:bg-[#EE2C5A] border border-white/15 text-white transition-all duration-300 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        className="group/list flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar px-5 sm:px-10 py-2 scroll-smooth"
      >
        {items.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => onSelect(item)}
            className="group/card relative flex-shrink-0 w-[265px] sm:w-[325px] text-left focus:outline-none transition-all duration-300 group-hover/list:opacity-75 hover:!opacity-100 cursor-pointer"
          >
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#19152F] border border-white/10 ring-1 ring-white/10 shadow-xl shadow-black/50 transition-all duration-300 group-hover/card:scale-[1.04] group-hover/card:border-[#EE2C5A]/75 group-hover/card:shadow-2xl group-hover/card:shadow-[#EE2C5A]/20">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0914]/60 via-transparent to-transparent" />

              {item.badge && (
                <span
                  className={`absolute top-3 left-3 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full shadow-md ${
                    idx % 2 === 0
                      ? 'bg-[#EE2C5A] text-white'
                      : 'bg-[#19152F]/80 backdrop-blur-md border border-white/20 text-white'
                  }`}
                >
                  {item.badge}
                </span>
              )}

              <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-[#0b0914]/85 backdrop-blur-md text-xs font-bold text-white border border-white/15">
                ${item.price}
              </span>
            </div>

            {showRank ? (
              <div className="mt-3 flex items-start gap-3.5 px-0.5">
                <span className="text-4xl font-extrabold leading-none tracking-tighter text-white/25 group-hover/card:text-[#EE2C5A] transition-colors duration-300">
                  {item.trendingRank}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[10px] uppercase tracking-wider text-[#EE2C5A] font-semibold truncate">
                      {item.category}
                    </p>
                    {item.occasionTag && (
                      <span className="text-[10px] text-white/45 truncate">
                        {item.occasionTag}
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-white leading-snug truncate">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/55 line-clamp-1 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-3 px-0.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] uppercase tracking-wider text-[#EE2C5A] font-semibold truncate">
                    {item.category}
                  </p>
                  {item.occasionTag && (
                    <span className="text-[10px] text-white/45 truncate">
                      {item.occasionTag}
                    </span>
                  )}
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-white leading-snug truncate mt-0.5">
                  {item.title}
                </h3>
                <p className="text-xs text-white/55 truncate mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [activeOccasion, setActiveOccasion] = useState('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroIndex, setHeroIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedOption, setSelectedOption] = useState('');
  const [selectedAddonIds, setSelectedAddonIds] = useState([]);
  const [customNote, setCustomNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [deliveryDate, setDeliveryDate] = useState('Mañana');
  const [deliveryMode, setDeliveryMode] = useState('Retiro en taller');
  const [deliveryZone, setDeliveryZone] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const [sharedCatalog, setSharedCatalog] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
  }, [cart]);

  const featuredItems = CATALOG_ITEMS.filter((item) => item.featured);
  const heroItem = featuredItems[heroIndex] || CATALOG_ITEMS[0];

  const isPaused =
    Boolean(selectedItem) ||
    isCartOpen ||
    searchQuery.trim() !== '' ||
    activeCategory !== 'Todos' ||
    activeOccasion !== 'Todas';

  useEffect(() => {
    if (featuredItems.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % featuredItems.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [featuredItems.length, isPaused]);

  const categories = [
    'Todos',
    'Arreglos y Ramos',
    'Cajas y Regalos',
    'Sublimación',
    'Toppers y Papelería',
  ];

  const occasions = [
    'Todas',
    'Para mamá',
    'Cumpleaños',
    'Graduación',
    'Detalles rápidos',
  ];

  const openModal = (item) => {
    setSelectedItem(item);
    setSelectedOption(item.options?.[0] || 'Estándar');
    setSelectedAddonIds([]);
    setCustomNote('');
    setQuantity(1);
    setAddedFeedback(false);
  };

  const toggleAddon = (addonId) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const currentAddons = ADDON_EXTRAS.filter((a) =>
    selectedAddonIds.includes(a.id)
  );
  const addonsUnitTotal = currentAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPriceWithAddons = selectedItem
    ? selectedItem.price + addonsUnitTotal
    : 0;

  const addToCart = () => {
    if (!selectedItem) return;
    const cleanNote = customNote.trim();
    const sortedAddons = [...currentAddons].sort((a, b) =>
      a.id.localeCompare(b.id)
    );
    const addonLabels = sortedAddons.map((a) => a.label);
    const cartKey = `${selectedItem.id}__${selectedOption}__${addonLabels.join(
      '|'
    )}__${cleanNote}`;

    setCart((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.cartKey === cartKey);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          cartKey,
          id: selectedItem.id,
          title: selectedItem.title,
          unitPrice: unitPriceWithAddons,
          addons: addonLabels,
          option: selectedOption,
          note: cleanNote,
          quantity,
        },
      ];
    });

    setCartPulse(true);
    setTimeout(() => setCartPulse(false), 450);

    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      setSelectedItem(null);
    }, 550);
  };

  const updateCartQty = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  };

  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalEstimated = cart.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0
  );

  const cleanDateText = deliveryDate.trim() || 'Por coordinar';
  const zoneText =
    deliveryMode === 'Delivery' && deliveryZone.trim()
      ? deliveryZone.trim()
      : '';

  const buildOrderMessage = () => {
    const lines = cart.map((entry, idx) => {
      const subtotal = entry.unitPrice * entry.quantity;
      const addonsPart =
        entry.addons && entry.addons.length > 0
          ? `\n   _Extras:_ ${entry.addons.join(', ')}`
          : '';
      const notePart = entry.note ? `\n   _Nota:_ ${entry.note}` : '';
      return `${idx + 1}. *${entry.title}* (${entry.option}) x${entry.quantity} — $${subtotal}${addonsPart}${notePart}`;
    });

    return [
      `Hola *${BRAND_NAME}* (${WHATSAPP_DISPLAY}), este es el detalle de mi pedido:`,
      '',
      ...lines,
      '',
      `*Fecha requerida:* ${cleanDateText}`,
      `*Entrega:* ${deliveryMode}${zoneText ? ` (${zoneText})` : ''}`,
      `*Total estimado:* $${totalEstimated}`,
      '¿Me confirman disponibilidad para enviar fotos o detalles del diseño?',
    ].join('\n');
  };

  const sendCartWhatsApp = () => {
    if (cart.length === 0) return;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      buildOrderMessage()
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const downloadPdfReceipt = () => {
    if (cart.length === 0) return;

    const receiptWindow = window.open('', '_blank', 'width=820,height=920');
    if (!receiptWindow) return;

    const folio = `AD-${String(Date.now()).slice(-6)}`;
    const nowFormatted = new Date().toLocaleString('es-VE', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const rowsHtml = cart
      .map((entry, idx) => {
        const subtotal = entry.unitPrice * entry.quantity;
        const extrasHtml =
          entry.addons && entry.addons.length > 0
            ? `<div class="meta">Extras: ${escapeHtml(entry.addons.join(', '))}</div>`
            : '';
        const noteHtml = entry.note
          ? `<div class="note">Detalle / Dedicatoria: ${escapeHtml(entry.note)}</div>`
          : '';

        return `
          <tr>
            <td class="idx">${idx + 1}</td>
            <td>
              <div class="item-title">${escapeHtml(entry.title)}</div>
              <div class="meta">Presentación: ${escapeHtml(entry.option)} · $${entry.unitPrice} c/u</div>
              ${extrasHtml}
              ${noteHtml}
            </td>
            <td class="center">${entry.quantity}</td>
            <td class="right bold">$${subtotal}</td>
          </tr>
        `;
      })
      .join('');

    const receiptHtml = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Recibo ${escapeHtml(BRAND_NAME)} - ${escapeHtml(folio)}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #0b0914;
      color: #ffffff;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      padding: 28px 18px;
    }
    .sheet {
      max-width: 720px;
      margin: 0 auto;
      background: #19152f;
      border: 1px solid rgba(255,255,255,0.14);
      border-radius: 24px;
      overflow: hidden;
      box-shadow: 0 24px 60px rgba(0,0,0,0.55);
    }
    .header {
      background: linear-gradient(135deg, #19152f 0%, #2a1336 65%, #ee2c5a 160%);
      padding: 28px 32px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
      border-bottom: 1px solid rgba(255,255,255,0.12);
    }
    .brand-badge {
      display: inline-block;
      background: #ee2c5a;
      color: #ffffff;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 4px 10px;
      border-radius: 999px;
      margin-bottom: 8px;
    }
    .brand-name {
      font-size: 28px;
      font-weight: 800;
      letter-spacing: -0.02em;
    }
    .brand-tag {
      font-size: 12px;
      color: rgba(255,255,255,0.72);
      margin-top: 4px;
    }
    .receipt-meta {
      text-align: right;
      font-size: 12px;
      color: rgba(255,255,255,0.8);
      line-height: 1.6;
    }
    .folio {
      font-size: 14px;
      font-weight: 700;
      color: #ff6b8b;
    }
    .body {
      padding: 28px 32px;
    }
    .info-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-bottom: 24px;
    }
    .info-box {
      background: #0b0914;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 14px;
      padding: 12px 14px;
    }
    .info-label {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: rgba(255,255,255,0.5);
      margin-bottom: 4px;
    }
    .info-val {
      font-size: 13px;
      font-weight: 600;
      color: #ffffff;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 22px;
    }
    th {
      text-align: left;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: rgba(255,255,255,0.55);
      padding: 10px 8px;
      border-bottom: 1px solid rgba(255,255,255,0.14);
    }
    th.center, td.center { text-align: center; }
    th.right, td.right { text-align: right; }
    td {
      padding: 14px 8px;
      border-bottom: 1px solid rgba(255,255,255,0.08);
      vertical-align: top;
      font-size: 13px;
    }
    td.idx { color: rgba(255,255,255,0.45); width: 28px; }
    .item-title { font-weight: 700; color: #ffffff; }
    .meta { font-size: 12px; color: rgba(255,255,255,0.68); margin-top: 3px; }
    .note {
      font-size: 12px;
      color: #ff9cb2;
      margin-top: 4px;
      background: rgba(238,44,90,0.12);
      padding: 5px 8px;
      border-radius: 8px;
    }
    .bold { font-weight: 700; }
    .total-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #0b0914;
      border: 1px solid rgba(238,44,90,0.45);
      border-radius: 16px;
      padding: 16px 20px;
      margin-bottom: 18px;
    }
    .total-label {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: rgba(255,255,255,0.65);
    }
    .total-amount {
      font-size: 26px;
      font-weight: 800;
      color: #ee2c5a;
    }
    .footer-note {
      font-size: 12px;
      color: rgba(255,255,255,0.62);
      line-height: 1.6;
    }
    .actions {
      max-width: 720px;
      margin: 18px auto 0;
      display: flex;
      gap: 12px;
      justify-content: flex-end;
    }
    button.btn-print {
      background: #ee2c5a;
      color: #fff;
      border: none;
      padding: 12px 20px;
      border-radius: 12px;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
    }
    @media print {
      body { background: #ffffff; color: #111111; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .actions { display: none; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="header">
      <div>
        <div class="brand-badge">Recibo de Pedido</div>
        <div class="brand-name">${escapeHtml(BRAND_NAME)}</div>
        <div class="brand-tag">${escapeHtml(BRAND_TAGLINE)}</div>
      </div>
      <div class="receipt-meta">
        <div class="folio">Folio #${escapeHtml(folio)}</div>
        <div>${escapeHtml(nowFormatted)}</div>
        <div>WhatsApp: ${escapeHtml(WHATSAPP_DISPLAY)}</div>
      </div>
    </div>

    <div class="body">
      <div class="info-grid">
        <div class="info-box">
          <div class="info-label">Fecha requerida</div>
          <div class="info-val">${escapeHtml(cleanDateText)}</div>
        </div>
        <div class="info-box">
          <div class="info-label">Modalidad</div>
          <div class="info-val">${escapeHtml(deliveryMode)}</div>
        </div>
        <div class="info-box">
          <div class="info-label">Sector / Referencia</div>
          <div class="info-val">${escapeHtml(zoneText || 'Por coordinar')}</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Descripción del encargo</th>
            <th class="center">Cant.</th>
            <th class="right">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      <div class="total-bar">
        <div class="total-label">Total estimado (${totalItemsCount} ${
      totalItemsCount === 1 ? 'artículo' : 'artículos'
    })</div>
        <div class="total-amount">$${totalEstimated}</div>
      </div>

      <p class="footer-note">
        Comprobante generado desde el catálogo de <strong>${escapeHtml(
          BRAND_NAME
        )}</strong>. Envía este recibo y tus fotos o referencias al WhatsApp <strong>${escapeHtml(
      WHATSAPP_DISPLAY
    )}</strong> para confirmar disponibilidad y producción.
      </p>
    </div>
  </div>

  <div class="actions">
    <button class="btn-print" onclick="window.print()">Guardar / Imprimir PDF</button>
  </div>

  <script>
    window.addEventListener('load', function () {
      setTimeout(function () {
        window.print();
      }, 300);
    });
  </script>
</body>
</html>`;

    receiptWindow.document.open();
    receiptWindow.document.write(receiptHtml);
    receiptWindow.document.close();
  };

  const handleShareCatalog = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: `${BRAND_NAME} · Catálogo`,
      text: `Mira los regalos y detalles personalizados de ${BRAND_NAME}:`,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setSharedCatalog(true);
        setTimeout(() => setSharedCatalog(false), 2000);
      }
    } catch {
      // Si el usuario cancela el menú nativo de compartir, no mostrar error
    }
  };

  const hasActiveFilter =
    activeCategory !== 'Todos' ||
    activeOccasion !== 'Todas' ||
    searchQuery.trim() !== '';

  const filteredItems = CATALOG_ITEMS.filter((item) => {
    const matchesCat =
      activeCategory === 'Todos' || item.category === activeCategory;
    const matchesOccasion =
      activeOccasion === 'Todas' ||
      (item.occasions && item.occasions.includes(activeOccasion));
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesOccasion && matchesSearch;
  });

  const trendingItems = CATALOG_ITEMS.filter((i) => i.trendingRank).sort(
    (a, b) => a.trendingRank - b.trendingRank
  );
  const detallesItems = CATALOG_ITEMS.filter(
    (i) => i.category === 'Arreglos y Ramos' || i.category === 'Cajas y Regalos'
  );
  const sublimacionYToppersItems = CATALOG_ITEMS.filter(
    (i) => i.category === 'Sublimación' || i.category === 'Toppers y Papelería'
  );

  return (
    <div className="min-h-screen bg-[#0b0914] text-white selection:bg-[#EE2C5A] selection:text-white">
      <header className="fixed top-0 inset-x-0 z-40 bg-gradient-to-b from-[#0b0914]/90 via-[#19152F]/75 to-transparent backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 h-16 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#EE2C5A] text-white flex items-center justify-center font-bold shadow-md shadow-[#EE2C5A]/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="font-semibold tracking-tight text-base sm:text-lg block leading-none">
                {BRAND_NAME}
              </span>
              <span className="text-[10px] text-white/55 tracking-wider uppercase hidden sm:block">
                {BRAND_TAGLINE}
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-1 bg-[#0b0914]/75 p-1 rounded-full border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#EE2C5A] text-white shadow'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative w-32 sm:w-48">
              <Search className="w-3.5 h-3.5 text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar regalo..."
                className="w-full pl-8 pr-3 py-1.5 rounded-full bg-[#0b0914]/75 border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#EE2C5A] transition-colors"
              />
            </div>

            <button
              onClick={handleShareCatalog}
              aria-label="Compartir catálogo"
              className="px-2.5 py-1.5 rounded-full bg-[#19152F] hover:bg-white/10 border border-white/15 text-xs font-medium flex items-center gap-1.5 transition-all duration-300 cursor-pointer"
            >
              {sharedCatalog ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#EE2C5A]" />
                  <span className="hidden md:inline">Enlace copiado</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#EE2C5A]" />
                  <span className="hidden md:inline">Compartir</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Abrir pedido"
              className={`relative px-3 py-1.5 rounded-full bg-[#19152F] hover:bg-[#EE2C5A]/20 border border-white/15 hover:border-[#EE2C5A]/50 text-xs font-semibold flex items-center gap-1.5 transition-all duration-300 cursor-pointer ${
                cartPulse ? 'scale-105 border-[#EE2C5A]' : ''
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-[#EE2C5A]" />
              <span className="hidden sm:inline">Pedido</span>
              {totalItemsCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#EE2C5A] text-white text-[10px] font-bold">
                  {totalItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#EE2C5A]/20 blur-3xl" />

        <div className="relative h-[78vh] min-h-[540px] max-h-[820px] w-full overflow-hidden">
          <img
            key={heroItem.id}
            src={heroItem.image}
            alt={heroItem.title}
            className="w-full h-full object-cover object-center transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0914] via-[#19152F]/45 to-[#0b0914]/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0914]/95 via-[#19152F]/55 to-transparent" />

          <div className="absolute inset-0 max-w-7xl mx-auto px-5 sm:px-10 flex flex-col justify-end pb-12 sm:pb-16">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#19152F]/85 backdrop-blur-md border border-[#EE2C5A]/50 text-[11px] font-semibold tracking-wider uppercase mb-4">
                <Award className="w-3.5 h-3.5 text-[#EE2C5A]" />
                Destacado · {heroItem.category}
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.06]">
                {heroItem.title}
              </h1>

              <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed line-clamp-2">
                {heroItem.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => openModal(heroItem)}
                  className="px-6 py-3.5 rounded-xl bg-[#EE2C5A] text-white font-semibold text-sm flex items-center gap-2 hover:bg-[#d8224d] transition-all duration-300 shadow-lg shadow-[#EE2C5A]/30 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Personalizar · ${heroItem.price}
                </button>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hola ${BRAND_NAME}, quiero cotizar un regalo personalizado.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-xl bg-[#19152F]/85 hover:bg-[#19152F] backdrop-blur-md border border-white/15 hover:border-white/35 text-white font-medium text-sm flex items-center gap-2 transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4 text-[#EE2C5A]" />
                  Hablar con el taller
                </a>
              </div>

              <div className="mt-7 flex items-center gap-2.5">
                {featuredItems.map((feat, idx) => {
                  const isCurrent = heroIndex === idx;
                  return (
                    <button
                      key={feat.id}
                      onClick={() => setHeroIndex(idx)}
                      aria-label={`Ver destacado: ${feat.title}`}
                      className="relative h-1.5 w-10 rounded-full bg-white/25 overflow-hidden transition-all duration-300 cursor-pointer"
                    >
                      {isCurrent && (
                        <span
                          key={`${heroItem.id}-${isPaused ? 'paused' : 'run'}`}
                          style={{
                            animationPlayState: isPaused ? 'paused' : 'running',
                          }}
                          className="block h-full bg-[#EE2C5A] rounded-full animate-hero-progress"
                        />
                      )}
                    </button>
                  );
                })}
                <span className="ml-2 text-[11px] text-white/50">
                  {heroIndex + 1} / {featuredItems.length} destacados
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-10 pt-3 pb-2 space-y-2.5">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] uppercase tracking-wider text-white/45 font-semibold flex-shrink-0 mr-1">
            Ocasión:
          </span>
          {occasions.map((occ) => (
            <button
              key={occ}
              onClick={() => setActiveOccasion(occ)}
              className={`px-3.5 py-1 rounded-full text-xs font-medium flex-shrink-0 border transition-all duration-300 cursor-pointer ${
                activeOccasion === occ
                  ? 'bg-[#EE2C5A]/20 text-white border-[#EE2C5A]'
                  : 'bg-[#19152F]/70 text-white/65 border-white/10 hover:text-white'
              }`}
            >
              {occ}
            </button>
          ))}
        </div>

        <div className="lg:hidden flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium flex-shrink-0 border transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#EE2C5A] text-white border-[#EE2C5A]'
                  : 'bg-[#19152F] text-white/75 border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <main className="relative pb-24">
        <div className="pointer-events-none absolute top-1/3 right-0 w-80 h-80 rounded-full bg-[#EE2C5A]/10 blur-3xl" />

        {hasActiveFilter ? (
          <section className="max-w-7xl mx-auto px-5 sm:px-10 pt-4">
            <div className="flex items-center justify-between gap-3 mb-6">
              <h2 className="text-xl sm:text-2xl font-semibold">
                {searchQuery
                  ? `Resultados para "${searchQuery}"`
                  : activeOccasion !== 'Todas'
                  ? `Ideal para: ${activeOccasion}`
                  : `Categoría: ${activeCategory}`}
              </h2>
              <button
                onClick={() => {
                  setActiveCategory('Todos');
                  setActiveOccasion('Todas');
                  setSearchQuery('');
                }}
                className="text-xs text-[#EE2C5A] hover:underline cursor-pointer"
              >
                Ver todo el catálogo
              </button>
            </div>

            {filteredItems.length === 0 ? (
              <div className="py-16 text-center rounded-3xl bg-[#19152F]/70 border border-white/10">
                <p className="text-white/65 text-sm">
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
                    className="group text-left rounded-2xl overflow-hidden bg-[#19152F] border border-white/10 ring-1 ring-white/10 hover:border-[#EE2C5A]/65 transition-all duration-300 cursor-pointer"
                  >
                    <div className="aspect-[16/10] overflow-hidden relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-[#0b0914]/85 backdrop-blur-md text-xs font-bold border border-white/15">
                        ${item.price}
                      </span>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] uppercase tracking-wider text-[#EE2C5A] font-semibold">
                          {item.category}
                        </span>
                        {item.occasionTag && (
                          <span className="text-[10px] text-white/45">
                            {item.occasionTag}
                          </span>
                        )}
                      </div>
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
              subtitle="Lo más pedido en el taller para sorpresas y celebraciones"
              items={trendingItems}
              onSelect={openModal}
              showRank={true}
            />

            <MediaRow
              title="Ramos, Cajas y Regalos"
              subtitle="Arreglos temáticos y cajas armadas con dedicatoria"
              items={detallesItems}
              onSelect={openModal}
            />

            <MediaRow
              title="Sublimación, Toppers y Detalles"
              subtitle="Tazas, franelas, toppers de torta, llaveros y stickers"
              items={sublimacionYToppersItems}
              onSelect={openModal}
            />
          </>
        )}

        <section className="max-w-7xl mx-auto px-5 sm:px-10 mt-14">
          <div className="rounded-3xl bg-[#19152F]/85 backdrop-blur-xl border border-white/10 ring-1 ring-white/10 p-6 sm:p-10 shadow-2xl">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight mb-6">
              Tu regalo listo en 3 pasos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-[#0b0914]/65 border border-white/10 hover:border-[#EE2C5A]/45 transition-colors duration-300">
                <Gift className="w-6 h-6 text-[#EE2C5A] mb-3" />
                <h3 className="font-semibold text-base">1. Elige la base</h3>
                <p className="text-xs sm:text-sm text-white/65 mt-1.5 leading-relaxed">
                  Selecciona el ramo, caja sorpresa, topper, taza o franela
                  que mejor combine con la ocasión.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#0b0914]/65 border border-white/10 hover:border-[#EE2C5A]/45 transition-colors duration-300">
                <Palette className="w-6 h-6 text-[#EE2C5A] mb-3" />
                <h3 className="font-semibold text-base">
                  2. Envía tu foto o idea
                </h3>
                <p className="text-xs sm:text-sm text-white/65 mt-1.5 leading-relaxed">
                  Escríbenos por WhatsApp con tu imagen, nombre, edad o temática
                  y coordinamos el diseño.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#0b0914]/65 border border-white/10 hover:border-[#EE2C5A]/45 transition-colors duration-300">
                <Heart className="w-6 h-6 text-[#EE2C5A] mb-3" />
                <h3 className="font-semibold text-base">
                  3. Producimos y entregamos
                </h3>
                <p className="text-xs sm:text-sm text-white/65 mt-1.5 leading-relaxed">
                  Preparamos cada pieza en nuestro taller con presentación
                  cuidada lista para sorprender.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 sm:px-10 mt-10">
          <div className="rounded-3xl bg-[#19152F]/70 backdrop-blur-xl border border-white/10 p-6 sm:p-8">
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight mb-4">
              Preguntas frecuentes del taller
            </h2>
            <div className="divide-y divide-white/10">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.q} className="py-3.5">
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left text-sm font-semibold text-white hover:text-[#EE2C5A] transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 flex-shrink-0 text-[#EE2C5A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-xs sm:text-sm text-white/65 leading-relaxed pr-6">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {totalItemsCount > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className={`fixed bottom-5 right-5 z-40 px-5 py-3.5 rounded-2xl bg-[#EE2C5A] hover:bg-[#d8224d] text-white font-semibold text-sm flex items-center gap-3 shadow-2xl shadow-[#EE2C5A]/40 border border-white/20 transition-all duration-300 cursor-pointer ${
            cartPulse ? 'scale-105' : ''
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Ver pedido ({totalItemsCount})</span>
          <span className="px-2 py-0.5 rounded-lg bg-[#0b0914]/40 text-xs font-bold">
            ${totalEstimated}
          </span>
        </button>
      )}

      <footer className="border-t border-white/10 bg-[#19152F]/40 py-8 px-5 sm:px-10 text-center sm:text-left">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} {BRAND_NAME} · Taller Creativo. Todos
            los derechos reservados.
          </p>
          <p>Sublimación · Ramos & Cajas · Toppers · Regalos a Medida</p>
        </div>
      </footer>

      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0b0914]/85 backdrop-blur-xl"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl bg-[#19152F] border border-white/15 ring-1 ring-white/10 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItem(null)}
              aria-label="Cerrar"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#0b0914]/75 hover:bg-[#0b0914] text-white border border-white/15 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-60 sm:h-72 w-full">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#19152F] via-[#19152F]/30 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-wider font-semibold">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EE2C5A] text-white">
                    {selectedItem.category}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0b0914]/75 text-white/80 border border-white/10">
                    <Clock className="w-3 h-3 text-[#EE2C5A]" />
                    {selectedItem.turnaround}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
                  {selectedItem.title}
                </h2>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-white/75 leading-relaxed">
                {selectedItem.description}
              </p>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/55 font-semibold mb-2">
                  Elige presentación o medida
                </label>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedOption(opt)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-all duration-200 cursor-pointer ${
                        selectedOption === opt
                          ? 'bg-[#EE2C5A] text-white border-[#EE2C5A]'
                          : 'bg-[#0b0914]/60 text-white/80 border-white/10 hover:border-[#EE2C5A]/50'
                      }`}
                    >
                      {selectedOption === opt && <Check className="w-3.5 h-3.5" />}
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/55 font-semibold mb-2">
                  Complementos opcionales
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {ADDON_EXTRAS.map((addon) => {
                    const active = selectedAddonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-3 rounded-xl text-left border transition-all duration-200 cursor-pointer ${
                          active
                            ? 'bg-[#EE2C5A]/20 border-[#EE2C5A] text-white'
                            : 'bg-[#0b0914]/60 border-white/10 text-white/75 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold">
                            +${addon.price}
                          </span>
                          {active && (
                            <Check className="w-3.5 h-3.5 text-[#EE2C5A]" />
                          )}
                        </div>
                        <p className="text-[11px] leading-snug mt-1">
                          {addon.label}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/55 font-semibold mb-2">
                  Dedicatoria, temática o idea (opcional)
                </label>
                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Ej: Girasoles + dedicatoria para mamá, o topper de 7 años..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0b0914]/65 border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#EE2C5A] transition-colors"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-white/10">
                <div className="flex items-center justify-between sm:justify-start gap-4">
                  <div className="flex items-center rounded-xl bg-[#0b0914]/65 border border-white/15">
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
                    <span className="text-[11px] text-white/55 block">
                      {selectedOption}
                      {addonsUnitTotal > 0 ? ` (+$${addonsUnitTotal} extras)` : ''}
                    </span>
                    <span className="text-xl font-bold text-white">
                      ${unitPriceWithAddons * quantity}
                    </span>
                  </div>
                </div>

                <button
                  onClick={addToCart}
                  className="px-6 py-3.5 rounded-xl bg-[#EE2C5A] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#d8224d] transition-all duration-300 shadow-lg shadow-[#EE2C5A]/30 cursor-pointer"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" />
                      Agregado al pedido
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      Agregar al pedido
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0b0914]/85 backdrop-blur-xl"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="relative w-full max-w-xl rounded-3xl bg-[#19152F] border border-white/15 ring-1 ring-white/10 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#EE2C5A]" />
                <h2 className="text-lg font-bold">Tu pedido en {BRAND_NAME}</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                aria-label="Cerrar pedido"
                className="p-2 rounded-full bg-[#0b0914]/70 hover:bg-[#0b0914] text-white border border-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              {cart.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-sm text-white/70">
                    Todavía no agregaste regalos a tu pedido.
                  </p>
                  <p className="text-xs text-white/50">
                    Toca cualquier producto del catálogo para elegir opción y
                    sumarlo aquí.
                  </p>
                </div>
              ) : (
                <>
                  {cart.map((entry) => (
                    <div
                      key={entry.cartKey}
                      className="p-4 rounded-2xl bg-[#0b0914]/65 border border-white/10 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-white truncate">
                          {entry.title}
                        </h3>
                        <p className="text-xs text-[#EE2C5A] font-medium mt-0.5">
                          {entry.option} · ${entry.unitPrice} c/u
                        </p>
                        {entry.addons && entry.addons.length > 0 && (
                          <p className="text-xs text-white/65 mt-0.5">
                            Extras: {entry.addons.join(', ')}
                          </p>
                        )}
                        {entry.note && (
                          <p className="text-xs text-white/60 mt-1 break-words">
                            Nota: {entry.note}
                          </p>
                        )}

                        <div className="mt-3 flex items-center gap-3">
                          <div className="flex items-center rounded-lg bg-[#19152F] border border-white/10">
                            <button
                              onClick={() => updateCartQty(entry.cartKey, -1)}
                              aria-label="Restar unidad"
                              className="p-1.5 text-white/80 hover:text-white cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold">
                              {entry.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQty(entry.cartKey, 1)}
                              aria-label="Sumar unidad"
                              className="p-1.5 text-white/80 hover:text-white cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-white">
                            ${entry.unitPrice * entry.quantity}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(entry.cartKey)}
                        aria-label="Eliminar artículo"
                        className="p-2 rounded-xl text-white/50 hover:text-[#EE2C5A] hover:bg-[#19152F] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  <div className="p-4 rounded-2xl bg-[#0b0914]/50 border border-white/10 space-y-3">
                    <div>
                      <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/55 font-semibold mb-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#EE2C5A]" />
                        ¿Para cuándo lo necesitas?
                      </label>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {['Hoy', 'Mañana', 'Este fin de semana'].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setDeliveryDate(preset)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                              deliveryDate === preset
                                ? 'bg-[#EE2C5A] text-white border-[#EE2C5A]'
                                : 'bg-[#19152F] text-white/70 border-white/10 hover:text-white'
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        placeholder="Ej: Mañana en la tarde o 20 de diciembre"
                        className="w-full px-3 py-2 rounded-xl bg-[#19152F] border border-white/15 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-[#EE2C5A]"
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/55 font-semibold mb-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#EE2C5A]" />
                        Modo de entrega
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {['Retiro en taller', 'Delivery'].map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setDeliveryMode(mode)}
                            className={`py-2 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                              deliveryMode === mode
                                ? 'bg-[#EE2C5A]/20 text-white border-[#EE2C5A]'
                                : 'bg-[#19152F] text-white/70 border-white/10'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                      {deliveryMode === 'Delivery' && (
                        <input
                          type="text"
                          value={deliveryZone}
                          onChange={(e) => setDeliveryZone(e.target.value)}
                          placeholder="Sector, urbanización o punto de referencia..."
                          className="mt-2 w-full px-3 py-2 rounded-xl bg-[#19152F] border border-white/15 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-[#EE2C5A]"
                        />
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#0b0914]/50 space-y-3">
                <p className="text-[11px] text-white/55">
                  Genera el recibo en PDF o envía la descripción directo al
                  WhatsApp {WHATSAPP_DISPLAY} para adjuntar fotos o referencias.
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-white/60 font-semibold">
                    Total estimado ({totalItemsCount}{' '}
                    {totalItemsCount === 1 ? 'artículo' : 'artículos'})
                  </span>
                  <span className="text-2xl font-bold text-white">
                    ${totalEstimated}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={downloadPdfReceipt}
                    className="py-3 px-4 rounded-xl bg-[#19152F] hover:bg-white/10 text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 border border-white/15 transition-all duration-300 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#EE2C5A]" />
                    Recibo PDF
                  </button>

                  <button
                    type="button"
                    onClick={sendCartWhatsApp}
                    className="py-3 px-4 rounded-xl bg-[#EE2C5A] hover:bg-[#d8224d] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-[#EE2C5A]/30 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enviar por WhatsApp
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}