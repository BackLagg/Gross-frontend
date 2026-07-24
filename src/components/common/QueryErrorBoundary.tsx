import { Alert, Button, Stack, Typography } from '@mui/material';
import { Component, type ReactNode } from 'react';
import { withTranslation, type WithTranslation } from 'react-i18next';

interface QueryErrorBoundaryProps extends WithTranslation {
  children: ReactNode;
  onReset?: () => void;
}

interface QueryErrorBoundaryState {
  hasError: boolean;
}

class QueryErrorBoundaryInner extends Component<
  QueryErrorBoundaryProps,
  QueryErrorBoundaryState
> {
  state: QueryErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): QueryErrorBoundaryState {
    return { hasError: true };
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      return (
        <Stack spacing={2} sx={{ py: 4 }}>
          <Alert severity="error">{this.props.t('common.loadFailed')}</Alert>
          <Typography color="text.secondary">{this.props.t('common.loadFailedHint')}</Typography>
          <Button variant="contained" onClick={this.handleRetry} sx={{ width: 'fit-content' }}>
            {this.props.t('common.retry')}
          </Button>
        </Stack>
      );
    }

    return this.props.children;
  }
}

export const QueryErrorBoundary = withTranslation()(QueryErrorBoundaryInner);
