export const id = 327;
export const ids = [327];
export const modules = {
  42722: (ww, dw, xw) => {
    xw.d(dw, {
      settleGuestBackupConflict: () => mw
    });
    var sw = xw(1232),
      Kw = xw(2766),
      ow = xw(1696),
      vw = xw(2533),
      Ow = xw(14),
      Ww = xw(3188),
      Sw = xw(1584),
      Cw = xw(1162),
      Hw = xw(1481),
      bw = xw(3206);
    async function mw() {
      try {
        await vw.c;
        const dw = await Hw.userContextManager.getCurrentUserContext(),
          xw = Cw.c.heldConflict();
        if (null === xw) return;
        if (!Dw(dw, xw)) return void Yw("held", xw);
        let sw;
        try {
          sw = await (0, Hw.postJsonWithMetricsCookiesAndJsonResponse)(`${Sw.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: xw.backup.token,
            unread: xw.unread
          }, {
            retries: 2
          }, dw.getMetricsCookies())
        } catch (ww) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", ww), void Yw("held", xw)
        }
        await async function(ww, dw) {
          if ("reason" in dw) {
            var xw;
            return "hasProgress" === dw.reason && (null === (xw = Cw.c.heldConflict()) || void 0 === xw ? void 0 : xw.pageAccountId) !== ww.pageAccountId ? void Yw("held", ww) : (await Cw.c.settle(), void Yw("hasProgress" === dw.reason ? "Vb" : dw.reason, ww))
          }
          if (!Dw(await Hw.userContextManager.getCurrentUserContext(), ww)) return void Yw("held", ww);
          const {
            backup: sw
          } = ww;
          Yw("yielded", ww);
          const {
            gameAccountReleased: Kw
          } = dw, ow = await (0, bw.i)(sw, {
            leftKeepsGameAccount: !Kw,
            gameAccountReleased: Kw
          });
          if (ow !== sw.accountId) return void console.error(`The app's guest backup gave the device ${sw.accountId}, but it signed in as ${ow}`);
          (0, Ww.h)(await Hw.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(xw, sw)
      } catch (ww) {
        console.error("Failed to settle the app's guest backup's conflict:", ww)
      }
    }

    function Dw(ww, dw) {
      let {
        whamm: xw,
        type: ow
      } = ww;
      return xw === dw.pageAccountId && null !== ow && (ow === sw.d.ANONYMOUS || (0, Kw.c)(ow)) && !(0, Ow.e)(Ow.c.get("gameState"))
    }

    function Yw(ww, dw) {
      let {
        unread: xw,
        pageAccountId: sw,
        backup: Kw
      } = dw;
      (0, ow.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: ww,
        unread: xw ? "1" : "0",
        page: sw,
        backup: Kw.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);