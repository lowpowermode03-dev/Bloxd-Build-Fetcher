export const id = 324;
export const ids = [324];
export const modules = {
  42716: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      settleGuestBackupConflict: () => KZ
    });
    var aZ = QZ(1203),
      sZ = QZ(2559),
      GZ = QZ(1621),
      pZ = QZ(2497),
      yZ = QZ(20),
      rZ = QZ(3020),
      NZ = QZ(1514),
      gZ = QZ(1138),
      IZ = QZ(1428),
      CZ = QZ(3031);
    async function KZ() {
      try {
        await pZ.b;
        const fZ = await IZ.userContextManager.getCurrentUserContext(),
          QZ = gZ.b.heldConflict();
        if (null === QZ) return;
        if (!vZ(fZ, QZ)) return void uZ("held", QZ);
        let aZ;
        try {
          aZ = await (0, IZ.postJsonWithMetricsCookiesAndJsonResponse)(`${NZ.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: QZ.backup.token,
            unread: QZ.unread
          }, {
            retries: 2
          }, fZ.getMetricsCookies())
        } catch (ZZ) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", ZZ), void uZ("held", QZ)
        }
        await async function(ZZ, fZ) {
          if ("reason" in fZ) {
            var QZ;
            return "hasProgress" === fZ.reason && (null === (QZ = gZ.b.heldConflict()) || void 0 === QZ ? void 0 : QZ.pageAccountId) !== ZZ.pageAccountId ? void uZ("held", ZZ) : (await gZ.b.settle(), void uZ("hasProgress" === fZ.reason ? "ZC" : fZ.reason, ZZ))
          }
          if (!vZ(await IZ.userContextManager.getCurrentUserContext(), ZZ)) return void uZ("held", ZZ);
          const {
            backup: aZ
          } = ZZ;
          uZ("yielded", ZZ);
          const {
            gameAccountReleased: sZ
          } = fZ, GZ = await (0, CZ.g)(aZ, {
            leftKeepsGameAccount: !sZ,
            gameAccountReleased: sZ
          });
          if (GZ !== aZ.accountId) return void console.error(`The app's guest backup gave the device ${aZ.accountId}, but it signed in as ${GZ}`);
          (0, rZ.i)(await IZ.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(QZ, aZ)
      } catch (ZZ) {
        console.error("Failed to settle the app's guest backup's conflict:", ZZ)
      }
    }

    function vZ(ZZ, fZ) {
      let {
        whamm: QZ,
        type: GZ
      } = ZZ;
      return QZ === fZ.pageAccountId && null !== GZ && (GZ === aZ.e.ANONYMOUS || (0, sZ.e)(GZ)) && !(0, yZ.h)(yZ.e.get("gameState"))
    }

    function uZ(ZZ, fZ) {
      let {
        unread: QZ,
        pageAccountId: aZ,
        backup: sZ
      } = fZ;
      (0, GZ.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: ZZ,
        unread: QZ ? "1" : "0",
        page: aZ,
        backup: sZ.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);