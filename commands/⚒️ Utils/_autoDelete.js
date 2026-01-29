/*CMD
  command: /autoDelete
  help: 
  need_reply: 
  auto_retry_time: 
  folder: ⚒️ Utils
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (!options) return;

// Message ID from the bot's sent result for scheduled deletion
const scheduledMessageId = options.result?.message_id;
if (scheduledMessageId) {
	Bot.run({
		run_after: 10,
		command: command.name,
		options: { message_id: scheduledMessageId },
	});
}

// Message ID provided for immediate deletion
const immediateMessageId = options.message_id;
if (immediateMessageId) {
	Api.deleteMessage({ message_id: immediateMessageId });
}

