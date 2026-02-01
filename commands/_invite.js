/*CMD
  command: /invite
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 🐳 invitar, 🕵‍♂ invitar
  group: 
CMD*/

var stat = Bot.getProperty("" + user.telegramid + "")
if (stat == "ban") {
  Bot.sendMessage("*❌ You are banned*")
  return
}
var state = Bot.getProperty("BOT")
if (state == "🛑 Turned OFF") {
  Bot.sendMessage("*🛑 Bot is currently OFF*")
  return
}

let bot2 = "https://t.me/" + bot.name + "?start=" + user.telegramid

let key2 = Bot.getProperty("refcomi", "1")
var yy = key2 / 10
var key = [[{ title: "↗️ Compartir", url: "https://t.me/share/url?url=" + bot2 }]]
let coin = Bot.getProperty("coin", "BTT")

let l1=Libs.ResourcesLib.userRes("ref");
let l2=Libs.ResourcesLib.userRes("ref2");
let l3=Libs.ResourcesLib.userRes("ref3");
let l4=Libs.ResourcesLib.userRes("ref4");
let l5=Libs.ResourcesLib.userRes("ref5");

Bot.sendInlineKeyboard(
  key,
  "*💰 Por referencia:*\n\nNivel 1° : 0.4 BTT\nNivel 2° : 0.2 BTT\nNivel 3° : 0.1 BTT\nNivel 4° : 0.05 BTT\nNivel 5° : 0.01 BTT" +
    "\n\n*🎯 Has invitado : * " +"\n\nNivel°1 : " +l1.value()+ " Usuarios"+"\nNivel°2 : " +l2.value()+ " Usuarios"+"\nNivel°3 : "+l3.value()+ " Usuarios"+ ""+"\n\n*🔗 Tu enlace de referencia es :* " +
    "[" +
    bot2 +
    "]"
)

