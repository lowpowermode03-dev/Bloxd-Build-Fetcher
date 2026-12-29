export const id = 215;
export const ids = [215];
export const modules = {
  11010: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      BloxdDiscordSDK: () => fh,
      DiscordLoginCancelledError: () => th,
      discordPopupTimeoutMs: () => Hh
    });
    var xh = Bh(395),
      Vh = Bh(741),
      kh = Bh(1391),
      Oh = Bh(1403),
      vh = Bh.n(Oh),
      Zh = Bh(1473),
      Rh = Bh(34),
      nh = Bh(419),
      oh = Bh(2536),
      Wh = Bh(1804),
      Th = Bh(1480);
    const Hh = 6e5;
    class th extends Error {
      constructor() {
        super(...arguments), this.name = kh.discordLoginCancelledErrorName
      }
    }
    class fh {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Vh.u[Th.e.clientEnvironment];
        const hh = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (bh => {
          var Bh;
          if (bh.origin !== hh || "oauth_authentication_discord" !== (null === (Bh = bh.data) || void 0 === Bh ? void 0 : Bh.type)) return;
          if ("string" !== typeof bh.data.code || !bh.data.code) return void this.failPopup(new th("Discord authentication was cancelled on Discord"));
          const xh = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === xh || void 0 === xh || xh(bh.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(hh) {
        var bh;
        const Bh = this.popupWindowPromiseReject;
        null === (bh = this.popupWindow) || void 0 === bh || bh.close(), this.resetPopupState(), null === Bh || void 0 === Bh || Bh(hh)
      }
      openDiscordOAuthWindow() {
        const hh = Th.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${hh}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((hh, bh) => {
          Wh.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Bh => {
            !0 === Bh ? hh() : bh(new th("Discord login was cancelled"))
          })).catch(bh)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const hh = new Promise(((hh, bh) => {
          this.popupWindowPromiseResolve = hh, this.popupWindowPromiseReject = bh
        }));
        return this.popupWindowPromise = hh, Rh.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Hh), this.openPopup(hh).catch((bh => {
          this.popupWindowPromise === hh && this.failPopup(bh instanceof Error ? bh : new Error(String(bh)))
        })), hh
      }
      async openPopup(hh) {
        let bh = this.openDiscordOAuthWindow();
        if (!bh) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== hh) return;
          bh = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", bh), !bh) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = bh;
        const Bh = window.setInterval((() => {
          bh.closed && this.popupWindowPromise === hh && (window.clearInterval(Bh), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === hh && this.failPopup(new th("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Bh
      }
      async exchangeAuthorizationCodeForAccessToken(hh, bh) {
        const {
          accessToken: Bh,
          refreshToken: xh
        } = await vh()((async () => await (0, kh.postJsonWithMetricsCookiesAndJsonResponse)(`${Zh.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: hh,
          bloxdClientEnvironment: Th.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, bh.getMetricsCookies()).catch(oh.f)), {
          retries: 3
        });
        return Rh.b.setItem(this.bloxdDiscordRefreshTokenKey, xh), Bh
      }
      hasCurrentUser() {
        const hh = Rh.b.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, nh.K)(hh)
      }
      async getCurrentUser(hh) {
        const bh = Rh.b.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!bh) return null;
        let Bh;
        try {
          const xh = await vh()((async () => {
            try {
              return await (0, kh.postJsonWithMetricsCookiesAndJsonResponse)(`${Zh.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: bh
              }, {
                retries: 0
              }, hh.getMetricsCookies())
            } catch (Bh) {
              if (Xh(Bh)) throw new(vh().AbortError)(Bh);
              (0, oh.f)(Bh)
            }
          }), {
            retries: 3
          });
          Bh = xh.accessToken, Rh.b.setItem(this.bloxdDiscordRefreshTokenKey, xh.refreshToken)
        } catch (xh) {
          if (Xh(xh)) return Rh.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, oh.e)(xh)) throw xh;
          return console.error("Failed to refresh Discord access token:", xh), null
        }
        return {
          accessToken: Bh
        }
      }
      signOut() {
        this.failPopup(new th("Signed out of Discord during login")), Rh.b.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function Xh(hh) {
      return hh instanceof xh.d && 435 === hh.httpCode && !(0, oh.e)(hh)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);