/*CMD
  command: /adverts
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 📢 Adverts
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (params === 'cancel') {
	User.deleteProp('advert_draft');
}

const availableAdverts = User.getProp('adverts', {});

Object.values(availableAdverts).forEach((advert, index) => {
	smartBot.langData.types.keyboard.advertsMenu.push([
		{
			text: `${index + 1}. ${advert.name}`,
			command: `/createAdvert ${advert.id}`,
		},
	]);
});

