export const id = 323;
export const ids = [323];
export const modules = {
  42179: (ii, ui, Ui) => {
    Ui.d(ui, {
      settleGuestBackupConflict: () => Di
    });
    var ei = Ui(1182),
      Ri = Ui(2546),
      Wi = Ui(1612),
      mi = Ui(2480),
      li = Ui(22),
      Gi = Ui(3002),
      Ii = Ui(1478),
      vi = Ui(1119),
      Si = Ui(1399),
      Pi = Ui(3015);
    async function Di() {
      try {
        await mi.c;
        const ui = await Si.userContextManager.getCurrentUserContext(),
          Ui = vi.b.heldConflict();
        if (null === Ui) return;
        if (!Zi(ui, Ui)) return void Xi("held", Ui);
        let ei;
        try {
          ei = await (0, Si.postJsonWithMetricsCookiesAndJsonResponse)(`${Ii.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: Ui.backup.token,
            unread: Ui.unread
          }, {
            retries: 2
          }, ui.getMetricsCookies())
        } catch (ii) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", ii), void Xi("held", Ui)
        }
        await async function(ii, ui) {
          if ("reason" in ui) {
            var Ui;
            return "hasProgress" === ui.reason && (null === (Ui = vi.b.heldConflict()) || void 0 === Ui ? void 0 : Ui.pageAccountId) !== ii.pageAccountId ? void Xi("held", ii) : (await vi.b.settle(), void Xi("hasProgress" === ui.reason ? "OS" : ui.reason, ii))
          }
          if (!Zi(await Si.userContextManager.getCurrentUserContext(), ii)) return void Xi("held", ii);
          const {
            backup: ei
          } = ii;
          Xi("yielded", ii);
          const {
            gameAccountReleased: Ri
          } = ui, Wi = await (0, Pi.h)(ei, {
            leftKeepsGameAccount: !Ri,
            gameAccountReleased: Ri
          });
          if (Wi !== ei.accountId) return void console.error(`The app's guest backup gave the device ${ei.accountId}, but it signed in as ${Wi}`);
          (0, Gi.f)(await Si.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(Ui, ei)
      } catch (ii) {
        console.error("Failed to settle the app's guest backup's conflict:", ii)
      }
    }

    function Zi(ii, ui) {
      let {
        whamm: Ui,
        type: Wi
      } = ii;
      return Ui === ui.pageAccountId && null !== Wi && (Wi === ei.d.ANONYMOUS || (0, Ri.b)(Wi)) && !(0, li.e)(li.c.get("gameState"))
    }

    function Xi(ii, ui) {
      let {
        unread: Ui,
        pageAccountId: ei,
        backup: Ri
      } = ui;
      (0, Wi.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: ii,
        unread: Ui ? "1" : "0",
        page: ei,
        backup: Ri.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);