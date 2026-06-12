import { Component, type ErrorInfo, type ReactNode } from 'react';
import { StatusMessage } from './StatusMessage';

interface Props {
  children: ReactNode;
  resetKey?: unknown;
}

interface State {
  error: Error | null;
}

/**
 * Render-error boundary. React requires a class for componentDidCatch; this is
 * the documented exception to the "no class components" rule. Async/data errors
 * are handled separately as typed state via useAsync.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidUpdate(prev: Props) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Render error:', error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <StatusMessage
          title="畫面發生錯誤"
          detail={this.state.error.message}
          onRetry={() => this.setState({ error: null })}
        />
      );
    }
    return this.props.children;
  }
}
