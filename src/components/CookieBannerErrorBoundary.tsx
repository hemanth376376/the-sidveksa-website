import { Component, type ErrorInfo, type ReactNode } from 'react';

export default class CookieBannerErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  static getDerivedStateFromError(_error: unknown): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('CookieBanner error boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

;window.__airoRenderReceipts?.evaluated("/src/components/CookieBannerErrorBoundary.tsx","9f5d3953450d9cdab89f2ea8b45a7b5ee6492b08521c8fc1b38f3fe08e61ee9a");