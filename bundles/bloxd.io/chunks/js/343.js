export const id = 343;
export const ids = [343];
export const modules = {
  43909: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      VenatusHashedEmailId: () => Si,
      hashEmailForVenatus: () => vi,
      normaliseEmailForVenatus: () => Ii,
      startVenatusHashedEmailId: () => Pi
    });
    var ei = Ui(1073),
      Ri = Ui(1182),
      Wi = Ui(1755),
      mi = Ui(6521),
      li = Ui(31),
      Gi = Ui(1399);

    function Ii(ii) {
      const ui = ii.trim().toLowerCase(),
        Ui = ui.lastIndexOf("@");
      return "gmail.com" !== ui.slice(Ui + 1) ? ui : `${ui.slice(0,Ui).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function vi(ii) {
      const ui = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Ii(ii)));
      return (0, mi.g)(new Uint8Array(ui))
    }
    class Si {
      constructor(ii, ui, Ui) {
        this.firebaseSdk = ii, this.setHashedEmail = ui, this.clearHashedEmail = Ui, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(ii) {
        const ui = ++this.latestUpdate,
          Ui = (0, ei.j)(Ri.n, ii) ? await this.emailOf(ii) : null,
          Wi = null === Ui ? null : await vi(Ui);
        ui === this.latestUpdate && Wi !== this.sentHash && (this.sentHash = Wi, null === Wi ? this.clearHashedEmail() : this.setHashedEmail(Wi))
      }
      async emailOf(ii) {
        var ui, Ui;
        const ei = null !== (ui = await (null === (Ui = await this.firebaseSdk()) || void 0 === Ui ? void 0 : Ui.getCurrentUserEmail(ii))) && void 0 !== ui ? ui : null;
        return null === ei && console.warn(`AD: The ${ii} login has no email to hash for Venatus`), ei
      }
    }

    function Pi() {
      const ii = new Si((() => Wi.bloxdSdkManager.firebase()), (ii => {
          window.__VM.push(((ui, Ui) => {
            Ui.Instances.userIdentityManager.setUserHashedUserEmail(ii), console.log("AD: Gave Venatus the hashed email ID", ii)
          }))
        }), (() => {
          window.__VM.push(((ii, ui) => {
            ui.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        ui = ui => {
          ii.onLogin(ui.type).catch((ii => {
            console.error("AD: Failed to give Venatus the hashed email ID:", ii)
          }))
        },
        Ui = Gi.userContextManager.peekCurrentUserContext();
      null !== Ui && ui(Ui), li.h.subscribe("userContextUpdated", ui)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);