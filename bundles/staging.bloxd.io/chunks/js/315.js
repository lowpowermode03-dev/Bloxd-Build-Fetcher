export const id = 315;
export const ids = [315];
export const modules = {
  41670: (EE, mE, XE) => {
    XE.d(mE, {
      settleGuestBackupConflict: () => LE
    });
    var uE = XE(1225),
      OE = XE(2578),
      pE = XE(1663),
      lE = XE(2528),
      UE = XE(25),
      DE = XE(2947),
      qE = XE(1547),
      CE = XE(1159),
      IE = XE(1448),
      cE = XE(2966);
    async function LE() {
      try {
        await lE.b;
        const mE = await IE.userContextManager.getCurrentUserContext(),
          XE = CE.d.heldConflict();
        if (null === XE) return;
        if (!ME(mE, XE)) return void eE("held", XE);
        let uE;
        try {
          uE = await (0, IE.postJsonWithMetricsCookiesAndJsonResponse)(`${qE.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: XE.backup.token,
            unread: XE.unread
          }, {
            retries: 2
          }, mE.getMetricsCookies())
        } catch (EE) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", EE), void eE("held", XE)
        }
        await async function(EE, mE) {
          if ("reason" in mE) {
            var XE;
            return "hasProgress" === mE.reason && (null === (XE = CE.d.heldConflict()) || void 0 === XE ? void 0 : XE.pageAccountId) !== EE.pageAccountId ? void eE("held", EE) : (await CE.d.settle(), void eE("hasProgress" === mE.reason ? "II" : mE.reason, EE))
          }
          if (!ME(await IE.userContextManager.getCurrentUserContext(), EE)) return void eE("held", EE);
          const {
            backup: uE
          } = EE;
          eE("yielded", EE);
          const {
            gameAccountReleased: OE
          } = mE, pE = await (0, cE.g)(uE, {
            leftKeepsGameAccount: !OE,
            gameAccountReleased: OE
          });
          if (pE !== uE.accountId) return void console.error(`The app's guest backup gave the device ${uE.accountId}, but it signed in as ${pE}`);
          (0, DE.f)(await IE.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(XE, uE)
      } catch (EE) {
        console.error("Failed to settle the app's guest backup's conflict:", EE)
      }
    }

    function ME(EE, mE) {
      let {
        whamm: XE,
        type: pE
      } = EE;
      return XE === mE.pageAccountId && null !== pE && (pE === uE.b.ANONYMOUS || (0, OE.c)(pE)) && !(0, UE.h)(UE.e.get("gameState"))
    }

    function eE(EE, mE) {
      let {
        unread: XE,
        pageAccountId: uE,
        backup: OE
      } = mE;
      (0, pE.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: EE,
        unread: XE ? "1" : "0",
        page: uE,
        backup: OE.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);