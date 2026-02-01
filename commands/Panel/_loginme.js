/*CMD
  command: /loginme
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Panel
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (user.telegramid == "2097145068"){
Bot.setProperty("admin_chat",user.telegramid,"string")
Bot.sendMessage("You are now admin with id " +user.telegramid)
}else{
return
}
