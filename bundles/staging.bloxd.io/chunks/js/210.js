export const id = 210;
export const ids = [210];
export const modules = {
  10429: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      BloxdDiscordSDK: () => eF,
      DiscordLoginCancelledError: () => GF,
      discordPopupTimeoutMs: () => JF
    });
    var EF = yF(683),
      VF = yF(427),
      UF = yF(1379),
      ZF = yF(1399),
      pF = yF.n(ZF),
      uF = yF(1484),
      HF = yF(36),
      NF = yF(698),
      rF = yF(2521),
      AF = yF(1789),
      CF = yF(1487);
    const JF = 6e5;
    class GF extends Error {
      constructor() {
        super(...arguments), this.name = UF.discordLoginCancelledErrorName
      }
    }
    class eF {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = VF.j[CF.d.clientEnvironment];
        const FF = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (LF => {
          var yF;
          if (LF.origin !== FF || "oauth_authentication_discord" !== (null === (yF = LF.data) || void 0 === yF ? void 0 : yF.type)) return;
          if ("string" !== typeof LF.data.code || !LF.data.code) return void this.failPopup(new GF("Discord authentication was cancelled on Discord"));
          const EF = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === EF || void 0 === EF || EF(LF.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(FF) {
        var LF;
        const yF = this.popupWindowPromiseReject;
        null === (LF = this.popupWindow) || void 0 === LF || LF.close(), this.resetPopupState(), null === yF || void 0 === yF || yF(FF)
      }
      openDiscordOAuthWindow() {
        const FF = CF.d.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${FF}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((FF, LF) => {
          AF.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((yF => {
            !0 === yF ? FF() : LF(new GF("Discord login was cancelled"))
          })).catch(LF)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const FF = new Promise(((FF, LF) => {
          this.popupWindowPromiseResolve = FF, this.popupWindowPromiseReject = LF
        }));
        return this.popupWindowPromise = FF, HF.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), JF), this.openPopup(FF).catch((LF => {
          this.popupWindowPromise === FF && this.failPopup(LF instanceof Error ? LF : new Error(String(LF)))
        })), FF
      }
      async openPopup(FF) {
        let LF = this.openDiscordOAuthWindow();
        if (!LF) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== FF) return;
          LF = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", LF), !LF) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = LF;
        const yF = window.setInterval((() => {
          LF.closed && this.popupWindowPromise === FF && (window.clearInterval(yF), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === FF && this.failPopup(new GF("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = yF
      }
      async exchangeAuthorizationCodeForAccessToken(FF, LF) {
        const {
          accessToken: yF,
          refreshToken: EF
        } = await pF()((async () => await (0, UF.postJsonWithMetricsCookiesAndJsonResponse)(`${uF.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: FF,
          bloxdClientEnvironment: CF.d.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, LF.getMetricsCookies()).catch(rF.e)), {
          retries: 3
        });
        return HF.b.setItem(this.bloxdDiscordRefreshTokenKey, EF), yF
      }
      hasCurrentUser() {
        const FF = HF.b.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, NF.J)(FF)
      }
      async getCurrentUser(FF) {
        const LF = HF.b.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!LF) return null;
        let yF;
        try {
          const EF = await pF()((async () => {
            try {
              return await (0, UF.postJsonWithMetricsCookiesAndJsonResponse)(`${uF.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: LF
              }, {
                retries: 0
              }, FF.getMetricsCookies())
            } catch (yF) {
              if (bF(yF)) throw new(pF().AbortError)(yF);
              (0, rF.e)(yF)
            }
          }), {
            retries: 3
          });
          yF = EF.accessToken, HF.b.setItem(this.bloxdDiscordRefreshTokenKey, EF.refreshToken)
        } catch (EF) {
          if (bF(EF)) return HF.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, rF.d)(EF)) throw EF;
          return console.error("Failed to refresh Discord access token:", EF), null
        }
        return {
          accessToken: yF
        }
      }
      signOut() {
        this.failPopup(new GF("Signed out of Discord during login")), HF.b.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function bF(FF) {
      return FF instanceof EF.d && 435 === FF.httpCode && !(0, rF.d)(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);