/*CMD
  command: /bbtrx
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Panel
  answer: Send amount for Gift (BTT):
  keyboard: 
  aliases: 
  group: 
CMD*/

var key = Bot.getProperty("admin_chat")
if (user.telegramid == key){
let amount = parseFloat(message)
let tgid = User.getProperty("id")
let res = Libs.ResourcesLib.anotherUserRes("balance", tgid)
res.add(parseFloat(amount))
Bot.sendMessage("*The amount " +amount+ " BTT has been added to the User ID: * "   +tgid+ " * balance*");
Bot.sendMessageToChatWithId(tgid,"*🎁 You have just received " + amount + " BTT from admin.*");
}else{
return
}

//You need to send amount after

