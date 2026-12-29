export const id = 217;
export const ids = [217];
export const modules = {
  11030: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      BloxdDiscordActivitySdk: () => ih
    });
    var xh = Bh(11038),
      Vh = Bh(741),
      kh = Bh(419),
      Oh = Bh(2374),
      vh = Bh(1748),
      Zh = Bh(19),
      Rh = Bh(1480),
      nh = Bh(104),
      oh = Bh(1467),
      Wh = Bh(1514),
      Th = Bh(3138);
    const Hh = {
        Minigames: "Playing",
        Puzzle: "Solving",
        Escape: "Escaping",
        Parkour: "Parkouring",
        "Cool Parkour": "Parkouring",
        "Two Player Parkour": "Parkouring",
        "Clutch Parkour": "Parkouring",
        "Challenging Parkour": "Parkouring",
        "Progressive Parkour": "Parkouring",
        "Themed Parkour": "Parkouring",
        Obby: "Parkouring",
        Tower: "Climbing",
        Roleplay: "Roleplaying",
        Arena: "Battling",
        Duels: "Duelling",
        Shooting: "Shooting",
        Survival: "Surviving",
        Simulator: "Grinding",
        Tycoon: "Building",
        Clicker: "Clicking",
        PvE: "Battling",
        Building: "Building",
        Horror: "Surviving",
        "Lucky Block": "Battling",
        Racing: "Racing",
        Driving: "Driving",
        "Cool Build": "Building",
        Holiday: "Celebrating",
        Adventure: "Adventuring",
        Other: "Being mischievous"
      },
      th = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function fh() {
      const hh = (0, vh.c)(),
        {
          verb: bh,
          title: Bh
        } = await async function(hh) {
          var bh;
          const Bh = "Playing";
          if ((0, kh.K)(hh)) return {
            verb: Bh,
            title: "Bloxd"
          };
          const xh = (0, nh.q)(hh);
          var Vh;
          if (null !== xh) return {
            verb: null !== (Vh = th[hh]) && void 0 !== Vh ? Vh : Hh[xh.type],
            title: await (0, oh.A)(Wh.b.ENGLISH, xh.title)
          };
          const Oh = await (0, Th.i)(hh);
          return {
            verb: null !== (bh = Oh && Hh[Oh.gameCategory]) && void 0 !== bh ? bh : Bh,
            title: (null === Oh || void 0 === Oh ? void 0 : Oh.name) || "a Custom World"
          }
        }(hh.requestedGameNameWithVariation);
      if ((0, vh.h)(hh)) return {
        primary: `${bh} in a Discord World`
      };
      const xh = `${bh} in ${Bh}`;
      return (0, kh.K)(hh.lobbyName) ? {
        primary: xh
      } : {
        primary: xh,
        secondary: `Lobby ${hh.lobbyName}`
      }
    }
    var Xh = Bh(565);
    class Kh {
      constructor(hh, bh, Bh) {
        this.fetchCount = hh, this.subscribeToCount = bh, this.onChange = Bh, this.count = null
      }
      async start() {
        this.subscribeToCount((hh => {
          this.set(hh)
        })).catch((hh => {
          console.error("Failed to follow the Discord Activity's participants:", hh)
        }));
        try {
          const hh = await this.fetchCount();
          null === this.count && (this.count = hh)
        } catch (hh) {
          console.error("Failed to get the Discord Activity's participants:", hh)
        }
      }
      getCount() {
        return this.count
      }
      set(hh) {
        hh !== this.count && (this.count = hh, this.onChange())
      }
    }
    var mh = Bh(2543);
    class wh {
      constructor(hh) {
        this.discordSdk = hh
      }
      async getSkus() {
        const {
          skus: hh
        } = await (0, mh.e)("getSkus", this.discordSdk.commands.getSkus()), bh = Wh.f.get().getCurrentLanguageCode();
        return hh.map((hh => {
          let {
            id: Bh,
            price: Vh
          } = hh;
          return {
            id: Bh,
            displayPrice: xh.g.formatPrice(Vh, bh)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, mh.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(hh) {
        return (0, mh.e)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: hh
        }))
      }
      async onEntitlementCreated(hh) {
        const bh = bh => {
          let {
            entitlement: Bh
          } = bh;
          hh(Bh)
        };
        return await (0, mh.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", bh)), () => {
          (0, mh.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", bh)).catch((hh => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", hh)
          }))
        }
      }
    }
    var lh = function(hh) {
        return hh.APPLICATION_COMMANDS = "applications.commands", hh.IDENTIFY = "identify", hh.GUILDS = "guilds", hh.READ_DM_CHANNELS = "dm_channels.read", hh.WRITE_ACTIVITIES = "rpc.activities.write", hh
      }(lh || {}),
      Ch = function(hh) {
        return hh[hh.PLAYING = 0] = "PLAYING", hh
      }(Ch || {});
    class ih {
      constructor(hh) {
        this.discordSdk = hh, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Kh((async () => {
          const {
            participants: hh
          } = await (0, mh.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return hh.length
        }), (hh => (0, mh.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (bh => {
          let {
            participants: Bh
          } = bh;
          hh(Bh.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new wh(hh)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", Rh.e.discordClientID);
        const hh = new xh.e(Rh.e.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let bh = !1;
        setTimeout((() => {
          bh || (console.warn("Discord SDK took too long to initialize"), (0, Oh.reloadBloxd)())
        }), 15e3), await hh.ready(), bh = !0;
        const Bh = new ih(hh);
        return Bh.isMobilePlatform() ? (Bh.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Bh.applyDiscordSafeAreaNotch()
        }))) : await Bh.encourageHardwareAcceleration(), Bh
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: hh
          } = await (0, mh.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          hh || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (hh) {
          console.error("Failed to encourage hardware acceleration in the Discord client", hh)
        }
      }
      async updateActivityDescription(hh) {
        const bh = ++this.activityUpdateId,
          {
            primary: Bh,
            secondary: xh
          } = "homePage" === hh ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await fh();
        var Vh, kh;
        bh === this.activityUpdateId && (this.presence = {
          details: Bh,
          state: xh,
          partyCap: (Vh = "homePage" === hh, kh = (0, vh.h)((0, vh.c)()), Vh || kh ? Xh.e : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: hh,
          state: bh,
          partyCap: Bh
        } = this.presence, xh = (Vh = this.participants.getCount(), kh = Bh, null === Vh || null === kh ? null : [Math.min(Vh, kh), kh]);
        var Vh, kh;
        await (0, mh.e)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Ch.PLAYING,
            details: hh,
            state: bh,
            assets: {
              large_image: "icon",
              large_text: hh
            },
            timestamps: {
              start: this.startTime
            },
            party: null === xh ? void 0 : {
              size: xh
            }
          }
        })).catch((bh => {
          console.error(`Failed to update Discord activity rich presence with description="${hh}":`, bh)
        }))
      }
      async invite(hh, bh) {
        try {
          return await (0, mh.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (xh) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", xh)
        }
        const {
          success: Bh
        } = await (0, mh.e)("shareLink", this.discordSdk.commands.shareLink({
          message: bh,
          custom_id: null !== hh && void 0 !== hh ? hh : void 0
        }));
        return Bh ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: hh,
          guildId: bh
        } = this.getCurrentChannelAndGuild();
        return null !== bh ? Vh.e.GUILD : null !== hh ? Vh.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const hh = this.getCurrentChannelType(),
          bh = [lh.APPLICATION_COMMANDS, lh.IDENTIFY, lh.GUILDS, lh.WRITE_ACTIVITIES];
        switch (hh) {
          case Vh.e.DM:
          case Vh.e.GUILD:
            return [...bh];
          default:
            throw new Error(`Unknown Discord channel type: ${hh}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: hh,
          guildId: bh
        } = this.discordSdk;
        return {
          channelId: null !== hh && void 0 !== hh ? hh : null,
          guildId: null !== bh && void 0 !== bh ? bh : null
        }
      }
      async askDiscordUserForAuthorization() {
        const hh = this.getRequiredScopeForCurrentChannel(),
          {
            code: bh
          } = await (0, mh.e)("authorize", this.discordSdk.commands.authorize({
            client_id: Rh.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: hh
          }));
        return bh
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(hh) {
        this.cachedAccessToken = hh
      }
      isAuthenticatedWith(hh) {
        return this.authenticatedAccessToken === hh
      }
      setGuilds(hh) {
        this.guildNameCache = Object.fromEntries(hh.map((hh => {
          let {
            id: bh,
            name: Bh
          } = hh;
          return [bh, Bh]
        })))
      }
      async authenticate(hh) {
        await (0, mh.e)("authenticate", this.discordSdk.commands.authenticate({
          access_token: hh
        }));
        const bh = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = hh, bh && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: hh
          } = await (0, mh.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return hh
        } catch (hh) {
          return console.error("Failed to get user locale from Discord:", hh), null
        }
      }
      async getChannelName(hh) {
        return (0, mh.e)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: hh
        })).then((hh => hh.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(hh) {
        const bh = await this.getChannelName(hh);
        return Vh.m.from({
          type: Vh.e.DM,
          channelId: hh,
          channelName: bh
        })
      }
      getDiscordContextFromGuildId(hh) {
        const bh = this.guildNameCache[hh];
        return (0, kh.K)(bh) ? null : Vh.i.from({
          type: Vh.e.GUILD,
          guildId: hh,
          guildName: bh
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: hh,
          guildId: bh
        } = this.getCurrentChannelAndGuild();
        return null !== bh ? this.getDiscordContextFromGuildId(bh) : null !== hh ? this.getDiscordContextFromChannelId(hh) : null
      }
      async openExternalLink(hh) {
        await (0, mh.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: hh
        }))
      }
      exit(hh) {
        console.log("Exiting Discord Activity:", hh), this.discordSdk.close(xh.h.CLOSE_NORMAL, hh)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === xh.f.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const hh = getComputedStyle(document.documentElement),
          bh = (bh, Bh) => {
            const xh = parseFloat(hh.getPropertyValue(`--discord-safe-area-inset-${bh}`));
            return isNaN(xh) || 0 === Bh ? 0 : xh / Bh * 100
          };
        Zh.d.set({
          notchSize: {
            top: bh("top", window.innerHeight),
            right: Math.max(bh("right", window.innerWidth), 7),
            bottom: 0,
            left: bh("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);