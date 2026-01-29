/*CMD
  command: /dashboard
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 📊 Dashboard
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

const message_id = request.message?.message_id;

if (params === 'deposit') {
	smartBot.run({
		command: '/editMessage',
		options: {
			inline_buttons: '#/keyboard/empty',
			message: smartBot.langData.titles.deposit.amountPrompt,
		},
	});
	return Bot.runCommand('/deposit', { message_id });
}

// Stored adverts and campaigns
const adverts = User.getProp('adverts', {});
const campaigns = User.getProp('campaigns', {});

// Total counts
const adverts_count = Object.keys(adverts).length.toString();
const campaigns_count = Object.keys(campaigns).length.toString();

// User balance
const balance = ResLib.userRes('balance').value().toFixed(2);

smartBot.add({
	balance,
	adverts_count,
	campaigns_count,
	...(message_id && { message_id })
});

