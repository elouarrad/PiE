const { Command } = require("reconlx");
const ee = require("../../settings/embed.json");
const config = require("../../settings/config.json");
const emoji = require("../../settings/emoji.json");
const player = require("../../handlers/player");
const { check_dj } = require("../../handlers/functions");

module.exports = new Command({
  // options
  name: "autoplay",
  description: `toggle autoplay in server`,
  userPermissions: ["CONNECT"],
  botPermissions: ["CONNECT"],
  category: "Music",
  cooldown: 5,
  DJ: true,
  // command start
  run: async ({ client, interaction, args, prefix }) => {
    // Code
    let channel = interaction.member.voice.channel;
    let queue = await player.getQueue(interaction.guild.id);
    if (!channel) {
      return interaction.followUp(
        `** ${emoji.ERROR} __You Need to Join Voice Channel first__ **`
      );
    } else if (
      interaction.guild.me.voice.channel &&
      !interaction.guild.me.voice.channel.equals(channel)
    ) {
      return interaction.followUp(
        `** ${emoji.ERROR} __You Need to Join __My__ Voice Channel__ **`
      );
    } else if (interaction.guild.me.voice.serverMute) {
      return interaction.followUp(
        `** ${emoji.ERROR} __I am Muted in Voice Channel , unmute me first__ **`
      );
    } else if (!queue) {
      return interaction.followUp(`** ${emoji.ERROR} __Nothing Playing Now__ **`);
    } else if (check_dj(client, interaction.member, queue.songs[0])) {
      return interaction.followUp(
        `** ${emoji.ERROR} __You are Not DJ and also not Song Requester__ **`
      );
    } else {
      let mode = await queue.toggleAutoplay();
      if (mode === true) {
        interaction.followUp(`** ${emoji.SUCCESS} __AutoPlay Enabled__**`);
      } else {
        interaction.followUp(`** ${emoji.ERROR} __AutoPlay Disabled__ **`);
      }
    }
  },
});
