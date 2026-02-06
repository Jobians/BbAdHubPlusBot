/*CMD
  command: /saveCampaign
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 📈 Campaign
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

const { titles } = smartBot.langData;

if (content) {
	let message;
	const result = parseApiResponse(content);

	if (!result.ok) {
		smartBot.add({ error: result.error });
		message = smartBot.fill('{requestFailed}');
	} else {
		User.deleteProp('campaign_draft');

		const responseData = result.data;
		const campaigns = User.getProp('campaigns', {});
		const [action, targetId] = (params || '').split(' ');

		if (action === 'DELETE') {
			// Remove campaign from storage on successful delete
			if (responseData?.success) {
				delete campaigns[targetId];
				message = titles.deleteSuccessful;
			} else {
				message = responseData.message;
			}
		} else {
			// Update or add campaign for save/refresh
			if (responseData) {
				const { id: campaignId, sending_limit, cpm: baseCpm } = responseData;
				if (!campaigns[campaignId]) {
				  // Total cost including admin percentage
					const cost = calculateTotalCost(baseCpm, sending_limit);
					ResLib.userRes('balance').remove(cost);
				}

				campaigns[campaignId] = {
					...responseData,
					refreshed_at: new Date().toISOString(),
				};
			}
			message = smartBot.fill(titles.campaign.requestSuccessful);
		}

		User.setProp('campaigns', campaigns, 'json');
	}

	return smartBot.run({
    command: '/editMessage',
    options: {
      message,
      inline_buttons: '#/keyboard/userMenu'
    }
  });
}

// get current draft
const draft = User.getProp('campaign_draft');
if (!draft) {
	return Api.answerCallbackQuery({
    show_alert: true,
    callback_query_id: request.id,
    text: titles.campaign.noData
  });
}

// check for missing required fields
const fields = smartBot.langData.campaigns;
const missingFields = [];

for (let key of Object.keys(fields)) {
	if (fields[key].required && draft[key] == null) {
		missingFields.push(fields[key].label);
	}
}

if (missingFields.length > 0) {
	return Api.answerCallbackQuery({
    show_alert: true,
    callback_query_id: request.id,
    text: titles.fillRequiredFields.replace(
      '{fields}',
      missingFields.join(', ')
    )
  });
}

// determine if user is editing an existing campaign
const isEditing = Boolean(draft.id);
const isToggle = params === 'toggle';
const isDelete = params === 'delete';
const isRefresh = params === 'refresh';
const cachedCampaigns = User.getProp('campaigns', {});
const cachedCampaign = isEditing ? cachedCampaigns[draft.id] || null : null;

// Only check if draft differs from cached campaign when NOT refreshing
if (!isRefresh && !isToggle && !isDelete) {
	let isDifferent = !cachedCampaign;

	if (isEditing && cachedCampaign) {
		for (let key of Object.keys(fields)) {
			const dVal = draft[key] ?? null;
			const cVal = cachedCampaign[key] ?? null;
			if (dVal !== cVal) {
				isDifferent = true;
				break;
			}
		}
	}

	if (!isDifferent) {
		return Api.answerCallbackQuery({
    show_alert: true,
    callback_query_id: request.id,
    text: titles.campaign.noChanges
  });
	}
}

if (!isEditing) {
	// Total cost including admin percentage
	const totalCost = calculateTotalCost(draft.cpm, draft.sending_limit);

	// Check if user has sufficient balance
	if (!ResLib.userRes('balance').have(totalCost)) {
		return Api.answerCallbackQuery({
			show_alert: true,
			callback_query_id: request.id,
			text: titles.campaign.insufficientBalance.replace('{total}', total),
		});
	}
}

// show loading state while sending request
smartBot.run({
	command: '/editMessage',
	options: {
		inline_buttons: '#/keyboard/empty',
		message: smartBot.fill('{loadingRequest}'),
	},
});

// Determine base endpoint and HTTP method
let method;
let endpointBase = draft.id ? `/campaigns/${draft.id}` : '/campaigns';

switch (true) {
	case isToggle:
		method = 'POST';
		endpointBase += '/toggle';
		break;

	case isRefresh:
		method = 'GET';
		break;

	case isDelete:
		method = 'DELETE';
		break;

	case isEditing:
		method = 'PATCH';
		break;

	default:
		method = 'POST';
		endpointBase = '/campaigns';
		break;
}

const body = { campaign: draft };

// Send API request
return apiRequest({
	method,
	endpoint: endpointBase,
	body,
	success: `${command.name} ${method} ${draft?.id}`,
	error: command.name,
});

