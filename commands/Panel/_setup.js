/*CMD
  command: /setup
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
if (user.telegramid == key){
let key = Bot.getProperty("Prkey")
let key2 = Bot.getProperty("Pukey")
let key3 = Bot.getProperty("Bbkey")
Libs.CoinPayments.setPrivateKey(""+key+"");
Libs.CoinPayments.setPublicKey(""+key2+"");
Libs.CoinPayments.setBBApiKey(""+key3+"");
Bot.sendMessage("OK")
}else{
return
}

