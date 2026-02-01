/*CMD
  command: /account
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 🗃️ mi perfil
  group: 
CMD*/

if (request.data) {
  var message_id = request.message.message_id
  var chat_id = request.message.chat.id

  Api.deleteMessage({
    chat_id: chat_id,
    message_id: message_id
  })
}
var stat = Bot.getProperty(""+user.telegramid+"")
if (stat=="ban"){
Bot.sendMessage("*❌ You are banned*");
return
}
var state = Bot.getProperty("BOT")
if (state=="🛑 Turned OFF"){
Bot.sendMessage("*🛑 Bot is currently OFF*");
return
}
var time = Libs.DateTimeFormat.format(new Date(),"dd/m/yyyy h:M:s T")+"M"
let res = Libs.ResourcesLib.userRes("balance");
let withdraw = Libs.ResourcesLib.userRes("withdraw");
var key = [[{title:"🔄 Actualizar",command:"/update"}]]

Bot.sendInlineKeyboard(key,"*🗃️ Mi Perfil *\n\n◽ Usuario: " +user.first_name+ "\n◽ Usuario ID: "+user.telegramid+"\n◽ Balance: "+res.value().toFixed(8) +" BTT\n◽ Total Retirado: "+withdraw.value().toFixed(8)+" BTT")
