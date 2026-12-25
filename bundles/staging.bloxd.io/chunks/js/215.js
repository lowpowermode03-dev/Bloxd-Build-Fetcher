export const id = 215;
export const ids = [215];
export const modules = {
  10753: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      BloxdDiscordActivitySdk: () => ht
    });
    var kt = Bt(10760),
      St = Bt(782),
      Nt = Bt(467),
      gt = Bt(2320),
      Lt = Bt(1759),
      Yt = Bt(13),
      Dt = Bt(1470),
      dt = Bt(136),
      xt = Bt(1452),
      nt = Bt(1503),
      Ut = Bt(3078);
    const Mt = {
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
      it = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Wt() {
      const tt = (0, Lt.b)(),
        {
          verb: rt,
          title: Bt
        } = await async function(tt) {
          var rt;
          const Bt = "Playing";
          if ((0, Nt.D)(tt)) return {
            verb: Bt,
            title: "Bloxd"
          };
          const kt = (0, dt.q)(tt);
          var St;
          if (null !== kt) return {
            verb: null !== (St = it[tt]) && void 0 !== St ? St : Mt[kt.type],
            title: await (0, xt.y)(nt.c.ENGLISH, kt.title)
          };
          const gt = await (0, Ut.h)(tt);
          return {
            verb: null !== (rt = gt && Mt[gt.gameCategory]) && void 0 !== rt ? rt : Bt,
            title: (null === gt || void 0 === gt ? void 0 : gt.name) || "a Custom World"
          }
        }(tt.requestedGameNameWithVariation);
      if ((0, Lt.h)(tt)) return {
        primary: `${rt} in a Discord World`
      };
      const kt = `${rt} in ${Bt}`;
      return (0, Nt.D)(tt.lobbyName) ? {
        primary: kt
      } : {
        primary: kt,
        secondary: `Lobby ${tt.lobbyName}`
      }
    }
    var ft = Bt(624);
    class Kt {
      constructor(tt, rt, Bt) {
        this.fetchCount = tt, this.subscribeToCount = rt, this.onChange = Bt, this.count = null
      }
      async start() {
        this.subscribeToCount((tt => {
          this.set(tt)
        })).catch((tt => {
          console.error("Failed to follow the Discord Activity's participants:", tt)
        }));
        try {
          const tt = await this.fetchCount();
          null === this.count && (this.count = tt)
        } catch (tt) {
          console.error("Failed to get the Discord Activity's participants:", tt)
        }
      }
      getCount() {
        return this.count
      }
      set(tt) {
        tt !== this.count && (this.count = tt, this.onChange())
      }
    }
    var Zt = Bt(2464);
    class Xt {
      constructor(tt) {
        this.discordSdk = tt
      }
      async getSkus() {
        const {
          skus: tt
        } = await (0, Zt.g)("getSkus", this.discordSdk.commands.getSkus()), rt = nt.d.get().getCurrentLanguageCode();
        return tt.map((tt => {
          let {
            id: Bt,
            price: St
          } = tt;
          return {
            id: Bt,
            displayPrice: kt.h.formatPrice(St, rt)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, Zt.g)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(tt) {
        return (0, Zt.g)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: tt
        }))
      }
      async onEntitlementCreated(tt) {
        const rt = rt => {
          let {
            entitlement: Bt
          } = rt;
          tt(Bt)
        };
        return await (0, Zt.g)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", rt)), () => {
          (0, Zt.g)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", rt)).catch((tt => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", tt)
          }))
        }
      }
    }
    var Qt = function(tt) {
        return tt.APPLICATION_COMMANDS = "applications.commands", tt.IDENTIFY = "identify", tt.GUILDS = "guilds", tt.READ_DM_CHANNELS = "dm_channels.read", tt.WRITE_ACTIVITIES = "rpc.activities.write", tt
      }(Qt || {}),
      wt = function(tt) {
        return tt[tt.PLAYING = 0] = "PLAYING", tt
      }(wt || {});
    class ht {
      constructor(tt) {
        this.discordSdk = tt, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Kt((async () => {
          const {
            participants: tt
          } = await (0, Zt.g)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return tt.length
        }), (tt => (0, Zt.g)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (rt => {
          let {
            participants: Bt
          } = rt;
          tt(Bt.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new Xt(tt)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", Dt.c.discordClientID);
        const tt = new kt.b(Dt.c.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let rt = !1;
        setTimeout((() => {
          rt || (console.warn("Discord SDK took too long to initialize"), (0, gt.reloadBloxd)())
        }), 15e3), await tt.ready(), rt = !0;
        const Bt = new ht(tt);
        return Bt.isMobilePlatform() ? (Bt.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Bt.applyDiscordSafeAreaNotch()
        }))) : await Bt.encourageHardwareAcceleration(), Bt
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: tt
          } = await (0, Zt.g)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          tt || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (tt) {
          console.error("Failed to encourage hardware acceleration in the Discord client", tt)
        }
      }
      async updateActivityDescription(tt) {
        const rt = ++this.activityUpdateId,
          {
            primary: Bt,
            secondary: kt
          } = "homePage" === tt ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Wt();
        var St, Nt;
        rt === this.activityUpdateId && (this.presence = {
          details: Bt,
          state: kt,
          partyCap: (St = "homePage" === tt, Nt = (0, Lt.h)((0, Lt.b)()), St || Nt ? ft.d : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: tt,
          state: rt,
          partyCap: Bt
        } = this.presence, kt = (St = this.participants.getCount(), Nt = Bt, null === St || null === Nt ? null : [Math.min(St, Nt), Nt]);
        var St, Nt;
        await (0, Zt.g)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: wt.PLAYING,
            details: tt,
            state: rt,
            assets: {
              large_image: "icon",
              large_text: tt
            },
            timestamps: {
              start: this.startTime
            },
            party: null === kt ? void 0 : {
              size: kt
            }
          }
        })).catch((rt => {
          console.error(`Failed to update Discord activity rich presence with description="${tt}":`, rt)
        }))
      }
      async invite(tt, rt) {
        try {
          return await (0, Zt.g)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (kt) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", kt)
        }
        const {
          success: Bt
        } = await (0, Zt.g)("shareLink", this.discordSdk.commands.shareLink({
          message: rt,
          custom_id: null !== tt && void 0 !== tt ? tt : void 0
        }));
        return Bt ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: tt,
          guildId: rt
        } = this.getCurrentChannelAndGuild();
        return null !== rt ? St.c.GUILD : null !== tt ? St.c.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const tt = this.getCurrentChannelType(),
          rt = [Qt.APPLICATION_COMMANDS, Qt.IDENTIFY, Qt.GUILDS, Qt.WRITE_ACTIVITIES];
        switch (tt) {
          case St.c.DM:
          case St.c.GUILD:
            return [...rt];
          default:
            throw new Error(`Unknown Discord channel type: ${tt}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: tt,
          guildId: rt
        } = this.discordSdk;
        return {
          channelId: null !== tt && void 0 !== tt ? tt : null,
          guildId: null !== rt && void 0 !== rt ? rt : null
        }
      }
      async askDiscordUserForAuthorization() {
        const tt = this.getRequiredScopeForCurrentChannel(),
          {
            code: rt
          } = await (0, Zt.g)("authorize", this.discordSdk.commands.authorize({
            client_id: Dt.c.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: tt
          }));
        return rt
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(tt) {
        this.cachedAccessToken = tt
      }
      isAuthenticatedWith(tt) {
        return this.authenticatedAccessToken === tt
      }
      registerGuild(tt, rt) {
        this.guildNameCache[tt] = rt
      }
      async authenticate(tt) {
        await (0, Zt.g)("authenticate", this.discordSdk.commands.authenticate({
          access_token: tt
        }));
        const rt = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = tt, rt && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: tt
          } = await (0, Zt.g)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return tt
        } catch (tt) {
          return console.error("Failed to get user locale from Discord:", tt), null
        }
      }
      async getChannelName(tt) {
        return (0, Zt.g)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: tt
        })).then((tt => tt.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(tt) {
        const rt = await this.getChannelName(tt);
        return St.k.from({
          type: St.c.DM,
          channelId: tt,
          channelName: rt
        })
      }
      getDiscordContextFromGuildId(tt) {
        const rt = this.guildNameCache[tt];
        return (0, Nt.D)(rt) ? null : St.g.from({
          type: St.c.GUILD,
          guildId: tt,
          guildName: rt
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: tt,
          guildId: rt
        } = this.getCurrentChannelAndGuild();
        return null !== rt ? this.getDiscordContextFromGuildId(rt) : null !== tt ? this.getDiscordContextFromChannelId(tt) : null
      }
      async openExternalLink(tt) {
        await (0, Zt.g)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: tt
        }))
      }
      exit(tt) {
        console.log("Exiting Discord Activity:", tt), this.discordSdk.close(kt.j.CLOSE_NORMAL, tt)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === kt.e.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const tt = getComputedStyle(document.documentElement),
          rt = (rt, Bt) => {
            const kt = parseFloat(tt.getPropertyValue(`--discord-safe-area-inset-${rt}`));
            return isNaN(kt) || 0 === Bt ? 0 : kt / Bt * 100
          };
        Yt.e.set({
          notchSize: {
            top: rt("top", window.innerHeight),
            right: Math.max(rt("right", window.innerWidth), 7),
            bottom: 0,
            left: rt("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);