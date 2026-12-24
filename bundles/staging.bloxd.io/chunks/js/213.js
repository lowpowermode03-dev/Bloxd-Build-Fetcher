export const id = 213;
export const ids = [213];
export const modules = {
  10755: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      BloxdDiscordSDK: () => Qi,
      DiscordLoginCancelledError: () => Xi,
      discordPopupTimeoutMs: () => Zi
    });
    var ei = Ui(433),
      Ri = Ui(771),
      Wi = Ui(1399),
      mi = Ui(1407),
      li = Ui.n(mi),
      Gi = Ui(1478),
      Ii = Ui(45),
      vi = Ui(458),
      Si = Ui(2503),
      Pi = Ui(1803),
      Di = Ui(1482);
    const Zi = 6e5;
    class Xi extends Error {
      constructor() {
        super(...arguments), this.name = Wi.discordLoginCancelledErrorName
      }
    }
    class Qi {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Ri.o[Di.c.clientEnvironment];
        const ii = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (ui => {
          var Ui;
          if (ui.origin !== ii || "oauth_authentication_discord" !== (null === (Ui = ui.data) || void 0 === Ui ? void 0 : Ui.type)) return;
          if ("string" !== typeof ui.data.code || !ui.data.code) return void this.failPopup(new Xi("Discord authentication was cancelled on Discord"));
          const ei = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === ei || void 0 === ei || ei(ui.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(ii) {
        var ui;
        const Ui = this.popupWindowPromiseReject;
        null === (ui = this.popupWindow) || void 0 === ui || ui.close(), this.resetPopupState(), null === Ui || void 0 === Ui || Ui(ii)
      }
      openDiscordOAuthWindow() {
        const ii = Di.c.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ii}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((ii, ui) => {
          Pi.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Ui => {
            !0 === Ui ? ii() : ui(new Xi("Discord login was cancelled"))
          })).catch(ui)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const ii = new Promise(((ii, ui) => {
          this.popupWindowPromiseResolve = ii, this.popupWindowPromiseReject = ui
        }));
        return this.popupWindowPromise = ii, Ii.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Zi), this.openPopup(ii).catch((ui => {
          this.popupWindowPromise === ii && this.failPopup(ui instanceof Error ? ui : new Error(String(ui)))
        })), ii
      }
      async openPopup(ii) {
        let ui = this.openDiscordOAuthWindow();
        if (!ui) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ii) return;
          ui = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", ui), !ui) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = ui;
        const Ui = window.setInterval((() => {
          ui.closed && this.popupWindowPromise === ii && (window.clearInterval(Ui), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === ii && this.failPopup(new Xi("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Ui
      }
      async exchangeAuthorizationCodeForAccessToken(ii, ui) {
        const {
          accessToken: Ui,
          refreshToken: ei
        } = await li()((async () => await (0, Wi.postJsonWithMetricsCookiesAndJsonResponse)(`${Gi.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: ii,
          bloxdClientEnvironment: Di.c.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, ui.getMetricsCookies()).catch(Si.f)), {
          retries: 3
        });
        return Ii.c.setItem(this.bloxdDiscordRefreshTokenKey, ei), Ui
      }
      hasCurrentUser() {
        const ii = Ii.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, vi.C)(ii)
      }
      async getCurrentUser(ii) {
        const ui = Ii.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!ui) return null;
        let Ui;
        try {
          const ei = await li()((async () => {
            try {
              return await (0, Wi.postJsonWithMetricsCookiesAndJsonResponse)(`${Gi.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: ui
              }, {
                retries: 0
              }, ii.getMetricsCookies())
            } catch (Ui) {
              if (zi(Ui)) throw new(li().AbortError)(Ui);
              (0, Si.f)(Ui)
            }
          }), {
            retries: 3
          });
          Ui = ei.accessToken, Ii.c.setItem(this.bloxdDiscordRefreshTokenKey, ei.refreshToken)
        } catch (ei) {
          if (zi(ei)) return Ii.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, Si.c)(ei)) throw ei;
          return console.error("Failed to refresh Discord access token:", ei), null
        }
        return {
          accessToken: Ui
        }
      }
      signOut() {
        this.failPopup(new Xi("Signed out of Discord during login")), Ii.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function zi(ii) {
      return ii instanceof ei.d && 435 === ii.httpCode && !(0, Si.c)(ii)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);