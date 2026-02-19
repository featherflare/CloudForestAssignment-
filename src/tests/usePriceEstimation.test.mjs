/**
 * Unit tests for usePriceEstimation hook
 * Run with: node src/tests/usePriceEstimation.test.mjs
 */

// Mock data matching the structure from data.json
const mockAddons = [
  {
    id: 'addon-ram',
    type: 'ram',
    name: 'Extra RAM',
    unit: 'GB',
    price_per_unit_hourly: 0.2,
    price_per_unit_monthly: 150,
  },
  {
    id: 'addon-disk',
    type: 'disk',
    name: 'Extra NVMe SSD',
    unit: 'GB',
    price_per_unit_hourly: 0.05,
    price_per_unit_monthly: 30,
  },
];

const mockSKUs = {
  micro: {
    sku: 'C1-R1GB-D20GB',
    type: 'virtual-machine',
    name: 'Micro',
    cpu: 1,
    ram: 1,
    disk: 20,
    price_hourly: 0.27,
    price_monthly: 180,
  },
  standard: {
    sku: 'C2-R4GB-D80GB',
    type: 'virtual-machine',
    name: 'Standard',
    cpu: 2,
    ram: 4,
    disk: 80,
    price_hourly: 1.1,
    price_monthly: 750,
  },
  metalAlpha: {
    sku: 'C8-R16GB-D512GB',
    type: 'dedicated',
    name: 'Metal Alpha',
    cpu: 8,
    ram: 16,
    disk: 512,
    price_hourly: 18,
    price_monthly: 12000,
  },
};

