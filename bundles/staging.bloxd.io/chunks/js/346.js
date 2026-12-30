export const id = 346;
export const ids = [346];
export const modules = {
  44421: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      VenatusHashedEmailId: () => Hw,
      hashEmailForVenatus: () => Cw,
      normaliseEmailForVenatus: () => Sw,
      startVenatusHashedEmailId: () => bw
    });
    var sw = xw(1123),
      Kw = xw(1232),
      ow = xw(1838),
      vw = xw(6768),
      Ow = xw(17),
      Ww = xw(1481);

    function Sw(ww) {
      const dw = ww.trim().toLowerCase(),
        xw = dw.lastIndexOf("@");
      return "gmail.com" !== dw.slice(xw + 1) ? dw : `${dw.slice(0,xw).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function Cw(ww) {
      const dw = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Sw(ww)));
      return (0, vw.h)(new Uint8Array(dw))
    }
    class Hw {
      constructor(ww, dw, xw) {
        this.firebaseSdk = ww, this.setHashedEmail = dw, this.clearHashedEmail = xw, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(ww) {
        const dw = ++this.latestUpdate,
          xw = (0, sw.i)(Kw.o, ww) ? await this.emailOf(ww) : null,
          ow = null === xw ? null : await Cw(xw);
        dw === this.latestUpdate && ow !== this.sentHash && (this.sentHash = ow, null === ow ? this.clearHashedEmail() : this.setHashedEmail(ow))
      }
      async emailOf(ww) {
        var dw, xw;
        const sw = null !== (dw = await (null === (xw = await this.firebaseSdk()) || void 0 === xw ? void 0 : xw.getCurrentUserEmail(ww))) && void 0 !== dw ? dw : null;
        return null === sw && console.warn(`AD: The ${ww} login has no email to hash for Venatus`), sw
      }
    }

    function bw() {
      const ww = new Hw((() => ow.bloxdSdkManager.firebase()), (ww => {
          window.__VM.push(((dw, xw) => {
            xw.Instances.userIdentityManager.setUserHashedUserEmail(ww), console.log("AD: Gave Venatus the hashed email ID", ww)
          }))
        }), (() => {
          window.__VM.push(((ww, dw) => {
            dw.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        dw = dw => {
          ww.onLogin(dw.type).catch((ww => {
            console.error("AD: Failed to give Venatus the hashed email ID:", ww)
          }))
        },
        xw = Ww.userContextManager.peekCurrentUserContext();
      null !== xw && dw(xw), Ow.m.subscribe("userContextUpdated", dw)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);