export const id = 331;
export const ids = [331];
export const modules = {
  43207: (UU, pU, aU) => {
    aU.d(pU, {
      settleGuestBackupConflict: () => nU
    });
    var EU = aU(1243),
      cU = aU(2680),
      XU = aU(1718),
      dU = aU(2430),
      HU = aU(28),
      sU = aU(3177),
      hU = aU(1577),
      DU = aU(1175),
      vU = aU(1484),
      AU = aU(3195);
    async function nU() {
      try {
        await dU.d;
        const pU = await vU.userContextManager.getCurrentUserContext(),
          aU = DU.b.heldConflict();
        if (null === aU) return;
        if (!KU(pU, aU)) return void VU("held", aU);
        let EU;
        try {
          EU = await (0, vU.postJsonWithMetricsCookiesAndJsonResponse)(`${hU.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: aU.backup.token,
            unread: aU.unread
          }, {
            retries: 2
          }, pU.getMetricsCookies())
        } catch (UU) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", UU), void VU("held", aU)
        }
        await MU(aU, EU)
      } catch (UU) {
        console.error("Failed to settle the app's guest backup's conflict:", UU)
      }
    }
    async function MU(UU, pU) {
      var aU;
      if ("reason" in pU) return "hasProgress" === pU.reason && (null === (aU = DU.b.heldConflict()) || void 0 === aU ? void 0 : aU.pageAccountId) !== UU.pageAccountId ? void VU("held", UU) : (await DU.b.settle(), void VU("hasProgress" === pU.reason ? "pA" : pU.reason, UU));
      if (!KU(await vU.userContextManager.getCurrentUserContext(), UU)) return void VU("held", UU);
      const {
        backup: EU
      } = UU;
      VU("yielded", UU);
      const {
        gameAccountReleased: cU
      } = pU, XU = await (0, AU.h)(EU, {
        leftKeepsGameAccount: !cU,
        gameAccountReleased: cU
      });
      XU === EU.accountId ? (0, sU.e)(await vU.userContextManager.getCurrentUserContext(), "welcomeBack") : console.error(`The app's guest backup gave the device ${EU.accountId}, but it signed in as ${XU}`)
    }

    function KU(UU, pU) {
      let {
        whamm: aU,
        type: XU
      } = UU;
      return aU === pU.pageAccountId && null !== XU && (XU === EU.c.ANONYMOUS || (0, cU.e)(XU)) && !(0, HU.h)(HU.e.get("gameState"))
    }

    function VU(UU, pU) {
      let {
        unread: aU,
        pageAccountId: EU,
        backup: cU
      } = pU;
      (0, XU.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: UU,
        unread: aU ? "1" : "0",
        page: EU,
        backup: cU.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);