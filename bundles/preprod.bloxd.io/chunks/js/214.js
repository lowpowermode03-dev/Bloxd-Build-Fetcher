export const id = 214;
export const ids = [214];
export const modules = {
  10988: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      BloxdDiscordSDK: () => qZ,
      DiscordLoginCancelledError: () => uZ,
      discordPopupTimeoutMs: () => vZ
    });
    var aZ = QZ(459),
      sZ = QZ(754),
      GZ = QZ(1428),
      pZ = QZ(1449),
      yZ = QZ.n(pZ),
      rZ = QZ(1514),
      NZ = QZ(34),
      gZ = QZ(472),
      IZ = QZ(2509),
      CZ = QZ(1782),
      KZ = QZ(1521);
    const vZ = 6e5;
    class uZ extends Error {
      constructor() {
        super(...arguments), this.name = GZ.discordLoginCancelledErrorName
      }
    }
    class qZ {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = sZ.g[KZ.e.clientEnvironment];
        const ZZ = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (fZ => {
          var QZ;
          if (fZ.origin !== ZZ || "oauth_authentication_discord" !== (null === (QZ = fZ.data) || void 0 === QZ ? void 0 : QZ.type)) return;
          if ("string" !== typeof fZ.data.code || !fZ.data.code) return void this.failPopup(new uZ("Discord authentication was cancelled on Discord"));
          const aZ = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === aZ || void 0 === aZ || aZ(fZ.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(ZZ) {
        var fZ;
        const QZ = this.popupWindowPromiseReject;
        null === (fZ = this.popupWindow) || void 0 === fZ || fZ.close(), this.resetPopupState(), null === QZ || void 0 === QZ || QZ(ZZ)
      }
      openDiscordOAuthWindow() {
        const ZZ = KZ.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ZZ}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((ZZ, fZ) => {
          CZ.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((QZ => {
            !0 === QZ ? ZZ() : fZ(new uZ("Discord login was cancelled"))
          })).catch(fZ)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const ZZ = new Promise(((ZZ, fZ) => {
          this.popupWindowPromiseResolve = ZZ, this.popupWindowPromiseReject = fZ
        }));
        return this.popupWindowPromise = ZZ, NZ.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), vZ), this.openPopup(ZZ).catch((fZ => {
          this.popupWindowPromise === ZZ && this.failPopup(fZ instanceof Error ? fZ : new Error(String(fZ)))
        })), ZZ
      }
      async openPopup(ZZ) {
        let fZ = this.openDiscordOAuthWindow();
        if (!fZ) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ZZ) return;
          fZ = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", fZ), !fZ) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = fZ;
        const QZ = window.setInterval((() => {
          fZ.closed && this.popupWindowPromise === ZZ && (window.clearInterval(QZ), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === ZZ && this.failPopup(new uZ("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = QZ
      }
      async exchangeAuthorizationCodeForAccessToken(ZZ, fZ) {
        const {
          accessToken: QZ,
          refreshToken: aZ
        } = await yZ()((async () => await (0, GZ.postJsonWithMetricsCookiesAndJsonResponse)(`${rZ.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: ZZ,
          bloxdClientEnvironment: KZ.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, fZ.getMetricsCookies()).catch(IZ.h)), {
          retries: 3
        });
        return NZ.c.setItem(this.bloxdDiscordRefreshTokenKey, aZ), QZ
      }
      hasCurrentUser() {
        const ZZ = NZ.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, gZ.I)(ZZ)
      }
      async getCurrentUser(ZZ) {
        const fZ = NZ.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!fZ) return null;
        let QZ;
        try {
          const aZ = await yZ()((async () => {
            try {
              return await (0, GZ.postJsonWithMetricsCookiesAndJsonResponse)(`${rZ.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: fZ
              }, {
                retries: 0
              }, ZZ.getMetricsCookies())
            } catch (QZ) {
              if (zZ(QZ)) throw new(yZ().AbortError)(QZ);
              (0, IZ.h)(QZ)
            }
          }), {
            retries: 3
          });
          QZ = aZ.accessToken, NZ.c.setItem(this.bloxdDiscordRefreshTokenKey, aZ.refreshToken)
        } catch (aZ) {
          if (zZ(aZ)) return NZ.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, IZ.e)(aZ)) throw aZ;
          return console.error("Failed to refresh Discord access token:", aZ), null
        }
        return {
          accessToken: QZ
        }
      }
      signOut() {
        this.failPopup(new uZ("Signed out of Discord during login")), NZ.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function zZ(ZZ) {
      return ZZ instanceof aZ.e && 435 === ZZ.httpCode && !(0, IZ.e)(ZZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);