/*CMD
  command: @
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 🔩 SmartBot
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

// References: https://help.bots.business/smart-bot/smartbot#creating-an-instance-of-smartbot

let smartBot = new SmartBot({
	//debug: true
});

// Reusable HTTP request function for adhub.plus API
function apiRequest(options) {
	if (!options || !options.method || !options.endpoint) {
		throw new Error('apiRequest: method and endpoint are required');
	}

	const apiKey = AdminPanel.getFieldValue({
		panel_name: 'BotConfig',
		field_name: 'ADHUB_API_KEY',
	});

	const request = {
		url: 'https://adhub.plus/api/v1' + options.endpoint,
		success: options.success,
		headers: {
			Authorization: apiKey,
			'content-type': 'application/json',
			...(options.headers || {}),
		},
	};

	if (options.body) request.body = options.body;
	if (options.error) request.error = options.error;

	let method = options.method.toLowerCase();
	if (method === 'patch') {
		method = 'post';
		request.headers['X-HTTP-Method-Override'] = 'PATCH';
	}

	HTTP[method](request);
}

function parseApiResponse(content) {
	try {
		const { error, errors, data } = JSON.parse(content);

		if (error) {
			return {
				ok: false,
				error: errors?.length ? errors.join('\n') : error,
			};
		}

		return { ok: true, data };
	} catch {
		return {
			ok: false,
			error: smartBot.langData.titles.invalidJson,
		};
	}
}

function removeLeadingEmoji(str) {
	const strippedStr = str.replace(/<\/?[^>]+(>|$)/g, '');
	return strippedStr.replace(/^\p{Extended_Pictographic}+\s*/u, '');
}

function isCampaignReadyToSave(draft) {
	return (
		draft.advert_id &&
		draft.broadcasting_type &&
		typeof draft.cpm === 'number' &&
		typeof draft.sending_limit === 'number'
	);
}

function fillTemplate(template, values) {
	return template.replace(/\{(\w+)\}/g, (_, key) => {
		return values[key] ?? '–';
	});
}

function formatTimeAgo(timestamp) {
	if (!timestamp) return '–';

	const now = Date.now();
	const { timeUnits } = smartBot.langData.titles;
	const elapsedMs = now - new Date(timestamp).getTime();

	const units = [
		{ key: 'day', ms: 1000 * 60 * 60 * 24 },
		{ key: 'hour', ms: 1000 * 60 * 60 },
		{ key: 'minute', ms: 1000 * 60 },
		{ key: 'second', ms: 1000 },
	];

	for (const { key, ms } of units) {
		const amount = Math.floor(elapsedMs / ms);
		if (amount > 0) {
			const label =
				amount === 1 ? timeUnits[key].singular : timeUnits[key].plural;
			return `${amount} ${label} ${timeUnits.agoLabel}`;
		}
	}

	return timeUnits.justNowLabel;
}

function formatDateOnly(ts) {
	return ts?.split('T')[0] ?? '–';
}

function calculateTotalCost(baseCpm, sendingLimit) {
	const adminPercentRaw = AdminPanel.getFieldValue({
		panel_name: 'BotConfig',
		field_name: 'ADMIN_PROFIT_PERCENT',
	});
	const adminPercent =
		Number(adminPercentRaw) >= 0 ? Number(adminPercentRaw) : 0;

	if (baseCpm <= 0 || sendingLimit <= 0) return 0;

	const finalCpm = baseCpm * (1 + adminPercent / 100);
	const totalCost = (sendingLimit / 1000) * finalCpm;

	return Number(totalCost.toFixed(2));
}

