/*CMD
  command: /on
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

let wallet = options.result.address;
let U = Bot.getProperty("Mindepo","⛔ Not Set")
Bot.sendMessage("⚠️ _Si envía menos de "+U+"4.00000000 BTT, su depósito será ignorado!_\n\n✅ *Envíe la cantidad que desea depositar a la siguiente dirección:*\n\n`"+wallet+"`\n")
User.setProperty("depowall",wallet,"string")
