/*CMD
  command: /solve
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *Envía la respuesta*
  keyboard: 
  aliases: 
  group: 
CMD*/

let ans = User.getProperty('Answer')
if (message == ans) {
Bot.runCommand("/mainx")
}else{
Bot.runCommand("/maths")
}
