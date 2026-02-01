/*CMD
  command: /Panel
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Panel
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var key = Bot.getProperty("admin_chat")
if(user.telegramid == key){
var key = [[{title:"🔄 Change Balance",command:"/addbUuu"}],[{title:"🎙 Broadcast",command:"/broadU"},{title: "🔌 Bot Stop and On", command:"/botstoPon" }],[{title:"💰 Check User Balance",command:"/checku"}],[{title:"🎁 Gift Sending",command:"/gifUuu"},{title:"📲 Clone Bot",command:"/clone"}],[{title:"🔎 Check Iteration Status",command:"/iteration"}],[{title:"🛑 Ban User",command:"/banuser"},{title:"✅ Unban User",command:"/unbanuser"}],[{title:"🕹 Transfer Admin Panel",command:"/admintrans"}],[{title:"🎁 Daily Bonus",command:"/setbons"},{title:"🏞 Add Captcha",command:"/addcaptcha"}],[{title:"💡 Set Menu Text",command:"/setment"}],[{title:"🔮 Coinpayments",command:"/keys"},
{title:"🗜 Set about text",command:"/setabt"}],[{title:"🕥 Withdraw Duration",command:"/setuni"}],[{title:"⛔️ Withdraw Stat",command:"/stopwith"},{title:"➖ Min Withdraw",command:"/MINW"}],[{title:"⬆️ Max Auto Withdraw",command:"/setmax"}],[{title:"➕ Min Deposit",command:"/mindepo"},{title:"👥 Refferral % ", command:"/adminrefferral01"}],[{title:"🏤 Payments Channel",command:"/setChan"}]]

Bot.sendInlineKeyboard(key,"*Hey* " +user.first_name+ "\nWelcome To the admin panel" + "\nWarning when using this panel please don't send any other command it may spoil your work")
}else{
return
}
