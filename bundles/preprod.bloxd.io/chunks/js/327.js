export const id = 327;
export const ids = [327];
export const modules = {
  42681: (hh, bh, Bh) => {
    Bh.d(bh, {
      settleGuestBackupConflict: () => Th
    });
    var xh = Bh(1167),
      Vh = Bh(2576),
      kh = Bh(1600),
      Oh = Bh(2324),
      vh = Bh(19),
      Zh = Bh(2996),
      Rh = Bh(1473),
      nh = Bh(1086),
      oh = Bh(1391),
      Wh = Bh(3014);
    async function Th() {
      try {
        await Oh.b;
        const bh = await oh.userContextManager.getCurrentUserContext(),
          Bh = nh.e.heldConflict();
        if (null === Bh) return;
        if (!Hh(bh, Bh)) return void th("held", Bh);
        let xh;
        try {
          xh = await (0, oh.postJsonWithMetricsCookiesAndJsonResponse)(`${Rh.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: Bh.backup.token,
            unread: Bh.unread
          }, {
            retries: 2
          }, bh.getMetricsCookies())
        } catch (hh) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", hh), void th("held", Bh)
        }
        await async function(hh, bh) {
          if ("reason" in bh) {
            var Bh;
            return "hasProgress" === bh.reason && (null === (Bh = nh.e.heldConflict()) || void 0 === Bh ? void 0 : Bh.pageAccountId) !== hh.pageAccountId ? void th("held", hh) : (await nh.e.settle(), void th("hasProgress" === bh.reason ? "ZW" : bh.reason, hh))
          }
          if (!Hh(await oh.userContextManager.getCurrentUserContext(), hh)) return void th("held", hh);
          const {
            backup: xh
          } = hh;
          th("yielded", hh);
          const {
            gameAccountReleased: Vh
          } = bh, kh = await (0, Wh.f)(xh, {
            leftKeepsGameAccount: !Vh,
            gameAccountReleased: Vh
          });
          if (kh !== xh.accountId) return void console.error(`The app's guest backup gave the device ${xh.accountId}, but it signed in as ${kh}`);
          (0, Zh.e)(await oh.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(Bh, xh)
      } catch (hh) {
        console.error("Failed to settle the app's guest backup's conflict:", hh)
      }
    }

    function Hh(hh, bh) {
      let {
        whamm: Bh,
        type: kh
      } = hh;
      return Bh === bh.pageAccountId && null !== kh && (kh === xh.c.ANONYMOUS || (0, Vh.c)(kh)) && !(0, vh.f)(vh.d.get("gameState"))
    }

    function th(hh, bh) {
      let {
        unread: Bh,
        pageAccountId: xh,
        backup: Vh
      } = bh;
      (0, kh.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: hh,
        unread: Bh ? "1" : "0",
        page: xh,
        backup: Vh.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);