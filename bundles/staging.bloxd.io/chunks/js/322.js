export const id = 322;
export const ids = [322];
export const modules = {
  42067: (II, LI, eI) => {
    eI.d(LI, {
      settleGuestBackupConflict: () => HI
    });
    var AI = eI(1160),
      XI = eI(2463),
      aI = eI(1584),
      KI = eI(2413),
      SI = eI(26),
      fI = eI(2907),
      GI = eI(1451),
      uI = eI(1088),
      yI = eI(1374),
      TI = eI(2928);
    async function HI() {
      try {
        await KI.d;
        const LI = await yI.userContextManager.getCurrentUserContext(),
          eI = uI.d.heldConflict();
        if (null === eI) return;
        if (!vI(LI, eI)) return void cI("held", eI);
        let AI;
        try {
          AI = await (0, yI.postJsonWithMetricsCookiesAndJsonResponse)(`${GI.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: eI.backup.token,
            unread: eI.unread
          }, {
            retries: 2
          }, LI.getMetricsCookies())
        } catch (II) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", II), void cI("held", eI)
        }
        await async function(II, LI) {
          if ("reason" in LI) {
            var eI;
            return "hasProgress" === LI.reason && (null === (eI = uI.d.heldConflict()) || void 0 === eI ? void 0 : eI.pageAccountId) !== II.pageAccountId ? void cI("held", II) : (await uI.d.settle(), void cI("hasProgress" === LI.reason ? "my" : LI.reason, II))
          }
          if (!vI(await yI.userContextManager.getCurrentUserContext(), II)) return void cI("held", II);
          const {
            backup: AI
          } = II;
          cI("yielded", II);
          const {
            gameAccountReleased: XI
          } = LI, aI = await (0, TI.i)(AI, {
            leftKeepsGameAccount: !XI,
            gameAccountReleased: XI
          });
          if (aI !== AI.accountId) return void console.error(`The app's guest backup gave the device ${AI.accountId}, but it signed in as ${aI}`);
          (0, fI.g)(await yI.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(eI, AI)
      } catch (II) {
        console.error("Failed to settle the app's guest backup's conflict:", II)
      }
    }

    function vI(II, LI) {
      let {
        whamm: eI,
        type: aI
      } = II;
      return eI === LI.pageAccountId && null !== aI && (aI === AI.b.ANONYMOUS || (0, XI.e)(aI)) && !(0, SI.i)(SI.e.get("gameState"))
    }

    function cI(II, LI) {
      let {
        unread: eI,
        pageAccountId: AI,
        backup: XI
      } = LI;
      (0, aI.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: II,
        unread: eI ? "1" : "0",
        page: AI,
        backup: XI.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);