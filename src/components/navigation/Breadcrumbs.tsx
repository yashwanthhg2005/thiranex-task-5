import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav className="flex items-center space-x-2 text-xs md:text-sm text-zinc-500 py-3 select-none" aria-label="Breadcrumb">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={index}>
            {index > 0 && <ChevronRight className="w-3.5 h-3.5 text-zinc-300 flex-shrink-0" />}
            {isLast || !item.path ? (
              <span className="font-semibold text-zinc-800 line-clamp-1 truncate max-w-xs md:max-w-sm">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.path}
                className="hover:text-zinc-800 hover:underline transition-colors font-medium"
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
