import { useLaunchParams } from '@tma.js/sdk-react';
import { JsonViewer } from './JsonViewer';

export function ThemeParamsViewer() {
  const launchParams = useLaunchParams();

  if (!launchParams?.tgWebAppThemeParams) {
    return null;
  }

  return (
    <JsonViewer
      data={launchParams.tgWebAppThemeParams}
      title="Theme Parameters"
      copyKey="themeParams"
    />
  );
}
