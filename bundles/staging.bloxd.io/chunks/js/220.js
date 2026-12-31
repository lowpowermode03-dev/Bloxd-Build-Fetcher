export const id = 220;
export const ids = [220];
export const modules = {
  11375: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      BloxdDiscordActivitySdk: () => lU
    });
    var EU = aU(11378),
      cU = aU(777),
      XU = aU(455),
      dU = aU(2485),
      HU = aU(1846),
      sU = aU(28),
      hU = aU(1580),
      DU = aU(125),
      vU = aU(1609),
      AU = aU(1628),
      nU = aU(3328);
    const MU = {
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
      KU = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function VU() {
      const UU = (0, HU.b)(),
        {
          verb: pU,
          title: aU
        } = await bU(UU.requestedGameNameWithVariation);
      if ((0, HU.i)(UU)) return {
        primary: `${pU} in a Discord World`
      };
      const EU = `${pU} in ${aU}`;
      return (0, XU.I)(UU.lobbyName) ? {
        primary: EU
      } : {
        primary: EU,
        secondary: `Lobby ${UU.lobbyName}`
      }
    }
    async function bU(UU) {
      var pU;
      const aU = "Playing";
      if ((0, XU.I)(UU)) return {
        verb: aU,
        title: "Bloxd"
      };
      const EU = (0, DU.o)(UU);
      var cU;
      if (null !== EU) return {
        verb: null !== (cU = KU[UU]) && void 0 !== cU ? cU : MU[EU.type],
        title: await (0, vU.H)(AU.c.ENGLISH, EU.title)
      };
      const dU = await (0, nU.g)(UU);
      return {
        verb: null !== (pU = dU && MU[dU.gameCategory]) && void 0 !== pU ? pU : aU,
        title: (null === dU || void 0 === dU ? void 0 : dU.name) || "a Custom World"
      }
    }
    var CU = aU(604);
    class rU {
      constructor(UU, pU, aU) {
        this.fetchCount = UU, this.subscribeToCount = pU, this.onChange = aU, this.count = null
      }
      async start() {
        this.subscribeToCount((UU => {
          this.set(UU)
        })).catch((UU => {
          console.error("Failed to follow the Discord Activity's participants:", UU)
        }));
        try {
          const UU = await this.fetchCount();
          null === this.count && (this.count = UU)
        } catch (UU) {
          console.error("Failed to get the Discord Activity's participants:", UU)
        }
      }
      getCount() {
        return this.count
      }
      set(UU) {
        UU !== this.count && (this.count = UU, this.onChange())
      }
    }
    var TU = aU(2644);
    class fU {
      constructor(UU) {
        this.discordSdk = UU
      }
      async getSkus() {
        const {
          skus: UU
        } = await (0, TU.h)("getSkus", this.discordSdk.commands.getSkus()), pU = AU.f.get().getCurrentLanguageCode();
        return UU.map((UU => {
          let {
            id: aU,
            price: cU
          } = UU;
          return {
            id: aU,
            displayPrice: EU.i.formatPrice(cU, pU)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, TU.h)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(UU) {
        return (0, TU.h)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: UU
        }))
      }
      async onEntitlementCreated(UU) {
        const pU = pU => {
          let {
            entitlement: aU
          } = pU;
          UU(aU)
        };
        return await (0, TU.h)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", pU)), () => {
          (0, TU.h)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", pU)).catch((UU => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", UU)
          }))
        }
      }
    }
    var WU = function(UU) {
        return UU.APPLICATION_COMMANDS = "applications.commands", UU.IDENTIFY = "identify", UU.GUILDS = "guilds", UU.READ_DM_CHANNELS = "dm_channels.read", UU.WRITE_ACTIVITIES = "rpc.activities.write", UU
      }(WU || {}),
      qU = function(UU) {
        return UU[UU.PLAYING = 0] = "PLAYING", UU
      }(qU || {});
    class lU {
      constructor(UU) {
        this.discordSdk = UU, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new rU((async () => {
          const {
            participants: UU
          } = await (0, TU.h)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return UU.length
        }), (UU => (0, TU.h)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (pU => {
          let {
            participants: aU
          } = pU;
          UU(aU.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new fU(UU)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", hU.d.discordClientID);
        const UU = new EU.d(hU.d.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let pU = !1;
        setTimeout((() => {
          pU || (console.warn("Discord SDK took too long to initialize"), (0, dU.reloadBloxd)())
        }), 15e3), await UU.ready(), pU = !0;
        const aU = new lU(UU);
        return aU.isMobilePlatform() ? (aU.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          aU.applyDiscordSafeAreaNotch()
        }))) : await aU.encourageHardwareAcceleration(), aU
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: UU
          } = await (0, TU.h)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          UU || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (UU) {
          console.error("Failed to encourage hardware acceleration in the Discord client", UU)
        }
      }
      async updateActivityDescription(UU) {
        const pU = ++this.activityUpdateId,
          {
            primary: aU,
            secondary: EU
          } = "homePage" === UU ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await VU();
        var cU, XU;
        pU === this.activityUpdateId && (this.presence = {
          details: aU,
          state: EU,
          partyCap: (cU = "homePage" === UU, XU = (0, HU.i)((0, HU.b)()), cU || XU ? CU.c : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: UU,
          state: pU,
          partyCap: aU
        } = this.presence, EU = (cU = this.participants.getCount(), XU = aU, null === cU || null === XU ? null : [Math.min(cU, XU), XU]);
        var cU, XU;
        await (0, TU.h)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: qU.PLAYING,
            details: UU,
            state: pU,
            assets: {
              large_image: "icon",
              large_text: UU
            },
            timestamps: {
              start: this.startTime
            },
            party: null === EU ? void 0 : {
              size: EU
            }
          }
        })).catch((pU => {
          console.error(`Failed to update Discord activity rich presence with description="${UU}":`, pU)
        }))
      }
      async invite(UU, pU) {
        try {
          return await (0, TU.h)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (EU) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", EU)
        }
        const {
          success: aU
        } = await (0, TU.h)("shareLink", this.discordSdk.commands.shareLink({
          message: pU,
          custom_id: null !== UU && void 0 !== UU ? UU : void 0
        }));
        return aU ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: UU,
          guildId: pU
        } = this.getCurrentChannelAndGuild();
        return null !== pU ? cU.d.GUILD : null !== UU ? cU.d.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const UU = this.getCurrentChannelType(),
          pU = [WU.APPLICATION_COMMANDS, WU.IDENTIFY, WU.GUILDS, WU.WRITE_ACTIVITIES];
        switch (UU) {
          case cU.d.DM:
          case cU.d.GUILD:
            return [...pU];
          default:
            throw new Error(`Unknown Discord channel type: ${UU}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: UU,
          guildId: pU
        } = this.discordSdk;
        return {
          channelId: null !== UU && void 0 !== UU ? UU : null,
          guildId: null !== pU && void 0 !== pU ? pU : null
        }
      }
      async askDiscordUserForAuthorization() {
        const UU = this.getRequiredScopeForCurrentChannel(),
          {
            code: pU
          } = await (0, TU.h)("authorize", this.discordSdk.commands.authorize({
            client_id: hU.d.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: UU
          }));
        return pU
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(UU) {
        this.cachedAccessToken = UU
      }
      isAuthenticatedWith(UU) {
        return this.authenticatedAccessToken === UU
      }
      setGuilds(UU) {
        this.guildNameCache = Object.fromEntries(UU.map((UU => {
          let {
            id: pU,
            name: aU
          } = UU;
          return [pU, aU]
        })))
      }
      async authenticate(UU) {
        await (0, TU.h)("authenticate", this.discordSdk.commands.authenticate({
          access_token: UU
        }));
        const pU = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = UU, pU && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: UU
          } = await (0, TU.h)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return UU
        } catch (UU) {
          return console.error("Failed to get user locale from Discord:", UU), null
        }
      }
      async getChannelName(UU) {
        return (0, TU.h)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: UU
        })).then((UU => UU.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(UU) {
        const pU = await this.getChannelName(UU);
        return cU.k.from({
          type: cU.d.DM,
          channelId: UU,
          channelName: pU
        })
      }
      getDiscordContextFromGuildId(UU) {
        const pU = this.guildNameCache[UU];
        return (0, XU.I)(pU) ? null : cU.g.from({
          type: cU.d.GUILD,
          guildId: UU,
          guildName: pU
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: UU,
          guildId: pU
        } = this.getCurrentChannelAndGuild();
        return null !== pU ? this.getDiscordContextFromGuildId(pU) : null !== UU ? this.getDiscordContextFromChannelId(UU) : null
      }
      async openExternalLink(UU) {
        await (0, TU.h)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: UU
        }))
      }
      exit(UU) {
        console.log("Exiting Discord Activity:", UU), this.discordSdk.close(EU.m.CLOSE_NORMAL, UU)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === EU.h.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const UU = getComputedStyle(document.documentElement),
          pU = (pU, aU) => {
            const EU = parseFloat(UU.getPropertyValue(`--discord-safe-area-inset-${pU}`));
            return isNaN(EU) || 0 === aU ? 0 : EU / aU * 100
          };
        sU.e.set({
          notchSize: {
            top: pU("top", window.innerHeight),
            right: Math.max(pU("right", window.innerWidth), 7),
            bottom: 0,
            left: pU("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);