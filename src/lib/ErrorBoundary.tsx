import { Component, type ErrorInfo, type ReactNode } from 'react';
import { recordError } from './diagnostics';
import { withBase } from './router';

/**
 * The shell's error boundary.
 *
 * Every route in this app hands control to somebody else's code: ninety-three training
 * applications built from different upstream generations, a catalog generated at build time,
 * and a router that reads the URL. Without a boundary, one thrown error anywhere in that tree
 * blanked the entire page — the reader saw an empty document and no way back, and the only
 * clue was in a console they were not looking at.
 *
 * This keeps the shell alive: it says what failed, logs the component stack, and offers the
 * two things that actually help — reload, or leave for the hub (a different route, therefore
 * a different subtree, which usually renders even when this one did not).
 */
interface Props {
  children: ReactNode;
  /** Changing this value clears the error, so navigating away from a broken route recovers. */
  resetKey?: string;
}

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Keep the component stack in the console, and in the local log: the console is gone as
    // soon as the reader reloads, and this is the only record of which subtree threw.
    console.error('[grcall] route crashed', error, info.componentStack);
    recordError(`${error.message}\n${info.componentStack ?? ''}`, 'error-boundary');
  }

  componentDidUpdate(previous: Props) {
    if (previous.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <main className="min-h-screen bg-[#Fdfbf7] text-black flex items-center justify-center p-6">
        <div className="w-full max-w-2xl bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8">
          <h1 className="font-heading text-3xl font-black uppercase mb-3">This page stopped working</h1>
          <p className="font-bold text-black/70 mb-6">
            Something in this view threw an error. The rest of the site is still served, so the
            training hub is one click away.
          </p>

          <pre className="bg-[#ffdc58] border-2 border-black rounded-xl p-4 mb-6 overflow-x-auto text-sm font-bold whitespace-pre-wrap">
            {error.message || String(error)}
          </pre>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-xl border-2 border-black bg-[#2dd4bf] font-black uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none transition-all"
            >
              Reload the page
            </button>
            <a
              href={withBase('/trainings')}
              className="px-6 py-3 rounded-xl border-2 border-black bg-[#ffdc58] font-black uppercase text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none transition-all"
            >
              Go to the training hub
            </a>
          </div>
        </div>
      </main>
    );
  }
}
