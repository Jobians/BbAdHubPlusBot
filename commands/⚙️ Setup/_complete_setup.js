/*CMD
  command: /complete_setup
  help: 
  need_reply: 
  auto_retry_time: 
  folder: ⚙️ Setup
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

// Retrieve OxaPay merchant API key from bot configuration
const merchantKey = AdminPanel.getFieldValue({
  panel_name: 'BotConfig',
  field_name: 'OXAPAY_MERCHANT_KEY',
});

// Exit if merchant key is not configured
if (!merchantKey) return;

// Configure OxaPay library with merchant API key
Libs.OxaPayLibV1.setMerchantApiKey(merchantKey);
