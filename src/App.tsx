import { Suspense, useMemo, useState, type ReactNode } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { LoginPage } from '@/components/auth/LoginPage';
import { QueryErrorBoundary } from '@/components/common/QueryErrorBoundary';
import {
  DashboardSectionContainer,
} from '@/components/dashboard/DashboardSection';
import {
  NotificationsSectionContainer,
} from '@/components/notifications/NotificationsSection';
import { ProductFormSection } from '@/components/products/ProductFormSection';
import {
  ProductsSectionContainer,
} from '@/components/products/ProductsSection';
import { ScanSection } from '@/components/scan/ScanSection';
import {
  SettingsSectionContainer,
} from '@/components/settings/SettingsSection';
import {
  SubscriptionSectionContainer,
} from '@/components/subscription/SubscriptionSection';
import { DashboardSectionSkeleton } from '@/components/skeletons/DashboardSectionSkeleton';
import { NotificationsSectionSkeleton } from '@/components/skeletons/NotificationsSectionSkeleton';
import { ProductsSectionSkeleton } from '@/components/skeletons/ProductsSectionSkeleton';
import { SettingsSectionSkeleton } from '@/components/skeletons/SettingsSectionSkeleton';
import { SubscriptionSectionSkeleton } from '@/components/skeletons/SubscriptionSectionSkeleton';
import { useAuthToken } from '@/hooks/useAuthToken';
import { Product } from '@/store/api';
import { AppSection } from '@/types/navigation';

function DataSection({
  fallback,
  children,
}: {
  fallback: ReactNode;
  children: ReactNode;
}) {
  return (
    <QueryErrorBoundary>
      <Suspense fallback={fallback}>{children}</Suspense>
    </QueryErrorBoundary>
  );
}

export function App() {
  const [section, setSection] = useState<AppSection>('dashboard');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const { isAuthenticated, setToken } = useAuthToken();

  const content = useMemo(() => {
    switch (section) {
      case 'dashboard':
        return (
          <DataSection fallback={<DashboardSectionSkeleton />}>
            <DashboardSectionContainer />
          </DataSection>
        );
      case 'products':
        return (
          <DataSection fallback={<ProductsSectionSkeleton />}>
            <ProductsSectionContainer
              onEdit={(product) => {
                setEditingProduct(product);
                setSection('addProduct');
              }}
            />
          </DataSection>
        );
      case 'addProduct':
        return (
          <ProductFormSection
            editingProduct={editingProduct}
            onCancelEdit={() => setEditingProduct(null)}
          />
        );
      case 'scan':
        return <ScanSection />;
      case 'settings':
        return (
          <DataSection fallback={<SettingsSectionSkeleton />}>
            <SettingsSectionContainer />
          </DataSection>
        );
      case 'notifications':
        return (
          <DataSection fallback={<NotificationsSectionSkeleton />}>
            <NotificationsSectionContainer />
          </DataSection>
        );
      case 'subscription':
        return (
          <DataSection fallback={<SubscriptionSectionSkeleton />}>
            <SubscriptionSectionContainer />
          </DataSection>
        );
      default:
        return null;
    }
  }, [section, editingProduct]);

  if (!isAuthenticated) {
    return <LoginPage onAuthenticated={setToken} />;
  }

  return (
    <AppLayout section={section} onSectionChange={setSection}>
      {content}
    </AppLayout>
  );
}
