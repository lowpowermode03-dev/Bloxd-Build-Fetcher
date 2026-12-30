export const id = 216;
export const ids = [216];
export const modules = {
  11192: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      BloxdDiscordSDK: () => Dm,
      DiscordLoginCancelledError: () => Vm,
      discordPopupTimeoutMs: () => bm
    });
    var am = Qm(433),
      Xm = Qm(720),
      Om = Qm(1397),
      nm = Qm(1416),
      gm = Qm.n(nm),
      Ym = Qm(1485),
      cm = Qm(32),
      Km = Qm(447),
      ym = Qm(2581),
      em = Qm(1805),
      Fm = Qm(1490);
    const bm = 6e5;
    class Vm extends Error {
      constructor() {
        super(...arguments), this.name = Om.discordLoginCancelledErrorName
      }
    }
    class Dm {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Xm.n[Fm.b.clientEnvironment];
        const mm = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (xm => {
          var Qm;
          if (xm.origin !== mm || "oauth_authentication_discord" !== (null === (Qm = xm.data) || void 0 === Qm ? void 0 : Qm.type)) return;
          if ("string" !== typeof xm.data.code || !xm.data.code) return void this.failPopup(new Vm("Discord authentication was cancelled on Discord"));
          const am = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === am || void 0 === am || am(xm.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(mm) {
        var xm;
        const Qm = this.popupWindowPromiseReject;
        null === (xm = this.popupWindow) || void 0 === xm || xm.close(), this.resetPopupState(), null === Qm || void 0 === Qm || Qm(mm)
      }
      openDiscordOAuthWindow() {
        const mm = Fm.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${mm}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((mm, xm) => {
          em.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Qm => {
            !0 === Qm ? mm() : xm(new Vm("Discord login was cancelled"))
          })).catch(xm)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const mm = new Promise(((mm, xm) => {
          this.popupWindowPromiseResolve = mm, this.popupWindowPromiseReject = xm
        }));
        return this.popupWindowPromise = mm, cm.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), bm), this.openPopup(mm).catch((xm => {
          this.popupWindowPromise === mm && this.failPopup(xm instanceof Error ? xm : new Error(String(xm)))
        })), mm
      }
      async openPopup(mm) {
        let xm = this.openDiscordOAuthWindow();
        if (!xm) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== mm) return;
          xm = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", xm), !xm) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = xm;
        const Qm = window.setInterval((() => {
          xm.closed && this.popupWindowPromise === mm && (window.clearInterval(Qm), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === mm && this.failPopup(new Vm("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Qm
      }
      async exchangeAuthorizationCodeForAccessToken(mm, xm) {
        const {
          accessToken: Qm,
          refreshToken: am
        } = await gm()((async () => await (0, Om.postJsonWithMetricsCookiesAndJsonResponse)(`${Ym.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: mm,
          bloxdClientEnvironment: Fm.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, xm.getMetricsCookies()).catch(ym.d)), {
          retries: 3
        });
        return cm.b.setItem(this.bloxdDiscordRefreshTokenKey, am), Qm
      }
      hasCurrentUser() {
        const mm = cm.b.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Km.F)(mm)
      }
      async getCurrentUser(mm) {
        const xm = cm.b.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!xm) return null;
        let Qm;
        try {
          const am = await gm()((async () => {
            try {
              return await (0, Om.postJsonWithMetricsCookiesAndJsonResponse)(`${Ym.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: xm
              }, {
                retries: 0
              }, mm.getMetricsCookies())
            } catch (Qm) {
              if (um(Qm)) throw new(gm().AbortError)(Qm);
              (0, ym.d)(Qm)
            }
          }), {
            retries: 3
          });
          Qm = am.accessToken, cm.b.setItem(this.bloxdDiscordRefreshTokenKey, am.refreshToken)
        } catch (am) {
          if (um(am)) return cm.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, ym.c)(am)) throw am;
          return console.error("Failed to refresh Discord access token:", am), null
        }
        return {
          accessToken: Qm
        }
      }
      signOut() {
        this.failPopup(new Vm("Signed out of Discord during login")), cm.b.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function um(mm) {
      return mm instanceof am.d && 435 === mm.httpCode && !(0, ym.c)(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);