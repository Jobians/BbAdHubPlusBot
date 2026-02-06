/*CMD
  command: /setup
  help: 
  need_reply: false
  auto_retry_time: 
  folder: ⚙️ Setup

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.sendMessage('⚠️ Setup command NOT executed. See /setup code for details.');
// after setup you need to comment this line:
return

// Define supported languages for the bot
const languages = ['en', 'hi'];

// Run language setup commands for each language
let cmdName;
for (let i in languages) {
  cmdName = 'lng-' + languages[i];
  Bot.run({ command: cmdName });
}

const panel = {
  title: 'Bot Settings',
  description: 'General bot configuration',
  index: 0,
  icon: 'settings',
  button_title: 'SAVE',
  on_saving: {
    command: '/complete_setup'
  },
  fields: [
    {
      name: 'ADHUB_API_KEY',
      title: 'AdHub.plus API Key',
      description: 'API key for AdHub.plus integration',
      type: 'password',
      placeholder: 'e.g. adhub_xxxxxxxxxxxxxxxxxxxx',
      value: ''
    },
    {
      name: 'OXAPAY_MERCHANT_KEY',
      title: 'OxaPay Merchant Key',
      description: 'Enter your OxaPay merchant key here',
      type: 'password',
      placeholder: 'e.g. oxapay_xxxxxxxxxxxxxxxxxxxx',
      value: ''
    },
    {
      name: 'OXAPAY_SANDBOX',
      title: 'Enable OxaPay Sandbox',
      description: 'Check to use sandbox mode for testing payments',
      type: 'checkbox',
      value: false
    },
    {
      name: 'ADMIN_PROFIT_PERCENT',
      title: 'Admin Profit %',
      description: 'Set your profit percentage to add to CPM and total campaign cost',
      type: 'integer',
      placeholder: 'e.g. 5',
      value: 1
    }
  ]
};

// Register the configuration panel
AdminPanel.setPanel({
  panel_name: 'BotConfig',
  data: panel
});

Bot.sendMessage(
  '✅ Setup panel created successfully.\n\n⚠️ Please go to the Bots.Business app and configure the Admin Panel *before using the bot* to avoid any errors.'
);
