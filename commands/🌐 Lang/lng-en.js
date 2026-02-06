/*CMD
  command: lng-en
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 🌐 Lang
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

// References: https://help.bots.business/smart-bot/lang-file
const currentLang = '🇺🇸 English';

// Language configuration object
const LANG = {
	commands: {
		'/start': {
			text: '*🌐 Language Configuration*\n\n_Current language:_ *{curLang}*\n\nPlease select your preferred language below. This setting will be used throughout the interface and can be changed at any time.',
			inline_buttons: '#/keyboard/selectlanguage',
		},

		'/menu': {
			edit: true,
			text: "👋 Welcome to **AdHub.plus**!\n\nYour ultimate platform for launching powerful advertising campaigns on Telegram. 🚀\n\nWith **AdHub.plus**, you can easily create, manage, and track your ad campaigns, connect with a targeted audience, and maximize your reach.\n\nWhether you're promoting products, services, or content, we provide all the tools you need to succeed!\n\n👉 Choose from the options below to get started:",
			inline_buttons: '#/keyboard/userMenu',
		},

		'/dashboard': {
			edit: true,
			message_id: '{message_id}',
			text: '📊 *Dashboard Overview*\n\nWelcome to your control center!\n\n💰 *Balance:* **${balance} USD**\n\nHere you can quickly monitor your activity:\n\n• 📢 Total Adverts: {adverts_count}\n• 📈 Total Campaigns: {campaigns_count}\n\nYou can deposit funds to start or continue advertising.',
			inline_buttons: '#/keyboard/dashboardMenu',
		},

		'/adverts': {
			edit: true,
			text: '📢 *Manage your Advertisements*\n\nHere you can view, select, and update your existing adverts, or create a new one whenever you need.\n\nUse the buttons below to choose an advert or start a new creation:',
			inline_buttons: '#/keyboard/advertsMenu',
		},

		'/campaigns': {
			edit: true,
			text: '📈 *Campaign Management*\n\nCreate, view, and manage your advertising campaigns here.\n\nA campaign links your adverts to real traffic and performance tracking.\n\nChoose an option below:',
			inline_buttons: '#/keyboard/campaignsMenu',
		},

		'/createAdvert': {
			edit: true,
			parse_mode: 'HTML',
			message_id: '{message_id}',
			link_preview_options: { is_disabled: true },
			text: '⚙️ <b>Advert Settings</b>\n\nBelow are the current advert details:\n\n<b>Status:</b> {ad_status}\n<b>Refreshed:</b> {ad_refreshed}\n\n<b>Required fields:</b>\n• Title: {ad_name}\n• Description: {ad_text}\n• Button URL: {ad_button_url}\n• Parse Mode: {ad_parse_mode}\n\n<b>Optional fields:</b>\n• Image URL: {ad_pic_url}\n• Button Text: {ad_button_caption}\n\nChoose a field to edit:',
			inline_buttons: '#/keyboard/createAdvertMenu',
		},

		'/setAdvert': {
			edit: true,
			text: '📝 *Editing "{fieldName}"*\n\n_➡️ Please send the new value below. If you change your mind, just click /cancel._',
			run: { command: '/editAdField' },
			inline_buttons: [],
		},

		'/createCampaign': {
			edit: true,
			text: '{message}',
			parse_mode: 'HTML',
			message_id: '{message_id}',
			inline_buttons: '#/keyboard/createCampaignMenu',
		},

		'/editCampaignField': {
			edit: true,
			text: '*❌ Validation Failed!*\nYour input could not be accepted because it does not meet the required criteria.\n\n• {validationResult}',
			message_id: '{message_id}',
			inline_buttons: [
				[{ text: '🔄 Try Again', command: '/createCampaign {selectedType}' }],
			],
		},

		'/confirmDelete': {
			edit: true,
			text: '⚠️ *Are you sure you want to delete this item?*\n\nThis action cannot be undone.',
			inline_buttons: '#/keyboard/confirmDeleteMenu',
		},

		'/depositWebhook': {
			edit: true,
			message_id: '{message_id}',
			text: '💳 *Invoice #{track_id}*\n\n✨ Your payment is ready!\nPlease tap the *"Pay Now"* button below to complete your transaction.\n\n⏰ *Expires:* {formattedExpiry}\n\n🙏 Thank you for using our service!',
			inline_buttons: [
				[
					{ text: '💳 Pay Now', url: '{payment_url}' },
					{ text: '🔙 Back', command: '/dashboard' },
				],
			],
		},

		'/editMessage': {
			edit: true,
			text: '{message}',
			message_id: '{message_id}',
			inline_buttons: '{inline_buttons}',
		},
	},

	types: {
		keyboard: {
			empty: [],
			selectlanguage: [
				[
					{ text: '🇺🇸 English', command: '/setLng en' },
					{ text: '🇮🇳 Hinglish', command: '/setLng hi' },
				],
			],

			userMenu: [
				[{ text: '📊 Dashboard', command: '/dashboard' }],
				[
					{ text: '📈 Campaigns', command: '/campaigns' },
					{ text: '📢 Adverts', command: '/adverts' },
				],
			],

			advertsMenu: [
				[
					{ text: '🔙 Back', command: '/menu' },
					{ text: '🆕 New advert', command: '/createAdvert' },
				],
			],

			campaignsMenu: [
				[
					{ text: '🔙 Back', command: '/menu' },
					{ text: '🆕 New Campaign', command: '/createCampaign' },
				],
			],

			dashboardMenu: [
				[{ text: '💳 Deposit', command: '/dashboard deposit' }],
				[{ text: '🔙 Back', command: '/menu' }],
			],

			createAdvertMenu: [
				[{ text: '👀 Preview', command: '/setAdvert preview {ad_id}' }],
				[
					{
						text: '🗑️ Delete',
						command:
							'/confirmDelete /setAdvert delete {ad_id} || /createAdvert {ad_id}',
					},
					{ text: '🔄 Refresh', command: '/setAdvert refresh {ad_id}' },
				],
				[
					{ text: '🔙 Cancel', command: '/adverts cancel' },
					{ text: '💾 Save Advert', command: '/setAdvert save {ad_id}' },
				],
			],
			// Automatically generated later
			createCampaignMenu: [
				/*[
					{
						text: '🗑️ Delete Campaign',
						command:
							'/confirmDelete /saveCampaign delete || /createCampaign {campaign_id}',
					},
				],*/
				[{ text: '🔙 Back', command: '/campaigns clear' }],
			],
			saveCampaignRow: [
				{ text: '🔄 Refresh', command: '/saveCampaign refresh' },
				{ text: '💾 Save Campaign', command: '/saveCampaign' },
			],

			confirmDeleteMenu: [
				[
					{
						text: '🗑️ Yes, Delete',
						command: '',
					},
					{
						text: '❌ Cancel',
						command: '',
					},
				],
			],
		},
	},

	titles: {
		curLang: currentLang,
		status: {
			draft: '📝 Draft',
			active: '🟢 Active',
			disabled: '🔴 Disabled',
			approved: '🟢 Approved',
			rejected: '🔴 Rejected',
			moderation: '🟡 In moderation',
		},
		toggle: {
			start: '▶️ Start campaign',
			stop: '⏸ Stop campaign',
		},

		timeUnits: {
			day: { singular: 'day', plural: 'days' },
			hour: { singular: 'hour', plural: 'hours' },
			minute: { singular: 'minute', plural: 'minutes' },
			second: { singular: 'second', plural: 'seconds' },
			agoLabel: 'ago',
			justNowLabel: 'just now',
		},

		// General messages
		invalidJson: 'The server sent data we couldn’t understand (invalid JSON).',
		loadingRequest: '⏳ Please wait… Processing your request.',
		fillRequiredFields: '❗ Please fill all required fields:\n{fields}',
		deleteSuccessful:
			'🗑️ The item has been successfully deleted!\n\nIt has been removed and cannot be recovered.',
		requestFailed:
			'❌ Failed to communicate with the server.\n\nError: {error}\n\nPlease try again later.',

		// Advert-specific messages
		advert: {
			noData: '⚠️ No advert data found.',
			noChanges: 'ℹ️ No changes detected for this advert.',
			needCreateFirst: '🚫 You need to create an advert first.',
			usedInCampaign:
				'🚫 This advert is used in a campaign and cannot be deleted.',
			selectFirst:
				'⚠️ Please select an advert first before choosing a broadcasting type.',
			requestSuccessful:
				'✅ Your advertisement has been successfully processed!\n\nYou can now create a campaign with this advertisement.\n\nClick the **Campaign** button below to get started.',
		},

		// Campaign-specific messages
		campaign: {
			requestSuccessful:
				'✅ Campaign processed successfully!\n\nEverything is saved. You can review it, adjust settings, or launch your campaign anytime.',
			noData: '⚠️ No campaign data found.',
			insufficientBalance:
				'⚠️ You don’t have enough balance to create this campaign. The total cost is {total} USD.',
			noChanges: 'ℹ️ No changes detected for this campaign.',
		},

		// Other top-level messages
		chooseCampaignType: '📢 <b>Choose a Campaign Type</b>\n\n{campaign_types}',

		campaignInfo:
			'📊 <b>Campaign Information Overview</b>\n<i>This summary shows the key details and progress of your campaign.</i>\n\n📌 <b>General</b>\n• ID: {campaign_id}\n• Status: {status}\n• Created: {created_at}\n• Updated: {updated_at}\n• Refreshed: {refreshed_at}\n\n📡 <b>Delivery</b>\n• Type: {broadcasting_type}\n• CPM: {cpm}\n• Sending Limit: {sending_limit}\n• Delivered: {sending_count}\n\n💰 <b>Cost</b>\n• Total Cost: ${total_cost}\n\n📢 <b>Advert</b>\n• Advert ID: {advert_id}',

		deposit: {
			minimum: 1,
			amountPrompt:
				'*💳 Deposit Amount*\n\nEnter the amount you want to deposit (USD).\n\nIf you change your mind, just click /cancel.',
			invalid:
				'❌ Invalid deposit amount.\n\nThe amount must be a number greater than or equal to {minimum}.\nPlease try again or click /cancel to abort.',
			success:
				'✅ *Deposit Successful!*\n\n💵 You have successfully added *${amount} USD* to your account.\n\n🚀 You can now use your balance to run campaigns.\n🔗 Tap the buttons below to continue.',
		},
	},

	adverts: {
		id: { required: false, label: 'Advert ID', default: 'None' },
		name: { required: true, label: '✏️ Title' },
		text: { required: true, label: '📝 Description' },
		button_url: { required: true, label: '🔗 Button URL' },
		parse_mode: { required: true, label: '🧩 Parse Mode', default: 'Markdown' },
		pic_url: { required: false, label: '🖼 Image URL' },
		button_caption: { required: true, label: '🔘 Button Text' },
	},

	campaigns: {
		advert_id: {
			required: true,
			label: 'Advert ID',
			description: 'ID of the advert that will be used in this campaign.',
		},

		broadcasting_type: {
			required: true,
			label: 'Broadcasting Type',
			types: {
				active_ad: {
					title: '⚡ Active AD',
					description:
						'Advertisements are shown to users after approximately every 10th message they send to the bot.\n' +
						'<b>⏳ Delivery:</b> several days\n' +
						'<b>📊 User activity:</b> very high',
					min_cpm: 0.5,
				},

				instant_ad: {
					title: '⏱️ Mass 24h',
					description:
						'Advertisements are sent to all users who have been active in the last 24 hours.\n' +
						'<b>⏳ Delivery:</b> fast\n' +
						'<b>📊 User activity:</b> high',
					min_cpm: 0.7,
				},

				instant_cold_ad: {
					title: '🌐 All Users AD',
					description:
						'Advertisements are sent to all users in the database, including inactive users.\n' +
						'<b>⏳ Delivery:</b> fast\n' +
						'<b>📊 User activity:</b> average',
					min_cpm: 0.09,
				},
			},
		},

		cpm: {
			required: true,
			label: '💰 Set CPM (USD)',
			description: '<b>💰 Cost:</b> from {min_cpm} USD per 1000 sending',
			validation: {
				minimum: 'The CPM value must be at least {min_cpm} USD.',
			},
		},

		sending_limit: {
			required: true,
			label: '📊 Set Sending Limit',
			description: 'Maximum number of users the advertisement will be sent to.',
			minimum: 1000,
			validation: {
				minimum:
					'The sending limit must be greater than or equal to {minimum}.',
			},
		},
	},
};

smartBot.setupLng('en', LANG);

