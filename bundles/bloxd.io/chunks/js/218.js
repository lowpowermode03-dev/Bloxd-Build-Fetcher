export const id = 218;
export const ids = [218];
export const modules = {
  11228: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      BloxdDiscordActivitySdk: () => AD
    });
    var cD = aD(11230),
      mD = aD(721),
      kD = aD(433),
      TD = aD(2478),
      vD = aD(1815),
      nD = aD(25),
      sD = aD(1537),
      ID = aD(128),
      uD = aD(1522),
      yD = aD(1559),
      SD = aD(3274);
    const CD = {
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
      FD = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function jD() {
      const DD = (0, vD.e)(),
        {
          verb: ED,
          title: aD
        } = await async function(DD) {
          var ED;
          const aD = "Playing";
          if ((0, kD.L)(DD)) return {
            verb: aD,
            title: "Bloxd"
          };
          const cD = (0, ID.p)(DD);
          var mD;
          if (null !== cD) return {
            verb: null !== (mD = FD[DD]) && void 0 !== mD ? mD : CD[cD.type],
            title: await (0, uD.D)(yD.e.ENGLISH, cD.title)
          };
          const TD = await (0, SD.f)(DD);
          return {
            verb: null !== (ED = TD && CD[TD.gameCategory]) && void 0 !== ED ? ED : aD,
            title: (null === TD || void 0 === TD ? void 0 : TD.name) || "a Custom World"
          }
        }(DD.requestedGameNameWithVariation);
      if ((0, vD.j)(DD)) return {
        primary: `${ED} in a Discord World`
      };
      const cD = `${ED} in ${aD}`;
      return (0, kD.L)(DD.lobbyName) ? {
        primary: cD
      } : {
        primary: cD,
        secondary: `Lobby ${DD.lobbyName}`
      }
    }
    var VD = aD(562);
    class eD {
      constructor(DD, ED, aD) {
        this.fetchCount = DD, this.subscribeToCount = ED, this.onChange = aD, this.count = null
      }
      async start() {
        this.subscribeToCount((DD => {
          this.set(DD)
        })).catch((DD => {
          console.error("Failed to follow the Discord Activity's participants:", DD)
        }));
        try {
          const DD = await this.fetchCount();
          null === this.count && (this.count = DD)
        } catch (DD) {
          console.error("Failed to get the Discord Activity's participants:", DD)
        }
      }
      getCount() {
        return this.count
      }
      set(DD) {
        DD !== this.count && (this.count = DD, this.onChange())
      }
    }
    var bD = aD(2645);
    class WD {
      constructor(DD) {
        this.discordSdk = DD
      }
      async getSkus() {
        const {
          skus: DD
        } = await (0, bD.h)("getSkus", this.discordSdk.commands.getSkus()), ED = yD.g.get().getCurrentLanguageCode();
        return DD.map((DD => {
          let {
            id: aD,
            price: mD
          } = DD;
          return {
            id: aD,
            displayPrice: cD.j.formatPrice(mD, ED)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, bD.h)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(DD) {
        return (0, bD.h)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: DD
        }))
      }
      async onEntitlementCreated(DD) {
        const ED = ED => {
          let {
            entitlement: aD
          } = ED;
          DD(aD)
        };
        return await (0, bD.h)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", ED)), () => {
          (0, bD.h)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", ED)).catch((DD => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", DD)
          }))
        }
      }
    }
    var wD = function(DD) {
        return DD.APPLICATION_COMMANDS = "applications.commands", DD.IDENTIFY = "identify", DD.GUILDS = "guilds", DD.READ_DM_CHANNELS = "dm_channels.read", DD.WRITE_ACTIVITIES = "rpc.activities.write", DD
      }(wD || {}),
      MD = function(DD) {
        return DD[DD.PLAYING = 0] = "PLAYING", DD
      }(MD || {});
    class AD {
      constructor(DD) {
        this.discordSdk = DD, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new eD((async () => {
          const {
            participants: DD
          } = await (0, bD.h)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return DD.length
        }), (DD => (0, bD.h)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (ED => {
          let {
            participants: aD
          } = ED;
          DD(aD.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new WD(DD)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", sD.e.discordClientID);
        const DD = new cD.e(sD.e.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let ED = !1;
        setTimeout((() => {
          ED || (console.warn("Discord SDK took too long to initialize"), (0, TD.reloadBloxd)())
        }), 15e3), await DD.ready(), ED = !0;
        const aD = new AD(DD);
        return aD.isMobilePlatform() ? (aD.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          aD.applyDiscordSafeAreaNotch()
        }))) : await aD.encourageHardwareAcceleration(), aD
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: DD
          } = await (0, bD.h)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          DD || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (DD) {
          console.error("Failed to encourage hardware acceleration in the Discord client", DD)
        }
      }
      async updateActivityDescription(DD) {
        const ED = ++this.activityUpdateId,
          {
            primary: aD,
            secondary: cD
          } = "homePage" === DD ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await jD();
        var mD, kD;
        ED === this.activityUpdateId && (this.presence = {
          details: aD,
          state: cD,
          partyCap: (mD = "homePage" === DD, kD = (0, vD.j)((0, vD.e)()), mD || kD ? VD.d : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: DD,
          state: ED,
          partyCap: aD
        } = this.presence, cD = (mD = this.participants.getCount(), kD = aD, null === mD || null === kD ? null : [Math.min(mD, kD), kD]);
        var mD, kD;
        await (0, bD.h)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: MD.PLAYING,
            details: DD,
            state: ED,
            assets: {
              large_image: "icon",
              large_text: DD
            },
            timestamps: {
              start: this.startTime
            },
            party: null === cD ? void 0 : {
              size: cD
            }
          }
        })).catch((ED => {
          console.error(`Failed to update Discord activity rich presence with description="${DD}":`, ED)
        }))
      }
      async invite(DD, ED) {
        try {
          return await (0, bD.h)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (cD) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", cD)
        }
        const {
          success: aD
        } = await (0, bD.h)("shareLink", this.discordSdk.commands.shareLink({
          message: ED,
          custom_id: null !== DD && void 0 !== DD ? DD : void 0
        }));
        return aD ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: DD,
          guildId: ED
        } = this.getCurrentChannelAndGuild();
        return null !== ED ? mD.b.GUILD : null !== DD ? mD.b.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const DD = this.getCurrentChannelType(),
          ED = [wD.APPLICATION_COMMANDS, wD.IDENTIFY, wD.GUILDS, wD.WRITE_ACTIVITIES];
        switch (DD) {
          case mD.b.DM:
          case mD.b.GUILD:
            return [...ED];
          default:
            throw new Error(`Unknown Discord channel type: ${DD}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: DD,
          guildId: ED
        } = this.discordSdk;
        return {
          channelId: null !== DD && void 0 !== DD ? DD : null,
          guildId: null !== ED && void 0 !== ED ? ED : null
        }
      }
      async askDiscordUserForAuthorization() {
        const DD = this.getRequiredScopeForCurrentChannel(),
          {
            code: ED
          } = await (0, bD.h)("authorize", this.discordSdk.commands.authorize({
            client_id: sD.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: DD
          }));
        return ED
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(DD) {
        this.cachedAccessToken = DD
      }
      isAuthenticatedWith(DD) {
        return this.authenticatedAccessToken === DD
      }
      setGuilds(DD) {
        this.guildNameCache = Object.fromEntries(DD.map((DD => {
          let {
            id: ED,
            name: aD
          } = DD;
          return [ED, aD]
        })))
      }
      async authenticate(DD) {
        await (0, bD.h)("authenticate", this.discordSdk.commands.authenticate({
          access_token: DD
        }));
        const ED = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = DD, ED && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: DD
          } = await (0, bD.h)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return DD
        } catch (DD) {
          return console.error("Failed to get user locale from Discord:", DD), null
        }
      }
      async getChannelName(DD) {
        return (0, bD.h)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: DD
        })).then((DD => DD.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(DD) {
        const ED = await this.getChannelName(DD);
        return mD.i.from({
          type: mD.b.DM,
          channelId: DD,
          channelName: ED
        })
      }
      getDiscordContextFromGuildId(DD) {
        const ED = this.guildNameCache[DD];
        return (0, kD.L)(ED) ? null : mD.e.from({
          type: mD.b.GUILD,
          guildId: DD,
          guildName: ED
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: DD,
          guildId: ED
        } = this.getCurrentChannelAndGuild();
        return null !== ED ? this.getDiscordContextFromGuildId(ED) : null !== DD ? this.getDiscordContextFromChannelId(DD) : null
      }
      async openExternalLink(DD) {
        await (0, bD.h)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: DD
        }))
      }
      exit(DD) {
        console.log("Exiting Discord Activity:", DD), this.discordSdk.close(cD.k.CLOSE_NORMAL, DD)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === cD.f.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const DD = getComputedStyle(document.documentElement),
          ED = (ED, aD) => {
            const cD = parseFloat(DD.getPropertyValue(`--discord-safe-area-inset-${ED}`));
            return isNaN(cD) || 0 === aD ? 0 : cD / aD * 100
          };
        nD.d.set({
          notchSize: {
            top: ED("top", window.innerHeight),
            right: Math.max(ED("right", window.innerWidth), 7),
            bottom: 0,
            left: ED("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);