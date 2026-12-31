export const id = 350;
export const ids = [350];
export const modules = {
  44908: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      VenatusHashedEmailId: () => vU,
      hashEmailForVenatus: () => DU,
      normaliseEmailForVenatus: () => hU,
      startVenatusHashedEmailId: () => AU
    });
    var EU = aU(1123),
      cU = aU(1243),
      XU = aU(1832),
      dU = aU(7013),
      HU = aU(31),
      sU = aU(1484);

    function hU(UU) {
      const pU = UU.trim().toLowerCase(),
        aU = pU.lastIndexOf("@");
      return "gmail.com" !== pU.slice(aU + 1) ? pU : `${pU.slice(0,aU).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function DU(UU) {
      const pU = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(hU(UU)));
      return (0, dU.i)(new Uint8Array(pU))
    }
    class vU {
      constructor(UU, pU, aU) {
        this.firebaseSdk = UU, this.setHashedEmail = pU, this.clearHashedEmail = aU, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(UU) {
        const pU = ++this.latestUpdate,
          aU = (0, EU.f)(cU.n, UU) ? await this.emailOf(UU) : null,
          XU = null === aU ? null : await DU(aU);
        pU === this.latestUpdate && XU !== this.sentHash && (this.sentHash = XU, null === XU ? this.clearHashedEmail() : this.setHashedEmail(XU))
      }
      async emailOf(UU) {
        var pU, aU;
        const EU = null !== (pU = await (null === (aU = await this.firebaseSdk()) || void 0 === aU ? void 0 : aU.getCurrentUserEmail(UU))) && void 0 !== pU ? pU : null;
        return null === EU && console.warn(`AD: The ${UU} login has no email to hash for Venatus`), EU
      }
    }

    function AU() {
      const UU = new vU((() => XU.bloxdSdkManager.firebase()), (UU => {
          window.__VM.push(((pU, aU) => {
            aU.Instances.userIdentityManager.setUserHashedUserEmail(UU), console.log("AD: Gave Venatus the hashed email ID", UU)
          }))
        }), (() => {
          window.__VM.push(((UU, pU) => {
            pU.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        pU = pU => {
          UU.onLogin(pU.type).catch((UU => {
            console.error("AD: Failed to give Venatus the hashed email ID:", UU)
          }))
        },
        aU = sU.userContextManager.peekCurrentUserContext();
      null !== aU && pU(aU), HU.n.subscribe("userContextUpdated", pU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);