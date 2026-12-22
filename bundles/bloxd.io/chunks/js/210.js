export const id = 210;
export const ids = [210];
export const modules = {
  10242: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      BloxdDiscordSDK: () => JI,
      DiscordLoginCancelledError: () => cI,
      discordPopupTimeoutMs: () => vI
    });
    var AI = eI(707),
      XI = eI(426),
      aI = eI(1374),
      KI = eI(1386),
      SI = eI.n(KI),
      fI = eI(1451),
      GI = eI(42),
      uI = eI(725),
      yI = eI(2425),
      TI = eI(1736),
      HI = eI(1454);
    const vI = 6e5;
    class cI extends Error {
      constructor() {
        super(...arguments), this.name = aI.discordLoginCancelledErrorName
      }
    }
    class JI {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = XI.n[HI.b.clientEnvironment];
        const II = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (LI => {
          var eI;
          if (LI.origin !== II || "oauth_authentication_discord" !== (null === (eI = LI.data) || void 0 === eI ? void 0 : eI.type)) return;
          if ("string" !== typeof LI.data.code || !LI.data.code) return void this.failPopup(new cI("Discord authentication was cancelled on Discord"));
          const AI = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === AI || void 0 === AI || AI(LI.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(II) {
        var LI;
        const eI = this.popupWindowPromiseReject;
        null === (LI = this.popupWindow) || void 0 === LI || LI.close(), this.resetPopupState(), null === eI || void 0 === eI || eI(II)
      }
      openDiscordOAuthWindow() {
        const II = HI.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${II}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((II, LI) => {
          TI.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((eI => {
            !0 === eI ? II() : LI(new cI("Discord login was cancelled"))
          })).catch(LI)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const II = new Promise(((II, LI) => {
          this.popupWindowPromiseResolve = II, this.popupWindowPromiseReject = LI
        }));
        return this.popupWindowPromise = II, GI.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), vI), this.openPopup(II).catch((LI => {
          this.popupWindowPromise === II && this.failPopup(LI instanceof Error ? LI : new Error(String(LI)))
        })), II
      }
      async openPopup(II) {
        let LI = this.openDiscordOAuthWindow();
        if (!LI) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== II) return;
          LI = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", LI), !LI) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = LI;
        const eI = window.setInterval((() => {
          LI.closed && this.popupWindowPromise === II && (window.clearInterval(eI), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === II && this.failPopup(new cI("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = eI
      }
      async exchangeAuthorizationCodeForAccessToken(II, LI) {
        const {
          accessToken: eI,
          refreshToken: AI
        } = await SI()((async () => await (0, aI.postJsonWithMetricsCookiesAndJsonResponse)(`${fI.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: II,
          bloxdClientEnvironment: HI.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, LI.getMetricsCookies()).catch(yI.i)), {
          retries: 3
        });
        return GI.b.setItem(this.bloxdDiscordRefreshTokenKey, AI), eI
      }
      hasCurrentUser() {
        const II = GI.b.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, uI.G)(II)
      }
      async getCurrentUser(II) {
        const LI = GI.b.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!LI) return null;
        let eI;
        try {
          const AI = await SI()((async () => {
            try {
              return await (0, aI.postJsonWithMetricsCookiesAndJsonResponse)(`${fI.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: LI
              }, {
                retries: 0
              }, II.getMetricsCookies())
            } catch (eI) {
              if (BI(eI)) throw new(SI().AbortError)(eI);
              (0, yI.i)(eI)
            }
          }), {
            retries: 3
          });
          eI = AI.accessToken, GI.b.setItem(this.bloxdDiscordRefreshTokenKey, AI.refreshToken)
        } catch (AI) {
          if (BI(AI)) return GI.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, yI.e)(AI)) throw AI;
          return console.error("Failed to refresh Discord access token:", AI), null
        }
        return {
          accessToken: eI
        }
      }
      signOut() {
        this.failPopup(new cI("Signed out of Discord during login")), GI.b.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function BI(II) {
      return II instanceof AI.d && 435 === II.httpCode && !(0, yI.e)(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);