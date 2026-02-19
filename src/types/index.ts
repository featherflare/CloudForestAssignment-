export interface Addon {
  id: string;
  type: 'ram' | 'disk';
  name: string;
  unit: string;
  price_per_unit_hourly: number;
  price_per_unit_monthly: number;
}

export interface SKU {
  sku: string;
  type: 'virtual-machine' | 'dedicated';
  name: string;
  cpu: number;
  ram: number;
  disk: number;
  price_hourly: number;
  price_monthly: number;
}

export interface ServerData {
  addons: Addon[];
  skus: SKU[];
}

export interface ServerConfiguration {
  sku: SKU;
  extraRam: number;
  extraDisk: number;
}

export interface CartItem {
  id: string;
  configuration: ServerConfiguration;
  timestamp: number;
}

export type BillingPeriod = 'hourly' | 'monthly';
