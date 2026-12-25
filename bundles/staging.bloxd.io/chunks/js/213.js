export const id = 213;
export const ids = [213];
export const modules = {
  10741: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      BloxdDiscordSDK: () => Wt,
      DiscordLoginCancelledError: () => it,
      discordPopupTimeoutMs: () => Mt
    });
    var kt = Bt(459),
      St = Bt(782),
      Nt = Bt(1375),
      gt = Bt(1393),
      Lt = Bt.n(gt),
      Yt = Bt(1465),
      Dt = Bt(31),
      dt = Bt(467),
      xt = Bt(2460),
      nt = Bt(1781),
      Ut = Bt(1470);
    const Mt = 6e5;
    class it extends Error {
      constructor() {
        super(...arguments), this.name = Nt.discordLoginCancelledErrorName
      }
    }
    class Wt {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = St.o[Ut.c.clientEnvironment];
        const tt = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (rt => {
          var Bt;
          if (rt.origin !== tt || "oauth_authentication_discord" !== (null === (Bt = rt.data) || void 0 === Bt ? void 0 : Bt.type)) return;
          if ("string" !== typeof rt.data.code || !rt.data.code) return void this.failPopup(new it("Discord authentication was cancelled on Discord"));
          const kt = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === kt || void 0 === kt || kt(rt.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(tt) {
        var rt;
        const Bt = this.popupWindowPromiseReject;
        null === (rt = this.popupWindow) || void 0 === rt || rt.close(), this.resetPopupState(), null === Bt || void 0 === Bt || Bt(tt)
      }
      openDiscordOAuthWindow() {
        const tt = Ut.c.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${tt}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((tt, rt) => {
          nt.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Bt => {
            !0 === Bt ? tt() : rt(new it("Discord login was cancelled"))
          })).catch(rt)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const tt = new Promise(((tt, rt) => {
          this.popupWindowPromiseResolve = tt, this.popupWindowPromiseReject = rt
        }));
        return this.popupWindowPromise = tt, Dt.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Mt), this.openPopup(tt).catch((rt => {
          this.popupWindowPromise === tt && this.failPopup(rt instanceof Error ? rt : new Error(String(rt)))
        })), tt
      }
      async openPopup(tt) {
        let rt = this.openDiscordOAuthWindow();
        if (!rt) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== tt) return;
          rt = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", rt), !rt) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = rt;
        const Bt = window.setInterval((() => {
          rt.closed && this.popupWindowPromise === tt && (window.clearInterval(Bt), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === tt && this.failPopup(new it("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Bt
      }
      async exchangeAuthorizationCodeForAccessToken(tt, rt) {
        const {
          accessToken: Bt,
          refreshToken: kt
        } = await Lt()((async () => await (0, Nt.postJsonWithMetricsCookiesAndJsonResponse)(`${Yt.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: tt,
          bloxdClientEnvironment: Ut.c.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, rt.getMetricsCookies()).catch(xt.i)), {
          retries: 3
        });
        return Dt.b.setItem(this.bloxdDiscordRefreshTokenKey, kt), Bt
      }
      hasCurrentUser() {
        const tt = Dt.b.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, dt.D)(tt)
      }
      async getCurrentUser(tt) {
        const rt = Dt.b.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!rt) return null;
        let Bt;
        try {
          const kt = await Lt()((async () => {
            try {
              return await (0, Nt.postJsonWithMetricsCookiesAndJsonResponse)(`${Yt.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: rt
              }, {
                retries: 0
              }, tt.getMetricsCookies())
            } catch (Bt) {
              if (ft(Bt)) throw new(Lt().AbortError)(Bt);
              (0, xt.i)(Bt)
            }
          }), {
            retries: 3
          });
          Bt = kt.accessToken, Dt.b.setItem(this.bloxdDiscordRefreshTokenKey, kt.refreshToken)
        } catch (kt) {
          if (ft(kt)) return Dt.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, xt.e)(kt)) throw kt;
          return console.error("Failed to refresh Discord access token:", kt), null
        }
        return {
          accessToken: Bt
        }
      }
      signOut() {
        this.failPopup(new it("Signed out of Discord during login")), Dt.b.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function ft(tt) {
      return tt instanceof kt.c && 435 === tt.httpCode && !(0, xt.e)(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);