/*CMD
  command: /ref
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/


let coin = Bot.getProperty("coin","BTT")
let ind = User.getProperty("level1")
if (!ind){
let R = Bot.getProperty("rid"+user.telegramid)
if(R){
let f = R*1
let bal = Libs.ResourcesLib.anotherUserRes("balance", f)
bal.add(0.4)
Bot.sendMessageToChatWithId(f,"➕ *0.4 "+coin+" for new referral on level 1*")
User.setProperty("level1",12,"string")
}
}

let inde = User.getProperty("level2")
let R = Bot.getProperty("rid"+user.telegramid)
if (!inde){
let rf22=Bot.getProperty("rid"+R)
if(rf22){
let bala = Libs.ResourcesLib.anotherUserRes("balance",rf22)
bala.add(0.2)
Bot.sendMessageToChatWithId(rf22,"➕ *0.2 "+coin+" for new referral on level 2*")
User.setProperty("level2",12,"string")
}
}

let rf22=Bot.getProperty("rid"+R)
let rf33=Bot.getProperty("rid"+rf22)
let index = User.getProperty("level3")
if (!index){
if(rf33){
let bala = Libs.ResourcesLib.anotherUserRes("balance",rf33)
bala.add(0.1)
Bot.sendMessageToChatWithId(rf33,"➕ *0.1 "+coin+" for new referral on level 3*")
User.setProperty("level3",12,"string")
}
}
let rf222=Bot.getProperty("rid"+R)
let rf333=Bot.getProperty("rid"+rf222)
let in2 = User.getProperty("level4")
if (!in2){
if(rf333){
let bala = Libs.ResourcesLib.anotherUserRes("balance",rf333)
bala.add(0.05)
Bot.sendMessageToChatWithId(rf333,"➕ *0.05 "+coin+" for new referral on level 4*")
User.setProperty("level4",12,"string")
}
}
let rf2222=Bot.getProperty("rid"+R)
let rf3333=Bot.getProperty("rid"+rf2222)
let in3 = User.getProperty("level5")
if (!in3){
if(rf3333){
let bala = Libs.ResourcesLib.anotherUserRes("balance",rf3333)
bala.add(0.01)
Bot.sendMessageToChatWithId(rf3333,"➕ *0.01 "+coin+" for new referral on level 5*")
User.setProperty("level5",12,"string")
}
}