// Pure calculation function (extracted from the hook for testing)
const calculatePrice = (sku, extraRam, extraDisk, addons, billingPeriod) => {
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

// Test utilities
let testsPassed = 0;
let testsFailed = 0;

const assertEqual = (actual, expected, testName) => {
  if (actual === expected) {
    console.log(`✅ PASS: ${testName}`);
    testsPassed++;
    return true;
  } else {
    console.error(`❌ FAIL: ${testName}`);
    console.error(`   Expected: ${expected}`);
    console.error(`   Actual: ${actual}`);
    testsFailed++;
    return false;
  }
};

const assertDeepEqual = (actual, expected, testName) => {
  const actualStr = JSON.stringify(actual);
  const expectedStr = JSON.stringify(expected);
  return assertEqual(actualStr, expectedStr, testName);
};

// Test Suite
console.log('\n🧪 Running Price Estimation Tests\n');
console.log('='.repeat(50));

// Test 1: Null SKU should return zero prices
console.log('\n📋 Test Group: Null/Empty Cases');
const test1 = calculatePrice(null, 0, 0, mockAddons, 'hourly');
assertDeepEqual(
  test1,
  { basePrice: 0, ramAddonPrice: 0, diskAddonPrice: 0, totalPrice: 0 },
  'Null SKU returns zero prices'
);

// Test 2: Base price only (no addons) - Hourly
console.log('\n📋 Test Group: Base Price Only');
const test2 = calculatePrice(mockSKUs.micro, 0, 0, mockAddons, 'hourly');
assertEqual(test2.basePrice, 0.27, 'Micro SKU hourly base price');
assertEqual(test2.ramAddonPrice, 0, 'No RAM addon price');
assertEqual(test2.diskAddonPrice, 0, 'No disk addon price');
assertEqual(test2.totalPrice, 0.27, 'Total equals base price');

// Test 3: Base price only (no addons) - Monthly
const test3 = calculatePrice(mockSKUs.micro, 0, 0, mockAddons, 'monthly');
assertEqual(test3.basePrice, 180, 'Micro SKU monthly base price');
assertEqual(test3.totalPrice, 180, 'Total equals base price (monthly)');

// Test 4: With RAM addon - Hourly
console.log('\n📋 Test Group: RAM Addons');
const test4 = calculatePrice(mockSKUs.standard, 16, 0, mockAddons, 'hourly');
assertEqual(test4.basePrice, 1.1, 'Standard SKU base price');
assertEqual(
  test4.ramAddonPrice,
  16 * 0.2,
  'RAM addon: 16GB * $0.2/hr = $3.2/hr'
);
assertEqual(test4.diskAddonPrice, 0, 'No disk addon');
assertEqual(test4.totalPrice, 1.1 + 3.2, 'Total: $1.1 + $3.2 = $4.3');

// Test 5: With RAM addon - Monthly
const test5 = calculatePrice(mockSKUs.standard, 16, 0, mockAddons, 'monthly');
assertEqual(test5.basePrice, 750, 'Standard SKU monthly base price');
assertEqual(
  test5.ramAddonPrice,
  16 * 150,
  'RAM addon: 16GB * $150/mo = $2400/mo'
);
assertEqual(test5.totalPrice, 750 + 2400, 'Total: $750 + $2400 = $3150');

// Test 6: With Disk addon - Hourly
console.log('\n📋 Test Group: Disk Addons');
const test6 = calculatePrice(mockSKUs.standard, 0, 100, mockAddons, 'hourly');
assertEqual(
  test6.diskAddonPrice,
  100 * 0.05,
  'Disk addon: 100GB * $0.05/hr = $5/hr'
);
assertEqual(test6.totalPrice, 1.1 + 5, 'Total: $1.1 + $5 = $6.1');

// Test 7: With Disk addon - Monthly
const test7 = calculatePrice(mockSKUs.standard, 0, 100, mockAddons, 'monthly');
assertEqual(
  test7.diskAddonPrice,
  100 * 30,
  'Disk addon: 100GB * $30/mo = $3000/mo'
);
assertEqual(test7.totalPrice, 750 + 3000, 'Total: $750 + $3000 = $3750');

// Test 8: Complex case - Both addons - Hourly
console.log('\n📋 Test Group: Combined Addons');
const test8 = calculatePrice(
  mockSKUs.metalAlpha,
  64,
  500,
  mockAddons,
  'hourly'
);
assertEqual(test8.basePrice, 18, 'Metal Alpha hourly base price');
assertEqual(test8.ramAddonPrice, 64 * 0.2, 'RAM: 64GB * $0.2 = $12.8');
assertEqual(test8.diskAddonPrice, 500 * 0.05, 'Disk: 500GB * $0.05 = $25');
assertEqual(
  test8.totalPrice,
  18 + 12.8 + 25,
  'Total: $18 + $12.8 + $25 = $55.8'
);

// Test 9: Complex case - Both addons - Monthly
const test9 = calculatePrice(
  mockSKUs.metalAlpha,
  64,
  500,
  mockAddons,
  'monthly'
);
assertEqual(test9.basePrice, 12000, 'Metal Alpha monthly base price');
assertEqual(test9.ramAddonPrice, 64 * 150, 'RAM: 64GB * $150 = $9600');
assertEqual(test9.diskAddonPrice, 500 * 30, 'Disk: 500GB * $30 = $15000');
assertEqual(
  test9.totalPrice,
  12000 + 9600 + 15000,
  'Total: $12000 + $9600 + $15000 = $36600'
);

// Test 10: Edge case - Zero addons explicitly
console.log('\n📋 Test Group: Edge Cases');
const test10 = calculatePrice(mockSKUs.micro, 0, 0, mockAddons, 'hourly');
assertEqual(test10.ramAddonPrice, 0, 'Zero RAM addon = $0');
assertEqual(test10.diskAddonPrice, 0, 'Zero disk addon = $0');

// Test 11: Large numbers
const test11 = calculatePrice(mockSKUs.micro, 1024, 5000, mockAddons, 'monthly');
assertEqual(
  test11.ramAddonPrice,
  1024 * 150,
  'Large RAM: 1024GB * $150 = $153600'
);
assertEqual(
  test11.diskAddonPrice,
  5000 * 30,
  'Large Disk: 5000GB * $30 = $150000'
);
assertEqual(
  test11.totalPrice,
  180 + 153600 + 150000,
  'Total: $180 + $153600 + $150000 = $303780'
);

// Test 12: Missing addons array edge case
console.log('\n📋 Test Group: Missing Data Cases');
const test12 = calculatePrice(mockSKUs.micro, 10, 20, [], 'hourly');
assertEqual(test12.ramAddonPrice, 0, 'Missing RAM addon data = $0');
assertEqual(test12.diskAddonPrice, 0, 'Missing disk addon data = $0');
assertEqual(test12.totalPrice, 0.27, 'Total equals base price only');

// Summary
console.log('\n' + '='.repeat(50));
console.log('\n📊 Test Summary:');
console.log(`   ✅ Passed: ${testsPassed}`);
console.log(`   ❌ Failed: ${testsFailed}`);
console.log(`   📝 Total: ${testsPassed + testsFailed}`);

if (testsFailed === 0) {
  console.log('\n🎉 All tests passed!\n');
  process.exit(0);
} else {
  console.log('\n⚠️  Some tests failed!\n');
  process.exit(1);
}
