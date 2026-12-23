export const id = 321;
export const ids = [321];
export const modules = {
  42077: (VV, GV, FV) => {
    FV.d(GV, {
      settleGuestBackupConflict: () => LV
    });
    var kV = FV(1227),
      iV = FV(2575),
      lV = FV(1699),
      fV = FV(2531),
      KV = FV(21),
      yV = FV(2998),
      IV = FV(1572),
      dV = FV(1156),
      XV = FV(1475),
      MV = FV(3011);
    async function LV() {
      try {
        await fV.d;
        const GV = await XV.userContextManager.getCurrentUserContext(),
          FV = dV.c.heldConflict();
        if (null === FV) return;
        if (!jV(GV, FV)) return void RV("held", FV);
        let kV;
        try {
          kV = await (0, XV.postJsonWithMetricsCookiesAndJsonResponse)(`${IV.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: FV.backup.token,
            unread: FV.unread
          }, {
            retries: 2
          }, GV.getMetricsCookies())
        } catch (VV) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", VV), void RV("held", FV)
        }
        await async function(VV, GV) {
          if ("reason" in GV) {
            var FV;
            return "hasProgress" === GV.reason && (null === (FV = dV.c.heldConflict()) || void 0 === FV ? void 0 : FV.pageAccountId) !== VV.pageAccountId ? void RV("held", VV) : (await dV.c.settle(), void RV("hasProgress" === GV.reason ? "tX" : GV.reason, VV))
          }
          if (!jV(await XV.userContextManager.getCurrentUserContext(), VV)) return void RV("held", VV);
          const {
            backup: kV
          } = VV;
          RV("yielded", VV);
          const {
            gameAccountReleased: iV
          } = GV, lV = await (0, MV.h)(kV, {
            leftKeepsGameAccount: !iV,
            gameAccountReleased: iV
          });
          if (lV !== kV.accountId) return void console.error(`The app's guest backup gave the device ${kV.accountId}, but it signed in as ${lV}`);
          (0, yV.d)(await XV.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(FV, kV)
      } catch (VV) {
        console.error("Failed to settle the app's guest backup's conflict:", VV)
      }
    }

    function jV(VV, GV) {
      let {
        whamm: FV,
        type: lV
      } = VV;
      return FV === GV.pageAccountId && null !== lV && (lV === kV.d.ANONYMOUS || (0, iV.d)(lV)) && !(0, KV.f)(KV.e.get("gameState"))
    }

    function RV(VV, GV) {
      let {
        unread: FV,
        pageAccountId: kV,
        backup: iV
      } = GV;
      (0, lV.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: VV,
        unread: FV ? "1" : "0",
        page: kV,
        backup: iV.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);