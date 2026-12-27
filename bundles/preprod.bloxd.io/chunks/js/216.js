export const id = 216;
export const ids = [216];
export const modules = {
  11004: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      BloxdDiscordActivitySdk: () => bZ
    });
    var aZ = QZ(11006),
      sZ = QZ(754),
      GZ = QZ(472),
      pZ = QZ(2333),
      yZ = QZ(1756),
      rZ = QZ(20),
      NZ = QZ(1521),
      gZ = QZ(143),
      IZ = QZ(1509),
      CZ = QZ(1559),
      KZ = QZ(3146);
    const vZ = {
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
      uZ = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function qZ() {
      const ZZ = (0, yZ.e)(),
        {
          verb: fZ,
          title: QZ
        } = await async function(ZZ) {
          var fZ;
          const QZ = "Playing";
          if ((0, GZ.I)(ZZ)) return {
            verb: QZ,
            title: "Bloxd"
          };
          const aZ = (0, gZ.r)(ZZ);
          var sZ;
          if (null !== aZ) return {
            verb: null !== (sZ = uZ[ZZ]) && void 0 !== sZ ? sZ : vZ[aZ.type],
            title: await (0, IZ.G)(CZ.c.ENGLISH, aZ.title)
          };
          const pZ = await (0, KZ.e)(ZZ);
          return {
            verb: null !== (fZ = pZ && vZ[pZ.gameCategory]) && void 0 !== fZ ? fZ : QZ,
            title: (null === pZ || void 0 === pZ ? void 0 : pZ.name) || "a Custom World"
          }
        }(ZZ.requestedGameNameWithVariation);
      if ((0, yZ.h)(ZZ)) return {
        primary: `${fZ} in a Discord World`
      };
      const aZ = `${fZ} in ${QZ}`;
      return (0, GZ.I)(ZZ.lobbyName) ? {
        primary: aZ
      } : {
        primary: aZ,
        secondary: `Lobby ${ZZ.lobbyName}`
      }
    }
    var zZ = QZ(614);
    class hZ {
      constructor(ZZ, fZ, QZ) {
        this.fetchCount = ZZ, this.subscribeToCount = fZ, this.onChange = QZ, this.count = null
      }
      async start() {
        this.subscribeToCount((ZZ => {
          this.set(ZZ)
        })).catch((ZZ => {
          console.error("Failed to follow the Discord Activity's participants:", ZZ)
        }));
        try {
          const ZZ = await this.fetchCount();
          null === this.count && (this.count = ZZ)
        } catch (ZZ) {
          console.error("Failed to get the Discord Activity's participants:", ZZ)
        }
      }
      getCount() {
        return this.count
      }
      set(ZZ) {
        ZZ !== this.count && (this.count = ZZ, this.onChange())
      }
    }
    var oZ = QZ(2522);
    class nZ {
      constructor(ZZ) {
        this.discordSdk = ZZ
      }
      async getSkus() {
        const {
          skus: ZZ
        } = await (0, oZ.e)("getSkus", this.discordSdk.commands.getSkus()), fZ = CZ.f.get().getCurrentLanguageCode();
        return ZZ.map((ZZ => {
          let {
            id: QZ,
            price: sZ
          } = ZZ;
          return {
            id: QZ,
            displayPrice: aZ.f.formatPrice(sZ, fZ)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, oZ.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(ZZ) {
        return (0, oZ.e)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: ZZ
        }))
      }
      async onEntitlementCreated(ZZ) {
        const fZ = fZ => {
          let {
            entitlement: QZ
          } = fZ;
          ZZ(QZ)
        };
        return await (0, oZ.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", fZ)), () => {
          (0, oZ.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", fZ)).catch((ZZ => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", ZZ)
          }))
        }
      }
    }
    var JZ = function(ZZ) {
        return ZZ.APPLICATION_COMMANDS = "applications.commands", ZZ.IDENTIFY = "identify", ZZ.GUILDS = "guilds", ZZ.READ_DM_CHANNELS = "dm_channels.read", ZZ.WRITE_ACTIVITIES = "rpc.activities.write", ZZ
      }(JZ || {}),
      cZ = function(ZZ) {
        return ZZ[ZZ.PLAYING = 0] = "PLAYING", ZZ
      }(cZ || {});
    class bZ {
      constructor(ZZ) {
        this.discordSdk = ZZ, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new hZ((async () => {
          const {
            participants: ZZ
          } = await (0, oZ.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return ZZ.length
        }), (ZZ => (0, oZ.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (fZ => {
          let {
            participants: QZ
          } = fZ;
          ZZ(QZ.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new nZ(ZZ)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", NZ.e.discordClientID);
        const ZZ = new aZ.b(NZ.e.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let fZ = !1;
        setTimeout((() => {
          fZ || (console.warn("Discord SDK took too long to initialize"), (0, pZ.reloadBloxd)())
        }), 15e3), await ZZ.ready(), fZ = !0;
        const QZ = new bZ(ZZ);
        return QZ.isMobilePlatform() ? (QZ.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          QZ.applyDiscordSafeAreaNotch()
        }))) : await QZ.encourageHardwareAcceleration(), QZ
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: ZZ
          } = await (0, oZ.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          ZZ || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (ZZ) {
          console.error("Failed to encourage hardware acceleration in the Discord client", ZZ)
        }
      }
      async updateActivityDescription(ZZ) {
        const fZ = ++this.activityUpdateId,
          {
            primary: QZ,
            secondary: aZ
          } = "homePage" === ZZ ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await qZ();
        var sZ, GZ;
        fZ === this.activityUpdateId && (this.presence = {
          details: QZ,
          state: aZ,
          partyCap: (sZ = "homePage" === ZZ, GZ = (0, yZ.h)((0, yZ.e)()), sZ || GZ ? zZ.b : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: ZZ,
          state: fZ,
          partyCap: QZ
        } = this.presence, aZ = (sZ = this.participants.getCount(), GZ = QZ, null === sZ || null === GZ ? null : [Math.min(sZ, GZ), GZ]);
        var sZ, GZ;
        await (0, oZ.e)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: cZ.PLAYING,
            details: ZZ,
            state: fZ,
            assets: {
              large_image: "icon",
              large_text: ZZ
            },
            timestamps: {
              start: this.startTime
            },
            party: null === aZ ? void 0 : {
              size: aZ
            }
          }
        })).catch((fZ => {
          console.error(`Failed to update Discord activity rich presence with description="${ZZ}":`, fZ)
        }))
      }
      async invite(ZZ, fZ) {
        try {
          return await (0, oZ.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (aZ) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", aZ)
        }
        const {
          success: QZ
        } = await (0, oZ.e)("shareLink", this.discordSdk.commands.shareLink({
          message: fZ,
          custom_id: null !== ZZ && void 0 !== ZZ ? ZZ : void 0
        }));
        return QZ ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: ZZ,
          guildId: fZ
        } = this.getCurrentChannelAndGuild();
        return null !== fZ ? sZ.b.GUILD : null !== ZZ ? sZ.b.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const ZZ = this.getCurrentChannelType(),
          fZ = [JZ.APPLICATION_COMMANDS, JZ.IDENTIFY, JZ.GUILDS, JZ.WRITE_ACTIVITIES];
        switch (ZZ) {
          case sZ.b.DM:
          case sZ.b.GUILD:
            return [...fZ];
          default:
            throw new Error(`Unknown Discord channel type: ${ZZ}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: ZZ,
          guildId: fZ
        } = this.discordSdk;
        return {
          channelId: null !== ZZ && void 0 !== ZZ ? ZZ : null,
          guildId: null !== fZ && void 0 !== fZ ? fZ : null
        }
      }
      async askDiscordUserForAuthorization() {
        const ZZ = this.getRequiredScopeForCurrentChannel(),
          {
            code: fZ
          } = await (0, oZ.e)("authorize", this.discordSdk.commands.authorize({
            client_id: NZ.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ZZ
          }));
        return fZ
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(ZZ) {
        this.cachedAccessToken = ZZ
      }
      isAuthenticatedWith(ZZ) {
        return this.authenticatedAccessToken === ZZ
      }
      setGuilds(ZZ) {
        this.guildNameCache = Object.fromEntries(ZZ.map((ZZ => {
          let {
            id: fZ,
            name: QZ
          } = ZZ;
          return [fZ, QZ]
        })))
      }
      async authenticate(ZZ) {
        await (0, oZ.e)("authenticate", this.discordSdk.commands.authenticate({
          access_token: ZZ
        }));
        const fZ = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = ZZ, fZ && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: ZZ
          } = await (0, oZ.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return ZZ
        } catch (ZZ) {
          return console.error("Failed to get user locale from Discord:", ZZ), null
        }
      }
      async getChannelName(ZZ) {
        return (0, oZ.e)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: ZZ
        })).then((ZZ => ZZ.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(ZZ) {
        const fZ = await this.getChannelName(ZZ);
        return sZ.e.from({
          type: sZ.b.DM,
          channelId: ZZ,
          channelName: fZ
        })
      }
      getDiscordContextFromGuildId(ZZ) {
        const fZ = this.guildNameCache[ZZ];
        return (0, GZ.I)(fZ) ? null : sZ.d.from({
          type: sZ.b.GUILD,
          guildId: ZZ,
          guildName: fZ
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: ZZ,
          guildId: fZ
        } = this.getCurrentChannelAndGuild();
        return null !== fZ ? this.getDiscordContextFromGuildId(fZ) : null !== ZZ ? this.getDiscordContextFromChannelId(ZZ) : null
      }
      async openExternalLink(ZZ) {
        await (0, oZ.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: ZZ
        }))
      }
      exit(ZZ) {
        console.log("Exiting Discord Activity:", ZZ), this.discordSdk.close(aZ.g.CLOSE_NORMAL, ZZ)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === aZ.e.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const ZZ = getComputedStyle(document.documentElement),
          fZ = (fZ, QZ) => {
            const aZ = parseFloat(ZZ.getPropertyValue(`--discord-safe-area-inset-${fZ}`));
            return isNaN(aZ) || 0 === QZ ? 0 : aZ / QZ * 100
          };
        rZ.e.set({
          notchSize: {
            top: fZ("top", window.innerHeight),
            right: Math.max(fZ("right", window.innerWidth), 7),
            bottom: 0,
            left: fZ("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);