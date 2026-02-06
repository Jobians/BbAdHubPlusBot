/*CMD
  command: /createCampaign
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 📈 Campaign
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

// Helper functions
function saveDraft(draft) {
	User.setProp('campaign_draft', draft, 'json');
}

function toggleValue(current, next) {
	return current === next ? null : next;
}

function handleFieldEdit(field, draft) {
	const fieldData = smartBot.langData.campaigns[field];
	let fieldMessage = removeLeadingEmoji(fieldData.description);

	if (field === 'cpm') {
		fieldMessage = fieldMessage.replace(
			'{min_cpm}',
			smartBot.langData.campaigns.broadcasting_type.types[
				draft.broadcasting_type
			].min_cpm,
		);
	}

	fieldMessage = `<b>${fieldData.label}</b>\n\n${fieldMessage}`;

	Api.editMessageText({
		text: fieldMessage,
		parse_mode: 'HTML',
		message_id: request.message.message_id,
		reply_markup: { inline_keyboard: [] },
	});

	Bot.runCommand('/editCampaignField', {
		campaign_id: draft.id,
		selectedType: field,
		message_id: request.message.message_id,
	});
}

const { campaigns, titles } = smartBot.langData;
const { types } = campaigns.broadcasting_type;
const cpmTemplate = campaigns.cpm.description;

const userAdverts = User.getProp('adverts', {});
const userCampaigns = User.getProp('campaigns', {});

// Parse parameters
const [action, value] = (params || '').split(' ');

// Handle editing existing campaign
if (action === 'edit' && value) {
	const campaignId = Number(value);
	const existingCampaign = userCampaigns[campaignId];

	if (!existingCampaign) {
		return Api.answerCallbackQuery({
      callback_query_id: request.id,
      text: titles.campaign.noData,
      show_alert: true,
    });
	}

	saveDraft({ ...existingCampaign });
}

// Initialize draft for new campaign
const campaign_draft =
	User.getProp('campaign_draft') ||
	Object.fromEntries(Object.keys(campaigns).map((key) => [key, null]));

// Get IDs of adverts used in other campaigns (exclude current draft)
const usedAdvertIds = new Set(
	Object.values(userCampaigns)
		.filter((c) => c.id !== campaign_draft.id)
		.map((c) => c.advert_id)
		.filter(Boolean),
);

// Filter available adverts (exclude used ones)
const availableAdverts = Object.values(userAdverts).filter(
	(ad) => !usedAdvertIds.has(Number(ad.id)),
);

// Exit if no adverts exist or all are used
if (!Object.keys(userAdverts).length || !availableAdverts.length) {
	return Api.answerCallbackQuery({
    callback_query_id: request.id,
    text: titles.advert.needCreateFirst,
    show_alert: true,
  });
}

// Update draft based on user selection
switch (action) {
	case 'advert':
		campaign_draft.advert_id = toggleValue(
			Number(campaign_draft.advert_id),
			Number(value),
		);
		saveDraft(campaign_draft);
		break;

	case 'broadcasting_type':
		if (!campaign_draft.advert_id) {
			return Api.answerCallbackQuery({
        callback_query_id: request.id,
        text: titles.advert.selectFirst,
        show_alert: true,
      });
		}
		campaign_draft.broadcasting_type = toggleValue(
			campaign_draft.broadcasting_type,
			value,
		);
		saveDraft(campaign_draft);
		break;

	case 'cpm':
	case 'sending_limit':
		handleFieldEdit(action, campaign_draft);
		return;
}

// Build message and keyboard
const campaignTypes = Object.values(types)
	.map((t) => {
		const costText = cpmTemplate.replace('{min_cpm}', t.min_cpm);
		return `<b>${t.title}</b>\n${t.description}\n${costText}`;
	})
	.join('\n\n');

const advertRows = Object.values(userAdverts)
	.map((advert, index) => {
		const selected = campaign_draft.advert_id === Number(advert.id);
		return [
			{
				text: `${selected ? '✅ ' : ''}${index + 1}. ${advert.name}`,
				command: `${command.name} advert ${advert.id}`,
			},
		];
	})
	.filter(([button]) => {
		const advertId = Number(button.command.split(' ').pop());
		const isSelected = campaign_draft.advert_id === advertId;

		if (!campaign_draft.advert_id) {
			return !usedAdvertIds.has(advertId);
		}

		return isSelected;
	});

const campaignTypesRows = Object.entries(types).map(([key, t]) => {
	const selected = campaign_draft.broadcasting_type === key;
	const title = removeLeadingEmoji(t.title);

	return {
		text: `${selected ? '✅ ' : ''}${title}`,
		command: `${command.name} broadcasting_type ${key}`,
	};
});

let menuRows = [...advertRows, campaignTypesRows];

if (campaign_draft.broadcasting_type) {
	const pricingControlsRow = ['cpm', 'sending_limit'].map((field) => ({
		text: campaigns[field].label,
		command: `${command.name} ${field}`,
	}));
	menuRows.push(pricingControlsRow);
}

if (isCampaignReadyToSave(campaign_draft)) {
	let saveCampaignRow = [...smartBot.langData.types.keyboard.saveCampaignRow];

	// Toggle campaign (only for existing campaigns)
	if (campaign_draft.id) {
		const toggleText = campaign_draft.enabled
			? titles.toggle.stop
			: titles.toggle.start;

		menuRows.push([
			{
				text: toggleText,
				command: '/saveCampaign toggle',
			},
		]);
	}

	// Remove Refresh button if the draft is new
	if (!campaign_draft.id) {
		saveCampaignRow = saveCampaignRow.filter(
			(btn) => !btn.command.includes('refresh'),
		);
	}

	menuRows.push(saveCampaignRow);
}

const createCampaignKeyboard =
	smartBot.langData.types.keyboard.createCampaignMenu;

createCampaignKeyboard.unshift(...menuRows);

if (!campaign_draft.id) {
	smartBot.langData.types.keyboard.createCampaignMenu =
		createCampaignKeyboard.filter(
			(row) => !row.some((btn) => btn.command.includes('delete')),
		);
}

// Determine message text
let messageText = titles.chooseCampaignType;

if (campaign_draft.broadcasting_type) {
	// Determine campaign status
	const status = !campaign_draft.id
		? titles.status.draft
		: campaign_draft.enabled
			? titles.status.active
			: titles.status.disabled;

	// Format last refreshed time
	const lastRefreshed = campaign_draft.refreshed_at
		? formatTimeAgo(campaign_draft.refreshed_at)
		: '–';

	// Prepare template data
	const templateData = {
		...campaign_draft,
		status,
		refreshed_at: lastRefreshed,
		campaign_id: campaign_draft.id,
		created_at: formatDateOnly(campaign_draft.created_at),
		updated_at: formatDateOnly(campaign_draft.updated_at),
	};

	// Include total_cost only if both fields are available
	if (campaign_draft.cpm != null && campaign_draft.sending_limit != null) {
		templateData.total_cost = calculateTotalCost(
			campaign_draft.cpm,
			campaign_draft.sending_limit,
		);
	}

	// Fill campaign information template
	messageText = fillTemplate(titles.campaignInfo, templateData);
}

// Send payload to smartBot
const payload = {
	message: messageText,
	campaign_types: campaignTypes,
};

if (request.message) {
	payload.message_id = request.message.message_id;
}

smartBot.add(payload);

