export const id = 341;
export const ids = [341];
export const modules = {
  43932: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      VenatusHashedEmailId: () => XV,
      hashEmailForVenatus: () => dV,
      normaliseEmailForVenatus: () => IV,
      startVenatusHashedEmailId: () => MV
    });
    var kV = FV(1103),
      iV = FV(1227),
      lV = FV(1832),
      fV = FV(6223),
      KV = FV(27),
      yV = FV(1475);

    function IV(VV) {
      const GV = VV.trim().toLowerCase(),
        FV = GV.lastIndexOf("@");
      return "gmail.com" !== GV.slice(FV + 1) ? GV : `${GV.slice(0,FV).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function dV(VV) {
      const GV = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(IV(VV)));
      return (0, fV.f)(new Uint8Array(GV))
    }
    class XV {
      constructor(VV, GV, FV) {
        this.firebaseSdk = VV, this.setHashedEmail = GV, this.clearHashedEmail = FV, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(VV) {
        const GV = ++this.latestUpdate,
          FV = (0, kV.h)(iV.j, VV) ? await this.emailOf(VV) : null,
          lV = null === FV ? null : await dV(FV);
        GV === this.latestUpdate && lV !== this.sentHash && (this.sentHash = lV, null === lV ? this.clearHashedEmail() : this.setHashedEmail(lV))
      }
      async emailOf(VV) {
        var GV, FV;
        const kV = null !== (GV = await (null === (FV = await this.firebaseSdk()) || void 0 === FV ? void 0 : FV.getCurrentUserEmail(VV))) && void 0 !== GV ? GV : null;
        return null === kV && console.warn(`AD: The ${VV} login has no email to hash for Venatus`), kV
      }
    }

    function MV() {
      const VV = new XV((() => lV.bloxdSdkManager.firebase()), (VV => {
          window.__VM.push(((GV, FV) => {
            FV.Instances.userIdentityManager.setUserHashedUserEmail(VV), console.log("AD: Gave Venatus the hashed email ID", VV)
          }))
        }), (() => {
          window.__VM.push(((VV, GV) => {
            GV.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        GV = GV => {
          VV.onLogin(GV.type).catch((VV => {
            console.error("AD: Failed to give Venatus the hashed email ID:", VV)
          }))
        },
        FV = yV.userContextManager.peekCurrentUserContext();
      null !== FV && GV(FV), KV.i.subscribe("userContextUpdated", GV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);