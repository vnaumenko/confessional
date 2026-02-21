import { useState } from 'react';
import { useTranslation } from 'react-i18next';

type JsonViewerProps = {
  data: unknown;
  title: string;
  copyKey?: string;
};

export function JsonViewer({
  data,
  title,
  copyKey = 'default',
}: JsonViewerProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState<string | null>(null);

  const formatJson = (dataToFormat: unknown) => {
    return JSON.stringify(dataToFormat, null, 2);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(copyKey);
    setTimeout(() => setCopied(null), 2000);
  };

  if (!data) {
    return null;
  }

  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between">
        <h3 className="text-md font-medium text-gray-800 dark:text-gray-200">
          {title}
        </h3>
        <button
          type="button"
          onClick={() => copyToClipboard(formatJson(data))}
          className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md transition-colors"
        >
          {copied === copyKey ? t('profile.copied') : t('profile.copy')}
        </button>
      </div>
      <pre className="whitespace-pre-wrap bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg p-4 overflow-x-auto text-xs text-gray-800 dark:text-gray-200 font-mono max-h-96 overflow-y-auto">
        {formatJson(data)}
      </pre>
    </div>
  );
}
