/*CMD
  command: /trx
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var state = Bot.getProperty("STOP")
if (state=="🛑 Turned OFF"){
Bot.sendMessage("*🛑 Withdraw is currently disabled*");
return
}
var res = Libs.ResourcesLib.userRes("balance");
var x = Bot.getProperty("Minw")
if(res.value() < x ){
Bot.sendMessage("*❌ Tienes que poseer al menos "+x+" BTT en tu balance para retirar.*")
}else{
Bot.sendKeyboard("◀️ Volver","📤  _¿Cuantos BTT quieres retirar?_\n\n*Mínimo:* "+x+" BTT"+"\n"+"*Máximo:* "+res.value().toFixed(8)+"*\n"+"*\n_La cantidad máxima correponde a su balance._"+"\n\n"+"*➡️ Envié la cantidad que deseas retirar*")
Bot.runCommand("/withtrx")
}
