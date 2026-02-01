/*CMD
  command: /verify
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var ans =
User.getProperty("Answer")
if(data.message == ans){
Bot.runCommand("/emoji")
}else{
Bot.runCommand("/captcha")
}
