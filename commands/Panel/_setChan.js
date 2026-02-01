/*CMD
  command: /setChan
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Panel

  <<ANSWER
📦 *Send Payments Channel Username with @ :*

Example : @SadielUpdate
  ANSWER
  keyboard: 
  aliases: 
  group: 
CMD*/

var key = Bot.getProperty("admin_chat")
if (user.telegramid== key){
Bot.setProperty("channel",message, "params");
Bot.sendMessage("✅ Channel " +message+ " Has Been Set");
}else{
return
}

