import { useState, useEffect } from 'react'
import { ConfigProvider, Spin, App as AntApp } from 'antd'
import { Header } from './components/Header'
import { ServerTypeToggle } from './components/ServerTypeToggle'
import { SKUCard } from './components/SKUCard'
import { AddonsSection } from './components/AddonsSection'
import { Summary } from './components/Summary'
import { ErrorState } from './components/ErrorState'
import { fetchServerData } from '../services/api'
import { useCartStore } from '../store/cartStore'
import type { ServerData, SKU, BillingPeriod } from '../types'

function AppContent() {
  const [serverType, setServerType] = useState<'virtual-machine' | 'dedicated'>(
    'virtual-machine',
  )
  const [selectedSKU, setSelectedSKU] = useState<SKU | null>(null)
  const [extraRam, setExtraRam] = useState(0)
  const [extraDisk, setExtraDisk] = useState(0)
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>('monthly')
  const [data, setData] = useState<ServerData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const { message } = AntApp.useApp()
  const addItem = useCartStore((state) => state.addItem)

  const loadData = async () => {
    setLoading(true)
    setError(false)
    try {
      const serverData = await fetchServerData()
      setData(serverData)
    } catch (err) {
      setError(true)
      message.error('Failed to load server configurations')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleAddToCart = () => {
    if (!selectedSKU) {
      message.warning('Please select a server configuration')
      return
    }

    const configuration = {
      sku: selectedSKU,
      extraRam,
      extraDisk,
    }

    addItem(configuration)
    console.log('Added to cart:', configuration)
    message.success('Server configuration added to cart!')
  }

  const filteredSKUs = data?.skus.filter((sku) => sku.type === serverType) || []

  // Reset selection when switching server type
  useEffect(() => {
    setSelectedSKU(null)
    setExtraRam(0)
    setExtraDisk(0)
  }, [serverType])

  return (
    <div className='min-h-screen bg-gray-50'>
      <Header />

      <main className='mx-auto max-w-7xl px-6 pb-8 pt-[89px]'>
        {loading ? (
          <div className='flex min-h-[400px] items-center justify-center'>
            <Spin size='large' description='Loading server configurations...' />
          </div>
        ) : error ? (
          <ErrorState onRetry={loadData} />
        ) : (
          <div className='lg:pr-[340px]'>
            <ServerTypeToggle value={serverType} onChange={setServerType} />

            <div className='mb-6'>
              <h3 className='mb-3 text-base font-medium'>SKUs</h3>
              <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                {filteredSKUs.map((sku) => (
                  <SKUCard
                    key={sku.sku}
                    sku={sku}
                    selected={selectedSKU?.sku === sku.sku}
                    onClick={() => setSelectedSKU(sku)}
                  />
                ))}
              </div>
            </div>

            {data && (
              <AddonsSection
                addons={data.addons}
                extraRam={extraRam}
                extraDisk={extraDisk}
                onExtraRamChange={setExtraRam}
                onExtraDiskChange={setExtraDisk}
              />
            )}

            {data && (
              <Summary
                selectedSKU={selectedSKU}
                extraRam={extraRam}
                extraDisk={extraDisk}
                addons={data.addons}
                billingPeriod={billingPeriod}
                onBillingPeriodChange={setBillingPeriod}
                onAddToCart={handleAddToCart}
              />
            )}
          </div>
        )}
      </main>
    </div>
  )
}

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 6,
        },
      }}
    >
      <AntApp>
        <AppContent />
      </AntApp>
    </ConfigProvider>
  )
}

export default App
