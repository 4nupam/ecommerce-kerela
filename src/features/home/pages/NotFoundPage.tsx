import { ArrowLeft, SearchX } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/common';

function NotFoundPage() {
  return (
    <section className="app-container py-16 sm:py-24">
      <div className="mx-auto max-w-lg">
        <EmptyState
          icon={<SearchX className="h-7 w-7" aria-hidden="true" />}
          title="Page not found"
          description="The page you are looking for does not exist or may have been moved."
          action={
            <Link
              to="/"
              className="bg-primary hover:bg-primary-hover inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium text-white shadow-xs transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
          }
        />
      </div>
    </section>
  );
}

export default NotFoundPage;
