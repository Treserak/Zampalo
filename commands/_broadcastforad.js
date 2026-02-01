/*CMD
  command: /broadcastforad
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var msg = Bot.getProperty("adminBroadcast")
Bot.sendMessage("*#Broadcast*\n" + msg)
