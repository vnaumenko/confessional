import { useTranslation } from 'react-i18next';

export const useChangeLanguage = () => {
  const { i18n } = useTranslation();

  return (language: string) => {
    i18n.changeLanguage(language, () => {
      document.cookie = `language=${language}; path=/`;
    });
  };
};
