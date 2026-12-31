export const id = 52;
export const ids = [52];
export const modules = {
  66550: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      MADE_ON_ASK_PER_FRAME: () => XU,
      PacedItemSprites: () => dU,
      SLICE_MS: () => cU
    });
    var EU = aU(979);
    const cU = 4,
      XU = 8;
    class dU {
      constructor(UU) {
        this.sheet = UU, this.cancelIdle = null, this.madeThisFrame = 0
      }
      url(UU) {
        const pU = this.sheet.made(UU);
        if (null !== pU || this.madeThisFrame >= XU) return pU;
        const aU = this.sheet.make(UU);
        return null !== aU && (0 === this.madeThisFrame && requestAnimationFrame((() => {
          this.madeThisFrame = 0
        })), this.madeThisFrame++), aU
      }
      resume() {
        this.cancelIdle ??= (0, EU.i)((UU => {
          this.cancelIdle = null;
          const pU = !0 === UU.didTimeout ? cU : Math.min(cU, UU.timeRemaining()),
            aU = performance.now();
          let EU;
          do {
            EU = this.sheet.makeNext()
          } while (EU && performance.now() - aU < pU);
          EU && this.resume()
        }), {
          timeoutMs: 500
        })
      }
      pause() {
        var UU;
        null === (UU = this.cancelIdle) || void 0 === UU || UU.call(this), this.cancelIdle = null
      }
    }
  },
  66544: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      readItemSpriteSheet: () => hU
    });
    const EU = [137, 80, 78, 71, 13, 10, 26, 10],
      cU = Uint32Array.from({
        length: 256
      }, ((UU, pU) => {
        let aU = pU;
        for (let EU = 0; EU < 8; EU++) aU = 1 & aU ? 3988292384 ^ aU >>> 1 : aU >>> 1;
        return aU
      }));

    function XU(UU) {
      return [UU >>> 24, UU >>> 16 & 255, UU >>> 8 & 255, 255 & UU]
    }

    function dU(UU, pU, aU) {
      UU.push(...XU(aU.length));
      const EU = UU.length;
      for (let cU = 0; cU < pU.length; cU++) UU.push(pU.charCodeAt(cU));
      for (const cU of aU) UU.push(cU);
      let dU = 4294967295;
      for (let XU = EU; XU < UU.length; XU++) dU = cU[255 & (dU ^ UU[XU])] ^ dU >>> 8;
      UU.push(...XU((4294967295 ^ dU) >>> 0))
    }

    function HU(UU) {
      let pU = 1,
        aU = 0;
      for (const cU of UU) pU = (pU + cU) % 65521, aU = (aU + pU) % 65521;
      const {
        length: EU
      } = UU;
      return [120, 1, 1, 255 & EU, EU >>> 8, 255 & ~EU, ~EU >>> 8 & 255, ...UU, ...XU((aU << 16 | pU) >>> 0)]
    }

    function sU(UU, pU) {
      let {
        width: aU,
        height: cU,
        colours: sU,
        srgb: hU,
        paletteAt: DU,
        pixelsAt: vU
      } = pU;
      const AU = [...EU];
      dU(AU, "IHDR", [...XU(aU), ...XU(cU), 8, 3, 0, 0, 0]), hU && dU(AU, "sRGB", [0]);
      const nU = [],
        MU = [];
      for (let EU = DU; EU < DU + 4 * sU; EU += 4) nU.push(UU[EU], UU[EU + 1], UU[EU + 2]), 255 !== UU[EU + 3] && MU.push(UU[EU + 3]);
      dU(AU, "PLTE", nU), MU.length > 0 && dU(AU, "tRNS", MU);
      const KU = [];
      for (let EU = 0; EU < cU; EU++) {
        KU.push(0);
        for (let pU = 0; pU < aU; pU++) KU.push(UU[vU + EU * aU + pU])
      }
      return dU(AU, "IDAT", HU(KU)), dU(AU, "IEND", []), AU
    }

    function hU(UU) {
      const pU = 4 + new DataView(UU.buffer, UU.byteOffset).getUint32(0, !0),
        aU = (new TextDecoder).decode(UU.subarray(4, pU)).split("\n"),
        EU = new Map;
      let cU = pU + 4 * aU.length;
      for (const [sU, vU] of aU.entries()) {
        const [aU, XU, dU, HU] = UU.subarray(pU + 4 * sU);
        EU.set(vU, {
          width: aU,
          height: XU,
          colours: dU + 1,
          srgb: 1 === HU,
          paletteAt: cU,
          pixelsAt: 0
        }), cU += 4 * (dU + 1)
      }
      let XU = cU;
      for (const sU of EU.values()) sU.pixelsAt = XU, XU += sU.width * sU.height;
      if (XU !== UU.length) throw new Error(`the sheet's sprites end at ${XU} of its ${UU.length} bytes`);
      const dU = new Map;
      let HU = UU;
      const hU = UU => {
          const pU = EU.get(UU);
          var aU;
          if (void 0 === pU || null === HU) return null !== (aU = dU.get(UU)) && void 0 !== aU ? aU : null;
          const cU = `data:image/png;base64,${btoa(String.fromCharCode(...sU(HU,pU)))}`;
          return dU.set(UU, cU), EU.delete(UU), 0 === EU.size && (HU = null), cU
        },
        DU = EU.keys();
      return {
        made: UU => {
          var pU;
          return null !== (pU = dU.get(UU)) && void 0 !== pU ? pU : null
        },
        make: hU,
        makeNext: () => {
          const UU = DU.next();
          return !0 !== UU.done && hU(UU.value), EU.size > 0
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);