export const id = 341;
export const ids = [341];
export const modules = {
  43756: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE,
      i: () => pE
    });
    let uE = Number.NEGATIVE_INFINITY;

    function OE() {
      uE = performance.now()
    }

    function pE(EE, mE) {
      return mE - uE <= EE
    }
  },
  43720: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    const uE = {
      stop: () => uE,
      fade: () => uE,
      rate: () => uE,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => uE,
      setPannerAttr: () => uE,
      setPosition: () => uE,
      setMuffle: () => uE
    }
  },
  43759: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => CE,
      d: () => qE,
      f: () => DE
    });
    var uE = XE(7849),
      OE = XE(4218),
      pE = XE(7710);
    let lE = !1,
      UE = !1;

    function DE(EE) {
      lE = !0;
      try {
        EE()
      } finally {
        lE = !1
      }
    }

    function qE(EE, mE) {
      if (lE) return !1;
      switch (EE) {
        case uE.Z.MouseDown:
        case uE.Z.MouseUp:
        case uE.Z.TouchStart:
        case uE.Z.TouchEnd:
        case uE.Z.TouchCancel:
        case uE.Z.TouchButton:
          return !0;
        case uE.Z.KeyDown:
        case uE.Z.KeyUp:
          return 0 === (mE & OE.g.Repeat) && !(0, pE.f)(document.activeElement);
        default:
          return !1
      }
    }

    function CE(EE) {
      UE || (UE = !0, queueMicrotask((() => {
        UE = !1, EE()
      })))
    }
  },
  43861: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE
    });
    const uE = 2e3
  },
  43864: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      d: () => pE,
      g: () => OE
    });
    let uE = null;

    function OE(EE) {
      uE = EE
    }

    function pE(EE) {
      uE === EE && (uE = null)
    }

    function lE() {
      var EE;
      null === (EE = uE) || void 0 === EE || EE()
    }
  },
  43723: (EE, mE, XE) => {
    function uE(EE, mE) {
      if (!Object.prototype.hasOwnProperty.call(EE, mE)) throw new TypeError("attempted to use private field on non-instance");
      return EE
    }
    XE.d(mE, {
      d: () => uE
    })
  },
  43730: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    var uE = 0;

    function OE(EE) {
      return "__private_" + uE++ + "_" + EE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);