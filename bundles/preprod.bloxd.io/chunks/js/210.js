export const id = 210;
export const ids = [210];
export const modules = {
  10477: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      BloxdDiscordSDK: () => Uk,
      DiscordLoginCancelledError: () => Xk,
      discordPopupTimeoutMs: () => ek
    });
    var Qk = Gk(730),
      hk = Gk(436),
      ck = Gk(1362),
      xk = Gk(1374),
      Hk = Gk.n(xk),
      Jk = Gk(1439),
      dk = Gk(39),
      Zk = Gk(745),
      jk = Gk(2464),
      Mk = Gk(1757),
      nk = Gk(1442);
    const ek = 6e5;
    class Xk extends Error {
      constructor() {
        super(...arguments), this.name = ck.discordLoginCancelledErrorName
      }
    }
    class Uk {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = hk.m[nk.b.clientEnvironment];
        const kk = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (mk => {
          var Gk;
          if (mk.origin !== kk || "oauth_authentication_discord" !== (null === (Gk = mk.data) || void 0 === Gk ? void 0 : Gk.type)) return;
          if ("string" !== typeof mk.data.code || !mk.data.code) return void this.failPopup(new Xk("Discord authentication was cancelled on Discord"));
          const Qk = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === Qk || void 0 === Qk || Qk(mk.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(kk) {
        var mk;
        const Gk = this.popupWindowPromiseReject;
        null === (mk = this.popupWindow) || void 0 === mk || mk.close(), this.resetPopupState(), null === Gk || void 0 === Gk || Gk(kk)
      }
      openDiscordOAuthWindow() {
        const kk = nk.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${kk}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((kk, mk) => {
          Mk.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Gk => {
            !0 === Gk ? kk() : mk(new Xk("Discord login was cancelled"))
          })).catch(mk)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const kk = new Promise(((kk, mk) => {
          this.popupWindowPromiseResolve = kk, this.popupWindowPromiseReject = mk
        }));
        return this.popupWindowPromise = kk, dk.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), ek), this.openPopup(kk).catch((mk => {
          this.popupWindowPromise === kk && this.failPopup(mk instanceof Error ? mk : new Error(String(mk)))
        })), kk
      }
      async openPopup(kk) {
        let mk = this.openDiscordOAuthWindow();
        if (!mk) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== kk) return;
          mk = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", mk), !mk) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = mk;
        const Gk = window.setInterval((() => {
          mk.closed && this.popupWindowPromise === kk && (window.clearInterval(Gk), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === kk && this.failPopup(new Xk("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Gk
      }
      async exchangeAuthorizationCodeForAccessToken(kk, mk) {
        const {
          accessToken: Gk,
          refreshToken: Qk
        } = await Hk()((async () => await (0, ck.postJsonWithMetricsCookiesAndJsonResponse)(`${Jk.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: kk,
          bloxdClientEnvironment: nk.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, mk.getMetricsCookies()).catch(jk.f)), {
          retries: 3
        });
        return dk.e.setItem(this.bloxdDiscordRefreshTokenKey, Qk), Gk
      }
      hasCurrentUser() {
        const kk = dk.e.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Zk.F)(kk)
      }
      async getCurrentUser(kk) {
        const mk = dk.e.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!mk) return null;
        let Gk;
        try {
          const Qk = await Hk()((async () => {
            try {
              return await (0, ck.postJsonWithMetricsCookiesAndJsonResponse)(`${Jk.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: mk
              }, {
                retries: 0
              }, kk.getMetricsCookies())
            } catch (Gk) {
              if (gk(Gk)) throw new(Hk().AbortError)(Gk);
              (0, jk.f)(Gk)
            }
          }), {
            retries: 3
          });
          Gk = Qk.accessToken, dk.e.setItem(this.bloxdDiscordRefreshTokenKey, Qk.refreshToken)
        } catch (Qk) {
          if (gk(Qk)) return dk.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, jk.c)(Qk)) throw Qk;
          return console.error("Failed to refresh Discord access token:", Qk), null
        }
        return {
          accessToken: Gk
        }
      }
      signOut() {
        this.failPopup(new Xk("Signed out of Discord during login")), dk.e.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function gk(kk) {
      return kk instanceof Qk.b && 435 === kk.httpCode && !(0, jk.c)(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);