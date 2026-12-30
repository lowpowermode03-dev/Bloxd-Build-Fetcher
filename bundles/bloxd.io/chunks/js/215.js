export const id = 215;
export const ids = [215];
export const modules = {
  11186: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      BloxdDiscordSDK: () => lm,
      DiscordLoginCancelledError: () => Rm,
      discordPopupTimeoutMs: () => km
    });
    var dm = Um(454),
      xm = Um(782),
      Am = Um(1385),
      Dm = Um(1401),
      Bm = Um.n(Dm),
      Pm = Um(1478),
      Lm = Um(25),
      Fm = Um(469),
      hm = Um(2575),
      bm = Um(1814),
      am = Um(1486);
    const km = 6e5;
    class Rm extends Error {
      constructor() {
        super(...arguments), this.name = Am.discordLoginCancelledErrorName
      }
    }
    class lm {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = xm.n[am.b.clientEnvironment];
        const mm = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Hm => {
          var Um;
          if (Hm.origin !== mm || "oauth_authentication_discord" !== (null === (Um = Hm.data) || void 0 === Um ? void 0 : Um.type)) return;
          if ("string" !== typeof Hm.data.code || !Hm.data.code) return void this.failPopup(new Rm("Discord authentication was cancelled on Discord"));
          const dm = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === dm || void 0 === dm || dm(Hm.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(mm) {
        var Hm;
        const Um = this.popupWindowPromiseReject;
        null === (Hm = this.popupWindow) || void 0 === Hm || Hm.close(), this.resetPopupState(), null === Um || void 0 === Um || Um(mm)
      }
      openDiscordOAuthWindow() {
        const mm = am.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${mm}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((mm, Hm) => {
          bm.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Um => {
            !0 === Um ? mm() : Hm(new Rm("Discord login was cancelled"))
          })).catch(Hm)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const mm = new Promise(((mm, Hm) => {
          this.popupWindowPromiseResolve = mm, this.popupWindowPromiseReject = Hm
        }));
        return this.popupWindowPromise = mm, Lm.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), km), this.openPopup(mm).catch((Hm => {
          this.popupWindowPromise === mm && this.failPopup(Hm instanceof Error ? Hm : new Error(String(Hm)))
        })), mm
      }
      async openPopup(mm) {
        let Hm = this.openDiscordOAuthWindow();
        if (!Hm) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== mm) return;
          Hm = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Hm), !Hm) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Hm;
        const Um = window.setInterval((() => {
          Hm.closed && this.popupWindowPromise === mm && (window.clearInterval(Um), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === mm && this.failPopup(new Rm("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Um
      }
      async exchangeAuthorizationCodeForAccessToken(mm, Hm) {
        const {
          accessToken: Um,
          refreshToken: dm
        } = await Bm()((async () => await (0, Am.postJsonWithMetricsCookiesAndJsonResponse)(`${Pm.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: mm,
          bloxdClientEnvironment: am.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Hm.getMetricsCookies()).catch(hm.f)), {
          retries: 3
        });
        return Lm.d.setItem(this.bloxdDiscordRefreshTokenKey, dm), Um
      }
      hasCurrentUser() {
        const mm = Lm.d.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Fm.L)(mm)
      }
      async getCurrentUser(mm) {
        const Hm = Lm.d.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Hm) return null;
        let Um;
        try {
          const dm = await Bm()((async () => {
            try {
              return await (0, Am.postJsonWithMetricsCookiesAndJsonResponse)(`${Pm.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Hm
              }, {
                retries: 0
              }, mm.getMetricsCookies())
            } catch (Um) {
              if (Im(Um)) throw new(Bm().AbortError)(Um);
              (0, hm.f)(Um)
            }
          }), {
            retries: 3
          });
          Um = dm.accessToken, Lm.d.setItem(this.bloxdDiscordRefreshTokenKey, dm.refreshToken)
        } catch (dm) {
          if (Im(dm)) return Lm.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, hm.d)(dm)) throw dm;
          return console.error("Failed to refresh Discord access token:", dm), null
        }
        return {
          accessToken: Um
        }
      }
      signOut() {
        this.failPopup(new Rm("Signed out of Discord during login")), Lm.d.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function Im(mm) {
      return mm instanceof dm.b && 435 === mm.httpCode && !(0, hm.d)(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);