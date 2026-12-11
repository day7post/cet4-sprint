import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  scopeName?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || '未知渲染异常',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(`[ErrorBoundary:${this.props.scopeName || 'App'}]`, error, info.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  handleResetLocalCache = () => {
    try {
      const keysToKeep = ['cet4-saved-words', 'cet4-writing-drafts', 'cet4-mistakes'];
      const backup: Record<string, string | null> = {};
      for (const k of keysToKeep) {
        backup[k] = window.localStorage.getItem(k);
      }
      window.localStorage.clear();
      for (const [k, v] of Object.entries(backup)) {
        if (v !== null) window.localStorage.setItem(k, v);
      }
    } catch {
      // ignore storage errors
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto my-10 max-w-lg apple-card rounded-3xl p-6 sm:p-8 text-center space-y-4">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--status-red-soft)] text-[var(--status-red)]">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
              {this.props.scopeName ? `「${this.props.scopeName}」遇到临时异常` : '页面遇到临时异常'}
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              你的生词本、错题和作文草稿均安全保留，不会丢失。
            </p>
            <p className="text-[11px] text-[var(--ink-tertiary)] break-all">
              {this.state.errorMessage}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={this.handleRetry}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] px-5 py-2 text-xs font-semibold text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              重新加载该模块
            </button>
            <button
              type="button"
              onClick={this.handleResetLocalCache}
              className="rounded-full bg-[var(--apple-fill)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)]"
            >
              修复界面状态（保留笔记）
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
