export const id = 346;
export const ids = [346];
export const modules = {
  44371: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      VenatusHashedEmailId: () => oh,
      hashEmailForVenatus: () => nh,
      normaliseEmailForVenatus: () => Rh,
      startVenatusHashedEmailId: () => Wh
    });
    var xh = Bh(1046),
      Vh = Bh(1167),
      kh = Bh(1738),
      Oh = Bh(6715),
      vh = Bh(23),
      Zh = Bh(1391);

    function Rh(hh) {
      const bh = hh.trim().toLowerCase(),
        Bh = bh.lastIndexOf("@");
      return "gmail.com" !== bh.slice(Bh + 1) ? bh : `${bh.slice(0,Bh).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function nh(hh) {
      const bh = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Rh(hh)));
      return (0, Oh.e)(new Uint8Array(bh))
    }
    class oh {
      constructor(hh, bh, Bh) {
        this.firebaseSdk = hh, this.setHashedEmail = bh, this.clearHashedEmail = Bh, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(hh) {
        const bh = ++this.latestUpdate,
          Bh = (0, xh.h)(Vh.h, hh) ? await this.emailOf(hh) : null,
          kh = null === Bh ? null : await nh(Bh);
        bh === this.latestUpdate && kh !== this.sentHash && (this.sentHash = kh, null === kh ? this.clearHashedEmail() : this.setHashedEmail(kh))
      }
      async emailOf(hh) {
        var bh, Bh;
        const xh = null !== (bh = await (null === (Bh = await this.firebaseSdk()) || void 0 === Bh ? void 0 : Bh.getCurrentUserEmail(hh))) && void 0 !== bh ? bh : null;
        return null === xh && console.warn(`AD: The ${hh} login has no email to hash for Venatus`), xh
      }
    }

    function Wh() {
      const hh = new oh((() => kh.bloxdSdkManager.firebase()), (hh => {
          window.__VM.push(((bh, Bh) => {
            Bh.Instances.userIdentityManager.setUserHashedUserEmail(hh), console.log("AD: Gave Venatus the hashed email ID", hh)
          }))
        }), (() => {
          window.__VM.push(((hh, bh) => {
            bh.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        bh = bh => {
          hh.onLogin(bh.type).catch((hh => {
            console.error("AD: Failed to give Venatus the hashed email ID:", hh)
          }))
        },
        Bh = Zh.userContextManager.peekCurrentUserContext();
      null !== Bh && bh(Bh), vh.i.subscribe("userContextUpdated", bh)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);