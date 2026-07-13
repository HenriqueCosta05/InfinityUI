import { Component, type ReactNode } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import { useTranslation } from "react-i18next";
import { ErrorBoundaryRoot } from "@/components/ErrorBoundary/ErrorBoundary.style";

export interface ErrorBoundaryProps {
  /** Human-readable label for the section, used in the fallback message (e.g. "product feed"). */
  section: string;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

interface ErrorBoundaryFallbackProps {
  section: string;
  onRetry: () => void;
}

const ErrorBoundaryFallback = ({
  section,
  onRetry,
}: ErrorBoundaryFallbackProps) => {
  const { t } = useTranslation();

  return (
    <ErrorBoundaryRoot>
      <Alert
        severity="error"
        action={
          <Button color="inherit" size="small" onClick={onRetry}>
            {t("error.retry")}
          </Button>
        }
      >
        {t("error.sectionFailed", { section })}
      </Alert>
    </ErrorBoundaryRoot>
  );
};

/**
 * Isolates a single surface (product feed, cart, search, settings) so a
 * render error there doesn't take down the rest of the app. Retry just
 * clears the error and re-renders the children fresh.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: unknown): void {
    console.error(`[ErrorBoundary:${this.props.section}]`, error);
  }

  handleRetry = (): void => {
    this.setState({ hasError: false });
  };

  override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <ErrorBoundaryFallback
          section={this.props.section}
          onRetry={this.handleRetry}
        />
      );
    }
    return this.props.children;
  }
}
