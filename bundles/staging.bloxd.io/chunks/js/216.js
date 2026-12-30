export const id = 216;
export const ids = [216];
export const modules = {
  11204: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      BloxdDiscordSDK: () => jD,
      DiscordLoginCancelledError: () => FD,
      discordPopupTimeoutMs: () => CD
    });
    var cD = aD(412),
      mD = aD(721),
      kD = aD(1456),
      TD = aD(1477),
      vD = aD.n(TD),
      nD = aD(1530),
      sD = aD(44),
      ID = aD(433),
      uD = aD(2641),
      yD = aD(1870),
      SD = aD(1537);
    const CD = 6e5;
    class FD extends Error {
      constructor() {
        super(...arguments), this.name = kD.discordLoginCancelledErrorName
      }
    }
    class jD {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = mD.o[SD.e.clientEnvironment];
        const DD = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (ED => {
          var aD;
          if (ED.origin !== DD || "oauth_authentication_discord" !== (null === (aD = ED.data) || void 0 === aD ? void 0 : aD.type)) return;
          if ("string" !== typeof ED.data.code || !ED.data.code) return void this.failPopup(new FD("Discord authentication was cancelled on Discord"));
          const cD = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === cD || void 0 === cD || cD(ED.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(DD) {
        var ED;
        const aD = this.popupWindowPromiseReject;
        null === (ED = this.popupWindow) || void 0 === ED || ED.close(), this.resetPopupState(), null === aD || void 0 === aD || aD(DD)
      }
      openDiscordOAuthWindow() {
        const DD = SD.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${DD}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((DD, ED) => {
          yD.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((aD => {
            !0 === aD ? DD() : ED(new FD("Discord login was cancelled"))
          })).catch(ED)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const DD = new Promise(((DD, ED) => {
          this.popupWindowPromiseResolve = DD, this.popupWindowPromiseReject = ED
        }));
        return this.popupWindowPromise = DD, sD.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), CD), this.openPopup(DD).catch((ED => {
          this.popupWindowPromise === DD && this.failPopup(ED instanceof Error ? ED : new Error(String(ED)))
        })), DD
      }
      async openPopup(DD) {
        let ED = this.openDiscordOAuthWindow();
        if (!ED) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== DD) return;
          ED = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", ED), !ED) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = ED;
        const aD = window.setInterval((() => {
          ED.closed && this.popupWindowPromise === DD && (window.clearInterval(aD), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === DD && this.failPopup(new FD("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = aD
      }
      async exchangeAuthorizationCodeForAccessToken(DD, ED) {
        const {
          accessToken: aD,
          refreshToken: cD
        } = await vD()((async () => await (0, kD.postJsonWithMetricsCookiesAndJsonResponse)(`${nD.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: DD,
          bloxdClientEnvironment: SD.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, ED.getMetricsCookies()).catch(uD.d)), {
          retries: 3
        });
        return sD.c.setItem(this.bloxdDiscordRefreshTokenKey, cD), aD
      }
      hasCurrentUser() {
        const DD = sD.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, ID.L)(DD)
      }
      async getCurrentUser(DD) {
        const ED = sD.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!ED) return null;
        let aD;
        try {
          const cD = await vD()((async () => {
            try {
              return await (0, kD.postJsonWithMetricsCookiesAndJsonResponse)(`${nD.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: ED
              }, {
                retries: 0
              }, DD.getMetricsCookies())
            } catch (aD) {
              if (VD(aD)) throw new(vD().AbortError)(aD);
              (0, uD.d)(aD)
            }
          }), {
            retries: 3
          });
          aD = cD.accessToken, sD.c.setItem(this.bloxdDiscordRefreshTokenKey, cD.refreshToken)
        } catch (cD) {
          if (VD(cD)) return sD.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, uD.b)(cD)) throw cD;
          return console.error("Failed to refresh Discord access token:", cD), null
        }
        return {
          accessToken: aD
        }
      }
      signOut() {
        this.failPopup(new FD("Signed out of Discord during login")), sD.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function VD(DD) {
      return DD instanceof cD.e && 435 === DD.httpCode && !(0, uD.b)(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);