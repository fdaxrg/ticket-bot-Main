const { Client, Intents, MessageEmbed, MessageActionRow, MessageSelectMenu, MessageButton } = require('discord.js');

const client = new Client({
    intents: [
        Intents.FLAGS.GUILDS,
        Intents.FLAGS.GUILD_MESSAGES,
        Intents.FLAGS.GUILD_MESSAGE_REACTIONS,
        Intents.FLAGS.GUILD_MEMBERS,
    ],
});

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
    if (message.content === '!ticket' && message.member.permissions.has('ADMINISTRATOR')) {
        const embed = new MessageEmbed()
            .setColor('#120e46')
            .setTitle('Ticket')
            .setImage('https://media.discordapp.net/attachments/1457043166195744982/1469114504733265991/background.png?ex=69b9e580&is=69b89400&hm=3ad510cd2871c405bb2b9a593c55fa08a608e2fba067a1d403c3b0d86cc4d296&=&format=webp&quality=lossless')
            .setDescription('**مرحبا بك بتذكرة العملاء **')
        
                 

            .setTimestamp();

        const row = new MessageActionRow()
            .addComponents(
                new MessageSelectMenu()
                    .setCustomId('select')
                    .setPlaceholder(' Get some help ')
                    .addOptions([
                        {
                            label: 'شراء',
                            description:'لشراء منتج',
                            emoji: '1469114011218870384',
                            value: 'clan_application',
                        },
                        {
                            label: 'استفسار',
                            description: 'للأستفسار عن منتج ',
                            emoji: '1469114011218870384',
                            value: 'complaint_inquiry',
                        },
                    ]),
            );

        await message.channel.send({ embeds: [embed], components: [row] });
    }
});

client.on('interactionCreate', async (interaction) => {
    if (!interaction.isSelectMenu()) return;

    if (interaction.customId === 'select') {
        const categoryID = '1483255100863545396';
        const guild = interaction.guild;
        const user = interaction.user;
        const value = interaction.values[0];
        let ticketType = value === 'clan_application' ? 'Ticket' : 'شكوى-استفسار';

        const ticketChannel = await guild.channels.create(`${ticketType}-${user.username}`, {
            type: 'GUILD_TEXT',
            parent: categoryID,
            permissionOverwrites: [
                {
                    id: guild.id,
                    deny: ['VIEW_CHANNEL'],
                },
                {
                    id: user.id,
                    allow: ['VIEW_CHANNEL', 'SEND_MESSAGES', 'READ_MESSAGE_HISTORY'],
                },
                {
                    id: client.user.id,
                    allow: ['VIEW_CHANNEL', 'SEND_MESSAGES', 'READ_MESSAGE_HISTORY'],
                },
            ],
        });

        const ticketEmbed = new MessageEmbed()
            .setColor('#00ff00')
            .setTitle('تذكرة جديدة')
            .addFields(
                { name: 'صاحب التذكرة', value: `${user.tag}`, inline: true },
                { name: 'وقت الفتح', value: `<t:${Math.floor(Date.now() / 1000)}:F>`, inline: true },
                { name: 'نوع التذكرة', value: ticketType === 'Ticket' ? 'Help' : 'شكوى/استفسار', inline: true }
            )
            .setTimestamp();

        const closeButton = new MessageActionRow()
            .addComponents(
                new MessageButton()
                    .setCustomId('close_ticket')
                    .setLabel('قفل التذكرة')
                    .setStyle('DANGER'),
            );

        await ticketChannel.send({ embeds: [ticketEmbed], components: [closeButton] });
        await interaction.reply({ content: `تم فتح تذكرتك! اذهب إلى: ${ticketChannel}`, ephemeral: true });
    }
});

client.on('interactionCreate', async (interaction) => {
    if (!interaction.isButton()) return;

    if (interaction.customId === 'close_ticket') {
        await interaction.channel.delete();
    }
});

client.login('MTQ4MzI1NzQ5ODczODg4ODc4NQ.GeuAGH.fI_ddVeNdSFA813l99Tdff95moc_RfXN1585wU')