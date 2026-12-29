import type { Locale } from "@/lib/i18n";
import type { BlogSection, Product, BlogPost, ProductCategoryMeta } from "@/lib/types";

export interface LocalizedProductOverride {
  tagline: string;
  badgeText?: string;
  description: string;
  features: string[];
  applications: string[];
  imageAlts: string[];
  salinityRating?: string;
  seo: {
    title: string;
    description: string;
  };
}

export interface LocalizedBlogOverride {
  title: string;
  excerpt: string;
  category: string;
  coverAlt: string;
  sections: BlogSection[];
  seo: {
    title: string;
    description: string;
  };
}

export interface LocalizedCategoryOverride {
  name: string;
  description: string;
  seo: {
    title: string;
    description: string;
  };
}

// 分类多语言覆盖（非英文语种，英文基准来自 products.json）
export const CATEGORY_TRANSLATIONS: Record<
  Exclude<Locale, "en">,
  Record<string, LocalizedCategoryOverride>
> = {
  es: {
    "in-ground-pool-lights": {
      name: "Focos Empotrables de Piscina",
      description:
        "Focos LED empotrables y de pared en acero inoxidable SS316L para piscinas desbordantes y hoteles. Perfil ultradelgado, sellado IP68 y seguridad SELV 12V/24V DC.",
      seo: {
        title: "Focos Empotrables IP68 SS316L para Piscina | Poolux",
        description:
          "Focos LED empotrables IP68 en acero SS316L para piscinas de resorts. Seguridad 12V/24V DC SELV y control DMX512 RGBW.",
      },
    },
    "fountain-water-feature-lights": {
      name: "Luces para Fuentes y Cascadas",
      description:
        "Luminarias LED de aro central y soporte orientable en SS316L para fuentes musicales DMX512, plazas acuáticas y proyectos costeros con sincronización RGBW.",
      seo: {
        title: "Luces LED DMX512 para Fuentes Musicales | SS316L IP68",
        description:
          "Luminarias de aro central SS316L IP68 con DMX512/RDM para fuentes musicales en resorts costeros y espectáculos de agua.",
      },
    },
    "marine-saltwater-lights": {
      name: "Luces Marinas y de Agua Salada",
      description:
        "Luminarias subacuáticas en acero inoxidable SS316L (EN 1.4404) pasivado para piscinas de cloración salina, agua de mar y puertos deportivos.",
      seo: {
        title: "Luces LED SS316L para Piscinas de Agua Salada y Marinas",
        description:
          "Luminarias LED IP68 en SS316L pasivado para piscinas salinas, hoteles frente al mar y marinas. Validación ASTM B117.",
      },
    },
  },
  fr: {
    "in-ground-pool-lights": {
      name: "Projecteurs Encastrables de Piscine",
      description:
        "Projecteurs LED encastrables et muraux en inox SS316L pour piscines à débordement et complexes hôteliers. Collerette ultrafine, IP68 et sécurité SELV 12V/24V DC.",
      seo: {
        title: "Projecteurs Encastrables Piscine IP68 SS316L | Poolux",
        description:
          "Projecteurs LED encastrables IP68 en inox SS316L pour piscines hôtelières. Sécurité 12V/24V DC SELV et pilotage DMX512 RGBW.",
      },
    },
    "fountain-water-feature-lights": {
      name: "Projecteurs pour Fontaines & Jeux d'Eau",
      description:
        "Couronnes à passage de buse central et spots orientables en SS316L pour fontaines musicales DMX512, parvis aquatiques et spectacles en bord de mer.",
      seo: {
        title: "Projecteurs LED Fontaines Musicales DMX512 | SS316L",
        description:
          "Luminaires à passage central SS316L IP68 avec DMX512/RDM pour fontaines musicales côtières et spectacles aquatiques synchronisés.",
      },
    },
    "marine-saltwater-lights": {
      name: "Éclairage Marin & Eau Salée",
      description:
        "Luminaires subaquatiques en acier inoxydable SS316L (EN 1.4404) passivé pour piscines au sel, bassins d'eau de mer et ports de plaisance.",
      seo: {
        title: "Éclairage LED Marin & Piscine Eau Salée SS316L IP68",
        description:
          "Luminaires IP68 en inox SS316L passivé pour piscines au sel, resorts côtiers et marinas. Validés brouillard salin ASTM B117.",
      },
    },
  },
  de: {
    "in-ground-pool-lights": {
      name: "Einbau-Poolscheinwerfer",
      description:
        "Flächenbündige Einbau- und Wandanbau-LED-Scheinwerfer aus Edelstahl SS316L für Infinity-Pools und Hotelbecken. Ultraflache Blende, IP68 und 12V/24V DC SELV.",
      seo: {
        title: "Einbau-Poolscheinwerfer IP68 SS316L | 12V/24V DC SELV",
        description:
          "Flächenbündige IP68-Poolleuchten aus SS316L für Infinity-Pools und Hotels. 12V/24V DC SELV und DMX512 RGBW-Steuerung.",
      },
    },
    "fountain-water-feature-lights": {
      name: "Fontänen- & Wasserspiel-Leuchten",
      description:
        "Zentralbohrungs-Ringscheinwerfer und Schwenkbügel-LEDs aus SS316L für DMX512-Musikfontänen, Hotelplätze und küstennahe Wasserspiele.",
      seo: {
        title: "DMX512 Musikfontänen-LED-Leuchten aus Edelstahl SS316L",
        description:
          "Ring- und Düsenleuchten aus SS316L mit IP68 und DMX512/RDM für Musikfontänen in Küstenresorts und synchronisierte Shows.",
      },
    },
    "marine-saltwater-lights": {
      name: "Salzwasser- & Marineleuchten",
      description:
        "Passivierte SS316L-Unterwasserleuchten (EN 1.4404) für Salzelektrolyse-Pools, Meerwasserbecken und Yachthäfen mit doppelter IP68-Abdichtung.",
      seo: {
        title: "Salzwasser- & Marine-Unterwasserleuchten SS316L IP68",
        description:
          "Korrosionsbeständige SS316L-IP68-Leuchten für Salzwasserpools, Strandresorts und Yachthäfen. Nach ASTM B117 validiert.",
      },
    },
  },
  ar: {
    "in-ground-pool-lights": {
      name: "كشافات المسابح الغاطسة",
      description:
        "كشافات LED غاطسة وجدارية من فولاذ SS316L للمسابح اللامتناهية ومسابح الفنادق. إطار فائق النحافة وحماية IP68 وجهد أمان منخفض 12V/24V DC SELV.",
      seo: {
        title: "كشافات مسابح غاطسة IP68 SS316L بجهد 12V/24V DC",
        description:
          "كشافات مسابح غاطسة IP68 من فولاذ SS316L للمسابح اللامتناهية والمنتجعات مع جهد أمان SELV وتحكم DMX512 RGBW.",
      },
    },
    "fountain-water-feature-lights": {
      name: "كشافات النوافير والعروض المائية",
      description:
        "كشافات حلقية بفتحة فوهة مركزية وحوامل قابلة للتوجيه من SS316L للنوافير الموسيقية DMX512 وساحات المياه في المنتجعات الساحلية.",
      seo: {
        title: "إضاءة نوافير موسيقية DMX512 من فولاذ SS316L IP68",
        description:
          "كشافات نوافير بفتحة مركزية من SS316L بتصنيف IP68 وتحكم DMX512/RDM للعروض المائية المتزامنة في المنتجعات.",
      },
    },
    "marine-saltwater-lights": {
      name: "الكشافات البحرية ومسابح المياه المالحة",
      description:
        "كشافات تحت الماء من فولاذ SS316L (EN 1.4404) المعالج ضد التآكل لمسابح التحليل الملحي ومياه البحر ومراسي اليخوت.",
      seo: {
        title: "كشافات مسابح المياه المالحة والمراسي SS316L IP68",
        description:
          "كشافات تحت الماء IP68 من فولاذ SS316L لمسابح الملح والمنتجعات الشاطئية والمراسي البحرية باختبار ASTM B117.",
      },
    },
  },
};

// 全 9 款产品多语言核心工程参数、特点、应用场景与语义化 alt
export const PRODUCT_TRANSLATIONS: Record<
  Exclude<Locale, "en">,
  Record<string, LocalizedProductOverride>
