export const id = 343;
export const ids = [343];
export const modules = {
  44442: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      VenatusHashedEmailId: () => IZ,
      hashEmailForVenatus: () => gZ,
      normaliseEmailForVenatus: () => NZ,
      startVenatusHashedEmailId: () => CZ
    });
    var aZ = QZ(1082),
      sZ = QZ(1203),
      GZ = QZ(1743),
      pZ = QZ(6634),
      yZ = QZ(23),
      rZ = QZ(1428);

    function NZ(ZZ) {
      const fZ = ZZ.trim().toLowerCase(),
        QZ = fZ.lastIndexOf("@");
      return "gmail.com" !== fZ.slice(QZ + 1) ? fZ : `${fZ.slice(0,QZ).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function gZ(ZZ) {
      const fZ = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(NZ(ZZ)));
      return (0, pZ.f)(new Uint8Array(fZ))
    }
    class IZ {
      constructor(ZZ, fZ, QZ) {
        this.firebaseSdk = ZZ, this.setHashedEmail = fZ, this.clearHashedEmail = QZ, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(ZZ) {
        const fZ = ++this.latestUpdate,
          QZ = (0, aZ.h)(sZ.q, ZZ) ? await this.emailOf(ZZ) : null,
          GZ = null === QZ ? null : await gZ(QZ);
        fZ === this.latestUpdate && GZ !== this.sentHash && (this.sentHash = GZ, null === GZ ? this.clearHashedEmail() : this.setHashedEmail(GZ))
      }
      async emailOf(ZZ) {
        var fZ, QZ;
        const aZ = null !== (fZ = await (null === (QZ = await this.firebaseSdk()) || void 0 === QZ ? void 0 : QZ.getCurrentUserEmail(ZZ))) && void 0 !== fZ ? fZ : null;
        return null === aZ && console.warn(`AD: The ${ZZ} login has no email to hash for Venatus`), aZ
      }
    }

    function CZ() {
      const ZZ = new IZ((() => GZ.bloxdSdkManager.firebase()), (ZZ => {
          window.__VM.push(((fZ, QZ) => {
            QZ.Instances.userIdentityManager.setUserHashedUserEmail(ZZ), console.log("AD: Gave Venatus the hashed email ID", ZZ)
          }))
        }), (() => {
          window.__VM.push(((ZZ, fZ) => {
            fZ.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        fZ = fZ => {
          ZZ.onLogin(fZ.type).catch((ZZ => {
            console.error("AD: Failed to give Venatus the hashed email ID:", ZZ)
          }))
        },
        QZ = rZ.userContextManager.peekCurrentUserContext();
      null !== QZ && fZ(QZ), yZ.l.subscribe("userContextUpdated", fZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);