// Poolux Lighting 类型定义（全站产品、分类、博客与多语言配置）

export type ProductCategory =
  | "in-ground-pool-lights"
  | "fountain-water-feature-lights"
  | "marine-saltwater-lights";

export type MaterialGrade = "SS304" | "SS316" | "SS316L";
export type VoltageType = "12V DC" | "12V/24V DC" | "24V DC";
export type ControlProtocol =
  | "DMX512"
  | "DMX512 / RDM"
  | "RF Wireless"
  | "4-Wire Sync"
  | "Standalone";

export interface ProductDimension {
  diameter: number; // mm
  height: number; // mm
  cutout?: number; // mm（嵌入式开孔直径）
  centerHole?: number; // mm（喷泉中心喷头过孔直径）
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  category: ProductCategory;
  blueOcean?: boolean;
  badgeText?: string;
  description: string;
  features: string[];
  specs: {
    material: MaterialGrade;
    voltage: VoltageType;
    wattage: number; // W
    ipRating: string;
    lumenOutput: number; // lm
    beamAngle: number; // degrees
    controlProtocol: ControlProtocol;
    colorTemp: string;
    lifespan: string;
    warranty: string;
    salinityRating?: string;
    dimensions: ProductDimension;
    cableLength: number; // m
    certifications: string[];
  };
  images: string[];
  imageAlts: string[];
  applications: string[];
  relatedProducts: string[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface ProductCategoryMeta {
  slug: ProductCategory;
  name: string;
  description: string;
  icon: string;
  image?: string;
  seo: {
    title: string;
    description: string;
  };
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  readTime: number;
  coverImage: string;
  coverAlt: string;
  sections?: BlogSection[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface Certification {
  name: string;
  description: string;
  icon?: string;
}

export interface CompanyInfo {
  name: string;
  domain: string;
  tagline: string;
  description: string;
  testingStandard: string;
  materialStandard: string;
  voltageStandard: string;
  protocolStandard: string;
  email: string;
  whatsapp: string;
  whatsappUrl: string;
  address: string;
}
