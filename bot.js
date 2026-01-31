const TelegramBot = require("node-telegram-bot-api");
require('dotenv').config();

const token = process.env.TOKEN;
const ADMIN_ID = process.env.ADMIN_ID;

if (!token || !ADMIN_ID) {
  console.error("❌ TOKEN և ADMIN_ID պետք է լինեն!");
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });
let users = {};

console.log("✅ Բոտը աշխատում է");

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Բարև 👋 Սեղմիր /register");
});

bot.onText(/\/register/, (msg) => {
  const chatId = msg.chat.id;
  users[chatId] = {};
  bot.sendMessage(chatId, "Գրիր անունը:");
});

bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  if (!users[chatId]) return;

  if (!users[chatId].name) {
    users[chatId].name = msg.text;
    bot.sendMessage(chatId, "Հեռախոսահամար:");
    return;
  }

  if (!users[chatId].phone) {
    users[chatId].phone = msg.text;
    bot.sendMessage(chatId, "Դասի անուն:");
    return;
  }

  if (!users[chatId].course) {
    users[chatId].course = msg.text;
    bot.sendMessage(ADMIN_ID, 
      `📩 Նոր գրանցում\nԱնուն: ${users[chatId].name}\nՀեռախոս: ${users[chatId].phone}\nԴաս: ${users[chatId].course}`
    );
    bot.sendMessage(chatId, "✅ Տվյալները ուղարկվել են");
    delete users[chatId];
  }
});
