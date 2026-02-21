export default {
  languages: { ru: 'Русский', en: 'Английский' },
  welcome: 'Добро пожаловать в Исповедальню',
  selectCharacter: 'Выберите своего персонажа для начала путешествия',
  serverText: 'Серверный текст',
  createConversation: 'Создать разговор',
  profile: {
    title: 'Профиль',
    description: 'Описание профиля',
    language: 'Выберите язык',
    deleteAllChats: 'Удалить все чаты',
    deleteAllChatsConfirm:
      'Вы уверены, что хотите удалить все чаты? Это действие нельзя отменить.',
    deleteAllChatsSuccess: 'Все чаты успешно удалены',
    deleteAllChatsError: 'Ошибка при удалении чатов',
    telegramData: 'Данные Telegram',
    launchParams: 'Параметры запуска',
    androidDeviceData: 'Данные Android устройства',
    copy: 'Копировать',
    copied: 'Скопировано',
  },
} satisfies typeof import('../en/translation').default;
