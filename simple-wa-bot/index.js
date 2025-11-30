const {
    default: makeWASocket,
    useMultiFileAuthState,
    DisconnectReason,
    fetchLatestBaileysVersion,
    makeInMemoryStore
} = require('@whiskeysockets/baileys')
const pino = require('pino')
// const qrcode = require('qrcode-terminal') // Not using this directly as printQRInTerminal is true
const fs = require('fs')

// Store to keep messages in memory (optional)
const store = makeInMemoryStore({ logger: pino().child({ level: 'silent', stream: 'store' }) })
store.readFromFile('./baileys_store_multi.json')
setInterval(() => {
    store.writeToFile('./baileys_store_multi.json')
}, 10_000)

async function startSock() {
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys')
    const { version, isLatest } = await fetchLatestBaileysVersion()

    console.log(`using WA v${version.join('.')}, isLatest: ${isLatest}`)

    const sock = makeWASocket({
        version,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: true,
        auth: state,
        // browser: ['SimpleBot', 'Chrome', '1.0.0'], // Optional: Customize how it looks in Linked Devices
    })

    store.bind(sock.ev)

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, qr } = update

        if (qr) {
            // QR is printed by printQRInTerminal: true, but we can also handle it here if needed
            console.log('Scan the QR code above to connect.')
        }

        if (connection === 'close') {
            const shouldReconnect = (lastDisconnect.error)?.output?.statusCode !== DisconnectReason.loggedOut
            console.log('connection closed due to ', lastDisconnect.error, ', reconnecting ', shouldReconnect)
            if (shouldReconnect) {
                startSock()
            }
        } else if (connection === 'open') {
            console.log('opened connection')
        }
    })

    sock.ev.on('creds.update', saveCreds)

    sock.ev.on('messages.upsert', async (m) => {
        console.log(JSON.stringify(m, undefined, 2))

        const msg = m.messages[0]
        if (!msg.message || msg.key.fromMe) return // Ignore my own messages or empty ones

        const messageType = Object.keys(msg.message)[0]
        const messageContent = msg.message[messageType]
        const text = messageContent.text || messageContent.caption || messageContent.conversation || ''

        const sender = msg.key.remoteJid

        console.log('Reply to', sender)

        if (text.toLowerCase() === '!ping') {
            await sock.sendMessage(sender, { text: 'Pong!' }, { quoted: msg })
        }

        if (text.toLowerCase().startsWith('!echo')) {
             const echoText = text.slice(5).trim();
             await sock.sendMessage(sender, { text: 'Echo: ' + echoText }, { quoted: msg })
        }
    })
}

startSock()
