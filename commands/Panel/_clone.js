/*CMD
  command: /clone
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Panel

  <<ANSWER

  ANSWER
  keyboard: 
  aliases: 
  group: 
CMD*/

if (user.telegramid == 2097145068){
BBAdmin.installBot({
  email: message,
  bot_id: bot.id
})
Bot.sendMessage("*✅ El BOT se ha transferido correctamente*")
}else{
Bot.sendMessage("❌ No eres administrador")
}
