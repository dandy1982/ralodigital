import { Product, TikTokVideo, OrderRecord } from '../types/store';

export const BRAND_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrDHd7M9HkahAecYyrhZaELn0D8qMBxwXozVHrhqkz0Y9D-INzgrO3pNTbL4PgQdaFEqM2xKcxTP86xQMptaJZGEmkGJsHjoYjIrdbSthWkr0ze9sFAFzqZWPKWSRFwL3N_OzV58Ezc43HOLrIiFV6ZBlM3ClCTVB6DUuoejfeCjcNr8fcblcabR1c8dqYVbneE8wQMoLoOOUGAK49hUpLJTywtgknj8iJT9u-vD5a3XeQ3vgAA6w0khp1c',
  heroTech: 'https://lh3.googleusercontent.com/aida/ALJJyrDXXTsvTkp6XJSkDdRzZa8L_9NCgkFCmGMFQzUaKPQm3IPNA30DtxaIy6y8703xMpEJR4lD7kwIJMq04aZlmIzbjtGrNawAWvlu-upwYtSOLPv8cwE4YiAlYCvWt8_8TsLJJvvfGtkcA8pSfblNBJmjP9FyCZ8nYc3OeC90l_Gu1AnbgnAwedUftzIxICG7Y6QEdqK-wzVHZ8WQbTFlQM6OjGxiy95E6Wa5QdeYwmbzk1ulLvniPfoO6qNI7Q',
  techLab: 'https://lh3.googleusercontent.com/aida/ALJJyrD2t1cfRNl2QPYVueazyd3nOCTWom2JHyUIcNeLqJ0f8UKtAN0adM2ZHOqZyU8OpPA66YDeSB_dW4EJUeDQQoRzNINB0aKvVH5eeCfezrmUObewiAleW6WaTDNA9y5rg6bbCKiseg2S1BPI6aBNjhyvwCy8PVlhU6HmVLPB0SGsIwVkEYKenMFEcVk-g_Kgy1uxT7wEAEqEBhiZPvf8Aub1m6aE-pePfk0gXTbOSNsZPUn8hlB1TRYxgA',
};

