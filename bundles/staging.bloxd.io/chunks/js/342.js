export const id = 342;
export const ids = [342];
export const modules = {
  43963: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      VenatusHashedEmailId: () => jk,
      hashEmailForVenatus: () => Zk,
      normaliseEmailForVenatus: () => dk,
      startVenatusHashedEmailId: () => Mk
    });
    var Qk = Gk(1055),
      hk = Gk(1143),
      ck = Gk(1707),
      xk = Gk(6213),
      Hk = Gk(27),
      Jk = Gk(1362);

    function dk(kk) {
      const mk = kk.trim().toLowerCase(),
        Gk = mk.lastIndexOf("@");
      return "gmail.com" !== mk.slice(Gk + 1) ? mk : `${mk.slice(0,Gk).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function Zk(kk) {
      const mk = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(dk(kk)));
      return (0, xk.j)(new Uint8Array(mk))
    }
    class jk {
      constructor(kk, mk, Gk) {
        this.firebaseSdk = kk, this.setHashedEmail = mk, this.clearHashedEmail = Gk, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(kk) {
        const mk = ++this.latestUpdate,
          Gk = (0, Qk.k)(hk.p, kk) ? await this.emailOf(kk) : null,
          ck = null === Gk ? null : await Zk(Gk);
        mk === this.latestUpdate && ck !== this.sentHash && (this.sentHash = ck, null === ck ? this.clearHashedEmail() : this.setHashedEmail(ck))
      }
      async emailOf(kk) {
        var mk, Gk;
        const Qk = null !== (mk = await (null === (Gk = await this.firebaseSdk()) || void 0 === Gk ? void 0 : Gk.getCurrentUserEmail(kk))) && void 0 !== mk ? mk : null;
        return null === Qk && console.warn(`AD: The ${kk} login has no email to hash for Venatus`), Qk
      }
    }

    function Mk() {
      const kk = new jk((() => ck.bloxdSdkManager.firebase()), (kk => {
          window.__VM.push(((mk, Gk) => {
            Gk.Instances.userIdentityManager.setUserHashedUserEmail(kk), console.log("AD: Gave Venatus the hashed email ID", kk)
          }))
        }), (() => {
          window.__VM.push(((kk, mk) => {
            mk.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        mk = mk => {
          kk.onLogin(mk.type).catch((kk => {
            console.error("AD: Failed to give Venatus the hashed email ID:", kk)
          }))
        },
        Gk = Jk.userContextManager.peekCurrentUserContext();
      null !== Gk && mk(Gk), Hk.l.subscribe("userContextUpdated", mk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);