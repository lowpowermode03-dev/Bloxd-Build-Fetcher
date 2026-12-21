export const id = 199;
export const ids = [199];
export const modules = {
  10250: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      BloxdDiscordActivitySdk: () => HE
    });
    var uE = XE(10256),
      OE = XE(449),
      pE = XE(756),
      lE = XE(2391),
      UE = XE(1817),
      DE = XE(25),
      qE = XE(1549),
      CE = XE(148),
      IE = XE(1530),
      cE = XE(1580),
      LE = XE(3089);
    const ME = {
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
      eE = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function AE() {
      const EE = (0, UE.d)(),
        {
          verb: mE,
          title: XE
        } = await async function(EE) {
          var mE;
          const XE = "Playing";
          if ((0, pE.H)(EE)) return {
            verb: XE,
            title: "Bloxd"
          };
          const uE = (0, CE.s)(EE);
          var OE;
          if (null !== uE) return {
            verb: null !== (OE = eE[EE]) && void 0 !== OE ? OE : ME[uE.type],
            title: await (0, IE.E)(cE.b.ENGLISH, uE.title)
          };
          const lE = await (0, LE.f)(EE);
          return {
            verb: null !== (mE = lE && ME[lE.gameCategory]) && void 0 !== mE ? mE : XE,
            title: (null === lE || void 0 === lE ? void 0 : lE.name) || "a Custom World"
          }
        }(EE.requestedGameNameWithVariation);
      if ((0, UE.f)(EE)) return {
        primary: `${mE} in a Discord World`
      };
      const uE = `${mE} in ${XE}`;
      return (0, pE.H)(EE.lobbyName) ? {
        primary: uE
      } : {
        primary: uE,
        secondary: `Lobby ${EE.lobbyName}`
      }
    }
    var PE = XE(298);
    class oE {
      constructor(EE, mE, XE) {
        this.fetchCount = EE, this.subscribeToCount = mE, this.onChange = XE, this.count = null
      }
      async start() {
        this.subscribeToCount((EE => {
          this.set(EE)
        })).catch((EE => {
          console.error("Failed to follow the Discord Activity's participants:", EE)
        }));
        try {
          const EE = await this.fetchCount();
          null === this.count && (this.count = EE)
        } catch (EE) {
          console.error("Failed to get the Discord Activity's participants:", EE)
        }
      }
      getCount() {
        return this.count
      }
      set(EE) {
        EE !== this.count && (this.count = EE, this.onChange())
      }
    }
    var JE = XE(2545);
    class TE {
      constructor(EE) {
        this.discordSdk = EE
      }
      async getSkus() {
        const {
          skus: EE
        } = await (0, JE.h)("getSkus", this.discordSdk.commands.getSkus()), mE = cE.c.get().getCurrentLanguageCode();
        return EE.map((EE => {
          let {
            id: XE,
            price: OE
          } = EE;
          return {
            id: XE,
            displayPrice: uE.i.formatPrice(OE, mE)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, JE.h)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(EE) {
        return (0, JE.h)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: EE
        }))
      }
      async onEntitlementCreated(EE) {
        const mE = mE => {
          let {
            entitlement: XE
          } = mE;
          EE(XE)
        };
        return await (0, JE.h)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", mE)), () => {
          (0, JE.h)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", mE)).catch((EE => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", EE)
          }))
        }
      }
    }
    var yE = function(EE) {
        return EE.APPLICATION_COMMANDS = "applications.commands", EE.IDENTIFY = "identify", EE.GUILDS = "guilds", EE.READ_DM_CHANNELS = "dm_channels.read", EE.WRITE_ACTIVITIES = "rpc.activities.write", EE
      }(yE || {}),
      bE = function(EE) {
        return EE[EE.PLAYING = 0] = "PLAYING", EE
      }(bE || {});
    class HE {
      constructor(EE) {
        this.discordSdk = EE, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new oE((async () => {
          const {
            participants: EE
          } = await (0, JE.h)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return EE.length
        }), (EE => (0, JE.h)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (mE => {
          let {
            participants: XE
          } = mE;
          EE(XE.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new TE(EE)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", qE.e.discordClientID);
        const EE = new uE.b(qE.e.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let mE = !1;
        setTimeout((() => {
          mE || (console.warn("Discord SDK took too long to initialize"), (0, lE.reloadBloxd)())
        }), 15e3), await EE.ready(), mE = !0;
        const XE = new HE(EE);
        return XE.isMobilePlatform() ? (XE.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          XE.applyDiscordSafeAreaNotch()
        }))) : await XE.encourageHardwareAcceleration(), XE
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: EE
          } = await (0, JE.h)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          EE || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (EE) {
          console.error("Failed to encourage hardware acceleration in the Discord client", EE)
        }
      }
      async updateActivityDescription(EE) {
        const mE = ++this.activityUpdateId,
          {
            primary: XE,
            secondary: uE
          } = "homePage" === EE ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await AE();
        var OE, pE;
        mE === this.activityUpdateId && (this.presence = {
          details: XE,
          state: uE,
          partyCap: (OE = "homePage" === EE, pE = (0, UE.f)((0, UE.d)()), OE || pE ? PE.d : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: EE,
          state: mE,
          partyCap: XE
        } = this.presence, uE = (OE = this.participants.getCount(), pE = XE, null === OE || null === pE ? null : [Math.min(OE, pE), pE]);
        var OE, pE;
        await (0, JE.h)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: bE.PLAYING,
            details: EE,
            state: mE,
            assets: {
              large_image: "icon",
              large_text: EE
            },
            timestamps: {
              start: this.startTime
            },
            party: null === uE ? void 0 : {
              size: uE
            }
          }
        })).catch((mE => {
          console.error(`Failed to update Discord activity rich presence with description="${EE}":`, mE)
        }))
      }
      async invite(EE, mE) {
        try {
          return await (0, JE.h)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (uE) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", uE)
        }
        const {
          success: XE
        } = await (0, JE.h)("shareLink", this.discordSdk.commands.shareLink({
          message: mE,
          custom_id: null !== EE && void 0 !== EE ? EE : void 0
        }));
        return XE ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: EE,
          guildId: mE
        } = this.getCurrentChannelAndGuild();
        return null !== mE ? OE.e.GUILD : null !== EE ? OE.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const EE = this.getCurrentChannelType(),
          mE = [yE.APPLICATION_COMMANDS, yE.IDENTIFY, yE.GUILDS, yE.WRITE_ACTIVITIES];
        switch (EE) {
          case OE.e.DM:
          case OE.e.GUILD:
            return [...mE];
          default:
            throw new Error(`Unknown Discord channel type: ${EE}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: EE,
          guildId: mE
        } = this.discordSdk;
        return {
          channelId: null !== EE && void 0 !== EE ? EE : null,
          guildId: null !== mE && void 0 !== mE ? mE : null
        }
      }
      async askDiscordUserForAuthorization() {
        const EE = this.getRequiredScopeForCurrentChannel(),
          {
            code: mE
          } = await (0, JE.h)("authorize", this.discordSdk.commands.authorize({
            client_id: qE.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: EE
          }));
        return mE
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(EE) {
        this.cachedAccessToken = EE
      }
      isAuthenticatedWith(EE) {
        return this.authenticatedAccessToken === EE
      }
      registerGuild(EE, mE) {
        this.guildNameCache[EE] = mE
      }
      async authenticate(EE) {
        await (0, JE.h)("authenticate", this.discordSdk.commands.authenticate({
          access_token: EE
        }));
        const mE = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = EE, mE && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: EE
          } = await (0, JE.h)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return EE
        } catch (EE) {
          return console.error("Failed to get user locale from Discord:", EE), null
        }
      }
      async getChannelName(EE) {
        return (0, JE.h)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: EE
        })).then((EE => EE.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(EE) {
        const mE = await this.getChannelName(EE);
        return OE.k.from({
          type: OE.e.DM,
          channelId: EE,
          channelName: mE
        })
      }
      getDiscordContextFromGuildId(EE) {
        const mE = this.guildNameCache[EE];
        return (0, pE.H)(mE) ? null : OE.g.from({
          type: OE.e.GUILD,
          guildId: EE,
          guildName: mE
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: EE,
          guildId: mE
        } = this.getCurrentChannelAndGuild();
        return null !== mE ? this.getDiscordContextFromGuildId(mE) : null !== EE ? this.getDiscordContextFromChannelId(EE) : null
      }
      async openExternalLink(EE) {
        await (0, JE.h)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: EE
        }))
      }
      exit(EE) {
        console.log("Exiting Discord Activity:", EE), this.discordSdk.close(uE.m.CLOSE_NORMAL, EE)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === uE.e.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const EE = getComputedStyle(document.documentElement),
          mE = (mE, XE) => {
            const uE = parseFloat(EE.getPropertyValue(`--discord-safe-area-inset-${mE}`));
            return isNaN(uE) || 0 === XE ? 0 : uE / XE * 100
          };
        DE.e.set({
          notchSize: {
            top: mE("top", window.innerHeight),
            right: Math.max(mE("right", window.innerWidth), 7),
            bottom: 0,
            left: mE("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);