export const id = 218;
export const ids = [218];
export const modules = {
  11210: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      BloxdDiscordActivitySdk: () => km
    });
    var am = Qm(11217),
      Xm = Qm(720),
      Om = Qm(447),
      nm = Qm(2403),
      gm = Qm(1747),
      Ym = Qm(16),
      cm = Qm(1490),
      Km = Qm(110),
      ym = Qm(1469),
      em = Qm(1501),
      Fm = Qm(3233);
    const bm = {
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
      Vm = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Dm() {
      const mm = (0, gm.e)(),
        {
          verb: xm,
          title: Qm
        } = await async function(mm) {
          var xm;
          const Qm = "Playing";
          if ((0, Om.F)(mm)) return {
            verb: Qm,
            title: "Bloxd"
          };
          const am = (0, Km.j)(mm);
          var Xm;
          if (null !== am) return {
            verb: null !== (Xm = Vm[mm]) && void 0 !== Xm ? Xm : bm[am.type],
            title: await (0, ym.y)(em.d.ENGLISH, am.title)
          };
          const nm = await (0, Fm.h)(mm);
          return {
            verb: null !== (xm = nm && bm[nm.gameCategory]) && void 0 !== xm ? xm : Qm,
            title: (null === nm || void 0 === nm ? void 0 : nm.name) || "a Custom World"
          }
        }(mm.requestedGameNameWithVariation);
      if ((0, gm.h)(mm)) return {
        primary: `${xm} in a Discord World`
      };
      const am = `${xm} in ${Qm}`;
      return (0, Om.F)(mm.lobbyName) ? {
        primary: am
      } : {
        primary: am,
        secondary: `Lobby ${mm.lobbyName}`
      }
    }
    var um = Qm(561);
    class Pm {
      constructor(mm, xm, Qm) {
        this.fetchCount = mm, this.subscribeToCount = xm, this.onChange = Qm, this.count = null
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
    var tm = Qm(2594);
    class Jm {
      constructor(mm) {
        this.discordSdk = mm
      }
      async getSkus() {
        const {
          skus: mm
        } = await (0, tm.i)("getSkus", this.discordSdk.commands.getSkus()), xm = em.g.get().getCurrentLanguageCode();
        return mm.map((mm => {
          let {
            id: Qm,
            price: Xm
          } = mm;
          return {
            id: Qm,
            displayPrice: am.h.formatPrice(Xm, xm)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, tm.i)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(mm) {
        return (0, tm.i)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: mm
        }))
      }
      async onEntitlementCreated(mm) {
        const xm = xm => {
          let {
            entitlement: Qm
          } = xm;
          mm(Qm)
        };
        return await (0, tm.i)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", xm)), () => {
          (0, tm.i)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", xm)).catch((mm => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", mm)
          }))
        }
      }
    }
    var Am = function(mm) {
        return mm.APPLICATION_COMMANDS = "applications.commands", mm.IDENTIFY = "identify", mm.GUILDS = "guilds", mm.READ_DM_CHANNELS = "dm_channels.read", mm.WRITE_ACTIVITIES = "rpc.activities.write", mm
      }(Am || {}),
      Zm = function(mm) {
        return mm[mm.PLAYING = 0] = "PLAYING", mm
      }(Zm || {});
    class km {
      constructor(mm) {
        this.discordSdk = mm, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Pm((async () => {
          const {
            participants: mm
          } = await (0, tm.i)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return mm.length
        }), (mm => (0, tm.i)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (xm => {
          let {
            participants: Qm
          } = xm;
          mm(Qm.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new Jm(mm)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", cm.b.discordClientID);
        const mm = new am.d(cm.b.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let xm = !1;
        setTimeout((() => {
          xm || (console.warn("Discord SDK took too long to initialize"), (0, nm.reloadBloxd)())
        }), 15e3), await mm.ready(), xm = !0;
        const Qm = new km(mm);
        return Qm.isMobilePlatform() ? (Qm.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Qm.applyDiscordSafeAreaNotch()
        }))) : await Qm.encourageHardwareAcceleration(), Qm
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: mm
          } = await (0, tm.i)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          mm || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (mm) {
          console.error("Failed to encourage hardware acceleration in the Discord client", mm)
        }
      }
      async updateActivityDescription(mm) {
        const xm = ++this.activityUpdateId,
          {
            primary: Qm,
            secondary: am
          } = "homePage" === mm ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Dm();
        var Xm, Om;
        xm === this.activityUpdateId && (this.presence = {
          details: Qm,
          state: am,
          partyCap: (Xm = "homePage" === mm, Om = (0, gm.h)((0, gm.e)()), Xm || Om ? um.e : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: mm,
          state: xm,
          partyCap: Qm
        } = this.presence, am = (Xm = this.participants.getCount(), Om = Qm, null === Xm || null === Om ? null : [Math.min(Xm, Om), Om]);
        var Xm, Om;
        await (0, tm.i)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Zm.PLAYING,
            details: mm,
            state: xm,
            assets: {
              large_image: "icon",
              large_text: mm
            },
            timestamps: {
              start: this.startTime
            },
            party: null === am ? void 0 : {
              size: am
            }
          }
        })).catch((xm => {
          console.error(`Failed to update Discord activity rich presence with description="${mm}":`, xm)
        }))
      }
      async invite(mm, xm) {
        try {
          return await (0, tm.i)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (am) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", am)
        }
        const {
          success: Qm
        } = await (0, tm.i)("shareLink", this.discordSdk.commands.shareLink({
          message: xm,
          custom_id: null !== mm && void 0 !== mm ? mm : void 0
        }));
        return Qm ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: mm,
          guildId: xm
        } = this.getCurrentChannelAndGuild();
        return null !== xm ? Xm.d.GUILD : null !== mm ? Xm.d.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const mm = this.getCurrentChannelType(),
          xm = [Am.APPLICATION_COMMANDS, Am.IDENTIFY, Am.GUILDS, Am.WRITE_ACTIVITIES];
        switch (mm) {
          case Xm.d.DM:
          case Xm.d.GUILD:
            return [...xm];
          default:
            throw new Error(`Unknown Discord channel type: ${mm}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: mm,
          guildId: xm
        } = this.discordSdk;
        return {
          channelId: null !== mm && void 0 !== mm ? mm : null,
          guildId: null !== xm && void 0 !== xm ? xm : null
        }
      }
      async askDiscordUserForAuthorization() {
        const mm = this.getRequiredScopeForCurrentChannel(),
          {
            code: xm
          } = await (0, tm.i)("authorize", this.discordSdk.commands.authorize({
            client_id: cm.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: mm
          }));
        return xm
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
            id: xm,
            name: Qm
          } = mm;
          return [xm, Qm]
        })))
      }
      async authenticate(mm) {
        await (0, tm.i)("authenticate", this.discordSdk.commands.authenticate({
          access_token: mm
        }));
        const xm = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = mm, xm && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: mm
          } = await (0, tm.i)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return mm
        } catch (mm) {
          return console.error("Failed to get user locale from Discord:", mm), null
        }
      }
      async getChannelName(mm) {
        return (0, tm.i)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: mm
        })).then((mm => mm.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(mm) {
        const xm = await this.getChannelName(mm);
        return Xm.i.from({
          type: Xm.d.DM,
          channelId: mm,
          channelName: xm
        })
      }
      getDiscordContextFromGuildId(mm) {
        const xm = this.guildNameCache[mm];
        return (0, Om.F)(xm) ? null : Xm.f.from({
          type: Xm.d.GUILD,
          guildId: mm,
          guildName: xm
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: mm,
          guildId: xm
        } = this.getCurrentChannelAndGuild();
        return null !== xm ? this.getDiscordContextFromGuildId(xm) : null !== mm ? this.getDiscordContextFromChannelId(mm) : null
      }
      async openExternalLink(mm) {
        await (0, tm.i)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: mm
        }))
      }
      exit(mm) {
        console.log("Exiting Discord Activity:", mm), this.discordSdk.close(am.k.CLOSE_NORMAL, mm)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === am.f.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const mm = getComputedStyle(document.documentElement),
          xm = (xm, Qm) => {
            const am = parseFloat(mm.getPropertyValue(`--discord-safe-area-inset-${xm}`));
            return isNaN(am) || 0 === Qm ? 0 : am / Qm * 100
          };
        Ym.e.set({
          notchSize: {
            top: xm("top", window.innerHeight),
            right: Math.max(xm("right", window.innerWidth), 7),
            bottom: 0,
            left: xm("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);