export const id = 327;
export const ids = [327];
export const modules = {
  42637: (KK, wK, iK) => {
    iK.d(wK, {
      settleGuestBackupConflict: () => sK
    });
    var pK = iK(1170),
      aK = iK(2674),
      AK = iK(1625),
      XK = iK(2428),
      VK = iK(26),
      rK = iK(3144),
      QK = iK(1505),
      WK = iK(1096),
      UK = iK(1403),
      vK = iK(3153);
    async function sK() {
      try {
        await XK.c;
        const wK = await UK.userContextManager.getCurrentUserContext(),
          iK = WK.d.heldConflict();
        if (null === iK) return;
        if (!jK(wK, iK)) return void tK("held", iK);
        let pK;
        try {
          pK = await (0, UK.postJsonWithMetricsCookiesAndJsonResponse)(`${QK.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: iK.backup.token,
            unread: iK.unread
          }, {
            retries: 2
          }, wK.getMetricsCookies())
        } catch (KK) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", KK), void tK("held", iK)
        }
        await async function(KK, wK) {
          if ("reason" in wK) {
            var iK;
            return "hasProgress" === wK.reason && (null === (iK = WK.d.heldConflict()) || void 0 === iK ? void 0 : iK.pageAccountId) !== KK.pageAccountId ? void tK("held", KK) : (await WK.d.settle(), void tK("hasProgress" === wK.reason ? "fU" : wK.reason, KK))
          }
          if (!jK(await UK.userContextManager.getCurrentUserContext(), KK)) return void tK("held", KK);
          const {
            backup: pK
          } = KK;
          tK("yielded", KK);
          const {
            gameAccountReleased: aK
          } = wK, AK = await (0, vK.d)(pK, {
            leftKeepsGameAccount: !aK,
            gameAccountReleased: aK
          });
          if (AK !== pK.accountId) return void console.error(`The app's guest backup gave the device ${pK.accountId}, but it signed in as ${AK}`);
          (0, rK.e)(await UK.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(iK, pK)
      } catch (KK) {
        console.error("Failed to settle the app's guest backup's conflict:", KK)
      }
    }

    function jK(KK, wK) {
      let {
        whamm: iK,
        type: AK
      } = KK;
      return iK === wK.pageAccountId && null !== AK && (AK === pK.b.ANONYMOUS || (0, aK.e)(AK)) && !(0, VK.h)(VK.e.get("gameState"))
    }

    function tK(KK, wK) {
      let {
        unread: iK,
        pageAccountId: pK,
        backup: aK
      } = wK;
      (0, AK.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: KK,
        unread: iK ? "1" : "0",
        page: pK,
        backup: aK.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);