> = {
  es: {
    "plx-resort-dmx-fountain-36w": {
      tagline: "Aro LED 316L electropulido DMX512 con paso central para fuentes musicales en resorts costeros",
      badgeText: "Serie Salina DMX512",
      salinityRating: "Hasta 35 000 ppm (Agua de mar y brisa marina)",
      description:
        "Diseñada para fuentes musicales en resorts frente al mar y plazas acuáticas salobres donde el rocío salino corroe luminarias convencionales de bronce o SS304. Combina cuerpo mecanizado CNC en SS316L (EN 1.4404) electropulido, paso central de 52 mm, atenuación DMX512-A/RDM de 16 bits y encapsulado en poliuretano al vacío IP68.",
      features: [
        "Cuerpo mecanizado en SS316L (EN 1.4404) electropulido resistente a picaduras por cloruros",
        "Paso central de 52 mm con collarín de fijación SS316L para boquillas laminares y aireadas",
        "Control DMX512-A / RDM (ANSI E1.11) con direccionamiento bidireccional y mezcla RGBW de 16 bits",
        "Potencia de 36W (3400 lm) con óptica estrecha de 25° para columnas de agua de hasta 12 m",
        "Encapsulado total al vacío + doble junta tórica FKM para inmersión continua IP68 hasta 3 m",
        "Cristal templado de borosilicato resistente a choques térmicos por ciclos de bombeo",
        "Borne equipotencial y cable marino híbrido TPU de 5 m para alimentación y señal DMX",
        "Prueba neumática de estanqueidad al 100 % y 48 horas bajo presión antes del despacho",
      ],
      applications: [
        "Fuentes musicales en resorts costeros",
        "Plazas acuáticas de hoteles frente al mar",
        "Espectáculos acuáticos en agua salobre o salada",
        "Boquillas coreografiadas con DMX512",
      ],
      imageAlts: [
        "PLX AquaSync 36W aro LED IP68 en acero SS316L con paso central y control DMX512 para fuente musical",
        "PLX AquaSync 36W luminaria RGBW DMX512 de acero inoxidable iluminando chorros de fuente musical",
      ],
      seo: {
        title: "PLX AquaSync 36W | Aro LED DMX512 SS316L Agua Salada",
        description:
          "Aro LED 36W en SS316L IP68 con DMX512/RDM y paso central de 52 mm para fuentes musicales en resorts costeros. 24V DC SELV, 3400 lm.",
      },
    },
    "plx-saltwater-resort-24w": {
      tagline: "Luminaria subacuática 316L DMX512 con aislamiento galvánico para piscinas de agua salada",
      badgeText: "Serie Resort Agua Salada",
      salinityRating: "3500–35 000 ppm (Cloración salina y agua de mar)",
      description:
        "Fabricada específicamente para piscinas hoteleras de cloración salina (3500–5000 ppm NaCl) y piscinas desbordantes de agua de mar (hasta 35 000 ppm). Elimina la corrosión por rendija mediante bisel ultradelgado en SS316L pasivado, junta aislante galvánica, sellado FKM y control DMX512/RDM.",
      features: [
        "Cuerpo, tornillería y prensaestopas 100 % en SS316L (EN 1.4404) pasivado sin contacto bimetálico",
        "Junta aislante EPDM/FKM que evita picaduras por corrientes parásitas en cloradores salinos",
        "Perfil ultradelgado de 32 mm apto para nichos comerciales o rehabilitación sobre hormigón",
        "Matriz RGBW de 24W (2400 lm) con óptica de 110° de bajo deslumbramiento para vasos amplios",
        "Control DMX512 / RDM para escenas multizona y blanco cálido 3000K en complejos hoteleros",
        "Tensión segura 12V/24V DC SELV conforme a la norma IEC 60364-7-702",
        "Encapsulado integral en resina al vacío que suprime la condensación interior",
        "Ensayo salino ASTM B117 de 72 h y prueba individual en cámara de presión de 48 h",
      ],
      applications: [
        "Piscinas hoteleras con electrólisis salina",
        "Piscinas infinitas de agua de mar frente a la playa",
        "Centros de talasoterapia y spas minerales",
        "Clubes de playa en resorts insulares",
      ],
      imageAlts: [
        "PLX SaltShield 24W foco LED IP68 en SS316L pasivado resistente al agua salada para piscina de resort",
        "PLX SaltShield 24W carcasa ultradelgada de acero inoxidable 316L con cable subacuático estanco",
      ],
      seo: {
        title: "PLX SaltShield 24W | Foco LED SS316L Piscina Salada",
        description:
          "Foco LED 24W IP68 en SS316L con DMX512/RDM y aislamiento galvánico para piscinas de agua salada y resorts costeros. 12V/24V DC SELV.",
      },
    },
    "plx-chorus-fountain-27w": {
      tagline: "Foco de boquilla 316L DMX512 a 44Hz sin parpadeo para fuentes musicales coreografiadas",
      badgeText: "DMX512 Alta Velocidad",
      salinityRating: "Hasta 35 000 ppm (Agua clorada y costera)",
      description:
        "Pensado para fuentes musicales sincronizadas con audio y espectáculos acuáticos que exigen cambios de color instantáneos y proyección vertical alta. Integra colimador óptico estrecho de 15°, paso de boquilla de 38 mm con soporte basculante SS316L y driver PWM libre de parpadeo para grabación 4K.",
      features: [
        "Refresco DMX512 a 44Hz sin retardo perceptible en secuencias sincronizadas con música",
        "Modulación PWM superior a 4 kHz libre de parpadeo para cámaras 4K y transmisiones",
        "Óptica concentrada de 15° para iluminar chorros verticales de hasta 15 m de altura",
        "Paso central de 38 mm con soporte basculante SS316L desmontable de 0° a 90°",
        "Monitorización remota RDM de temperatura interna y dirección DMX sin vaciar la fuente",
        "Alimentación 24V DC SELV que minimiza la caída de tensión en colectores extensos",
        "Carcasa SS316L con cable compuesto marino TPU de 5 m para alimentación y señal DMX",
        "Control neumático al 100 % y ensayo de inmersión a presión IP68 durante 48 horas",
      ],
      applications: [
        "Fuentes musicales coreografiadas con audio",
        "Paseos marítimos y plazas de hoteles de lujo",
        "Fuentes municipales costeras",
        "Columnas de agua de gran altura en parques temáticos",
      ],
      imageAlts: [
        "PLX Chorus 27W foco subacuático IP68 SS316L DMX512 con soporte ajustable para fuente musical",
        "PLX Chorus 27W proyector LED RGBW de haz estrecho 15 grados para boquillas de fuente musical",
      ],
      seo: {
        title: "PLX Chorus 27W | Foco DMX512 SS316L Fuente Musical",
        description:
          "Foco de fuente 27W en SS316L IP68 con DMX512/RDM, haz de 15 grados y paso central de 38 mm. 24V DC SELV sin parpadeo para resorts.",
      },
    },
    "plx-inground-pro-12w": {
      tagline: "Foco empotrable ultradelgado SS316L para piscinas desbordantes",
      description:
        "El PLX InGround Pro 12W es nuestro foco empotrable de referencia para piscinas infinitas y hoteles de alto tránsito. Su bisel de 8 mm en SS316L queda prácticamente enrasado con el revestimiento, eliminando aristas para los bañistas.",
      features: [
        "Bisel ultradelgado de 8 mm enrasado con gresite u hormigón",
        "Acero inoxidable marino SS316L de alta resistencia a cloruros",
        "Prueba neumática 100 % y cámara de presión sumergida de 48 h",
        "Seguridad 12V/24V DC SELV conforme a IEC 60364-7-702",
        "Control DMX512 / sincronización 4 hilos sin desfase",
        "RGBW + blanco cálido 3000K para iluminación arquitectónica",
      ],
      applications: ["Piscinas infinitas", "Piscinas de resorts", "Villas residenciales", "Complejos hoteleros"],
      imageAlts: [
        "PLX InGround Pro 12W foco empotrable IP68 SS316L vista frontal del bisel de acero inoxidable",
        "PLX InGround Pro 12W foco LED subacuático empotrado iluminando una piscina de resort",
      ],
      seo: {
        title: "PLX InGround Pro 12W | Foco Empotrable IP68 SS316L",
        description:
          "Foco empotrable LED 12W IP68 en acero inoxidable SS316L. 12V/24V DC SELV, DMX512 RGBW, 1200 lm y prueba individual de estanqueidad.",
      },
    },
    "plx-inground-slim-9w": {
      tagline: "Foco compacto SS316L para piscinas medianas, escalones y spas",
      description:
        "Luminaria compacta de 90 mm en SS316L con encapsulado integral IP68 diseñada para spas, jacuzzis, escalones sumergidos y distribución perimetral uniforme.",
      features: [
        "Diámetro compacto de 90 mm ideal para escalones y bancos",
        "Cuerpo completo en SS316L resistente a cloro y sales",
        "Alimentación segura 12V DC SELV",
        "Sincronización RGBW de 4 hilos",
        "Encapsulado completo en resina epoxi IP68",
      ],
      applications: ["Piscinas medianas", "Spas y jacuzzis", "Escalones y playas húmedas", "Centros wellness"],
      imageAlts: [
        "PLX InGround Slim 9W foco empotrable compacto IP68 SS316L para piscina y spa",
        "PLX InGround Slim 9W carcasa de 90 mm en acero inoxidable cepillado y lente óptica",
      ],
      seo: {
        title: "PLX InGround Slim 9W | Foco Compacto IP68 SS316L",
        description:
          "Foco LED compacto 9W IP68 en acero SS316L de 90 mm. 12V DC SELV, sincronización RGBW 4 hilos y 900 lm para spas y piscinas.",
      },
    },
    "plx-fountain-music-18w": {
      tagline: "Luminaria RGBW DMX512 con paso central de 25 mm para fuentes musicales",
      description:
        "Construida para fuentes musicales y espejos de agua arquitectónicos con orificio central de 25 mm, soporte orientable de 0° a 90° en SS316L y salida de 2000 lm bajo control DMX512.",
      features: [
        "Paso central de 25 mm para boquilla de chorro",
        "Soporte orientable 0–90° en SS316L",
        "Flujo de 2000 lm con haz de 30°",
        "Protocolo DMX512 para sincronización multiunidad",
        "IP68 con encapsulado completo y cristal templado",
      ],
      applications: ["Fuentes musicales", "Plazas monumentales", "Parques temáticos", "Estanques urbanos"],
      imageAlts: [
        "PLX Fountain Music 18W aro LED IP68 SS316L con paso central de 25 mm y DMX512",
        "PLX Fountain Music 18W luminaria RGBW de acero inoxidable para fuentes musicales",
      ],
      seo: {
        title: "PLX Fountain Music 18W | Luz DMX512 para Fuente",
        description:
          "Luz LED 18W DMX512 en SS316L con orificio central de 25 mm para fuentes musicales. 24V DC, 2000 lm, IP68 y soporte orientable.",
      },
    },
    "plx-fountain-jet-6w": {
      tagline: "Aro compacto de 60 mm en SS316L para cascadas y surtidores paisajísticos",
      description:
        "Luminaria paisajística compacta con orificio central de 15 mm para arroyos de jardín, cascadas y estanques decorativos en blanco cálido 3000K o RGBW.",
      features: [
        "Diámetro compacto de 60 mm para canales estrechos",
        "Orificio central de 15 mm para boquillas finas",
        "Opciones en blanco cálido 3000K fijo o RGBW",
        "Carcasa mecanizada en SS316L y 12V DC SELV",
      ],
      applications: ["Arroyos de jardín", "Cascadas", "Estanques decorativos", "Patios acuáticos"],
      imageAlts: [
        "PLX Fountain Jet 6W aro LED compacto de 60 mm en SS316L IP68 con paso central",
        "PLX Fountain Jet 6W foco subacuático de acero inoxidable para surtidores y cascadas",
      ],
      seo: {
        title: "PLX Fountain Jet 6W | Luz Compacta IP68 para Fuente",
        description:
          "Luz LED compacta 6W en SS316L con paso de 15 mm para cascadas y estanques. 12V DC, IP68, 600 lm en blanco cálido o RGBW.",
      },
    },
    "plx-marine-coastal-15w": {
      tagline: "Luminaria marina SS316L probada ASTM B117 para resorts y marinas",
      description:
        "Diseñada para entornos marinos severos con construcción integral en SS316L, doble junta de estanqueidad y ensayo acelerado de niebla salina ASTM B117 durante 72 horas.",
      features: [
        "Construcción íntegra en SS316L (carcasa, soporte y tornillería)",
        "Validada 72 h en niebla salina según ASTM B117",
        "Sellado redundante de doble junta + resina IP68",
        "24V DC SELV y control DMX512 / inalámbrico RF",
      ],
      applications: ["Piscinas frente al mar", "Muelles de yates", "Paseos marítimos", "Piscinas de agua salada"],
      imageAlts: [
        "PLX Marine Coastal 15W luminaria LED subacuática SS316L IP68 para agua salada",
        "PLX Marine Coastal 15W proyector marino de acero inoxidable 316L para puertos y resorts",
      ],
      seo: {
        title: "PLX Marine Coastal 15W | Luz Marina SS316L IP68",
        description:
          "Luminaria LED marina 15W en SS316L probada ASTM B117 para hoteles costeros y marinas. IP68, 24V DC SELV y control DMX512.",
      },
    },
    "plx-marine-dock-10w": {
      tagline: "Luminaria perimetral SS316L de haz ancho 120° para muelles y pantalanes",
      description:
        "Proyector de superficie en SS316L con haz abierto de 120° y juntas resistentes a hidrocarburos para bordes de muelles, pantalanes flotantes y rampas náuticas.",
      features: [
        "Haz abierto de 120° para iluminación perimetral de muelles",
        "SS316L y sellos resistentes a salitre, gasóleo y aceites",
        "Brida de montaje superficial para instalación rápida",
        "12V DC SELV conforme a seguridad eléctrica náutica",
      ],
      applications: ["Bordes de muelles", "Pantalanes flotantes", "Rampas de botadura", "Muros costeros"],
      imageAlts: [
        "PLX Marine Dock 10W foco LED marino SS316L IP68 de haz 120 grados para pantalanes",
        "PLX Marine Dock 10W luminaria de superficie en acero inoxidable 316L con soporte",
      ],
      seo: {
        title: "PLX Marine Dock 10W | Luz SS316L para Muelles IP68",
        description:
          "Luz LED marina 10W en SS316L con haz de 120 grados para muelles y pantalanes. Sellos resistentes a combustibles, 12V DC, IP68.",
      },
    },
  },
  fr: {
    "plx-resort-dmx-fountain-36w": {
      tagline: "Couronne LED 316L électropolie DMX512 à passage central pour fontaines musicales côtières",
      badgeText: "Gamme Saline DMX512",
      salinityRating: "Jusqu'à 35\u202F000 ppm (Eau de mer & embruns)",
      description:
        "Conçue pour les fontaines musicales de resorts en front de mer et les bassins saumâtres où les embruns corrodent le bronze ou l'inox 304. Associe corps CNC en SS316L (EN 1.4404) électropoli, passage de buse 52 mm, gradation DMX512-A/RDM 16 bits et surmoulage polyuréthane sous vide IP68.",
      features: [
        "Corps usiné en SS316L (EN 1.4404) électropoli résistant aux piqûres chlorées",
        "Passage central de 52 mm avec collier SS316L pour jets laminaires et aérés",
        "Adressage bidirectionnel DMX512-A / RDM (ANSI E1.11) et mixage RGBW 16 bits",
        "Puissance 36W (3\u202F400 lm) et optique 25° pour colonnes d'eau jusqu'à 12 m",
        "Enrobage sous vide + double joint torique FKM pour immersion IP68 à 3 m",
        "Verre borosilicate trempé résistant aux chocs thermiques des cycles de pompe",
        "Borne équipotentielle et câble marin TPU 5 m hybride alimentation/DMX",
        "Contrôle pneumatique à 100\u202F% et 48 h en caisson hyperbare avant expédition",
      ],
      applications: [
        "Fontaines musicales de resorts côtiers",
        "Parvis aquatiques d'hôtels en front de mer",
        "Spectacles aquatiques en eau salée ou saumâtre",
        "Buses chorégraphiées sous DMX512",
      ],
      imageAlts: [
        "PLX AquaSync 36W couronne LED IP68 en inox SS316L DMX512 à passage central pour fontaine musicale",
        "PLX AquaSync 36W projecteur RGBW DMX512 en acier inoxydable éclairant des jets de fontaine",
      ],
      seo: {
        title: "PLX AquaSync 36W | Couronne DMX512 SS316L Eau Salée",
        description:
          "Couronne LED 36W SS316L IP68 DMX512/RDM à passage central 52 mm pour fontaines musicales côtières. 24V DC SELV, 3400 lm.",
      },
    },
    "plx-saltwater-resort-24w": {
      tagline: "Projecteur subaquatique 316L DMX512 à isolation galvanique pour piscines au sel",
      badgeText: "Gamme Resort Eau Salée",
      salinityRating: "3\u202F500–35\u202F000 ppm (Électrolyse au sel & eau de mer)",
      description:
        "Développé pour les piscines hôtelières traitées par électrolyse au sel (3\u202F500–5\u202F000 ppm NaCl) et les bassins d'eau de mer (jusqu'à 35\u202F000 ppm). Collerette ultrafine en SS316L passivé, joint d'isolation galvanique, étanchéité FKM et synchronisation DMX512/RDM.",
      features: [
        "Corps, visserie et presse-étoupe 100\u202F% SS316L (EN 1.4404) passivé sans couple bimétallique",
        "Joint EPDM/FKM d'isolation galvanique contre les courants vagabonds d'électrolyse",
        "Profil ultrafin 32 mm compatible niches commerciales et rénovations béton",
        "Matrice RGBW 24W (2\u202F400 lm) à optique 110° anti-éblouissement pour grands bassins",
        "Pilotage DMX512 / RDM multizone et blanc chaud 3000K pour l'hôtellerie",
        "Très basse tension 12V/24V DC SELV conforme à la norme IEC 60364-7-702",
        "Surmoulage intégral en résine sous vide supprimant toute condensation interne",
        "Validé brouillard salin ASTM B117 (72 h) et test pression individuel 48 h",
      ],
      applications: [
        "Piscines hôtelières à électrolyse au sel",
        "Piscines à débordement d'eau de mer",
        "Centres de thalassothérapie et spas minéraux",
        "Clubs de plage et hôtels insulaires",
      ],
      imageAlts: [
        "PLX SaltShield 24W projecteur LED IP68 en SS316L passivé pour piscine d'eau salée de resort",
        "PLX SaltShield 24W boîtier ultrafin en inox 316L avec câble étanche pour bassin salin",
      ],
      seo: {
        title: "PLX SaltShield 24W | Projecteur 316L Piscine Salée",
        description:
          "Projecteur LED 24W IP68 en SS316L DMX512/RDM à isolation galvanique pour piscines au sel et eau de mer. 12V/24V DC SELV.",
      },
    },
    "plx-chorus-fountain-27w": {
      tagline: "Spot de buse 316L DMX512 à 44Hz sans scintillement pour spectacles aquatiques",
      badgeText: "DMX512 Haute Fréquence",
      salinityRating: "Jusqu'à 35\u202F000 ppm (Eau chlorée & côtière)",
      description:
        "Conçu pour les fontaines musicales chorégraphiées sur piste audio exigeant une commutation chromatique instantanée. Optique serrée 15°, passage de buse 38 mm avec lyre SS316L orientable 0–90° et driver PWM sans scintillement pour prises de vue 4K.",
      features: [
        "Rafraîchissement DMX512 à 44Hz pour transitions synchronisées sur la musique",
        "Driver PWM > 4 kHz sans scintillement adapté aux caméras 4K et événements",
        "Faisceau étroit 15° éclairant des panaches verticaux jusqu'à 15 m de hauteur",
        "Alésage central 38 mm avec étrier orientable SS316L amovible 0–90°",
        "Diagnostic RDM à distance (température interne et adresse DMX) sans vidange",
        "Alimentation 24V DC SELV réduisant la chute de tension sur collecteurs longs",
        "Boîtier SS316L + câble hybride marin TPU 5 m alimentation et DMX",
        "Contrôle d'étanchéité à 100\u202F% et essai pression IP68 pendant 48 heures",
      ],
      applications: [
        "Fontaines musicales synchronisées à l'audio",
        "Promenades hôtelières en bord de mer",
        "Places municipales côtières",
        "Spectacles de jets hauts en parcs à thèmes",
      ],
      imageAlts: [
        "PLX Chorus 27W spot subaquatique IP68 SS316L DMX512 avec étrier orientable pour fontaine",
        "PLX Chorus 27W projecteur LED RGBW faisceau 15 degrés pour buses de fontaine musicale",
      ],
      seo: {
        title: "PLX Chorus 27W | Spot DMX512 SS316L Fontaine Musicale",
        description:
          "Spot de fontaine 27W SS316L IP68 DMX512/RDM faisceau 15° et passage 38 mm. 24V DC SELV sans scintillement pour spectacles d'eau.",
      },
    },
    "plx-inground-pro-12w": {
      tagline: "Projecteur encastrable ultrafin SS316L pour piscines à débordement",
      description:
        "Projecteur affleurant de référence pour piscines à débordement et complexes hôteliers. Sa collerette SS316L de 8 mm s'intègre sans saillie dans la paroi du bassin.",
      features: [
        "Collerette ultrafine de 8 mm affleurant le revêtement",
        "Inox marin SS316L haute résistance aux chlorures",
        "Test pneumatique 100\u202F% + 48 h d'immersion sous pression",
        "Sécurité 12V/24V DC SELV selon IEC 60364-7-702",
        "Pilotage DMX512 ou synchronisation 4 fils",
        "RGBW + blanc chaud 3000K",
      ],
      applications: ["Piscines à débordement", "Piscines de resorts", "Villas privées", "Complexes hôteliers"],
      imageAlts: [
        "PLX InGround Pro 12W projecteur encastrable IP68 SS316L vue face inox",
        "PLX InGround Pro 12W projecteur LED encastré éclairant une piscine d'hôtel",
      ],
      seo: {
        title: "PLX InGround Pro 12W | Projecteur Encastrable SS316L",
        description:
          "Projecteur LED encastrable 12W IP68 en inox SS316L. 12V/24V DC SELV, DMX512 RGBW, 1200 lm, testé à 100 % avant expédition.",
      },
    },
    "plx-inground-slim-9w": {
      tagline: "Projecteur compact 90 mm SS316L pour spas, escaliers et bassins moyens",
      description:
        "Projecteur compact en SS316L avec surmoulage résine IP68 pensé pour les spas, marches immergées et répartitions lumineuses homogènes.",
      features: [
        "Format compact 90 mm adapté aux marches et banquettes",
        "Corps intégral SS316L anticorrosion",
        "Alimentation 12V DC SELV sécurisée",
        "Synchronisation RGBW 4 fils",
        "Résinage complet sous vide IP68",
      ],
      applications: ["Piscines moyennes", "Spas & jacuzzis", "Escaliers immergés", "Centres bien-être"],
      imageAlts: [
        "PLX InGround Slim 9W projecteur encastrable compact IP68 SS316L pour piscine et spa",
        "PLX InGround Slim 9W boîtier 90 mm en acier inoxydable brossé",
      ],
      seo: {
        title: "PLX InGround Slim 9W | Projecteur Compact IP68 SS316L",
        description:
          "Projecteur LED compact 9W IP68 en SS316L diamètre 90 mm. 12V DC SELV, synchro RGBW 4 fils, 900 lm pour spas et piscines.",
      },
    },
    "plx-fountain-music-18w": {
      tagline: "Couronne RGBW DMX512 à passage central 25 mm pour fontaines musicales",
      description:
        "Luminaire à passage central 25 mm avec étrier orientable SS316L 0–90° et flux de 2\u202F000 lm sous protocole DMX512 pour fontaines architecturales.",
      features: [
        "Alésage central 25 mm pour passage de buse",
        "Étrier SS316L inclinable 0–90°",
        "Flux 2\u202F000 lm avec faisceau 30°",
        "Synchronisation multi-projecteurs DMX512",
        "IP68 résiné + verre trempé",
      ],
      applications: ["Fontaines musicales", "Bassins monumentaux", "Parcs à thèmes", "Places urbaines"],
      imageAlts: [
        "PLX Fountain Music 18W luminaire LED IP68 SS316L DMX512 à passage central 25 mm",
        "PLX Fountain Music 18W couronne RGBW inox pour fontaines musicales",
      ],
      seo: {
        title: "PLX Fountain Music 18W | Luminaire DMX512 Fontaine",
        description:
          "Luminaire de fontaine 18W DMX512 en SS316L passage central 25 mm. 24V DC, 2000 lm, IP68 avec étrier orientable.",
      },
    },
    "plx-fountain-jet-6w": {
      tagline: "Couronne compacte 60 mm SS316L pour cascades et bassins paysagers",
      description:
        "Luminaire compact à passage central 15 mm conçu pour ruisseaux paysagers, cascades et petits jets en blanc chaud 3000K ou RGBW.",
      features: [
        "Diamètre compact 60 mm pour rigoles étroites",
        "Passage central 15 mm compatible petites buses",
        "Blanc chaud 3000K ou RGBW",
        "Corps SS316L et sécurité 12V DC SELV",
      ],
      applications: ["Ruisseaux paysagers", "Cascades", "Bassins d'ornement", "Patios aquatiques"],
      imageAlts: [
        "PLX Fountain Jet 6W couronne LED compacte 60 mm SS316L IP68 à passage central",
        "PLX Fountain Jet 6W spot étanche en inox pour cascades et jets paysagers",
      ],
      seo: {
        title: "PLX Fountain Jet 6W | Luminaire Compact IP68 Fontaine",
        description:
          "Luminaire LED compact 6W SS316L passage 15 mm pour cascades et bassins. 12V DC, IP68, 600 lm en blanc chaud ou RGBW.",
      },
    },
    "plx-marine-coastal-15w": {
      tagline: "Projecteur marin SS316L testé ASTM B117 pour resorts côtiers et marinas",
      description:
        "Conçu pour l'exposition marine directe avec construction 100\u202F% SS316L, double joint redondant et validation brouillard salin ASTM B117 sur 72 heures.",
      features: [
        "Construction intégrale SS316L (boîtier, étrier, visserie)",
        "Test brouillard salin 72 h selon ASTM B117",
        "Double joint d'étanchéité + enrobage IP68",
        "24V DC SELV et commande DMX512 / RF",
      ],
      applications: ["Piscines côtières", "Marinas & pontons", "Promenades maritimes", "Bassins d'eau salée"],
      imageAlts: [
        "PLX Marine Coastal 15W luminaire subaquatique SS316L IP68 résistant à l'eau salée",
        "PLX Marine Coastal 15W projecteur marin inox 316L pour marinas et hôtels côtiers",
      ],
      seo: {
        title: "PLX Marine Coastal 15W | Projecteur Marin SS316L IP68",
        description:
          "Projecteur LED marin 15W SS316L validé ASTM B117 pour hôtels côtiers et marinas. IP68, 24V DC SELV, DMX512.",
      },
    },
    "plx-marine-dock-10w": {
      tagline: "Projecteur de quai SS316L faisceau large 120° pour pontons flottants",
      description:
        "Luminaire en saillie SS316L à faisceau 120° et joints résistants aux hydrocarbures pour rives de quais, pontons flottants et cales de mise à l'eau.",
      features: [
        "Faisceau large 120° pour balisage de pontons et quais",
        "SS316L et joints résistants au sel et aux carburants marins",
        "Bride en applique pour pose rapide en rénovation",
        "12V DC SELV conforme aux exigences portuaires",
      ],
      applications: ["Rives de quais", "Pontons flottants", "Cales de mise à l'eau", "Digues et murs portuaires"],
      imageAlts: [
        "PLX Marine Dock 10W projecteur de quai marin SS316L IP68 faisceau large 120 degrés",
        "PLX Marine Dock 10W luminaire marin en applique inox 316L avec étrier",
      ],
      seo: {
        title: "PLX Marine Dock 10W | Projecteur Quai & Ponton SS316L",
        description:
          "Projecteur de quai 10W SS316L faisceau 120° avec joints résistants aux hydrocarbures. 12V DC, IP68 pour pontons et marinas.",
      },
    },
  },
  de: {
    "plx-resort-dmx-fountain-36w": {
      tagline: "Elektropolierter 316L-DMX512-Ringscheinwerfer mit Zentralbohrung für Küsten-Musikfontänen",
      badgeText: "Salzwasser-DMX512-Serie",
      salinityRating: "Bis 35.000 ppm (Meerwasser & Meeresgischt)",
      description:
        "Entwickelt für Musikfontänen in Strandresorts und küstennahen Wasserplätzen, an denen Salzgischt herkömmliche Bronze- oder SS304-Leuchten korrodiert. Kombiniert CNC-gefrästes, elektropoliertes SS316L-Gehäuse (EN 1.4404), 52-mm-Düsenbohrung, 16-Bit-DMX512-A/RDM-Steuerung und Vakuum-PU-Vollverguss nach IP68.",
      features: [
        "Elektropoliertes SS316L-Vollmaterialgehäuse (EN 1.4404) gegen Chlorid-Lochfraß",
        "52-mm-Zentralbohrung mit SS316L-Klemmkragen für Laminar- und Schaumdüsen",
        "DMX512-A / RDM (ANSI E1.11) mit Fernadressierung und 16-Bit-RGBW-Farbmischung",
        "36W Hochleistungs-LED (3.400 lm) mit 25°-Engstrahloptik für Fontänenhöhen bis 12 m",
        "Vakuum-Vollverguss + doppelte FKM-O-Ringe für dauerhaftes Untertauchen IP68 bis 3 m",
        "Thermoschockfestes Borosilikat-Sicherheitsglas für wechselnde Pumpenzyklen",
        "Potentialausgleichsanschluss und 5 m seewasserfestes TPU-Hybridkabel (Strom/DMX)",
        "100 % pneumatisch dichtheitsgeprüft und 48 h druckkammergetestet vor Versand",
      ],
      applications: [
        "Musikfontänen in Küstenresorts",
        "Hotel-Eingangsplätze am Meer",
        "Salz- & Brackwasser-Wasserspiele",
        "DMX512-choreografierte Fontänendüsen",
      ],
      imageAlts: [
        "PLX AquaSync 36W SS316L IP68 DMX512 Salzwasser-Musikfontänen-Ringscheinwerfer mit Zentralbohrung",
        "PLX AquaSync 36W RGBW DMX512 Edelstahl-Fontänenleuchte im synchronisierten Wasserstrahl",
      ],
      seo: {
        title: "PLX AquaSync 36W | 316L DMX512 Salzwasser-Fontänenring",
        description:
          "36W SS316L IP68 DMX512/RDM Musikfontänen-Ringscheinwerfer mit 52-mm-Zentralbohrung für Küstenresorts. 24V DC SELV, 3.400 lm.",
      },
    },
    "plx-saltwater-resort-24w": {
      tagline: "Galvanisch isolierte 316L-DMX512-Unterwasserleuchte für Salzwasser- & Meerwasserpools",
      badgeText: "Salzwasser-Resort-Serie",
      salinityRating: "3.500–35.000 ppm (Salzelektrolyse & Meerwasser)",
      description:
        "Speziell konstruiert für gewerbliche Salzelektrolyse-Pools (3.500–5.000 ppm NaCl) und Meerwasser-Infinity-Pools (bis 35.000 ppm). Verhindert Spaltkorrosion durch passivierte SS316L-Blende (EN 1.4404), galvanische Isolierdichtung, FKM-Dichtringe und DMX512/RDM-Synchronisation.",
      features: [
        "Gehäuse, Schrauben und Kabelverschraubung komplett aus passiviertem SS316L (EN 1.4404)",
        "Galvanische EPDM/FKM-Isolierdichtung schützt vor Streustromkorrosion bei Salzelektrolyse",
        "Ultraflache 32 mm Bauhöhe für Einbaunischen oder flache Betonsanierungen",
        "24W RGBW-Modul (2.400 lm) mit blendfreier 110°-Optik für großflächige Becken",
        "DMX512 / RDM-Adressierung für Mehrzonen-Szenen und Warmweiß 3000K",
        "12V/24V DC SELV-Schutzkleinspannung gemäß IEC 60364-7-702",
        "Vollständiger Vakuum-Harzverguss verhindert Kondensation hinter der Optik",
        "72 h ASTM-B117-Salzsprühtest und 100 % 48h-Einzel-Druckprüfung",
      ],
      applications: [
        "Hotelpools mit Salzelektrolyse",
        "Meerwasser-Infinity-Pools am Strand",
        "Thalasso- & Thermalsolebecken",
        "Inselresort-Beachclubs",
      ],
      imageAlts: [
        "PLX SaltShield 24W passivierter SS316L IP68 Salzwasserpool-LED-Scheinwerfer Frontansicht",
        "PLX SaltShield 24W ultraflaches 316L-Edelstahlgehäuse mit wasserdichtem Anschlusskabel",
      ],
      seo: {
        title: "PLX SaltShield 24W | 316L Salzwasserpool-LED IP68 DMX",
        description:
          "24W SS316L IP68 Salzwasser-Unterwasserscheinwerfer mit DMX512/RDM und galvanischer Trennung für Küstenresorts. 12V/24V DC SELV.",
      },
    },
    "plx-chorus-fountain-27w": {
      tagline: "Flimmerfreier 44Hz-Engstrahl-316L-DMX512-Scheinwerfer für Musikfontänen",
      badgeText: "High-Speed DMX512",
      salinityRating: "Bis 35.000 ppm (Chlor- & Küstenwasser)",
      description:
        "Konzipiert für musiksynchronisierte Fontänenanlagen mit blitzschnellen Farbwechseln und hohen Wasserstrahlen. Vereint 15°-Präzisionsoptik, 38-mm-Düsenbohrung mit arretierbarem SS316L-Schwenkbügel und hochfrequentem PWM-Treiber für flimmerfreie 4K-Aufnahmen.",
      features: [
        "44Hz-DMX512-Taktung ohne wahrnehmbare Latenz bei Musik-Licht-Choreografien",
        "Hochfrequenter >4-kHz-PWM-Treiber für flimmerfreie 4K-Event- und TV-Aufnahmen",
        "Präziser 15°-Abstrahlwinkel für vertikale Fontänenstrahlen bis 15 m Höhe",
        "38-mm-Zentralbohrung mit abnehmbarem 0–90°-SS316L-Schwenkbügel",
        "RDM-Fernabfrage von Betriebstemperatur und DMX-Startadresse ohne Beckenentleerung",
        "24V DC SELV reduziert Spannungsfall in weitläufigen Fontänenverteilern",
        "SS316L-Gehäuse mit 5 m geschirmtem TPU-Hybridkabel (Strom/DMX)",
        "100 % Dichtheitsprüfung und 48-Stunden-IP68-Druckkammertest",
      ],
      applications: [
        "Musiksynchronisierte Springbrunnen",
        "Luxushotel-Promenaden & Wassershows",
        "Städtische Küstenplätze",
        "Hochstrahl-Fontänen in Freizeitparks",
      ],
      imageAlts: [
        "PLX Chorus 27W SS316L IP68 DMX512 Musikfontänen-Scheinwerfer mit Edelstahl-Schwenkbügel",
        "PLX Chorus 27W Engstrahl-RGBW-DMX512-Unterwasserleuchte für Musikfontänen",
      ],
      seo: {
        title: "PLX Chorus 27W | 316L DMX512 Musikfontänen-Strahler",
        description:
          "27W SS316L IP68 DMX512/RDM Musikfontänen-Strahler mit 15°-Optik und 38-mm-Düsenbohrung. 24V DC SELV, flimmerfreies RGBW.",
      },
    },
    "plx-inground-pro-12w": {
      tagline: "Ultraflacher SS316L-Einbauscheinwerfer für Infinity-Pools",
      description:
        "Flächenbündiger Premium-Poolscheinwerfer aus SS316L mit nur 8 mm Blendenüberstand für Infinity-Pools und Hotelanlagen.",
      features: [
        "Ultraflache 8-mm-Blende — bündiger Abschluss an der Beckenwand",
        "Marine-Edelstahl SS316L gegen Chloridkorrosion",
        "100 % Pneumatiktest + 48 h Unterwasser-Druckprüfung",
        "12V/24V DC SELV gemäß IEC 60364-7-702",
        "DMX512 / 4-Draht-Synchronisation",
        "RGBW + Warmweiß 3000K",
      ],
      applications: ["Infinity-Pools", "Resort-Schwimmbecken", "Private Luxuspools", "Hotelanlagen"],
      imageAlts: [
        "PLX InGround Pro 12W IP68 SS316L Einbau-Poolscheinwerfer Edelstahlfront",
        "PLX InGround Pro 12W eingebauter LED-Unterwasserscheinwerfer im Hotelpool",
      ],
      seo: {
        title: "PLX InGround Pro 12W | IP68 SS316L Einbau-Poolleuchte",
        description:
          "12W IP68 Einbau-Poolscheinwerfer aus Edelstahl SS316L. 12V/24V DC SELV, DMX512 RGBW, 1.200 lm, 100 % dichtheitsgeprüft.",
      },
    },
    "plx-inground-slim-9w": {
      tagline: "Kompakter 90-mm-SS316L-Scheinwerfer für Spas, Treppen & mittlere Pools",
      description:
        "Kompakter 90-mm-Einbauscheinwerfer aus SS316L mit Vollverguss nach IP68 für Whirlpools, Treppenstufen und gleichmäßige Beckenausleuchtung.",
      features: [
        "Kompakter 90-mm-Durchmesser für Stufen und Sitzbänke",
        "Vollständiger SS316L-Edelstahlkörper",
        "12V DC SELV Schutzkleinspannung",
        "4-Draht-RGBW-Synchronisation",
        "IP68-Epoxid-Vollverguss",
      ],
      applications: ["Mittlere Schwimmbecken", "Spas & Whirlpools", "Pooltreppen", "Wellnessbereiche"],
      imageAlts: [
        "PLX InGround Slim 9W kompakter IP68 SS316L Pool- und Spa-Scheinwerfer",
        "PLX InGround Slim 9W 90-mm-Edelstahlgehäuse mit gebürsteter Blende",
      ],
      seo: {
        title: "PLX InGround Slim 9W | Kompakter IP68 SS316L Poolspot",
        description:
          "9W kompakter IP68-Einbauscheinwerfer aus SS316L (90 mm). 12V DC SELV, 4-Draht RGBW, 900 lm für Spas und Schwimmbecken.",
      },
    },
    "plx-fountain-music-18w": {
      tagline: "DMX512-Ringscheinwerfer mit 25-mm-Zentralbohrung für Musikfontänen",
      description:
        "Fontänenleuchte mit 25-mm-Düsendurchführung, 0–90°-SS316L-Bügel und 2.000 lm RGBW-Lichtstrom für synchronisierte Wasserspiele.",
      features: [
        "25-mm-Zentralbohrung für Fontänendüsen",
        "Verstellbarer SS316L-Bügel 0–90°",
        "2.000 lm mit 30°-Strahlwinkel",
        "DMX512-Multileuchten-Synchronisation",
        "IP68 Vollverguss + Sicherheitsglas",
      ],
      applications: ["Musikfontänen", "Architektur-Wasserspiele", "Freizeitparks", "Stadtplätze"],
      imageAlts: [
        "PLX Fountain Music 18W IP68 SS316L DMX512 Fontänenleuchte mit 25-mm-Bohrung",
        "PLX Fountain Music 18W Edelstahl-RGBW-Ringscheinwerfer für Wasserspiele",
      ],
      seo: {
        title: "PLX Fountain Music 18W | DMX512 Fontänenleuchte SS316L",
        description:
          "18W DMX512 Musikfontänen-LED mit 25-mm-Düsenbohrung aus SS316L. 24V DC, 2.000 lm, IP68 mit Schwenkbügel.",
      },
    },
    "plx-fountain-jet-6w": {
      tagline: "Kompakter 60-mm-SS316L-Ring für Bachläufe, Wasserfälle & Gartenbrunnen",
      description:
        "Kompakte 60-mm-Wasserspielleuchte mit 15-mm-Zentralbohrung für feine Garten- und Terrassendüsen in Warmweiß 3000K oder RGBW.",
      features: [
        "Ultrakompakter 60-mm-Durchmesser",
        "15-mm-Zentralbohrung für feine Düsen",
        "Warmweiß 3000K oder RGBW",
        "SS316L-Gehäuse und 12V DC SELV",
      ],
      applications: ["Gartenbachläufe", "Wasserfälle", "Zierteiche", "Innenhof-Brunnen"],
      imageAlts: [
        "PLX Fountain Jet 6W kompakter 60-mm-SS316L-IP68-Fontänenring mit Zentralbohrung",
        "PLX Fountain Jet 6W wasserdichter Edelstahl-Strahler für Wasserfälle",
      ],
      seo: {
        title: "PLX Fountain Jet 6W | Kompakte IP68 Fontänen-LED 316L",
        description:
          "6W kompakte SS316L-Fontänenleuchte mit 15-mm-Bohrung für Wasserfälle und Teiche. 12V DC, IP68, 600 lm.",
      },
    },
    "plx-marine-coastal-15w": {
      tagline: "ASTM-B117-geprüfte SS316L-Marineleuchte für Küstenresorts & Yachthäfen",
      description:
        "Entwickelt für anspruchsvolle Küsten- und Salzwasserstandorte mit Voll-SS316L-Konstruktion, Doppeldichtung und 72h-ASTM-B117-Salzsprühtest.",
      features: [
        "Durchgängige SS316L-Konstruktion inkl. Bügel und Schrauben",
        "72 h Salzsprühtest nach ASTM B117",
        "Doppeldichtung + Vollverguss nach IP68",
        "24V DC SELV mit DMX512 / RF-Option",
      ],
      applications: ["Strandresort-Pools", "Yachthafen-Stege", "Küstenpromenaden", "Salzwasserbecken"],
      imageAlts: [
        "PLX Marine Coastal 15W salzwasserfeste SS316L IP68 Marine-Unterwasserleuchte",
        "PLX Marine Coastal 15W 316L Edelstahl-LED-Scheinwerfer für Marinas und Strandpools",
      ],
      seo: {
        title: "PLX Marine Coastal 15W | SS316L Salzwasser-LED IP68",
        description:
          "15W SS316L Marine-Unterwasserleuchte mit 72h-ASTM-B117-Salzsprühtest für Strandresorts und Yachthäfen. IP68, 24V DC.",
      },
    },
    "plx-marine-dock-10w": {
      tagline: "120°-Weitstrahl-SS316L-Leuchte für Bootsstege & Schwimmpontons",
      description:
        "Aufbauleuchte aus SS316L mit 120°-Breitstrahloptik und kraftstoffbeständigen Dichtungen für Stegkanten, Pontons und Slipanlagen.",
      features: [
        "120°-Breitstrahl für Steg- und Pontonkanten",
        "SS316L + öl- und salzwasserbeständige Dichtungen",
        "Aufbauflansch für einfache Nachrüstung",
        "12V DC SELV für maritime Elektrostandards",
      ],
      applications: ["Bootsstegkanten", "Schwimmpontons", "Slipanlagen", "Kaimauern"],
      imageAlts: [
        "PLX Marine Dock 10W SS316L IP68 Breitstrahl-Stegleuchte 120 Grad",
        "PLX Marine Dock 10W Aufbau-Marineleuchte aus Edelstahl 316L mit Bügel",
      ],
      seo: {
        title: "PLX Marine Dock 10W | SS316L Steg- & Pontonleuchte",
        description:
          "10W SS316L Marine-Stegleuchte mit 120°-Strahlwinkel und kraftstoffbeständigen Dichtungen. 12V DC, IP68 für Pontons und Häfen.",
      },
    },
  },
  ar: {
    "plx-resort-dmx-fountain-36w": {
      tagline: "كشاف نافورة حلقي SS316L مصقول كهربائياً بفتحة مركزية وتحكم DMX512 للمنتجعات الساحلية",
      badgeText: "سلسلة النوافير المالحة DMX512",
      salinityRating: "حتى 35,000 ppm (مياه البحر والرذاذ الساحلي)",
      description:
        "مصمم للنوافير الموسيقية في المنتجعات الشاطئية وساحات المياه المالحة حيث يسبب الرذاذ البحري تآكل الكشافات التقليدية. يجمع بين هيكل CNC من فولاذ SS316L (EN 1.4404) المصقول كهربائياً وفتحة فوهة مركزية 52 مم وتعتيم DMX512-A/RDM بدقة 16 بت وحقن بولي يوريثان تحت التفريغ بتصنيف IP68.",
      features: [
        "هيكل مصقول كهربائياً من فولاذ SS316L (EN 1.4404) لمقاومة تآكل الكلوريدات",
        "فتحة مركزية 52 مم مع طوق تثبيت SS316L لفوهات النوافير العمودية والهوائية",
        "بروتوكول DMX512-A / RDM (ANSI E1.11) بعنونة ثنائية الاتجاه وتدرج RGBW 16 بت",
        "قدرة 36W وتدفق 3,400 لومن مع عدسة 25° لإضاءة أعمدة المياه حتى ارتفاع 12 م",
        "حقن كامل تحت التفريغ + حلقتان من مطاط FKM للغمر المستمر IP68 حتى 3 أمتار",
        "عدسة زجاج بوروسيليكات مقسى تتحمل الصدمات الحرارية لدورات تشغيل المضخات",
        "طرف تأريض متساوي الجهد وكابل بحري هجين TPU بطول 5 م للطاقة وإشارة DMX",
        "فحص إحكام هوائي بنسبة 100% واختبار ضغط غمر لمدة 48 ساعة قبل الشحن",
      ],
      applications: [
        "النوافير الموسيقية في المنتجعات الساحلية",
        "ساحات المياه بمداخل الفنادق الشاطئية",
        "العروض المائية في المياه المالحة وشبه المالحة",
        "فوهات النوافير المتزامنة عبر DMX512",
      ],
      imageAlts: [
        "كشاف نافورة حلقي PLX AquaSync 36W من فولاذ SS316L بتصنيف IP68 وفتحة مركزية وتحكم DMX512",
        "كشاف PLX AquaSync 36W لإضاءة النوافير الموسيقية RGBW DMX512 في المنتجعات الساحلية",
      ],
      seo: {
        title: "PLX AquaSync 36W | كشاف نافورة DMX512 فولاذ 316L",
        description:
          "كشاف نافورة حلقي 36W من فولاذ SS316L بتصنيف IP68 وتحكم DMX512/RDM وفتحة 52 مم للمنتجعات الساحلية. 24V DC SELV و3400 لومن.",
      },
    },
    "plx-saltwater-resort-24w": {
      tagline: "كشاف مسبح SS316L بعزل جلفاني وتحكم DMX512 لمسابح الملح ومياه البحر",
      badgeText: "سلسلة منتجعات المياه المالحة",
      salinityRating: "3,500–35,000 ppm (التحليل الملحي ومياه البحر)",
      description:
        "مطور خصيصاً لمسابح المنتجعات بنظام التحليل الملحي (3,500–5,000 ppm) ومسابح مياه البحر اللامتناهية (حتى 35,000 ppm). يمنع التآكل الشقي بفضل إطار SS316L المعالج وحشية العزل الجلفاني وحلقات FKM ومزامنة DMX512/RDM.",
      features: [
        "هيكل وبراغي وسدادة كابل كاملة من فولاذ SS316L (EN 1.4404) المعالج دون تلامس معادن متباينة",
        "حشية عزل جلفاني EPDM/FKM تمنع تآكل التيارات الشاردة في مسابح التحليل الملحي",
        "تصميم نحيف بارتفاع 32 مم يلائم التجاويف التجارية أو التحديث على الجدران الخرسانية",
        "مصفوفة RGBW بقدرة 24W وتدفق 2,400 لومن بزاوية 110° لتغطية متجانسة دون وهج",
        "تحكم DMX512 / RDM لمشاهد الفنادق متعددة المناطق وإضاءة أبيض دافئ 3000K",
        "تشغيل بجهد أمان منخفض 12V/24V DC SELV مطابق لمعيار IEC 60364-7-702",
        "تغليف كامل بالراتنج تحت التفريغ يمنع التكثف الداخلي وتسرب الرطوبة",
        "اختبار رذاذ الملح ASTM B117 لمدة 72 ساعة وفحص ضغط فردي لمدة 48 ساعة",
      ],
      applications: [
        "مسابح الفنادق بنظام التحليل الملحي",
        "مسابح مياه البحر اللامتناهية على الشاطئ",
        "أحواض العلاج بمياه البحر والمنتجعات الصحية",
        "نوادي الشاطئ في المنتجعات الساحلية",
      ],
      imageAlts: [
        "كشاف مسبح مياه مالحة PLX SaltShield 24W من فولاذ SS316L المعالج بتصنيف IP68",
        "كشاف PLX SaltShield 24W نحيف من الفولاذ المقاوم للصدأ 316L مع كابل مقاوم للملوحة",
      ],
      seo: {
        title: "PLX SaltShield 24W | كشاف مسبح مياه مالحة 316L",
        description:
          "كشاف مسبح 24W من SS316L بتصنيف IP68 وتحكم DMX512/RDM وعزل جلفاني لمسابح الملح ومياه البحر. 12V/24V DC SELV.",
      },
    },
    "plx-chorus-fountain-27w": {
      tagline: "كشاف فوهة نافورة 316L بـ DMX512 وتردد 44Hz بدون وميض للعروض المائية",
      badgeText: "DMX512 عالي السرعة",
      salinityRating: "حتى 35,000 ppm (مياه مكلورة وساحلية)",
      description:
        "مصمم للنوافير الموسيقية المتزامنة مع الصوت وعروض المياه التي تتطلب استجابة لونية فورية وارتفاع إسقاط كبير. يجمع عدسة ضيقة 15° وفتحة فوهة 38 مم مع حامل SS316L متحرك 0–90° ومشغل PWM خالٍ من الوميض للتصوير بدقة 4K.",
      features: [
        "معدل تحديث DMX512 بسرعة 44Hz لتزامن فوري بين الموسيقى وتغير الألوان",
        "مشغل PWM بتردد أعلى من 4 كيلوهرتز خالٍ من الوميض لكاميرات 4K والبث المباشر",
        "عدسة مركزة بزاوية 15° لإضاءة أعمدة المياه العمودية حتى ارتفاع 15 م",
        "فتحة مركزية 38 مم مع حامل تثبيت متحرك 0–90° قابل للفك من فولاذ SS316L",
        "مراقبة RDM عن بُعد لدرجة الحرارة وعنوان DMX دون تفريغ الحوض",
        "تشغيل 24V DC SELV يقلل هبوط الجهد في تمديدات النوافير التجارية الطويلة",
        "هيكل SS316L وكابل بحري مركب TPU بطول 5 م للطاقة وإشارة DMX",
        "فحص إحكام هوائي بنسبة 100% واختبار غرفة ضغط IP68 لمدة 48 ساعة",
      ],
      applications: [
        "النوافير الموسيقية المتزامنة مع الصوت",
        "ممشى الفنادق الفاخرة والعروض المائية",
        "ساحات الكورنيش الساحلية",
        "أعمدة المياه المرتفعة في المتنزهات",
      ],
      imageAlts: [
        "كشاف نافورة موسيقية PLX Chorus 27W من SS316L بتصنيف IP68 وحامل قابل للتوجيه",
        "كشاف فوهة نافورة PLX Chorus 27W بشعاع ضيق 15 درجة وتحكم RGBW DMX512",
      ],
      seo: {
        title: "PLX Chorus 27W | كشاف نافورة DMX512 فولاذ 316L",
        description:
          "كشاف نافورة 27W من SS316L بتصنيف IP68 وتحكم DMX512/RDM بزاوية 15 درجة وفتحة 38 مم. 24V DC SELV بدون وميض.",
      },
    },
    "plx-inground-pro-12w": {
      tagline: "كشاف غاطس نحيف من فولاذ SS316L للمسابح اللامتناهية",
      description:
        "كشاف غاطس فائق النحافة بإطار 8 مم من فولاذ SS316L يجلس بمحاذاة جدار المسبح دون بروز، مثالي للمسابح اللامتناهية والفنادق.",
      features: [
        "إطار فائق النحافة 8 مم بمحاذاة البلاط وجدار المسبح",
        "فولاذ بحري SS316L مقاوم للكلور والأملاح",
        "فحص هوائي 100% + 48 ساعة ضغط مائي",
        "جهد أمان 12V/24V DC SELV وفق IEC 60364-7-702",
        "تحكم DMX512 أو مزامنة 4 أسلاك",
        "RGBW + أبيض دافئ 3000K",
      ],
      applications: ["المسابح اللامتناهية", "مسابح المنتجعات", "الفلل الفاخرة", "مجمعات الفنادق"],
      imageAlts: [
        "كشاف مسبح غاطس PLX InGround Pro 12W IP68 SS316L واجهة أمامية من الفولاذ",
        "كشاف PLX InGround Pro 12W غاطس مضاء داخل مسبح منتجع تجاري",
      ],
      seo: {
        title: "PLX InGround Pro 12W | كشاف مسبح غاطس IP68 SS316L",
        description:
          "كشاف مسبح غاطس 12W IP68 من فولاذ SS316L بجهد 12V/24V DC SELV وتحكم DMX512 RGBW وتدفق 1200 لومن.",
      },
    },
    "plx-inground-slim-9w": {
      tagline: "كشاف مدمج بقطر 90 مم من SS316L للمسابح المتوسطة والسبا",
      description:
        "كشاف غاطس مدمج من SS316L محقون بالكامل بالراتنج IP68 ومثالي لأحواض السبا والجاكوزي ودرجات المسبح.",
      features: [
        "قطر مدمج 90 مم مناسب للدرجات وأحواض السبا",
        "هيكل كامل من فولاذ SS316L",
        "جهد أمان 12V DC SELV",
        "مزامنة RGBW عبر 4 أسلاك",
        "حقن كامل بالإيبوكسي IP68",
      ],
      applications: ["المسابح المتوسطة", "أحواض السبا والجاكوزي", "درجات المسبح", "مراكز العافية"],
      imageAlts: [
        "كشاف مسبح مدمج PLX InGround Slim 9W IP68 SS316L للسبا والمسابح",
        "كشاف PLX InGround Slim 9W بقطر 90 مم من الفولاذ المقاوم للصدأ المصقول",
      ],
      seo: {
        title: "PLX InGround Slim 9W | كشاف مسبح مدمج IP68 316L",
        description:
          "كشاف مسبح مدمج 9W IP68 من فولاذ SS316L بقطر 90 مم وجهد 12V DC ومزامنة RGBW للسبا والمسابح.",
      },
    },
    "plx-fountain-music-18w": {
      tagline: "كشاف نافورة حلقي RGBW DMX512 بفتحة مركزية 25 مم",
      description:
        "كشاف نافورة بقدرة 18W وفتحة مركزية 25 مم مع حامل SS316L قابل للتوجيه 0–90° وتدفق 2,000 لومن بتحكم DMX512.",
      features: [
        "فتحة مركزية 25 مم لمرور فوهة المياه",
        "حامل SS316L قابل للتوجيه 0–90°",
        "تدفق 2,000 لومن بزاوية 30°",
        "بروتوكول DMX512 للمزامنة المتعددة",
        "حماية IP68 مع زجاج مقسى",
      ],
      applications: ["النوافير الموسيقية", "الساحات المعمارية", "المتنزهات", "الميادين العامة"],
      imageAlts: [
        "كشاف نافورة PLX Fountain Music 18W IP68 SS316L DMX512 بفتحة مركزية 25 مم",
        "كشاف حلقي PLX Fountain Music 18W من الفولاذ المقاوم للصدأ للنوافير الموسيقية",
      ],
      seo: {
        title: "PLX Fountain Music 18W | كشاف نافورة DMX512 IP68",
        description:
          "كشاف نافورة موسيقية 18W بتحكم DMX512 وفتحة 25 مم من فولاذ SS316L بجهد 24V DC وتدفق 2000 لومن.",
      },
    },
    "plx-fountain-jet-6w": {
      tagline: "كشاف حلقي مدمج 60 مم من SS316L للشلالات والجداول المائية",
      description:
        "كشاف مدمج بفتحة مركزية 15 مم لإضاءة الجداول الحدائقية والشلالات والبرك الزخرفية بلون أبيض دافئ 3000K أو RGBW.",
      features: [
        "قطر مدمج 60 مم للمجاري المائية الضيقة",
        "فتحة مركزية 15 مم للفوهات الدقيقة",
        "خيار أبيض دافئ 3000K أو RGBW",
        "هيكل SS316L وجهد آمن 12V DC SELV",
      ],
      applications: ["جداول الحدائق", "الشلالات", "البرك الزخرفية", "النوافير الصغيرة"],
      imageAlts: [
        "كشاف نافورة مدمج PLX Fountain Jet 6W بقطر 60 مم من SS316L IP68",
        "كشاف شلالات وبرك PLX Fountain Jet 6W مقاوم للماء من الفولاذ المقاوم للصدأ",
      ],
      seo: {
        title: "PLX Fountain Jet 6W | كشاف شلالات مدمج IP68 316L",
        description:
          "كشاف نافورة مدمج 6W من SS316L بفتحة 15 مم للشلالات والبرك. 12V DC وحماية IP68 وتدفق 600 لومن.",
      },
    },
    "plx-marine-coastal-15w": {
      tagline: "كشاف بحري SS316L مختبر بـ ASTM B117 للمنتجعات الساحلية والمراسي",
      description:
        "مصمم للبيئات البحرية القاسية ببنية كاملة من SS316L وحشوة مزدوجة واختبار رذاذ الملح ASTM B117 لمدة 72 ساعة.",
      features: [
        "بنية كاملة من SS316L للهيكل والحامل والبراغي",
        "اختبار رذاذ الملح 72 ساعة وفق ASTM B117",
        "عزل مزدوج وحقن راتنج IP68",
        "جهد 24V DC SELV وخيارات تحكم DMX512 أو RF",
      ],
      applications: ["مسابح المنتجعات الشاطئية", "مراسي اليخوت", "المماشي البحرية", "مسابح المياه المالحة"],
      imageAlts: [
        "كشاف بحري مقاوم للملوحة PLX Marine Coastal 15W من فولاذ SS316L بتصنيف IP68",
        "كشاف PLX Marine Coastal 15W من الفولاذ 316L لمراسي اليخوت والمسابح الشاطئية",
      ],
      seo: {
        title: "PLX Marine Coastal 15W | كشاف بحري SS316L IP68",
        description:
          "كشاف بحري 15W من فولاذ SS316L مختبر بـ ASTM B117 للمنتجعات الشاطئية والمراسي. IP68 و24V DC وDMX512.",
      },
    },
    "plx-marine-dock-10w": {
      tagline: "كشاف أرصفة ومراسي SS316L بشعاع واسع 120°",
      description:
        "كشاف تثبيت سطحي من SS316L بزاوية إضاءة 120° وحشوات مقاومة للوقود البحري لإضاءة حواف الأرصفة والأرصفة العائمة.",
      features: [
        "زاوية شعاع واسعة 120° لحواف الأرصفة والأرصفة العائمة",
        "فولاذ SS316L وحشوات مقاومة للأملاح والزيوت البحرية",
        "شفة تثبيت سطحية سهلة التركيب والتحديث",
        "جهد آمن 12V DC SELV متوافق مع متطلبات المراسي",
      ],
      applications: ["حواف أرصفة المراسي", "الأرصفة العائمة", "منحدرات القوارب", "جدران الواجهة البحرية"],
      imageAlts: [
        "كشاف أرصفة بحرية PLX Marine Dock 10W من فولاذ SS316L بزاوية شعاع 120 درجة",
        "كشاف سطحي بحري PLX Marine Dock 10W من الفولاذ 316L مع حامل تثبيت",
      ],
      seo: {
        title: "PLX Marine Dock 10W | كشاف أرصفة ومراسي SS316L",
        description:
          "كشاف أرصفة بحرية 10W من SS316L بشعاع 120 درجة وحشوات مقاومة للوقود البحري. 12V DC وتصنيف IP68.",
      },
    },
  },
};

