/*CMD
  command: /promo
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 📣 promocionarme, ⬅️ volver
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
return
}
let promo = Libs.ResourcesLib.userRes("promo");
var name = user.first_name
var prom = promo.value().toFixed(0)
Bot.sendKeyboard("📣 Publicar en el canal\n➕ Depositar,🔁 Exchange\n◀️ Volver","*👤 "+name+" tienes disponible en balance promo un total de :* "+prom+" *BTT.*\n\n*✅ Puedes depositar o hacer un exchange de tu balance a balance promo.*\n\n*🔰 Nota: Después de su depósito ser confirmado automáticamente es agregado a su balance.*\n\n*🔍 Canal de promociones:* @rompelacrisis")
