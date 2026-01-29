/*CMD
  command: /editAdField
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 📢 Adverts
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

// Delete the previous message
Api.deleteMessage({ message_id: request.message_id });

const fields = smartBot.langData.adverts;

// Helper functions
function makeEmptyDraft() {
	const draft = {};
	for (const key of Object.keys(fields)) {
		draft[key] = fields[key].default !== undefined ? fields[key].default : '';
	}
	return draft;
}

function getFieldKeyByLabel(label) {
	return Object.keys(fields).find((key) => fields[key].label === label);
}

const { ad_id, fieldName } = options;
const fieldKey = getFieldKeyByLabel(fieldName);

// Ignore cancel command
if (message !== '/cancel') {
	let draft;

	if (ad_id === 'None') {
		// Load or create new draft for a new advert
		draft = User.getProp('advert_draft', makeEmptyDraft());
	} else {
		// Load existing advert into draft
		const adverts = User.getProp('adverts', {});
		const advert = adverts[ad_id];
		if (!advert) return;

		draft = User.getProp('advert_draft', advert);
	}

	// Update the specified field and save draft
	draft[fieldKey] = message;
	User.setProp('advert_draft', draft, 'json');
}

// Continue editing flow
return smartBot.run({ command: `/createAdvert ${ad_id} editing` });

