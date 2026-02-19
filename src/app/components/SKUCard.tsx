import { Card, Tag, Space, Typography } from 'antd';
import { CheckCircleFilled } from '@ant-design/icons';
import type { SKU } from '../../types';

const { Text } = Typography;

interface SKUCardProps {
  sku: SKU;
  selected: boolean;
  onClick: () => void;
}

export const SKUCard = ({ sku, selected, onClick }: SKUCardProps) => {
  return (
    <Card
      hoverable
      onClick={onClick}
      className={`relative transition-all ${
        selected
          ? 'border-2 border-blue-500 shadow-md'
          : 'border border-gray-300 hover:border-blue-300'
      }`}
    >
      {selected && (
        <CheckCircleFilled className="absolute right-3 top-3 text-xl text-blue-500" />
      )}
      <Space orientation="vertical" size={4} className="w-full">
        <Text strong className="text-base">
          {sku.name}
        </Text>
        <Text type="secondary" className="text-xs">
          {sku.sku}
        </Text>
        <div className="mt-2 flex flex-wrap gap-2">
          <Tag>{sku.cpu} vCPU</Tag>
          <Tag>{sku.ram} GB RAM</Tag>
          <Tag>{sku.disk} GB Disk</Tag>
        </div>
        <div className="mt-3 border-t pt-2">
          <Text type="secondary" className="text-xs">
            From
          </Text>
          <div>
            <Text strong className="text-sm">
              ${sku.price_hourly.toFixed(2)}/hr
            </Text>
            <Text type="secondary" className="ml-2 text-xs">
              (${sku.price_monthly.toLocaleString()}/mo)
            </Text>
          </div>
        </div>
      </Space>
    </Card>
  );
};
