export const id = 323;
export const ids = [323];
export const modules = {
  42260: (tt, rt, Bt) => {
    Bt.d(rt, {
      settleGuestBackupConflict: () => Ut
    });
    var kt = Bt(1156),
      St = Bt(2505),
      Nt = Bt(1595),
      gt = Bt(2439),
      Lt = Bt(13),
      Yt = Bt(2948),
      Dt = Bt(1465),
      dt = Bt(1100),
      xt = Bt(1375),
      nt = Bt(2964);
    async function Ut() {
      try {
        await gt.c;
        const rt = await xt.userContextManager.getCurrentUserContext(),
          Bt = dt.c.heldConflict();
        if (null === Bt) return;
        if (!Mt(rt, Bt)) return void it("held", Bt);
        let kt;
        try {
          kt = await (0, xt.postJsonWithMetricsCookiesAndJsonResponse)(`${Dt.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: Bt.backup.token,
            unread: Bt.unread
          }, {
            retries: 2
          }, rt.getMetricsCookies())
        } catch (tt) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", tt), void it("held", Bt)
        }
        await async function(tt, rt) {
          if ("reason" in rt) {
            var Bt;
            return "hasProgress" === rt.reason && (null === (Bt = dt.c.heldConflict()) || void 0 === Bt ? void 0 : Bt.pageAccountId) !== tt.pageAccountId ? void it("held", tt) : (await dt.c.settle(), void it("hasProgress" === rt.reason ? "Vx" : rt.reason, tt))
          }
          if (!Mt(await xt.userContextManager.getCurrentUserContext(), tt)) return void it("held", tt);
          const {
            backup: kt
          } = tt;
          it("yielded", tt);
          const {
            gameAccountReleased: St
          } = rt, Nt = await (0, nt.l)(kt, {
            leftKeepsGameAccount: !St,
            gameAccountReleased: St
          });
          if (Nt !== kt.accountId) return void console.error(`The app's guest backup gave the device ${kt.accountId}, but it signed in as ${Nt}`);
          (0, Yt.g)(await xt.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(Bt, kt)
      } catch (tt) {
        console.error("Failed to settle the app's guest backup's conflict:", tt)
      }
    }

    function Mt(tt, rt) {
      let {
        whamm: Bt,
        type: Nt
      } = tt;
      return Bt === rt.pageAccountId && null !== Nt && (Nt === kt.c.ANONYMOUS || (0, St.d)(Nt)) && !(0, Lt.g)(Lt.e.get("gameState"))
    }

    function it(tt, rt) {
      let {
        unread: Bt,
        pageAccountId: kt,
        backup: St
      } = rt;
      (0, Nt.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: tt,
        unread: Bt ? "1" : "0",
        page: kt,
        backup: St.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);