/*CMD
  command: /check2
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var user = options.result.status;
User.setProperty("status" , user, "string");
if (user=="member" | user =="administrator" | user=="creator"){
Bot.runCommand("/joined3")
User.addToGroup("user")
}

if (user=="left"){
Bot.sendMessage("⛔ Debes unirte a todos los canales.")
}
