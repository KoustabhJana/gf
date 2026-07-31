import { Component, type ReactNode } from 'react';

interface State {
  hasError: boolean;
  message?: string;
}

/**
 * Catches render errors anywhere in the tree so the user sees a
 * readable message instead of a blank black screen.
 */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error) {
    console.error('Render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="grid min-h-screen place-items-center bg-ink-950 px-6 text-center text-cream-100">
          <div className="max-w-md">
            <p className="font-display text-2xl text-rose-300">
              Something went wrong
            </p>
            <p className="mt-4 font-serif text-base italic text-cream-100/60">
              {this.state.message ?? 'An unexpected error occurred while rendering the page.'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full border border-white/15 px-5 py-2.5 text-sm text-cream-50 transition-colors hover:bg-white/5"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
