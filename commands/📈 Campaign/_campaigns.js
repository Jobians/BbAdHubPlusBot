/*CMD
  command: /campaigns
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 📈 Campaign
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (params === 'clear') {
  User.deleteProp('campaign_draft');
}

const campaigns = User.getProp('campaigns', {});

Object.values(campaigns).forEach((campaign, index) => {
  smartBot.langData.types.keyboard.campaignsMenu.push([
    {
      text: `${index + 1}. ${campaign.advert_title}`,
      command: `/createCampaign edit ${campaign.id}`,
    },
  ]);
});
