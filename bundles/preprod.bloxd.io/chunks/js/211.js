export const id = 211;
export const ids = [211];
export const modules = {
  10496: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      BloxdDiscordSDK: () => eV,
      DiscordLoginCancelledError: () => RV,
      discordPopupTimeoutMs: () => jV
    });
    var kV = FV(453),
      iV = FV(790),
      lV = FV(1475),
      fV = FV(1493),
      KV = FV.n(fV),
      yV = FV(1572),
      IV = FV(36),
      dV = FV(472),
      XV = FV(2546),
      MV = FV(1863),
      LV = FV(1578);
    const jV = 6e5;
    class RV extends Error {
      constructor() {
        super(...arguments), this.name = lV.discordLoginCancelledErrorName
      }
    }
    class eV {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = iV.m[LV.d.clientEnvironment];
        const VV = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (GV => {
          var FV;
          if (GV.origin !== VV || "oauth_authentication_discord" !== (null === (FV = GV.data) || void 0 === FV ? void 0 : FV.type)) return;
          if ("string" !== typeof GV.data.code || !GV.data.code) return void this.failPopup(new RV("Discord authentication was cancelled on Discord"));
          const kV = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === kV || void 0 === kV || kV(GV.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(VV) {
        var GV;
        const FV = this.popupWindowPromiseReject;
        null === (GV = this.popupWindow) || void 0 === GV || GV.close(), this.resetPopupState(), null === FV || void 0 === FV || FV(VV)
      }
      openDiscordOAuthWindow() {
        const VV = LV.d.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${VV}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((VV, GV) => {
          MV.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((FV => {
            !0 === FV ? VV() : GV(new RV("Discord login was cancelled"))
          })).catch(GV)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const VV = new Promise(((VV, GV) => {
          this.popupWindowPromiseResolve = VV, this.popupWindowPromiseReject = GV
        }));
        return this.popupWindowPromise = VV, IV.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), jV), this.openPopup(VV).catch((GV => {
          this.popupWindowPromise === VV && this.failPopup(GV instanceof Error ? GV : new Error(String(GV)))
        })), VV
      }
      async openPopup(VV) {
        let GV = this.openDiscordOAuthWindow();
        if (!GV) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== VV) return;
          GV = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", GV), !GV) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = GV;
        const FV = window.setInterval((() => {
          GV.closed && this.popupWindowPromise === VV && (window.clearInterval(FV), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === VV && this.failPopup(new RV("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = FV
      }
      async exchangeAuthorizationCodeForAccessToken(VV, GV) {
        const {
          accessToken: FV,
          refreshToken: kV
        } = await KV()((async () => await (0, lV.postJsonWithMetricsCookiesAndJsonResponse)(`${yV.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: VV,
          bloxdClientEnvironment: LV.d.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, GV.getMetricsCookies()).catch(XV.e)), {
          retries: 3
        });
        return IV.e.setItem(this.bloxdDiscordRefreshTokenKey, kV), FV
      }
      hasCurrentUser() {
        const VV = IV.e.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, dV.E)(VV)
      }
      async getCurrentUser(VV) {
        const GV = IV.e.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!GV) return null;
        let FV;
        try {
          const kV = await KV()((async () => {
            try {
              return await (0, lV.postJsonWithMetricsCookiesAndJsonResponse)(`${yV.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: GV
              }, {
                retries: 0
              }, VV.getMetricsCookies())
            } catch (FV) {
              if (gV(FV)) throw new(KV().AbortError)(FV);
              (0, XV.e)(FV)
            }
          }), {
            retries: 3
          });
          FV = kV.accessToken, IV.e.setItem(this.bloxdDiscordRefreshTokenKey, kV.refreshToken)
        } catch (kV) {
          if (gV(kV)) return IV.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, XV.c)(kV)) throw kV;
          return console.error("Failed to refresh Discord access token:", kV), null
        }
        return {
          accessToken: FV
        }
      }
      signOut() {
        this.failPopup(new RV("Signed out of Discord during login")), IV.e.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function gV(VV) {
      return VV instanceof kV.e && 435 === VV.httpCode && !(0, XV.c)(VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);