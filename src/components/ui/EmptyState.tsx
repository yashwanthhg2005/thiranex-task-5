import React from 'react';
import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionText?: string;
  actionPath?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionText,
  actionPath,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 md:p-16 max-w-md mx-auto my-10 bg-white border border-zinc-100 rounded-2xl shadow-xs">
      <div className="p-4 bg-zinc-50 rounded-full text-zinc-400 mb-5">
        <Icon className="w-10 h-10" />
      </div>
      <h3 className="text-xl font-semibold text-zinc-950 mb-2">{title}</h3>
      <p className="text-zinc-600 text-sm mb-6 leading-relaxed">{description}</p>
      {actionText && actionPath && (
        <Link
          to={actionPath}
          className="inline-flex items-center justify-center px-6 py-2.5 bg-zinc-950 text-white font-medium text-sm rounded-lg hover:bg-zinc-800 transition-colors shadow-sm"
        >
          {actionText}
        </Link>
      )}
    </div>
  );
};
