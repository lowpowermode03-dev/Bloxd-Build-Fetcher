export const id = 218;
export const ids = [218];
export const modules = {
  11361: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      BloxdDiscordSDK: () => VU,
      DiscordLoginCancelledError: () => KU,
      discordPopupTimeoutMs: () => MU
    });
    var EU = aU(434),
      cU = aU(777),
      XU = aU(1484),
      dU = aU(1504),
      HU = aU.n(dU),
      sU = aU(1577),
      hU = aU(43),
      DU = aU(455),
      vU = aU(2631),
      AU = aU(1897),
      nU = aU(1580);
    const MU = 6e5;
    class KU extends Error {
      constructor() {
        super(...arguments), this.name = XU.discordLoginCancelledErrorName
      }
    }
    class VU {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = cU.o[nU.d.clientEnvironment];
        const UU = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (pU => {
          var aU;
          if (pU.origin !== UU || "oauth_authentication_discord" !== (null === (aU = pU.data) || void 0 === aU ? void 0 : aU.type)) return;
          if ("string" !== typeof pU.data.code || !pU.data.code) return void this.failPopup(new KU("Discord authentication was cancelled on Discord"));
          const EU = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === EU || void 0 === EU || EU(pU.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(UU) {
        var pU;
        const aU = this.popupWindowPromiseReject;
        null === (pU = this.popupWindow) || void 0 === pU || pU.close(), this.resetPopupState(), null === aU || void 0 === aU || aU(UU)
      }
      openDiscordOAuthWindow() {
        const UU = nU.d.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${UU}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((UU, pU) => {
          AU.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((aU => {
            !0 === aU ? UU() : pU(new KU("Discord login was cancelled"))
          })).catch(pU)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const UU = new Promise(((UU, pU) => {
          this.popupWindowPromiseResolve = UU, this.popupWindowPromiseReject = pU
        }));
        return this.popupWindowPromise = UU, hU.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), MU), this.openPopup(UU).catch((pU => {
          this.popupWindowPromise === UU && this.failPopup(pU instanceof Error ? pU : new Error(String(pU)))
        })), UU
      }
      async openPopup(UU) {
        let pU = this.openDiscordOAuthWindow();
        if (!pU) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== UU) return;
          pU = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", pU), !pU) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = pU;
        const aU = window.setInterval((() => {
          pU.closed && this.popupWindowPromise === UU && (window.clearInterval(aU), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === UU && this.failPopup(new KU("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = aU
      }
      async exchangeAuthorizationCodeForAccessToken(UU, pU) {
        const {
          accessToken: aU,
          refreshToken: EU
        } = await HU()((async () => await (0, XU.postJsonWithMetricsCookiesAndJsonResponse)(`${sU.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: UU,
          bloxdClientEnvironment: nU.d.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, pU.getMetricsCookies()).catch(vU.h)), {
          retries: 3
        });
        return hU.d.setItem(this.bloxdDiscordRefreshTokenKey, EU), aU
      }
      hasCurrentUser() {
        const UU = hU.d.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, DU.I)(UU)
      }
      async getCurrentUser(UU) {
        const pU = hU.d.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!pU) return null;
        let aU;
        try {
          const EU = await HU()((async () => {
            try {
              return await (0, XU.postJsonWithMetricsCookiesAndJsonResponse)(`${sU.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: pU
              }, {
                retries: 0
              }, UU.getMetricsCookies())
            } catch (aU) {
              if (bU(aU)) throw new(HU().AbortError)(aU);
              (0, vU.h)(aU)
            }
          }), {
            retries: 3
          });
          aU = EU.accessToken, hU.d.setItem(this.bloxdDiscordRefreshTokenKey, EU.refreshToken)
        } catch (EU) {
          if (bU(EU)) return hU.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, vU.e)(EU)) throw EU;
          return console.error("Failed to refresh Discord access token:", EU), null
        }
        return {
          accessToken: aU
        }
      }
      signOut() {
        this.failPopup(new KU("Signed out of Discord during login")), hU.d.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function bU(UU) {
      return UU instanceof EU.c && 435 === UU.httpCode && !(0, vU.e)(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);