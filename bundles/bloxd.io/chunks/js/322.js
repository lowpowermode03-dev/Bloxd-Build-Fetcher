export const id = 322;
export const ids = [322];
export const modules = {
  42058: (kk, mk, Gk) => {
    Gk.d(mk, {
      settleGuestBackupConflict: () => nk
    });
    var Qk = Gk(1143),
      hk = Gk(2508),
      ck = Gk(1561),
      xk = Gk(2441),
      Hk = Gk(19),
      Jk = Gk(2959),
      dk = Gk(1439),
      Zk = Gk(1093),
      jk = Gk(1362),
      Mk = Gk(2974);
    async function nk() {
      try {
        await xk.c;
        const mk = await jk.userContextManager.getCurrentUserContext(),
          Gk = Zk.b.heldConflict();
        if (null === Gk) return;
        if (!ek(mk, Gk)) return void Xk("held", Gk);
        let Qk;
        try {
          Qk = await (0, jk.postJsonWithMetricsCookiesAndJsonResponse)(`${dk.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: Gk.backup.token,
            unread: Gk.unread
          }, {
            retries: 2
          }, mk.getMetricsCookies())
        } catch (kk) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", kk), void Xk("held", Gk)
        }
        await async function(kk, mk) {
          if ("reason" in mk) {
            var Gk;
            return "hasProgress" === mk.reason && (null === (Gk = Zk.b.heldConflict()) || void 0 === Gk ? void 0 : Gk.pageAccountId) !== kk.pageAccountId ? void Xk("held", kk) : (await Zk.b.settle(), void Xk("hasProgress" === mk.reason ? "Sj" : mk.reason, kk))
          }
          if (!ek(await jk.userContextManager.getCurrentUserContext(), kk)) return void Xk("held", kk);
          const {
            backup: Qk
          } = kk;
          Xk("yielded", kk);
          const {
            gameAccountReleased: hk
          } = mk, ck = await (0, Mk.h)(Qk, {
            leftKeepsGameAccount: !hk,
            gameAccountReleased: hk
          });
          if (ck !== Qk.accountId) return void console.error(`The app's guest backup gave the device ${Qk.accountId}, but it signed in as ${ck}`);
          (0, Jk.f)(await jk.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(Gk, Qk)
      } catch (kk) {
        console.error("Failed to settle the app's guest backup's conflict:", kk)
      }
    }

    function ek(kk, mk) {
      let {
        whamm: Gk,
        type: ck
      } = kk;
      return Gk === mk.pageAccountId && null !== ck && (ck === Qk.e.ANONYMOUS || (0, hk.e)(ck)) && !(0, Hk.e)(Hk.b.get("gameState"))
    }

    function Xk(kk, mk) {
      let {
        unread: Gk,
        pageAccountId: Qk,
        backup: hk
      } = mk;
      (0, ck.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: kk,
        unread: Gk ? "1" : "0",
        page: Qk,
        backup: hk.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);