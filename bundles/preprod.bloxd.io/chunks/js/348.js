export const id = 348;
export const ids = [348];
export const modules = {
  44370: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      VenatusHashedEmailId: () => ym,
      hashEmailForVenatus: () => Km,
      normaliseEmailForVenatus: () => cm,
      startVenatusHashedEmailId: () => em
    });
    var am = Qm(1059),
      Xm = Qm(1165),
      Om = Qm(1733),
      nm = Qm(6875),
      gm = Qm(23),
      Ym = Qm(1397);

    function cm(mm) {
      const xm = mm.trim().toLowerCase(),
        Qm = xm.lastIndexOf("@");
      return "gmail.com" !== xm.slice(Qm + 1) ? xm : `${xm.slice(0,Qm).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function Km(mm) {
      const xm = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(cm(mm)));
      return (0, nm.e)(new Uint8Array(xm))
    }
    class ym {
      constructor(mm, xm, Qm) {
        this.firebaseSdk = mm, this.setHashedEmail = xm, this.clearHashedEmail = Qm, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(mm) {
        const xm = ++this.latestUpdate,
          Qm = (0, am.g)(Xm.m, mm) ? await this.emailOf(mm) : null,
          Om = null === Qm ? null : await Km(Qm);
        xm === this.latestUpdate && Om !== this.sentHash && (this.sentHash = Om, null === Om ? this.clearHashedEmail() : this.setHashedEmail(Om))
      }
      async emailOf(mm) {
        var xm, Qm;
        const am = null !== (xm = await (null === (Qm = await this.firebaseSdk()) || void 0 === Qm ? void 0 : Qm.getCurrentUserEmail(mm))) && void 0 !== xm ? xm : null;
        return null === am && console.warn(`AD: The ${mm} login has no email to hash for Venatus`), am
      }
    }

    function em() {
      const mm = new ym((() => Om.bloxdSdkManager.firebase()), (mm => {
          window.__VM.push(((xm, Qm) => {
            Qm.Instances.userIdentityManager.setUserHashedUserEmail(mm), console.log("AD: Gave Venatus the hashed email ID", mm)
          }))
        }), (() => {
          window.__VM.push(((mm, xm) => {
            xm.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        xm = xm => {
          mm.onLogin(xm.type).catch((mm => {
            console.error("AD: Failed to give Venatus the hashed email ID:", mm)
          }))
        },
        Qm = Ym.userContextManager.peekCurrentUserContext();
      null !== Qm && xm(Qm), gm.k.subscribe("userContextUpdated", xm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);