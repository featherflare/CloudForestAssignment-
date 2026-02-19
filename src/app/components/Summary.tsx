import { useState } from 'react';
import { Radio, Button, Divider, Drawer, Space, Typography } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import type { SKU, BillingPeriod } from '../../types';
import { usePriceEstimation } from '../../hooks/usePriceEstimation';
import type { Addon } from '../../types';

const { Text, Title } = Typography;

interface SummaryProps {
  selectedSKU: SKU | null;
  extraRam: number;
  extraDisk: number;
  addons: Addon[];
  billingPeriod: BillingPeriod;
  onBillingPeriodChange: (period: BillingPeriod) => void;
  onAddToCart: () => void;
}

export const Summary = ({
  selectedSKU,
  extraRam,
  extraDisk,
  addons,
  billingPeriod,
  onBillingPeriodChange,
  onAddToCart,
}: SummaryProps) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { basePrice, ramAddonPrice, diskAddonPrice, totalPrice } =
    usePriceEstimation({
      sku: selectedSKU,
      extraRam,
      extraDisk,
      addons,
      billingPeriod,
    });

  const periodSuffix = billingPeriod === 'hourly' ? '/hr' : '/mo';

  const billingToggle = (
    <Radio.Group
      value={billingPeriod}
      onChange={(e) => onBillingPeriodChange(e.target.value)}
      buttonStyle="solid"
      className="mb-4 w-full"
    >
      <Radio.Button value="hourly" className="w-1/2 text-center">
        Hourly
      </Radio.Button>
      <Radio.Button value="monthly" className="w-1/2 text-center">
        Monthly
      </Radio.Button>
    </Radio.Group>
  );

  const priceBreakdown = selectedSKU ? (
    <Space orientation="vertical" size="middle" className="w-full">
      <div>
        <Text type="secondary" className="text-xs">
          Selected SKU
        </Text>
        <div>
          <Text strong>{selectedSKU.name}</Text>
          <div>
            <Text type="secondary" className="text-xs">
              {selectedSKU.cpu} vCPU, {selectedSKU.ram} GB RAM,{' '}
              {selectedSKU.disk} GB Disk
            </Text>
          </div>
        </div>
      </div>

      <Divider className="my-2" />

      <div className="space-y-2">
        <div className="flex justify-between">
          <Text>Base Price:</Text>
          <Text>${basePrice.toFixed(2)}{periodSuffix}</Text>
        </div>
        {ramAddonPrice > 0 && (
          <div className="flex justify-between">
            <Text>Extra RAM ({extraRam} GB):</Text>
            <Text>${ramAddonPrice.toFixed(2)}{periodSuffix}</Text>
          </div>
        )}
        {diskAddonPrice > 0 && (
          <div className="flex justify-between">
            <Text>Extra Disk ({extraDisk} GB):</Text>
            <Text>${diskAddonPrice.toFixed(2)}{periodSuffix}</Text>
          </div>
        )}
      </div>
    </Space>
  ) : (
    <div className="py-8 text-center">
      <Text type="secondary">Select a server to see pricing</Text>
    </div>
  );

  const footer = (
    <>
      <div className="mb-4 flex justify-between">
        <Text strong className="text-base">
          Total Estimated Cost:
        </Text>
        <Text strong className="text-lg text-blue-600">
          ${totalPrice.toFixed(2)}{periodSuffix}
        </Text>
      </div>
      <Button
        type="primary"
        size="large"
        icon={<ShoppingCartOutlined />}
        onClick={onAddToCart}
        className="w-full"
      >
        Add to Cart
      </Button>
    </>
  );

  return (
    <>
      {/* Desktop: fixed sidebar */}
      <div className="fixed right-0 top-[65px] hidden h-[calc(100vh-65px)] w-[340px] flex-col border-l border-gray-200 bg-white lg:flex">
        <div className="flex-1 overflow-y-auto p-6">
          <Title level={4}>Summary</Title>
          {billingToggle}
          {priceBreakdown}
        </div>
        <div className="border-t border-gray-200 bg-white p-6">
          {footer}
        </div>
      </div>

      {/* Mobile/Tablet: floating button + drawer */}
      <div className="fixed bottom-6 right-6 z-40 lg:hidden">
        <Button
          type="primary"
          shape="circle"
          size="large"
          icon={<ShoppingCartOutlined />}
          onClick={() => setDrawerOpen(true)}
          className="!h-14 !w-14 shadow-lg"
        />
      </div>

      <Drawer
        title="Summary"
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        size={340}
        className="lg:hidden"
        footer={<div className="p-2">{footer}</div>}
      >
        {billingToggle}
        {priceBreakdown}
      </Drawer>
    </>
  );
};
