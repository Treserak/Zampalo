/*CMD
  command: /promoch
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER
*⚠️ Asegúrese de enviar el mensaje correcto que se publicará en el canal de promoción.*

_✅ Envíe su mensaje a continuación :_
  ANSWER
  keyboard: 
  aliases: 
  group: 
CMD*/

var res = Libs.ResourcesLib.userRes("balance");
var promo = Libs.ResourcesLib.userRes("promo");
var prom = promo.value().toFixed(3)
var info ="[" +user.first_name +"]" +"(" +"tg://user?id=" +user.telegramid +")";
var name = user.first_name
var id = user.telegramid
var admin_chat = Bot.getProperty("admin_chat")
var pro = message
Bot.sendMessage("*✅ Su promoción a sido enviada al canal : @RedTronChanel*\n\n*🔔 Mensaje de Promoción:*\n\n"+pro+"")
Bot.sendMessageToChatWithId(admin_chat,"*🆕 Nueva promoción*\n\n◽ Usuario : "+name+"\n◽ ID : "+id+"\n\n*🔔 Mensaje de Promoción:*\n\n"+pro+"")
promo.add(-30) 
Bot.runCommand("/promo")
Api.sendMessage({chat_id: "@MasterFaucet",text:" *#PromociónPagada*\n➖➖➖➖➖➖➖➖➖➖➖➖➖➖\n\n*"+pro+"*",
      parse_mode: "Markdown",
      disable_web_page_preview: true
    })

