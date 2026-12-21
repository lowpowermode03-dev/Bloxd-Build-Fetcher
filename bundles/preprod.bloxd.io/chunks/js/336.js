export const id = 336;
export const ids = [336];
export const modules = {
  43511: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      VenatusHashedEmailId: () => IE,
      hashEmailForVenatus: () => CE,
      normaliseEmailForVenatus: () => qE,
      startVenatusHashedEmailId: () => cE
    });
    var uE = XE(1109),
      OE = XE(1225),
      pE = XE(1806),
      lE = XE(6256),
      UE = XE(33),
      DE = XE(1448);

    function qE(EE) {
      const mE = EE.trim().toLowerCase(),
        XE = mE.lastIndexOf("@");
      return "gmail.com" !== mE.slice(XE + 1) ? mE : `${mE.slice(0,XE).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function CE(EE) {
      const mE = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(qE(EE)));
      return (0, lE.f)(new Uint8Array(mE))
    }
    class IE {
      constructor(EE, mE, XE) {
        this.firebaseSdk = EE, this.setHashedEmail = mE, this.clearHashedEmail = XE, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(EE) {
        const mE = ++this.latestUpdate,
          XE = (0, uE.i)(OE.o, EE) ? await this.emailOf(EE) : null,
          pE = null === XE ? null : await CE(XE);
        mE === this.latestUpdate && pE !== this.sentHash && (this.sentHash = pE, null === pE ? this.clearHashedEmail() : this.setHashedEmail(pE))
      }
      async emailOf(EE) {
        var mE, XE;
        const uE = null !== (mE = await (null === (XE = await this.firebaseSdk()) || void 0 === XE ? void 0 : XE.getCurrentUserEmail(EE))) && void 0 !== mE ? mE : null;
        return null === uE && console.warn(`AD: The ${EE} login has no email to hash for Venatus`), uE
      }
    }

    function cE() {
      const EE = new IE((() => pE.bloxdSdkManager.firebase()), (EE => {
          window.__VM.push(((mE, XE) => {
            XE.Instances.userIdentityManager.setUserHashedUserEmail(EE), console.log("AD: Gave Venatus the hashed email ID", EE)
          }))
        }), (() => {
          window.__VM.push(((EE, mE) => {
            mE.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        mE = mE => {
          EE.onLogin(mE.type).catch((EE => {
            console.error("AD: Failed to give Venatus the hashed email ID:", EE)
          }))
        },
        XE = DE.userContextManager.peekCurrentUserContext();
      null !== XE && mE(XE), UE.n.subscribe("userContextUpdated", mE)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);