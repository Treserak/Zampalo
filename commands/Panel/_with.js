/*CMD
  command: /with
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Panel
  answer: 
  keyboard: 
  aliases: 📤 retirar
  group: 
CMD*/

var state = Bot.getProperty("STOP")
if (state=="🛑 Turned OFF"){
Bot.sendMessage("*🛑 Withdraw is currently disabled*");
return
}
var wallet = User.getProperty("wallet")
if (wallet == undefined) {
  var button = [[{ title: "💼 Establecer/cambiar cartera", command: "/wallet" }]]
  Bot.sendInlineKeyboard(
    button,
    "*💡 Su billetera BTT configurada actualmente es:* no establecida\n\nSe utilizará para todos los retiros futuros."
  )
} else {
Bot.runCommand("/trx")
}
