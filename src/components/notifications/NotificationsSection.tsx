import {
  Button,
  Chip,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { ContentPaper } from '@/components/common/ContentPaper';
import { PageContainer } from '@/components/common/PageContainer';
import {
  NotificationItem,
  useGetNotificationsQuery,
  useMarkNotificationReadMutation,
} from '@/store/api';
import { useRtkQuerySuspense } from '@/hooks/useRtkQuerySuspense';

interface NotificationsSectionProps {
  notifications: NotificationItem[];
}

export function NotificationsSection({ notifications }: NotificationsSectionProps) {
  const { t } = useTranslation();
  const [markRead] = useMarkNotificationReadMutation();

  return (
    <PageContainer title={t('notifications.title')}>
      <ContentPaper sx={{ width: '100%', overflow: 'hidden' }}>
        <List disablePadding>
          {notifications.map((item) => (
            <ListItem
              key={item._id}
              divider
              secondaryAction={
                !item.isRead ? (
                  <Button size="small" onClick={() => void markRead(item._id)}>
                    {t('notifications.markRead')}
                  </Button>
                ) : (
                  <Chip size="small" label="OK" color="success" variant="outlined" />
                )
              }
            >
              <ListItemText primary={item.title} secondary={item.message} />
            </ListItem>
          ))}
          {notifications.length === 0 && (
            <ListItem>
              <ListItemText primary={t('notifications.empty')} />
            </ListItem>
          )}
        </List>
      </ContentPaper>
    </PageContainer>
  );
}

export function NotificationsSectionContainer() {
  const query = useGetNotificationsQuery();
  const notifications = useRtkQuerySuspense(query, 'getNotifications', undefined);
  return <NotificationsSection notifications={notifications} />;
}
