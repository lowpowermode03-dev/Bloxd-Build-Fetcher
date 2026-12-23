export const id = 213;
export const ids = [213];
export const modules = {
  10512: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      BloxdDiscordActivitySdk: () => qV
    });
    var kV = FV(10517),
      iV = FV(790),
      lV = FV(472),
      fV = FV(2423),
      KV = FV(1837),
      yV = FV(21),
      IV = FV(1578),
      dV = FV(146),
      XV = FV(1565),
      MV = FV(1623),
      LV = FV(3122);
    const jV = {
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
      RV = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function eV() {
      const VV = (0, KV.b)(),
        {
          verb: GV,
          title: FV
        } = await async function(VV) {
          var GV;
          const FV = "Playing";
          if ((0, lV.E)(VV)) return {
            verb: FV,
            title: "Bloxd"
          };
          const kV = (0, dV.q)(VV);
          var iV;
          if (null !== kV) return {
            verb: null !== (iV = RV[VV]) && void 0 !== iV ? iV : jV[kV.type],
            title: await (0, XV.C)(MV.e.ENGLISH, kV.title)
          };
          const fV = await (0, LV.h)(VV);
          return {
            verb: null !== (GV = fV && jV[fV.gameCategory]) && void 0 !== GV ? GV : FV,
            title: (null === fV || void 0 === fV ? void 0 : fV.name) || "a Custom World"
          }
        }(VV.requestedGameNameWithVariation);
      if ((0, KV.e)(VV)) return {
        primary: `${GV} in a Discord World`
      };
      const kV = `${GV} in ${FV}`;
      return (0, lV.E)(VV.lobbyName) ? {
        primary: kV
      } : {
        primary: kV,
        secondary: `Lobby ${VV.lobbyName}`
      }
    }
    var gV = FV(616);
    class YV {
      constructor(VV, GV, FV) {
        this.fetchCount = VV, this.subscribeToCount = GV, this.onChange = FV, this.count = null
      }
      async start() {
        this.subscribeToCount((VV => {
          this.set(VV)
        })).catch((VV => {
          console.error("Failed to follow the Discord Activity's participants:", VV)
        }));
        try {
          const VV = await this.fetchCount();
          null === this.count && (this.count = VV)
        } catch (VV) {
          console.error("Failed to get the Discord Activity's participants:", VV)
        }
      }
      getCount() {
        return this.count
      }
      set(VV) {
        VV !== this.count && (this.count = VV, this.onChange())
      }
    }
    var wV = FV(2551);
    class oV {
      constructor(VV) {
        this.discordSdk = VV
      }
      async getSkus() {
        const {
          skus: VV
        } = await (0, wV.h)("getSkus", this.discordSdk.commands.getSkus()), GV = MV.f.get().getCurrentLanguageCode();
        return VV.map((VV => {
          let {
            id: FV,
            price: iV
          } = VV;
          return {
            id: FV,
            displayPrice: kV.g.formatPrice(iV, GV)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, wV.h)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(VV) {
        return (0, wV.h)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: VV
        }))
      }
      async onEntitlementCreated(VV) {
        const GV = GV => {
          let {
            entitlement: FV
          } = GV;
          VV(FV)
        };
        return await (0, wV.h)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", GV)), () => {
          (0, wV.h)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", GV)).catch((VV => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", VV)
          }))
        }
      }
    }
    var OV = function(VV) {
        return VV.APPLICATION_COMMANDS = "applications.commands", VV.IDENTIFY = "identify", VV.GUILDS = "guilds", VV.READ_DM_CHANNELS = "dm_channels.read", VV.WRITE_ACTIVITIES = "rpc.activities.write", VV
      }(OV || {}),
      tV = function(VV) {
        return VV[VV.PLAYING = 0] = "PLAYING", VV
      }(tV || {});
    class qV {
      constructor(VV) {
        this.discordSdk = VV, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new YV((async () => {
          const {
            participants: VV
          } = await (0, wV.h)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return VV.length
        }), (VV => (0, wV.h)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (GV => {
          let {
            participants: FV
          } = GV;
          VV(FV.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new oV(VV)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", IV.d.discordClientID);
        const VV = new kV.b(IV.d.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let GV = !1;
        setTimeout((() => {
          GV || (console.warn("Discord SDK took too long to initialize"), (0, fV.reloadBloxd)())
        }), 15e3), await VV.ready(), GV = !0;
        const FV = new qV(VV);
        return FV.isMobilePlatform() ? (FV.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          FV.applyDiscordSafeAreaNotch()
        }))) : await FV.encourageHardwareAcceleration(), FV
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: VV
          } = await (0, wV.h)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          VV || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (VV) {
          console.error("Failed to encourage hardware acceleration in the Discord client", VV)
        }
      }
      async updateActivityDescription(VV) {
        const GV = ++this.activityUpdateId,
          {
            primary: FV,
            secondary: kV
          } = "homePage" === VV ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await eV();
        var iV, lV;
        GV === this.activityUpdateId && (this.presence = {
          details: FV,
          state: kV,
          partyCap: (iV = "homePage" === VV, lV = (0, KV.e)((0, KV.b)()), iV || lV ? gV.c : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: VV,
          state: GV,
          partyCap: FV
        } = this.presence, kV = (iV = this.participants.getCount(), lV = FV, null === iV || null === lV ? null : [Math.min(iV, lV), lV]);
        var iV, lV;
        await (0, wV.h)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: tV.PLAYING,
            details: VV,
            state: GV,
            assets: {
              large_image: "icon",
              large_text: VV
            },
            timestamps: {
              start: this.startTime
            },
            party: null === kV ? void 0 : {
              size: kV
            }
          }
        })).catch((GV => {
          console.error(`Failed to update Discord activity rich presence with description="${VV}":`, GV)
        }))
      }
      async invite(VV, GV) {
        try {
          return await (0, wV.h)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (kV) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", kV)
        }
        const {
          success: FV
        } = await (0, wV.h)("shareLink", this.discordSdk.commands.shareLink({
          message: GV,
          custom_id: null !== VV && void 0 !== VV ? VV : void 0
        }));
        return FV ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: VV,
          guildId: GV
        } = this.getCurrentChannelAndGuild();
        return null !== GV ? iV.e.GUILD : null !== VV ? iV.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const VV = this.getCurrentChannelType(),
          GV = [OV.APPLICATION_COMMANDS, OV.IDENTIFY, OV.GUILDS, OV.WRITE_ACTIVITIES];
        switch (VV) {
          case iV.e.DM:
          case iV.e.GUILD:
            return [...GV];
          default:
            throw new Error(`Unknown Discord channel type: ${VV}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: VV,
          guildId: GV
        } = this.discordSdk;
        return {
          channelId: null !== VV && void 0 !== VV ? VV : null,
          guildId: null !== GV && void 0 !== GV ? GV : null
        }
      }
      async askDiscordUserForAuthorization() {
        const VV = this.getRequiredScopeForCurrentChannel(),
          {
            code: GV
          } = await (0, wV.h)("authorize", this.discordSdk.commands.authorize({
            client_id: IV.d.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: VV
          }));
        return GV
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(VV) {
        this.cachedAccessToken = VV
      }
      isAuthenticatedWith(VV) {
        return this.authenticatedAccessToken === VV
      }
      registerGuild(VV, GV) {
        this.guildNameCache[VV] = GV
      }
      async authenticate(VV) {
        await (0, wV.h)("authenticate", this.discordSdk.commands.authenticate({
          access_token: VV
        }));
        const GV = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = VV, GV && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: VV
          } = await (0, wV.h)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return VV
        } catch (VV) {
          return console.error("Failed to get user locale from Discord:", VV), null
        }
      }
      async getChannelName(VV) {
        return (0, wV.h)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: VV
        })).then((VV => VV.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(VV) {
        const GV = await this.getChannelName(VV);
        return iV.i.from({
          type: iV.e.DM,
          channelId: VV,
          channelName: GV
        })
      }
      getDiscordContextFromGuildId(VV) {
        const GV = this.guildNameCache[VV];
        return (0, lV.E)(GV) ? null : iV.g.from({
          type: iV.e.GUILD,
          guildId: VV,
          guildName: GV
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: VV,
          guildId: GV
        } = this.getCurrentChannelAndGuild();
        return null !== GV ? this.getDiscordContextFromGuildId(GV) : null !== VV ? this.getDiscordContextFromChannelId(VV) : null
      }
      async openExternalLink(VV) {
        await (0, wV.h)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: VV
        }))
      }
      exit(VV) {
        console.log("Exiting Discord Activity:", VV), this.discordSdk.close(kV.k.CLOSE_NORMAL, VV)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === kV.c.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const VV = getComputedStyle(document.documentElement),
          GV = (GV, FV) => {
            const kV = parseFloat(VV.getPropertyValue(`--discord-safe-area-inset-${GV}`));
            return isNaN(kV) || 0 === FV ? 0 : kV / FV * 100
          };
        yV.e.set({
          notchSize: {
            top: GV("top", window.innerHeight),
            right: Math.max(GV("right", window.innerWidth), 7),
            bottom: 0,
            left: GV("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);