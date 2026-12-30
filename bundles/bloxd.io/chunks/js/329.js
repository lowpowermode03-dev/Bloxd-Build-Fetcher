export const id = 329;
export const ids = [329];
export const modules = {
  42951: (DD, ED, aD) => {
    aD.d(ED, {
      settleGuestBackupConflict: () => SD
    });
    var cD = aD(1222),
      mD = aD(2697),
      kD = aD(1665),
      TD = aD(2433),
      vD = aD(25),
      nD = aD(3141),
      sD = aD(1530),
      ID = aD(1126),
      uD = aD(1456),
      yD = aD(3157);
    async function SD() {
      try {
        await TD.b;
        const ED = await uD.userContextManager.getCurrentUserContext(),
          aD = ID.c.heldConflict();
        if (null === aD) return;
        if (!CD(ED, aD)) return void FD("held", aD);
        let cD;
        try {
          cD = await (0, uD.postJsonWithMetricsCookiesAndJsonResponse)(`${sD.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: aD.backup.token,
            unread: aD.unread
          }, {
            retries: 2
          }, ED.getMetricsCookies())
        } catch (DD) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", DD), void FD("held", aD)
        }
        await async function(DD, ED) {
          if ("reason" in ED) {
            var aD;
            return "hasProgress" === ED.reason && (null === (aD = ID.c.heldConflict()) || void 0 === aD ? void 0 : aD.pageAccountId) !== DD.pageAccountId ? void FD("held", DD) : (await ID.c.settle(), void FD("hasProgress" === ED.reason ? "Dy" : ED.reason, DD))
          }
          if (!CD(await uD.userContextManager.getCurrentUserContext(), DD)) return void FD("held", DD);
          const {
            backup: cD
          } = DD;
          FD("yielded", DD);
          const {
            gameAccountReleased: mD
          } = ED, kD = await (0, yD.i)(cD, {
            leftKeepsGameAccount: !mD,
            gameAccountReleased: mD
          });
          if (kD !== cD.accountId) return void console.error(`The app's guest backup gave the device ${cD.accountId}, but it signed in as ${kD}`);
          (0, nD.e)(await uD.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(aD, cD)
      } catch (DD) {
        console.error("Failed to settle the app's guest backup's conflict:", DD)
      }
    }

    function CD(DD, ED) {
      let {
        whamm: aD,
        type: kD
      } = DD;
      return aD === ED.pageAccountId && null !== kD && (kD === cD.e.ANONYMOUS || (0, mD.e)(kD)) && !(0, vD.g)(vD.d.get("gameState"))
    }

    function FD(DD, ED) {
      let {
        unread: aD,
        pageAccountId: cD,
        backup: mD
      } = ED;
      (0, kD.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: DD,
        unread: aD ? "1" : "0",
        page: cD,
        backup: mD.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);