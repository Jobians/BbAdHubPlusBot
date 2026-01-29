/*CMD
  command: /deposit
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 📊 Dashboard
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

// Delete the previous message
Api.deleteMessage({ message_id: request.message_id });

const { deposit } = smartBot.langData.titles;

// Ignore cancel command
if (message !== '/cancel') {
	// Convert user message to number
	const amount = Number(message);

	// Validate deposit amount
	if (!Number.isFinite(amount) || amount < deposit.minimum) {
		smartBot.run({
			command: '/editMessage',
			options: {
				inline_buttons: '#/keyboard/empty',
				message: deposit.invalid.replace('{minimum}', deposit.minimum),
			},
		});
		return Bot.runCommand('/deposit', options);
	}

	// Show loading message and remove inline buttons
	smartBot.run({
		command: '/editMessage',
		options: {
			inline_buttons: '#/keyboard/empty',
			message: smartBot.fill('{loadingRequest}'),
		},
	});

	// Retrieve sandbox mode setting
	const sandbox = AdminPanel.getFieldValue({
		panel_name: 'BotConfig',
		field_name: 'OXAPAY_SANDBOX',
	});

	// Create invoice via OxaPay
	return Libs.OxaPayLibV1.apiCall({
		url: '/payment/invoice',
		method: 'post',
		fields: {
		  sandbox,
			amount: amount,
			currency: 'USD',
			on_callback: `/depositWebhook payment ${options.message_id}`,
		},
		on_success: `/depositWebhook invoice ${options.message_id}`,
	});
}

return smartBot.run({
  options,
	command: '/dashboard',
});