// 5 篇真实工程博客文章全文（英文正文，消除原占位文本）
export const EN_BLOG_SECTIONS: Record<string, { coverAlt: string; sections: BlogSection[] }> = {
  "ss316-vs-ss304-underwater-pool-lights": {
    coverAlt: "Close-up of marine-grade SS316L stainless steel underwater LED pool light bezel",
    sections: [
      {
        heading: "Why Molybdenum Defines Underwater Survival",
        paragraphs: [
          "Standard SS304 stainless steel relies on roughly 18% chromium and 8% nickel to form a passive oxide layer. In dry indoor air that passive film heals rapidly, but in warm chlorinated pools (1–3 ppm free chlorine) or salt-chlorinated resort basins (3,500–5,000 ppm NaCl), chloride ions penetrate weak spots in the film and trigger localized pitting.",
          "SS316L (EN 1.4404) incorporates 2–3% molybdenum with low carbon content (≤0.03%), raising the Pitting Resistance Equivalent Number (PREN) from ~19 for SS304 to ~25–26 for SS316L. That metallurgical shift prevents rust staining on mosaic tiles and premature fastener seizure.",
        ],
        bullets: [
          "Always verify that hidden fasteners, brackets, and cable glands are also SS316L—not SS304.",
          "In salt-chlorinated pools, isolate fixtures with EPDM or FKM gaskets to reduce stray electrolytic current.",
          "Specify electropolished or acid-passivated finishes for beachfront musical fountain plazas.",
        ],
      },
      {
        heading: "Inspection Checklist for Resort Specifiers",
        paragraphs: [
          "Before approving any fixture submittal for a saltwater or coastal hospitality installation, request alloy material verification (EN 1.4404 / AISI 316L) alongside ASTM B117 neutral salt-spray test records.",
        ],
      },
    ],
  },
  "12v-24v-low-voltage-commercial-pool-lighting-safety": {
    coverAlt: "Illuminated commercial hotel swimming pool using 12V and 24V DC SELV underwater LED lights",
    sections: [
      {
        heading: "SELV Safety Boundaries Under IEC 60364-7-702 and NEC 680",
        paragraphs: [
          "Submerged swimming pool luminaires operate inside Zone 0, where human body electrical impedance drops sharply due to wet skin and conductive water. Both IEC 60364-7-702 and NEC Article 680 strictly restrict submerged lighting to Safety Extra Low Voltage (SELV) supplied via a safety isolating transformer located outside the wet zones.",
          "Choosing 24V DC over 12V DC cuts load current in half for identical wattage, reducing copper voltage drop by 75% over identical cable lengths—critical for resort pools and long musical fountain manifolds.",
        ],
        bullets: [
          "Size isolated power supplies with at least a 20% thermal headroom margin above total fixture wattage.",
          "Limit end-of-line DC voltage drop to ≤5% so RGBW color balance stays uniform across the entire basin.",
          "Use marine-grade TPU or H07RN-F pure copper cables rather than copper-clad aluminum (CCA).",
        ],
      },
    ],
  },
  "dmx512-programmable-resort-pool-lighting-guide": {
    coverAlt: "Synchronized RGBW DMX512 musical fountain water show illuminated at night",
    sections: [
      {
        heading: "Designing Lag-Free DMX512-A / RDM Musical Fountain Universes",
        paragraphs: [
          "A single DMX512 universe carries 512 control channels at up to 44 frames per second. With 4-channel RGBW luminaires, one universe can independently address up to 128 fixtures—or far more when mirrored in zones—allowing millisecond synchronization between fountain solenoid valves, audio tracks, and underwater color cues.",
          "Adding RDM (Remote Device Management) lets commissioning technicians read fixture start addresses and internal driver temperature from the dry equipment room without draining the fountain basin.",
        ],
        bullets: [
          "Run daisy-chained differential RS-485 twisted-pair cabling with a 120 Ω terminator on the final fixture.",
          "Select high-frequency PWM (>4 kHz) drivers when resort shows will be filmed on 4K mobile or broadcast cameras.",
          "Separate high-current 24V DC feeders from DMX data lines whenever conduit space permits.",
        ],
      },
    ],
  },
  "ip68-certified-underwater-lights-factory-testing": {
    coverAlt: "Resin-filled IP68 waterproof stainless steel underwater LED luminaire prepared for testing",
    sections: [
      {
        heading: "Why 100% Unit Testing Matters More Than Sample Testing",
        paragraphs: [
          "A single pinhole in an O-ring seat or a microscopic void in epoxy potting can draw water along the cable core through thermal breathing when LEDs cool down after sunset. Batch sampling cannot catch individual assembly defects.",
          "At Poolux, every luminaire undergoes two sequential gates before packing: pneumatic air-tightness leak detection under water followed by 48-hour continuous submersion in a pressurized water tank at twice rated operating depth.",
        ],
        bullets: [
          "Vacuum polyurethane/epoxy resin potting removes internal air chambers that cause thermal suction.",
          "FKM fluorocarbon O-rings resist ozone, chlorine, and warm water degradation far longer than NBR.",
          "Every DMX512 fixture also passes channel-mapping and burn-in verification prior to dispatch.",
        ],
      },
    ],
  },
  "how-to-prevent-corrosion-in-saltwater-pools": {
    coverAlt: "Beachfront saltwater resort swimming pool illuminated with SS316L LED lights at dusk",
    sections: [
      {
        heading: "Five Specification Controls for Salt-Chlorinated and Seawater Basins",
        paragraphs: [
          "Saltwater chlorination operates around 3,500–5,000 ppm NaCl, while direct coastal seawater pools reach 35,000 ppm. Combined with stray currents from chlorinator cells and warm tropical water temperatures, chloride pitting accelerates exponentially unless fixtures are specifically engineered for saline chemistry.",
        ],
        bullets: [
          "Mandate passivated SS316L (EN 1.4404) across housing, bezel, mounting bracket, and fasteners.",
          "Include galvanic isolation gaskets and verify basin equipotential bonding.",
          "Use FKM fluoroelastomer seals and chlorine-resistant TPU cable jackets.",
          "Maintain proper pH (7.2–7.6) and periodically rinse exposed coastal splash-zone bezels with fresh water.",
          "Require documented 72-hour ASTM B117 salt-spray validation on marine and saltwater series.",
        ],
      },
    ],
  },
};

