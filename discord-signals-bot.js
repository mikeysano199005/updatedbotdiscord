// discord-signals-bot.js
require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });
const CHANNEL_ID = process.env.DISCORD_CHANNEL_ID;

// ===== SIGNAL GENERATOR =====
function generateSignal() {
    const r = Math.random();
    if (r < 0.6) return (Math.random() * 1.5 + 1.2).toFixed(2);
    if (r < 0.9) return (Math.random() * 2 + 2).toFixed(2);
    return (Math.random() * 4 + 4).toFixed(2);
}

// ===== RISK COLOR =====
function getRiskEmoji(multiplier) {
    if (multiplier <= 2) return "🟢 Strong";
    if (multiplier <= 4) return "🟡 Medium";
    return "🔴 High Risk";
}

// ===== DESIGNED SIGNAL MESSAGE =====
function signalMessage(id, multiplier) {
    const risk = getRiskEmoji(multiplier);
    const riskEmoji = risk.split(" ")[0]; // 🟢 / 🟡 / 🔴

    return `@everyone
╔══════════════════════════════════╗
║ ${riskEmoji}  AI SIGNAL #${id}           
╠══════════════════════════════════╣
║ 🎯 Entry      : ${multiplier}x
║ 📊 Confidence : ${risk}
╠══════════════════════════════════╣
║ ⏱ Result in 15 seconds...
╠══════════════════════════════════╣
║ 🔗 Join Telegram: @apexpredictions
║ 🌐 Play Now: https://www.apexjackpot.com
╚══════════════════════════════════╝
`;
}

// ===== DESIGNED RESULT MESSAGE =====
function resultMessage(multiplier, result, status) {
    const risk = getRiskEmoji(multiplier);
    const statusText = status === "WIN" ? "✅ WIN" : "❌ LOSS";

    return `@everyone
╔══════════════════════════════════╗
║           📊 RESULT           
╠══════════════════════════════════╣
║ 🎯 Entry      : ${multiplier}x
║ 💥 Result     : ${result}x
║ ⚡ Status     : ${statusText}
║ 📊 Risk Level : ${risk}
╠══════════════════════════════════╣
║ 🔗 Join Telegram: @apexpredictions
║ 🌐 Play Now: https://www.apexjackpot.com
╚══════════════════════════════════╝
`;
}

// ===== AUTO POST LOOP =====
async function autoPost(channel) {
    const multiplier = generateSignal();
    const id = Math.floor(Math.random() * 1000);

    await channel.send(signalMessage(id, multiplier));

    setTimeout(() => {
        const crash = (Math.random() * 5 + 1).toFixed(2);
        const status = crash >= multiplier ? "WIN" : "LOSS";
        channel.send(resultMessage(multiplier, crash, status));
    }, 15000);
}

// ===== ON READY =====
client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}!`);

    const channel = client.channels.cache.get(CHANNEL_ID);
    if (!channel) return console.log("❌ Channel not found! Check DISCORD_CHANNEL_ID");

    autoPost(channel);
    setInterval(() => autoPost(channel), 30000);
});

// ===== LOGIN =====
client.login(process.env.DISCORD_BOT_TOKEN);