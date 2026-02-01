/*CMD
  command: /mainx
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var key = Bot.getProperty("welcom")

var info =
  "[" +
  user.first_name +
  "]" +
  "(" +
  "tg://user?id=" +
  user.telegramid +
  ")";
let res = Libs.ResourcesLib.userRes("balance");
let y = Bot.getProperty("Main","🔝 Menú Principal")

Bot.sendKeyboard("🗃️ Mi Perfil \n🕵‍♂ Invitar,🎁 Bonus,📤 Retirar\n🔰 Cartera,📂 Acerca,📊 Estado\n📣 Promocionarme","\n" +y,{disable_web_page_preview: true,parse_mode:"Markdown"})
Bot.runCommand("/ref")
