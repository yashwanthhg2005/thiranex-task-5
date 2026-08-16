import React from 'react';
import { HelpCircle } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EmptyState } from '../components/ui/EmptyState';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';

export const NotFound: React.FC = () => {
  useDocumentTitle('404 Page Not Found — NOVA');

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-16 space-y-6 text-left animate-page-enter" style={{ animation: 'page-enter-active 0.3s ease-out forwards' }}>
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: '404 Error' }]} />
      
      <EmptyState
        icon={HelpCircle}
        title="404 — Page Not Found"
        description="The page you are looking for does not exist, has been removed, or its address has changed."
        actionText="Return Home"
        actionPath="/"
      />
    </div>
  );
};
