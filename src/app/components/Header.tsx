import { Badge, Button, Drawer, List, Typography, Empty, Space } from 'antd';
import { ShoppingCartOutlined, DeleteOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useCartStore } from '../../store/cartStore';

const { Title, Text } = Typography;

export const Header = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { items, removeItem, clearCart } = useCartStore();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <Title level={3} className="!mb-0">
            Deploy new Server
          </Title>
          <Badge count={items.length} showZero>
            <Button
              type="text"
              icon={<ShoppingCartOutlined className="text-xl" />}
              onClick={() => setDrawerOpen(true)}
              className="flex items-center gap-2"
            >
              Cart
            </Button>
          </Badge>
        </div>
      </header>

      <Drawer
        title="Shopping Cart"
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        size={400}
        extra={
          items.length > 0 && (
            <Button type="link" danger onClick={clearCart}>
              Clear All
            </Button>
          )
        }
      >
        {items.length === 0 ? (
          <Empty description="Your cart is empty" />
        ) : (
          <List
            dataSource={items}
            renderItem={(item) => (
              <List.Item
                actions={[
                  <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => removeItem(item.id)}
                    key="delete"
                  />,
                ]}
              >
                <List.Item.Meta
                  title={
                    <Space orientation="vertical" size={0}>
                      <Text strong>{item.configuration.sku.name}</Text>
                      <Text type="secondary" className="text-xs">
                        {item.configuration.sku.sku}
                      </Text>
                    </Space>
                  }
                  description={
                    <Space orientation="vertical" size={0} className="text-xs">
                      <Text>
                        CPU: {item.configuration.sku.cpu} vCPU | RAM:{' '}
                        {item.configuration.sku.ram}GB
                        {item.configuration.extraRam > 0 &&
                          ` (+${item.configuration.extraRam}GB)`}{' '}
                        | Disk: {item.configuration.sku.disk}GB
                        {item.configuration.extraDisk > 0 &&
                          ` (+${item.configuration.extraDisk}GB)`}
                      </Text>
                    </Space>
                  }
                />
              </List.Item>
            )}
          />
        )}
      </Drawer>
    </>
  );
};
