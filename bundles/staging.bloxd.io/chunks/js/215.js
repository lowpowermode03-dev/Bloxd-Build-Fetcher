export const id = 215;
export const ids = [215];
export const modules = {
  10777: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      BloxdDiscordActivitySdk: () => Ti
    });
    var ei = Ui(10783),
      Ri = Ui(771),
      Wi = Ui(458),
      mi = Ui(2365),
      li = Ui(1771),
      Gi = Ui(22),
      Ii = Ui(1482),
      vi = Ui(143),
      Si = Ui(1470),
      Pi = Ui(1521),
      Di = Ui(3120);
    const Zi = {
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
      Xi = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Qi() {
      const ii = (0, li.b)(),
        {
          verb: ui,
          title: Ui
        } = await async function(ii) {
          var ui;
          const Ui = "Playing";
          if ((0, Wi.C)(ii)) return {
            verb: Ui,
            title: "Bloxd"
          };
          const ei = (0, vi.t)(ii);
          var Ri;
          if (null !== ei) return {
            verb: null !== (Ri = Xi[ii]) && void 0 !== Ri ? Ri : Zi[ei.type],
            title: await (0, Si.F)(Pi.b.ENGLISH, ei.title)
          };
          const mi = await (0, Di.e)(ii);
          return {
            verb: null !== (ui = mi && Zi[mi.gameCategory]) && void 0 !== ui ? ui : Ui,
            title: (null === mi || void 0 === mi ? void 0 : mi.name) || "a Custom World"
          }
        }(ii.requestedGameNameWithVariation);
      if ((0, li.h)(ii)) return {
        primary: `${ui} in a Discord World`
      };
      const ei = `${ui} in ${Ui}`;
      return (0, Wi.C)(ii.lobbyName) ? {
        primary: ei
      } : {
        primary: ei,
        secondary: `Lobby ${ii.lobbyName}`
      }
    }
    var zi = Ui(595);
    class Yi {
      constructor(ii, ui, Ui) {
        this.fetchCount = ii, this.subscribeToCount = ui, this.onChange = Ui, this.count = null
      }
      async start() {
        this.subscribeToCount((ii => {
          this.set(ii)
        })).catch((ii => {
          console.error("Failed to follow the Discord Activity's participants:", ii)
        }));
        try {
          const ii = await this.fetchCount();
          null === this.count && (this.count = ii)
        } catch (ii) {
          console.error("Failed to get the Discord Activity's participants:", ii)
        }
      }
      getCount() {
        return this.count
      }
      set(ii) {
        ii !== this.count && (this.count = ii, this.onChange())
      }
    }
    var di = Ui(2510);
    class si {
      constructor(ii) {
        this.discordSdk = ii
      }
      async getSkus() {
        const {
          skus: ii
        } = await (0, di.f)("getSkus", this.discordSdk.commands.getSkus()), ui = Pi.d.get().getCurrentLanguageCode();
        return ii.map((ii => {
          let {
            id: Ui,
            price: Ri
          } = ii;
          return {
            id: Ui,
            displayPrice: ei.k.formatPrice(Ri, ui)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, di.f)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(ii) {
        return (0, di.f)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: ii
        }))
      }
      async onEntitlementCreated(ii) {
        const ui = ui => {
          let {
            entitlement: Ui
          } = ui;
          ii(Ui)
        };
        return await (0, di.f)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", ui)), () => {
          (0, di.f)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", ui)).catch((ii => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", ii)
          }))
        }
      }
    }
    var Oi = function(ii) {
        return ii.APPLICATION_COMMANDS = "applications.commands", ii.IDENTIFY = "identify", ii.GUILDS = "guilds", ii.READ_DM_CHANNELS = "dm_channels.read", ii.WRITE_ACTIVITIES = "rpc.activities.write", ii
      }(Oi || {}),
      ti = function(ii) {
        return ii[ii.PLAYING = 0] = "PLAYING", ii
      }(ti || {});
    class Ti {
      constructor(ii) {
        this.discordSdk = ii, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Yi((async () => {
          const {
            participants: ii
          } = await (0, di.f)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return ii.length
        }), (ii => (0, di.f)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (ui => {
          let {
            participants: Ui
          } = ui;
          ii(Ui.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new si(ii)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", Ii.c.discordClientID);
        const ii = new ei.d(Ii.c.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let ui = !1;
        setTimeout((() => {
          ui || (console.warn("Discord SDK took too long to initialize"), (0, mi.reloadBloxd)())
        }), 15e3), await ii.ready(), ui = !0;
        const Ui = new Ti(ii);
        return Ui.isMobilePlatform() ? (Ui.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Ui.applyDiscordSafeAreaNotch()
        }))) : await Ui.encourageHardwareAcceleration(), Ui
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: ii
          } = await (0, di.f)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          ii || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (ii) {
          console.error("Failed to encourage hardware acceleration in the Discord client", ii)
        }
      }
      async updateActivityDescription(ii) {
        const ui = ++this.activityUpdateId,
          {
            primary: Ui,
            secondary: ei
          } = "homePage" === ii ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Qi();
        var Ri, Wi;
        ui === this.activityUpdateId && (this.presence = {
          details: Ui,
          state: ei,
          partyCap: (Ri = "homePage" === ii, Wi = (0, li.h)((0, li.b)()), Ri || Wi ? zi.d : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: ii,
          state: ui,
          partyCap: Ui
        } = this.presence, ei = (Ri = this.participants.getCount(), Wi = Ui, null === Ri || null === Wi ? null : [Math.min(Ri, Wi), Wi]);
        var Ri, Wi;
        await (0, di.f)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: ti.PLAYING,
            details: ii,
            state: ui,
            assets: {
              large_image: "icon",
              large_text: ii
            },
            timestamps: {
              start: this.startTime
            },
            party: null === ei ? void 0 : {
              size: ei
            }
          }
        })).catch((ui => {
          console.error(`Failed to update Discord activity rich presence with description="${ii}":`, ui)
        }))
      }
      async invite(ii, ui) {
        try {
          return await (0, di.f)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (ei) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", ei)
        }
        const {
          success: Ui
        } = await (0, di.f)("shareLink", this.discordSdk.commands.shareLink({
          message: ui,
          custom_id: null !== ii && void 0 !== ii ? ii : void 0
        }));
        return Ui ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: ii,
          guildId: ui
        } = this.getCurrentChannelAndGuild();
        return null !== ui ? Ri.c.GUILD : null !== ii ? Ri.c.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const ii = this.getCurrentChannelType(),
          ui = [Oi.APPLICATION_COMMANDS, Oi.IDENTIFY, Oi.GUILDS, Oi.WRITE_ACTIVITIES];
        switch (ii) {
          case Ri.c.DM:
          case Ri.c.GUILD:
            return [...ui];
          default:
            throw new Error(`Unknown Discord channel type: ${ii}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: ii,
          guildId: ui
        } = this.discordSdk;
        return {
          channelId: null !== ii && void 0 !== ii ? ii : null,
          guildId: null !== ui && void 0 !== ui ? ui : null
        }
      }
      async askDiscordUserForAuthorization() {
        const ii = this.getRequiredScopeForCurrentChannel(),
          {
            code: ui
          } = await (0, di.f)("authorize", this.discordSdk.commands.authorize({
            client_id: Ii.c.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ii
          }));
        return ui
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(ii) {
        this.cachedAccessToken = ii
      }
      isAuthenticatedWith(ii) {
        return this.authenticatedAccessToken === ii
      }
      registerGuild(ii, ui) {
        this.guildNameCache[ii] = ui
      }
      async authenticate(ii) {
        await (0, di.f)("authenticate", this.discordSdk.commands.authenticate({
          access_token: ii
        }));
        const ui = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = ii, ui && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: ii
          } = await (0, di.f)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return ii
        } catch (ii) {
          return console.error("Failed to get user locale from Discord:", ii), null
        }
      }
      async getChannelName(ii) {
        return (0, di.f)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: ii
        })).then((ii => ii.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(ii) {
        const ui = await this.getChannelName(ii);
        return Ri.j.from({
          type: Ri.c.DM,
          channelId: ii,
          channelName: ui
        })
      }
      getDiscordContextFromGuildId(ii) {
        const ui = this.guildNameCache[ii];
        return (0, Wi.C)(ui) ? null : Ri.g.from({
          type: Ri.c.GUILD,
          guildId: ii,
          guildName: ui
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: ii,
          guildId: ui
        } = this.getCurrentChannelAndGuild();
        return null !== ui ? this.getDiscordContextFromGuildId(ui) : null !== ii ? this.getDiscordContextFromChannelId(ii) : null
      }
      async openExternalLink(ii) {
        await (0, di.f)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: ii
        }))
      }
      exit(ii) {
        console.log("Exiting Discord Activity:", ii), this.discordSdk.close(ei.l.CLOSE_NORMAL, ii)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === ei.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const ii = getComputedStyle(document.documentElement),
          ui = (ui, Ui) => {
            const ei = parseFloat(ii.getPropertyValue(`--discord-safe-area-inset-${ui}`));
            return isNaN(ei) || 0 === Ui ? 0 : ei / Ui * 100
          };
        Gi.c.set({
          notchSize: {
            top: ui("top", window.innerHeight),
            right: Math.max(ui("right", window.innerWidth), 7),
            bottom: 0,
            left: ui("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);