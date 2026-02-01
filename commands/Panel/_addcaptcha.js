/*CMD
  command: /addcaptcha
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Panel
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var key = Bot.getProperty("admin_chat")
if(user.telegramid == key){
var txt = "*🏞 Envié la foto con respuesta*"
Bot.sendMessage(txt)
Bot.runCommand("/addcaptcha2")
}else{
return
}
