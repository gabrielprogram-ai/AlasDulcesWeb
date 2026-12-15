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
  Image as ImageIcon,
  Share2,
  ChevronDown,
  MapPin,
  Calendar,
  LayoutGrid,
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
    a: 'Armas tu pedido aquí, generas tu imagen de recibo y en WhatsApp envías la foto en buena resolución junto con tu nota, nombre, edad o temática.',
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

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines = [];
  let current = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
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
  const [confirmClearCart, setConfirmClearCart] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const [sharedCatalog, setSharedCatalog] = useState(false);
  const [sendingReceipt, setSendingReceipt] = useState(false);

  const catalogSectionRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
  }, [cart]);

  useEffect(() => {
    if (!confirmClearCart) return;
    const timeout = setTimeout(() => setConfirmClearCart(false), 3500);
    return () => clearTimeout(timeout);
  }, [confirmClearCart]);

  useEffect(() => {
    if (!isCartOpen) setConfirmClearCart(false);
  }, [isCartOpen]);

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

  const goToFullCatalog = () => {
    setActiveCategory('Todos');
    setActiveOccasion('Todas');
    setSearchQuery('');
    requestAnimationFrame(() => {
      catalogSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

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

  const handleClearCartClick = () => {
    if (!confirmClearCart) {
      setConfirmClearCart(true);
      return;
    }
    setCart([]);
    setConfirmClearCart(false);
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
      : 'Por coordinar';

  const generateReceiptImageFile = async (folio) => {
    const width = 900;
    const measureCanvas = document.createElement('canvas');
    const mCtx = measureCanvas.getContext('2d');

    const descMaxWidth = 500;
    const preparedRows = cart.map((entry, idx) => {
      const subtotal = entry.unitPrice * entry.quantity;
      const titleText = `${idx + 1}. ${entry.title} (${entry.option}) x${entry.quantity}`;
      const extrasText =
        entry.addons && entry.addons.length > 0
          ? `Extras: ${entry.addons.join(', ')}`
          : '';
      const noteText = entry.note ? `Nota: ${entry.note}` : '';

      mCtx.font = 'bold 22px sans-serif';
      const titleLines = wrapCanvasText(mCtx, titleText, descMaxWidth);

      mCtx.font = '17px sans-serif';
      const extrasLines = extrasText
        ? wrapCanvasText(mCtx, extrasText, descMaxWidth)
        : [];
      const noteLines = noteText
        ? wrapCanvasText(mCtx, noteText, descMaxWidth)
        : [];

      const rowHeight = Math.max(
        54,
        titleLines.length * 28 +
          extrasLines.length * 22 +
          noteLines.length * 22 +
          26
      );

      return {
        titleLines,
        extrasLines,
        noteLines,
        subtotal,
        rowHeight,
      };
    });

    const rowsTotalHeight = preparedRows.reduce((acc, r) => acc + r.rowHeight, 0);
    const height = Math.max(760, 440 + rowsTotalHeight);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#0b0914';
    ctx.fillRect(0, 0, width, height);

    drawRoundedRect(ctx, 32, 32, width - 64, height - 64, 32);
    ctx.fillStyle = '#19152f';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.stroke();

    const headerGrad = ctx.createLinearGradient(32, 32, width - 32, 190);
    headerGrad.addColorStop(0, '#19152f');
    headerGrad.addColorStop(1, '#3c1134');
    drawRoundedRect(ctx, 32, 32, width - 64, 155, 32);
    ctx.fillStyle = headerGrad;
    ctx.fill();

    drawRoundedRect(ctx, 64, 56, 156, 28, 14);
    ctx.fillStyle = '#ee2c5a';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('RECIBO DE PEDIDO', 80, 75);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(BRAND_NAME, 64, 122);

    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.font = '16px sans-serif';
    ctx.fillText(BRAND_TAGLINE, 64, 152);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#ff7a98';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(`Folio #${folio}`, width - 64, 92);

    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '15px sans-serif';
    ctx.fillText(`WhatsApp: ${WHATSAPP_DISPLAY}`, width - 64, 122);
    ctx.fillText(
      new Date().toLocaleDateString('es-VE', { dateStyle: 'medium' }),
      width - 64,
      148
    );
    ctx.textAlign = 'left';

    const boxY = 212;
    const boxW = (width - 128 - 24) / 3;
    const infoCards = [
      { label: 'FECHA REQUERIDA', value: cleanDateText },
      { label: 'MODALIDAD', value: deliveryMode },
      { label: 'SECTOR / REFERENCIA', value: zoneText },
    ];

    infoCards.forEach((card, i) => {
      const x = 64 + i * (boxW + 12);
      drawRoundedRect(ctx, x, boxY, boxW, 82, 16);
      ctx.fillStyle = '#0b0914';
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(card.label, x + 16, boxY + 28);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 17px sans-serif';
      ctx.fillText(card.value.slice(0, 24), x + 16, boxY + 58);
    });

    let cursorY = 332;
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('DESCRIPCIÓN DEL PEDIDO', 64, cursorY);
    ctx.textAlign = 'right';
    ctx.fillText('SUBTOTAL', width - 64, cursorY);
    ctx.textAlign = 'left';

    cursorY += 14;
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(64, cursorY);
    ctx.lineTo(width - 64, cursorY);
    ctx.stroke();
    cursorY += 28;

    preparedRows.forEach((row) => {
      let lineY = cursorY;
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px sans-serif';
      row.titleLines.forEach((line) => {
        ctx.fillText(line, 64, lineY);
        lineY += 28;
      });

      ctx.fillStyle = 'rgba(255,255,255,0.68)';
      ctx.font = '17px sans-serif';
      row.extrasLines.forEach((line) => {
        ctx.fillText(line, 64, lineY);
        lineY += 22;
      });

      ctx.fillStyle = '#ff9cb2';
      ctx.font = '17px sans-serif';
      row.noteLines.forEach((line) => {
        ctx.fillText(line, 64, lineY);
        lineY += 22;
      });

      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(`$${row.subtotal}`, width - 64, cursorY + 4);
      ctx.textAlign = 'left';

      cursorY += row.rowHeight;
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.beginPath();
      ctx.moveTo(64, cursorY - 10);
      ctx.lineTo(width - 64, cursorY - 10);
      ctx.stroke();
    });

    cursorY += 8;
    drawRoundedRect(ctx, 64, cursorY, width - 128, 76, 18);
    ctx.fillStyle = '#0b0914';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(238,44,90,0.6)';
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(
      `TOTAL ESTIMADO (${totalItemsCount} ${
        totalItemsCount === 1 ? 'ARTÍCULO' : 'ARTÍCULOS'
      })`,
      88,
      cursorY + 46
    );

    ctx.textAlign = 'right';
    ctx.fillStyle = '#ee2c5a';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(`$${totalEstimated}`, width - 88, cursorY + 50);
    ctx.textAlign = 'left';

    cursorY += 108;
    ctx.fillStyle = 'rgba(255,255,255,0.58)';
    ctx.font = '15px sans-serif';
    ctx.fillText(
      `Adjunta este recibo y tus fotos de diseño al WhatsApp ${WHATSAPP_DISPLAY}.`,
      64,
      cursorY
    );

    const blob = await new Promise((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/png')
    );
    if (!blob) return null;

    return new File(
      [blob],
      `Recibo-${BRAND_NAME.replace(/\s+/g, '-')}-${folio}.png`,
      { type: 'image/png' }
    );
  };

  const triggerDownloadFile = (file) => {
    const objectUrl = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  };

  const handleDownloadReceiptPng = async () => {
    if (cart.length === 0 || sendingReceipt) return;
    setSendingReceipt(true);
    try {
      const folio = `AD-${String(Date.now()).slice(-6)}`;
      const file = await generateReceiptImageFile(folio);
      if (file) triggerDownloadFile(file);
    } finally {
      setSendingReceipt(false);
    }
  };

  const handleShareReceiptToWhatsApp = async () => {
    if (cart.length === 0 || sendingReceipt) return;
    setSendingReceipt(true);
    try {
      const folio = `AD-${String(Date.now()).slice(-6)}`;
      const file = await generateReceiptImageFile(folio);
      if (!file) return;

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.share === 'function' &&
        (!navigator.canShare || navigator.canShare({ files: [file] }))
      ) {
        try {
          await navigator.share({
            files: [file],
            title: `Recibo ${BRAND_NAME} #${folio}`,
          });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      triggerDownloadFile(file);
      const shortNotice = `Recibo #${folio} — ${BRAND_NAME} (${WHATSAPP_DISPLAY})`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        shortNotice
      )}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } finally {
      setSendingReceipt(false);
    }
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

                <button
                  type="button"
                  onClick={goToFullCatalog}
                  className="px-5 py-3.5 rounded-xl bg-[#19152F]/85 hover:bg-[#19152F] backdrop-blur-md border border-white/15 hover:border-white/35 text-white font-medium text-sm flex items-center gap-2 transition-all duration-300 cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4 text-[#EE2C5A]" />
                  Ver todos
                </button>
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
        <div className="flex items-center justify-between gap-3">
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

          <button
            type="button"
            onClick={goToFullCatalog}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#19152F]/85 hover:bg-[#EE2C5A]/20 border border-white/15 hover:border-[#EE2C5A]/50 text-xs font-medium text-white/80 hover:text-white flex-shrink-0 transition-all duration-200 cursor-pointer"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-[#EE2C5A]" />
            Catálogo completo
          </button>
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

      <main
        id="catalogo-alas-dulces"
        ref={catalogSectionRef}
        className="relative pb-24 scroll-mt-20"
      >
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
                onClick={goToFullCatalog}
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
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#EE2C5A]" />
                <h2 className="text-lg font-bold">Tu pedido en {BRAND_NAME}</h2>
              </div>

              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearCartClick}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      confirmClearCart
                        ? 'bg-[#EE2C5A] text-white border-[#EE2C5A]'
                        : 'bg-[#0b0914]/70 hover:bg-white/10 text-white/70 hover:text-white border-white/10'
                    }`}
                  >
                    {confirmClearCart ? '¿Confirmar vaciar?' : 'Vaciar pedido'}
                  </button>
                )}

                <button
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Cerrar pedido"
                  className="p-2 rounded-full bg-[#0b0914]/70 hover:bg-[#0b0914] text-white border border-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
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
                  Genera el recibo en imagen PNG y compártelo o envíalo al
                  WhatsApp {WHATSAPP_DISPLAY}.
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
                    disabled={sendingReceipt}
                    onClick={handleDownloadReceiptPng}
                    className="py-3 px-4 rounded-xl bg-[#19152F] hover:bg-white/10 text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 border border-white/15 transition-all duration-300 cursor-pointer disabled:opacity-60"
                  >
                    <ImageIcon className="w-4 h-4 text-[#EE2C5A]" />
                    {sendingReceipt ? 'Generando...' : 'Descargar PNG'}
                  </button>

                  <button
                    type="button"
                    disabled={sendingReceipt}
                    onClick={handleShareReceiptToWhatsApp}
                    className="py-3 px-4 rounded-xl bg-[#EE2C5A] hover:bg-[#d8224d] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-[#EE2C5A]/30 cursor-pointer disabled:opacity-60"
                  >
                    <Share2 className="w-4 h-4" />
                    {sendingReceipt ? 'Preparando...' : 'Recibo a WhatsApp'}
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