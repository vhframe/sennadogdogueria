import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'Ocorreu um erro inesperado.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  handleReload = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
    window.location.reload();
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B0B0D] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#141417] border border-white/10 rounded-2xl p-6 text-center space-y-4">
            <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white">
              Ops! Algo deu errado
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Não foi possível carregar todas as informações no momento. Recarregue a página para tentar novamente.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D61F1F] hover:bg-[#E62828] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Recarregar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
