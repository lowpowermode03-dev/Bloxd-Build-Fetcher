export const id = 361;
export const ids = [361];
export const modules = {
  55206: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      fetchAndDecode: () => vh,
      gunzipped: () => Oh,
      moduleBuild: () => kh,
      reportDataLoadFailureLater: () => Zh
    });
    var xh = Bh(423);
    const Vh = "[bloxd-wasm-client]";

    function kh(hh) {
      const bh = {
        wasm: "unknown",
        client: String(xh.c)
      };
      try {
        var Bh;
        bh.wasm = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.nT()) && void 0 !== Bh ? Bh : bh.wasm
      } catch {}
      return bh
    }
    async function Oh(hh) {
      if (hh.length < 2 || 31 !== hh[0] || 139 !== hh[1]) return hh;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: bh
        } = await Bh.e(332).then((() => Bh(43112)));
        return bh(hh)
      }
      const bh = new Blob([hh]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(bh).arrayBuffer())
    }
    async function vh(hh, bh) {
      let Bh;
      try {
        Bh = await hh()
      } catch (xh) {
        return {
          stage: "fetch",
          error: xh
        }
      }
      try {
        return bh(Bh) ? null : {
          stage: "decode",
          error: null
        }
      } catch (xh) {
        return {
          stage: "decode",
          error: xh
        }
      }
    }

    function Zh(hh, bh, xh, kh) {
      Promise.all([Bh.e(106), Bh.e(308), Bh.e(152), Bh.e(172)]).then((() => Bh(42302))).then((Bh => {
        let {
          reportDataLoadFailure: Vh
        } = Bh;
        Vh(hh, bh, xh, kh)
      }), (bh => {
        console.warn(`${Vh} ${hh} didn't load, and the report couldn't be sent`, xh.error, bh)
      }))
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);