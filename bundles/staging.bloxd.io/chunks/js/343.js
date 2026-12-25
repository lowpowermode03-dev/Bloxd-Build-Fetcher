export const id = 343;
export const ids = [343];
export const modules = {
  43967: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      VenatusHashedEmailId: () => xt,
      hashEmailForVenatus: () => dt,
      normaliseEmailForVenatus: () => Dt,
      startVenatusHashedEmailId: () => nt
    });
    var kt = Bt(1057),
      St = Bt(1156),
      Nt = Bt(1745),
      gt = Bt(6360),
      Lt = Bt(19),
      Yt = Bt(1375);

    function Dt(tt) {
      const rt = tt.trim().toLowerCase(),
        Bt = rt.lastIndexOf("@");
      return "gmail.com" !== rt.slice(Bt + 1) ? rt : `${rt.slice(0,Bt).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function dt(tt) {
      const rt = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Dt(tt)));
      return (0, gt.k)(new Uint8Array(rt))
    }
    class xt {
      constructor(tt, rt, Bt) {
        this.firebaseSdk = tt, this.setHashedEmail = rt, this.clearHashedEmail = Bt, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(tt) {
        const rt = ++this.latestUpdate,
          Bt = (0, kt.j)(St.p, tt) ? await this.emailOf(tt) : null,
          Nt = null === Bt ? null : await dt(Bt);
        rt === this.latestUpdate && Nt !== this.sentHash && (this.sentHash = Nt, null === Nt ? this.clearHashedEmail() : this.setHashedEmail(Nt))
      }
      async emailOf(tt) {
        var rt, Bt;
        const kt = null !== (rt = await (null === (Bt = await this.firebaseSdk()) || void 0 === Bt ? void 0 : Bt.getCurrentUserEmail(tt))) && void 0 !== rt ? rt : null;
        return null === kt && console.warn(`AD: The ${tt} login has no email to hash for Venatus`), kt
      }
    }

    function nt() {
      const tt = new xt((() => Nt.bloxdSdkManager.firebase()), (tt => {
          window.__VM.push(((rt, Bt) => {
            Bt.Instances.userIdentityManager.setUserHashedUserEmail(tt), console.log("AD: Gave Venatus the hashed email ID", tt)
          }))
        }), (() => {
          window.__VM.push(((tt, rt) => {
            rt.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        rt = rt => {
          tt.onLogin(rt.type).catch((tt => {
            console.error("AD: Failed to give Venatus the hashed email ID:", tt)
          }))
        },
        Bt = Yt.userContextManager.peekCurrentUserContext();
      null !== Bt && rt(Bt), Lt.g.subscribe("userContextUpdated", rt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);