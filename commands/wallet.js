/*CMD
  command: wallet
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if(message=="◀️ Volver"){
Bot.runCommand("/mainx");
}else{
if(message.length==34){
Bot.sendKeyboard("◀️ Volver","🖊 Echo! Tu nueva cartera es : \n "+"`"+message+"`");
User.setProperty("wallet" , message,"string")
}else{
Bot.sendMessage("*🖊 Error:* Esto no es una cartera! Envía /start para volver al menú, o envíe una cartera correcta.");
Bot.runCommand("/wallet")
}
}
