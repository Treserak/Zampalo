/*CMD
  command: /broadU
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Panel
  answer: Input Message to Broadcast :
  keyboard: 
  aliases: 
  group: 
CMD*/

var key = Bot.getProperty("admin_chat")
if (user.telegramid == key){
Bot.runAll({ 
command: "/broadU2",
for_chats: "private-chats",
options: {msg: message}
})
}else{
return
}