// 非英文语种博客摘要与正文
export const BLOG_TRANSLATIONS: Record<
  Exclude<Locale, "en">,
  Record<string, LocalizedBlogOverride>
> = {
  es: {
    "ss316-vs-ss304-underwater-pool-lights": {
      title: "SS316L vs. SS304 en luces de piscina: ¿por qué el grado de acero decide la vida útil?",
      excerpt:
        "Análisis metalúrgico de por qué el acero SS304 se pica en pocos meses con cloro o agua salada y cómo el molibdeno del SS316L evita manchas de óxido.",
      category: "Metalurgia",
      coverAlt: "Detalle de carcasa de acero inoxidable marino SS316L para foco subacuático de piscina",
      sections: [
        {
          heading: "¿Por qué el molibdeno define la resistencia bajo el agua?",
          paragraphs: [
            "El acero SS304 carece de molibdeno suficiente para resistir ataques de cloruros en agua tibia clorada o piscinas con electrólisis salina (3500–5000 ppm NaCl). En pocos meses aparecen picaduras y manchas de óxido sobre el revestimiento.",
            "El SS316L (EN 1.4404) incorpora entre 2 % y 3 % de molibdeno y bajo contenido de carbono, elevando sustancialmente la resistencia a la corrosión por picaduras en entornos hoteleros y costeros.",
          ],
          bullets: [
            "Exija SS316L también en tornillería, soportes y prensaestopas.",
            "Utilice juntas aislantes EPDM/FKM para limitar corrientes parásitas en cloradores salinos.",
            "Especifique acabado pasivado o electropulido en fuentes costeras expuestas a brisa marina.",
          ],
        },
      ],
      seo: {
        title: "SS316L vs SS304 en Luces Subacuáticas de Piscina",
        description:
          "Comparativa metalúrgica SS316L vs SS304 para iluminación subacuática en piscinas cloradas y de agua salada. Evite corrosión y manchas.",
      },
    },
    "12v-24v-low-voltage-commercial-pool-lighting-safety": {
      title: "Iluminación de piscinas 12V vs. 24V DC SELV: ¿qué tensión elegir en proyectos comerciales?",
      excerpt:
        "Guía de ingeniería sobre límites de seguridad SELV (IEC 60364-7-702), cálculo de caída de tensión y dimensionamiento de transformadores.",
      category: "Seguridad Eléctrica",
      coverAlt: "Piscina comercial iluminada con luces LED subacuáticas de baja tensión 12V y 24V DC SELV",
      sections: [
        {
          heading: "Ventajas eléctricas de 24V DC SELV frente a 12V DC",
          paragraphs: [
            "Las luminarias instaladas en Zona 0 deben alimentarse mediante muy baja tensión de seguridad (SELV) con transformador de aislamiento ubicado fuera del perímetro húmedo.",
            "Operar a 24V DC reduce a la mitad la corriente respecto a 12V DC para igual potencia, disminuyendo un 75 % la caída de tensión en tiradas largas de resorts y fuentes musicales.",
          ],
          bullets: [
            "Dimensione los transformadores con un margen térmico mínimo del 20 %.",
            "Mantenga la caída de tensión por debajo del 5 % para conservar uniformidad de color RGBW.",
            "Emplee cable de cobre puro con cubierta TPU o H07RN-F.",
          ],
        },
      ],
      seo: {
        title: "Guía de Seguridad 12V y 24V DC para Luces de Piscina",
        description:
          "Normativa SELV IEC 60364-7-702, cálculo de caída de tensión y selección de transformadores para iluminación LED subacuática comercial.",
      },
    },
    "dmx512-programmable-resort-pool-lighting-guide": {
      title: "Control DMX512 en piscinas y fuentes musicales: ¿cómo lograr sincronización RGBW exacta?",
      excerpt:
        "Arquitectura de universos DMX512-A y RDM, terminación de línea RS-485 y control PWM sin parpadeo para espectáculos en resorts.",
      category: "Sistemas de Control",
      coverAlt: "Fuente musical sincronizada con iluminación LED RGBW mediante protocolo DMX512 de noche",
      sections: [
        {
          heading: "Diseño de universos DMX512-A y RDM sin retardo",
          paragraphs: [
            "Un universo DMX512 gestiona 512 canales a 44 cuadros por segundo, permitiendo sincronizar válvulas hidráulicas, música y hasta 128 luminarias RGBW independientes por universo.",
            "El protocolo RDM permite consultar temperatura interna y reasignar direcciones desde el cuarto técnico sin vaciar el vaso.",
          ],
          bullets: [
            "Instale resistencia terminadora de 120 Ω al final de cada línea RS-485.",
            "Elija drivers PWM > 4 kHz para evitar parpadeo en grabaciones 4K.",
          ],
        },
      ],
      seo: {
        title: "Guía DMX512 para Piscinas y Fuentes Musicales RGBW",
        description:
          "Cómo diseñar y sincronizar iluminación RGBW en fuentes musicales y piscinas de resorts mediante DMX512-A y RDM sin retardo.",
      },
    },
    "ip68-certified-underwater-lights-factory-testing": {
      title: "Certificación IP68 real: ¿qué pruebas supera cada luminaria antes del embarque?",
      excerpt:
        "Por qué el muestreo por lotes no basta en iluminación sumergida: control neumático al 100 %, resina al vacío y 48 horas bajo presión.",
      category: "Calidad y Ensayos",
      coverAlt: "Luminaria subacuática IP68 de acero inoxidable encapsulada en resina lista para prueba",
      sections: [
        {
          heading: "Verificación unitaria contra microfugas térmicas",
          paragraphs: [
            "Cuando una luminaria sumergida se apaga y enfría, el aire interior se contrae y puede aspirar agua por la menor imperfección. El encapsulado total al vacío elimina las cámaras de aire.",
            "Todas las luminarias Poolux se verifican individualmente mediante prueba neumática y cámara de presión sumergida durante 48 horas antes del despacho.",
          ],
          bullets: [
            "Encapsulado integral al vacío con poliuretano o resina epoxi.",
            "Juntas tóricas FKM resistentes al cloro y al ozono.",
          ],
        },
      ],
      seo: {
        title: "Pruebas de Calidad IP68 para Luces Subacuáticas LED",
        description:
          "Cómo se valida cada foco subacuático IP68 con ensayo neumático 100 %, resina al vacío y 48 horas de presión sumergida.",
      },
    },
    "how-to-prevent-corrosion-in-saltwater-pools": {
      title: "¿Cómo evitar la corrosión en piscinas de agua salada y resorts costeros?",
      excerpt:
        "Cinco criterios obligatorios de especificación para luminarias LED en agua salada (3500–35 000 ppm): aleación SS316L, juntas FKM y aislamiento.",
      category: "Agua Salada",
      coverAlt: "Piscina de agua salada en resort frente al mar iluminada con focos SS316L al atardecer",
      sections: [
        {
          heading: "Cinco controles clave para vasos salinos y agua de mar",
          paragraphs: [
            "Las piscinas con electrólisis salina y los vasos de agua de mar combinan alta concentración de cloruros con corrientes eléctricas parásitas. La selección correcta de materiales evita sustituciones prematuras.",
          ],
          bullets: [
            "Especifique acero inoxidable SS316L (EN 1.4404) pasivado en todas las piezas metálicas.",
            "Incorpore juntas de aislamiento galvánico y conexión equipotencial.",
            "Verifique validación en niebla salina ASTM B117 de 72 horas.",
          ],
        },
      ],
      seo: {
        title: "Cómo Evitar la Corrosión en Piscinas de Agua Salada",
        description:
          "Cinco requisitos técnicos para luminarias LED en piscinas salinas y resorts costeros: SS316L, juntas FKM y ASTM B117.",
      },
    },
  },
  fr: {
    "ss316-vs-ss304-underwater-pool-lights": {
      title: "Inox SS316L vs SS304 en piscine\u202F: pourquoi la nuance métallurgique est décisive",
      excerpt:
        "Analyse technique expliquant pourquoi l'inox 304 se pique en eau chlorée ou salée et comment le molybdène du SS316L protège vos bassins.",
      category: "Métallurgie",
      coverAlt: "Détail d'une collerette en inox marin SS316L de projecteur LED subaquatique",
      sections: [
        {
          heading: "Le rôle du molybdène face aux chlorures",
          paragraphs: [
            "En piscine chauffée chlorée ou traitée par électrolyse au sel (3\u202F500 à 5\u202F000 ppm NaCl), les ions chlorure rompent la couche passive de l'inox 304 et créent des piqûres de corrosion.",
            "L'inox SS316L (EN 1.4404) ajoute 2 à 3\u202F% de molybdène avec un bas carbone, assurant une tenue durable sans taches de rouille sur les revêtements.",
          ],
          bullets: [
            "Imposez le SS316L sur la visserie, les étriers et les presse-étoupes.",
            "Prévoyez des joints isolants EPDM/FKM contre les courants vagabonds.",
          ],
        },
      ],
      seo: {
        title: "SS316L vs SS304 pour Projecteurs Subaquatiques LED",
        description:
          "Comparatif métallurgique SS316L vs SS304 pour projecteurs de piscines chlorées et d'eau salée. Prévenez la corrosion.",
      },
    },
    "12v-24v-low-voltage-commercial-pool-lighting-safety": {
      title: "Éclairage piscine 12V vs 24V DC SELV\u202F: guide de sécurité et chute de tension",
      excerpt:
        "Conformité IEC 60364-7-702 en volume 0, dimensionnement des transformateurs d'isolement et choix de section cuivre.",
      category: "Sécurité Électrique",
      coverAlt: "Piscine d'hôtel éclairée par des projecteurs LED subaquatiques basse tension 12V et 24V DC",
      sections: [
        {
          heading: "Pourquoi privilégier le 24V DC SELV sur grands bassins",
          paragraphs: [
            "En volume 0 immergé, seule la très basse tension de sécurité SELV via transformateur de sécurité hors zone humide est autorisée.",
            "Le passage en 24V DC divise par deux l'intensité et réduit de 75\u202F% la chute de tension sur les longues liaisons de fontaines et piscines hôtelières.",
          ],
          bullets: [
            "Conservez une marge minimale de 20\u202F% sur la puissance VA du transformateur.",
            "Limitez la chute de tension à 5\u202F% maximum en bout de ligne.",
          ],
        },
      ],
      seo: {
        title: "Sécurité 12V et 24V DC SELV en Éclairage de Piscine",
        description:
          "Guide IEC 60364-7-702, calcul de chute de tension et choix des transformateurs pour projecteurs LED subaquatiques commerciaux.",
      },
    },
    "dmx512-programmable-resort-pool-lighting-guide": {
      title: "Pilotage DMX512 des fontaines musicales & piscines\u202F: synchronisation RGBW",
      excerpt:
        "Architecture d'univers DMX512-A / RDM, terminaison RS-485 et gradation PWM sans scintillement pour spectacles aquatiques.",
      category: "Contrôle & DMX512",
      coverAlt: "Spectacle nocturne de fontaine musicale RGBW pilotée en DMX512",
      sections: [
        {
          heading: "Structurer un univers DMX512-A / RDM fiable",
          paragraphs: [
            "Un univers DMX512 transmet 512 canaux à 44 images par seconde, permettant de piloter jusqu'à 128 luminaires RGBW indépendants en phase parfaite avec la musique et les électrovannes.",
            "Le protocole RDM autorise le diagnostic de température et le réadressage depuis le local technique sans vidange.",
          ],
          bullets: [
            "Posez une résistance de terminaison 120 Ω en fin de bus RS-485.",
            "Choisissez une fréquence PWM > 4 kHz pour les tournages vidéo 4K.",
          ],
        },
      ],
      seo: {
        title: "Guide DMX512 pour Fontaines Musicales & Piscines",
        description:
          "Concevez des spectacles RGBW synchronisés en DMX512-A et RDM pour piscines hôtelières et fontaines musicales côtières.",
      },
    },
    "ip68-certified-underwater-lights-factory-testing": {
      title: "Étanchéité IP68\u202F: les essais unitaires indispensables avant expédition",
      excerpt:
        "Pourquoi l'échantillonnage est insuffisant\u202F: surmoulage résine sous vide, test pneumatique à 100\u202F% et 48 h en caisson hyperbare.",
      category: "Qualité & Essais",
      coverAlt: "Projecteur LED subaquatique IP68 en inox surmoulé en résine prêt au test d'étanchéité",
      sections: [
        {
          heading: "Supprimer l'effet de dépression thermique",
          paragraphs: [
            "Lors du refroidissement nocturne d'un projecteur, toute cavité d'air interne crée une dépression qui aspire l'humidité. Le surmoulage intégral sous vide supprime ce risque.",
            "Chaque luminaire Poolux subit un contrôle pneumatique puis 48 heures en caisson de pression avant conditionnement.",
          ],
          bullets: [
            "Enrobage complet sous vide en polyuréthane ou époxy.",
            "Joints FKM résistants au chlore, au sel et à l'ozone.",
          ],
        },
      ],
      seo: {
        title: "Essais Usine IP68 des Projecteurs Subaquatiques LED",
        description:
          "Contrôle pneumatique unitaire à 100 %, surmoulage sous vide et test pression 48 h des projecteurs LED IP68 Poolux.",
      },
    },
    "how-to-prevent-corrosion-in-saltwater-pools": {
      title: "Comment prévenir la corrosion dans les piscines d'eau salée\u202F?",
      excerpt:
        "Cinq exigences techniques pour les bassins à électrolyse au sel et resorts côtiers\u202F: SS316L passivé, isolation galvanique et ASTM B117.",
      category: "Eau Salée",
      coverAlt: "Piscine d'eau salée de resort côtier éclairée par des projecteurs SS316L au crépuscule",
      sections: [
        {
          heading: "Cinq règles de prescription en milieu salin",
          paragraphs: [
            "Entre 3\u202F500 ppm en électrolyse au sel et 35\u202F000 ppm en eau de mer, la combinaison chlorures + courants vagabonds exige une conception dédiée.",
          ],
          bullets: [
            "Exigez l'inox SS316L (EN 1.4404) passivé sur l'ensemble des composants métalliques.",
            "Ajoutez une isolation galvanique et vérifiez la liaison équipotentielle.",
            "Demandez la validation brouillard salin ASTM B117 sur 72 heures.",
          ],
        },
      ],
      seo: {
        title: "Prévenir la Corrosion en Piscine d'Eau Salée | SS316L",
        description:
          "Cinq règles de spécification pour luminaires LED en piscine salée et milieu marin : SS316L, joints FKM et ASTM B117.",
      },
    },
  },
  de: {
    "ss316-vs-ss304-underwater-pool-lights": {
      title: "SS316L vs. SS304 bei Unterwasserscheinwerfern: Werkstoffkunde für Poolplaner",
      excerpt:
        "Warum SS304 in Chlor- und Salzwasser innerhalb weniger Monate Lochfraß zeigt und wie Molybdän in SS316L Rostflecken verhindert.",
      category: "Werkstoffkunde",
      coverAlt: "Nahaufnahme einer Blende aus Marine-Edelstahl SS316L eines Unterwasser-LED-Scheinwerfers",
      sections: [
        {
          heading: "Warum Molybdän über die Lebensdauer unter Wasser entscheidet",
          paragraphs: [
            "Standard-Edelstahl SS304 enthält kein nennenswertes Molybdän. In warmem Chlorwasser oder Salzelektrolyse-Becken (3.500–5.000 ppm NaCl) durchdringen Chloridionen die Passivschicht und verursachen Lochfraß.",
            "SS316L (EN 1.4404) mit 2–3 % Molybdän und niedrigem Kohlenstoffgehalt erhöht die Korrosionsbeständigkeit deutlich und schützt Fliesen sowie Einbaunischen.",
          ],
          bullets: [
            "Achten Sie darauf, dass auch Schrauben, Bügel und Kabelverschraubungen aus SS316L bestehen.",
            "Setzen Sie in Salzwasserpools isolierende EPDM/FKM-Dichtungen gegen Streuströme ein.",
          ],
        },
      ],
      seo: {
        title: "SS316L vs. SS304 bei Poolscheinwerfern | Werkstoffvergleich",
        description:
          "Metallurgischer Vergleich SS316L vs. SS304 für Unterwasserleuchten in Chlor- und Salzwasserpools. Korrosion sicher vermeiden.",
      },
    },
    "12v-24v-low-voltage-commercial-pool-lighting-safety": {
      title: "12V vs. 24V DC SELV Poolbeleuchtung: Sicherheit & Spannungsfall berechnen",
      excerpt:
        "Anforderungen nach IEC 60364-7-702 für Zone 0, Transformator-Auslegung und Kabelquerschnitte bei gewerblichen Anlagen.",
      category: "Elektrosicherheit",
      coverAlt: "Gewerbliches Hotelschwimmbecken mit 12V- und 24V-DC-SELV-Unterwasser-LED-Beleuchtung",
      sections: [
        {
          heading: "Vorteile von 24V DC SELV bei langen Kabelstrecken",
          paragraphs: [
            "In Zone 0 dürfen Unterwasserleuchten ausschließlich mit Schutzkleinspannung (SELV) über einen Sicherheitstransformator außerhalb der Nasszone betrieben werden.",
            "24V DC halbiert den Strom gegenüber 12V DC und reduziert den Spannungsfall bei gleichem Kabelquerschnitt um 75 %.",
          ],
          bullets: [
            "Planen Sie mindestens 20 % Leistungsreserve beim Transformator ein.",
            "Begrenzen Sie den Spannungsfall auf maximal 5 % für gleichmäßiges RGBW-Licht.",
          ],
        },
      ],
      seo: {
        title: "12V & 24V DC SELV Poolbeleuchtung | Sicherheitsleitfaden",
        description:
          "Praxisleitfaden zu IEC 60364-7-702, Spannungsfallberechnung und Transformatorauslegung für gewerbliche Unterwasser-LEDs.",
      },
    },
    "dmx512-programmable-resort-pool-lighting-guide": {
      title: "DMX512-Steuerung für Musikfontänen & Resortpools: RGBW-Synchronisation",
      excerpt:
        "Aufbau von DMX512-A/RDM-Universen, RS-485-Abschlusswiderstand und flimmerfreie PWM-Taktung für Wassershows.",
      category: "Steuerungstechnik",
      coverAlt: "Synchronisierte RGBW-DMX512-Musikfontäne bei Nacht in einer Hotelanlage",
      sections: [
        {
          heading: "Latenzfreie DMX512-A / RDM-Showarchitektur",
          paragraphs: [
            "Ein DMX512-Universum überträgt 512 Kanäle mit bis zu 44 Bildern pro Sekunde und synchronisiert bis zu 128 4-Kanal-RGBW-Leuchten exakt mit Pumpenventilen und Musik.",
            "Über RDM lassen sich Startadressen und Gerätetemperaturen direkt aus dem Technikraum auslesen.",
          ],
          bullets: [
            "Schließen Sie jede RS-485-Linie mit einem 120-Ohm-Widerstand ab.",
            "Nutzen Sie PWM-Treiber > 4 kHz für flimmerfreie 4K-Videoaufnahmen.",
          ],
        },
      ],
      seo: {
        title: "DMX512-Leitfaden für Musikfontänen & Resort-Poolbeleuchtung",
        description:
          "Synchronisierte RGBW-Lichtshows in Resortpools und Musikfontänen mit DMX512-A, RDM und flimmerfreier PWM-Technik planen.",
      },
    },
    "ip68-certified-underwater-lights-factory-testing": {
      title: "IP68-Dichtheitsprüfung in der Fertigung: Warum 100 % Stückprüfung zählt",
      excerpt:
        "Vakuum-Vollverguss, pneumatische Mikroleck-Prüfung und 48-Stunden-Druckkammertest für ausfallsichere Unterwasserleuchten.",
      category: "Qualitätssicherung",
      coverAlt: "Harzvergossene IP68-Unterwasser-LED-Leuchte aus Edelstahl SS316L vor dem Drucktest",
      sections: [
        {
          heading: "Schutz vor thermischem Unterdruck unter Wasser",
          paragraphs: [
            "Kühlt eine Leuchte nach dem Abschalten ab, erzeugt eingeschlossene Luft Unterdruck und saugt Feuchtigkeit ein. Vakuum-Vollverguss beseitigt diesen Hohlraum.",
            "Jede Poolux-Leuchte wird einzeln pneumatisch getestet und 48 Stunden unter doppeltem Nenndruck im Wassertank geprüft.",
          ],
          bullets: [
            "Blasenfreier Vakuum-Vollverguss mit Polyurethan oder Epoxidharz.",
            "FKM-Dichtungen gegen Chlor, Ozon und warmes Beckenwasser.",
          ],
        },
      ],
      seo: {
        title: "IP68-Prüfverfahren für Unterwasser-LED-Leuchten | Poolux",
        description:
          "Wie 100-%-Pneumatiktest, Vakuum-Vollverguss und 48h-Druckkammerprüfung die Dichtheit von IP68-Poolleuchten absichern.",
      },
    },
    "how-to-prevent-corrosion-in-saltwater-pools": {
      title: "Korrosionsschutz in Salzwasserpools & Küstenresorts: 5 Pflichtkriterien",
      excerpt:
        "Was Planer bei Salzelektrolyse (3.500–5.000 ppm) und Meerwasser (35.000 ppm) für langlebige Unterwasser-LEDs vorschreiben sollten.",
      category: "Salzwassertechnik",
      coverAlt: "Beleuchteter Salzwasser-Resortpool am Strand bei Dämmerung mit SS316L-LED-Leuchten",
      sections: [
        {
          heading: "Fünf Planungsregeln für Salzwasser- und Meerwasserbecken",
          paragraphs: [
            "Hohe Chloridgehalte und Streuströme aus Salzelektrolyse-Zellen beschleunigen Korrosion drastisch, sofern Gehäuse, Dichtungen und Erdung nicht exakt aufeinander abgestimmt sind.",
          ],
          bullets: [
            "Passivierten Edelstahl SS316L (EN 1.4404) für sämtliche Metallteile vorschreiben.",
            "Galvanische Isolierdichtungen und normgerechten Potentialausgleich prüfen.",
            "72-Stunden-Salzsprühtest nach ASTM B117 als Nachweis anfordern.",
          ],
        },
      ],
      seo: {
        title: "Korrosionsschutz in Salzwasserpools | 5 SS316L-Kriterien",
        description:
          "Fünf technische Pflichtkriterien gegen Korrosion in Salzwasser- und Meerwasserpools: SS316L, FKM-Dichtungen und ASTM B117.",
      },
    },
  },
  ar: {
    "ss316-vs-ss304-underwater-pool-lights": {
      title: "مقارنة SS316L مقابل SS304 في كشافات المسابح: لماذا يحدد نوع الفولاذ عمر المشروع؟",
      excerpt:
        "شرح هندسي لأسباب تآكل فولاذ SS304 خلال أشهر في المياه المكلورة والمالحة وكيف تحمي سبيكة الموليبدينوم في SS316L المسبح من بقع الصدأ.",
      category: "علم المواد",
      coverAlt: "لقطة مقربة لإطار كشاف مسبح تحت الماء من الفولاذ البحري SS316L",
      sections: [
        {
          heading: "دور الموليبدينوم في مقاومة الكلوريدات",
          paragraphs: [
            "يفتقر فولاذ SS304 إلى نسبة كافية من الموليبدينوم، ما يسمح لأيونات الكلوريد في المسابح الدافئة أو مسابح التحليل الملحي (3,500–5,000 ppm) بإحداث تنقر موضعي وصدأ سريع.",
            "أما فولاذ SS316L (EN 1.4404) فيضم 2–3% من الموليبدينوم مع كربون منخفض، ما يرفع مقاومة التآكل بشكل حاسم في المنتجعات الساحلية.",
          ],
          bullets: [
            "تحقق من أن البراغي والحوامل وسدادات الكابل مصنوعة أيضاً من SS316L.",
            "استخدم حشوات عزل جلفاني EPDM/FKM في مسابح التحليل الملحي.",
          ],
        },
      ],
      seo: {
        title: "مقارنة SS316L مقابل SS304 لكشافات المسابح تحت الماء",
        description:
          "دليل هندسي لمقارنة فولاذ SS316L وSS304 في إضاءة المسابح المكلورة والمالحة لتفادي التآكل وبقع الصدأ.",
      },
    },
    "12v-24v-low-voltage-commercial-pool-lighting-safety": {
      title: "سلامة الجهد المنخفض 12V مقابل 24V DC SELV في إضاءة المسابح التجارية",
      excerpt:
        "متطلبات معيار IEC 60364-7-702 للمنطقة المغمورة وحسابات هبوط الجهد واختيار المحول ومقاس كابل النحاس.",
      category: "السلامة الكهربائية",
      coverAlt: "مسبح فندقي تجاري مضاء بكشافات LED تحت الماء بجهد أمان منخفض 12V و24V DC",
      sections: [
        {
          heading: "مزايا جهد 24V DC SELV في التمديدات الطويلة",
          paragraphs: [
            "تفرض المعايير الدولية تشغيل الكشافات المغمورة بجهد أمان منخفض للغاية SELV عبر محول عزل خارج المنطقة الرطبة.",
            "يخفض جهد 24V DC شدة التيار إلى النصف مقارنة بـ 12V DC، ما يقلل هبوط الجهد بنسبة 75% في المسابح الكبيرة والنوافير.",
          ],
          bullets: [
            "اختر قدرة المحول بهامش أمان حراري لا يقل عن 20%.",
            "حافظ على هبوط الجهد أقل من 5% لضمان تجانس ألوان RGBW.",
          ],
        },
      ],
      seo: {
        title: "دليل سلامة الجهد المنخفض 12V و24V DC لإضاءة المسابح",
        description:
          "حسابات هبوط الجهد ومعيار SELV IEC 60364-7-702 واختيار المحولات لأنظمة إضاءة المسابح التجارية.",
      },
    },
    "dmx512-programmable-resort-pool-lighting-guide": {
      title: "دليل التحكم DMX512 للنوافير الموسيقية ومسابح المنتجعات بألوان RGBW",
      excerpt:
        "تصميم شبكات DMX512-A وRDM وتوجيه كابلات RS-485 ومشغلات PWM الخالية من الوميض للعروض المائية.",
      category: "أنظمة التحكم",
      coverAlt: "عرض نافورة موسيقية متزامن بألوان RGBW عبر بروتوكول DMX512 ليلاً",
      sections: [
        {
          heading: "تصميم شبكة DMX512-A / RDM دون تأخير",
          paragraphs: [
            "يدير نطاق DMX512 واحد 512 قناة بسرعة 44 إطاراً في الثانية، ما يسمح بالتحكم المستقل في حتى 128 كشاف RGBW بتزامن كامل مع الموسيقى وصمامات المياه.",
            "يتيح بروتوكول RDM فحص درجة الحرارة وتعديل العناوين من غرفة التحكم دون تفريغ الحوض.",
          ],
          bullets: [
            "ثبت مقاومة إنهاء 120 أوم في نهاية كل خط إشارة RS-485.",
            "اختر تردد PWM أعلى من 4 كيلوهرتز لتصوير فيديو 4K بدون وميض.",
          ],
        },
      ],
      seo: {
        title: "دليل تحكم DMX512 للنوافير الموسيقية ومسابح المنتجعات",
        description:
          "كيفية تصميم ومزامنة إضاءة RGBW عبر DMX512-A وRDM في النوافير الموسيقية والمسابح الفندقية.",
      },
    },
    "ip68-certified-underwater-lights-factory-testing": {
      title: "اختبارات IP68 الفعلية قبل الشحن: لماذا نختبر 100% من الوحدات فردياً؟",
      excerpt:
        "كيف يمنع الحقن الكامل بالراتنج تحت التفريغ والفحص الهوائي و48 ساعة تحت الضغط تسرب المياه إلى الكشافات.",
      category: "الجودة والفحص",
      coverAlt: "كشاف LED تحت الماء بتصنيف IP68 من الفولاذ المقاوم للصدأ محقون بالراتنج وجاهز للاختبار",
      sections: [
        {
          heading: "منع ظاهرة الشفط الحراري تحت الماء",
          paragraphs: [
            "عند انطفاء الكشاف وبرودته يتقلص أي هواء محبوس داخله ويسحب الرطوبة عبر أدق فجوة. يقضي الحقن الكامل بالراتنج تحت التفريغ على هذه الفجوة.",
            "تخضع كل وحدة من Poolux لفحص إحكام هوائي ثم 48 ساعة في غرفة ضغط مائي عند ضعف العمق المقنن.",
          ],
          bullets: [
            "حقن راتنج بولي يوريثان أو إيبوكسي تحت التفريغ بدون فقاعات.",
            "حلقات FKM مقاومة للكلور والأوزون والمياه الدافئة.",
          ],
        },
      ],
      seo: {
        title: "اختبارات المصنع لكشافات تحت الماء IP68 | Poolux",
        description:
          "آلية فحص كشافات IP68 بالفحص الهوائي الفردي 100% وحقن الراتنج تحت التفريغ وغرفة الضغط لمدة 48 ساعة.",
      },
    },
    "how-to-prevent-corrosion-in-saltwater-pools": {
      title: "كيف تمنع التآكل في مسابح المياه المالحة والمنتجعات الساحلية؟",
      excerpt:
        "خمسة ضوابط هندسية لمشاريع المياه المالحة (3,500–35,000 ppm): فولاذ SS316L المعالج والعزل الجلفاني واختبار ASTM B117.",
      category: "المياه المالحة",
      coverAlt: "مسبح مياه مالحة في منتجع شاطئي مضاء بكشافات SS316L وقت الغروب",
      sections: [
        {
          heading: "خمسة معايير أساسية لمسابح الملح ومياه البحر",
          paragraphs: [
            "تجمع مسابح التحليل الملحي ومياه البحر بين تركيز عالٍ للكلوريدات والتيارات الكهربائية الشاردة، ما يتطلب توصيفاً معدنياً وعزلاً دقيقاً منذ مرحلة التصميم.",
          ],
          bullets: [
            "اعتمد فولاذ SS316L (EN 1.4404) المعالج لجميع الأجزاء المعدنية.",
            "وفر حشوات عزل جلفاني وتأريضاً متساوي الجهد للحوض.",
            "اطلب تقرير اختبار رذاذ الملح ASTM B117 لمدة 72 ساعة.",
          ],
        },
      ],
      seo: {
        title: "منع التآكل في مسابح المياه المالحة | دليل SS316L",
        description:
          "خمسة ضوابط هندسية لمنع تآكل كشافات LED في مسابح الملح والمنتجعات الساحلية باستخدام SS316L وASTM B117.",
      },
    },
  },
};

