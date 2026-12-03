/* ==========================================================================
   WalkHaven — Pure Vanilla JavaScript Storefront, Cart, Checkout & Account Engine
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Product Catalog Data
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: 'ridgecrest-alpine-boot',
      name: 'Ridgecrest Alpine Boot',
      category: 'Hiking Boots',
      price: 215,
      rating: 4.9,
      reviews: 142,
      tagline: 'Waterproof Full-Grain',
      featured: true,
      newArrival: false,
      bestSeller: false,
      image: 'images/shoe_hiking_boot_1796205875307.jpg',
      svgStyle: 'boot',
      colors: [
        { name: 'Olive Taupe', hex: '#6d6956' },
        { name: 'Espresso Bark', hex: '#49382d' },
        { name: 'Charcoal Slate', hex: '#343638' }
      ],
      sizes: [7, 8, 9, 10, 11, 12],
      specs: {
        upper: '2.2mm Full-Grain Leather',
        footbed: 'Anatomical Cork-Latex',
        outsole: '5mm Vibram Lug Grip',
        weight: '540g (Single Boot)'
      },
      description:
        'Built for steep granite switchbacks and wet forest trails without the rigid break-in period. The Ridgecrest pairs hydrophobic nubuck leather with a self-molding cork-latex footbed and gusseted tongue.',
      materials:
        'Sustainably tanned 2.2mm waterproof leather upper, solid brushed brass speed hooks, breathable micro-membrane lining, and resolable stitched storm welt.',
      comfort:
        'Dual-density EVA heel crash pad absorbs impact on steep descents while the contoured cork arch distributes pressure evenly across 12-hour hikes.'
    },
    {
      id: 'cloudstride-knit-sneaker',
      name: 'CloudStride Knit Sneaker',
      category: 'Sneakers',
      price: 155,
      rating: 4.9,
      reviews: 218,
      tagline: 'Breathable Daily Knit',
      featured: true,
      newArrival: false,
      bestSeller: false,
      image: 'images/shoe_knit_sneaker_1796205875631.jpg',
      svgStyle: 'sneaker',
      colors: [
        { name: 'Stone Grey', hex: '#b4b1a9' },
        { name: 'Warm Chalk', hex: '#e7e4dc' },
        { name: 'Obsidian Knit', hex: '#282827' }
      ],
      sizes: [7, 8, 9, 10, 11, 12],
      specs: {
        upper: '3D Merino-Tech Knit',
        footbed: 'Nitrogen-Infused Foam',
        outsole: 'High-Rebound Rubber',
        weight: '265g (Single Shoe)'
      },
      description:
        'Weightless airflow meets all-day arch stability. Engineered with zoned 3D knit tension and a rocker-geometry midsole that propels every city stride effortlessly.',
      materials:
        'ZQ-certified merino wool blended with recycled performance yarn for moisture regulation and machine-washable convenience.',
      comfort:
        'Zero-rub seamless heel collar and 10mm anatomical heel-to-toe drop reduce Achilles fatigue during travel and standing shifts.'
    },
    {
      id: 'sovereign-comfort-derby',
      name: 'Sovereign Comfort Derby',
      category: 'Corporate Shoes',
      price: 245,
      rating: 4.8,
      reviews: 96,
      tagline: 'Cushioned Dress Craft',
      featured: true,
      newArrival: false,
      bestSeller: false,
      image: 'images/shoe_corporate_derby_1796205876175.jpg',
      svgStyle: 'derby',
      colors: [
        { name: 'Burnished Espresso', hex: '#4c3224' },
        { name: 'Midnight Black', hex: '#1c1b19' },
        { name: 'Cognac Tan', hex: '#8b5a36' }
      ],
      sizes: [7, 8, 9, 10, 11, 12],
      specs: {
        upper: 'Italian Box Calfskin',
        footbed: 'Memory-Cork Hybrid',
        outsole: 'Flex-Welt Crepe Rubber',
        weight: '390g (Single Shoe)'
      },
      description:
        'Boardroom polish with the underfoot bounce of an athletic trainer. Hand-burnished full-grain calfskin conceals a shock-absorbing core engineered for 10-hour office and commute days.',
      materials:
        'Supple vegetable-tanned calfskin lining, waxed cotton laces, and a storm-sealed leather welt paired with quiet micro-tread rubber.',
      comfort:
        'Wide anatomical toe box prevents forefoot pinching while hidden PORON forefoot pads cushion hard marble and concrete lobbies.'
    },
    {
      id: 'terraflow-trail-runner',
      name: 'TerraFlow All-Terrain Runner',
      category: 'Outdoor Footwear',
      price: 185,
      rating: 4.9,
      reviews: 164,
      tagline: 'Wet-Rock Traction',
      featured: true,
      newArrival: false,
      bestSeller: false,
      image: 'images/shoe_outdoor_trail_1796205876762.jpg',
      svgStyle: 'trail',
      colors: [
        { name: 'Slate & Sand', hex: '#4b4f52' },
        { name: 'Moss & Clay', hex: '#586049' },
        { name: 'Basalt Black', hex: '#262728' }
      ],
      sizes: [7, 8, 9, 10, 11, 12],
      specs: {
        upper: 'Abrasion Ripstop Mesh',
        footbed: 'Dual-Density EVA + Rock Plate',
        outsole: '4mm Multi-Directional Lug',
        weight: '310g (Single Shoe)'
      },
      description:
        'Fast, nimble, and protective across loose scree, wet roots, and gravel fire roads. Features an integrated flexible rock shield and quick-drainage ripstop upper.',
      materials:
        'TPU-reinforced toe bumper, hydrophobic quick-dry ripstop textile, and high-friction sticky rubber outsole compound.',
      comfort:
        'Balanced 6mm drop with generous midfoot lockdown keeps your heel planted on uneven off-camber terrain.'
    },
    {
      id: 'timberline-goredry-boot',
      name: 'Timberline Waxed Boot',
      category: 'Hiking Boots',
      price: 235,
      rating: 4.8,
      reviews: 74,
      tagline: 'Backcountry Insulated',
      featured: false,
      newArrival: true,
      bestSeller: false,
      image: 'images/shoe_timberline_boot_1796206839628.jpg',
      svgStyle: 'boot',
      colors: [
        { name: 'Chestnut Wax', hex: '#8b4e2b' },
        { name: 'Pine Charcoal', hex: '#3b4239' }
      ],
      sizes: [7, 8, 9, 10, 11, 12],
      specs: {
        upper: 'Waxed Nubuck + Membrane',
        footbed: 'Thermal Wool-Cork',
        outsole: 'Deep Alpine Cleat',
        weight: '590g (Single Boot)'
      },
      description:
        'High-ankle support and sub-zero thermal lining designed for multi-day alpine treks and wet shoulder-season backcountry crossings.',
      materials:
        'Triple-stitched waxed nubuck leather, sealed waterproof membrane, and corrosion-resistant steel lace hooks.',
      comfort:
        'Articulated ankle flex zone eliminates shin pinch while cradling heavy pack loads over rocky passes.'
    },
    {
      id: 'kanso-court-sneaker',
      name: 'Kanso Court Leather Sneaker',
      category: 'Sneakers',
      price: 175,
      rating: 4.8,
      reviews: 89,
      tagline: 'Minimalist Nappa',
      featured: false,
      newArrival: true,
      bestSeller: false,
      image: 'images/shoe_kanso_sneaker_1796206839840.jpg',
      svgStyle: 'sneaker',
      colors: [
        { name: 'Alabaster Bone', hex: '#e9e5dc' },
        { name: 'Warm Clay', hex: '#a49585' }
      ],
      sizes: [7, 8, 9, 10, 11, 12],
      specs: {
        upper: 'Full-Grain Nappa Leather',
        footbed: 'Ortho-Cork Cushion',
        outsole: 'Sidewall-Stitched Cupsole',
        weight: '340g (Single Shoe)'
      },
      description:
        'Architectural clean lines crafted in butter-soft Nappa leather. Transitions effortlessly from Friday casual offices to weekend gallery walks.',
      materials:
        'LWG Gold-rated Italian Nappa leather, breathable calfskin interior lining, and natural latex cupsole stitched for durability.',
      comfort:
        'Hidden internal arch bridge and plush heel padding prevent blisters from day one.'
    },
    {
      id: 'atelier-penny-loafer',
      name: 'Atelier Suede Penny Loafer',
      category: 'Corporate Shoes',
      price: 225,
      rating: 4.7,
      reviews: 63,
      tagline: 'Slip-On Tailored Suede',
      featured: false,
      newArrival: true,
      bestSeller: false,
      image: 'images/shoe_atelier_loafer_1796206840428.jpg',
      svgStyle: 'loafer',
      colors: [
        { name: 'Tobacco Suede', hex: '#8f5f39' },
        { name: 'Dark Espresso', hex: '#3c2b21' }
      ],
      sizes: [7, 8, 9, 10, 11, 12],
      specs: {
        upper: 'Water-Repellent Suede',
        footbed: 'Contoured Leather Gel',
        outsole: 'Flexible Studded Rubber',
        weight: '335g (Single Shoe)'
      },
      description:
        'Unstructured heel comfort meets classic hand-sewn apron stitching. Built for effortless airport security lines and tailored client meetings.',
      materials:
        'Scotchgard-treated split suede leather, unlined breathable vamp, and ultra-flexible low-profile rubber studs.',
      comfort:
        'Soft collapsible heel counter molds to your foot within hours while anatomical arch padding prevents mid-day fatigue.'
    },
    {
      id: 'cascade-mid-hiker',
      name: 'Cascade Mid-Cut Hiker',
      category: 'Hiking Boots',
      price: 195,
      rating: 4.9,
      reviews: 187,
      tagline: 'Breathable Trail Mid',
      featured: false,
      newArrival: false,
      bestSeller: true,
      image: 'images/shoe_cascade_hiker_1796206841171.jpg',
      svgStyle: 'boot',
      colors: [
        { name: 'Sand & Moss', hex: '#8e846e' },
        { name: 'Slate Olive', hex: '#4f5747' }
      ],
      sizes: [7, 8, 9, 10, 11, 12],
      specs: {
        upper: 'Split Suede & Ripstop Mesh',
        footbed: 'Dual-Density EVA Cradle',
        outsole: 'Multi-Directional Trail Lug',
        weight: '435g (Single Boot)'
      },
      description:
        'Lighter than a traditional leather boot yet supportive over loose scree. Combines breathable ripstop panels with abrasion-resistant suede overlays.',
      materials:
        'Water-resistant split suede mudguard, quick-dry ballistic mesh collar, and compression-molded trail midsole.',
      comfort:
        'Deep heel stability cup prevents ankle roll on steep switchbacks while venting heat on summer climbs.'
    },
    {
      id: 'monolith-captoe-oxford',
      name: 'Monolith Cap-Toe Oxford',
      category: 'Corporate Shoes',
      price: 260,
      rating: 4.9,
      reviews: 151,
      tagline: 'Executive Ergonomic Oxford',
      featured: false,
      newArrival: false,
      bestSeller: true,
      image: 'images/shoe_monolith_oxford_1796206841412.jpg',
      svgStyle: 'derby',
      colors: [
        { name: 'Midnight Black', hex: '#1c1b19' },
        { name: 'Dark Walnut', hex: '#4c3224' }
      ],
      sizes: [7, 8, 9, 10, 11, 12],
      specs: {
        upper: 'Full-Grain Aniline Calfskin',
        footbed: 'PORON + Cork Arch',
        outsole: 'Silent Flex-Welt Rubber',
        weight: '380g (Single Shoe)'
      },
      description:
        'Crisp closed-lacing formality engineered for standing presentations and international flights. Conceals a high-rebound athletic heel core beneath classic cap-toe lines.',
      materials:
        'Hand-finished Italian calfskin, vegetable-tanned leather heel counter, and 360-degree stitched flex welt.',
      comfort:
        'Cushioned collar and anatomical forefoot rocker keep knees and lower back fresh through 12-hour executive travel days.'
    },
    {
      id: 'solstice-trail-mule',
      name: 'Solstice All-Weather Mule',
      category: 'Outdoor Footwear',
      price: 135,
      rating: 4.8,
      reviews: 112,
      tagline: 'Camp & Trail Recovery',
      featured: false,
      newArrival: false,
      bestSeller: true,
      image: 'images/shoe_solstice_mule_1796206841321.jpg',
      svgStyle: 'mule',
      colors: [
        { name: 'Sage Moss', hex: '#5f6853' },
        { name: 'Sandstone', hex: '#c5bcb0' }
      ],
      sizes: [7, 8, 9, 10, 11, 12],
      specs: {
        upper: 'Quilted Ripstop + Fleece',
        footbed: 'Sculpted Recovery Foam',
        outsole: 'All-Weather Grippy Rubber',
        weight: '240g (Single Shoe)'
      },
      description:
        'Slip-on camp comfort with genuine outdoor traction. Built to warm tired feet after long summit pushes or quick morning walks.',
      materials:
        'Recycled quilted ripstop shell with PFC-free water repellent coating and collapsible neoprene heel.',
      comfort:
        'Deep heel cup and plush compression-molded footbed relieve plantar tension immediately after trail miles.'
    }
  ];

  const CATEGORIES = [
    {
      name: 'Hiking Boots',
      subtitle: 'Waterproof ankle support & Vibram grip',
      svgStyle: 'boot',
      hex: '#6d6956',
      materialLabel: 'Full-Grain & Waxed Nubuck'
    },
    {
      name: 'Sneakers',
      subtitle: 'Featherlight knit & Nappa daily trainers',
      svgStyle: 'sneaker',
      hex: '#b4b1a9',
      materialLabel: 'ZQ Merino Knit & Nappa'
    },
    {
      name: 'Corporate Shoes',
      subtitle: 'Tailored calfskin with athletic cushioning',
      svgStyle: 'loafer',
      hex: '#4c3224',
      materialLabel: 'Italian Calfskin & Suede'
    },
    {
      name: 'Outdoor Footwear',
      subtitle: 'All-terrain trail runners & recovery mules',
      svgStyle: 'mule',
      hex: '#4b553d',
      materialLabel: 'Ripstop & Trail-Grip Sole'
    }
  ];

  const PROMO_CODES = {
    HAVEN15: { discountRate: 0.15, label: '15% Welcome Offer (HAVEN15)' },
    TRAIL10: { discountRate: 0.10, label: '10% Member Offer (TRAIL10)' }
  };

  const FREE_SHIPPING_THRESHOLD = 200;

  /* ------------------------------------------------------------------------
     2. Storage Keys & Helpers
     ------------------------------------------------------------------------ */
  const KEYS = {
    CART: 'walkhaven_cart_v1',
    PROMO: 'walkhaven_promo_v1',
    USER: 'walkhaven_user_v1',
    ORDERS: 'walkhaven_orders_v1',
    SAVED: 'walkhaven_saved_v1'
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota errors gracefully
    }
  }

  function formatMoney(amount) {
    return '$' + Number(amount).toFixed(2);
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     3. Bespoke Architectural Footwear SVG Visuals (Fallback & Secondary Models)
     ------------------------------------------------------------------------ */
  function getFootwearSvg(product, colorHex) {
    const fill = colorHex || (product.colors[0] ? product.colors[0].hex : '#58554f');
    const style = product.svgStyle || 'sneaker';

    let shoePaths = '';
    if (style === 'boot') {
      shoePaths = `
        <path d="M52 132 L64 46 C78 44 98 48 112 66 L130 96 C152 104 196 106 218 118 C224 122 224 132 222 138 L48 138 Z" fill="${fill}" stroke="#1c1b19" stroke-width="2" stroke-linejoin="round"/>
        <path d="M58 58 L108 66" stroke="#e9e5dc" stroke-width="2" stroke-dasharray="4 3"/>
        <path d="M112 72 L134 102" stroke="#d5cfc2" stroke-width="2"/>
        <circle cx="116" cy="76" r="2.2" fill="#e9e5dc"/>
        <circle cx="122" cy="84" r="2.2" fill="#e9e5dc"/>
        <circle cx="128" cy="92" r="2.2" fill="#e9e5dc"/>
        <path d="M44 138 L226 138 L224 150 L214 150 L210 146 L202 150 L194 146 L186 150 L178 146 L170 150 L118 150 L110 144 L96 144 L90 150 L46 150 Z" fill="#232220"/>
      `;
    } else if (style === 'loafer') {
      shoePaths = `
        <path d="M46 128 L56 96 C70 98 86 102 102 92 C116 84 132 84 146 92 C172 104 206 108 222 122 C226 127 224 136 218 138 L46 138 Z" fill="${fill}" stroke="#1c1b19" stroke-width="2" stroke-linejoin="round"/>
        <path d="M108 90 C124 88 142 96 158 106" fill="none" stroke="#e9e5dc" stroke-width="1.8" stroke-dasharray="3 2"/>
        <rect x="116" y="88" width="22" height="9" rx="3" fill="#2b241f" opacity="0.55"/>
        <path d="M44 138 L224 138 L220 146 L104 146 L96 143 L86 146 L46 146 Z" fill="#232220"/>
      `;
    } else if (style === 'mule') {
      shoePaths = `
        <path d="M54 128 C58 112 70 106 86 104 C112 96 142 92 168 102 C194 110 218 114 224 126 C226 132 222 138 214 138 L54 138 Z" fill="${fill}" stroke="#1c1b19" stroke-width="2" stroke-linejoin="round"/>
        <path d="M88 106 C126 106 164 112 198 122" fill="none" stroke="#e9e5dc" stroke-width="1.6" stroke-dasharray="4 3"/>
        <path d="M48 138 L226 138 C228 148 216 152 198 152 L54 152 C46 152 44 144 48 138 Z" fill="#d9d3c7" stroke="#1c1b19" stroke-width="1.5"/>
        <path d="M52 152 L218 152" stroke="#232220" stroke-width="4" stroke-dasharray="10 4"/>
      `;
    } else {
      shoePaths = `
        <path d="M48 130 L56 88 C74 96 90 96 106 80 L124 88 C146 98 192 104 220 120 C225 124 225 132 220 136 L48 136 Z" fill="${fill}" stroke="#1c1b19" stroke-width="2" stroke-linejoin="round"/>
        <path d="M108 82 L148 102" stroke="#f7f6f3" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M114 89 L136 100" stroke="#1c1b19" stroke-width="1.5"/>
        <path d="M44 134 L224 134 C226 144 218 149 204 149 L52 149 C44 149 42 142 44 134 Z" fill="#f7f6f3" stroke="#1c1b19" stroke-width="1.6"/>
        <path d="M48 148 L218 148" stroke="#4b553d" stroke-width="3"/>
      `;
    }

    return `
      <div class="product-svg-fallback" aria-label="${escapeHtml(product.name)} studio illustration">
        <svg viewBox="0 0 270 180" width="100%" height="100%" role="img" aria-label="${escapeHtml(product.name)}">
          <ellipse cx="136" cy="156" rx="92" ry="8" fill="rgba(28,27,25,0.08)"/>
          ${shoePaths}
        </svg>
      </div>
    `;
  }

  function renderProductMedia(product, includeWishlist) {
    const savedIds = readStorage(KEYS.SAVED, []);
    const isSaved = savedIds.includes(product.id);
    const wishlistBtn = includeWishlist
      ? `<button type="button" class="wishlist-icon-btn ${isSaved ? 'saved' : ''}" data-wishlist-id="${product.id}" aria-label="Save ${escapeHtml(product.name)} to wishlist" title="Save to Wishlist">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>`
      : '';

    if (product.image) {
      return `
        <a href="product-details.html?id=${product.id}" class="product-media-link" style="display:block;width:100%;height:100%;">
          <img src="${product.image}" alt="${escapeHtml(product.name)} — ${escapeHtml(product.tagline)}" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
          <div style="display:none;width:100%;height:100%;">${getFootwearSvg(product)}</div>
        </a>
        ${wishlistBtn}
      `;
    }

    return `
      <a href="product-details.html?id=${product.id}" class="product-media-link" style="display:block;width:100%;height:100%;">
        ${getFootwearSvg(product)}
      </a>
      ${wishlistBtn}
    `;
  }

  function renderProductCard(product) {
    return `
      <article class="product-card reveal">
        <div class="product-media">
          ${renderProductMedia(product, true)}
        </div>
        <div class="product-body">
          <div class="product-meta">${escapeHtml(product.category)} · ${escapeHtml(product.tagline)}</div>
          <h3 class="product-title">
            <a href="product-details.html?id=${product.id}">${escapeHtml(product.name)}</a>
          </h3>
          <div class="product-rating">${product.rating.toFixed(1)} ★ · ${product.reviews} reviews</div>
          <div class="product-footer">
            <span class="product-price tabular-nums">${formatMoney(product.price)}</span>
            <button type="button" class="product-quick-add" data-quick-add="${product.id}">Quick Add</button>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     4. Cart Operations
     ------------------------------------------------------------------------ */
  function getCart() {
    return readStorage(KEYS.CART, []);
  }

  function saveCart(cart) {
    writeStorage(KEYS.CART, cart);
    updateCartBadges();
    renderMiniCartDrawer();
  }

  function addToCart(productId, size, colorName, qty) {
    const product = getProductById(productId);
    const chosenSize = Number(size) || 9;
    const chosenColor = colorName || product.colors[0].name;
    const addQty = Math.max(1, Number(qty) || 1);

    const cart = getCart();
    const existing = cart.find(
      (item) => item.id === product.id && item.size === chosenSize && item.color === chosenColor
    );

    if (existing) {
      existing.qty += addQty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        size: chosenSize,
        color: chosenColor,
        qty: addQty
      });
    }

    saveCart(cart);
    showToast(`Added ${product.name} (US ${chosenSize}) to bag`);
  }

  function updateCartQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart(cart);
    if (document.getElementById('cartPageRoot')) {
      renderCartPage();
    }
    if (document.getElementById('checkoutPageRoot')) {
      renderCheckoutSummary();
    }
  }

  function removeCartItem(index) {
    const cart = getCart();
    if (!cart[index]) return;
    const removed = cart.splice(index, 1)[0];
    saveCart(cart);
    showToast(`Removed ${removed.name} from bag`);
    if (document.getElementById('cartPageRoot')) {
      renderCartPage();
    }
    if (document.getElementById('checkoutPageRoot')) {
      renderCheckoutSummary();
    }
  }

  function getCartTotals(shippingCostOverride) {
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const promoCode = readStorage(KEYS.PROMO, '');
    const promo = PROMO_CODES[promoCode];
    const discount = promo ? subtotal * promo.discountRate : 0;
    const discountedSubtotal = Math.max(0, subtotal - discount);

    let shipping = 0;
    if (cart.length > 0) {
      if (typeof shippingCostOverride === 'number') {
        shipping = shippingCostOverride;
      } else {
        shipping = discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 12;
      }
    }

    const tax = discountedSubtotal * 0.08;
    const total = discountedSubtotal + shipping + tax;
    const count = cart.reduce((sum, item) => sum + item.qty, 0);

    return {
      cart,
      count,
      subtotal,
      promoCode,
      promoLabel: promo ? promo.label : '',
      discount,
      shipping,
      tax,
      total
    };
  }

  function updateCartBadges() {
    const { count } = getCartTotals();
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = String(count);
    });
  }

  /* ------------------------------------------------------------------------
     5. Toast Notifications
     ------------------------------------------------------------------------ */
  function showToast(message) {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('visible');
    });

    setTimeout(() => {
      toast.classList.remove('visible');
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     6. Global Shared Drawers (Mini-Cart & User Account Management)
     ------------------------------------------------------------------------ */
  function injectGlobalDrawers() {
    if (document.getElementById('globalDrawerBackdrop')) return;

    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <div id="globalDrawerBackdrop" class="drawer-backdrop" aria-hidden="true"></div>

      <!-- Slide-Over Mini-Cart Drawer -->
      <aside id="miniCartDrawer" class="slide-drawer" role="dialog" aria-modal="true" aria-labelledby="miniCartTitle">
        <div class="drawer-header">
          <h2 id="miniCartTitle" class="drawer-title">Your Bag</h2>
          <button type="button" class="icon-btn" data-close-drawer aria-label="Close bag">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div id="miniCartBody" class="drawer-body"></div>
        <div id="miniCartFooter" class="drawer-footer"></div>
      </aside>

      <!-- Slide-Over Account Management Drawer -->
      <aside id="accountDrawer" class="slide-drawer" role="dialog" aria-modal="true" aria-labelledby="accountDrawerTitle">
        <div class="drawer-header">
          <h2 id="accountDrawerTitle" class="drawer-title">Account</h2>
          <button type="button" class="icon-btn" data-close-drawer aria-label="Close account">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div id="accountDrawerBody" class="drawer-body"></div>
      </aside>
    `;
    document.body.appendChild(wrapper);

    document.getElementById('globalDrawerBackdrop').addEventListener('click', () => closeAllDrawers(false));
    document.querySelectorAll('[data-close-drawer]').forEach((btn) => {
      btn.addEventListener('click', () => closeAllDrawers(false));
    });
  }

  function openDrawer(drawerId) {
    injectGlobalDrawers();
    closeAllDrawers(true);
    const backdrop = document.getElementById('globalDrawerBackdrop');
    const drawer = document.getElementById(drawerId);
    if (!backdrop || !drawer) return;
    backdrop.classList.add('open');
    drawer.classList.add('open');
    if (drawerId === 'miniCartDrawer') renderMiniCartDrawer();
    if (drawerId === 'accountDrawer') renderAccountDrawer();
  }

  function closeAllDrawers(keepBackdrop) {
    if (keepBackdrop !== true) {
      const backdrop = document.getElementById('globalDrawerBackdrop');
      if (backdrop) backdrop.classList.remove('open');
    }
    document.querySelectorAll('.slide-drawer.open').forEach((d) => d.classList.remove('open'));
  }

  function renderMiniCartDrawer() {
    const body = document.getElementById('miniCartBody');
    const footer = document.getElementById('miniCartFooter');
    if (!body || !footer) return;

    const { cart, subtotal } = getCartTotals();
    if (cart.length === 0) {
      body.innerHTML = `
        <div style="text-align:center;padding:3rem 1rem;">
          <p style="font-weight:600;font-size:16px;margin-bottom:0.5rem;">Your bag is currently empty</p>
          <p style="color:var(--text-secondary);font-size:14px;margin-bottom:1.5rem;">Explore our hiking boots, knit sneakers, corporate derbies, and trail footwear.</p>
          <a href="shop.html" class="btn btn-primary btn-sm">Browse Footwear</a>
        </div>
      `;
      footer.innerHTML = '';
      return;
    }

    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

    body.innerHTML = `
      <div class="shipping-meter">
        <p class="shipping-meter-text">
          ${remaining === 0
            ? 'You unlocked <strong>Free Express Ground Shipping</strong>.'
            : `Add <strong>${formatMoney(remaining)}</strong> more for free shipping.`}
        </p>
        <div class="shipping-meter-bar">
          <div class="shipping-meter-fill" style="width:${pct}%"></div>
        </div>
      </div>
      <div>
        ${cart
          .map((item, idx) => {
            const p = getProductById(item.id);
            return `
            <div class="cart-item" style="grid-template-columns:72px minmax(0,1fr);gap:0.9rem;">
              <div class="cart-item-img" style="width:72px;height:60px;">
                ${p.image
                  ? `<img src="${p.image}" alt="${escapeHtml(item.name)}" referrerPolicy="no-referrer" />`
                  : getFootwearSvg(p)}
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                  <a href="product-details.html?id=${item.id}" class="cart-item-title">${escapeHtml(item.name)}</a>
                  <span class="tabular-nums" style="font-weight:600;">${formatMoney(item.price * item.qty)}</span>
                </div>
                <div class="cart-item-meta">${escapeHtml(item.color)} · US ${item.size}</div>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-top:0.65rem;">
                  <div class="qty-stepper" style="height:32px;">
                    <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
                  </div>
                  <button type="button" class="remove-link" data-cart-remove="${idx}">Remove</button>
                </div>
              </div>
            </div>
          `;
          })
          .join('')}
      </div>
    `;

    footer.innerHTML = `
      <div class="summary-row" style="padding-top:0;">
        <span>Subtotal</span>
        <strong class="tabular-nums" style="color:var(--text-primary);font-size:16px;">${formatMoney(subtotal)}</strong>
      </div>
      <p style="font-size:12px;color:var(--text-muted);margin-bottom:1rem;">Taxes and promo codes calculated at checkout.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;">
        <a href="cart.html" class="btn btn-secondary btn-sm btn-full">View Bag</a>
        <a href="checkout.html" class="btn btn-primary btn-sm btn-full">Checkout</a>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     7. User Account Management (Auth, Profile, Orders, Wishlist)
     ------------------------------------------------------------------------ */
  let activeAccountTab = 'profile';
  let activeAuthMode = 'signin';

  function getUser() {
    return readStorage(KEYS.USER, null);
  }

  function updateAccountHeaderLabel() {
    const user = getUser();
    document.querySelectorAll('[data-account-label]').forEach((el) => {
      el.textContent = user ? user.name.split(' ')[0] : 'Account';
    });
  }

  function toggleWishlist(productId) {
    const saved = readStorage(KEYS.SAVED, []);
    const idx = saved.indexOf(productId);
    const product = getProductById(productId);
    if (idx === -1) {
      saved.push(productId);
      showToast(`Saved ${product.name} to your account`);
    } else {
      saved.splice(idx, 1);
      showToast(`Removed ${product.name} from saved items`);
    }
    writeStorage(KEYS.SAVED, saved);
    document.querySelectorAll(`[data-wishlist-id="${productId}"]`).forEach((btn) => {
      const nowSaved = saved.includes(productId);
      btn.classList.toggle('saved', nowSaved);
      const path = btn.querySelector('svg');
      if (path) path.setAttribute('fill', nowSaved ? 'currentColor' : 'none');
    });
    if (document.getElementById('accountDrawer')?.classList.contains('open')) {
      renderAccountDrawer();
    }
  }

  function renderAccountDrawer() {
    const body = document.getElementById('accountDrawerBody');
    if (!body) return;

    const user = getUser();
    updateAccountHeaderLabel();

    if (!user) {
      body.innerHTML = `
        <div class="account-tabs">
          <button type="button" class="account-tab-btn ${activeAuthMode === 'signin' ? 'active' : ''}" data-auth-mode="signin">Sign In</button>
          <button type="button" class="account-tab-btn ${activeAuthMode === 'register' ? 'active' : ''}" data-auth-mode="register">Create Account</button>
        </div>

        ${
          activeAuthMode === 'signin'
            ? `
            <form id="authSignInForm" class="form-grid" style="grid-template-columns:1fr;">
              <div class="form-field">
                <label class="form-label" for="authEmail">Email Address</label>
                <input id="authEmail" type="email" class="form-input" required placeholder="alex@example.com" />
              </div>
              <div class="form-field">
                <label class="form-label" for="authPassword">Password</label>
                <input id="authPassword" type="password" class="form-input" required placeholder="Enter password" />
              </div>
              <div id="authFeedback" class="form-feedback"></div>
              <button type="submit" class="btn btn-primary btn-full">Sign In</button>
            </form>
            <div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border-hairline);">
              <p style="font-size:13px;color:var(--text-secondary);margin-bottom:0.75rem;">Want to test saved addresses, order history, and express checkout right away?</p>
              <button type="button" id="demoSignInBtn" class="btn btn-secondary btn-sm btn-full">Use Demo Member Account</button>
            </div>
          `
            : `
            <form id="authRegisterForm" class="form-grid" style="grid-template-columns:1fr;">
              <div class="form-field">
                <label class="form-label" for="regName">Full Name</label>
                <input id="regName" type="text" class="form-input" required placeholder="Jordan Ellis" />
              </div>
              <div class="form-field">
                <label class="form-label" for="regEmail">Email Address</label>
                <input id="regEmail" type="email" class="form-input" required placeholder="jordan@example.com" />
              </div>
              <div class="form-field">
                <label class="form-label" for="regPassword">Password</label>
                <input id="regPassword" type="password" minlength="6" class="form-input" required placeholder="Minimum 6 characters" />
              </div>
              <div class="form-field">
                <label class="form-label" for="regSize">Preferred US Size</label>
                <select id="regSize" class="form-select">
                  <option value="8">US 8</option>
                  <option value="9" selected>US 9</option>
                  <option value="10">US 10</option>
                  <option value="11">US 11</option>
                  <option value="12">US 12</option>
                </select>
              </div>
              <div id="authFeedback" class="form-feedback"></div>
              <button type="submit" class="btn btn-primary btn-full">Create WalkHaven Account</button>
            </form>
          `
        }
      `;

      body.querySelectorAll('[data-auth-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeAuthMode = btn.getAttribute('data-auth-mode');
          renderAccountDrawer();
        });
      });

      const signInForm = document.getElementById('authSignInForm');
      if (signInForm) {
        signInForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const email = document.getElementById('authEmail').value.trim();
          if (!email) return;
          const nameGuess = email.split('@')[0].replace(/[._-]/g, ' ');
          const formattedName = nameGuess.replace(/\b\w/g, (c) => c.toUpperCase());
          writeStorage(KEYS.USER, {
            name: formattedName,
            email,
            phone: '',
            address: '',
            city: '',
            postal: '',
            preferredSize: 9
          });
          showToast(`Welcome back, ${formattedName}`);
          renderAccountDrawer();
        });
      }

      const demoBtn = document.getElementById('demoSignInBtn');
      if (demoBtn) {
        demoBtn.addEventListener('click', () => {
          writeStorage(KEYS.USER, {
            name: 'Alex Mercer',
            email: 'alex.mercer@walkhaven-member.com',
            phone: '(503) 555-0194',
            address: '742 Timberline Way, Suite 4B',
            city: 'Portland, OR',
            postal: '97209',
            preferredSize: 10
          });
          const orders = readStorage(KEYS.ORDERS, []);
          if (orders.length === 0) {
            writeStorage(KEYS.ORDERS, [
              {
                id: 'WH-3819',
                date: 'November 18, 2026',
                status: 'Delivered',
                total: 215.0,
                items: [
                  { name: 'Ridgecrest Alpine Boot', color: 'Olive Taupe', size: 10, qty: 1, price: 215 }
                ]
              }
            ]);
          }
          showToast('Signed in as Alex Mercer');
          renderAccountDrawer();
        });
      }

      const regForm = document.getElementById('authRegisterForm');
      if (regForm) {
        regForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('regName').value.trim();
          const email = document.getElementById('regEmail').value.trim();
          const size = Number(document.getElementById('regSize').value) || 9;
          writeStorage(KEYS.USER, {
            name,
            email,
            phone: '',
            address: '',
            city: '',
            postal: '',
            preferredSize: size
          });
          showToast(`Account created for ${name}`);
          renderAccountDrawer();
        });
      }
      return;
    }

    // Logged-in view
    const orders = readStorage(KEYS.ORDERS, []);
    const savedIds = readStorage(KEYS.SAVED, []);
    const savedProducts = savedIds.map((id) => getProductById(id));

    let tabContent = '';
    if (activeAccountTab === 'profile') {
      tabContent = `
        <form id="profileUpdateForm" class="form-grid" style="grid-template-columns:1fr;">
          <div class="form-field">
            <label class="form-label" for="profName">Full Name</label>
            <input id="profName" type="text" class="form-input" value="${escapeHtml(user.name)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="profEmail">Email</label>
            <input id="profEmail" type="email" class="form-input" value="${escapeHtml(user.email)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="profPhone">Phone</label>
            <input id="profPhone" type="tel" class="form-input" value="${escapeHtml(user.phone || '')}" placeholder="(555) 123-4567" />
          </div>
          <div class="form-field">
            <label class="form-label" for="profAddress">Saved Street Address</label>
            <input id="profAddress" type="text" class="form-input" value="${escapeHtml(user.address || '')}" placeholder="123 Trail Ridge Rd" />
          </div>
          <div style="display:grid;grid-template-columns:1.3fr 0.7fr;gap:0.75rem;">
            <div class="form-field">
              <label class="form-label" for="profCity">City & State</label>
              <input id="profCity" type="text" class="form-input" value="${escapeHtml(user.city || '')}" placeholder="Denver, CO" />
            </div>
            <div class="form-field">
              <label class="form-label" for="profPostal">Postal Code</label>
              <input id="profPostal" type="text" class="form-input" value="${escapeHtml(user.postal || '')}" placeholder="80202" />
            </div>
          </div>
          <div class="form-field">
            <label class="form-label" for="profSize">Preferred US Size</label>
            <select id="profSize" class="form-select">
              ${[7, 8, 9, 10, 11, 12]
                .map((s) => `<option value="${s}" ${Number(user.preferredSize) === s ? 'selected' : ''}>US ${s}</option>`)
                .join('')}
            </select>
          </div>
          <button type="submit" class="btn btn-primary btn-sm btn-full">Save Profile Changes</button>
          <button type="button" id="signOutBtn" class="btn btn-secondary btn-sm btn-full">Sign Out</button>
        </form>
      `;
    } else if (activeAccountTab === 'orders') {
      tabContent =
        orders.length === 0
          ? `<p style="color:var(--text-secondary);font-size:14px;">You haven't placed an order yet. Completed orders from Checkout appear here automatically.</p>`
          : orders
              .map(
                (ord) => `
              <div class="order-history-card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem;">
                  <strong class="tabular-nums">Order #${escapeHtml(ord.id)}</strong>
                  <span style="font-size:12px;font-weight:600;color:var(--accent-olive);">${escapeHtml(ord.status)}</span>
                </div>
                <div style="font-size:12px;color:var(--text-muted);margin-bottom:0.6rem;">${escapeHtml(ord.date)} · Total ${formatMoney(ord.total)}</div>
                <div style="font-size:13px;color:var(--text-secondary);">
                  ${ord.items.map((it) => `${it.qty}× ${escapeHtml(it.name)} (US ${it.size})`).join('<br>')}
                </div>
              </div>
            `
              )
              .join('');
    } else {
      tabContent =
        savedProducts.length === 0
          ? `<p style="color:var(--text-secondary);font-size:14px;">No saved footwear yet. Click the heart icon on any product to bookmark it here.</p>`
          : savedProducts
              .map(
                (p) => `
              <div class="order-history-card" style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">
                <div>
                  <a href="product-details.html?id=${p.id}" style="font-weight:600;font-size:14px;display:block;">${escapeHtml(p.name)}</a>
                  <span class="tabular-nums" style="font-size:13px;color:var(--text-secondary);">${formatMoney(p.price)}</span>
                </div>
                <div style="display:flex;gap:0.4rem;">
                  <button type="button" class="btn btn-primary btn-sm" data-quick-add="${p.id}">Add</button>
                  <button type="button" class="btn btn-secondary btn-sm" data-wishlist-id="${p.id}">Remove</button>
                </div>
              </div>
            `
              )
              .join('');
    }

    body.innerHTML = `
      <div style="margin-bottom:1.25rem;">
        <div style="font-weight:700;font-size:16px;">${escapeHtml(user.name)}</div>
        <div style="font-size:13px;color:var(--text-muted);">${escapeHtml(user.email)}</div>
      </div>
      <div class="account-tabs">
        <button type="button" class="account-tab-btn ${activeAccountTab === 'profile' ? 'active' : ''}" data-account-tab="profile">Profile</button>
        <button type="button" class="account-tab-btn ${activeAccountTab === 'orders' ? 'active' : ''}" data-account-tab="orders">Orders (${orders.length})</button>
        <button type="button" class="account-tab-btn ${activeAccountTab === 'saved' ? 'active' : ''}" data-account-tab="saved">Saved (${savedProducts.length})</button>
      </div>
      <div>${tabContent}</div>
    `;

    body.querySelectorAll('[data-account-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeAccountTab = btn.getAttribute('data-account-tab');
        renderAccountDrawer();
      });
    });

    const profileForm = document.getElementById('profileUpdateForm');
    if (profileForm) {
      profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        writeStorage(KEYS.USER, {
          name: document.getElementById('profName').value.trim(),
          email: document.getElementById('profEmail').value.trim(),
          phone: document.getElementById('profPhone').value.trim(),
          address: document.getElementById('profAddress').value.trim(),
          city: document.getElementById('profCity').value.trim(),
          postal: document.getElementById('profPostal').value.trim(),
          preferredSize: Number(document.getElementById('profSize').value) || 9
        });
        updateAccountHeaderLabel();
        showToast('Profile preferences saved');
      });
    }

    const signOutBtn = document.getElementById('signOutBtn');
    if (signOutBtn) {
      signOutBtn.addEventListener('click', () => {
        localStorage.removeItem(KEYS.USER);
        updateAccountHeaderLabel();
        showToast('Signed out of WalkHaven');
        renderAccountDrawer();
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Global Header Navigation, Search & Event Delegation
     ------------------------------------------------------------------------ */
  function initGlobalNavigation() {
    updateCartBadges();
    updateAccountHeaderLabel();

    const hamburger = document.getElementById('hamburgerBtn');
    const mobileNav = document.getElementById('mobileNav');
    if (hamburger && mobileNav) {
      hamburger.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', String(isOpen));
      });
      mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileNav.classList.remove('open');
          hamburger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const searchToggle = document.getElementById('searchToggleBtn');
    const searchPanel = document.getElementById('searchBarPanel');
    const searchInput = document.getElementById('globalSearchInput');
    if (searchToggle && searchPanel) {
      searchToggle.addEventListener('click', () => {
        const isOpen = searchPanel.classList.toggle('open');
        if (isOpen && searchInput) searchInput.focus();
      });
    }

    const globalSearchForm = document.getElementById('globalSearchForm');
    if (globalSearchForm && searchInput) {
      globalSearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = searchInput.value.trim();
        window.location.href = q ? `shop.html?q=${encodeURIComponent(q)}` : 'shop.html';
      });
    }

    const newsletterForm = document.getElementById('footerNewsletterForm');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input[type="email"]');
        if (input && input.value.trim()) {
          showToast('Subscribed — check your inbox for code HAVEN15');
          input.value = '';
        }
      });
    }

    // Event delegation for drawers, quick-add, wishlist, cart steppers
    document.addEventListener('click', (e) => {
      const target = e.target;

      const cartOpenBtn = target.closest('[data-open-cart]');
      if (cartOpenBtn) {
        e.preventDefault();
        openDrawer('miniCartDrawer');
        return;
      }

      const accOpenBtn = target.closest('[data-open-account]');
      if (accOpenBtn) {
        e.preventDefault();
        openDrawer('accountDrawer');
        return;
      }

      const quickAddBtn = target.closest('[data-quick-add]');
      if (quickAddBtn) {
        const id = quickAddBtn.getAttribute('data-quick-add');
        const user = getUser();
        const preferredSize = user && user.preferredSize ? user.preferredSize : 9;
        addToCart(id, preferredSize, null, 1);
        return;
      }

      const wishBtn = target.closest('[data-wishlist-id]');
      if (wishBtn) {
        e.preventDefault();
        toggleWishlist(wishBtn.getAttribute('data-wishlist-id'));
        return;
      }

      const decBtn = target.closest('[data-cart-dec]');
      if (decBtn) {
        updateCartQty(Number(decBtn.getAttribute('data-cart-dec')), -1);
        return;
      }

      const incBtn = target.closest('[data-cart-inc]');
      if (incBtn) {
        updateCartQty(Number(incBtn.getAttribute('data-cart-inc')), 1);
        return;
      }

      const remBtn = target.closest('[data-cart-remove]');
      if (remBtn) {
        removeCartItem(Number(remBtn.getAttribute('data-cart-remove')));
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllDrawers();
        if (mobileNav && mobileNav.classList.contains('open')) {
          mobileNav.classList.remove('open');
          hamburger?.setAttribute('aria-expanded', 'false');
        }
        document.getElementById('sizeGuideModal')?.classList.remove('open');
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Subtle Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add('reveal-pending');
        observer.observe(el);
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Page Controllers
     ------------------------------------------------------------------------ */

  // HOME PAGE (index.html)
  function initHomePage() {
    const catGrid = document.getElementById('homeCategoryGrid');
    if (catGrid) {
      catGrid.innerHTML = CATEGORIES.map((cat) => {
        const count = PRODUCTS.filter((p) => p.category === cat.name).length;
        return `
          <a href="shop.html?category=${encodeURIComponent(cat.name)}" class="category-card reveal">
            <div class="category-media">
              ${getFootwearSvg({ name: cat.name, svgStyle: cat.svgStyle, colors: [{ hex: cat.hex }] }, cat.hex)}
            </div>
            <div class="category-body">
              <div>
                <div class="category-name">${escapeHtml(cat.name)}</div>
                <div class="category-count">${escapeHtml(cat.materialLabel)} · ${count} styles</div>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </div>
          </a>
        `;
      }).join('');
    }

    const featuredGrid = document.getElementById('homeFeaturedGrid');
    if (featuredGrid) {
      featuredGrid.innerHTML = PRODUCTS.filter((p) => p.featured).slice(0, 4).map(renderProductCard).join('');
    }

    const newGrid = document.getElementById('homeNewArrivalsGrid');
    if (newGrid) {
      newGrid.innerHTML = PRODUCTS.filter((p) => p.newArrival).slice(0, 3).map(renderProductCard).join('');
    }

    const bestGrid = document.getElementById('homeBestSellersGrid');
    if (bestGrid) {
      bestGrid.innerHTML = PRODUCTS.filter((p) => p.bestSeller).slice(0, 3).map(renderProductCard).join('');
    }

    const copyPromoBtn = document.getElementById('copyPromoCodeBtn');
    if (copyPromoBtn) {
      copyPromoBtn.addEventListener('click', () => {
        writeStorage(KEYS.PROMO, 'HAVEN15');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText('HAVEN15').catch(() => {});
        }
        copyPromoBtn.textContent = 'Code HAVEN15 Applied ✓';
        showToast('Promo code HAVEN15 copied and saved to your cart');
      });
    }
  }

  // SHOP PAGE (shop.html)
  function initShopPage() {
    const grid = document.getElementById('shopProductGrid');
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    let currentCategory = params.get('category') || 'All';
    let currentSearch = params.get('q') || '';
    let currentPrice = 'all';
    let currentSort = 'featured';

    const searchInput = document.getElementById('shopSearchInput');
    const priceSelect = document.getElementById('shopPriceFilter');
    const sortSelect = document.getElementById('shopSortSelect');
    const resultsText = document.getElementById('shopResultsCount');
    const filterButtons = document.querySelectorAll('[data-category-tab]');

    if (searchInput && currentSearch) searchInput.value = currentSearch;

    function syncActiveTab() {
      filterButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-category-tab') === currentCategory);
      });
    }

    function renderShop() {
      let list = PRODUCTS.slice();

      if (currentCategory !== 'All') {
        list = list.filter((p) => p.category === currentCategory);
      }

      if (currentSearch.trim()) {
        const q = currentSearch.trim().toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.tagline.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );
      }

      if (currentPrice === 'under-175') {
        list = list.filter((p) => p.price < 175);
      } else if (currentPrice === '175-220') {
        list = list.filter((p) => p.price >= 175 && p.price <= 220);
      } else if (currentPrice === 'over-220') {
        list = list.filter((p) => p.price > 220);
      }

      if (currentSort === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
      } else if (currentSort === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
      } else if (currentSort === 'rating') {
        list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      }

      if (resultsText) {
        resultsText.textContent = `Showing ${list.length} of ${PRODUCTS.length} styles`;
      }

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;">
            <h3>No footwear matches your filters</h3>
            <p>Try clearing your search query or switching to All Footwear.</p>
            <button type="button" id="resetShopFiltersBtn" class="btn btn-primary btn-sm">Reset Filters</button>
          </div>
        `;
        document.getElementById('resetShopFiltersBtn')?.addEventListener('click', () => {
          currentCategory = 'All';
          currentSearch = '';
          currentPrice = 'all';
          currentSort = 'featured';
          if (searchInput) searchInput.value = '';
          if (priceSelect) priceSelect.value = 'all';
          if (sortSelect) sortSelect.value = 'featured';
          syncActiveTab();
          renderShop();
        });
        return;
      }

      grid.innerHTML = list.map(renderProductCard).join('');
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCategory = btn.getAttribute('data-category-tab');
        syncActiveTab();
        renderShop();
      });
    });

    searchInput?.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      renderShop();
    });

    priceSelect?.addEventListener('change', (e) => {
      currentPrice = e.target.value;
      renderShop();
    });

    sortSelect?.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderShop();
    });

    syncActiveTab();
    renderShop();
  }

  // PRODUCT DETAILS PAGE (product-details.html)
  function initProductDetailsPage() {
    const root = document.getElementById('pdpRoot');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const product = getProductById(params.get('id'));
    let selectedColor = product.colors[0];
    let selectedSize = 9;
    let qty = 1;

    const user = getUser();
    if (user && user.preferredSize && product.sizes.includes(Number(user.preferredSize))) {
      selectedSize = Number(user.preferredSize);
    }

    document.title = `${product.name} — WalkHaven`;

    const savedIds = readStorage(KEYS.SAVED, []);
    const isSaved = savedIds.includes(product.id);

    root.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Home</a>
        <span aria-hidden="true">/</span>
        <a href="shop.html?category=${encodeURIComponent(product.category)}">${escapeHtml(product.category)}</a>
        <span aria-hidden="true">/</span>
        <span style="color:var(--text-primary);font-weight:500;">${escapeHtml(product.name)}</span>
      </nav>

      <div class="pdp-grid">
        <div class="pdp-gallery">
          <div class="pdp-main-media" id="pdpMainMedia">
            ${product.image
              ? `<img src="${product.image}" alt="${escapeHtml(product.name)}" referrerPolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
                 <div style="display:none;width:100%;height:100%;">${getFootwearSvg(product, selectedColor.hex)}</div>`
              : getFootwearSvg(product, selectedColor.hex)}
          </div>
          <div class="pdp-specs-strip">
            <div class="pdp-spec-box">
              <div class="pdp-spec-label">Upper</div>
              <div class="pdp-spec-value">${escapeHtml(product.specs.upper)}</div>
            </div>
            <div class="pdp-spec-box">
              <div class="pdp-spec-label">Footbed</div>
              <div class="pdp-spec-value">${escapeHtml(product.specs.footbed)}</div>
            </div>
            <div class="pdp-spec-box">
              <div class="pdp-spec-label">Outsole</div>
              <div class="pdp-spec-value">${escapeHtml(product.specs.outsole)}</div>
            </div>
            <div class="pdp-spec-box">
              <div class="pdp-spec-label">Weight</div>
              <div class="pdp-spec-value">${escapeHtml(product.specs.weight)}</div>
            </div>
          </div>
        </div>

        <div class="pdp-purchase">
          <div class="product-meta">${escapeHtml(product.category)} · ${escapeHtml(product.tagline)}</div>
          <h1 class="pdp-title">${escapeHtml(product.name)}</h1>

          <div class="pdp-price-row">
            <span class="pdp-price tabular-nums">${formatMoney(product.price)}</span>
            <span class="product-rating">${product.rating.toFixed(1)} ★ · ${product.reviews} verified reviews</span>
          </div>

          <p class="pdp-desc">${escapeHtml(product.description)}</p>

          <div class="option-group">
            <div class="option-label-row">
              <span>Colorway: <strong id="selectedColorName">${escapeHtml(selectedColor.name)}</strong></span>
            </div>
            <div class="swatch-row">
              ${product.colors
                .map(
                  (c, idx) => `
                <button type="button" class="swatch-btn ${idx === 0 ? 'active' : ''}" data-color-idx="${idx}">
                  <span class="swatch-dot" style="background-color:${c.hex}"></span>
                  <span>${escapeHtml(c.name)}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="option-group">
            <div class="option-label-row">
              <span>Select US Size</span>
              <button type="button" id="openSizeGuideBtn" class="text-link" style="font-size:12px;">Size & Fit Guide</button>
            </div>
            <div class="size-grid">
              ${product.sizes
                .map(
                  (s) => `
                <button type="button" class="size-btn ${s === selectedSize ? 'active' : ''}" data-size-val="${s}">US ${s}</button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="pdp-buy-row">
            <div class="qty-stepper">
              <button type="button" id="pdpQtyDec" aria-label="Decrease quantity">−</button>
              <span id="pdpQtyVal">1</span>
              <button type="button" id="pdpQtyInc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" id="pdpAddToCartBtn" class="btn btn-primary" style="flex:1;">Add to Bag — ${formatMoney(product.price)}</button>
            <button type="button" class="btn btn-secondary" data-wishlist-id="${product.id}" aria-label="Save to Wishlist" style="padding-inline:0.85rem;">
              ${isSaved ? 'Saved' : 'Save'}
            </button>
          </div>

          <p style="font-size:12px;color:var(--text-muted);margin-top:0.85rem;">
            In Stock · Ships within 24 hours · Free shipping over $200 · 60-day wear trial.
          </p>

          <div class="pdp-details-tabs">
            <div class="accordion-item open">
              <button type="button" class="accordion-trigger">
                <span>Materials & Craftsmanship</span>
                <span aria-hidden="true">+</span>
              </button>
              <div class="accordion-body">${escapeHtml(product.materials)}</div>
            </div>
            <div class="accordion-item">
              <button type="button" class="accordion-trigger">
                <span>Comfort Engineering</span>
                <span aria-hidden="true">+</span>
              </button>
              <div class="accordion-body">${escapeHtml(product.comfort)}</div>
            </div>
            <div class="accordion-item">
              <button type="button" class="accordion-trigger">
                <span>60-Day Wear Trial & Returns</span>
                <span aria-hidden="true">+</span>
              </button>
              <div class="accordion-body">
                Wear your WalkHaven footwear outdoors or in the office for up to 60 days. If the fit or comfort does not exceed your expectations, exchange sizes or return for a full refund with complimentary return postage.
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Swatch handlers
    root.querySelectorAll('[data-color-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-color-idx'));
        selectedColor = product.colors[idx];
        root.querySelectorAll('[data-color-idx]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('selectedColorName').textContent = selectedColor.name;
        if (!product.image) {
          document.getElementById('pdpMainMedia').innerHTML = getFootwearSvg(product, selectedColor.hex);
        }
      });
    });

    // Size handlers
    root.querySelectorAll('[data-size-val]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = Number(btn.getAttribute('data-size-val'));
        root.querySelectorAll('[data-size-val]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Qty stepper
    document.getElementById('pdpQtyDec').addEventListener('click', () => {
      qty = Math.max(1, qty - 1);
      document.getElementById('pdpQtyVal').textContent = String(qty);
    });
    document.getElementById('pdpQtyInc').addEventListener('click', () => {
      qty = Math.min(10, qty + 1);
      document.getElementById('pdpQtyVal').textContent = String(qty);
    });

    // Add to Cart
    document.getElementById('pdpAddToCartBtn').addEventListener('click', () => {
      addToCart(product.id, selectedSize, selectedColor.name, qty);
      openDrawer('miniCartDrawer');
    });

    // Accordion
    root.querySelectorAll('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        trigger.parentElement.classList.toggle('open');
      });
    });

    // Size Guide Modal
    const modal = document.getElementById('sizeGuideModal');
    document.getElementById('openSizeGuideBtn')?.addEventListener('click', () => {
      modal?.classList.add('open');
    });
    document.getElementById('closeSizeGuideBtn')?.addEventListener('click', () => {
      modal?.classList.remove('open');
    });
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });

    // Related Products
    const relatedGrid = document.getElementById('pdpRelatedGrid');
    if (relatedGrid) {
      const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
      relatedGrid.innerHTML = related.map(renderProductCard).join('');
    }
  }

  // CART PAGE (cart.html)
  function renderCartPage() {
    const root = document.getElementById('cartPageRoot');
    if (!root) return;

    const { cart, subtotal, promoCode, promoLabel, discount, shipping, tax, total } = getCartTotals();

    if (cart.length === 0) {
      root.innerHTML = `
        <div class="empty-state">
          <h3>Your shopping bag is empty</h3>
          <p>Discover handcrafted hiking boots, breathable sneakers, and cushioned corporate footwear.</p>
          <a href="shop.html" class="btn btn-primary">Explore Footwear</a>
        </div>
      `;
      return;
    }

    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - (subtotal - discount));
    const pct = Math.min(100, ((subtotal - discount) / FREE_SHIPPING_THRESHOLD) * 100);

    root.innerHTML = `
      <div class="cart-layout">
        <div class="panel-card">
          <div class="shipping-meter">
            <p class="shipping-meter-text">
              ${remaining === 0
                ? 'Complimentary Ground Shipping unlocked.'
                : `Add <strong>${formatMoney(remaining)}</strong> more to qualify for complimentary shipping.`}
            </p>
            <div class="shipping-meter-bar">
              <div class="shipping-meter-fill" style="width:${pct}%"></div>
            </div>
          </div>

          <div>
            ${cart
              .map((item, idx) => {
                const p = getProductById(item.id);
                return `
                <div class="cart-item">
                  <div class="cart-item-img">
                    ${p.image
                      ? `<img src="${p.image}" alt="${escapeHtml(item.name)}" referrerPolicy="no-referrer" />`
                      : getFootwearSvg(p)}
                  </div>
                  <div>
                    <a href="product-details.html?id=${item.id}" class="cart-item-title">${escapeHtml(item.name)}</a>
                    <div class="cart-item-meta">${escapeHtml(p.category)} · ${escapeHtml(item.color)} · US ${item.size}</div>
                    <div class="cart-item-meta tabular-nums">Unit Price: ${formatMoney(item.price)}</div>
                  </div>
                  <div class="cart-item-actions">
                    <strong class="tabular-nums">${formatMoney(item.price * item.qty)}</strong>
                    <div class="qty-stepper" style="height:34px;">
                      <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity">−</button>
                      <span>${item.qty}</span>
                      <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
                    </div>
                    <button type="button" class="remove-link" data-cart-remove="${idx}">Remove</button>
                  </div>
                </div>
              `;
              })
              .join('')}
          </div>
        </div>

        <aside class="panel-card">
          <h2 style="font-family:var(--font-display);font-size:1.65rem;margin-bottom:1rem;">Order Summary</h2>

          <form id="cartPromoForm" class="promo-form">
            <input type="text" id="cartPromoInput" class="form-input" placeholder="Promo code (e.g. HAVEN15)" value="${escapeHtml(promoCode)}" aria-label="Promo code" />
            <button type="submit" class="btn btn-secondary btn-sm">Apply</button>
          </form>
          ${promoLabel ? `<p class="form-feedback success" style="margin-bottom:0.75rem;">Applied: ${escapeHtml(promoLabel)}</p>` : ''}

          <div class="summary-row">
            <span>Subtotal</span>
            <span class="tabular-nums">${formatMoney(subtotal)}</span>
          </div>
          ${
            discount > 0
              ? `<div class="summary-row" style="color:var(--status-success);">
                  <span>Discount</span>
                  <span class="tabular-nums">−${formatMoney(discount)}</span>
                </div>`
              : ''
          }
          <div class="summary-row">
            <span>Shipping</span>
            <span class="tabular-nums">${shipping === 0 ? 'Free' : formatMoney(shipping)}</span>
          </div>
          <div class="summary-row">
            <span>Estimated Tax (8%)</span>
            <span class="tabular-nums">${formatMoney(tax)}</span>
          </div>
          <div class="summary-total">
            <span>Estimated Total</span>
            <span class="tabular-nums">${formatMoney(total)}</span>
          </div>

          <a href="checkout.html" class="btn btn-primary btn-full" style="margin-top:1.25rem;">Proceed to Secure Checkout</a>
          <a href="shop.html" class="btn btn-secondary btn-sm btn-full" style="margin-top:0.65rem;">Continue Shopping</a>
        </aside>
      </div>
    `;

    document.getElementById('cartPromoForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = document.getElementById('cartPromoInput').value.trim().toUpperCase();
      if (!code) {
        localStorage.removeItem(KEYS.PROMO);
        renderCartPage();
        return;
      }
      if (PROMO_CODES[code]) {
        writeStorage(KEYS.PROMO, code);
        showToast(`Promo code ${code} applied`);
        renderCartPage();
      } else {
        showToast('Invalid code — try HAVEN15 for 15% off');
      }
    });
  }

  // CHECKOUT PAGE (checkout.html)
  let selectedShippingCost = null;

  function renderCheckoutSummary() {
    const summaryEl = document.getElementById('checkoutSummaryPanel');
    if (!summaryEl) return;

    const { cart, subtotal, discount, shipping, tax, total, promoLabel } = getCartTotals(selectedShippingCost);
    if (cart.length === 0) {
      summaryEl.innerHTML = `
        <h2 style="font-family:var(--font-display);font-size:1.55rem;margin-bottom:0.75rem;">Your Bag is Empty</h2>
        <p style="font-size:14px;color:var(--text-secondary);margin-bottom:1rem;">Add footwear to your bag before checking out.</p>
        <a href="shop.html" class="btn btn-primary btn-sm btn-full">Return to Shop</a>
      `;
      return;
    }

    summaryEl.innerHTML = `
      <h2 style="font-family:var(--font-display);font-size:1.55rem;margin-bottom:1rem;">Order Summary</h2>
      <div style="display:flex;flex-direction:column;gap:0.85rem;margin-bottom:1.25rem;padding-bottom:1.25rem;border-bottom:1px solid var(--border-hairline);">
        ${cart
          .map((it) => {
            const p = getProductById(it.id);
            return `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">
              <div style="display:flex;align-items:center;gap:0.75rem;">
                <div style="width:52px;height:44px;border-radius:4px;overflow:hidden;background:var(--bg-stone);flex-shrink:0;">
                  ${p.image ? `<img src="${p.image}" alt="${escapeHtml(it.name)}" style="width:100%;height:100%;object-fit:cover;" referrerPolicy="no-referrer" />` : getFootwearSvg(p)}
                </div>
                <div>
                  <div style="font-size:13px;font-weight:600;">${escapeHtml(it.name)} × ${it.qty}</div>
                  <div style="font-size:12px;color:var(--text-muted);">${escapeHtml(it.color)} · US ${it.size}</div>
                </div>
              </div>
              <span class="tabular-nums" style="font-size:13px;font-weight:600;">${formatMoney(it.price * it.qty)}</span>
            </div>
          `;
          })
          .join('')}
      </div>

      ${promoLabel ? `<p style="font-size:12px;color:var(--status-success);margin-bottom:0.6rem;">Promo applied: ${escapeHtml(promoLabel)}</p>` : ''}

      <div class="summary-row"><span>Subtotal</span><span class="tabular-nums">${formatMoney(subtotal)}</span></div>
      ${discount > 0 ? `<div class="summary-row" style="color:var(--status-success);"><span>Discount</span><span class="tabular-nums">−${formatMoney(discount)}</span></div>` : ''}
      <div class="summary-row"><span>Shipping</span><span class="tabular-nums">${shipping === 0 ? 'Free' : formatMoney(shipping)}</span></div>
      <div class="summary-row"><span>Tax (8%)</span><span class="tabular-nums">${formatMoney(tax)}</span></div>
      <div class="summary-total"><span>Total Due</span><span class="tabular-nums">${formatMoney(total)}</span></div>
    `;
  }

  function initCheckoutPage() {
    const root = document.getElementById('checkoutPageRoot');
    if (!root) return;

    const { cart } = getCartTotals();
    const user = getUser();

    // Pre-fill account autofill banner
    const autofillBanner = document.getElementById('checkoutAutofillBanner');
    if (autofillBanner) {
      if (user) {
        autofillBanner.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.9rem 1.1rem;background:var(--bg-stone);border-radius:var(--radius-sm);margin-bottom:1.5rem;">
            <span style="font-size:13px;">Signed in as <strong>${escapeHtml(user.name)}</strong> (${escapeHtml(user.email)})</span>
            <button type="button" id="autofillUserBtn" class="btn btn-secondary btn-sm">Autofill Saved Details</button>
          </div>
        `;
        document.getElementById('autofillUserBtn')?.addEventListener('click', () => {
          document.getElementById('chkName').value = user.name || '';
          document.getElementById('chkEmail').value = user.email || '';
          document.getElementById('chkPhone').value = user.phone || '';
          document.getElementById('chkAddress').value = user.address || '';
          document.getElementById('chkCity').value = user.city || '';
          document.getElementById('chkPostal').value = user.postal || '';
          showToast('Saved account details filled');
        });
      } else {
        autofillBanner.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.9rem 1.1rem;background:var(--bg-stone);border-radius:var(--radius-sm);margin-bottom:1.5rem;">
            <span style="font-size:13px;">Have a WalkHaven account? Sign in to save this order to your history.</span>
            <button type="button" data-open-account class="btn btn-secondary btn-sm">Sign In / Account</button>
          </div>
        `;
      }
    }

    // Delivery option toggle
    document.querySelectorAll('input[name="deliveryMethod"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        document.querySelectorAll('[data-delivery-card]').forEach((c) => c.classList.remove('selected'));
        e.target.closest('[data-delivery-card]')?.classList.add('selected');
        if (e.target.value === 'express') {
          selectedShippingCost = 24;
        } else {
          const base = getCartTotals();
          selectedShippingCost = base.subtotal - base.discount >= FREE_SHIPPING_THRESHOLD ? 0 : 12;
        }
        renderCheckoutSummary();
      });
    });

    // Payment method switcher
    const cardFields = document.getElementById('creditCardFields');
    const codNote = document.getElementById('codTermsNote');
    document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        document.querySelectorAll('[data-payment-card]').forEach((c) => c.classList.remove('selected'));
        e.target.closest('[data-payment-card]')?.classList.add('selected');
        const val = e.target.value;
        if (cardFields) cardFields.style.display = val === 'card' ? 'grid' : 'none';
        if (codNote) codNote.style.display = val === 'cod' ? 'block' : 'none';
      });
    });

    // Format card number nicely
    const cardInput = document.getElementById('chkCardNumber');
    cardInput?.addEventListener('input', (e) => {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
      e.target.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    });

    renderCheckoutSummary();

    const checkoutForm = document.getElementById('checkoutForm');
    checkoutForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const latest = getCartTotals(selectedShippingCost);
      const feedback = document.getElementById('checkoutFeedback');
      if (latest.cart.length === 0) {
        if (feedback) {
          feedback.className = 'form-feedback error';
          feedback.textContent = 'Your bag is empty. Add footwear before completing your order.';
        }
        return;
      }

      const fullName = document.getElementById('chkName').value.trim();
      const email = document.getElementById('chkEmail').value.trim();
      const phone = document.getElementById('chkPhone').value.trim();
      const address = document.getElementById('chkAddress').value.trim();
      const city = document.getElementById('chkCity').value.trim();
      const postal = document.getElementById('chkPostal').value.trim();
      const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'card';

      if (paymentMethod === 'card') {
        const cardNum = (document.getElementById('chkCardNumber')?.value || '').replace(/\s/g, '');
        const exp = (document.getElementById('chkCardExp')?.value || '').trim();
        const cvc = (document.getElementById('chkCardCvc')?.value || '').trim();
        if (cardNum.length < 12 || !exp || cvc.length < 3) {
          if (feedback) {
            feedback.className = 'form-feedback error';
            feedback.textContent = 'Please enter valid card details (at least 12 digits, expiry, and 3-digit CVC).';
          }
          return;
        }
      }

      // Generate Order Record
      const orderId = 'WH-' + Math.floor(4000 + Math.random() * 5900);
      const orderDate = new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      });

      const orderRecord = {
        id: orderId,
        date: orderDate,
        status: 'Confirmed — Preparing Shipment',
        customer: { fullName, email, phone, address, city, postal },
        paymentMethod,
        total: latest.total,
        items: latest.cart
      };

      const orders = readStorage(KEYS.ORDERS, []);
      orders.unshift(orderRecord);
      writeStorage(KEYS.ORDERS, orders);

      // Save profile details if signed in or checkbox checked
      const saveAccChk = document.getElementById('chkSaveAccount');
      if (user || (saveAccChk && saveAccChk.checked)) {
        writeStorage(KEYS.USER, {
          name: fullName,
          email,
          phone,
          address,
          city,
          postal,
          preferredSize: latest.cart[0]?.size || 9
        });
        updateAccountHeaderLabel();
      }

      // Clear cart
      localStorage.removeItem(KEYS.CART);
      localStorage.removeItem(KEYS.PROMO);
      updateCartBadges();

      root.innerHTML = `
        <div class="panel-card" style="max-width:720px;margin-inline:auto;padding:clamp(1.75rem,4vw,3rem);">
          <div class="section-kicker">Order Confirmed</div>
          <h2 class="section-title" style="margin-bottom:0.75rem;">Order #${escapeHtml(orderId)} — Preparing Shipment</h2>
          <p style="color:var(--text-secondary);margin-bottom:1.5rem;">
            Thank you, <strong>${escapeHtml(fullName)}</strong>. A receipt has been recorded to your WalkHaven account and sent to <strong>${escapeHtml(email)}</strong>.
          </p>

          <div style="border-top:1px solid var(--border-hairline);border-bottom:1px solid var(--border-hairline);padding-block:1.25rem;margin-bottom:1.5rem;">
            ${orderRecord.items
              .map(
                (it) => `
              <div style="display:flex;justify-content:space-between;padding-block:0.35rem;font-size:14px;">
                <span>${it.qty}× ${escapeHtml(it.name)} (${escapeHtml(it.color)}, US ${it.size})</span>
                <strong class="tabular-nums">${formatMoney(it.price * it.qty)}</strong>
              </div>
            `
              )
              .join('')}
            <div class="summary-total">
              <span>Total Paid (${paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'wallet' ? 'Express Wallet' : 'Card'})</span>
              <span class="tabular-nums">${formatMoney(orderRecord.total)}</span>
            </div>
          </div>

          <div style="font-size:14px;color:var(--text-secondary);margin-bottom:1.75rem;">
            <strong>Shipping to:</strong> ${escapeHtml(address)}, ${escapeHtml(city)} ${escapeHtml(postal)}
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
            <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
            <button type="button" data-open-account class="btn btn-secondary">View Order in Account</button>
          </div>
        </div>
      `;
    });

    if (cart.length === 0) {
      // keep form visible or prompt cleanly
    }
  }

  // CONTACT PAGE (contact.html)
  function initContactPage() {
    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const topic = document.getElementById('contactTopic').value;
        const feedback = document.getElementById('contactFormFeedback');
        if (feedback) {
          feedback.className = 'form-feedback success';
          feedback.textContent = `Thank you, ${name}. Your inquiry regarding "${topic}" has been received — our fitting team replies within 4 business hours.`;
        }
        form.reset();
        showToast('Message sent to WalkHaven Concierge');
      });
    }

    document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        trigger.parentElement.classList.toggle('open');
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. Boot Application
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initGlobalNavigation();
    initHomePage();
    initShopPage();
    initProductDetailsPage();
    renderCartPage();
    initCheckoutPage();
    initContactPage();
    initScrollReveal();
  });
})();
