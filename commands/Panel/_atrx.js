/*CMD
  command: /atrx
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Panel
  answer: Send amount (BTT):
  keyboard: 
  aliases: 
  group: 
CMD*/

var key = Bot.getProperty("admin_chat")
if (user.telegramid == key){
let amount = parseFloat(message);
let tgid = User.getProperty("id");
let res = Libs.ResourcesLib.anotherUserRes("balance", tgid);
res.add(parseFloat(amount));
Bot.sendMessage("*Succesfully Added Balance* \n👤 User: "+tgid+"\n💰 Amount:"+amount+ " BTT");
}else{
return
}

//You need to send amount after
