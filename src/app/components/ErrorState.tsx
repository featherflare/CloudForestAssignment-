import { Button, Result } from 'antd';

interface ErrorStateProps {
  onRetry: () => void;
}

export const ErrorState = ({ onRetry }: ErrorStateProps) => {
  return (
    <div className="flex min-h-[400px] items-center justify-center">
      <Result
        status="error"
        title="Failed to Load Server Data"
        subTitle="We encountered an error while fetching the server configurations. Please try again."
        extra={
          <Button type="primary" onClick={onRetry}>
            Retry
          </Button>
        }
      />
    </div>
  );
};
