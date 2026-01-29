/*CMD
  command: /editCampaignField
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 📈 Campaign
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

// Delete the original user message
Api.deleteMessage({ message_id: request.message_id });

const { campaigns } = smartBot.langData;
const { campaign_id, selectedType } = options;

// Get the draft or the existing campaign
const campaign_draft = campaign_id
	? User.getProp('campaigns')[campaign_id]
	: User.getProp('campaign_draft');

const field = campaigns[selectedType];
if (!campaign_draft || !field) return;

// Parse the input value
const newValue = parseFloat(message);

function validateField(type, value) {
	// CPM validation
	if (type === 'cpm') {
		const minCpm =
			campaigns.broadcasting_type.types[campaign_draft.broadcasting_type]
				.min_cpm;
		if (isNaN(value) || value < minCpm) {
			return field.validation.minimum.replace('{min_cpm}', minCpm);
		}
	}

	// Sending limit validation
	if (type === 'sending_limit') {
		if (isNaN(value) || value < field.minimum) {
			return field.validation.minimum.replace('{minimum}', field.minimum);
		}
	}

	return true;
}

const validationResult = validateField(selectedType, newValue);
if (validationResult === true) {
	// Passed validation update draft and run edit command
	campaign_draft[selectedType] = newValue;
	User.setProp('campaign_draft', campaign_draft);
	return smartBot.run({ command: '/createCampaign edit' });
}

smartBot.add({ validationResult });

