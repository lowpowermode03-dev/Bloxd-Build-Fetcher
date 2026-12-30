export const id = 217;
export const ids = [217];
export const modules = {
  11338: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      BloxdDiscordActivitySdk: () => IK
    });
    var pK = iK(11340),
      aK = iK(714),
      AK = iK(430),
      XK = iK(2477),
      VK = iK(1787),
      rK = iK(26),
      QK = iK(1513),
      WK = iK(117),
      UK = iK(1496),
      vK = iK(1538),
      sK = iK(3271);
    const jK = {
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
      tK = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function RK() {
      const KK = (0, VK.b)(),
        {
          verb: wK,
          title: iK
        } = await async function(KK) {
          var wK;
          const iK = "Playing";
          if ((0, AK.K)(KK)) return {
            verb: iK,
            title: "Bloxd"
          };
          const pK = (0, WK.s)(KK);
          var aK;
          if (null !== pK) return {
            verb: null !== (aK = tK[KK]) && void 0 !== aK ? aK : jK[pK.type],
            title: await (0, UK.A)(vK.c.ENGLISH, pK.title)
          };
          const XK = await (0, sK.e)(KK);
          return {
            verb: null !== (wK = XK && jK[XK.gameCategory]) && void 0 !== wK ? wK : iK,
            title: (null === XK || void 0 === XK ? void 0 : XK.name) || "a Custom World"
          }
        }(KK.requestedGameNameWithVariation);
      if ((0, VK.j)(KK)) return {
        primary: `${wK} in a Discord World`
      };
      const pK = `${wK} in ${iK}`;
      return (0, AK.K)(KK.lobbyName) ? {
        primary: pK
      } : {
        primary: pK,
        secondary: `Lobby ${KK.lobbyName}`
      }
    }
    var cK = iK(548);
    class PK {
      constructor(KK, wK, iK) {
        this.fetchCount = KK, this.subscribeToCount = wK, this.onChange = iK, this.count = null
      }
      async start() {
        this.subscribeToCount((KK => {
          this.set(KK)
        })).catch((KK => {
          console.error("Failed to follow the Discord Activity's participants:", KK)
        }));
        try {
          const KK = await this.fetchCount();
          null === this.count && (this.count = KK)
        } catch (KK) {
          console.error("Failed to get the Discord Activity's participants:", KK)
        }
      }
      getCount() {
        return this.count
      }
      set(KK) {
        KK !== this.count && (this.count = KK, this.onChange())
      }
    }
    var uK = iK(2632);
    class YK {
      constructor(KK) {
        this.discordSdk = KK
      }
      async getSkus() {
        const {
          skus: KK
        } = await (0, uK.e)("getSkus", this.discordSdk.commands.getSkus()), wK = vK.g.get().getCurrentLanguageCode();
        return KK.map((KK => {
          let {
            id: iK,
            price: aK
          } = KK;
          return {
            id: iK,
            displayPrice: pK.l.formatPrice(aK, wK)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, uK.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(KK) {
        return (0, uK.e)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: KK
        }))
      }
      async onEntitlementCreated(KK) {
        const wK = wK => {
          let {
            entitlement: iK
          } = wK;
          KK(iK)
        };
        return await (0, uK.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", wK)), () => {
          (0, uK.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", wK)).catch((KK => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", KK)
          }))
        }
      }
    }
    var qK = function(KK) {
        return KK.APPLICATION_COMMANDS = "applications.commands", KK.IDENTIFY = "identify", KK.GUILDS = "guilds", KK.READ_DM_CHANNELS = "dm_channels.read", KK.WRITE_ACTIVITIES = "rpc.activities.write", KK
      }(qK || {}),
      gK = function(KK) {
        return KK[KK.PLAYING = 0] = "PLAYING", KK
      }(gK || {});
    class IK {
      constructor(KK) {
        this.discordSdk = KK, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new PK((async () => {
          const {
            participants: KK
          } = await (0, uK.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return KK.length
        }), (KK => (0, uK.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (wK => {
          let {
            participants: iK
          } = wK;
          KK(iK.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new YK(KK)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", QK.c.discordClientID);
        const KK = new pK.e(QK.c.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let wK = !1;
        setTimeout((() => {
          wK || (console.warn("Discord SDK took too long to initialize"), (0, XK.reloadBloxd)())
        }), 15e3), await KK.ready(), wK = !0;
        const iK = new IK(KK);
        return iK.isMobilePlatform() ? (iK.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          iK.applyDiscordSafeAreaNotch()
        }))) : await iK.encourageHardwareAcceleration(), iK
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: KK
          } = await (0, uK.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          KK || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (KK) {
          console.error("Failed to encourage hardware acceleration in the Discord client", KK)
        }
      }
      async updateActivityDescription(KK) {
        const wK = ++this.activityUpdateId,
          {
            primary: iK,
            secondary: pK
          } = "homePage" === KK ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await RK();
        var aK, AK;
        wK === this.activityUpdateId && (this.presence = {
          details: iK,
          state: pK,
          partyCap: (aK = "homePage" === KK, AK = (0, VK.j)((0, VK.b)()), aK || AK ? cK.c : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: KK,
          state: wK,
          partyCap: iK
        } = this.presence, pK = (aK = this.participants.getCount(), AK = iK, null === aK || null === AK ? null : [Math.min(aK, AK), AK]);
        var aK, AK;
        await (0, uK.e)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: gK.PLAYING,
            details: KK,
            state: wK,
            assets: {
              large_image: "icon",
              large_text: KK
            },
            timestamps: {
              start: this.startTime
            },
            party: null === pK ? void 0 : {
              size: pK
            }
          }
        })).catch((wK => {
          console.error(`Failed to update Discord activity rich presence with description="${KK}":`, wK)
        }))
      }
      async invite(KK, wK) {
        try {
          return await (0, uK.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (pK) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", pK)
        }
        const {
          success: iK
        } = await (0, uK.e)("shareLink", this.discordSdk.commands.shareLink({
          message: wK,
          custom_id: null !== KK && void 0 !== KK ? KK : void 0
        }));
        return iK ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: KK,
          guildId: wK
        } = this.getCurrentChannelAndGuild();
        return null !== wK ? aK.c.GUILD : null !== KK ? aK.c.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const KK = this.getCurrentChannelType(),
          wK = [qK.APPLICATION_COMMANDS, qK.IDENTIFY, qK.GUILDS, qK.WRITE_ACTIVITIES];
        switch (KK) {
          case aK.c.DM:
          case aK.c.GUILD:
            return [...wK];
          default:
            throw new Error(`Unknown Discord channel type: ${KK}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: KK,
          guildId: wK
        } = this.discordSdk;
        return {
          channelId: null !== KK && void 0 !== KK ? KK : null,
          guildId: null !== wK && void 0 !== wK ? wK : null
        }
      }
      async askDiscordUserForAuthorization() {
        const KK = this.getRequiredScopeForCurrentChannel(),
          {
            code: wK
          } = await (0, uK.e)("authorize", this.discordSdk.commands.authorize({
            client_id: QK.c.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: KK
          }));
        return wK
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(KK) {
        this.cachedAccessToken = KK
      }
      isAuthenticatedWith(KK) {
        return this.authenticatedAccessToken === KK
      }
      setGuilds(KK) {
        this.guildNameCache = Object.fromEntries(KK.map((KK => {
          let {
            id: wK,
            name: iK
          } = KK;
          return [wK, iK]
        })))
      }
      async authenticate(KK) {
        await (0, uK.e)("authenticate", this.discordSdk.commands.authenticate({
          access_token: KK
        }));
        const wK = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = KK, wK && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: KK
          } = await (0, uK.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return KK
        } catch (KK) {
          return console.error("Failed to get user locale from Discord:", KK), null
        }
      }
      async getChannelName(KK) {
        return (0, uK.e)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: KK
        })).then((KK => KK.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(KK) {
        const wK = await this.getChannelName(KK);
        return aK.i.from({
          type: aK.c.DM,
          channelId: KK,
          channelName: wK
        })
      }
      getDiscordContextFromGuildId(KK) {
        const wK = this.guildNameCache[KK];
        return (0, AK.K)(wK) ? null : aK.e.from({
          type: aK.c.GUILD,
          guildId: KK,
          guildName: wK
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: KK,
          guildId: wK
        } = this.getCurrentChannelAndGuild();
        return null !== wK ? this.getDiscordContextFromGuildId(wK) : null !== KK ? this.getDiscordContextFromChannelId(KK) : null
      }
      async openExternalLink(KK) {
        await (0, uK.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: KK
        }))
      }
      exit(KK) {
        console.log("Exiting Discord Activity:", KK), this.discordSdk.close(pK.m.CLOSE_NORMAL, KK)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === pK.h.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const KK = getComputedStyle(document.documentElement),
          wK = (wK, iK) => {
            const pK = parseFloat(KK.getPropertyValue(`--discord-safe-area-inset-${wK}`));
            return isNaN(pK) || 0 === iK ? 0 : pK / iK * 100
          };
        rK.e.set({
          notchSize: {
            top: wK("top", window.innerHeight),
            right: Math.max(wK("right", window.innerWidth), 7),
            bottom: 0,
            left: wK("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);