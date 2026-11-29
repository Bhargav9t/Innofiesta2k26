import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div className="p-6 m-4 rounded-xl bg-[#12231A] border border-[#9EB3A8]/20 text-center font-mono text-xs text-[#F0FAF5]">
          <span className="text-[#009865] font-bold block mb-1">
            // Component Encountered a Display Issue //
          </span>
          <span className="text-[#9EB3A8] text-[11px] block mb-3">
            {this.state.error?.message || 'Recovering view...'}
          </span>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="px-4 py-2 rounded bg-[#009865] hover:bg-[#00B578] text-[#F0FAF5] text-xs font-mono font-bold transition-colors cursor-pointer shadow-[3px_3px_0px_#0A130E]"
          >
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
