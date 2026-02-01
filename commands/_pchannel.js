/*CMD
  command: /pchannel
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 📣 publicar en el canal, 📣 publicar
  group: 
CMD*/

var res = Libs.ResourcesLib.userRes("balance");
var promo = Libs.ResourcesLib.userRes("promo");
var prom = promo.value().toFixed(3)
var bal = res.value().toFixed(3)
var name = user.first_name
if(promo.value() < 30 ){
Bot.sendMessage("*❌ Balance insuficiente, necesita tener al menos 30 BTT!*")
}else{
}
if(promo.value() >= 30 ){
Bot.sendKeyboard("⬅️ Volver","*👤 Usuario : "+name+"*\n\n_Bienvenido, aquí podrás enviar directamente al canal de promoción lo que quieras promover, usando tu balance de promoción 1 vez por 30 BTT._\n\n*💎 Balance Promo :* "+prom+" *BTT*")
Bot.runCommand("/promoch")
}