/**
 * 将产品对象应用对应语种的本地化文本与语义化 alt
 */
export function localizeProduct(product: Product, locale: Locale): Product {
  if (locale === "en") return product;
  const override = PRODUCT_TRANSLATIONS[locale]?.[product.slug];
  if (!override) return product;
  return {
    ...product,
    tagline: override.tagline,
    badgeText: override.badgeText ?? product.badgeText,
    description: override.description,
    features: override.features,
    applications: override.applications,
    imageAlts: override.imageAlts,
    specs: {
      ...product.specs,
      salinityRating: override.salinityRating ?? product.specs.salinityRating,
    },
    seo: {
      ...product.seo,
      title: override.seo.title,
      description: override.seo.description,
    },
  };
}

/**
 * 将分类元数据应用对应语种的本地化文本
 */
export function localizeCategory(
  category: ProductCategoryMeta,
  locale: Locale
): ProductCategoryMeta {
  if (locale === "en") return category;
  const override = CATEGORY_TRANSLATIONS[locale]?.[category.slug];
  if (!override) return category;
  return {
    ...category,
    name: override.name,
    description: override.description,
    seo: override.seo,
  };
}

/**
 * 将博客文章应用对应语种的本地化标题、摘要、正文与封面 alt
 */
export function localizeBlogPost(post: BlogPost, locale: Locale): BlogPost {
  if (locale === "en") {
    const enExtra = EN_BLOG_SECTIONS[post.slug];
    return {
      ...post,
      coverAlt: enExtra?.coverAlt ?? post.coverAlt,
      sections: enExtra?.sections ?? post.sections,
    };
  }
  const override = BLOG_TRANSLATIONS[locale]?.[post.slug];
  if (!override) return post;
  return {
    ...post,
    title: override.title,
    excerpt: override.excerpt,
    category: override.category,
    coverAlt: override.coverAlt,
    sections: override.sections,
    seo: {
      ...post.seo,
      title: override.seo.title,
      description: override.seo.description,
    },
  };
}
