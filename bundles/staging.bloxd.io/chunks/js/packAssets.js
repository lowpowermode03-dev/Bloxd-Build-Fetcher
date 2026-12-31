export const id = 63;
export const ids = [63, 304];
export const modules = {
  40594: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      packDisplayName: () => VU,
      packModelMessage: () => bU,
      packModelSummary: () => rU,
      refusedPackModels: () => CU
    });
    var EU = aU(7002),
      cU = aU(7008);
    const XU = "DRACO",
      dU = 0,
      HU = 1,
      sU = 0,
      hU = 1,
      DU = 32768;

    function vU(UU) {
      const pU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      let aU = 0;
      const EU = () => {
          if (aU >= UU.byteLength) throw new RangeError("past the stream");
          return UU[aU++]
        },
        cU = () => {
          if (aU + 4 > UU.byteLength) throw new RangeError("past the stream");
          const EU = pU.getUint32(aU, !0);
          return aU += 4, EU
        },
        vU = () => {
          let UU = 0;
          for (let pU = 0; pU < 35; pU += 7) {
            const aU = EU();
            if (UU += (127 & aU) * 2 ** pU, 0 === (128 & aU)) return UU
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let UU = 0; UU < XU.length; UU++)
          if (EU() !== XU.charCodeAt(UU)) return null;
        const pU = EU(),
          nU = EU(),
          MU = EU(),
          KU = EU(),
          VU = EU() | EU() << 8;
        if (2 !== pU) return null;
        0 !== (VU & DU) && AU(vU, (pU => {
          if (aU + pU > UU.byteLength) throw new RangeError("past the stream");
          aU += pU
        }), EU);
        const bU = nU < 2 ? cU : vU;
        if (MU === dU) return {
          faces: 0,
          vertices: cU(),
          minor: nU
        };
        if (MU !== HU) return null;
        if (KU === sU) {
          return {
            faces: bU(),
            vertices: bU(),
            minor: nU
          }
        }
        if (KU !== hU) return null;
        EU(), nU < 2 && vU();
        const CU = vU();
        return {
          faces: vU(),
          vertices: CU,
          minor: nU
        }
      } catch {
        return null
      }
    }

    function AU(UU, pU, aU) {
      const EU = () => {
          pU(aU())
        },
        cU = () => {
          let aU = 1,
            cU = !0;
          for (; aU > 0;) {
            aU--, cU || EU(), cU = !1;
            const XU = UU();
            for (let aU = 0; aU < XU; aU++) EU(), pU(UU());
            aU += UU()
          }
        },
        XU = UU();
      for (let dU = 0; dU < XU; dU++) UU(), cU();
      cU()
    }

    function nU(UU, pU, aU) {
      var EU, cU;
      if (null === (EU = null === (cU = UU.extensionsUsed) || void 0 === cU ? void 0 : cU.includes("KHR_draco_mesh_compression")) || void 0 === EU || !EU) return null;
      for (const nU of null !== (XU = UU.meshes) && void 0 !== XU ? XU : []) {
        var XU;
        for (const EU of nU.primitives) {
          var dU, HU, sU, hU, DU, AU;
          const cU = null === (dU = EU.extensions) || void 0 === dU ? void 0 : dU.KHR_draco_mesh_compression;
          if ("object" !== typeof cU || null === cU) continue;
          const XU = null === (HU = UU.bufferViews) || void 0 === HU ? void 0 : HU[cU.bufferView];
          if (null === pU || void 0 === XU) return MU;
          const nU = null !== (sU = XU.byteOffset) && void 0 !== sU ? sU : 0,
            VU = vU(pU.subarray(nU, nU + XU.byteLength));
          if (null === VU && !aU) continue;
          const bU = null !== (hU = UU.accessors) && void 0 !== hU ? hU : [],
            CU = null === (DU = bU[EU.attributes.POSITION]) || void 0 === DU ? void 0 : DU.count,
            rU = void 0 === EU.indices ? 0 : null === (AU = bU[EU.indices]) || void 0 === AU ? void 0 : AU.count;
          if (null === VU || void 0 === CU || void 0 === rU || 3 * VU.faces !== rU || VU.vertices > CU) return MU;
          if (aU && VU.minor < 2) return KU
        }
      }
      return null
    }
    const MU = "has a Draco stream whose counts don't match its accessors",
      KU = "has a Draco stream too old to decode: export it again";

    function VU(UU) {
      var pU;
      return null !== (pU = UU.name) && void 0 !== pU ? pU : UU.fromFolderName || UU.id
    }

    function bU(UU, pU, aU) {
      return `Texture pack "${UU}": model "${pU}" was not loaded because it ${aU}. The default model is used instead.`
    }

    function CU(UU, pU, aU) {
      let {
        strictDraco: XU = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const dU = {};
      for (const [HU, sU] of Object.entries(pU)) {
        let pU;
        if (sU.startsWith("data:")) try {
          const UU = new Uint8Array((0, cU.u)(sU));
          if (pU = (0, EU.c)(UU), null === pU) {
            const {
              json: aU,
              bin: EU
            } = (0, cU.B)(UU);
            pU = nU(aU, EU, XU)
          }
        } catch {
          pU = "is not a binary glTF 2.0 file"
        } else pU = "loads data from outside the file";
        pU && (dU[HU] = pU, aU && console.warn(bU(UU, HU, pU)))
      }
      return dU
    }

    function rU(UU, pU) {
      const aU = Object.keys(pU);
      if (0 === aU.length) return null;
      if (1 === aU.length) return bU(UU, aU[0], pU[aU[0]]);
      const EU = aU.map((UU => `"${UU}" ${pU[UU]}`)).join("; ");
      return `Texture pack "${UU}": ${aU.length} models were not loaded (${EU}). The default models are used instead.`
    }
  },
  67698: (UU, pU, aU) => {
    aU.d(pU, {
      packAssets: () => fU
    });
    var EU = aU(3255),
      cU = aU(3241),
      XU = aU(6994),
      dU = aU(40594),
      HU = aU(7027),
      sU = aU(7061);

    function hU(UU, pU, aU, EU) {
      const cU = `${(0,HU.c)(UU,pU)}|sheets${aU}`;
      return EU === sU.c ? cU : `${cU}|layers${EU}`
    }
    async function DU(UU, pU, aU, EU) {
      const cU = hU(UU, pU, aU, sU.c),
        XU = hU(UU, pU, aU, EU),
        dU = await (0, HU.f)((UU => UU === cU || UU === XU));
      return null !== dU && (EU === sU.c || dU.blockAtlasWidth <= EU) ? dU : null
    }

    function vU(UU, pU, aU, EU, cU) {
      return (0, HU.k)(hU(UU, pU, EU, cU), aU)
    }
    var AU = aU(7065),
      nU = aU(6978),
      MU = aU(6963),
      KU = aU(7032);

    function VU(UU, pU, aU, EU, cU, XU) {
      return (0, KU.c)((dU => dU.WasmTextureWorker.generateRequired(UU, pU, aU, EU, cU, XU)))
    }
    var bU = aU(56627);
    const CU = 256;
    let rU = null,
      TU = null;

    function fU(UU) {
      var pU;
      let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sU.c;
      if ((null === (pU = rU) || void 0 === pU ? void 0 : pU.pack) === UU.pack && rU.maxLayerWidth === aU) return rU.assets;
      const EU = (0, bU.h)(UU.pack, (0, bU.m)(UU));
      if (null === EU || !(0, cU.h)(EU)) return Promise.resolve(null);
      const XU = WU(EU, null === UU.gameSource, aU),
        dU = {
          pack: UU.pack,
          maxLayerWidth: aU,
          assets: XU
        };
      return rU = dU, XU.catch((() => {
        rU === dU && (rU = null)
      })), XU
    }
    async function WU(UU, pU, aU) {
      var XU;
      const dU = null !== (XU = UU.textureOverrides) && void 0 !== XU ? XU : {},
        {
          id: HU,
          version: sU
        } = UU.metaData,
        hU = pU && HU !== EU.u.CUSTOM,
        AU = {};
      hU && (TU = AU);
      let KU, bU, rU = hU ? await DU(HU, sU, CU, aU) : null;
      if (null === rU) {
        const {
          blockMetadata: UU,
          getDefaultTexture: pU,
          textureNameToIndex: XU
        } = await (0, cU.n)(), DU = (0, nU.d)(UU, ((UU, aU) => ({
          url: qU(dU, pU, UU, "block" === aU ? MU.f.BLOCK : MU.f.ITEM)
        }))), fU = await VU(UU, XU, DU, HU === EU.e, aU, CU), WU = fU.assets;
        rU = {
          ...WU,
          averageColors: {}
        }, KU = fU.averageColors(), hU && (bU = KU.then((async UU => {
          null !== UU && TU === AU && await vU(HU, sU, {
            ...WU,
            averageColors: UU
          }, CU, fU.layerCap)
        })))
      }
      return lU(rU, UU, KU, bU)
    }

    function qU(UU, pU, EU, cU) {
      const XU = (0, AU.c)(UU, EU);
      if (XU) return XU;
      try {
        return pU(EU, cU).url
      } catch {
        return aU(7124)
      }
    }

    function lU(UU, pU) {
      var aU, EU;
      let cU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((HU = UU.averageColors, 0 === Object.keys(null !== HU && void 0 !== HU ? HU : {}).length ? null : UU.averageColors));
      var HU;
      let sU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
      const hU = null !== (aU = pU.textureOverrides) && void 0 !== aU ? aU : {},
        DU = null !== (EU = pU.modelOverrides) && void 0 !== EU ? EU : {},
        vU = 0 === Object.keys(DU).length ? {} : (0, dU.refusedPackModels)((0, dU.packDisplayName)(pU.metaData), DU, !0, {
          strictDraco: !0
        }),
        {
          animatedBlockTextures: nU,
          rotatedBlockTextures: MU
        } = UU,
        KU = (0, XU.e)((UU => void 0 === vU[UU] && DU[UU] || null)),
        VU = UU => {
          var pU, aU;
          return null !== (pU = null !== (aU = nU[UU]) && void 0 !== aU ? aU : MU[UU]) && void 0 !== pU ? pU : null
        };
      return {
        terrain: {
          atlasSheets: UU.blockAtlasArr,
          texture: VU
        },
        sheetPixels: [...UU.blockAtlasPixels],
        heldUntil: sU,
        sheetLayout: UU.imagesPerAtlas,
        sheetWidth: UU.blockAtlasWidth,
        armourAtlasUrl: UU.armourAtlas,
        texture: UU => {
          var pU, aU;
          return null !== (pU = null !== (aU = VU(UU)) && void 0 !== aU ? aU : (0, AU.e)(hU, UU)) && void 0 !== pU ? pU : null
        },
        model: KU,
        averageColours: cU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);