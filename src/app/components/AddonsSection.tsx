import { InputNumber, Space, Typography } from 'antd';
import type { Addon } from '../../types';

const { Text } = Typography;

interface AddonsSectionProps {
  addons: Addon[];
  extraRam: number;
  extraDisk: number;
  onExtraRamChange: (value: number) => void;
  onExtraDiskChange: (value: number) => void;
}

export const AddonsSection = ({
  addons,
  extraRam,
  extraDisk,
  onExtraRamChange,
  onExtraDiskChange,
}: AddonsSectionProps) => {
  const ramAddon = addons.find((a) => a.type === 'ram');
  const diskAddon = addons.find((a) => a.type === 'disk');

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <h3 className="mb-4 text-base font-medium">Custom Add-ons</h3>
      <Space orientation="vertical" size="large" className="w-full">
        {ramAddon && (
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Text strong>{ramAddon.name}</Text>
              <div>
                <Text type="secondary" className="text-xs">
                  ${ramAddon.price_per_unit_hourly}/GB/hr or $
                  {ramAddon.price_per_unit_monthly}/GB/mo
                </Text>
              </div>
            </div>
            <Space.Compact>
              <InputNumber
                min={0}
                max={1024}
                value={extraRam}
                onChange={(value) => onExtraRamChange(value || 0)}
                className="w-28"
                precision={0}
              />
              <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-sm text-gray-500">
                GB
              </span>
            </Space.Compact>
          </div>
        )}
        {diskAddon && (
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Text strong>{diskAddon.name}</Text>
              <div>
                <Text type="secondary" className="text-xs">
                  ${diskAddon.price_per_unit_hourly}/GB/hr or $
                  {diskAddon.price_per_unit_monthly}/GB/mo
                </Text>
              </div>
            </div>
            <Space.Compact>
              <InputNumber
                min={0}
                max={10240}
                value={extraDisk}
                onChange={(value) => onExtraDiskChange(value || 0)}
                className="w-28"
                precision={0}
              />
              <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-sm text-gray-500">
                GB
              </span>
            </Space.Compact>
          </div>
        )}
      </Space>
    </div>
  );
};
