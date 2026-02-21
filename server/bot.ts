import { Bot } from 'grammy';
import { approveTransaction, createTransaction } from '~/database/transactions';

if (!process.env.BOT_SECRET_TOKEN) {
  throw new Error('BOT_SECRET_TOKEN is not set');
}

const bot = new Bot(process.env.BOT_SECRET_TOKEN);

bot.on('pre_checkout_query', async (ctx) => {
  try {
    const userIdFromBot = ctx.preCheckoutQuery.from.id;
    const payload = JSON.parse(ctx.preCheckoutQuery.invoice_payload);

    console.log({ payload });

    const { id, userId } = payload as {
      id: string;
      userId: string;
    };

    const userIdFromPayload = Number(userId);

    if (userIdFromBot !== userIdFromPayload) {
      throw new Error('ID пользователя в боте и в payload не совпадают');
    }

    const { error } = await createTransaction(id, userIdFromPayload);

    if (error) {
      throw new Error(error.message);
    }

    await ctx.answerPreCheckoutQuery(true);
  } catch (e) {
    if (e instanceof Error) {
      await ctx.answerPreCheckoutQuery(false, {
        error_message: e.message,
      });
    }

    throw e;
  }
});

bot.on('message:successful_payment', async (ctx) => {
  const payment = ctx.message.successful_payment;

  console.log({ payment });

  const { error } = await approveTransaction(
    JSON.parse(payment.invoice_payload).id,
    payment.telegram_payment_charge_id,
  );

  if (error) {
    throw new Error(error.message);
  }

  /**
   * Payment object:
   * payment: {
   *   currency: 'XTR',
   *   total_amount: 1,
   *   invoice_payload: '07887128-6c16-480b-9d36-3cd4bcb2be63',
   *   telegram_payment_charge_id: 'stxwXxZU7SrDlY0N2i6aitQwJgDJ6dtthCGVzIzwPw250L6K7QASDX4AYoJSip1IIKLxdzDe0-t_zcd8M4uE1CZ4mKdhn4vdx-ctbskU6gkQgA',
   *   provider_payment_charge_id: '740341_5',
   * },
   */

  // Уведомляем пользователя
  await ctx.reply('✅ Платеж успешно обработан! Премиум функции активированы.');
});

bot.start();

bot.catch((err) => {
  console.error('Ошибка бота:', err);
});

export default bot;
