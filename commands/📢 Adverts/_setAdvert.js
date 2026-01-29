/*CMD
  command: /setAdvert
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 📢 Adverts
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

const { titles, adverts: fields } = smartBot.langData;

// 1. API response handling
if (content) {
	let message;
	const result = parseApiResponse(content);

	if (!result.ok) {
		smartBot.add({ error: result.error });
		message = smartBot.fill('{requestFailed}');
	} else {
		User.deleteProp('advert_draft');

		const responseData = result.data;
		const adverts = User.getProp('adverts', {});
		const [action, targetId] = (params || '').split(' ');

		if (action === 'DELETE') {
			// Remove advert from storage on successful delete
			if (responseData?.success) {
				delete adverts[targetId];
				message = titles.deleteSuccessful;
			} else {
				message = responseData.message || 'Failed to delete';
			}
		} else {
			// Update or add advert for save/refresh
			if (responseData) {
				adverts[responseData.id] = {
					...responseData,
					refreshed_at: new Date().toISOString(),
				};
			}
			message = smartBot.fill(titles.advert.requestSuccessful);
		}

		User.setProp('adverts', adverts, 'json');
	}

	return smartBot.run({
		command: '/editMessage',
		options: {
			message,
			inline_buttons: '#/keyboard/userMenu',
		},
	});
}

// Parse params
const [action, adId] = (params || '').split(' ');

const isNew = adId === 'None';
const isSave = action === 'save';
const isDelete = action === 'delete';
const isPreview = action === 'preview';
const isRefresh = action === 'refresh';

// 2. Handle advert operations
if (isSave || isPreview || isRefresh || isDelete) {
	const draftAdvert = User.getProp('advert_draft');
	const savedAdverts = User.getProp('adverts', {});
	const existingAdvert = isNew ? null : savedAdverts[adId] || null;

	const currentAdvert = draftAdvert || existingAdvert;
	if (!currentAdvert) {
		return Api.answerCallbackQuery({
			show_alert: true,
			callback_query_id: request.id,
			text: titles.advert.noData,
		});
	}

	// Required field validation
	const missingFields = Object.keys(fields)
		.filter(
			(key) =>
				fields[key].required &&
				(!currentAdvert[key] || currentAdvert[key].toString().trim() === ''),
		)
		.map((key) => fields[key].label);

	if (missingFields.length) {
		return Api.answerCallbackQuery({
			show_alert: true,
			callback_query_id: request.id,
			text: titles.fillRequiredFields.replace(
				'{fields}',
				missingFields.join(', '),
			),
		});
	}

	if (isSave || isRefresh || isDelete) {
		if (isSave) {
			let hasChanges = isNew || !existingAdvert;
			if (!hasChanges) {
				for (const key of Object.keys(fields)) {
					if ((currentAdvert[key] ?? '') !== (existingAdvert[key] ?? '')) {
						hasChanges = true;
						break;
					}
				}
			}

			if (!hasChanges) {
				return Api.answerCallbackQuery({
					show_alert: true,
					callback_query_id: request.id,
					text: titles.advert.noChanges,
				});
			}
		}

		if (isDelete) {
			const campaigns = User.getProp('campaigns', {});
			const isUsed = Object.values(campaigns).some(
				(camp) => camp.advert_id === Number(adId),
			);

			if (isUsed) {
				return Api.answerCallbackQuery({
					show_alert: true,
					callback_query_id: request.id,
					text: titles.advert.usedInCampaign,
				});
			}
		}

		// Loading state before API request
		smartBot.run({
			command: '/editMessage',
			options: {
				message: smartBot.fill('{loadingRequest}'),
				inline_buttons: '#/keyboard/empty',
			},
		});

		// Determine method and endpoint
		let method;
		let endpoint = `/adverts/${adId}`;

		switch (true) {
			case isRefresh:
				method = 'GET';
				break;

			case isDelete:
				method = 'DELETE';
				break;

			case isNew:
				method = 'POST';
				endpoint = '/adverts';
				break;

			default:
				method = 'PATCH';
				break;
		}

		// Make the API request
		return apiRequest({
			method,
			endpoint,
			body: { advert: draftAdvert },
			success: `${command.name} ${method} ${adId}`,
			error: command.name,
		});
	}

	// 3. Preview advert
	if (isPreview) {
		const payload = {
			chat_id: chat.chatid,
			on_result: '/autoDelete',
			parse_mode: currentAdvert.parse_mode,
			reply_markup: {
				inline_keyboard: [
					[
						{
							text: currentAdvert.button_caption,
							url: currentAdvert.button_url,
						},
					],
				],
			},
		};

		if (currentAdvert.pic_url) {
			// Photo preview
			payload.photo = currentAdvert.pic_url;
			payload.caption = currentAdvert.text;

			return Api.sendPhoto(payload);
		} else {
			// Text-only preview
			payload.text = currentAdvert.text;
			return Api.sendMessage(payload);
		}
	}
}

// 4. Field edit context
const label = fields[action]?.label;
if (label) {
	smartBot.add({ fieldName: label, ad_id: adId });
}

