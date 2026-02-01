/*CMD
  command: ok
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var result = options.body.result;
var wallet = result.send_address;
var txn_id = result.send_txid
var amount = result.amountf;
let id = Bot.getProperty("boturl","@BTTBit_Torrent_Bot")
var key = Bot.getProperty("channel");
var history = User.getProperty("historyw")

Bot.sendMessage("*💵 Retiro pagado*\n\n"+"*El propietario pagó automáticamente* " +amount+ " *BTT a tu cartera:*\n"+wallet+ "\n*⛓ TXID*" + "\n["+ txn_id + "]" +"(https://tx.botdev.me/BTT/" +txn_id+ "\n)",{disable_web_page_preview : true})

var time = Libs.DateTimeFormat.format(new Date(),"dd/m/yyyy h:M:s T")+"M"


if(history == undefined){

var newh = "\n*📤 Your Withdraw:* " +amount+ " *BTT*" + "\n["+ txn_id + "]" +"(https://tronscan.org/#/transaction/" + txn_id + "\n)" + "\n*🕥 Time :* " +time+ "\n\n";
User.setProperty("historyw",newh,"string")
}else{
var nwh = "\n*📤 Your Withdraw:* " +amount+ " *BTT*" + "\n["+ txn_id + "]" +"(https://tronscan.org/#/transaction/" + txn_id + "\n)" + "\n*🕥 Time :* " +time+ "\n\n";
var toal = nwh+history;
User.setProperty("historyw",toal,"string")
}

Api.sendMessage ({chat_id: key, text: "*📤 Nuevo retiro pagado*\n\n👤 Usuario: "+user.first_name+"\n\n💰 Cantidad: "+amount+" BTT " + "\n\n*🔗 ID de la Transacción :* " + "\n["+ txn_id + "]" +"(https://tronscan.org/#/transaction/" +txn_id+ "\n)" + "\n\n*🤖 Bot Link:* " + "["+id+"]" + "",parse_mode : "Markdown" , disable_web_page_preview: true
});


