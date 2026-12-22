export const id = 212;
export const ids = [212];
export const modules = {
  10263: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      BloxdDiscordActivitySdk: () => wI
    });
    var AI = eI(10265),
      XI = eI(426),
      aI = eI(725),
      KI = eI(2294),
      SI = eI(1713),
      fI = eI(26),
      GI = eI(1454),
      uI = eI(146),
      yI = eI(1438),
      TI = eI(1493),
      HI = eI(3030);
    const vI = {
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
      cI = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function JI() {
      const II = (0, SI.d)(),
        {
          verb: LI,
          title: eI
        } = await async function(II) {
          var LI;
          const eI = "Playing";
          if ((0, aI.G)(II)) return {
            verb: eI,
            title: "Bloxd"
          };
          const AI = (0, uI.s)(II);
          var XI;
          if (null !== AI) return {
            verb: null !== (XI = cI[II]) && void 0 !== XI ? XI : vI[AI.type],
            title: await (0, yI.A)(TI.e.ENGLISH, AI.title)
          };
          const KI = await (0, HI.e)(II);
          return {
            verb: null !== (LI = KI && vI[KI.gameCategory]) && void 0 !== LI ? LI : eI,
            title: (null === KI || void 0 === KI ? void 0 : KI.name) || "a Custom World"
          }
        }(II.requestedGameNameWithVariation);
      if ((0, SI.j)(II)) return {
        primary: `${LI} in a Discord World`
      };
      const AI = `${LI} in ${eI}`;
      return (0, aI.G)(II.lobbyName) ? {
        primary: AI
      } : {
        primary: AI,
        secondary: `Lobby ${II.lobbyName}`
      }
    }
    var BI = eI(256);
    class hI {
      constructor(II, LI, eI) {
        this.fetchCount = II, this.subscribeToCount = LI, this.onChange = eI, this.count = null
      }
      async start() {
        this.subscribeToCount((II => {
          this.set(II)
        })).catch((II => {
          console.error("Failed to follow the Discord Activity's participants:", II)
        }));
        try {
          const II = await this.fetchCount();
          null === this.count && (this.count = II)
        } catch (II) {
          console.error("Failed to get the Discord Activity's participants:", II)
        }
      }
      getCount() {
        return this.count
      }
      set(II) {
        II !== this.count && (this.count = II, this.onChange())
      }
    }
    var pI = eI(2432);
    class zI {
      constructor(II) {
        this.discordSdk = II
      }
      async getSkus() {
        const {
          skus: II
        } = await (0, pI.d)("getSkus", this.discordSdk.commands.getSkus()), LI = TI.i.get().getCurrentLanguageCode();
        return II.map((II => {
          let {
            id: eI,
            price: XI
          } = II;
          return {
            id: eI,
            displayPrice: AI.e.formatPrice(XI, LI)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, pI.d)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(II) {
        return (0, pI.d)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: II
        }))
      }
      async onEntitlementCreated(II) {
        const LI = LI => {
          let {
            entitlement: eI
          } = LI;
          II(eI)
        };
        return await (0, pI.d)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", LI)), () => {
          (0, pI.d)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", LI)).catch((II => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", II)
          }))
        }
      }
    }
    var dI = function(II) {
        return II.APPLICATION_COMMANDS = "applications.commands", II.IDENTIFY = "identify", II.GUILDS = "guilds", II.READ_DM_CHANNELS = "dm_channels.read", II.WRITE_ACTIVITIES = "rpc.activities.write", II
      }(dI || {}),
      CI = function(II) {
        return II[II.PLAYING = 0] = "PLAYING", II
      }(CI || {});
    class wI {
      constructor(II) {
        this.discordSdk = II, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new hI((async () => {
          const {
            participants: II
          } = await (0, pI.d)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return II.length
        }), (II => (0, pI.d)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (LI => {
          let {
            participants: eI
          } = LI;
          II(eI.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new zI(II)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", GI.b.discordClientID);
        const II = new AI.b(GI.b.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let LI = !1;
        setTimeout((() => {
          LI || (console.warn("Discord SDK took too long to initialize"), (0, KI.reloadBloxd)())
        }), 15e3), await II.ready(), LI = !0;
        const eI = new wI(II);
        return eI.isMobilePlatform() ? (eI.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          eI.applyDiscordSafeAreaNotch()
        }))) : await eI.encourageHardwareAcceleration(), eI
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: II
          } = await (0, pI.d)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          II || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (II) {
          console.error("Failed to encourage hardware acceleration in the Discord client", II)
        }
      }
      async updateActivityDescription(II) {
        const LI = ++this.activityUpdateId,
          {
            primary: eI,
            secondary: AI
          } = "homePage" === II ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await JI();
        var XI, aI;
        LI === this.activityUpdateId && (this.presence = {
          details: eI,
          state: AI,
          partyCap: (XI = "homePage" === II, aI = (0, SI.j)((0, SI.d)()), XI || aI ? BI.e : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: II,
          state: LI,
          partyCap: eI
        } = this.presence, AI = (XI = this.participants.getCount(), aI = eI, null === XI || null === aI ? null : [Math.min(XI, aI), aI]);
        var XI, aI;
        await (0, pI.d)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: CI.PLAYING,
            details: II,
            state: LI,
            assets: {
              large_image: "icon",
              large_text: II
            },
            timestamps: {
              start: this.startTime
            },
            party: null === AI ? void 0 : {
              size: AI
            }
          }
        })).catch((LI => {
          console.error(`Failed to update Discord activity rich presence with description="${II}":`, LI)
        }))
      }
      async invite(II, LI) {
        try {
          return await (0, pI.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (AI) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", AI)
        }
        const {
          success: eI
        } = await (0, pI.d)("shareLink", this.discordSdk.commands.shareLink({
          message: LI,
          custom_id: null !== II && void 0 !== II ? II : void 0
        }));
        return eI ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: II,
          guildId: LI
        } = this.getCurrentChannelAndGuild();
        return null !== LI ? XI.e.GUILD : null !== II ? XI.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const II = this.getCurrentChannelType(),
          LI = [dI.APPLICATION_COMMANDS, dI.IDENTIFY, dI.GUILDS, dI.WRITE_ACTIVITIES];
        switch (II) {
          case XI.e.DM:
          case XI.e.GUILD:
            return [...LI];
          default:
            throw new Error(`Unknown Discord channel type: ${II}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: II,
          guildId: LI
        } = this.discordSdk;
        return {
          channelId: null !== II && void 0 !== II ? II : null,
          guildId: null !== LI && void 0 !== LI ? LI : null
        }
      }
      async askDiscordUserForAuthorization() {
        const II = this.getRequiredScopeForCurrentChannel(),
          {
            code: LI
          } = await (0, pI.d)("authorize", this.discordSdk.commands.authorize({
            client_id: GI.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: II
          }));
        return LI
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(II) {
        this.cachedAccessToken = II
      }
      isAuthenticatedWith(II) {
        return this.authenticatedAccessToken === II
      }
      registerGuild(II, LI) {
        this.guildNameCache[II] = LI
      }
      async authenticate(II) {
        await (0, pI.d)("authenticate", this.discordSdk.commands.authenticate({
          access_token: II
        }));
        const LI = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = II, LI && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: II
          } = await (0, pI.d)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return II
        } catch (II) {
          return console.error("Failed to get user locale from Discord:", II), null
        }
      }
      async getChannelName(II) {
        return (0, pI.d)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: II
        })).then((II => II.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(II) {
        const LI = await this.getChannelName(II);
        return XI.i.from({
          type: XI.e.DM,
          channelId: II,
          channelName: LI
        })
      }
      getDiscordContextFromGuildId(II) {
        const LI = this.guildNameCache[II];
        return (0, aI.G)(LI) ? null : XI.g.from({
          type: XI.e.GUILD,
          guildId: II,
          guildName: LI
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: II,
          guildId: LI
        } = this.getCurrentChannelAndGuild();
        return null !== LI ? this.getDiscordContextFromGuildId(LI) : null !== II ? this.getDiscordContextFromChannelId(II) : null
      }
      async openExternalLink(II) {
        await (0, pI.d)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: II
        }))
      }
      exit(II) {
        console.log("Exiting Discord Activity:", II), this.discordSdk.close(AI.h.CLOSE_NORMAL, II)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === AI.c.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const II = getComputedStyle(document.documentElement),
          LI = (LI, eI) => {
            const AI = parseFloat(II.getPropertyValue(`--discord-safe-area-inset-${LI}`));
            return isNaN(AI) || 0 === eI ? 0 : AI / eI * 100
          };
        fI.e.set({
          notchSize: {
            top: LI("top", window.innerHeight),
            right: Math.max(LI("right", window.innerWidth), 7),
            bottom: 0,
            left: LI("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);