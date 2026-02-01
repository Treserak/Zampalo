/*CMD
  command: /withtrx
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var stat = Bot.getProperty(""+user.telegramid+"")
if (stat=="ban"){
Bot.sendMessage("*❌ You are banned*");
return
}
var state = Bot.getProperty("STOP")
if (state=="🛑 Turned OFF"){
Bot.sendMessage("*🛑 Withdraw is currently disabled*");
return
}
var timel = Bot.getProperty("time")
function canRun(){
  var last_run_at = User.getProperty("last_run_at");
  if(!last_run_at){ return true }
  
  var minutes = (Date.now() - last_run_at) /1000/60;
  
 var minutes_in_day = timel
          var next = minutes_in_day - minutes
          var wait_hours = Math.floor(next / 60)
          next -= wait_hours * 60
          var wait_minutes = Math.floor(next)
          var seconds = Math.floor((next - wait_minutes) * 60)
          if (minutes < minutes_in_day) {
   Bot.sendMessage("*📛 You can withdraw once every "+timel+" minutes \n\n💡 Next Withdraw in "+wait_minutes+" minutes*" );
   return
 }
  return true;
 }

if(!canRun()){ return }
var withdraw = Libs.ResourcesLib.userRes("withdraw");
var wallet = User.getProperty("wallet");
var balance = Libs.ResourcesLib.userRes("balance")
var history = User.getProperty("historyw");
var admin = Bot.getProperty("admin_chat")
var time = Libs.DateTimeFormat.format(new Date(),"dd/m/yyyy h:M:s T")+"M"
let max = Bot.getProperty("max")
let min = Bot.getProperty("Minw")
let userPayment = Libs.ResourcesLib.anotherChatRes("userpayment", "global");

var info =
  "[" +
  user.first_name +
  "]" +
  "(" +
  "tg://user?id=" +
  user.telegramid +
  ")";
function isNumeric(n) {
  return !isNaN(parseFloat(n)) && isFinite(n);
}
var value = message
if(!isNumeric(value)){
Bot.sendMessage("*📛 Invaild value. Enter only numeric value. Try again*",{is_reply:true})
return
}

if(message < min){
Bot.sendMessage("*❌ Minimum amount to withdraw "+min+" BTT*")
}else{
if(message > balance.value()){
Bot.sendMessage("_🚫 You Can Withdraw Maximum:_ "+balance.value().toFixed(6)+" BTT")
}else{
if (message >= min && message<= max){
let amo = message 
User.setProperty("amo",amo,"string")
Libs.CoinPayments.apiCall({
  fields: { cmd: "create_withdrawal",
            amount: message // input your withdrawal amount
,
            currency: "BTT" //currency for withdrawal
,
address: wallet,
           auto_confirm: 1
},
  onSuccess: '/onSuccess',
  onPaymentCompleted: 'onPaymentCompleted'
});
balance.add(-message)
withdraw.add(+message)
userPayment.add(+message)
User.setProperty("last_run_at", Date.now(), "integer");
}else{
User.setProperty("last_run_at", Date.now(), "integer");
Bot.sendMessage("✅ Withdrawal Requested\nYour will get your payment within24 hours"+"\n"+"\n"+"\n💳 Transaction Details:\n"+message+" BTT to the wallet\n"+wallet)
let amount = message
var ss = [[{title:' Pay Manually', command:'/manual '+chat.chatid+' '+amount+' '+user.first_name+' '+wallet}]]
Bot.sendInlineKeyboardToChatWithId(admin,ss,"🏤 #Manual Withdraw Confirmation" + "\n\n*🏦 Amount* " + amount + " BTT " + "\n\n" + "#️⃣ User Address: " +wallet+ "\n\n👫 User: " + info + "\n" + "User ID: " + user.telegramid + "\n")
Bot.sendMessageToChatWithId(admin,'/manual '+chat.chatid+' '+amount+' '+user.first_name+' '+wallet)
balance.add(-message)
withdraw.add(+message)
userPayment.add(+message)
}}
}
