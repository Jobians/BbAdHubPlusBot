/*CMD
  command: lng-hi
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
const currentLang = '🇮🇳 Hinglish';

// Language configuration object
const LANG = {
	commands: {
		'/start': {
			text: '*🌐 Language Configuration*\n\n_Current language:_ *{curLang}*\n\nApni preferred language select karo neeche. Ye setting poore interface mein use hogi aur kabhi bhi change ki ja sakti hai.',
			inline_buttons: '#/keyboard/selectlanguage',
		},

		'/menu': {
			edit: true,
			text: '👋 Welcome to **AdHub.plus**!\n\nTumhara ultimate platform for launching powerful advertising campaigns on Telegram. 🚀\n\n**AdHub.plus** se tum easily apne ad campaigns create, manage aur track kar sakte ho, targeted audience ke saath connect kar sakte ho, aur apni reach maximize kar sakte ho.\n\nChahe tum products, services ya content promote kar rahe ho, hum sab tools provide karte hain jo tumhe succeed karne ke liye chahiye!\n\n👉 Neeche options select karke start karo:',
			inline_buttons: '#/keyboard/userMenu',
		},

		'/dashboard': {
			edit: true,
			message_id: '{message_id}',
			text: '📊 *Dashboard Overview*\n\nWelcome to tumhara control center!\n\n💰 *Balance:* **${balance} USD**\n\nYahan tum apni activity quickly monitor kar sakte ho:\n\n• 📢 Total Adverts: {adverts_count}\n• 📈 Total Campaigns: {campaigns_count}\n\nAdvertising start ya continue karne ke liye funds deposit kar sakte ho.',
			inline_buttons: '#/keyboard/dashboardMenu',
		},

		'/adverts': {
			edit: true,
			text: '📢 *Apne Advertisements Manage karo*\n\nYahan tum apne existing adverts dekh sakte ho, select aur update kar sakte ho, ya naya create kar sakte ho jab chaho.\n\nNeeche buttons use karo kisi advert ko choose karne ya nayi creation start karne ke liye:',
			inline_buttons: '#/keyboard/advertsMenu',
		},

		'/campaigns': {
			edit: true,
			text: '📈 *Campaign Management*\n\nYahan apne advertising campaigns create, view aur manage karo.\n\nCampaign tumhare adverts ko real traffic aur performance tracking se link karta hai.\n\nNeeche option select karo:',
			inline_buttons: '#/keyboard/campaignsMenu',
		},

		'/createAdvert': {
			edit: true,
			parse_mode: 'HTML',
			message_id: '{message_id}',
			link_preview_options: { is_disabled: true },
			text: '⚙️ <b>Advert Settings</b>\n\nNeeche current advert details hain:\n\n<b>Status:</b> {ad_status}\n<b>Refreshed:</b> {ad_refreshed}\n\n<b>Required fields:</b>\n• Title: {ad_name}\n• Description: {ad_text}\n• Button URL: {ad_button_url}\n• Parse Mode: {ad_parse_mode}\n\n<b>Optional fields:</b>\n• Image URL: {ad_pic_url}\n• Button Text: {ad_button_caption}\n\nKis field ko edit karna hai choose karo:',
			inline_buttons: '#/keyboard/createAdvertMenu',
		},

		'/setAdvert': {
			edit: true,
			text: '📝 *"{fieldName}" edit kar rahe ho*\n\n_➡️ Neeche naya value bhejo. Agar man badal jaye, bas /cancel click karo._',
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
			text: '*❌ Validation Failed!*\nTumhara input accept nahi hua kyunki required criteria meet nahi karta.\n\n• {validationResult}',
			message_id: '{message_id}',
			inline_buttons: [
				[{ text: '🔄 Try Again', command: '/createCampaign {selectedType}' }],
			],
		},

		'/confirmDelete': {
			edit: true,
			text: '⚠️ *Kya tum sure ho ki is item ko delete karna hai?*\n\nYe action undo nahi kiya ja sakta.',
			inline_buttons: '#/keyboard/confirmDeleteMenu',
		},

		'/depositWebhook': {
			edit: true,
			message_id: '{message_id}',
			text: '💳 *Invoice #{track_id}*\n\n✨ Tumhara payment ready hai!\nNeeche *"Pay Now"* button tap karke transaction complete karo.\n\n⏰ *Expires:* {formattedExpiry}\n\n🙏 Hamari service use karne ke liye dhanyavaad!',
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
					{ text: '🇮🇳 Hinglish', command: '/setLng hi' },
					{ text: '🇺🇸 English', command: '/setLng en' },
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
					{ text: '🆕 Naya advert', command: '/createAdvert' },
				],
			],

			campaignsMenu: [
				[
					{ text: '🔙 Back', command: '/menu' },
					{ text: '🆕 Naya Campaign', command: '/createCampaign' },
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
			createCampaignMenu: [[{ text: '🔙 Back', command: '/campaigns clear' }]],
			saveCampaignRow: [
				{ text: '🔄 Refresh', command: '/saveCampaign refresh' },
				{ text: '💾 Save Campaign', command: '/saveCampaign' },
			],

			confirmDeleteMenu: [
				[
					{
						text: '🗑️ Haan, Delete',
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
			agoLabel: 'pehle',
			justNowLabel: 'abhi',
		},

		invalidJson: 'Server ne jo data bheja wo samajh nahi aaya (invalid JSON).',
		loadingRequest: '⏳ Please wait… Tumhara request process ho raha hai.',
		fillRequiredFields: '❗ Please sab required fields fill karo:\n{fields}',
		deleteSuccessful:
			'🗑️ Item successfully delete ho gaya!\n\nYe remove ho gaya hai aur recover nahi ho sakta.',
		requestFailed:
			'❌ Server ke saath communicate karna fail hua.\n\nError: {error}\n\nBaad mein try karo.',

		advert: {
			noData: '⚠️ Koi advert data nahi mila.',
			noChanges: 'ℹ️ Is advert mein koi changes detect nahi hue.',
			needCreateFirst: '🚫 Pehle ek advert create karo.',
			usedInCampaign:
				'🚫 Ye advert campaign mein use ho raha hai aur delete nahi ho sakta.',
			selectFirst:
				'⚠️ Broadcasting type choose karne se pehle pehle ek advert select karo.',
			requestSuccessful:
				'✅ Tumhara advertisement successfully process ho gaya!\n\nAb tum is advert ke saath campaign create kar sakte ho.\n\nStart karne ke liye **Campaign** button click karo.',
		},

		campaign: {
			requestSuccessful:
				'✅ Campaign successfully process ho gaya!\n\nSab save ho gaya hai. Tum ise review, settings adjust ya kabhi bhi launch kar sakte ho.',
			noData: '⚠️ Koi campaign data nahi mila.',
			insufficientBalance:
				'⚠️ Tumhare paas enough balance nahi hai is campaign ko create karne ke liye. Total cost {total} USD hai.',
			noChanges: 'ℹ️ Is campaign mein koi changes detect nahi hue.',
		},

		chooseCampaignType:
			'📢 <b>Campaign Type choose karo</b>\n\n{campaign_types}',

		campaignInfo:
			'📊 <b>Campaign Information Overview</b>\n<i>Ye summary tumhare campaign ke key details aur progress dikhata hai.</i>\n\n📌 <b>General</b>\n• ID: {campaign_id}\n• Status: {status}\n• Created: {created_at}\n• Updated: {updated_at}\n• Refreshed: {refreshed_at}\n\n📡 <b>Delivery</b>\n• Type: {broadcasting_type}\n• CPM: {cpm}\n• Sending Limit: {sending_limit}\n• Delivered: {sending_count}\n\n💰 <b>Cost</b>\n• Total Kharcha: ${total_cost}\n\n📢 <b>Advert</b>\n• Advert ID: {advert_id}',

		deposit: {
			minimum: 1,
			amountPrompt:
				'*💳 Deposit Amount*\n\nEnter karo amount jo tum deposit karna chahte ho (USD).\n\nAgar man badal jaye, /cancel click karo.',
			invalid:
				'❌ Invalid deposit amount.\n\nAmount number hona chahiye aur {minimum} se zyada ya equal hona chahiye.\nPlease dobara try karo ya /cancel click karo.',
			success:
				'✅ *Deposit Successful!*\n\n💵 Tum successfully *${amount} USD* add kar chuke ho account mein.\n\n🚀 Ab tum apna balance use karke campaigns run kar sakte ho.\n🔗 Neeche buttons tap karo continue karne ke liye.',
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
			description: 'Is campaign mein use hone wale advert ka ID.',
		},

		broadcasting_type: {
			required: true,
			label: 'Broadcasting Type',
			types: {
				active_ad: {
					title: '⚡ Active AD',
					description:
						'Advertisements users ko dikhaye jaate hain har approx 10th message ke baad.\n' +
						'<b>⏳ Delivery:</b> kuch days\n' +
						'<b>📊 User activity:</b> very high',
					min_cpm: 0.5,
				},

				instant_ad: {
					title: '⏱️ Mass 24h',
					description:
						'Advertisements sab users ko bheje jaate hain jo last 24 hours mein active rahe hain.\n' +
						'<b>⏳ Delivery:</b> fast\n' +
						'<b>📊 User activity:</b> high',
					min_cpm: 0.7,
				},

				instant_cold_ad: {
					title: '🌐 All Users AD',
					description:
						'Advertisements sab users ko bheje jaate hain, including inactive users.\n' +
						'<b>⏳ Delivery:</b> fast\n' +
						'<b>📊 User activity:</b> average',
					min_cpm: 0.09,
				},
			},
		},

		cpm: {
			required: true,
			label: '💰 Set CPM (USD)',
			description: '<b>💰 Cost:</b> {min_cpm} USD per 1000 sending se start',
			validation: {
				minimum: 'CPM value kam se kam {min_cpm} USD honi chahiye.',
			},
		},

		sending_limit: {
			required: true,
			label: '📊 Set Sending Limit',
			description: 'Maximum users jinko advertisement bheja jayega.',
			minimum: 1000,
			validation: {
				minimum: 'Sending limit kam se kam {minimum} hona chahiye.',
			},
		},
	},
};

smartBot.setupLng('hi', LANG);

