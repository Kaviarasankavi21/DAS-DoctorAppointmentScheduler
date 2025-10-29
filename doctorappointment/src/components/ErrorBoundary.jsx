import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ error, errorInfo });
    // TODO: hook to your logging/telemetry here if needed
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container py-5">
          <div className="alert alert-danger">
            <h4 className="alert-heading mb-2">Something went wrong</h4>
            <p className="mb-3">An unexpected error occurred while rendering this page.</p>
            <div className="d-flex gap-2">
              <button className="btn btn-primary" onClick={() => window.location.reload()}>Reload</button>
              <button className="btn btn-outline-secondary" onClick={() => this.setState({ hasError: false, error: null, errorInfo: null })}>Try Again</button>
            </div>
          </div>
          {process.env.NODE_ENV !== 'production' && (
            <pre className="small text-muted bg-light p-3 rounded" style={{whiteSpace:'pre-wrap'}}>
{String(this.state.error)}\n{this.state.errorInfo?.componentStack || ''}
            </pre>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}
