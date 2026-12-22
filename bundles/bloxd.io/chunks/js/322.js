export const id = 322;
export const ids = [322];
export const modules = {
  42189: (FF, LF, yF) => {
    yF.d(LF, {
      settleGuestBackupConflict: () => CF
    });
    var EF = yF(1121),
      VF = yF(2559),
      UF = yF(1616),
      ZF = yF(2507),
      pF = yF(15),
      uF = yF(2959),
      HF = yF(1484),
      NF = yF(1054),
      rF = yF(1379),
      AF = yF(2980);
    async function CF() {
      try {
        await ZF.e;
        const LF = await rF.userContextManager.getCurrentUserContext(),
          yF = NF.d.heldConflict();
        if (null === yF) return;
        if (!JF(LF, yF)) return void GF("held", yF);
        let EF;
        try {
          EF = await (0, rF.postJsonWithMetricsCookiesAndJsonResponse)(`${HF.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: yF.backup.token,
            unread: yF.unread
          }, {
            retries: 2
          }, LF.getMetricsCookies())
        } catch (FF) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", FF), void GF("held", yF)
        }
        await async function(FF, LF) {
          if ("reason" in LF) {
            var yF;
            return "hasProgress" === LF.reason && (null === (yF = NF.d.heldConflict()) || void 0 === yF ? void 0 : yF.pageAccountId) !== FF.pageAccountId ? void GF("held", FF) : (await NF.d.settle(), void GF("hasProgress" === LF.reason ? "Ar" : LF.reason, FF))
          }
          if (!JF(await rF.userContextManager.getCurrentUserContext(), FF)) return void GF("held", FF);
          const {
            backup: EF
          } = FF;
          GF("yielded", FF);
          const {
            gameAccountReleased: VF
          } = LF, UF = await (0, AF.i)(EF, {
            leftKeepsGameAccount: !VF,
            gameAccountReleased: VF
          });
          if (UF !== EF.accountId) return void console.error(`The app's guest backup gave the device ${EF.accountId}, but it signed in as ${UF}`);
          (0, uF.h)(await rF.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(yF, EF)
      } catch (FF) {
        console.error("Failed to settle the app's guest backup's conflict:", FF)
      }
    }

    function JF(FF, LF) {
      let {
        whamm: yF,
        type: UF
      } = FF;
      return yF === LF.pageAccountId && null !== UF && (UF === EF.d.ANONYMOUS || (0, VF.c)(UF)) && !(0, pF.e)(pF.b.get("gameState"))
    }

    function GF(FF, LF) {
      let {
        unread: yF,
        pageAccountId: EF,
        backup: VF
      } = LF;
      (0, UF.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: FF,
        unread: yF ? "1" : "0",
        page: EF,
        backup: VF.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);