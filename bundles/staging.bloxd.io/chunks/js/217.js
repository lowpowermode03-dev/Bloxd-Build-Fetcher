export const id = 217;
export const ids = [217];
export const modules = {
  11209: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      BloxdDiscordActivitySdk: () => Qm
    });
    var dm = Um(11215),
      xm = Um(782),
      Am = Um(469),
      Dm = Um(2438),
      Bm = Um(1762),
      Pm = Um(14),
      Lm = Um(1486),
      Fm = Um(121),
      hm = Um(1471),
      bm = Um(1511),
      am = Um(3255);
    const km = {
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
      Rm = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function lm() {
      const mm = (0, Bm.b)(),
        {
          verb: Hm,
          title: Um
        } = await async function(mm) {
          var Hm;
          const Um = "Playing";
          if ((0, Am.L)(mm)) return {
            verb: Um,
            title: "Bloxd"
          };
          const dm = (0, Fm.j)(mm);
          var xm;
          if (null !== dm) return {
            verb: null !== (xm = Rm[mm]) && void 0 !== xm ? xm : km[dm.type],
            title: await (0, hm.H)(bm.d.ENGLISH, dm.title)
          };
          const Dm = await (0, am.d)(mm);
          return {
            verb: null !== (Hm = Dm && km[Dm.gameCategory]) && void 0 !== Hm ? Hm : Um,
            title: (null === Dm || void 0 === Dm ? void 0 : Dm.name) || "a Custom World"
          }
        }(mm.requestedGameNameWithVariation);
      if ((0, Bm.f)(mm)) return {
        primary: `${Hm} in a Discord World`
      };
      const dm = `${Hm} in ${Um}`;
      return (0, Am.L)(mm.lobbyName) ? {
        primary: dm
      } : {
        primary: dm,
        secondary: `Lobby ${mm.lobbyName}`
      }
    }
    var Im = Um(617);
    class Nm {
      constructor(mm, Hm, Um) {
        this.fetchCount = mm, this.subscribeToCount = Hm, this.onChange = Um, this.count = null
      }
      async start() {
        this.subscribeToCount((mm => {
          this.set(mm)
        })).catch((mm => {
          console.error("Failed to follow the Discord Activity's participants:", mm)
        }));
        try {
          const mm = await this.fetchCount();
          null === this.count && (this.count = mm)
        } catch (mm) {
          console.error("Failed to get the Discord Activity's participants:", mm)
        }
      }
      getCount() {
        return this.count
      }
      set(mm) {
        mm !== this.count && (this.count = mm, this.onChange())
      }
    }
    var sm = Um(2584);
    class pm {
      constructor(mm) {
        this.discordSdk = mm
      }
      async getSkus() {
        const {
          skus: mm
        } = await (0, sm.d)("getSkus", this.discordSdk.commands.getSkus()), Hm = bm.f.get().getCurrentLanguageCode();
        return mm.map((mm => {
          let {
            id: Um,
            price: xm
          } = mm;
          return {
            id: Um,
            displayPrice: dm.f.formatPrice(xm, Hm)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, sm.d)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(mm) {
        return (0, sm.d)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: mm
        }))
      }
      async onEntitlementCreated(mm) {
        const Hm = Hm => {
          let {
            entitlement: Um
          } = Hm;
          mm(Um)
        };
        return await (0, sm.d)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", Hm)), () => {
          (0, sm.d)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", Hm)).catch((mm => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", mm)
          }))
        }
      }
    }
    var Mm = function(mm) {
        return mm.APPLICATION_COMMANDS = "applications.commands", mm.IDENTIFY = "identify", mm.GUILDS = "guilds", mm.READ_DM_CHANNELS = "dm_channels.read", mm.WRITE_ACTIVITIES = "rpc.activities.write", mm
      }(Mm || {}),
      Km = function(mm) {
        return mm[mm.PLAYING = 0] = "PLAYING", mm
      }(Km || {});
    class Qm {
      constructor(mm) {
        this.discordSdk = mm, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Nm((async () => {
          const {
            participants: mm
          } = await (0, sm.d)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return mm.length
        }), (mm => (0, sm.d)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Hm => {
          let {
            participants: Um
          } = Hm;
          mm(Um.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new pm(mm)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", Lm.b.discordClientID);
        const mm = new dm.c(Lm.b.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let Hm = !1;
        setTimeout((() => {
          Hm || (console.warn("Discord SDK took too long to initialize"), (0, Dm.reloadBloxd)())
        }), 15e3), await mm.ready(), Hm = !0;
        const Um = new Qm(mm);
        return Um.isMobilePlatform() ? (Um.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Um.applyDiscordSafeAreaNotch()
        }))) : await Um.encourageHardwareAcceleration(), Um
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: mm
          } = await (0, sm.d)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          mm || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (mm) {
          console.error("Failed to encourage hardware acceleration in the Discord client", mm)
        }
      }
      async updateActivityDescription(mm) {
        const Hm = ++this.activityUpdateId,
          {
            primary: Um,
            secondary: dm
          } = "homePage" === mm ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await lm();
        var xm, Am;
        Hm === this.activityUpdateId && (this.presence = {
          details: Um,
          state: dm,
          partyCap: (xm = "homePage" === mm, Am = (0, Bm.f)((0, Bm.b)()), xm || Am ? Im.e : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: mm,
          state: Hm,
          partyCap: Um
        } = this.presence, dm = (xm = this.participants.getCount(), Am = Um, null === xm || null === Am ? null : [Math.min(xm, Am), Am]);
        var xm, Am;
        await (0, sm.d)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Km.PLAYING,
            details: mm,
            state: Hm,
            assets: {
              large_image: "icon",
              large_text: mm
            },
            timestamps: {
              start: this.startTime
            },
            party: null === dm ? void 0 : {
              size: dm
            }
          }
        })).catch((Hm => {
          console.error(`Failed to update Discord activity rich presence with description="${mm}":`, Hm)
        }))
      }
      async invite(mm, Hm) {
        try {
          return await (0, sm.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (dm) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", dm)
        }
        const {
          success: Um
        } = await (0, sm.d)("shareLink", this.discordSdk.commands.shareLink({
          message: Hm,
          custom_id: null !== mm && void 0 !== mm ? mm : void 0
        }));
        return Um ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: mm,
          guildId: Hm
        } = this.getCurrentChannelAndGuild();
        return null !== Hm ? xm.b.GUILD : null !== mm ? xm.b.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const mm = this.getCurrentChannelType(),
          Hm = [Mm.APPLICATION_COMMANDS, Mm.IDENTIFY, Mm.GUILDS, Mm.WRITE_ACTIVITIES];
        switch (mm) {
          case xm.b.DM:
          case xm.b.GUILD:
            return [...Hm];
          default:
            throw new Error(`Unknown Discord channel type: ${mm}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: mm,
          guildId: Hm
        } = this.discordSdk;
        return {
          channelId: null !== mm && void 0 !== mm ? mm : null,
          guildId: null !== Hm && void 0 !== Hm ? Hm : null
        }
      }
      async askDiscordUserForAuthorization() {
        const mm = this.getRequiredScopeForCurrentChannel(),
          {
            code: Hm
          } = await (0, sm.d)("authorize", this.discordSdk.commands.authorize({
            client_id: Lm.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: mm
          }));
        return Hm
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(mm) {
        this.cachedAccessToken = mm
      }
      isAuthenticatedWith(mm) {
        return this.authenticatedAccessToken === mm
      }
      setGuilds(mm) {
        this.guildNameCache = Object.fromEntries(mm.map((mm => {
          let {
            id: Hm,
            name: Um
          } = mm;
          return [Hm, Um]
        })))
      }
      async authenticate(mm) {
        await (0, sm.d)("authenticate", this.discordSdk.commands.authenticate({
          access_token: mm
        }));
        const Hm = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = mm, Hm && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: mm
          } = await (0, sm.d)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return mm
        } catch (mm) {
          return console.error("Failed to get user locale from Discord:", mm), null
        }
      }
      async getChannelName(mm) {
        return (0, sm.d)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: mm
        })).then((mm => mm.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(mm) {
        const Hm = await this.getChannelName(mm);
        return xm.i.from({
          type: xm.b.DM,
          channelId: mm,
          channelName: Hm
        })
      }
      getDiscordContextFromGuildId(mm) {
        const Hm = this.guildNameCache[mm];
        return (0, Am.L)(Hm) ? null : xm.f.from({
          type: xm.b.GUILD,
          guildId: mm,
          guildName: Hm
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: mm,
          guildId: Hm
        } = this.getCurrentChannelAndGuild();
        return null !== Hm ? this.getDiscordContextFromGuildId(Hm) : null !== mm ? this.getDiscordContextFromChannelId(mm) : null
      }
      async openExternalLink(mm) {
        await (0, sm.d)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: mm
        }))
      }
      exit(mm) {
        console.log("Exiting Discord Activity:", mm), this.discordSdk.close(dm.j.CLOSE_NORMAL, mm)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === dm.d.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const mm = getComputedStyle(document.documentElement),
          Hm = (Hm, Um) => {
            const dm = parseFloat(mm.getPropertyValue(`--discord-safe-area-inset-${Hm}`));
            return isNaN(dm) || 0 === Um ? 0 : dm / Um * 100
          };
        Pm.d.set({
          notchSize: {
            top: Hm("top", window.innerHeight),
            right: Math.max(Hm("right", window.innerWidth), 7),
            bottom: 0,
            left: Hm("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);