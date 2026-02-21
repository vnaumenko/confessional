import { useLaunchParams } from '@tma.js/sdk-react';
import { useTranslation } from 'react-i18next';
import { JsonViewer } from './JsonViewer';

export function LaunchParamsViewer() {
  const launchParams = useLaunchParams();
  const { t } = useTranslation();

  if (!launchParams) {
    return null;
  }

  return (
    <JsonViewer
      data={launchParams}
      title={t('profile.launchParams')}
      copyKey="launchParams"
    />
  );
}
