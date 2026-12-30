export const id = 346;
export const ids = [346];
export const modules = {
  44388: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      VenatusHashedEmailId: () => UK,
      hashEmailForVenatus: () => WK,
      normaliseEmailForVenatus: () => QK,
      startVenatusHashedEmailId: () => vK
    });
    var pK = iK(1043),
      aK = iK(1170),
      AK = iK(1777),
      XK = iK(6843),
      VK = iK(29),
      rK = iK(1403);

    function QK(KK) {
      const wK = KK.trim().toLowerCase(),
        iK = wK.lastIndexOf("@");
      return "gmail.com" !== wK.slice(iK + 1) ? wK : `${wK.slice(0,iK).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function WK(KK) {
      const wK = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(QK(KK)));
      return (0, XK.j)(new Uint8Array(wK))
    }
    class UK {
      constructor(KK, wK, iK) {
        this.firebaseSdk = KK, this.setHashedEmail = wK, this.clearHashedEmail = iK, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(KK) {
        const wK = ++this.latestUpdate,
          iK = (0, pK.h)(aK.o, KK) ? await this.emailOf(KK) : null,
          AK = null === iK ? null : await WK(iK);
        wK === this.latestUpdate && AK !== this.sentHash && (this.sentHash = AK, null === AK ? this.clearHashedEmail() : this.setHashedEmail(AK))
      }
      async emailOf(KK) {
        var wK, iK;
        const pK = null !== (wK = await (null === (iK = await this.firebaseSdk()) || void 0 === iK ? void 0 : iK.getCurrentUserEmail(KK))) && void 0 !== wK ? wK : null;
        return null === pK && console.warn(`AD: The ${KK} login has no email to hash for Venatus`), pK
      }
    }

    function vK() {
      const KK = new UK((() => AK.bloxdSdkManager.firebase()), (KK => {
          window.__VM.push(((wK, iK) => {
            iK.Instances.userIdentityManager.setUserHashedUserEmail(KK), console.log("AD: Gave Venatus the hashed email ID", KK)
          }))
        }), (() => {
          window.__VM.push(((KK, wK) => {
            wK.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        wK = wK => {
          KK.onLogin(wK.type).catch((KK => {
            console.error("AD: Failed to give Venatus the hashed email ID:", KK)
          }))
        },
        iK = rK.userContextManager.peekCurrentUserContext();
      null !== iK && wK(iK), VK.m.subscribe("userContextUpdated", wK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);