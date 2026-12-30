export const id = 80;
export const ids = [80];
export const modules = {
  40135: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      announceStoredTexturePack: () => Kw.c,
      takeOneShotTexturePack: () => sw.f
    });
    var sw = xw(40144),
      Kw = xw(40148)
  },
  40148: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => ow
    });
    var sw = xw(6828);

    function Kw() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ww = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const dw = new BroadcastChannel(sw.j);
        dw.postMessage({
          stored: ww
        }), dw.close()
      } catch {
        return null
      }
      return ww
    }

    function ow(ww) {
      const dw = "object" === typeof ww && null !== ww ? ww.stored : null;
      return "string" === typeof dw ? dw : null
    }
  },
  40144: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      e: () => Kw,
      f: () => ow
    });
    var sw = xw(6828);
    async function Kw(ww, dw, xw) {
      let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const ow = vw(await ww.getItem(sw.e, dw));
      if (null === ow || Kw()) return null;
      const Ow = await ww.getItem(sw.i, dw);
      return Kw() ? null : (await async function(ww) {
        await Promise.all([ww.removeItem(sw.e), ww.removeItem(sw.i)])
      }(ww).catch(xw), {
        pack: ow,
        source: "string" === typeof Ow ? Ow : null
      })
    }

    function ow(ww) {
      return (0, sw.p)() ? Promise.resolve(null) : Kw(ww, !1, (ww => {
        console.error("Error removing temporary texture pack: ", ww)
      }), sw.p)
    }

    function vw(ww) {
      if ("object" !== typeof ww || null === ww) return null;
      const dw = ww.metaData;
      return "object" !== typeof dw || null === dw || "string" !== typeof dw.id ? null : ww
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);