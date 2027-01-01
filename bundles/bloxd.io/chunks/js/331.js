export const id = 331;
export const ids = [331];
export const modules = {
  42937: (CC, FC, zC) => {
    zC.d(FC, {
      settleGuestBackupConflict: () => MC
    });
    var IC = zC(1289),
      wC = zC(2665),
      cC = zC(1707),
      gC = zC(2413),
      yC = zC(29),
      kC = zC(3177),
      GC = zC(1558),
      vC = zC(1217),
      pC = zC(1479),
      nC = zC(3197);
    async function MC() {
      try {
        await gC.c;
        const FC = await pC.userContextManager.getCurrentUserContext(),
          zC = vC.d.heldConflict();
        if (null === zC) return;
        if (!iC(FC, zC)) return void tC("held", zC);
        let IC;
        try {
          IC = await (0, pC.postJsonWithMetricsCookiesAndJsonResponse)(`${GC.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: zC.backup.token,
            unread: zC.unread
          }, {
            retries: 2
          }, FC.getMetricsCookies())
        } catch (CC) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", CC), void tC("held", zC)
        }
        await NC(zC, IC)
      } catch (CC) {
        console.error("Failed to settle the app's guest backup's conflict:", CC)
      }
    }
    async function NC(CC, FC) {
      var zC;
      if ("reason" in FC) return "hasProgress" === FC.reason && (null === (zC = vC.d.heldConflict()) || void 0 === zC ? void 0 : zC.pageAccountId) !== CC.pageAccountId ? void tC("held", CC) : (await vC.d.settle(), void tC("hasProgress" === FC.reason ? "Kp" : FC.reason, CC));
      if (!iC(await pC.userContextManager.getCurrentUserContext(), CC)) return void tC("held", CC);
      const {
        backup: IC
      } = CC;
      tC("yielded", CC);
      const {
        gameAccountReleased: wC
      } = FC, cC = await (0, nC.i)(IC, {
        leftKeepsGameAccount: !wC,
        gameAccountReleased: wC
      });
      cC === IC.accountId ? (0, kC.e)(await pC.userContextManager.getCurrentUserContext(), "welcomeBack") : console.error(`The app's guest backup gave the device ${IC.accountId}, but it signed in as ${cC}`)
    }

    function iC(CC, FC) {
      let {
        whamm: zC,
        type: cC
      } = CC;
      return zC === FC.pageAccountId && null !== cC && (cC === IC.e.ANONYMOUS || (0, wC.e)(cC)) && !(0, yC.f)(yC.b.get("gameState"))
    }

    function tC(CC, FC) {
      let {
        unread: zC,
        pageAccountId: IC,
        backup: wC
      } = FC;
      (0, cC.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: CC,
        unread: zC ? "1" : "0",
        page: IC,
        backup: wC.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);