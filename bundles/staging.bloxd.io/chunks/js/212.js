export const id = 212;
export const ids = [212];
export const modules = {
  10448: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      BloxdDiscordActivitySdk: () => RF
    });
    var EF = yF(10450),
      VF = yF(427),
      UF = yF(698),
      ZF = yF(2378),
      pF = yF(1765),
      uF = yF(15),
      HF = yF(1487),
      NF = yF(126),
      rF = yF(1469),
      AF = yF(1516),
      CF = yF(3104);
    const JF = {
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
      GF = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function eF() {
      const FF = (0, pF.b)(),
        {
          verb: LF,
          title: yF
        } = await async function(FF) {
          var LF;
          const yF = "Playing";
          if ((0, UF.J)(FF)) return {
            verb: yF,
            title: "Bloxd"
          };
          const EF = (0, NF.s)(FF);
          var VF;
          if (null !== EF) return {
            verb: null !== (VF = GF[FF]) && void 0 !== VF ? VF : JF[EF.type],
            title: await (0, rF.E)(AF.c.ENGLISH, EF.title)
          };
          const ZF = await (0, CF.h)(FF);
          return {
            verb: null !== (LF = ZF && JF[ZF.gameCategory]) && void 0 !== LF ? LF : yF,
            title: (null === ZF || void 0 === ZF ? void 0 : ZF.name) || "a Custom World"
          }
        }(FF.requestedGameNameWithVariation);
      if ((0, pF.i)(FF)) return {
        primary: `${LF} in a Discord World`
      };
      const EF = `${LF} in ${yF}`;
      return (0, UF.J)(FF.lobbyName) ? {
        primary: EF
      } : {
        primary: EF,
        secondary: `Lobby ${FF.lobbyName}`
      }
    }
    var bF = yF(275);
    class vF {
      constructor(FF, LF, yF) {
        this.fetchCount = FF, this.subscribeToCount = LF, this.onChange = yF, this.count = null
      }
      async start() {
        this.subscribeToCount((FF => {
          this.set(FF)
        })).catch((FF => {
          console.error("Failed to follow the Discord Activity's participants:", FF)
        }));
        try {
          const FF = await this.fetchCount();
          null === this.count && (this.count = FF)
        } catch (FF) {
          console.error("Failed to get the Discord Activity's participants:", FF)
        }
      }
      getCount() {
        return this.count
      }
      set(FF) {
        FF !== this.count && (this.count = FF, this.onChange())
      }
    }
    var QF = yF(2526);
    class MF {
      constructor(FF) {
        this.discordSdk = FF
      }
      async getSkus() {
        const {
          skus: FF
        } = await (0, QF.e)("getSkus", this.discordSdk.commands.getSkus()), LF = AF.f.get().getCurrentLanguageCode();
        return FF.map((FF => {
          let {
            id: yF,
            price: VF
          } = FF;
          return {
            id: yF,
            displayPrice: EF.k.formatPrice(VF, LF)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, QF.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(FF) {
        return (0, QF.e)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: FF
        }))
      }
      async onEntitlementCreated(FF) {
        const LF = LF => {
          let {
            entitlement: yF
          } = LF;
          FF(yF)
        };
        return await (0, QF.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", LF)), () => {
          (0, QF.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", LF)).catch((FF => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", FF)
          }))
        }
      }
    }
    var wF = function(FF) {
        return FF.APPLICATION_COMMANDS = "applications.commands", FF.IDENTIFY = "identify", FF.GUILDS = "guilds", FF.READ_DM_CHANNELS = "dm_channels.read", FF.WRITE_ACTIVITIES = "rpc.activities.write", FF
      }(wF || {}),
      aF = function(FF) {
        return FF[FF.PLAYING = 0] = "PLAYING", FF
      }(aF || {});
    class RF {
      constructor(FF) {
        this.discordSdk = FF, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new vF((async () => {
          const {
            participants: FF
          } = await (0, QF.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return FF.length
        }), (FF => (0, QF.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (LF => {
          let {
            participants: yF
          } = LF;
          FF(yF.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new MF(FF)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", HF.d.discordClientID);
        const FF = new EF.e(HF.d.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let LF = !1;
        setTimeout((() => {
          LF || (console.warn("Discord SDK took too long to initialize"), (0, ZF.reloadBloxd)())
        }), 15e3), await FF.ready(), LF = !0;
        const yF = new RF(FF);
        return yF.isMobilePlatform() ? (yF.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          yF.applyDiscordSafeAreaNotch()
        }))) : await yF.encourageHardwareAcceleration(), yF
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: FF
          } = await (0, QF.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          FF || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (FF) {
          console.error("Failed to encourage hardware acceleration in the Discord client", FF)
        }
      }
      async updateActivityDescription(FF) {
        const LF = ++this.activityUpdateId,
          {
            primary: yF,
            secondary: EF
          } = "homePage" === FF ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await eF();
        var VF, UF;
        LF === this.activityUpdateId && (this.presence = {
          details: yF,
          state: EF,
          partyCap: (VF = "homePage" === FF, UF = (0, pF.i)((0, pF.b)()), VF || UF ? bF.d : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: FF,
          state: LF,
          partyCap: yF
        } = this.presence, EF = (VF = this.participants.getCount(), UF = yF, null === VF || null === UF ? null : [Math.min(VF, UF), UF]);
        var VF, UF;
        await (0, QF.e)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: aF.PLAYING,
            details: FF,
            state: LF,
            assets: {
              large_image: "icon",
              large_text: FF
            },
            timestamps: {
              start: this.startTime
            },
            party: null === EF ? void 0 : {
              size: EF
            }
          }
        })).catch((LF => {
          console.error(`Failed to update Discord activity rich presence with description="${FF}":`, LF)
        }))
      }
      async invite(FF, LF) {
        try {
          return await (0, QF.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (EF) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", EF)
        }
        const {
          success: yF
        } = await (0, QF.e)("shareLink", this.discordSdk.commands.shareLink({
          message: LF,
          custom_id: null !== FF && void 0 !== FF ? FF : void 0
        }));
        return yF ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: FF,
          guildId: LF
        } = this.getCurrentChannelAndGuild();
        return null !== LF ? VF.c.GUILD : null !== FF ? VF.c.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const FF = this.getCurrentChannelType(),
          LF = [wF.APPLICATION_COMMANDS, wF.IDENTIFY, wF.GUILDS, wF.WRITE_ACTIVITIES];
        switch (FF) {
          case VF.c.DM:
          case VF.c.GUILD:
            return [...LF];
          default:
            throw new Error(`Unknown Discord channel type: ${FF}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: FF,
          guildId: LF
        } = this.discordSdk;
        return {
          channelId: null !== FF && void 0 !== FF ? FF : null,
          guildId: null !== LF && void 0 !== LF ? LF : null
        }
      }
      async askDiscordUserForAuthorization() {
        const FF = this.getRequiredScopeForCurrentChannel(),
          {
            code: LF
          } = await (0, QF.e)("authorize", this.discordSdk.commands.authorize({
            client_id: HF.d.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: FF
          }));
        return LF
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(FF) {
        this.cachedAccessToken = FF
      }
      isAuthenticatedWith(FF) {
        return this.authenticatedAccessToken === FF
      }
      registerGuild(FF, LF) {
        this.guildNameCache[FF] = LF
      }
      async authenticate(FF) {
        await (0, QF.e)("authenticate", this.discordSdk.commands.authenticate({
          access_token: FF
        }));
        const LF = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = FF, LF && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: FF
          } = await (0, QF.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return FF
        } catch (FF) {
          return console.error("Failed to get user locale from Discord:", FF), null
        }
      }
      async getChannelName(FF) {
        return (0, QF.e)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: FF
        })).then((FF => FF.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(FF) {
        const LF = await this.getChannelName(FF);
        return VF.e.from({
          type: VF.c.DM,
          channelId: FF,
          channelName: LF
        })
      }
      getDiscordContextFromGuildId(FF) {
        const LF = this.guildNameCache[FF];
        return (0, UF.J)(LF) ? null : VF.d.from({
          type: VF.c.GUILD,
          guildId: FF,
          guildName: LF
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: FF,
          guildId: LF
        } = this.getCurrentChannelAndGuild();
        return null !== LF ? this.getDiscordContextFromGuildId(LF) : null !== FF ? this.getDiscordContextFromChannelId(FF) : null
      }
      async openExternalLink(FF) {
        await (0, QF.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: FF
        }))
      }
      exit(FF) {
        console.log("Exiting Discord Activity:", FF), this.discordSdk.close(EF.l.CLOSE_NORMAL, FF)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === EF.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const FF = getComputedStyle(document.documentElement),
          LF = (LF, yF) => {
            const EF = parseFloat(FF.getPropertyValue(`--discord-safe-area-inset-${LF}`));
            return isNaN(EF) || 0 === yF ? 0 : EF / yF * 100
          };
        uF.b.set({
          notchSize: {
            top: LF("top", window.innerHeight),
            right: Math.max(LF("right", window.innerWidth), 7),
            bottom: 0,
            left: LF("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);