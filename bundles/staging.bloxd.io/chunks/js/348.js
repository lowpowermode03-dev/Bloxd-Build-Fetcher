export const id = 348;
export const ids = [348];
export const modules = {
  44728: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      VenatusHashedEmailId: () => uD,
      hashEmailForVenatus: () => ID,
      normaliseEmailForVenatus: () => sD,
      startVenatusHashedEmailId: () => yD
    });
    var cD = aD(1067),
      mD = aD(1222),
      kD = aD(1803),
      TD = aD(6888),
      vD = aD(28),
      nD = aD(1456);

    function sD(DD) {
      const ED = DD.trim().toLowerCase(),
        aD = ED.lastIndexOf("@");
      return "gmail.com" !== ED.slice(aD + 1) ? ED : `${ED.slice(0,aD).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function ID(DD) {
      const ED = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(sD(DD)));
      return (0, TD.g)(new Uint8Array(ED))
    }
    class uD {
      constructor(DD, ED, aD) {
        this.firebaseSdk = DD, this.setHashedEmail = ED, this.clearHashedEmail = aD, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(DD) {
        const ED = ++this.latestUpdate,
          aD = (0, cD.f)(mD.p, DD) ? await this.emailOf(DD) : null,
          kD = null === aD ? null : await ID(aD);
        ED === this.latestUpdate && kD !== this.sentHash && (this.sentHash = kD, null === kD ? this.clearHashedEmail() : this.setHashedEmail(kD))
      }
      async emailOf(DD) {
        var ED, aD;
        const cD = null !== (ED = await (null === (aD = await this.firebaseSdk()) || void 0 === aD ? void 0 : aD.getCurrentUserEmail(DD))) && void 0 !== ED ? ED : null;
        return null === cD && console.warn(`AD: The ${DD} login has no email to hash for Venatus`), cD
      }
    }

    function yD() {
      const DD = new uD((() => kD.bloxdSdkManager.firebase()), (DD => {
          window.__VM.push(((ED, aD) => {
            aD.Instances.userIdentityManager.setUserHashedUserEmail(DD), console.log("AD: Gave Venatus the hashed email ID", DD)
          }))
        }), (() => {
          window.__VM.push(((DD, ED) => {
            ED.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        ED = ED => {
          DD.onLogin(ED.type).catch((DD => {
            console.error("AD: Failed to give Venatus the hashed email ID:", DD)
          }))
        },
        aD = nD.userContextManager.peekCurrentUserContext();
      null !== aD && ED(aD), vD.l.subscribe("userContextUpdated", ED)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);