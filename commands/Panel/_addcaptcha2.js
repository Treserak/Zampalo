/*CMD
  command: /addcaptcha2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Panel
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var key = Bot.getProperty("admin_chat")
if(user.telegramid == key){
let id=User.getProperty("adminmsgid")
let po= Bot.getProperty("admin_chat")
if(chat.chatid==po){
var b=[
[{title: "🏞 Add Photo", command:"/addcaptcha"}]]
let txt="*Captcha agregado correctamente*\nPueded agregar otra foto."
Bot.sendInlineKeyboard(b,txt,{on_result:"/settatt"})
}
var t = 
Libs.ResourcesLib.anotherChatRes("timm","global")
t.add(1)
Bot.setProperty("Pic"+t.value(),request.photo[0].file_id,"string")
Bot.setProperty("Cap"+t.value(),request.caption,"string")
}else{
return
}
