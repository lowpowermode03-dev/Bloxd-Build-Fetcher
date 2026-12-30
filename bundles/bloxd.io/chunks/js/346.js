export const id = 346;
export const ids = [346];
export const modules = {
  44718: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      VenatusHashedEmailId: () => hm,
      hashEmailForVenatus: () => Fm,
      normaliseEmailForVenatus: () => Lm,
      startVenatusHashedEmailId: () => bm
    });
    var dm = Um(1060),
      xm = Um(1176),
      Am = Um(1748),
      Dm = Um(6815),
      Bm = Um(17),
      Pm = Um(1385);

    function Lm(mm) {
      const Hm = mm.trim().toLowerCase(),
        Um = Hm.lastIndexOf("@");
      return "gmail.com" !== Hm.slice(Um + 1) ? Hm : `${Hm.slice(0,Um).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function Fm(mm) {
      const Hm = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Lm(mm)));
      return (0, Dm.h)(new Uint8Array(Hm))
    }
    class hm {
      constructor(mm, Hm, Um) {
        this.firebaseSdk = mm, this.setHashedEmail = Hm, this.clearHashedEmail = Um, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(mm) {
        const Hm = ++this.latestUpdate,
          Um = (0, dm.l)(xm.k, mm) ? await this.emailOf(mm) : null,
          Am = null === Um ? null : await Fm(Um);
        Hm === this.latestUpdate && Am !== this.sentHash && (this.sentHash = Am, null === Am ? this.clearHashedEmail() : this.setHashedEmail(Am))
      }
      async emailOf(mm) {
        var Hm, Um;
        const dm = null !== (Hm = await (null === (Um = await this.firebaseSdk()) || void 0 === Um ? void 0 : Um.getCurrentUserEmail(mm))) && void 0 !== Hm ? Hm : null;
        return null === dm && console.warn(`AD: The ${mm} login has no email to hash for Venatus`), dm
      }
    }

    function bm() {
      const mm = new hm((() => Am.bloxdSdkManager.firebase()), (mm => {
          window.__VM.push(((Hm, Um) => {
            Um.Instances.userIdentityManager.setUserHashedUserEmail(mm), console.log("AD: Gave Venatus the hashed email ID", mm)
          }))
        }), (() => {
          window.__VM.push(((mm, Hm) => {
            Hm.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        Hm = Hm => {
          mm.onLogin(Hm.type).catch((mm => {
            console.error("AD: Failed to give Venatus the hashed email ID:", mm)
          }))
        },
        Um = Pm.userContextManager.peekCurrentUserContext();
      null !== Um && Hm(Um), Bm.l.subscribe("userContextUpdated", Hm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);