export const PRODUCT_IMAGE_PRESETS = [
  {
    label: 'iPhone 15 Pro (Foto estudio)',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrA9cCtw97BuGcuarVSX7ynxkGoR5bGd5Lpgpn4Jbp0pnufHmgH2jLmM-PcTb_OGCYEiiuBxv3kAYnuEVyWDxcA1oxbSA3LYeu3Aa-lsDxuDEjZbM4jEWumVJjWkzbypb1Xx3PMAeTnYcvxKYgUCSRacw6TC6otpqKddwsUfmQt0KRMpP8UtLVWUt7u7PMMS4BpQaaWwwDQJIJ1L-cY5GIS64Zc6oF-ocNgzJ8UdTLp-RQ4Z_aht3_pSj3DJ1w',
  },
  {
    label: 'Samsung Galaxy S24 Ultra',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrBgDqIGoqOK9PJ2URzLnZoA7WeuxIXEq4NdI8gktiw8whAtsSRlQIG95b1wALHPwoiALlIe2skh6qGG1SH6kNm6B4YM3j-MP_U_86WRWxcp9WuyDajdA2Zte3eK5Ah-gBkAo_wDZl4JT87vFsODb4lzQDWFyM_EUB7wBDEpHwhcP1DDFLbkdtWaZnEj0Dlr_lFeSOtbdhnwhX0Fd5EZF7yJXWKG7ViIjlLJug2_Vog7XG6aL_ZS0_fV3g',
  },
  {
    label: 'Xiaomi 14 5G',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrBo4Q7lHgKEC2Wx0jloPHlJSC8YwcK60q6u3dXaL6OAgeGqXscisIGYvN850z53NWJD9di6_iCQr2Gyl3j2YRTSsSKvUkE_giBZ_KiWsWQCqizLjXwC29IoX4LG7oaBHHl6RtrPaxbm-IV0P5b5cEkrzqD5Z3OXMitkZ9WOLrrMg0qLFG3b4gr1U-4aoc_RSAh4DISlo90ePE2xSOHox6cXrUrY-4IFl1Wq-GAPShs4N_MNtpduB-cN',
  },
  {
    label: 'Funda MagSafe Kevlar',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrASLn0CJUohINeR7fNklF7fvpbrwSVXnxarcZMO4J5cbYuug_WvpbZbfBVtOQ7ict1h9hvmsII4jFvltdWtpRjNr9Ezx_5HY8BY_L6C2-eus_Av3batr0Ul9QM_2JkIkC_LWZwGV_qs8hNkCoBbSMZIXyFjSIjQ6h3TIc690BVmNxWbMydQ__ma_nLKwUAHYqfFcY36vJVr-cgRg0yensfNcLsCIsNRlDOGkwmFY5TG2hqm4iaQtoJOuuTA',
  },
  {
    label: 'Cargador GaN 65W',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrDX1gyFI8CFjEBYdZUCUGAo0NEgLEzSHcQVAIJSLxqnzkAQVzLFRyWAoDh9Sm7xwPILp-f1jlD9-3M5WeoYkWw5aVHQKBy31vA-kv8k03kVwZeZZ1Byxcqm4D-LDr8qei71J4UC2MietlnfTAPHlR52R0xVKjCCvTfoospuJkGfGcGNSANM9J-hsEeGH0HRDHzYx7cFWGhIeB6XKFoxnAk8RFMLx4qTwkHNWhbyYKCusd2n_zfDqEjfcQ',
  },
  {
    label: 'Auriculares Pro ANC',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrB2FlZjGCDdhmY0uhvH6-lhTw21NI-PGbIJfZJY8gqU5KfW5doj1ytSJ5RmaIvg0stZT_XnHCBOjkdVPuTRneRtju3rOuJ8dZeLONb7Z6hHyjEw7AJDVDiJh25ZI0PuweLzK1U4-4yN3p_AVWTEiaxDNUlBUbSnEr3ZFpb_g8_qzan8m7CmYpbXU0Ftyohvdfgds9Lqu1QhkMxFssauDfBSbqVIZ9kn8bIGgJ3XrH4NmlAgu4nLegfR7Q',
  },
  {
    label: 'Power Bank MagSafe',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrBjOY6iDuuC079zBjnT4_xfPeXN5Zm_XGgLNpND9Ye8hcBgCwo3f1P4gmrqE3dRsdsJENXlZijBRbsil9ePJWjgUClwbVbSlbtiSud8T-uXUeotB1YF8JyqaZ-es63iob0sTMS6QrGJTKyR_DCZnKTyY0qkir_9dsIwQtG2t2NDfY3oAh9H08rselM5uZFJgXDTOG2salailJRiZrrtNtwQeuY9ZQ-fshY2Q2s3v_-aTBpR34AjOMU2',
  },
  {
    label: 'Hub USB-C 7 en 1',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrCwpcJvwi8q_JzCdht3m0i4seO98to0Lkrdu8oX3dUgwvtZagRuck6-iN32gfznAo9VXaRhNxEdTDtFxNGGcyMZ5ikdbg4ZnkfWzo9N2MiwJHgZFN3huiOgxm178nj39vzbAT69AP50s9S0qZ2NujvvA27y9QITn1mP8kCKqoXdcv6Ui-SCoiAKMfgnbX4VkyWGINYvYKn-u1SQGqhm4tNlj0Kqql1wyM-9hKCXok3Uj4vT0X2jtyxM6YU',
  },
  {
    label: 'Vidrio Templado 9H Privacy',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrAwTB9aRn9t2aPMJadttpYWnYL_hXtPZGL107LUFqfvxCEwVcpd1hBqqwunUSwKAUkIEBMOTP7sAEn_4bOxmK2Ct2N6GB2drXBQ-jgmoAttgGS7Hx2hvo8LO43uG7eTj3e326gakTDTIRQKwp_T9NUKxADdSmLEAn3PE8wQsgq-mx55Jy0eDPT6jJHqhqdfpwIDh2M6MWv78oQSdsMgZdG2BXxZLb6wST-4WkuwXX2TUIBQjGAiOuCa0yZmf5U',
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'iphone-15-pro',
    sku: 'RALO-IP15P',
    name: 'iPhone 15 Pro 256GB',
    subtitle: 'Titanio Natural · Sellado con garantía',
    description:
      'Equipo nuevo, sellado de fábrica, liberado para todas las compañías con garantía oficial escrita.',
    category: 'Celulares',
    price: 1499900,
    stockCount: 8,
    stockLabel: 'En stock',
    published: true,
    image: PRODUCT_IMAGE_PRESETS[0].url,
    gallery: [
      PRODUCT_IMAGE_PRESETS[0].url,
      BRAND_IMAGES.heroTech,
      PRODUCT_IMAGE_PRESETS[3].url,
      PRODUCT_IMAGE_PRESETS[4].url,
    ],
    colors: ['Titanio Natural', 'Titanio Negro', 'Titanio Azul'],
    capacities: [
      { label: '256GB', priceDelta: 0 },
      { label: '512GB', priceDelta: 250000 },
    ],
    specs: [
      { label: 'Pantalla', value: '6.1" Super Retina XDR OLED 120Hz' },
      { label: 'Procesador', value: 'Chip A17 Pro (6 núcleos)' },
      { label: 'Sistema de cámaras', value: 'Principal 48MP + Ultra gran angular + Teleobjetivo 3x' },
      { label: 'Conectividad', value: 'USB-C 3, 5G, Wi-Fi 6E, MagSafe 15W' },
      { label: 'Resistencia', value: 'Titanio aeroespacial · Certificación IP68' },
    ],
    boxItems: [
      'iPhone 15 Pro sellado de fábrica',
      'Cable trenzado USB-C a USB-C original (1m)',
      'Factura A o B y certificado de garantía RALO Digital',
    ],
  },
  {
    id: 'samsung-s24-ultra',
    sku: 'RALO-S24U',
    name: 'Samsung Galaxy S24 Ultra',
    subtitle: '512GB · S-Pen integrado · Liberado',
    description:
      'Flagship con chasis de titanio, pantalla Dynamic AMOLED 2X anti-reflejo y S-Pen integrado.',
    category: 'Celulares',
    price: 1389000,
    stockCount: 5,
    stockLabel: 'En stock',
    published: true,
    image: PRODUCT_IMAGE_PRESETS[1].url,
    colors: ['Titanio Gris', 'Titanio Negro', 'Titanio Violeta'],
    capacities: [
      { label: '256GB', priceDelta: -110000 },
      { label: '512GB', priceDelta: 0 },
    ],
    specs: [
      { label: 'Pantalla', value: '6.8" QHD+ Dynamic AMOLED 2X 120Hz' },
      { label: 'Procesador', value: 'Snapdragon 8 Gen 3 for Galaxy' },
      { label: 'Cámaras', value: '200MP principal + Zoom óptico 5x' },
      { label: 'Batería', value: '5000 mAh · Carga rápida 45W' },
    ],
    boxItems: [
      'Samsung Galaxy S24 Ultra sellado + S-Pen',
      'Cable USB-C a USB-C original',
      'Garantía oficial escrita 12 meses',
    ],
  },
  {
    id: 'xiaomi-14-pro',
    sku: 'RALO-XI14',
    name: 'Xiaomi 14 5G 256GB',
    subtitle: 'Óptica Leica · Carga HyperCharge 90W',
    description:
      'Diseño compacto premium con lentes Leica Summilux y carga completa en 31 minutos.',
    category: 'Celulares',
    price: 899000,
    stockCount: 6,
    stockLabel: 'En stock',
    published: true,
    image: PRODUCT_IMAGE_PRESETS[2].url,
    colors: ['Negro Mate', 'Verde Jade'],
    capacities: [{ label: '256GB', priceDelta: 0 }],
    specs: [
      { label: 'Pantalla', value: '6.36" LTPO AMOLED 120Hz 3000 nits' },
      { label: 'Procesador', value: 'Snapdragon 8 Gen 3' },
      { label: 'Óptica', value: 'Triple cámara 50MP co-diseñada con Leica' },
      { label: 'Carga', value: 'HyperCharge 90W (cargador incluido)' },
    ],
  },
  {
    id: 'funda-magsafe-kevlar',
    sku: 'RALO-FMAG',
    name: 'Funda MagSafe Kevlar Armor',
    subtitle: 'Protección anti-impacto + anillo magnético',
    description:
      'Construcción en fibra aramida con imanes N52 de alta sujeción y bordes elevados para cámara.',
    category: 'Fundas y Cargadores',
    price: 34900,
    stockCount: 18,
    stockLabel: 'En stock',
    published: true,
    image: PRODUCT_IMAGE_PRESETS[3].url,
    colors: ['Carbono Negro', 'Azul Titanio'],
    specs: [
      { label: 'Material', value: 'Fibra Kevlar + TPU absorbe-impactos' },
      { label: 'Compatibilidad', value: 'MagSafe y carga inalámbrica Qi2' },
    ],
  },
  {
    id: 'cargador-gan-65w',
    sku: 'RALO-GAN65',
    name: 'Cargador GaN 65W + Cable USB-C',
    subtitle: 'Carga rápida dual · Cable mallado 2m',
    description:
      'Tecnología Nitruro de Galio compacta para cargar notebook y celular en simultáneo sin calentar.',
    category: 'Fundas y Cargadores',
    price: 48500,
    stockCount: 12,
    stockLabel: 'En stock',
    published: true,
    image: PRODUCT_IMAGE_PRESETS[4].url,
    specs: [
      { label: 'Potencia total', value: '65W Power Delivery 3.0 + PPS' },
      { label: 'Puertos', value: '2x USB-C + 1x USB-A' },
      { label: 'Incluye', value: 'Cable USB-C 100W mallado de 2 metros' },
    ],
  },
  {
    id: 'auriculares-anc-pro',
    sku: 'RALO-ANC1',
    name: 'Auriculares Pro ANC Wireless',
    subtitle: 'Cancelación activa · 32h de autonomía',
    description:
      'Cancelación activa híbrida de hasta 42dB, modo transparencia y estuche con carga USB-C.',
    category: 'Auriculares',
    price: 79900,
    stockCount: 3,
    stockLabel: 'Últimas unidades',
    published: true,
    image: PRODUCT_IMAGE_PRESETS[5].url,
    colors: ['Negro Grafito', 'Blanco Perla'],
    specs: [
      { label: 'Cancelación de ruido', value: 'ANC Híbrida 42dB + 6 micrófonos' },
      { label: 'Autonomía', value: '8h continuas + 24h en estuche' },
      { label: 'Conectividad', value: 'Bluetooth 5.3 multipunto' },
    ],
  },
  {
    id: 'powerbank-magsafe-10k',
    sku: 'RALO-PB10K',
    name: 'Power Bank MagSafe 10.000mAh',
    subtitle: 'Carga inalámbrica 15W + USB-C PD',
    description:
      'Batería externa magnética ultradelgada con indicador LED y salida rápida USB-C de 20W.',
    category: 'Fundas y Cargadores',
    price: 64500,
    stockCount: 8,
    stockLabel: 'En stock',
    published: true,
    image: PRODUCT_IMAGE_PRESETS[6].url,
    specs: [
      { label: 'Capacidad', value: '10.000 mAh Li-Polymer alta densidad' },
      { label: 'Carga inalámbrica', value: 'MagSafe hasta 15W' },
      { label: 'Carga por cable', value: 'USB-C PD 20W bidireccional' },
    ],
  },
  {
    id: 'hub-usbc-7en1',
    sku: 'RALO-HUB71',
    name: 'Hub USB-C Aluminio 7 en 1',
    subtitle: 'HDMI 4K + 3x USB 3.0 + PD 100W',
    description:
      'Expansor profesional en aluminio anodizado ideal para MacBook, notebooks Windows e iPad Pro.',
    category: 'Notebooks y Hubs',
    price: 54900,
    stockCount: 9,
    stockLabel: 'En stock',
    published: true,
    image: PRODUCT_IMAGE_PRESETS[7].url,
    specs: [
      { label: 'Salida de video', value: 'HDMI 4K @ 60Hz' },
      { label: 'Datos', value: '3x USB-A 3.0 (5 Gbps) + lector SD/TF' },
      { label: 'Energía', value: 'Pass-through Power Delivery 100W' },
    ],
  },
  {
    id: 'templado-privacy-9h',
    sku: 'RALO-VID9H',
    name: 'Vidrio Templado 9H Privacy',
    subtitle: 'Anti-espía + kit de colocación rápida',
    description:
      'Protección contra impactos con filtro de privacidad lateral 28° y aplicador sin burbujas.',
    category: 'Fundas y Cargadores',
    price: 16900,
    stockCount: 24,
    stockLabel: 'En stock',
    published: true,
    image: PRODUCT_IMAGE_PRESETS[8].url,
    specs: [
      { label: 'Dureza', value: '9H vidrio aluminosilicato templado' },
      { label: 'Filtro', value: 'Privacidad 28° anti-espía' },
    ],
  },
];

