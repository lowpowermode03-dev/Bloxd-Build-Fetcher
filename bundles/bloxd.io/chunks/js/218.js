export const id = 218;
export const ids = [218];
export const modules = {
  11478: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      BloxdDiscordSDK: () => tC,
      DiscordLoginCancelledError: () => iC,
      discordPopupTimeoutMs: () => NC
    });
    var IC = zC(453),
      wC = zC(814),
      cC = zC(1479),
      gC = zC(1492),
      yC = zC.n(gC),
      kC = zC(1558),
      GC = zC(53),
      vC = zC(467),
      pC = zC(2621),
      nC = zC(1874),
      MC = zC(1565);
    const NC = 6e5;
    class iC extends Error {
      constructor() {
        super(...arguments), this.name = cC.discordLoginCancelledErrorName
      }
    }
    class tC {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = wC.l[MC.d.clientEnvironment];
        const CC = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (FC => {
          var zC;
          if (FC.origin !== CC || "oauth_authentication_discord" !== (null === (zC = FC.data) || void 0 === zC ? void 0 : zC.type)) return;
          if ("string" !== typeof FC.data.code || !FC.data.code) return void this.failPopup(new iC("Discord authentication was cancelled on Discord"));
          const IC = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === IC || void 0 === IC || IC(FC.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(CC) {
        var FC;
        const zC = this.popupWindowPromiseReject;
        null === (FC = this.popupWindow) || void 0 === FC || FC.close(), this.resetPopupState(), null === zC || void 0 === zC || zC(CC)
      }
      openDiscordOAuthWindow() {
        const CC = MC.d.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${CC}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((CC, FC) => {
          nC.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((zC => {
            !0 === zC ? CC() : FC(new iC("Discord login was cancelled"))
          })).catch(FC)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const CC = new Promise(((CC, FC) => {
          this.popupWindowPromiseResolve = CC, this.popupWindowPromiseReject = FC
        }));
        return this.popupWindowPromise = CC, GC.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), NC), this.openPopup(CC).catch((FC => {
          this.popupWindowPromise === CC && this.failPopup(FC instanceof Error ? FC : new Error(String(FC)))
        })), CC
      }
      async openPopup(CC) {
        let FC = this.openDiscordOAuthWindow();
        if (!FC) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== CC) return;
          FC = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", FC), !FC) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = FC;
        const zC = window.setInterval((() => {
          FC.closed && this.popupWindowPromise === CC && (window.clearInterval(zC), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === CC && this.failPopup(new iC("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = zC
      }
      async exchangeAuthorizationCodeForAccessToken(CC, FC) {
        const {
          accessToken: zC,
          refreshToken: IC
        } = await yC()((async () => await (0, cC.postJsonWithMetricsCookiesAndJsonResponse)(`${kC.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: CC,
          bloxdClientEnvironment: MC.d.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, FC.getMetricsCookies()).catch(pC.e)), {
          retries: 3
        });
        return GC.e.setItem(this.bloxdDiscordRefreshTokenKey, IC), zC
      }
      hasCurrentUser() {
        const CC = GC.e.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, vC.C)(CC)
      }
      async getCurrentUser(CC) {
        const FC = GC.e.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!FC) return null;
        let zC;
        try {
          const IC = await yC()((async () => {
            try {
              return await (0, cC.postJsonWithMetricsCookiesAndJsonResponse)(`${kC.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: FC
              }, {
                retries: 0
              }, CC.getMetricsCookies())
            } catch (zC) {
              if (JC(zC)) throw new(yC().AbortError)(zC);
              (0, pC.e)(zC)
            }
          }), {
            retries: 3
          });
          zC = IC.accessToken, GC.e.setItem(this.bloxdDiscordRefreshTokenKey, IC.refreshToken)
        } catch (IC) {
          if (JC(IC)) return GC.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, pC.c)(IC)) throw IC;
          return console.error("Failed to refresh Discord access token:", IC), null
        }
        return {
          accessToken: zC
        }
      }
      signOut() {
        this.failPopup(new iC("Signed out of Discord during login")), GC.e.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function JC(CC) {
      return CC instanceof IC.b && 435 === CC.httpCode && !(0, pC.c)(CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);