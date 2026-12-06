import {
  Monitor,
  Smartphone,
  MapPin,
  TrendingUp,
  BarChart3,
  Wrench,
} from 'lucide-react';

export type ServiceIconKey = 'web-design' | 'app-dev' | 'gmb' | 'seo' | 'analytics' | 'support';

export function ServiceIcon({
  serviceId,
  size = 24,
  className = '',
}: {
  serviceId: string;
  size?: number;
  className?: string;
}) {
  const props = { size, className, 'aria-hidden': true as const, strokeWidth: 2 };

  switch (serviceId) {
    case 'web-design':
      return <Monitor {...props} />;
    case 'app-dev':
      return <Smartphone {...props} />;
    case 'gmb':
      return <MapPin {...props} />;
    case 'seo':
      return <TrendingUp {...props} />;
    case 'analytics':
      return <BarChart3 {...props} />;
    case 'support':
      return <Wrench {...props} />;
    default:
      return <Monitor {...props} />;
  }
}
