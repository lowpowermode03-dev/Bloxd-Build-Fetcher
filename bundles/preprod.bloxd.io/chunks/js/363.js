export const id = 363;
export const ids = [363];
export const modules = {
  55031: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      fetchAndDecode: () => gm,
      gunzipped: () => nm,
      moduleBuild: () => Om,
      reportDataLoadFailureLater: () => Ym
    });
    var am = Qm(451);
    const Xm = "[bloxd-wasm-client]";

    function Om(mm) {
      const xm = {
        wasm: "unknown",
        client: String(am.c)
      };
      try {
        var Qm;
        xm.wasm = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.Ye()) && void 0 !== Qm ? Qm : xm.wasm
      } catch {}
      return xm
    }
    async function nm(mm) {
      if (mm.length < 2 || 31 !== mm[0] || 139 !== mm[1]) return mm;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: xm
        } = await Qm.e(334).then((() => Qm(43068)));
        return xm(mm)
      }
      const xm = new Blob([mm]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(xm).arrayBuffer())
    }
    async function gm(mm, xm) {
      let Qm;
      try {
        Qm = await mm()
      } catch (am) {
        return {
          stage: "fetch",
          error: am
        }
      }
      try {
        return xm(Qm) ? null : {
          stage: "decode",
          error: null
        }
      } catch (am) {
        return {
          stage: "decode",
          error: am
        }
      }
    }

    function Ym(mm, xm, am, Om) {
      Promise.all([Qm.e(107), Qm.e(310), Qm.e(153), Qm.e(173)]).then((() => Qm(42237))).then((Qm => {
        let {
          reportDataLoadFailure: Xm
        } = Qm;
        Xm(mm, xm, am, Om)
      }), (xm => {
        console.warn(`${Xm} ${mm} didn't load, and the report couldn't be sent`, am.error, xm)
      }))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);