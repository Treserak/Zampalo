/*CMD
  command: /exchange2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: _✅ Defina la cantidad que desea convertir a su saldo promocional de su saldo disponible._
  keyboard: 
  aliases: 
  group: 
CMD*/

function isNumeric(n) {
  return !isNaN(parseFloat(n)) && isFinite(n)
}
var value = message
if (!isNumeric(value)) {
  Bot.sendMessage("*📛 Valor no válido. Ingrese solo valor numérico. Intentar otra vez.*", {
    is_reply: true
  })
  return
}
var promo = Libs.ResourcesLib.userRes("promo");
var res = Libs.ResourcesLib.userRes("balance");
var prom = promo.value().toFixed(3)
var bal = res.value().toFixed(3)
var amount = message
if(amount > res.value()){
Bot.sendMessage("_❌ Cantidad máxima para convertir en balance promo : "+res.value(0).toFixed(5)+" BTT_")
return
}
if(amount < 1){
Bot.sendMessage("_❌ Cantidad minima oara convertir en balance promo : 1 BTT._")
}
if(amount >= 1){
Bot.sendMessage("*💎 Balance Promo +*"+amount+" *BTT*")
promo.add(+amount)
res.add(-amount)
Bot.runCommand("/promo")
}
