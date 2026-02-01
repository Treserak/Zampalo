/*CMD
  command: /status
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 📊 estado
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
let deposit = Libs.ResourcesLib.userRes("deposit")
let withdraw = Libs.ResourcesLib.userRes("withdraw")
let currency = "BTT" // Set Your Currency
let userPayment = Libs.ResourcesLib.anotherChatRes("userpayment", "global")
let tota = Libs.ResourcesLib.anotherChatRes("tota", "global")
let bonn = Libs.ResourcesLib.anotherChatRes("bonn", "global")
let coin = Bot.getProperty("coin", "BTT")
let x = Bot.getProperty("Minw","1")
let z = x / 10
let key = Bot.getProperty("refcomi","1")
var yy = key / 10
Bot.sendMessage(
  "*📊 Estadísticas del Bot*\n\n📆 Lanzado: 07/07/2021\n\n👤 Usuarios totales : " +
    tota.value().toFixed() +
    " Usuarios " +
    "\n\n📤 Total Retirado : " +
    userPayment.value().toFixed(8) +
    " " +
    coin + ""
)
