import { data } from 'react-router';
import { loadContext } from 'server/app';
import { getSession, parseUser } from '~/session';
import type { Route } from './+types/createInvoice';

export const action = async ({ request, context }: Route.ActionArgs) => {
  const { bot } = context.get(loadContext);

  const session = await getSession(request.headers.get('Cookie'));
  const user = session.get('user');

  if (!user) {
    return data({ error: 'User not found' }, { status: 400 });
  }

  const parsedUser = parseUser(user);

  const invoiceLink = await bot.api.createInvoiceLink(
    'Title', // Title
    'Some description', // Description
    JSON.stringify({ id: crypto.randomUUID(), userId: parsedUser.id }), // User payload
    '', // For Telegram Stars payment this should be empty
    'XTR', // Currency
    [{ amount: 1, label: 'Diamond' }], // Prices
  );

  return data({ invoiceLink });
};
