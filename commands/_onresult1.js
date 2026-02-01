/*CMD
  command: /onresult1
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if(request.data){
var message_id = request.message.message_id
var chat_id = request.message.chat.id

Api.deleteMessage({
  chat_id: chat_id,
  message_id: message_id
})

}
if(chat.chat_type!="private"){
Bot.sendMessage("click me to use me");
return
}

let status = options.result.status;

var isJoined = (
   (status == "member")||
   (status == "administrator")||
   (status == "creator")
)

if(isJoined){
Bot.runCommand("/mainx")
}else{
var key = Bot.getProperty("channel")
var joined = [[{title: "🔐 Verificar Suscripción", command: "/joined"}]]
Bot.sendInlineKeyboard(joined,"*🚀 Bienvenido a Master Faucet.\n\n♻️ Debes unirte a los siguientes canales:*\n\n◽ [AIRDROP GRUPO](https://t.me/GanemosCriptomonedas)\n◽ [AIRDROP VERIFICADOS](https://t.me/rompelacrisis)\n◽ [CANAL DE PAGOS](https://t.me/canaldepagos)\n\n🔐 Luego pulse: *Verificar Suscripción*",{disable_web_page_preview : true})
}
