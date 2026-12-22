export const id = 342;
export const ids = [342];
export const modules = {
  43877: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      VenatusHashedEmailId: () => yI,
      hashEmailForVenatus: () => uI,
      normaliseEmailForVenatus: () => GI,
      startVenatusHashedEmailId: () => TI
    });
    var AI = eI(1049),
      XI = eI(1160),
      aI = eI(1702),
      KI = eI(6043),
      SI = eI(29),
      fI = eI(1374);

    function GI(II) {
      const LI = II.trim().toLowerCase(),
        eI = LI.lastIndexOf("@");
      return "gmail.com" !== LI.slice(eI + 1) ? LI : `${LI.slice(0,eI).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function uI(II) {
      const LI = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(GI(II)));
      return (0, KI.h)(new Uint8Array(LI))
    }
    class yI {
      constructor(II, LI, eI) {
        this.firebaseSdk = II, this.setHashedEmail = LI, this.clearHashedEmail = eI, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(II) {
        const LI = ++this.latestUpdate,
          eI = (0, AI.f)(XI.m, II) ? await this.emailOf(II) : null,
          aI = null === eI ? null : await uI(eI);
        LI === this.latestUpdate && aI !== this.sentHash && (this.sentHash = aI, null === aI ? this.clearHashedEmail() : this.setHashedEmail(aI))
      }
      async emailOf(II) {
        var LI, eI;
        const AI = null !== (LI = await (null === (eI = await this.firebaseSdk()) || void 0 === eI ? void 0 : eI.getCurrentUserEmail(II))) && void 0 !== LI ? LI : null;
        return null === AI && console.warn(`AD: The ${II} login has no email to hash for Venatus`), AI
      }
    }

    function TI() {
      const II = new yI((() => aI.bloxdSdkManager.firebase()), (II => {
          window.__VM.push(((LI, eI) => {
            eI.Instances.userIdentityManager.setUserHashedUserEmail(II), console.log("AD: Gave Venatus the hashed email ID", II)
          }))
        }), (() => {
          window.__VM.push(((II, LI) => {
            LI.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        LI = LI => {
          II.onLogin(LI.type).catch((II => {
            console.error("AD: Failed to give Venatus the hashed email ID:", II)
          }))
        },
        eI = fI.userContextManager.peekCurrentUserContext();
      null !== eI && LI(eI), SI.i.subscribe("userContextUpdated", LI)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);