/*CMD
  command: /ans
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var userAns = params

if(request.data){
var message_id = request.message.message_id
var chat_id = request.message.chat.id

Api.deleteMessage({
chat_id :  chat_id,
message_id : message_id
})

}

if(!params){
return 
}else{
let ans = User.getProperty('userAns')

if(userAns==ans){
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "Emoji Correcto",
  show_alert: true
})

Bot.runCommand("/maths")
}else{
Api.answerCallbackQuery({
  callback_query_id: request.id, 
  text: "Emoji Incorrecto",
  show_alert: true
})



Bot.sendMessage('')
Bot.runCommand("/emoji")
}
}

