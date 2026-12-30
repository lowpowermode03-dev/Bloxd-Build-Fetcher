export const id = 215;
export const ids = [215];
export const modules = {
  11084: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      BloxdDiscordSDK: () => tw,
      DiscordLoginCancelledError: () => Yw,
      discordPopupTimeoutMs: () => Dw
    });
    var sw = xw(456),
      Kw = xw(810),
      ow = xw(1481),
      vw = xw(1500),
      Ow = xw.n(vw),
      Ww = xw(1584),
      Sw = xw(30),
      Cw = xw(476),
      Hw = xw(2710),
      bw = xw(1897),
      mw = xw(1587);
    const Dw = 6e5;
    class Yw extends Error {
      constructor() {
        super(...arguments), this.name = ow.discordLoginCancelledErrorName
      }
    }
    class tw {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Kw.n[mw.c.clientEnvironment];
        const ww = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (dw => {
          var xw;
          if (dw.origin !== ww || "oauth_authentication_discord" !== (null === (xw = dw.data) || void 0 === xw ? void 0 : xw.type)) return;
          if ("string" !== typeof dw.data.code || !dw.data.code) return void this.failPopup(new Yw("Discord authentication was cancelled on Discord"));
          const sw = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === sw || void 0 === sw || sw(dw.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(ww) {
        var dw;
        const xw = this.popupWindowPromiseReject;
        null === (dw = this.popupWindow) || void 0 === dw || dw.close(), this.resetPopupState(), null === xw || void 0 === xw || xw(ww)
      }
      openDiscordOAuthWindow() {
        const ww = mw.c.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ww}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((ww, dw) => {
          bw.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((xw => {
            !0 === xw ? ww() : dw(new Yw("Discord login was cancelled"))
          })).catch(dw)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const ww = new Promise(((ww, dw) => {
          this.popupWindowPromiseResolve = ww, this.popupWindowPromiseReject = dw
        }));
        return this.popupWindowPromise = ww, Sw.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Dw), this.openPopup(ww).catch((dw => {
          this.popupWindowPromise === ww && this.failPopup(dw instanceof Error ? dw : new Error(String(dw)))
        })), ww
      }
      async openPopup(ww) {
        let dw = this.openDiscordOAuthWindow();
        if (!dw) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ww) return;
          dw = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", dw), !dw) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = dw;
        const xw = window.setInterval((() => {
          dw.closed && this.popupWindowPromise === ww && (window.clearInterval(xw), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === ww && this.failPopup(new Yw("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = xw
      }
      async exchangeAuthorizationCodeForAccessToken(ww, dw) {
        const {
          accessToken: xw,
          refreshToken: sw
        } = await Ow()((async () => await (0, ow.postJsonWithMetricsCookiesAndJsonResponse)(`${Ww.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: ww,
          bloxdClientEnvironment: mw.c.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, dw.getMetricsCookies()).catch(Hw.h)), {
          retries: 3
        });
        return Sw.e.setItem(this.bloxdDiscordRefreshTokenKey, sw), xw
      }
      hasCurrentUser() {
        const ww = Sw.e.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Cw.J)(ww)
      }
      async getCurrentUser(ww) {
        const dw = Sw.e.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!dw) return null;
        let xw;
        try {
          const sw = await Ow()((async () => {
            try {
              return await (0, ow.postJsonWithMetricsCookiesAndJsonResponse)(`${Ww.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: dw
              }, {
                retries: 0
              }, ww.getMetricsCookies())
            } catch (xw) {
              if (Mw(xw)) throw new(Ow().AbortError)(xw);
              (0, Hw.h)(xw)
            }
          }), {
            retries: 3
          });
          xw = sw.accessToken, Sw.e.setItem(this.bloxdDiscordRefreshTokenKey, sw.refreshToken)
        } catch (sw) {
          if (Mw(sw)) return Sw.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, Hw.e)(sw)) throw sw;
          return console.error("Failed to refresh Discord access token:", sw), null
        }
        return {
          accessToken: xw
        }
      }
      signOut() {
        this.failPopup(new Yw("Signed out of Discord during login")), Sw.e.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function Mw(ww) {
      return ww instanceof sw.d && 435 === ww.httpCode && !(0, Hw.e)(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);