/*CMD
  command: /confirmDelete
  help: 
  need_reply: 
  auto_retry_time: 
  folder: ⚒️ Utils
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

// Extract confirm and cancel commands from parameters
const [confirmDeleteCommand, cancelDeleteCommand] = (params || '')
  .split('||')
  .map((cmd) => cmd.trim());

// Access the confirm delete menu row
const confirmDeleteRow = smartBot.langData.types.keyboard.confirmDeleteMenu[0];

// Assign commands to the Yes and Cancel buttons
const [yesButton, cancelButton] = confirmDeleteRow;
yesButton.command = confirmDeleteCommand || '';
cancelButton.command = cancelDeleteCommand || '';
