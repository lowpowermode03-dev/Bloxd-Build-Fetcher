export const id = 327;
export const ids = [327];
export const modules = {
  43003: (mm, Hm, Um) => {
    Um.d(Hm, {
      settleGuestBackupConflict: () => am
    });
    var dm = Um(1176),
      xm = Um(2629),
      Am = Um(1607),
      Dm = Um(2392),
      Bm = Um(14),
      Pm = Um(3108),
      Lm = Um(1478),
      Fm = Um(1104),
      hm = Um(1385),
      bm = Um(3121);
    async function am() {
      try {
        await Dm.d;
        const Hm = await hm.userContextManager.getCurrentUserContext(),
          Um = Fm.e.heldConflict();
        if (null === Um) return;
        if (!km(Hm, Um)) return void Rm("held", Um);
        let dm;
        try {
          dm = await (0, hm.postJsonWithMetricsCookiesAndJsonResponse)(`${Lm.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: Um.backup.token,
            unread: Um.unread
          }, {
            retries: 2
          }, Hm.getMetricsCookies())
        } catch (mm) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", mm), void Rm("held", Um)
        }
        await async function(mm, Hm) {
          if ("reason" in Hm) {
            var Um;
            return "hasProgress" === Hm.reason && (null === (Um = Fm.e.heldConflict()) || void 0 === Um ? void 0 : Um.pageAccountId) !== mm.pageAccountId ? void Rm("held", mm) : (await Fm.e.settle(), void Rm("hasProgress" === Hm.reason ? "Gh" : Hm.reason, mm))
          }
          if (!km(await hm.userContextManager.getCurrentUserContext(), mm)) return void Rm("held", mm);
          const {
            backup: dm
          } = mm;
          Rm("yielded", mm);
          const {
            gameAccountReleased: xm
          } = Hm, Am = await (0, bm.h)(dm, {
            leftKeepsGameAccount: !xm,
            gameAccountReleased: xm
          });
          if (Am !== dm.accountId) return void console.error(`The app's guest backup gave the device ${dm.accountId}, but it signed in as ${Am}`);
          (0, Pm.h)(await hm.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(Um, dm)
      } catch (mm) {
        console.error("Failed to settle the app's guest backup's conflict:", mm)
      }
    }

    function km(mm, Hm) {
      let {
        whamm: Um,
        type: Am
      } = mm;
      return Um === Hm.pageAccountId && null !== Am && (Am === dm.b.ANONYMOUS || (0, xm.b)(Am)) && !(0, Bm.e)(Bm.d.get("gameState"))
    }

    function Rm(mm, Hm) {
      let {
        unread: Um,
        pageAccountId: dm,
        backup: xm
      } = Hm;
      (0, Am.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: mm,
        unread: Um ? "1" : "0",
        page: dm,
        backup: xm.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);