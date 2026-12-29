export const id = 80;
export const ids = [80];
export const modules = {
  40007: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      announceStoredTexturePack: () => Vh.e,
      takeOneShotTexturePack: () => xh.g
    });
    var xh = Bh(40010),
      Vh = Bh(40017)
  },
  40017: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      h: () => kh
    });
    var xh = Bh(6768);

    function Vh() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const hh = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const bh = new BroadcastChannel(xh.n);
        bh.postMessage({
          stored: hh
        }), bh.close()
      } catch {
        return null
      }
      return hh
    }

    function kh(hh) {
      const bh = "object" === typeof hh && null !== hh ? hh.stored : null;
      return "string" === typeof bh ? bh : null
    }
  },
  40010: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh,
      e: () => Vh,
      g: () => kh
    });
    var xh = Bh(6768);
    async function Vh(hh, bh, Bh) {
      let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const kh = Oh(await hh.getItem(xh.h, bh));
      if (null === kh || Vh()) return null;
      const vh = await hh.getItem(xh.l, bh);
      return Vh() ? null : (await async function(hh) {
        await Promise.all([hh.removeItem(xh.h), hh.removeItem(xh.l)])
      }(hh).catch(Bh), {
        pack: kh,
        source: "string" === typeof vh ? vh : null
      })
    }

    function kh(hh) {
      return (0, xh.w)() ? Promise.resolve(null) : Vh(hh, !1, (hh => {
        console.error("Error removing temporary texture pack: ", hh)
      }), xh.w)
    }

    function Oh(hh) {
      if ("object" !== typeof hh || null === hh) return null;
      const bh = hh.metaData;
      return "object" !== typeof bh || null === bh || "string" !== typeof bh.id ? null : hh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);