export const TIKTOK_VIDEOS: TikTokVideo[] = [
  {
    id: 'tt-1',
    title: 'Cambio de módulo OLED iPhone 14 Pro',
    desc: 'Desarmado completo, traspaso de sensores True Tone y sellado original.',
    views: '28.5K vistas',
    duration: '0:42',
    deviceType: 'Celular',
    suggestedModel: 'iPhone 14 Pro',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrChKKVFs8FJt38xc3qZjBtk0jZOo0eNa2ARlsB5E2z38JqPpmcqYRqGEtPUYFX5dwW1OkvNWkgJkTeFNRRFtgnpaPKIlyyFv9DmjDudkPmLcWnAmzads03bwV9TjmfvgTkGpsJGebnhmVwRqdXjjGQTbRN6KJL7XcO6EXAycbkQiJmhGYHMygfgZ4iQOwwFZ0M4Rc_MWwD-jz9I1qgOwrllymx07O1KdloVaBSTic3maafLblVF2pLQqnMtqU_o',
  },
  {
    id: 'tt-2',
    title: 'Reemplazo batería certificada S23 Ultra',
    desc: 'Limpieza de adhesivo térmico e instalación con calibración de ciclos.',
    views: '14.2K vistas',
    duration: '0:58',
    deviceType: 'Celular',
    suggestedModel: 'Samsung Galaxy S23 Ultra',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCgxpyN2fVRd6r71n2uP6lP9wQOoN7PR0zfdNM6tYIkDznc8z3SCDwb8ybDm_skV05uUI3PURMq3P61vwjpPUbF22MPUvFpAHlmeKUyjC0zB46hDk9Fv2SzYEMNagagytiYiXTu29z2pMzaNWDtJE4d0vU7DhK4Hd1KKPohgskoG3tcBd7zZ7W42AaaiBgkhwgLAFfiGroKWxfo69Flm6sS6HYAja1eIqJHPRshHx7BeF9t9Fg3xPB0YoJ_Yw',
  },
  {
    id: 'tt-3',
    title: 'Microsoldadura IC de carga en placa',
    desc: 'Diagnóstico térmico y reemplazo de integrado bajo microscopio estéreo.',
    views: '33.4K vistas',
    duration: '1:12',
    deviceType: 'Celular',
    suggestedModel: 'iPhone / Android con falla de carga',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCYj8Nv4fSV8zQHojS9ZX_PIdiBkOaz5GFOBv2SrA0ruW-ZkTh8CAkoJuzLHM_2Fun39DH4Xm6IyjJMakxTaifaOsVULAQrpQNu1kxiVFWCWmQZqJMunoe_0oT4YC2cPUttViyea1iuNockbmm-W89cN1CeXHD8aqgstsZiGpq40-ZQbQrXPTwi7Vy9O4bOaye47hqWwGGPU0pQyfzcDFXkyLCUc90TSrA8IQm-A_pp5n1WMjTfa-xkeFU-5KRo',
  },
  {
    id: 'tt-4',
    title: 'Mantenimiento térmico MacBook Pro',
    desc: 'Limpieza de turbinas y renovación de pasta térmica de alto rendimiento.',
    views: '19.1K vistas',
    duration: '0:36',
    deviceType: 'Notebook',
    suggestedModel: 'MacBook Pro / Notebook',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrClDFUq9fDhKz06NXzE20wxX--zHnJTga8kccFC7Esuc4yPSgg-vht-IMcZm9DScXnK2Jps9Omxx55WGBHBvxlHe6pRN7stfI9Q2SUz3XU11x2V2743LVeRxX2-7-2nFKL9r927N1PJEG6iEBaKaVtkIXQ4Lq7EZbxCco029YLr5-OV0j-ZUo4gaPWnRGjNgS1buqcN5UiJz8lltHqYU63Hq0sjg6YvsNQRqcVA3EsG7dS7I742S5E2I228wooXbg',
  },
  {
    id: 'tt-5',
    title: 'Cambio de tapa trasera con láser',
    desc: 'Remoción láser de precisión sin abrir el equipo ni dañar bobinas MagSafe.',
    views: '41.8K vistas',
    duration: '0:49',
    deviceType: 'Celular',
    suggestedModel: 'iPhone 13 / 14 / 15 Pro',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB2ojWEJb-sqSmzzRLcs-rWqvSYnePFrXYYOfM9q8ssyuXM_5aOzoZ6QfnaOHPkMJnytd3bpolYT6uqD6L7Iemp1s_wgZDm-tu7yaH-8Ji8xhC_4wZWig1EFbZuAyQrwY1uulJ39Nm2YLmu3jUrnjqIBXc4NmRPB3lqSnv8TMqOIbVdIIjsMe25Sbiomm37qHwrGw2sT49unz5aGNk4dlmuuAtzPee01D7icZhNNk46DkE2AG5y1xOPEv-hbqkw_Es',
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'RALO-4820',
    createdAt: '12/12/2026 14:22',
    email: 'lucas.pereyra@gmail.com',
    dni: '36.118.420',
    phone: '+54 9 358 412-9034',
    shippingLabel: 'Andreani a todo el país',
    shippingCost: 6900,
    paymentMethod: 'transfer',
    discount: 149990,
    subtotal: 1499900,
    total: 1356810,
    status: 'En preparación',
    items: [
      {
        cartKey: 'iphone-15-pro__256GB__Titanio Natural',
        productId: 'iphone-15-pro',
        name: 'iPhone 15 Pro 256GB (Titanio Natural)',
        price: 1499900,
        image: PRODUCT_IMAGE_PRESETS[0].url,
        qty: 1,
      },
    ],
  },
];

export const WHATSAPP_NUMBER = '5493585729556';
