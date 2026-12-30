export const id = 361;
export const ids = [361];
export const modules = {
  55333: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      fetchAndDecode: () => Bm,
      gunzipped: () => Dm,
      moduleBuild: () => Am,
      reportDataLoadFailureLater: () => Pm
    });
    var dm = Um(478);
    const xm = "[bloxd-wasm-client]";

    function Am(mm) {
      const Hm = {
        wasm: "unknown",
        client: String(dm.d)
      };
      try {
        var Um;
        Hm.wasm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.Ha()) && void 0 !== Um ? Um : Hm.wasm
      } catch {}
      return Hm
    }
    async function Dm(mm) {
      if (mm.length < 2 || 31 !== mm[0] || 139 !== mm[1]) return mm;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Hm
        } = await Um.e(332).then((() => Um(43448)));
        return Hm(mm)
      }
      const Hm = new Blob([mm]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Hm).arrayBuffer())
    }
    async function Bm(mm, Hm) {
      let Um;
      try {
        Um = await mm()
      } catch (dm) {
        return {
          stage: "fetch",
          error: dm
        }
      }
      try {
        return Hm(Um) ? null : {
          stage: "decode",
          error: null
        }
      } catch (dm) {
        return {
          stage: "decode",
          error: dm
        }
      }
    }

    function Pm(mm, Hm, dm, Am) {
      Promise.all([Um.e(106), Um.e(308), Um.e(152), Um.e(172)]).then((() => Um(42636))).then((Um => {
        let {
          reportDataLoadFailure: xm
        } = Um;
        xm(mm, Hm, dm, Am)
      }), (Hm => {
        console.warn(`${xm} ${mm} didn't load, and the report couldn't be sent`, dm.error, Hm)
      }))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);