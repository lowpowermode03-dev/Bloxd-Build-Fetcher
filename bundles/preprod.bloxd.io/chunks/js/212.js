export const id = 212;
export const ids = [212];
export const modules = {
  10495: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      BloxdDiscordActivitySdk: () => Pk
    });
    var Qk = Gk(10498),
      hk = Gk(436),
      ck = Gk(745),
      xk = Gk(2300),
      Hk = Gk(1724),
      Jk = Gk(19),
      dk = Gk(1442),
      Zk = Gk(131),
      jk = Gk(1424),
      Mk = Gk(1480),
      nk = Gk(3087);
    const ek = {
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
      Xk = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Uk() {
      const kk = (0, Hk.c)(),
        {
          verb: mk,
          title: Gk
        } = await async function(kk) {
          var mk;
          const Gk = "Playing";
          if ((0, ck.F)(kk)) return {
            verb: Gk,
            title: "Bloxd"
          };
          const Qk = (0, Zk.q)(kk);
          var hk;
          if (null !== Qk) return {
            verb: null !== (hk = Xk[kk]) && void 0 !== hk ? hk : ek[Qk.type],
            title: await (0, jk.C)(Mk.b.ENGLISH, Qk.title)
          };
          const xk = await (0, nk.g)(kk);
          return {
            verb: null !== (mk = xk && ek[xk.gameCategory]) && void 0 !== mk ? mk : Gk,
            title: (null === xk || void 0 === xk ? void 0 : xk.name) || "a Custom World"
          }
        }(kk.requestedGameNameWithVariation);
      if ((0, Hk.i)(kk)) return {
        primary: `${mk} in a Discord World`
      };
      const Qk = `${mk} in ${Gk}`;
      return (0, ck.F)(kk.lobbyName) ? {
        primary: Qk
      } : {
        primary: Qk,
        secondary: `Lobby ${kk.lobbyName}`
      }
    }
    var gk = Gk(273);
    class lk {
      constructor(kk, mk, Gk) {
        this.fetchCount = kk, this.subscribeToCount = mk, this.onChange = Gk, this.count = null
      }
      async start() {
        this.subscribeToCount((kk => {
          this.set(kk)
        })).catch((kk => {
          console.error("Failed to follow the Discord Activity's participants:", kk)
        }));
        try {
          const kk = await this.fetchCount();
          null === this.count && (this.count = kk)
        } catch (kk) {
          console.error("Failed to get the Discord Activity's participants:", kk)
        }
      }
      getCount() {
        return this.count
      }
      set(kk) {
        kk !== this.count && (this.count = kk, this.onChange())
      }
    }
    var pk = Gk(2467);
    class qk {
      constructor(kk) {
        this.discordSdk = kk
      }
      async getSkus() {
        const {
          skus: kk
        } = await (0, pk.f)("getSkus", this.discordSdk.commands.getSkus()), mk = Mk.e.get().getCurrentLanguageCode();
        return kk.map((kk => {
          let {
            id: Gk,
            price: hk
          } = kk;
          return {
            id: Gk,
            displayPrice: Qk.i.formatPrice(hk, mk)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, pk.f)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(kk) {
        return (0, pk.f)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: kk
        }))
      }
      async onEntitlementCreated(kk) {
        const mk = mk => {
          let {
            entitlement: Gk
          } = mk;
          kk(Gk)
        };
        return await (0, pk.f)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", mk)), () => {
          (0, pk.f)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", mk)).catch((kk => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", kk)
          }))
        }
      }
    }
    var Ck = function(kk) {
        return kk.APPLICATION_COMMANDS = "applications.commands", kk.IDENTIFY = "identify", kk.GUILDS = "guilds", kk.READ_DM_CHANNELS = "dm_channels.read", kk.WRITE_ACTIVITIES = "rpc.activities.write", kk
      }(Ck || {}),
      Rk = function(kk) {
        return kk[kk.PLAYING = 0] = "PLAYING", kk
      }(Rk || {});
    class Pk {
      constructor(kk) {
        this.discordSdk = kk, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new lk((async () => {
          const {
            participants: kk
          } = await (0, pk.f)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return kk.length
        }), (kk => (0, pk.f)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (mk => {
          let {
            participants: Gk
          } = mk;
          kk(Gk.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new qk(kk)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", dk.b.discordClientID);
        const kk = new Qk.d(dk.b.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let mk = !1;
        setTimeout((() => {
          mk || (console.warn("Discord SDK took too long to initialize"), (0, xk.reloadBloxd)())
        }), 15e3), await kk.ready(), mk = !0;
        const Gk = new Pk(kk);
        return Gk.isMobilePlatform() ? (Gk.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Gk.applyDiscordSafeAreaNotch()
        }))) : await Gk.encourageHardwareAcceleration(), Gk
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: kk
          } = await (0, pk.f)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          kk || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (kk) {
          console.error("Failed to encourage hardware acceleration in the Discord client", kk)
        }
      }
      async updateActivityDescription(kk) {
        const mk = ++this.activityUpdateId,
          {
            primary: Gk,
            secondary: Qk
          } = "homePage" === kk ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Uk();
        var hk, ck;
        mk === this.activityUpdateId && (this.presence = {
          details: Gk,
          state: Qk,
          partyCap: (hk = "homePage" === kk, ck = (0, Hk.i)((0, Hk.c)()), hk || ck ? gk.b : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: kk,
          state: mk,
          partyCap: Gk
        } = this.presence, Qk = (hk = this.participants.getCount(), ck = Gk, null === hk || null === ck ? null : [Math.min(hk, ck), ck]);
        var hk, ck;
        await (0, pk.f)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Rk.PLAYING,
            details: kk,
            state: mk,
            assets: {
              large_image: "icon",
              large_text: kk
            },
            timestamps: {
              start: this.startTime
            },
            party: null === Qk ? void 0 : {
              size: Qk
            }
          }
        })).catch((mk => {
          console.error(`Failed to update Discord activity rich presence with description="${kk}":`, mk)
        }))
      }
      async invite(kk, mk) {
        try {
          return await (0, pk.f)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (Qk) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", Qk)
        }
        const {
          success: Gk
        } = await (0, pk.f)("shareLink", this.discordSdk.commands.shareLink({
          message: mk,
          custom_id: null !== kk && void 0 !== kk ? kk : void 0
        }));
        return Gk ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: kk,
          guildId: mk
        } = this.getCurrentChannelAndGuild();
        return null !== mk ? hk.d.GUILD : null !== kk ? hk.d.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const kk = this.getCurrentChannelType(),
          mk = [Ck.APPLICATION_COMMANDS, Ck.IDENTIFY, Ck.GUILDS, Ck.WRITE_ACTIVITIES];
        switch (kk) {
          case hk.d.DM:
          case hk.d.GUILD:
            return [...mk];
          default:
            throw new Error(`Unknown Discord channel type: ${kk}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: kk,
          guildId: mk
        } = this.discordSdk;
        return {
          channelId: null !== kk && void 0 !== kk ? kk : null,
          guildId: null !== mk && void 0 !== mk ? mk : null
        }
      }
      async askDiscordUserForAuthorization() {
        const kk = this.getRequiredScopeForCurrentChannel(),
          {
            code: mk
          } = await (0, pk.f)("authorize", this.discordSdk.commands.authorize({
            client_id: dk.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: kk
          }));
        return mk
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(kk) {
        this.cachedAccessToken = kk
      }
      isAuthenticatedWith(kk) {
        return this.authenticatedAccessToken === kk
      }
      registerGuild(kk, mk) {
        this.guildNameCache[kk] = mk
      }
      async authenticate(kk) {
        await (0, pk.f)("authenticate", this.discordSdk.commands.authenticate({
          access_token: kk
        }));
        const mk = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = kk, mk && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: kk
          } = await (0, pk.f)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return kk
        } catch (kk) {
          return console.error("Failed to get user locale from Discord:", kk), null
        }
      }
      async getChannelName(kk) {
        return (0, pk.f)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: kk
        })).then((kk => kk.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(kk) {
        const mk = await this.getChannelName(kk);
        return hk.f.from({
          type: hk.d.DM,
          channelId: kk,
          channelName: mk
        })
      }
      getDiscordContextFromGuildId(kk) {
        const mk = this.guildNameCache[kk];
        return (0, ck.F)(mk) ? null : hk.e.from({
          type: hk.d.GUILD,
          guildId: kk,
          guildName: mk
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: kk,
          guildId: mk
        } = this.getCurrentChannelAndGuild();
        return null !== mk ? this.getDiscordContextFromGuildId(mk) : null !== kk ? this.getDiscordContextFromChannelId(kk) : null
      }
      async openExternalLink(kk) {
        await (0, pk.f)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: kk
        }))
      }
      exit(kk) {
        console.log("Exiting Discord Activity:", kk), this.discordSdk.close(Qk.k.CLOSE_NORMAL, kk)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === Qk.h.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const kk = getComputedStyle(document.documentElement),
          mk = (mk, Gk) => {
            const Qk = parseFloat(kk.getPropertyValue(`--discord-safe-area-inset-${mk}`));
            return isNaN(Qk) || 0 === Gk ? 0 : Qk / Gk * 100
          };
        Jk.b.set({
          notchSize: {
            top: mk("top", window.innerHeight),
            right: Math.max(mk("right", window.innerWidth), 7),
            bottom: 0,
            left: mk("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);