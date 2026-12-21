export const id = 197;
export const ids = [197];
export const modules = {
  10231: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      BloxdDiscordSDK: () => AE,
      DiscordLoginCancelledError: () => eE,
      discordPopupTimeoutMs: () => ME
    });
    var uE = XE(739),
      OE = XE(449),
      pE = XE(1448),
      lE = XE(1473),
      UE = XE.n(lE),
      DE = XE(1547),
      qE = XE(51),
      CE = XE(756),
      IE = XE(2543),
      cE = XE(1850),
      LE = XE(1549);
    const ME = 6e5;
    class eE extends Error {
      constructor() {
        super(...arguments), this.name = pE.discordLoginCancelledErrorName
      }
    }
    class AE {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = OE.m[LE.e.clientEnvironment];
        const EE = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (mE => {
          var XE;
          if (mE.origin !== EE || "oauth_authentication_discord" !== (null === (XE = mE.data) || void 0 === XE ? void 0 : XE.type)) return;
          if ("string" !== typeof mE.data.code || !mE.data.code) return void this.failPopup(new eE("Discord authentication was cancelled on Discord"));
          const uE = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === uE || void 0 === uE || uE(mE.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(EE) {
        var mE;
        const XE = this.popupWindowPromiseReject;
        null === (mE = this.popupWindow) || void 0 === mE || mE.close(), this.resetPopupState(), null === XE || void 0 === XE || XE(EE)
      }
      openDiscordOAuthWindow() {
        const EE = LE.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${EE}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((EE, mE) => {
          cE.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((XE => {
            !0 === XE ? EE() : mE(new eE("Discord login was cancelled"))
          })).catch(mE)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const EE = new Promise(((EE, mE) => {
          this.popupWindowPromiseResolve = EE, this.popupWindowPromiseReject = mE
        }));
        return this.popupWindowPromise = EE, qE.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), ME), this.openPopup(EE).catch((mE => {
          this.popupWindowPromise === EE && this.failPopup(mE instanceof Error ? mE : new Error(String(mE)))
        })), EE
      }
      async openPopup(EE) {
        let mE = this.openDiscordOAuthWindow();
        if (!mE) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== EE) return;
          mE = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", mE), !mE) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = mE;
        const XE = window.setInterval((() => {
          mE.closed && this.popupWindowPromise === EE && (window.clearInterval(XE), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === EE && this.failPopup(new eE("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = XE
      }
      async exchangeAuthorizationCodeForAccessToken(EE, mE) {
        const {
          accessToken: XE,
          refreshToken: uE
        } = await UE()((async () => await (0, pE.postJsonWithMetricsCookiesAndJsonResponse)(`${DE.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: EE,
          bloxdClientEnvironment: LE.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, mE.getMetricsCookies()).catch(IE.d)), {
          retries: 3
        });
        return qE.d.setItem(this.bloxdDiscordRefreshTokenKey, uE), XE
      }
      hasCurrentUser() {
        const EE = qE.d.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, CE.H)(EE)
      }
      async getCurrentUser(EE) {
        const mE = qE.d.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!mE) return null;
        let XE;
        try {
          const uE = await UE()((async () => {
            try {
              return await (0, pE.postJsonWithMetricsCookiesAndJsonResponse)(`${DE.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: mE
              }, {
                retries: 0
              }, EE.getMetricsCookies())
            } catch (XE) {
              if (PE(XE)) throw new(UE().AbortError)(XE);
              (0, IE.d)(XE)
            }
          }), {
            retries: 3
          });
          XE = uE.accessToken, qE.d.setItem(this.bloxdDiscordRefreshTokenKey, uE.refreshToken)
        } catch (uE) {
          if (PE(uE)) return qE.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, IE.c)(uE)) throw uE;
          return console.error("Failed to refresh Discord access token:", uE), null
        }
        return {
          accessToken: XE
        }
      }
      signOut() {
        this.failPopup(new eE("Signed out of Discord during login")), qE.d.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function PE(EE) {
      return EE instanceof uE.d && 435 === EE.httpCode && !(0, IE.c)(EE)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);