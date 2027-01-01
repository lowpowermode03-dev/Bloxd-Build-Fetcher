export const id = 350;
export const ids = [350];
export const modules = {
  44665: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      VenatusHashedEmailId: () => pC,
      hashEmailForVenatus: () => vC,
      normaliseEmailForVenatus: () => GC,
      startVenatusHashedEmailId: () => nC
    });
    var IC = zC(1162),
      wC = zC(1289),
      cC = zC(1812),
      gC = zC(7020),
      yC = zC(37),
      kC = zC(1479);

    function GC(CC) {
      const FC = CC.trim().toLowerCase(),
        zC = FC.lastIndexOf("@");
      return "gmail.com" !== FC.slice(zC + 1) ? FC : `${FC.slice(0,zC).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function vC(CC) {
      const FC = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(GC(CC)));
      return (0, gC.h)(new Uint8Array(FC))
    }
    class pC {
      constructor(CC, FC, zC) {
        this.firebaseSdk = CC, this.setHashedEmail = FC, this.clearHashedEmail = zC, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(CC) {
        const FC = ++this.latestUpdate,
          zC = (0, IC.h)(wC.q, CC) ? await this.emailOf(CC) : null,
          cC = null === zC ? null : await vC(zC);
        FC === this.latestUpdate && cC !== this.sentHash && (this.sentHash = cC, null === cC ? this.clearHashedEmail() : this.setHashedEmail(cC))
      }
      async emailOf(CC) {
        var FC, zC;
        const IC = null !== (FC = await (null === (zC = await this.firebaseSdk()) || void 0 === zC ? void 0 : zC.getCurrentUserEmail(CC))) && void 0 !== FC ? FC : null;
        return null === IC && console.warn(`AD: The ${CC} login has no email to hash for Venatus`), IC
      }
    }

    function nC() {
      const CC = new pC((() => cC.bloxdSdkManager.firebase()), (CC => {
          window.__VM.push(((FC, zC) => {
            zC.Instances.userIdentityManager.setUserHashedUserEmail(CC), console.log("AD: Gave Venatus the hashed email ID", CC)
          }))
        }), (() => {
          window.__VM.push(((CC, FC) => {
            FC.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        FC = FC => {
          CC.onLogin(FC.type).catch((CC => {
            console.error("AD: Failed to give Venatus the hashed email ID:", CC)
          }))
        },
        zC = kC.userContextManager.peekCurrentUserContext();
      null !== zC && FC(zC), yC.k.subscribe("userContextUpdated", FC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);