/*CMD
  command: /setwallet
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 🔰 cartera
  group: 
CMD*/

var stat = Bot.getProperty(""+user.telegramid+"")
if (stat=="ban"){
Bot.sendMessage("*❌ You are banned*");
return
}
var state = Bot.getProperty("BOT")
if (state=="🛑 Turned OFF"){
Bot.sendMessage("*🛑 Bot is currently OFF*");
}else{
let wallet = User.getProperty("wallet")
if(wallet==undefined){
var button = [
[{title : "💼 Establecer/cambiar cartera" , command : "/wallet"}]
]
Bot.sendInlineKeyboard(button,"*💡 Su billetera BTT configurada actualmente es : * `no establecida`\n\n💹 Se utilizará para *todos los retiros futuros.*");
}else{
var button = [
[{title : "💼 Establecer/cambiar cartera" , command : "/wallet"}]
]
Bot.sendInlineKeyboard(button,"*💡 Su billetera BTT configurada actualmente es :* \n `"+wallet+"`\n\n💹 Se utilizará para *todos los retiros futuros.*");
}
}
