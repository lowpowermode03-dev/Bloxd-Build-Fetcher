export const id = 329;
export const ids = [329];
export const modules = {
  42565: (mm, xm, Qm) => {
    Qm.d(xm, {
      settleGuestBackupConflict: () => Fm
    });
    var am = Qm(1165),
      Xm = Qm(2632),
      Om = Qm(1595),
      nm = Qm(2361),
      gm = Qm(16),
      Ym = Qm(3077),
      cm = Qm(1485),
      Km = Qm(1102),
      ym = Qm(1397),
      em = Qm(3097);
    async function Fm() {
      try {
        await nm.d;
        const xm = await ym.userContextManager.getCurrentUserContext(),
          Qm = Km.c.heldConflict();
        if (null === Qm) return;
        if (!bm(xm, Qm)) return void Vm("held", Qm);
        let am;
        try {
          am = await (0, ym.postJsonWithMetricsCookiesAndJsonResponse)(`${cm.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: Qm.backup.token,
            unread: Qm.unread
          }, {
            retries: 2
          }, xm.getMetricsCookies())
        } catch (mm) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", mm), void Vm("held", Qm)
        }
        await async function(mm, xm) {
          if ("reason" in xm) {
            var Qm;
            return "hasProgress" === xm.reason && (null === (Qm = Km.c.heldConflict()) || void 0 === Qm ? void 0 : Qm.pageAccountId) !== mm.pageAccountId ? void Vm("held", mm) : (await Km.c.settle(), void Vm("hasProgress" === xm.reason ? "RK" : xm.reason, mm))
          }
          if (!bm(await ym.userContextManager.getCurrentUserContext(), mm)) return void Vm("held", mm);
          const {
            backup: am
          } = mm;
          Vm("yielded", mm);
          const {
            gameAccountReleased: Xm
          } = xm, Om = await (0, em.i)(am, {
            leftKeepsGameAccount: !Xm,
            gameAccountReleased: Xm
          });
          if (Om !== am.accountId) return void console.error(`The app's guest backup gave the device ${am.accountId}, but it signed in as ${Om}`);
          (0, Ym.f)(await ym.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(Qm, am)
      } catch (mm) {
        console.error("Failed to settle the app's guest backup's conflict:", mm)
      }
    }

    function bm(mm, xm) {
      let {
        whamm: Qm,
        type: Om
      } = mm;
      return Qm === xm.pageAccountId && null !== Om && (Om === am.b.ANONYMOUS || (0, Xm.e)(Om)) && !(0, gm.i)(gm.e.get("gameState"))
    }

    function Vm(mm, xm) {
      let {
        unread: Qm,
        pageAccountId: am,
        backup: Xm
      } = xm;
      (0, Om.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: mm,
        unread: Qm ? "1" : "0",
        page: am,
        backup: Xm.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);