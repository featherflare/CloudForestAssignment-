import { Radio } from 'antd';
import type { RadioChangeEvent } from 'antd';

interface ServerTypeToggleProps {
  value: 'virtual-machine' | 'dedicated';
  onChange: (value: 'virtual-machine' | 'dedicated') => void;
}

export const ServerTypeToggle = ({ value, onChange }: ServerTypeToggleProps) => {
  const handleChange = (e: RadioChangeEvent) => {
    onChange(e.target.value);
  };

  return (
    <div className="mb-6">
      <h3 className="mb-3 text-base font-medium">Type of Server</h3>
      <Radio.Group
        value={value}
        onChange={handleChange}
        buttonStyle="solid"
        size="large"
      >
        <Radio.Button value="virtual-machine" className="min-w-[140px]">
          Virtual Machine
        </Radio.Button>
        <Radio.Button value="dedicated" className="min-w-[140px]">
          Dedicated Server
        </Radio.Button>
      </Radio.Group>
    </div>
  );
};
