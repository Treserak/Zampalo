/*CMD
  command: /iteration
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
if (user.telegramid== key){
Bot.sendMessage(iteration_quota.progress+ " Iterations")
}else{
return
}
