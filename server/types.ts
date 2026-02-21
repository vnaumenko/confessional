import type { Api, Bot, Context, RawApi } from 'grammy';

export type LoadContext = {
  bot: Bot<Context, Api<RawApi>>;
};
