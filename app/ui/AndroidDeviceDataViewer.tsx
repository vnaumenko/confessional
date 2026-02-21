import { useAndroidDeviceData } from '@tma.js/sdk-react';
import { useTranslation } from 'react-i18next';
import { JsonViewer } from './JsonViewer';

export function AndroidDeviceDataViewer() {
  const androidDeviceData = useAndroidDeviceData();
  const { t } = useTranslation();

  if (!androidDeviceData) {
    return null;
  }

  return (
    <JsonViewer
      data={androidDeviceData}
      title={t('profile.androidDeviceData')}
      copyKey="androidDeviceData"
    />
  );
}
