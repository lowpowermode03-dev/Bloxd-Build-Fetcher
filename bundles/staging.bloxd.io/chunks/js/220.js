export const id = 220;
export const ids = [220];
export const modules = {
  11496: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      BloxdDiscordActivitySdk: () => aC
    });
    var IC = zC(11499),
      wC = zC(814),
      cC = zC(467),
      gC = zC(2470),
      yC = zC(1817),
      kC = zC(29),
      GC = zC(1565),
      vC = zC(142),
      pC = zC(1598),
      nC = zC(1623),
      MC = zC(3322);
    const NC = {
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
      iC = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function tC() {
      const CC = (0, yC.b)(),
        {
          verb: FC,
          title: zC
        } = await JC(CC.requestedGameNameWithVariation);
      if ((0, yC.i)(CC)) return {
        primary: `${FC} in a Discord World`
      };
      const IC = `${FC} in ${zC}`;
      return (0, cC.C)(CC.lobbyName) ? {
        primary: IC
      } : {
        primary: IC,
        secondary: `Lobby ${CC.lobbyName}`
      }
    }
    async function JC(CC) {
      var FC;
      const zC = "Playing";
      if ((0, cC.C)(CC)) return {
        verb: zC,
        title: "Bloxd"
      };
      const IC = (0, vC.s)(CC);
      var wC;
      if (null !== IC) return {
        verb: null !== (wC = iC[CC]) && void 0 !== wC ? wC : NC[IC.type],
        title: await (0, pC.B)(nC.c.ENGLISH, IC.title)
      };
      const gC = await (0, MC.d)(CC);
      return {
        verb: null !== (FC = gC && NC[gC.gameCategory]) && void 0 !== FC ? FC : zC,
        title: (null === gC || void 0 === gC ? void 0 : gC.name) || "a Custom World"
      }
    }
    var fC = zC(627);
    class UC {
      constructor(CC, FC, zC) {
        this.fetchCount = CC, this.subscribeToCount = FC, this.onChange = zC, this.count = null
      }
      async start() {
        this.subscribeToCount((CC => {
          this.set(CC)
        })).catch((CC => {
          console.error("Failed to follow the Discord Activity's participants:", CC)
        }));
        try {
          const CC = await this.fetchCount();
          null === this.count && (this.count = CC)
        } catch (CC) {
          console.error("Failed to get the Discord Activity's participants:", CC)
        }
      }
      getCount() {
        return this.count
      }
      set(CC) {
        CC !== this.count && (this.count = CC, this.onChange())
      }
    }
    var SC = zC(2637);
    class PC {
      constructor(CC) {
        this.discordSdk = CC
      }
      async getSkus() {
        const {
          skus: CC
        } = await (0, SC.g)("getSkus", this.discordSdk.commands.getSkus()), FC = nC.e.get().getCurrentLanguageCode();
        return CC.map((CC => {
          let {
            id: zC,
            price: wC
          } = CC;
          return {
            id: zC,
            displayPrice: IC.k.formatPrice(wC, FC)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, SC.g)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(CC) {
        return (0, SC.g)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: CC
        }))
      }
      async onEntitlementCreated(CC) {
        const FC = FC => {
          let {
            entitlement: zC
          } = FC;
          CC(zC)
        };
        return await (0, SC.g)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", FC)), () => {
          (0, SC.g)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", FC)).catch((CC => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", CC)
          }))
        }
      }
    }
    var WC = function(CC) {
        return CC.APPLICATION_COMMANDS = "applications.commands", CC.IDENTIFY = "identify", CC.GUILDS = "guilds", CC.READ_DM_CHANNELS = "dm_channels.read", CC.WRITE_ACTIVITIES = "rpc.activities.write", CC
      }(WC || {}),
      VC = function(CC) {
        return CC[CC.PLAYING = 0] = "PLAYING", CC
      }(VC || {});
    class aC {
      constructor(CC) {
        this.discordSdk = CC, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new UC((async () => {
          const {
            participants: CC
          } = await (0, SC.g)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return CC.length
        }), (CC => (0, SC.g)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (FC => {
          let {
            participants: zC
          } = FC;
          CC(zC.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new PC(CC)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", GC.d.discordClientID);
        const CC = new IC.e(GC.d.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let FC = !1;
        setTimeout((() => {
          FC || (console.warn("Discord SDK took too long to initialize"), (0, gC.reloadBloxd)())
        }), 15e3), await CC.ready(), FC = !0;
        const zC = new aC(CC);
        return zC.isMobilePlatform() ? (zC.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          zC.applyDiscordSafeAreaNotch()
        }))) : await zC.encourageHardwareAcceleration(), zC
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: CC
          } = await (0, SC.g)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          CC || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (CC) {
          console.error("Failed to encourage hardware acceleration in the Discord client", CC)
        }
      }
      async updateActivityDescription(CC) {
        const FC = ++this.activityUpdateId,
          {
            primary: zC,
            secondary: IC
          } = "homePage" === CC ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await tC();
        var wC, cC;
        FC === this.activityUpdateId && (this.presence = {
          details: zC,
          state: IC,
          partyCap: (wC = "homePage" === CC, cC = (0, yC.i)((0, yC.b)()), wC || cC ? fC.d : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: CC,
          state: FC,
          partyCap: zC
        } = this.presence, IC = (wC = this.participants.getCount(), cC = zC, null === wC || null === cC ? null : [Math.min(wC, cC), cC]);
        var wC, cC;
        await (0, SC.g)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: VC.PLAYING,
            details: CC,
            state: FC,
            assets: {
              large_image: "icon",
              large_text: CC
            },
            timestamps: {
              start: this.startTime
            },
            party: null === IC ? void 0 : {
              size: IC
            }
          }
        })).catch((FC => {
          console.error(`Failed to update Discord activity rich presence with description="${CC}":`, FC)
        }))
      }
      async invite(CC, FC) {
        try {
          return await (0, SC.g)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (IC) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", IC)
        }
        const {
          success: zC
        } = await (0, SC.g)("shareLink", this.discordSdk.commands.shareLink({
          message: FC,
          custom_id: null !== CC && void 0 !== CC ? CC : void 0
        }));
        return zC ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: CC,
          guildId: FC
        } = this.getCurrentChannelAndGuild();
        return null !== FC ? wC.c.GUILD : null !== CC ? wC.c.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const CC = this.getCurrentChannelType(),
          FC = [WC.APPLICATION_COMMANDS, WC.IDENTIFY, WC.GUILDS, WC.WRITE_ACTIVITIES];
        switch (CC) {
          case wC.c.DM:
          case wC.c.GUILD:
            return [...FC];
          default:
            throw new Error(`Unknown Discord channel type: ${CC}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: CC,
          guildId: FC
        } = this.discordSdk;
        return {
          channelId: null !== CC && void 0 !== CC ? CC : null,
          guildId: null !== FC && void 0 !== FC ? FC : null
        }
      }
      async askDiscordUserForAuthorization() {
        const CC = this.getRequiredScopeForCurrentChannel(),
          {
            code: FC
          } = await (0, SC.g)("authorize", this.discordSdk.commands.authorize({
            client_id: GC.d.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: CC
          }));
        return FC
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(CC) {
        this.cachedAccessToken = CC
      }
      isAuthenticatedWith(CC) {
        return this.authenticatedAccessToken === CC
      }
      setGuilds(CC) {
        this.guildNameCache = Object.fromEntries(CC.map((CC => {
          let {
            id: FC,
            name: zC
          } = CC;
          return [FC, zC]
        })))
      }
      async authenticate(CC) {
        await (0, SC.g)("authenticate", this.discordSdk.commands.authenticate({
          access_token: CC
        }));
        const FC = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = CC, FC && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: CC
          } = await (0, SC.g)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return CC
        } catch (CC) {
          return console.error("Failed to get user locale from Discord:", CC), null
        }
      }
      async getChannelName(CC) {
        return (0, SC.g)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: CC
        })).then((CC => CC.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(CC) {
        const FC = await this.getChannelName(CC);
        return wC.h.from({
          type: wC.c.DM,
          channelId: CC,
          channelName: FC
        })
      }
      getDiscordContextFromGuildId(CC) {
        const FC = this.guildNameCache[CC];
        return (0, cC.C)(FC) ? null : wC.f.from({
          type: wC.c.GUILD,
          guildId: CC,
          guildName: FC
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: CC,
          guildId: FC
        } = this.getCurrentChannelAndGuild();
        return null !== FC ? this.getDiscordContextFromGuildId(FC) : null !== CC ? this.getDiscordContextFromChannelId(CC) : null
      }
      async openExternalLink(CC) {
        await (0, SC.g)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: CC
        }))
      }
      exit(CC) {
        console.log("Exiting Discord Activity:", CC), this.discordSdk.close(IC.o.CLOSE_NORMAL, CC)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === IC.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const CC = getComputedStyle(document.documentElement),
          FC = (FC, zC) => {
            const IC = parseFloat(CC.getPropertyValue(`--discord-safe-area-inset-${FC}`));
            return isNaN(IC) || 0 === zC ? 0 : IC / zC * 100
          };
        kC.b.set({
          notchSize: {
            top: FC("top", window.innerHeight),
            right: Math.max(FC("right", window.innerWidth), 7),
            bottom: 0,
            left: FC("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);