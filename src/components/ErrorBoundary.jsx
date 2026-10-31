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
        <div className="p-6 m-4 rounded-xl bg-[#14161B]/80 backdrop-blur-md border border-[#C2410C]/40 text-center font-mono text-xs text-[#F4F1EA]">
          <span className="text-[#EA580C] font-bold block mb-1">
            // Component Encountered a Display Issue //
          </span>
          <span className="text-[#A1A1AA] text-[11px]">
            {this.state.error?.message || 'Recovering view...'}
          </span>
        </div>
      );
    }
    return this.props.children;
  }
}

