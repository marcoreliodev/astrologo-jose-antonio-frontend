import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    console.error('Erro não tratado na aplicação:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-offwhite px-6 text-center">
          <AlertTriangle className="h-10 w-10 text-marte" />
          <h1 className="font-display text-xl font-semibold text-noturno">
            Algo deu errado
          </h1>
          <p className="max-w-sm text-sm text-ink-soft">
            Ocorreu um erro inesperado ao carregar esta página. Tente
            recarregar; se o problema continuar, avise o suporte.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-xl bg-noturno px-5 py-2.5 text-sm font-semibold text-offwhite transition-transform hover:scale-[1.02] active:scale-95"
          >
            Recarregar página
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
