/*CMD
  command: /depositWebhook
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 📊 Dashboard
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (options) {
	const [action, message_id] = (params || '').split(' ');

	// Invoice response handling and storage
	if (action === 'invoice' && options.data) {
		if (options.status !== 200) {
			smartBot.add({ error: options.error?.message || options.message });
			return smartBot.run({
        command: '/editMessage',
        options: {
          message_id,
          message: smartBot.params.requestFailed,
          inline_buttons: '#/keyboard/dashboardMenu',
        },
      });
		}

		const { track_id, payment_url, expired_at } = options.data;

		// UTC formatted invoice expiry
		const formattedExpiry = new Date(expired_at * 1000).toUTCString();

		// Store invoice details for later use
		smartBot.add({ track_id, message_id, payment_url, formattedExpiry });
	}

	// Successful payment handling
	if (action === 'payment' && options.status === 'Paid') {
		const amount = options.amount || 0;
		const invoiceKey = `invoice_${options.track_id}`;

		// Process invoice if not already handled
		if (!User.getProp(invoiceKey)) {
			User.setProp(invoiceKey, true, 'boolean');

			// Update user balance
			ResLib.userRes('balance').add(amount);

			// Send deposit confirmation message
			smartBot.run({
				command: '/editMessage',
				options: {
					message_id,
					inline_buttons: '#/keyboard/userMenu',
					message: smartBot.params.deposit.success.replace('{amount}', amount),
				},
			});
		}

		// Webhook acknowledgment (currently buggy, disabled)
		// WebApp.render({ content: 'OK', mime_type: 'text/plain' });
		return;
	}
}

