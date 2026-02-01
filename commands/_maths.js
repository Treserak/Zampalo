/*CMD
  command: /maths
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var s1 = Libs.Random.randomInt(1,20)
var s2 = Libs.Random.randomInt(10,30)
var button = [[{title: "✨ Resolver cálculo", command: "/solve"}]]
Bot.sendInlineKeyboard(button,"*Resuelve la suma: "+s1+" + "+s2+"*")
User.setProperty("Answer",s1+s2,"string")
