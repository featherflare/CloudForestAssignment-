import { useMemo } from 'react';
import type { SKU, Addon, BillingPeriod } from '../types';

interface PriceEstimationParams {
  sku: SKU | null;
  extraRam: number;
  extraDisk: number;
  addons: Addon[];
  billingPeriod: BillingPeriod;
}

interface PriceEstimation {
  basePrice: number;
  ramAddonPrice: number;
  diskAddonPrice: number;
  totalPrice: number;
}

/**
 * Calculate price estimation for server configuration
 * Pure calculation function for easy testing
 */
export const calculatePrice = (
  sku: SKU | null,
  extraRam: number,
  extraDisk: number,
  addons: Addon[],
  billingPeriod: BillingPeriod
): PriceEstimation => {
  if (!sku) {
    return {
      basePrice: 0,
      ramAddonPrice: 0,
      diskAddonPrice: 0,
      totalPrice: 0,
    };
  }

  const ramAddon = addons.find((addon) => addon.type === 'ram');
  const diskAddon = addons.find((addon) => addon.type === 'disk');

  const basePrice =
    billingPeriod === 'hourly' ? sku.price_hourly : sku.price_monthly;

  const ramAddonPrice = ramAddon
    ? extraRam *
      (billingPeriod === 'hourly'
        ? ramAddon.price_per_unit_hourly
        : ramAddon.price_per_unit_monthly)
    : 0;

  const diskAddonPrice = diskAddon
    ? extraDisk *
      (billingPeriod === 'hourly'
        ? diskAddon.price_per_unit_hourly
        : diskAddon.price_per_unit_monthly)
    : 0;

  const totalPrice = basePrice + ramAddonPrice + diskAddonPrice;

  return {
    basePrice,
    ramAddonPrice,
    diskAddonPrice,
    totalPrice,
  };
};

/**
 * Custom hook for price estimation with memoization
 */
export const usePriceEstimation = ({
  sku,
  extraRam,
  extraDisk,
  addons,
  billingPeriod,
}: PriceEstimationParams): PriceEstimation => {
  return useMemo(
    () => calculatePrice(sku, extraRam, extraDisk, addons, billingPeriod),
    [sku, extraRam, extraDisk, addons, billingPeriod]
  );
};
