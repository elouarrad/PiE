const { Message, Client } = require("discord.js");
const { Command } = require("reconlx");
const ee = require("../../settings/embed.json");
const config = require("../../settings/config.json");
const { MessageEmbed } = require("discord.js");
const emoji = require("../../settings/emoji.json");
module.exports = {
  name: "setup",
  aliases: ["setupmusic"],
  description: `setup music system in server`,
  userPermissions: ['MANAGE_GUILD'],
  botPermissions: ['MANAGE_GUILD'],
  category: "Config",
  cooldown: 10,

  /**
   *
   * @param {Client} client
   * @param {Message} message
   * @param {String[]} args
   */
  run: async (client, interaction, message, args) => {
    // code



    await interaction.guild.channels
      .create(`song-request`, {
        type: "GUILD_TEXT",
        parent: interaction.channel.parentId,
        userLimit: 3,
        rateLimitPerUser: 3,
      })
      .then(async (ch) => {
        await ch.send({ embeds: [client.queueEmed] }).then(async (queuemsg) => {
          await ch
            .send({ embeds: [client.playembed], components: [client.buttons2] })
            .then(async (playmsg) => {
              await client.music.set(interaction.guildId, {
                enable: true,
                channel: ch.id,
                playmsg: playmsg.id,
                queuemsg: queuemsg.id,
              });

              
              interaction.reply(
                
                `${emoji.SUCCESS} Sucessfully Setup Music System in ${ch} \n note: You can change the channel name`
                );
            });
        });
      });





    
       },
};

