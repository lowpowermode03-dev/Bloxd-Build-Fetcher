export const id = 215;
export const ids = [215];
export const modules = {
  11316: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      BloxdDiscordSDK: () => RK,
      DiscordLoginCancelledError: () => tK,
      discordPopupTimeoutMs: () => jK
    });
    var pK = iK(414),
      aK = iK(714),
      AK = iK(1403),
      XK = iK(1424),
      VK = iK.n(XK),
      rK = iK(1505),
      QK = iK(36),
      WK = iK(430),
      UK = iK(2623),
      vK = iK(1854),
      sK = iK(1513);
    const jK = 6e5;
    class tK extends Error {
      constructor() {
        super(...arguments), this.name = AK.discordLoginCancelledErrorName
      }
    }
    class RK {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = aK.m[sK.c.clientEnvironment];
        const KK = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (wK => {
          var iK;
          if (wK.origin !== KK || "oauth_authentication_discord" !== (null === (iK = wK.data) || void 0 === iK ? void 0 : iK.type)) return;
          if ("string" !== typeof wK.data.code || !wK.data.code) return void this.failPopup(new tK("Discord authentication was cancelled on Discord"));
          const pK = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === pK || void 0 === pK || pK(wK.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(KK) {
        var wK;
        const iK = this.popupWindowPromiseReject;
        null === (wK = this.popupWindow) || void 0 === wK || wK.close(), this.resetPopupState(), null === iK || void 0 === iK || iK(KK)
      }
      openDiscordOAuthWindow() {
        const KK = sK.c.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${KK}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((KK, wK) => {
          vK.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((iK => {
            !0 === iK ? KK() : wK(new tK("Discord login was cancelled"))
          })).catch(wK)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const KK = new Promise(((KK, wK) => {
          this.popupWindowPromiseResolve = KK, this.popupWindowPromiseReject = wK
        }));
        return this.popupWindowPromise = KK, QK.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), jK), this.openPopup(KK).catch((wK => {
          this.popupWindowPromise === KK && this.failPopup(wK instanceof Error ? wK : new Error(String(wK)))
        })), KK
      }
      async openPopup(KK) {
        let wK = this.openDiscordOAuthWindow();
        if (!wK) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== KK) return;
          wK = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", wK), !wK) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = wK;
        const iK = window.setInterval((() => {
          wK.closed && this.popupWindowPromise === KK && (window.clearInterval(iK), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === KK && this.failPopup(new tK("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = iK
      }
      async exchangeAuthorizationCodeForAccessToken(KK, wK) {
        const {
          accessToken: iK,
          refreshToken: pK
        } = await VK()((async () => await (0, AK.postJsonWithMetricsCookiesAndJsonResponse)(`${rK.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: KK,
          bloxdClientEnvironment: sK.c.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, wK.getMetricsCookies()).catch(UK.g)), {
          retries: 3
        });
        return QK.b.setItem(this.bloxdDiscordRefreshTokenKey, pK), iK
      }
      hasCurrentUser() {
        const KK = QK.b.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, WK.K)(KK)
      }
      async getCurrentUser(KK) {
        const wK = QK.b.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!wK) return null;
        let iK;
        try {
          const pK = await VK()((async () => {
            try {
              return await (0, AK.postJsonWithMetricsCookiesAndJsonResponse)(`${rK.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: wK
              }, {
                retries: 0
              }, KK.getMetricsCookies())
            } catch (iK) {
              if (cK(iK)) throw new(VK().AbortError)(iK);
              (0, UK.g)(iK)
            }
          }), {
            retries: 3
          });
          iK = pK.accessToken, QK.b.setItem(this.bloxdDiscordRefreshTokenKey, pK.refreshToken)
        } catch (pK) {
          if (cK(pK)) return QK.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, UK.c)(pK)) throw pK;
          return console.error("Failed to refresh Discord access token:", pK), null
        }
        return {
          accessToken: iK
        }
      }
      signOut() {
        this.failPopup(new tK("Signed out of Discord during login")), QK.b.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function cK(KK) {
      return KK instanceof pK.b && 435 === KK.httpCode && !(0, UK.c)(KK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);