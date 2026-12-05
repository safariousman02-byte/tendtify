
import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; fallback?: ReactNode };
type State = { hasError: boolean };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    // Log it so you can see it in console during development
    console.error("Section error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="mx-auto my-8 max-w-md rounded-2xl border border-white/40 bg-white/35 p-6 text-center text-sm text-cocoa backdrop-blur-xl">
            Something went wrong in this section.
          </div>
        )
      );
    }
    return this.props.children;
  }
}
