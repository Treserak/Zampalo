/*CMD
  command: /bbkey
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Panel

  <<ANSWER
Send your new Bb Key :

*⚠️ Attention :*
*Don't give your bb keys to anyone*
  ANSWER
  keyboard: 
  aliases: 
  group: 
CMD*/

var key = Bot.getProperty("admin_chat")
if (user.telegramid == key){
Bot.sendMessage("✅ Done: Your New Bb Api Key is\n "+"`"+message+"`");
Bot.setProperty("Bbkey" , message,"string")
Bot.runCommand("/setup")
}else{
return
}
