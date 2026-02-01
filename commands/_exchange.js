/*CMD
  command: /exchange
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 🔁 exchange
  group: 
CMD*/

var res = Libs.ResourcesLib.userRes("balance");
var promo = Libs.ResourcesLib.userRes("promo");
var prom = promo.value().toFixed(3)
var bal = res.value().toFixed(3)
var name = user.first_name
if(res.value() < 1 ){
Bot.sendMessage("*❌ Balance insuficiente, debes tener al menos 1 BTT!*")
}else{
}
if(res.value() >= 1 ){
Bot.sendKeyboard("⬅️ Volver","*👤 Usuario : "+name+"\n\n🏦 Balance Disponible :* "+bal+" *BTT*"+"\n\n*💎 Balance Promo :* "+prom+" *BTT*")
Bot.runCommand("/exchange2")
}





//if (amount >= 3 && amount <= 1000) {
