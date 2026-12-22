export const id = 342;
export const ids = [342];
export const modules = {
  44035: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      VenatusHashedEmailId: () => rF,
      hashEmailForVenatus: () => NF,
      normaliseEmailForVenatus: () => HF,
      startVenatusHashedEmailId: () => AF
    });
    var EF = yF(1005),
      VF = yF(1121),
      UF = yF(1750),
      ZF = yF(6214),
      pF = yF(22),
      uF = yF(1379);

    function HF(FF) {
      const LF = FF.trim().toLowerCase(),
        yF = LF.lastIndexOf("@");
      return "gmail.com" !== LF.slice(yF + 1) ? LF : `${LF.slice(0,yF).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function NF(FF) {
      const LF = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(HF(FF)));
      return (0, ZF.i)(new Uint8Array(LF))
    }
    class rF {
      constructor(FF, LF, yF) {
        this.firebaseSdk = FF, this.setHashedEmail = LF, this.clearHashedEmail = yF, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(FF) {
        const LF = ++this.latestUpdate,
          yF = (0, EF.f)(VF.o, FF) ? await this.emailOf(FF) : null,
          UF = null === yF ? null : await NF(yF);
        LF === this.latestUpdate && UF !== this.sentHash && (this.sentHash = UF, null === UF ? this.clearHashedEmail() : this.setHashedEmail(UF))
      }
      async emailOf(FF) {
        var LF, yF;
        const EF = null !== (LF = await (null === (yF = await this.firebaseSdk()) || void 0 === yF ? void 0 : yF.getCurrentUserEmail(FF))) && void 0 !== LF ? LF : null;
        return null === EF && console.warn(`AD: The ${FF} login has no email to hash for Venatus`), EF
      }
    }

    function AF() {
      const FF = new rF((() => UF.bloxdSdkManager.firebase()), (FF => {
          window.__VM.push(((LF, yF) => {
            yF.Instances.userIdentityManager.setUserHashedUserEmail(FF), console.log("AD: Gave Venatus the hashed email ID", FF)
          }))
        }), (() => {
          window.__VM.push(((FF, LF) => {
            LF.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        LF = LF => {
          FF.onLogin(LF.type).catch((FF => {
            console.error("AD: Failed to give Venatus the hashed email ID:", FF)
          }))
        },
        yF = uF.userContextManager.peekCurrentUserContext();
      null !== yF && LF(yF), pF.j.subscribe("userContextUpdated", LF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);