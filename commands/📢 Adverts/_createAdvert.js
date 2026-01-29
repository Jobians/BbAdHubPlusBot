/*CMD
  command: /createAdvert
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 📢 Adverts
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (request.message) {
	smartBot.add({ message_id: request.message.message_id });
}

// Parse ad ID and action
const [adIdStr, action] = (params || '').split(' ');
const adId = Number(adIdStr);

// Load data
const draftAdvert = User.getProp('advert_draft', {});
const { adverts: advertFields = {}, titles, types } = smartBot.langData;

// Visible fields (exclude internal ID)
const visibleFields = Object.entries(advertFields).filter(
	([key]) => key !== 'id',
);

// Resolve current advert
let currentAdvert = draftAdvert;

if (action !== 'editing') {
	const adverts = User.getProp('adverts', {});
	const foundAdvert = Object.values(adverts).find(
		(advert) => advert?.id === adId,
	);
	if (foundAdvert) currentAdvert = foundAdvert;
}

// Build advert data with fallbacks
const advertData = {
	ad_refreshed: formatTimeAgo(currentAdvert?.refreshed_at),
};

for (const field of Object.keys(advertFields)) {
	advertData[`ad_${field}`] = currentAdvert[field] ?? 'None';
}

// Resolve advert status
const admittedKeyExists = Object.prototype.hasOwnProperty.call(
	currentAdvert,
	'admitted',
);

const admittedStatusMap = {
	true: titles.status.approved,
	false: titles.status.rejected,
	null: titles.status.moderation,
};

advertData.ad_status = admittedKeyExists
	? admittedStatusMap[currentAdvert.admitted]
	: titles.status.draft;

// Current advert ID for buttons
const advertIdForButtons = currentAdvert.id ?? 'None';

// Generate keyboard rows (2 buttons per row)
const buttonRows = [];
for (let i = 0; i < visibleFields.length; i += 2) {
	buttonRows.push(
		visibleFields.slice(i, i + 2).map(([key, meta]) => ({
			text: meta.label,
			command: `/setAdvert ${key} ${advertIdForButtons}`,
		})),
	);
}

// Add data and keyboard to smartBot
smartBot.add(advertData);

const createAdvertKeyboard = types.keyboard.createAdvertMenu;
createAdvertKeyboard.unshift(...buttonRows);

const advertId = currentAdvert?.id === 'None' ? null : currentAdvert?.id;
if (!advertId) {
	types.keyboard.createAdvertMenu = createAdvertKeyboard
		.map((row) =>
			row.filter(
				(btn) =>
					!btn.command.includes('refresh') && !btn.command.includes('delete'),
			),
		)
		.filter((row) => row.length);
}

