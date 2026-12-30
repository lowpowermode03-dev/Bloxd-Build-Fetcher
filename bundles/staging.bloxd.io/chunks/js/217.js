export const id = 217;
export const ids = [217];
export const modules = {
  11107: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      BloxdDiscordActivitySdk: () => yw
    });
    var sw = xw(11109),
      Kw = xw(810),
      ow = xw(476),
      vw = xw(2579),
      Ow = xw(1847),
      Ww = xw(14),
      Sw = xw(1587),
      Cw = xw(125),
      Hw = xw(1567),
      bw = xw(1619),
      mw = xw(3303);
    const Dw = {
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
      Yw = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function tw() {
      const ww = (0, Ow.e)(),
        {
          verb: dw,
          title: xw
        } = await async function(ww) {
          var dw;
          const xw = "Playing";
          if ((0, ow.J)(ww)) return {
            verb: xw,
            title: "Bloxd"
          };
          const sw = (0, Cw.k)(ww);
          var Kw;
          if (null !== sw) return {
            verb: null !== (Kw = Yw[ww]) && void 0 !== Kw ? Kw : Dw[sw.type],
            title: await (0, Hw.H)(bw.e.ENGLISH, sw.title)
          };
          const vw = await (0, mw.g)(ww);
          return {
            verb: null !== (dw = vw && Dw[vw.gameCategory]) && void 0 !== dw ? dw : xw,
            title: (null === vw || void 0 === vw ? void 0 : vw.name) || "a Custom World"
          }
        }(ww.requestedGameNameWithVariation);
      if ((0, Ow.j)(ww)) return {
        primary: `${dw} in a Discord World`
      };
      const sw = `${dw} in ${xw}`;
      return (0, ow.J)(ww.lobbyName) ? {
        primary: sw
      } : {
        primary: sw,
        secondary: `Lobby ${ww.lobbyName}`
      }
    }
    var Mw = xw(625);
    class nw {
      constructor(ww, dw, xw) {
        this.fetchCount = ww, this.subscribeToCount = dw, this.onChange = xw, this.count = null
      }
      async start() {
        this.subscribeToCount((ww => {
          this.set(ww)
        })).catch((ww => {
          console.error("Failed to follow the Discord Activity's participants:", ww)
        }));
        try {
          const ww = await this.fetchCount();
          null === this.count && (this.count = ww)
        } catch (ww) {
          console.error("Failed to get the Discord Activity's participants:", ww)
        }
      }
      getCount() {
        return this.count
      }
      set(ww) {
        ww !== this.count && (this.count = ww, this.onChange())
      }
    }
    var Vw = xw(2719);
    class Iw {
      constructor(ww) {
        this.discordSdk = ww
      }
      async getSkus() {
        const {
          skus: ww
        } = await (0, Vw.c)("getSkus", this.discordSdk.commands.getSkus()), dw = bw.f.get().getCurrentLanguageCode();
        return ww.map((ww => {
          let {
            id: xw,
            price: Kw
          } = ww;
          return {
            id: xw,
            displayPrice: sw.g.formatPrice(Kw, dw)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, Vw.c)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(ww) {
        return (0, Vw.c)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: ww
        }))
      }
      async onEntitlementCreated(ww) {
        const dw = dw => {
          let {
            entitlement: xw
          } = dw;
          ww(xw)
        };
        return await (0, Vw.c)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", dw)), () => {
          (0, Vw.c)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", dw)).catch((ww => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", ww)
          }))
        }
      }
    }
    var Nw = function(ww) {
        return ww.APPLICATION_COMMANDS = "applications.commands", ww.IDENTIFY = "identify", ww.GUILDS = "guilds", ww.READ_DM_CHANNELS = "dm_channels.read", ww.WRITE_ACTIVITIES = "rpc.activities.write", ww
      }(Nw || {}),
      Pw = function(ww) {
        return ww[ww.PLAYING = 0] = "PLAYING", ww
      }(Pw || {});
    class yw {
      constructor(ww) {
        this.discordSdk = ww, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new nw((async () => {
          const {
            participants: ww
          } = await (0, Vw.c)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return ww.length
        }), (ww => (0, Vw.c)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (dw => {
          let {
            participants: xw
          } = dw;
          ww(xw.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new Iw(ww)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", Sw.c.discordClientID);
        const ww = new sw.e(Sw.c.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let dw = !1;
        setTimeout((() => {
          dw || (console.warn("Discord SDK took too long to initialize"), (0, vw.reloadBloxd)())
        }), 15e3), await ww.ready(), dw = !0;
        const xw = new yw(ww);
        return xw.isMobilePlatform() ? (xw.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          xw.applyDiscordSafeAreaNotch()
        }))) : await xw.encourageHardwareAcceleration(), xw
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: ww
          } = await (0, Vw.c)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          ww || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (ww) {
          console.error("Failed to encourage hardware acceleration in the Discord client", ww)
        }
      }
      async updateActivityDescription(ww) {
        const dw = ++this.activityUpdateId,
          {
            primary: xw,
            secondary: sw
          } = "homePage" === ww ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await tw();
        var Kw, ow;
        dw === this.activityUpdateId && (this.presence = {
          details: xw,
          state: sw,
          partyCap: (Kw = "homePage" === ww, ow = (0, Ow.j)((0, Ow.e)()), Kw || ow ? Mw.c : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: ww,
          state: dw,
          partyCap: xw
        } = this.presence, sw = (Kw = this.participants.getCount(), ow = xw, null === Kw || null === ow ? null : [Math.min(Kw, ow), ow]);
        var Kw, ow;
        await (0, Vw.c)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Pw.PLAYING,
            details: ww,
            state: dw,
            assets: {
              large_image: "icon",
              large_text: ww
            },
            timestamps: {
              start: this.startTime
            },
            party: null === sw ? void 0 : {
              size: sw
            }
          }
        })).catch((dw => {
          console.error(`Failed to update Discord activity rich presence with description="${ww}":`, dw)
        }))
      }
      async invite(ww, dw) {
        try {
          return await (0, Vw.c)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (sw) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", sw)
        }
        const {
          success: xw
        } = await (0, Vw.c)("shareLink", this.discordSdk.commands.shareLink({
          message: dw,
          custom_id: null !== ww && void 0 !== ww ? ww : void 0
        }));
        return xw ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: ww,
          guildId: dw
        } = this.getCurrentChannelAndGuild();
        return null !== dw ? Kw.c.GUILD : null !== ww ? Kw.c.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const ww = this.getCurrentChannelType(),
          dw = [Nw.APPLICATION_COMMANDS, Nw.IDENTIFY, Nw.GUILDS, Nw.WRITE_ACTIVITIES];
        switch (ww) {
          case Kw.c.DM:
          case Kw.c.GUILD:
            return [...dw];
          default:
            throw new Error(`Unknown Discord channel type: ${ww}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: ww,
          guildId: dw
        } = this.discordSdk;
        return {
          channelId: null !== ww && void 0 !== ww ? ww : null,
          guildId: null !== dw && void 0 !== dw ? dw : null
        }
      }
      async askDiscordUserForAuthorization() {
        const ww = this.getRequiredScopeForCurrentChannel(),
          {
            code: dw
          } = await (0, Vw.c)("authorize", this.discordSdk.commands.authorize({
            client_id: Sw.c.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ww
          }));
        return dw
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(ww) {
        this.cachedAccessToken = ww
      }
      isAuthenticatedWith(ww) {
        return this.authenticatedAccessToken === ww
      }
      setGuilds(ww) {
        this.guildNameCache = Object.fromEntries(ww.map((ww => {
          let {
            id: dw,
            name: xw
          } = ww;
          return [dw, xw]
        })))
      }
      async authenticate(ww) {
        await (0, Vw.c)("authenticate", this.discordSdk.commands.authenticate({
          access_token: ww
        }));
        const dw = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = ww, dw && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: ww
          } = await (0, Vw.c)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return ww
        } catch (ww) {
          return console.error("Failed to get user locale from Discord:", ww), null
        }
      }
      async getChannelName(ww) {
        return (0, Vw.c)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: ww
        })).then((ww => ww.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(ww) {
        const dw = await this.getChannelName(ww);
        return Kw.j.from({
          type: Kw.c.DM,
          channelId: ww,
          channelName: dw
        })
      }
      getDiscordContextFromGuildId(ww) {
        const dw = this.guildNameCache[ww];
        return (0, ow.J)(dw) ? null : Kw.g.from({
          type: Kw.c.GUILD,
          guildId: ww,
          guildName: dw
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: ww,
          guildId: dw
        } = this.getCurrentChannelAndGuild();
        return null !== dw ? this.getDiscordContextFromGuildId(dw) : null !== ww ? this.getDiscordContextFromChannelId(ww) : null
      }
      async openExternalLink(ww) {
        await (0, Vw.c)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: ww
        }))
      }
      exit(ww) {
        console.log("Exiting Discord Activity:", ww), this.discordSdk.close(sw.i.CLOSE_NORMAL, ww)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === sw.f.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const ww = getComputedStyle(document.documentElement),
          dw = (dw, xw) => {
            const sw = parseFloat(ww.getPropertyValue(`--discord-safe-area-inset-${dw}`));
            return isNaN(sw) || 0 === xw ? 0 : sw / xw * 100
          };
        Ww.c.set({
          notchSize: {
            top: dw("top", window.innerHeight),
            right: Math.max(dw("right", window.innerWidth), 7),
            bottom: 0,
            left: dw("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);