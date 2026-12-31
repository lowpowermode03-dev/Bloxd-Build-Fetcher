export const id = 102;
export const ids = [102];
export const modules = {
  10616: (UU, pU) => {
    pU.e = function(UU) {
      for (var pU = [], aU = 0; aU < UU.length; aU++) {
        var EU = UU[aU];
        if (2 !== EU.length || 3 !== EU[0].length || 3 !== EU[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
        for (var cU = 0; cU < 3; cU++) {
          var XU = EU[0][cU],
            dU = EU[1][cU];
          if (!Number.isInteger(XU) || !Number.isInteger(dU) || XU < 0 || dU > 8 || XU >= dU) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
          pU[6 * aU + cU] = XU / 8, pU[6 * aU + cU + 3] = dU / 8
        }
      }
      return pU
    }
  },
  10683: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => MU,
      E: () => hU,
      G: () => AU,
      e: () => EU,
      f: () => cU,
      g: () => VU,
      h: () => sU,
      k: () => bU,
      n: () => HU,
      o: () => dU,
      r: () => XU,
      u: () => nU,
      w: () => KU
    });
    const EU = 56 == aU.j ? ["Conveyor Belt", "Splitter", "Sorting Gate", "Belt Loader", "Fast Belt", "Belt Lift", "Belt Drop", "Belt Tunnel", "Express Belt", "Fast Loader"] : null,
      cU = .002,
      XU = 2,
      dU = 3,
      HU = .5,
      sU = 200;

    function hU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cU;
      return Math.max(0, Math.min((aU - UU) * EU, pU))
    }

    function DU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cU;
      const XU = [];
      let dU = pU;
      for (const cU of UU) {
        const UU = hU(cU.at, dU, aU, EU);
        XU.push(UU), dU = UU - HU
      }
      return XU
    }

    function vU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cU;
      return 0 === UU.length ? 1 / 0 : UU[0].at + pU / aU
    }

    function AU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cU,
        XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const dU = DU(UU, pU, aU, EU),
        [HU] = UU.splice(XU, 1);
      return dU.splice(XU, 1), UU.forEach(((UU, pU) => {
        UU.at = aU - dU[pU] / EU
      })), HU
    }

    function nU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cU;
      for (let cU = vU(UU, pU, EU); cU <= aU; cU = vU(UU, pU, EU)) {
        const aU = AU(UU, pU, cU, EU);
        aU.at = cU, UU.push(aU)
      }
    }

    function MU(UU, pU, aU) {
      return {
        name: UU,
        at: aU - pU / (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cU)
      }
    }

    function KU(UU, pU, aU, EU, XU) {
      let dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : cU;
      const HU = DU(UU, pU, XU, dU);
      let sU = 0;
      UU.forEach(((UU, pU) => {
        UU.at = XU - HU[pU] / dU, HU[pU] > EU && (sU = pU + 1)
      })), aU.at = XU - EU / dU, UU.splice(sU, 0, aU)
    }
    const VU = "baf2BeltLines",
      bU = "baf2BeltMoves"
  },
  10689: (UU, pU, aU) => {
    aU.d(pU, {
      $: () => CU,
      A: () => AU,
      C: () => vU,
      E: () => nU,
      I: () => dU,
      L: () => fU,
      M: () => qU,
      P: () => TU,
      S: () => rU,
      T: () => hU,
      X: () => VU,
      ab: () => sU,
      b: () => cU,
      d: () => DU,
      e: () => XU,
      g: () => WU,
      j: () => KU,
      m: () => FU,
      q: () => PU,
      s: () => lU,
      w: () => RU
    });
    var EU = aU(455);
    const cU = {
        "Belt Lift": 1,
        "Belt Drop": -1
      },
      XU = "Belt Tunnel",
      dU = 5,
      HU = "|exit";

    function sU(UU, pU) {
      return pU ? `${XU}|meta|rot${UU}${HU}` : 1 === UU ? XU : `${XU}|meta|rot${UU}`
    }

    function hU(UU) {
      return UU.endsWith(HU) && UU.startsWith(`${XU}|`)
    }
    const DU = [
        [0, -1],
        [-1, 0],
        [0, 1],
        [1, 0]
      ],
      vU = "Splitter",
      AU = "Sorting Gate",
      nU = {
        leftRight: "",
        leftFront: "|leftFront",
        frontRight: "|frontRight"
      },
      MU = {
        leftRight: ["right", "left"],
        leftFront: ["left", "front"],
        frontRight: ["front", "right"]
      },
      KU = "|right";

    function VU(UU) {
      return UU.split("|")[0] !== vU ? null : UU.endsWith(nU.leftFront) ? "leftFront" : UU.endsWith(nU.frontRight) ? "frontRight" : "leftRight"
    }

    function bU(UU) {
      const pU = VU(UU);
      return null === pU ? [] : MU[pU]
    }

    function CU(UU, pU, aU) {
      return bU(UU).map((UU => "right" === UU ? [aU, -pU] : "left" === UU ? [-aU, pU] : [pU, aU]))
    }

    function rU(UU) {
      return UU.split("|")[0] === AU && UU.endsWith(KU)
    }

    function TU(UU, pU, aU) {
      return rU(UU) ? [aU, -pU] : [-aU, pU]
    }
    const fU = 56 == aU.j ? ["Conveyor Belt", "Fast Belt", "Express Belt"] : null,
      WU = ["turnLeft", "turnRight"];

    function qU(UU, pU, aU) {
      return null !== aU ? `${UU}|meta|rot${pU}|${aU}` : 1 === pU ? UU : `${UU}|meta|rot${pU}`
    }
    const lU = 56 == aU.j ? ["Burner Drill", "Crusher", "Smelter", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Centrifuge", "Synthesizer", "Mob Farm"] : null,
      RU = 192,
      FU = 7 * EU.w,
      PU = 4 * EU.w
  },
  10654: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU
    });
    const EU = {
      1: [1, 0],
      2: [0, -1],
      3: [-1, 0],
      4: [0, 1]
    }
  },
  10610: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => vp,
      g: () => cp,
      i: () => Dp,
      l: () => Hp,
      n: () => hp,
      p: () => Hp,
      s: () => dp,
      v: () => Xp
    });
    var EU = aU(10616);
    if (56 == aU.j) var cU = aU(139);
    var XU = aU(10625),
      dU = aU(10699);
    var HU = aU(10706);
    const sU = [12, 14, 16, 18, 20, 22, 24, 26, 28, 30],
      hU = [32, 34, 36, 38, 40, 42, 44],
      DU = "Dash Road",
      vU = "Dash Lane Line",
      AU = "Dash Centre Line";

    function nU(UU) {
      return `${DU} ${UU}`
    }

    function MU(UU) {
      return `${vU} ${UU}`
    }

    function KU(UU) {
      return `${AU} ${UU}`
    }

    function VU(UU, pU, aU) {
      return {
        displayName: UU,
        ttb: 5e11,
        textureInfo: pU,
        harvestType: "rock",
        drops: null,
        showInCreativeInven: !1,
        soundType: {
          break: "glass",
          place: "glass"
        },
        surfaceVelocity: [0, 0, aU]
      }
    }
    var bU = aU(10713),
      CU = aU(10720),
      rU = aU(10728),
      TU = aU(10736),
      fU = aU(10639),
      WU = aU(6985),
      qU = aU(10744),
      lU = aU(153),
      RU = aU(10695),
      FU = aU(10663),
      PU = aU(447),
      IU = aU(4812),
      ZU = aU(10635),
      xU = aU(10677),
      zU = aU(7017);
    if (56 == aU.j) var BU = aU(10752);
    const uU = ["Maple", "Pine", "Plum", "Cedar", "Aspen", "Jungle", "Palm", "Pear", "Cherry", "Spectral", "Mango"],
      YU = uU.map((UU => ({
        wood: UU,
        block: "Maple" === UU ? "Showcase" : `${UU} Item Pedestal`
      })));
    new Set(YU.map((UU => {
      let {
        block: pU
      } = UU;
      return pU
    })));
    const NU = ["Red", "Green", "Blue", "Yellow"].map((UU => `${UU} Present`));
    new Set(NU);
    const LU = {
      ttb: 200,
      harvestType: "cuttable",
      soundType: {
        break: "cloth",
        place: "cloth"
      },
      itemTexture: "slime_trail",
      solid: !1,
      model: "rotatable",
      modelScale: 8,
      customModelInfo: {
        yOffset: -.5,
        unlit: !0,
        yRotOffset: -Math.PI / 2
      },
      blockModel: "slime_trail",
      heldItemGlb: "Slime Trail",
      unlitStandaloneMesh: !0,
      mR: [14, 8, 11],
      drops: null,
      specialToolDrop: {
        tool: [...lU.vd],
        drops: "Slime Trail"
      }
    };

    function GU(UU, pU) {
      let {
        textureAnimation: aU,
        rotatable: EU = !0
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      return {
        model: EU ? "rotatable" : "CustomModel",
        modelScale: 8,
        blockModel: UU,
        blockModelItem: !0,
        heldItemScale: 4,
        itemTexture: pU,
        customModelInfo: {
          yOffset: -.5,
          yRotOffset: EU ? Math.PI : void 0,
          textureAnimation: aU
        }
      }
    }

    function SU() {
      return {
        displayName: {
          translationKey: "item:furnace"
        },
        ttb: 4200,
        harvestType: "rock",
        description: {
          translationKey: "item:furnaceDescription"
        },
        ...GU("Furnace", "furnace")
      }
    }
    const iU = (0, EU.e)([
        [
          [0, 0, 0],
          [8, 1, 8]
        ]
      ]),
      jU = [(0, ZU.jc)("Maple Stairs", {
        displayName: {
          translationKey: "item:mapleStairs"
        },
        ttb: 1800,
        textureInfo: "planks_maple",
        harvestType: "wood"
      }), (0, ZU.jc)("Pine Stairs", {
        displayName: {
          translationKey: "item:pineStairs"
        },
        ttb: 1800,
        textureInfo: "planks_pine",
        harvestType: "wood"
      }), (0, ZU.jc)("Plum Stairs", {
        displayName: {
          translationKey: "item:plumStairs"
        },
        ttb: 1800,
        textureInfo: "planks_plum",
        harvestType: "wood"
      }), (0, ZU.jc)("Cedar Stairs", {
        displayName: {
          translationKey: "item:cedarStairs"
        },
        ttb: 1800,
        textureInfo: "planks_cedar",
        harvestType: "wood"
      }), (0, ZU.jc)("Aspen Stairs", {
        displayName: {
          translationKey: "item:aspenStairs"
        },
        ttb: 1800,
        textureInfo: "planks_aspen",
        harvestType: "wood"
      }), (0, ZU.jc)("Jungle Stairs", {
        displayName: {
          translationKey: "item:jungleStairs"
        },
        ttb: 1800,
        textureInfo: "planks_jungle",
        harvestType: "wood"
      }), (0, ZU.jc)("Palm Stairs", {
        displayName: {
          translationKey: "item:palmStairs"
        },
        ttb: 1800,
        textureInfo: "planks_palm",
        harvestType: "wood"
      }), (0, ZU.jc)("Pear Stairs", {
        displayName: {
          translationKey: "item:pearStairs"
        },
        ttb: 1800,
        textureInfo: "planks_pear",
        harvestType: "wood"
      }), (0, ZU.jc)("Cherry Stairs", {
        displayName: {
          translationKey: "item:cherryStairs"
        },
        ttb: 1800,
        textureInfo: "planks_cherry",
        harvestType: "wood"
      }), (0, ZU.jc)("Spectral Stairs", {
        displayName: {
          translationKey: "item:spectralStairs"
        },
        ttb: 1800,
        textureInfo: "planks_spectral",
        harvestType: "wood"
      }), (0, ZU.jc)("Mango Stairs", {
        displayName: {
          translationKey: "item:mangoStairs"
        },
        ttb: 1800,
        textureInfo: "planks_mango",
        harvestType: "wood"
      }), (0, ZU.jc)("Messy Stone Stairs", {
        displayName: {
          translationKey: "item:messyStoneStairs"
        },
        ttb: 1800,
        textureInfo: "messy_stone",
        harvestType: "rock"
      }), (0, ZU.jc)("Stone Stairs", {
        displayName: {
          translationKey: "item:stoneStairs"
        },
        ttb: 1800,
        textureInfo: "stone",
        harvestType: "rock"
      }), (0, ZU.jc)("Smooth Stone Stairs", {
        displayName: {
          translationKey: "item:smoothStoneStairs"
        },
        ttb: 1800,
        textureInfo: "smooth_stone",
        harvestType: "rock"
      }), (0, ZU.jc)("Engraved Stone Stairs", {
        displayName: {
          translationKey: "item:engravedStoneStairs"
        },
        ttb: 1800,
        textureInfo: "stonebrick_carved",
        harvestType: "rock"
      }), (0, ZU.jc)("Stone Bricks Stairs", {
        displayName: {
          translationKey: "item:stoneBricksStairs"
        },
        ttb: 1800,
        textureInfo: "stonebrick",
        harvestType: "rock"
      }), (0, ZU.jc)("Mossy Stone Stairs", {
        displayName: {
          translationKey: "item:mossyStoneStairs"
        },
        ttb: 1800,
        textureInfo: "mossy_cobblestone",
        harvestType: "rock"
      }), (0, ZU.jc)("Mossy Stone Bricks Stairs", {
        displayName: {
          translationKey: "item:mossyStoneBricksStairs"
        },
        ttb: 1800,
        textureInfo: "stonebrick_mossy",
        harvestType: "rock"
      }), (0, ZU.jc)("Andesite Stairs", {
        displayName: {
          translationKey: "item:andesiteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_andesite",
        harvestType: "rock"
      }), (0, ZU.jc)("Smooth Andesite Stairs", {
        displayName: {
          translationKey: "item:smoothAndesiteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_andesite_smooth",
        harvestType: "rock"
      }), (0, ZU.jc)("Engraved Andesite Stairs", {
        displayName: {
          translationKey: "item:engravedAndesiteStairs"
        },
        ttb: 1800,
        textureInfo: "engraved_andesite",
        harvestType: "rock"
      }), (0, ZU.jc)("Andesite Bricks Stairs", {
        displayName: {
          translationKey: "item:andesiteBricksStairs"
        },
        ttb: 1800,
        textureInfo: "andesite_brick",
        harvestType: "rock"
      }), (0, ZU.jc)("Diorite Stairs", {
        displayName: {
          translationKey: "item:dioriteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_diorite",
        harvestType: "rock"
      }), (0, ZU.jc)("Smooth Diorite Stairs", {
        displayName: {
          translationKey: "item:smoothDioriteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_diorite_smooth",
        harvestType: "rock"
      }), (0, ZU.jc)("Engraved Diorite Stairs", {
        displayName: {
          translationKey: "item:engravedDioriteStairs"
        },
        ttb: 1800,
        textureInfo: "engraved_diorite",
        harvestType: "rock"
      }), (0, ZU.jc)("Diorite Bricks Stairs", {
        displayName: {
          translationKey: "item:dioriteBricksStairs"
        },
        ttb: 1800,
        textureInfo: "diorite_brick",
        harvestType: "rock"
      }), (0, ZU.jc)("Granite Stairs", {
        displayName: {
          translationKey: "item:graniteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_granite",
        harvestType: "rock"
      }), (0, ZU.jc)("Smooth Granite Stairs", {
        displayName: {
          translationKey: "item:smoothGraniteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_granite_smooth",
        harvestType: "rock"
      }), (0, ZU.jc)("Engraved Granite Stairs", {
        displayName: {
          translationKey: "item:engravedGraniteStairs"
        },
        ttb: 1800,
        textureInfo: "engraved_granite",
        harvestType: "rock"
      }), (0, ZU.jc)("Granite Bricks Stairs", {
        displayName: {
          translationKey: "item:graniteBricksStairs"
        },
        ttb: 1800,
        textureInfo: "granite_brick",
        harvestType: "rock"
      }), (0, ZU.jc)("Sandstone Stairs", {
        displayName: {
          translationKey: "item:sandstoneStairs"
        },
        ttb: 960,
        textureInfo: "sandstone_normal",
        harvestType: "rock"
      }), (0, ZU.jc)("Smooth Sandstone Stairs", {
        displayName: {
          translationKey: "item:smoothSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "sandstone_top",
        harvestType: "rock"
      }), (0, ZU.jc)("Engraved Sandstone Stairs", {
        displayName: {
          translationKey: "item:engravedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "chiseled_sandstone",
        harvestType: "rock"
      }), (0, ZU.jc)("Marked Sandstone Stairs", {
        displayName: {
          translationKey: "item:markedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "cut_sandstone",
        harvestType: "rock"
      }), (0, ZU.jc)("Sandstone Bricks Stairs", {
        displayName: {
          translationKey: "item:sandstoneBricksStairs"
        },
        ttb: 960,
        textureInfo: "sandstone_brick",
        harvestType: "rock"
      }), (0, ZU.jc)("Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:redSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "red_sandstone",
        harvestType: "rock"
      }), (0, ZU.jc)("Smooth Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:smoothRedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "red_sandstone_top",
        harvestType: "rock"
      }), (0, ZU.jc)("Engraved Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:engravedRedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "chiseled_red_sandstone",
        harvestType: "rock"
      }), (0, ZU.jc)("Marked Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:markedRedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "cut_red_sandstone",
        harvestType: "rock"
      }), (0, ZU.jc)("Red Sandstone Bricks Stairs", {
        displayName: {
          translationKey: "item:redSandstoneBricksStairs"
        },
        ttb: 960,
        textureInfo: "red_sandstone_brick",
        harvestType: "rock"
      }), (0, ZU.jc)("Bricks Stairs", {
        displayName: {
          translationKey: "item:bricksStairs"
        },
        ttb: 2400,
        textureInfo: "brick",
        harvestType: "rock"
      }), (0, ZU.jc)("Ice Bricks Stairs", {
        displayName: {
          translationKey: "item:iceBricksStairs"
        },
        ttb: 1800,
        textureInfo: "ice_brick",
        harvestType: "rock",
        harvestLevel: 0,
        stoodOnSpeedMultiplier: 1.4
      }), ...(0, ZU.r)("Concrete", (UU => ({
        displayName: {
          translationKey: `item:${(0,lU.Ed)(UU)}ConcreteStairs`
        },
        ttb: 2160,
        textureInfo: `${(0,lU.Gd)(UU)}_concrete`,
        harvestType: "rock"
      }))), ...(0, ZU.r)("Chalk", (UU => {
        const pU = {
          colour: `$t(colour:${(0,lU.Gd)(UU)})`
        };
        return {
          displayName: {
            translationKey: "item:colouredChalkStairs",
            params: pU
          },
          description: {
            translationKey: "item:colouredChalkStairsDescription",
            params: pU
          },
          ttb: 850,
          textureInfo: `chalk_${(0,lU.Gd)(UU)}`,
          harvestType: "rock"
        }
      })), ...(0, ZU.r)("Chalk Bricks", (UU => {
        const pU = {
          colour: `$t(colour:${(0,lU.Gd)(UU)})`
        };
        return {
          displayName: {
            translationKey: "item:colouredChalkBricksStairs",
            params: pU
          },
          description: {
            translationKey: "item:colouredChalkBricksStairsDescription",
            params: pU
          },
          ttb: 850,
          textureInfo: `chalk_bricks_${(0,lU.Gd)(UU)}`,
          harvestType: "rock"
        }
      }))],
      eU = {
        displayName: {
          translationKey: "item:chest"
        },
        ttb: 3e3,
        harvestType: "wood"
      },
      QU = {
        Glass: {
          displayName: {
            translationKey: "item:glass"
          },
          ttb: 450,
          textureInfo: "glass",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Black Glass": {
          displayName: {
            translationKey: "item:blackGlass"
          },
          ttb: 450,
          textureInfo: "glass_black",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Blue Glass": {
          displayName: {
            translationKey: "item:blueGlass"
          },
          ttb: 450,
          textureInfo: "glass_blue",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Brown Glass": {
          displayName: {
            translationKey: "item:brownGlass"
          },
          ttb: 450,
          textureInfo: "glass_brown",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Cyan Glass": {
          displayName: {
            translationKey: "item:cyanGlass"
          },
          ttb: 450,
          textureInfo: "glass_cyan",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Gray Glass": {
          displayName: {
            translationKey: "item:grayGlass"
          },
          ttb: 450,
          textureInfo: "glass_gray",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Light Gray Glass": {
          displayName: {
            translationKey: "item:lightGrayGlass"
          },
          ttb: 450,
          textureInfo: "glass_light_gray",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Green Glass": {
          displayName: {
            translationKey: "item:greenGlass"
          },
          ttb: 450,
          textureInfo: "glass_green",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Light Blue Glass": {
          displayName: {
            translationKey: "item:lightBlueGlass"
          },
          ttb: 450,
          textureInfo: "glass_light_blue",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Lime Glass": {
          displayName: {
            translationKey: "item:limeGlass"
          },
          ttb: 450,
          textureInfo: "glass_lime",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Magenta Glass": {
          displayName: {
            translationKey: "item:magentaGlass"
          },
          ttb: 450,
          textureInfo: "glass_magenta",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Orange Glass": {
          displayName: {
            translationKey: "item:orangeGlass"
          },
          ttb: 450,
          textureInfo: "glass_orange",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Pink Glass": {
          displayName: {
            translationKey: "item:pinkGlass"
          },
          ttb: 450,
          textureInfo: "glass_pink",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Purple Glass": {
          displayName: {
            translationKey: "item:purpleGlass"
          },
          ttb: 450,
          textureInfo: "glass_purple",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Red Glass": {
          displayName: {
            translationKey: "item:redGlass"
          },
          ttb: 450,
          textureInfo: "glass_red",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "White Glass": {
          displayName: {
            translationKey: "item:whiteGlass"
          },
          ttb: 450,
          textureInfo: "glass_white",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Yellow Glass": {
          displayName: {
            translationKey: "item:yellowGlass"
          },
          ttb: 450,
          textureInfo: "glass_yellow",
          transTex: !0,
          connectedTexture: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        }
      },
      tU = {
        "Patterned Black Glass": {
          displayName: {
            translationKey: "item:patternedBlackGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_black",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Blue Glass": {
          displayName: {
            translationKey: "item:patternedBlueGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_blue",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Brown Glass": {
          displayName: {
            translationKey: "item:patternedBrownGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_brown",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Cyan Glass": {
          displayName: {
            translationKey: "item:patternedCyanGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_cyan",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Gray Glass": {
          displayName: {
            translationKey: "item:patternedGrayGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_gray",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Light Gray Glass": {
          displayName: {
            translationKey: "item:patternedLightGrayGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_light_gray",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Green Glass": {
          displayName: {
            translationKey: "item:patternedGreenGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_green",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Light Blue Glass": {
          displayName: {
            translationKey: "item:patternedLightBlueGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_light_blue",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Lime Glass": {
          displayName: {
            translationKey: "item:patternedLimeGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_lime",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Magenta Glass": {
          displayName: {
            translationKey: "item:patternedMagentaGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_magenta",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Orange Glass": {
          displayName: {
            translationKey: "item:patternedOrangeGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_orange",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Pink Glass": {
          displayName: {
            translationKey: "item:patternedPinkGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_pink",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Purple Glass": {
          displayName: {
            translationKey: "item:patternedPurpleGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_purple",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Red Glass": {
          displayName: {
            translationKey: "item:patternedRedGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_red",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned White Glass": {
          displayName: {
            translationKey: "item:patternedWhiteGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_white",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        },
        "Patterned Yellow Glass": {
          displayName: {
            translationKey: "item:patternedYellowGlass"
          },
          ttb: 450,
          textureInfo: "patterned_glass_yellow",
          transTex: !0,
          harvestType: "wood",
          soundType: {
            break: "glass",
            place: "stone"
          }
        }
      };
    let JU = {
      Unloaded: {
        ttb: 100,
        textureInfo: "unloaded",
        harvestType: "granule"
      },
      Dirt: {
        displayName: {
          translationKey: "item:dirt"
        },
        ttb: 600,
        textureInfo: "dirt",
        harvestType: "granule"
      },
      "Messy Dirt": {
        displayName: {
          translationKey: "item:messyDirt"
        },
        ttb: 600,
        textureInfo: "coarse_dirt",
        harvestType: "granule"
      },
      "Grass Block": {
        displayName: {
          translationKey: "item:grassBlock"
        },
        ttb: 720,
        textureInfo: ["grass_block_side", "grass_top", "dirt"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "granule",
        soundType: {
          break: "grass",
          place: "grass"
        }
      },
      Sand: {
        displayName: {
          translationKey: "item:sand"
        },
        ttb: 600,
        textureInfo: "sand",
        harvestType: "granule",
        soundType: {
          break: "sand",
          place: "sand"
        }
      },
      Clay: {
        displayName: {
          translationKey: "item:clay"
        },
        ttb: 720,
        textureInfo: "clay",
        harvestType: "granule"
      },
      Gravel: {
        displayName: {
          translationKey: "item:gravel"
        },
        ttb: 720,
        textureInfo: "gravel",
        harvestType: "granule"
      },
      Snow: {
        displayName: {
          translationKey: "item:snow"
        },
        ttb: 600,
        textureInfo: "snow",
        harvestType: "granule",
        soundType: {
          break: "snow",
          place: "snow"
        }
      },
      "Maple Log": {
        displayName: {
          translationKey: "item:mapleLog"
        },
        ttb: 2400,
        textureInfo: "log_maple",
        harvestType: "wood"
      },
      "Pine Log": {
        displayName: {
          translationKey: "item:pineLog"
        },
        ttb: 2400,
        textureInfo: "log_pine",
        harvestType: "wood"
      },
      "Plum Log": {
        displayName: {
          translationKey: "item:plumLog"
        },
        ttb: 2400,
        textureInfo: "log_plum",
        harvestType: "wood"
      },
      "Cedar Log": {
        displayName: {
          translationKey: "item:cedarLog"
        },
        ttb: 2400,
        textureInfo: "log_cedar",
        harvestType: "wood"
      },
      "Aspen Log": {
        displayName: {
          translationKey: "item:aspenLog"
        },
        ttb: 2400,
        textureInfo: "log_aspen",
        harvestType: "wood"
      },
      "Jungle Log": {
        displayName: {
          translationKey: "item:jungleLog"
        },
        ttb: 2400,
        textureInfo: "log_jungle",
        harvestType: "wood"
      },
      "Maple Wood Planks": {
        displayName: {
          translationKey: "item:mapleWoodPlanks"
        },
        ttb: 1800,
        textureInfo: "planks_maple",
        harvestType: "wood"
      },
      "Aspen Wood Planks": {
        displayName: {
          translationKey: "item:aspenWoodPlanks"
        },
        ttb: 1800,
        textureInfo: "planks_aspen",
        harvestType: "wood"
      },
      "Plum Wood Planks": {
        displayName: {
          translationKey: "item:plumWoodPlanks"
        },
        ttb: 1800,
        textureInfo: "planks_plum",
        harvestType: "wood"
      },
      "Jungle Wood Planks": {
        displayName: {
          translationKey: "item:jungleWoodPlanks"
        },
        ttb: 1800,
        textureInfo: "planks_jungle",
        harvestType: "wood"
      },
      "Pine Wood Planks": {
        displayName: {
          translationKey: "item:pineWoodPlanks"
        },
        ttb: 1800,
        textureInfo: "planks_pine",
        harvestType: "wood"
      },
      "Cedar Wood Planks": {
        displayName: {
          translationKey: "item:cedarWoodPlanks"
        },
        ttb: 1800,
        textureInfo: "planks_cedar",
        harvestType: "wood"
      },
      "Barkless Maple Log": {
        displayName: {
          translationKey: "item:barklessMapleLog"
        },
        ttb: 2e3,
        textureInfo: "stripped_maple_log",
        harvestType: "wood"
      },
      "Barkless Aspen Log": {
        displayName: {
          translationKey: "item:barklessAspenLog"
        },
        ttb: 2e3,
        textureInfo: "stripped_aspen_log",
        harvestType: "wood"
      },
      "Barkless Plum Log": {
        displayName: {
          translationKey: "item:barklessPlumLog"
        },
        ttb: 2e3,
        textureInfo: "stripped_plum_log",
        harvestType: "wood"
      },
      "Barkless Jungle Log": {
        displayName: {
          translationKey: "item:barklessJungleLog"
        },
        ttb: 2e3,
        textureInfo: "stripped_jungle_log",
        harvestType: "wood"
      },
      "Barkless Pine Log": {
        displayName: {
          translationKey: "item:barklessPineLog"
        },
        ttb: 2e3,
        textureInfo: "stripped_pine_log",
        harvestType: "wood"
      },
      "Barkless Cedar Log": {
        displayName: {
          translationKey: "item:barklessCedarLog"
        },
        ttb: 2e3,
        textureInfo: "stripped_cedar_log",
        harvestType: "wood"
      },
      free_placeholder2: {
        ttb: 1800,
        textureInfo: "messy_stone",
        harvestType: "rock"
      },
      Stone: {
        displayName: {
          translationKey: "item:stone"
        },
        ttb: 1800,
        textureInfo: "stone",
        harvestType: "rock",
        drops: "Messy Stone",
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Stone"
        }
      },
      "Messy Stone": {
        displayName: {
          translationKey: "item:messyStone"
        },
        ttb: 1800,
        textureInfo: "messy_stone",
        harvestType: "rock"
      },
      free_placeholder: {
        ttb: 1800,
        textureInfo: "messy_stone",
        harvestType: "rock"
      },
      "Smooth Stone": {
        displayName: {
          translationKey: "item:smoothStone"
        },
        ttb: 1800,
        textureInfo: "smooth_stone",
        harvestType: "rock"
      },
      Diorite: {
        displayName: {
          translationKey: "item:diorite"
        },
        ttb: 1800,
        textureInfo: "stone_diorite",
        harvestType: "rock"
      },
      "Smooth Diorite": {
        displayName: {
          translationKey: "item:smoothDiorite"
        },
        ttb: 1800,
        textureInfo: "stone_diorite_smooth",
        harvestType: "rock"
      },
      Andesite: {
        displayName: {
          translationKey: "item:andesite"
        },
        ttb: 1800,
        textureInfo: "stone_andesite",
        harvestType: "rock"
      },
      "Smooth Andesite": {
        displayName: {
          translationKey: "item:smoothAndesite"
        },
        ttb: 1800,
        textureInfo: "stone_andesite_smooth",
        harvestType: "rock"
      },
      Granite: {
        displayName: {
          translationKey: "item:granite"
        },
        ttb: 1800,
        textureInfo: "stone_granite",
        harvestType: "rock"
      },
      "Smooth Granite": {
        displayName: {
          translationKey: "item:smoothGranite"
        },
        ttb: 1800,
        textureInfo: "stone_granite_smooth",
        harvestType: "rock"
      },
      Sandstone: {
        displayName: {
          translationKey: "item:sandstone"
        },
        ttb: 960,
        textureInfo: "sandstone_normal",
        harvestType: "rock"
      },
      Yellowstone: {
        displayName: {
          translationKey: "item:yellowstone"
        },
        ttb: 3600,
        textureInfo: "end_stone",
        harvestType: "rock"
      },
      "Coal Ore": {
        displayName: {
          translationKey: "item:coalOre"
        },
        ttb: 3e3,
        textureInfo: "coal_ore",
        harvestType: "rock",
        drops: "Coal",
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Coal Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": RU.m
        },
        description: {
          translationKey: "item:coalOreDescription"
        },
        onMinedAura: 5
      },
      "Iron Ore": {
        displayName: {
          translationKey: "item:ironOre"
        },
        ttb: 3600,
        textureInfo: "iron_ore",
        harvestType: "rock",
        drops: "Raw Iron",
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Iron Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": RU.m
        },
        harvestLevel: 2,
        onMinedAura: 15
      },
      "Gold Ore": {
        displayName: {
          translationKey: "item:goldOre"
        },
        ttb: 4200,
        textureInfo: "gold_ore",
        harvestType: "rock",
        drops: "Raw Gold",
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Gold Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": RU.m
        },
        harvestLevel: 3,
        onMinedAura: 30,
        mR: [4, 4, 0]
      },
      "Lapis Lazuli Ore": {
        displayName: {
          translationKey: "item:lapisLazuliOre"
        },
        ttb: 4200,
        textureInfo: "lapis_ore",
        harvestType: "rock",
        harvestLevel: 3,
        mR: [0, 0, 2]
      },
      "Emerald Ore": {
        displayName: {
          translationKey: "item:emeraldOre"
        },
        ttb: 4500,
        textureInfo: "emerald_ore",
        harvestType: "rock",
        harvestLevel: 3,
        mR: [1, 3, 1]
      },
      "Diamond Ore": {
        displayName: {
          translationKey: "item:diamondOre"
        },
        ttb: 5e3,
        textureInfo: "diamond_ore",
        harvestType: "rock",
        harvestLevel: 3,
        drops: "Diamond",
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Diamond Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": RU.m
        },
        description: {
          translationKey: "item:diamondOreDescription"
        },
        onMinedAura: 40,
        mR: [2, 5, 5]
      },
      "Block of Coal": {
        displayName: {
          translationKey: "item:blockOfCoal"
        },
        ttb: 4500,
        textureInfo: "coal_block",
        harvestType: "rock"
      },
      "Block of Iron": {
        displayName: {
          translationKey: "item:blockOfIron"
        },
        ttb: 5400,
        textureInfo: "iron_block",
        harvestType: "rock"
      },
      "Block of Gold": {
        displayName: {
          translationKey: "item:blockOfGold"
        },
        ttb: 6300,
        textureInfo: "gold_block",
        harvestType: "rock"
      },
      "Block of Lapis Lazuli": {
        displayName: {
          translationKey: "item:blockOfLapisLazuli"
        },
        ttb: 6300,
        textureInfo: "lapis_block",
        harvestType: "rock"
      },
      "Block of Emerald": {
        displayName: {
          translationKey: "item:blockOfEmerald"
        },
        ttb: 6750,
        textureInfo: "emerald_block",
        harvestType: "rock"
      },
      "White Wool": {
        displayName: {
          translationKey: "item:whiteWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_white",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Orange Wool": {
        displayName: {
          translationKey: "item:orangeWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_orange",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Magenta Wool": {
        displayName: {
          translationKey: "item:magentaWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_magenta",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Light Blue Wool": {
        displayName: {
          translationKey: "item:lightBlueWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_light_blue",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Yellow Wool": {
        displayName: {
          translationKey: "item:yellowWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_yellow",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Lime Wool": {
        displayName: {
          translationKey: "item:limeWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_lime",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Pink Wool": {
        displayName: {
          translationKey: "item:pinkWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_pink",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Gray Wool": {
        displayName: {
          translationKey: "item:grayWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_gray",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Light Gray Wool": {
        displayName: {
          translationKey: "item:lightGrayWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_light_grey",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Cyan Wool": {
        displayName: {
          translationKey: "item:cyanWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_cyan",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Purple Wool": {
        displayName: {
          translationKey: "item:purpleWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_purple",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Blue Wool": {
        displayName: {
          translationKey: "item:blueWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_blue",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Brown Wool": {
        displayName: {
          translationKey: "item:brownWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_brown",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Green Wool": {
        displayName: {
          translationKey: "item:greenWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_green",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Red Wool": {
        displayName: {
          translationKey: "item:redWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_red",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Black Wool": {
        displayName: {
          translationKey: "item:blackWool"
        },
        ttb: 960,
        textureInfo: "wool_colored_black",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "Baked Clay": {
        displayName: {
          translationKey: "item:bakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay",
        harvestType: "rock"
      },
      "White Baked Clay": {
        displayName: {
          translationKey: "item:whiteBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_white",
        harvestType: "rock"
      },
      "Orange Baked Clay": {
        displayName: {
          translationKey: "item:orangeBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_orange",
        harvestType: "rock"
      },
      "Magenta Baked Clay": {
        displayName: {
          translationKey: "item:magentaBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_magenta",
        harvestType: "rock"
      },
      "Light Blue Baked Clay": {
        displayName: {
          translationKey: "item:lightBlueBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_light_blue",
        harvestType: "rock"
      },
      "Yellow Baked Clay": {
        displayName: {
          translationKey: "item:yellowBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_yellow",
        harvestType: "rock"
      },
      "Lime Baked Clay": {
        displayName: {
          translationKey: "item:limeBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_lime",
        harvestType: "rock"
      },
      "Pink Baked Clay": {
        displayName: {
          translationKey: "item:pinkBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_pink",
        harvestType: "rock"
      },
      "Gray Baked Clay": {
        displayName: {
          translationKey: "item:grayBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_gray",
        harvestType: "rock"
      },
      "Light Gray Baked Clay": {
        displayName: {
          translationKey: "item:lightGrayBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_silver",
        harvestType: "rock"
      },
      "Cyan Baked Clay": {
        displayName: {
          translationKey: "item:cyanBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_cyan",
        harvestType: "rock"
      },
      "Purple Baked Clay": {
        displayName: {
          translationKey: "item:purpleBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_purple",
        harvestType: "rock"
      },
      "Blue Baked Clay": {
        displayName: {
          translationKey: "item:blueBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_blue",
        harvestType: "rock"
      },
      "Brown Baked Clay": {
        displayName: {
          translationKey: "item:brownBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_brown",
        harvestType: "rock"
      },
      "Green Baked Clay": {
        displayName: {
          translationKey: "item:greenBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_green",
        harvestType: "rock"
      },
      "Red Baked Clay": {
        displayName: {
          translationKey: "item:redBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_red",
        harvestType: "rock"
      },
      "Black Baked Clay": {
        displayName: {
          translationKey: "item:blackBakedClay"
        },
        ttb: 1500,
        textureInfo: "hardened_clay_stained_black",
        harvestType: "rock"
      },
      "Gray Concrete": {
        displayName: {
          translationKey: "item:grayConcrete"
        },
        ttb: 2160,
        textureInfo: "gray_concrete",
        harvestType: "rock"
      },
      "Light Gray Concrete": {
        displayName: {
          translationKey: "item:lightGrayConcrete"
        },
        ttb: 2160,
        textureInfo: "light_gray_concrete",
        harvestType: "rock"
      },
      "Black Concrete": {
        displayName: {
          translationKey: "item:blackConcrete"
        },
        ttb: 2160,
        textureInfo: "black_concrete",
        harvestType: "rock"
      },
      "Blue Concrete": {
        displayName: {
          translationKey: "item:blueConcrete"
        },
        ttb: 2160,
        textureInfo: "blue_concrete",
        harvestType: "rock"
      },
      "Brown Concrete": {
        displayName: {
          translationKey: "item:brownConcrete"
        },
        ttb: 2160,
        textureInfo: "brown_concrete",
        harvestType: "rock"
      },
      "Cyan Concrete": {
        displayName: {
          translationKey: "item:cyanConcrete"
        },
        ttb: 2160,
        textureInfo: "cyan_concrete",
        harvestType: "rock"
      },
      "Light Blue Concrete": {
        displayName: {
          translationKey: "item:lightBlueConcrete"
        },
        ttb: 2160,
        textureInfo: "light_blue_concrete",
        harvestType: "rock"
      },
      "Lime Concrete": {
        displayName: {
          translationKey: "item:limeConcrete"
        },
        ttb: 2160,
        textureInfo: "lime_concrete",
        harvestType: "rock"
      },
      "Magenta Concrete": {
        displayName: {
          translationKey: "item:magentaConcrete"
        },
        ttb: 2160,
        textureInfo: "magenta_concrete",
        harvestType: "rock"
      },
      "Orange Concrete": {
        displayName: {
          translationKey: "item:orangeConcrete"
        },
        ttb: 2160,
        textureInfo: "orange_concrete",
        harvestType: "rock"
      },
      "Pink Concrete": {
        displayName: {
          translationKey: "item:pinkConcrete"
        },
        ttb: 2160,
        textureInfo: "pink_concrete",
        harvestType: "rock"
      },
      "Purple Concrete": {
        displayName: {
          translationKey: "item:purpleConcrete"
        },
        ttb: 2160,
        textureInfo: "purple_concrete",
        harvestType: "rock"
      },
      "Red Concrete": {
        displayName: {
          translationKey: "item:redConcrete"
        },
        ttb: 2160,
        textureInfo: "red_concrete",
        harvestType: "rock"
      },
      "White Concrete": {
        displayName: {
          translationKey: "item:whiteConcrete"
        },
        ttb: 2160,
        textureInfo: "white_concrete",
        harvestType: "rock"
      },
      "Green Concrete": {
        displayName: {
          translationKey: "item:greenConcrete"
        },
        ttb: 2160,
        textureInfo: "green_concrete",
        harvestType: "rock"
      },
      "Yellow Concrete": {
        displayName: {
          translationKey: "item:yellowConcrete"
        },
        ttb: 2160,
        textureInfo: "yellow_concrete",
        harvestType: "rock"
      },
      "Pine Leaves": {
        displayName: {
          translationKey: "item:pineLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_pine",
        harvestType: "cuttable"
      },
      "Aspen Leaves": {
        displayName: {
          translationKey: "item:aspenLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_aspen",
        harvestType: "cuttable"
      },
      "Maple Leaves": {
        displayName: {
          translationKey: "item:mapleLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_maple",
        harvestType: "cuttable"
      },
      "Jungle Leaves": {
        displayName: {
          translationKey: "item:jungleLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_jungle",
        harvestType: "cuttable"
      },
      Pumpkin_placeholder: {
        ttb: 1200,
        textureInfo: "pumpkin_face_on",
        harvestType: "wood",
        mR: [14, 10, 4]
      },
      Watermelon: {
        displayName: {
          translationKey: "item:watermelon"
        },
        ttb: 1200,
        textureInfo: ["watermelon_side", "watermelon_top"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "wood"
      },
      ...QU,
      "UNUSED BLOCK TYPE": {
        ttb: 450,
        textureInfo: "glass_silver",
        transTex: !0,
        harvestType: "wood",
        soundType: {
          break: "glass",
          place: "stone"
        }
      },
      "Dim Lamp On": {
        ttb: 450,
        textureInfo: "redstone_lamp_on",
        harvestType: "rock",
        mR: [14, 14, 14]
      },
      "Dim Lamp Off": {
        ttb: 450,
        textureInfo: "redstone_lamp_off",
        harvestType: "rock"
      },
      Water: {
        displayName: {
          translationKey: "item:water"
        },
        textureInfo: (0, HU.u)(),
        YA: !0,
        drops: null,
        harvestType: "rock"
      },
      "Invisible Solid": {
        ttb: 3e3,
        textureInfo: "invisible_solid",
        transTex: !0,
        harvestType: "rock"
      },
      Bricks: {
        displayName: {
          translationKey: "item:bricks"
        },
        ttb: 2400,
        textureInfo: "brick",
        harvestType: "rock"
      },
      "Stone Bricks": {
        displayName: {
          translationKey: "item:stoneBricks"
        },
        ttb: 1800,
        textureInfo: "stonebrick",
        harvestType: "rock"
      },
      "Dark Red Brick": {
        displayName: {
          translationKey: "item:darkRedBrick"
        },
        ttb: 2400,
        textureInfo: "nether_brick",
        harvestType: "rock"
      },
      "Dark Red Stone": {
        displayName: {
          translationKey: "item:darkRedStone"
        },
        ttb: 1200,
        textureInfo: "netherrack",
        harvestType: "rock"
      },
      "Block of Quartz": {
        displayName: {
          translationKey: "item:blockOfQuartz"
        },
        ttb: 960,
        textureInfo: "quartz_block_side",
        harvestType: "rock"
      },
      "Chiseled Block of Quartz": {
        displayName: {
          translationKey: "item:chiseledBlockOfQuartz"
        },
        ttb: 960,
        textureInfo: "quartz_block_chiseled",
        harvestType: "rock"
      },
      "Engraved Stone": {
        displayName: {
          translationKey: "item:engravedStone"
        },
        ttb: 1800,
        textureInfo: "stonebrick_carved",
        harvestType: "rock"
      },
      "Mossy Stone Bricks": {
        displayName: {
          translationKey: "item:mossyStoneBricks"
        },
        ttb: 1800,
        textureInfo: "stonebrick_mossy",
        harvestType: "rock"
      },
      "Cracked Stone Bricks": {
        displayName: {
          translationKey: "item:crackedStoneBricks"
        },
        ttb: 1800,
        textureInfo: "stonebrick_cracked",
        harvestType: "rock"
      },
      "Smooth Sandstone": {
        displayName: {
          translationKey: "item:smoothSandstone"
        },
        ttb: 960,
        textureInfo: "sandstone_top",
        harvestType: "rock"
      },
      "Engraved Sandstone": {
        displayName: {
          translationKey: "item:engravedSandstone"
        },
        ttb: 960,
        textureInfo: "chiseled_sandstone",
        harvestType: "rock"
      },
      Ice: {
        displayName: {
          translationKey: "item:ice"
        },
        ttb: 1200,
        textureInfo: "ice",
        harvestType: "rock",
        harvestLevel: 0,
        stoodOnSpeedMultiplier: 1.4
      },
      Obsidian: {
        displayName: {
          translationKey: "item:obsidian"
        },
        ttb: 4e4,
        textureInfo: "obsidian",
        harvestType: "rock",
        harvestLevel: 5
      },
      "Hay Bale": {
        displayName: {
          translationKey: "item:hayBale"
        },
        ttb: 600,
        textureInfo: "hay_block_side",
        harvestType: "cuttable"
      },
      Sponge: {
        displayName: {
          translationKey: "item:sponge"
        },
        ttb: 720,
        textureInfo: "sponge",
        harvestType: "granule"
      },
      Beacon: {
        displayName: {
          translationKey: "item:beacon"
        },
        ttb: 3600,
        textureInfo: "beacon",
        harvestType: "rock",
        mR: [5, 14, 14]
      },
      temp: {
        ttb: 1e3,
        harvestType: "rock"
      },
      "Golden Decoration": {
        displayName: {
          translationKey: "item:goldenDecoration"
        },
        ttb: 1e3,
        textureInfo: "glowstone",
        harvestType: "rock",
        mR: [15, 15, 13]
      },
      "Moonstone Explosive": {
        displayName: {
          translationKey: "item:moonstoneExplosive"
        },
        ttb: 50,
        textureInfo: ["moonstone_explosive_side", "moonstone_explosive_top"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "cuttable",
        description: {
          translationKey: "item:moonstoneExplosiveDescription"
        }
      },
      Bedrock: {
        displayName: {
          translationKey: "item:bedrock"
        },
        ttb: 5e11,
        textureInfo: "bedrock",
        soundType: {
          break: "stone",
          place: "stone"
        }
      },
      "Smooth Double Stone Slab": {
        displayName: {
          translationKey: "item:smoothDoubleStoneSlab"
        },
        ttb: 2400,
        textureInfo: "smooth_stone",
        harvestType: "rock"
      },
      Cactus: {
        displayName: {
          translationKey: "item:cactus"
        },
        ttb: 300,
        textureInfo: "small_cactus",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable"
      },
      Grass: {
        displayName: {
          translationKey: "item:grass"
        },
        ttb: 1,
        textureInfo: "tallgrass",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        drops: null,
        harvestType: "cuttable",
        specialToolDrop: {
          tool: "Shears",
          drops: "Grass"
        },
        canBePlacedOver: !0
      },
      Dandelion: {
        displayName: {
          translationKey: "item:dandelion"
        },
        ttb: 300,
        textureInfo: "dandelion",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "dandelion"
      },
      Poppy: {
        displayName: {
          translationKey: "item:poppy"
        },
        ttb: 300,
        textureInfo: "poppy",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "poppy"
      },
      "Red Tulip": {
        displayName: {
          translationKey: "item:redTulip"
        },
        ttb: 300,
        textureInfo: "red_tulip",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "red_tulip"
      },
      "Pink Tulip": {
        displayName: {
          translationKey: "item:pinkTulip"
        },
        ttb: 300,
        textureInfo: "pink_tulip",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "pink_tulip"
      },
      "White Tulip": {
        displayName: {
          translationKey: "item:whiteTulip"
        },
        ttb: 300,
        textureInfo: "white_tulip",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "white_tulip"
      },
      "Orange Tulip": {
        displayName: {
          translationKey: "item:orangeTulip"
        },
        ttb: 300,
        textureInfo: "orange_tulip",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "orange_tulip"
      },
      Daisy: {
        displayName: {
          translationKey: "item:daisy"
        },
        ttb: 300,
        textureInfo: "oxeye_daisy",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "oxeye_daisy"
      },
      Bluebell: {
        displayName: {
          translationKey: "item:bluebell"
        },
        ttb: 300,
        textureInfo: "blue_orchid",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "blue_orchid"
      },
      "Forget-me-not": {
        displayName: {
          translationKey: "item:forget-Me-Not"
        },
        ttb: 300,
        textureInfo: "cornflower",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "cornflower"
      },
      Allium: {
        displayName: {
          translationKey: "item:allium"
        },
        ttb: 300,
        textureInfo: "allium",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "allium"
      },
      "Azure Bluet": {
        displayName: {
          translationKey: "item:azureBluet"
        },
        ttb: 300,
        textureInfo: "azure_bluet",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "azure_bluet"
      },
      "Lily of the Valley": {
        displayName: {
          translationKey: "item:lilyOfTheValley"
        },
        ttb: 300,
        textureInfo: "lily_of_the_valley",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "lily_of_the_valley"
      },
      "Shadow Rose": {
        displayName: {
          translationKey: "item:shadowRose"
        },
        ttb: 300,
        textureInfo: "shadow_rose",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "shadow_rose"
      },
      ...(0, ZU.Gb)("Furnace", {
        ...SU(),
        rootMetaDesc: "Furnace|meta|rot1"
      }),
      ...(0, ZU.Gb)("Workbench", {
        displayName: {
          translationKey: "item:workbench"
        },
        ttb: 3e3,
        harvestType: "wood",
        rootMetaDesc: "Workbench|meta|rot1",
        description: {
          translationKey: "item:workbenchDescription"
        },
        ...GU("Workbench", "workbench")
      }),
      "Block of Diamond": {
        displayName: {
          translationKey: "item:blockOfDiamond"
        },
        ttb: 6750,
        textureInfo: "diamond_block",
        harvestType: "rock"
      },
      "Maple Door": {
        displayName: {
          translationKey: "item:mapleDoor"
        },
        ttb: 3600,
        itemTexture: "maple_door",
        model: "door",
        harvestType: "wood",
        rootMetaDesc: "Maple Door|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "Maple Door"
      },
      "Maple Door|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Maple Door|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Maple Door|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Maple Door|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Maple Door|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Maple Door|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Maple Door|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "_Maple Door Top": {
        ttb: 3600,
        itemTexture: "maple_door",
        harvestType: "wood",
        model: "door",
        drops: "Maple Door",
        rootMetaDesc: "_Maple Door Top|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "_Maple Door Top"
      },
      "_Maple Door Top|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Maple Door"
      },
      "_Maple Door Top|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Maple Door"
      },
      "_Maple Door Top|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Maple Door"
      },
      "_Maple Door Top|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Maple Door"
      },
      "_Maple Door Top|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Maple Door"
      },
      "_Maple Door Top|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Maple Door"
      },
      "_Maple Door Top|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Maple Door"
      },
      "Maple Trapdoor": {
        displayName: {
          translationKey: "item:mapleTrapdoor"
        },
        ttb: 2800,
        itemTexture: "maple_trapdoor",
        model: "trapdoor",
        harvestType: "wood",
        rootMetaDesc: "Maple Trapdoor|meta|rot1|closed",
        blockModel: "Maple Trapdoor",
        heldItemScale: .5,
        blockModelItem: !0
      },
      "Maple Trapdoor|meta|rot1|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Maple Trapdoor|meta|rot2|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Maple Trapdoor|meta|rot2|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Maple Trapdoor|meta|rot3|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Maple Trapdoor|meta|rot3|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Maple Trapdoor|meta|rot4|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Maple Trapdoor|meta|rot4|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Aspen Sapling": {
        displayName: {
          translationKey: "item:aspenSapling"
        },
        ttb: 1,
        textureInfo: "aspen_sapling",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "aspen_sapling"
      },
      "Maple Sapling": {
        displayName: {
          translationKey: "item:mapleSapling"
        },
        ttb: 1,
        textureInfo: "maple_sapling",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "maple_sapling"
      },
      "Jungle Sapling": {
        displayName: {
          translationKey: "item:jungleSapling"
        },
        ttb: 1,
        textureInfo: "jungle_sapling",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "jungle_sapling"
      },
      "Plum Sapling": {
        displayName: {
          translationKey: "item:plumSapling"
        },
        ttb: 1,
        textureInfo: "plum_sapling",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "plum_sapling"
      },
      "Pine Sapling": {
        displayName: {
          translationKey: "item:pineSapling"
        },
        ttb: 1,
        textureInfo: "pine_sapling",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "pine_sapling"
      },
      "Cedar Sapling": {
        displayName: {
          translationKey: "item:cedarSapling"
        },
        ttb: 1,
        textureInfo: "cedar_sapling",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "cedar_sapling"
      },
      "Maple Log|TreeBase|Maple": {
        ttb: 2400,
        textureInfo: "log_maple",
        harvestType: "wood",
        drops: "Maple Log"
      },
      ...(0, ZU.Kb)("Chest", {
        ...eU,
        textureInfo: ["chest_front", "chest_side", "chest_top[rot[1", "chest_top[rot[2", "chest_top[rot[3", "chest_top[rot[4", "chest_back"],
        rootMetaDesc: "Chest|meta|rot1"
      }, [
        [1, 1, 2, 2, 0, 6],
        [0, 6, 3, 3, 1, 1],
        [1, 1, 4, 4, 6, 0],
        [6, 0, 5, 5, 1, 1]
      ]),
      "Pine Leaves|TreeCanopy": {
        ttb: 350,
        textureInfo: "leaves_pine",
        harvestType: "cuttable",
        drops: "Pine Leaves"
      },
      "Aspen Leaves|TreeCanopy": {
        ttb: 350,
        textureInfo: "leaves_aspen",
        harvestType: "cuttable",
        drops: "Aspen Leaves"
      },
      "Maple Leaves|TreeCanopy": {
        ttb: 350,
        textureInfo: "leaves_maple",
        harvestType: "cuttable",
        drops: "Maple Leaves"
      },
      "Jungle Leaves|TreeCanopy": {
        ttb: 350,
        textureInfo: "leaves_jungle",
        harvestType: "cuttable",
        drops: "Jungle Leaves"
      },
      Protector: {
        displayName: {
          translationKey: "item:protector"
        },
        ttb: 5e3,
        textureInfo: "protector",
        harvestType: "rock",
        description: {
          translationKey: "item:protectorDescription"
        },
        altActionable: !0
      },
      "Fat Cactus": {
        displayName: {
          translationKey: "item:fatCactus"
        },
        ttb: 400,
        textureInfo: "cactus_top",
        harvestType: "cuttable",
        damage: 22
      },
      "Dry Fat Cactus": {
        displayName: {
          translationKey: "item:dryFatCactus"
        },
        ttb: 400,
        textureInfo: "cactus_dry",
        harvestType: "cuttable",
        damage: 27
      },
      ...(0, ZU.Gb)("Maple Ladder", {
        displayName: {
          translationKey: "item:ladder"
        },
        ttb: 1e3,
        itemTexture: "ladder_maple",
        model: "rotatableOffset",
        harvestType: "wood",
        rootMetaDesc: "Maple Ladder|meta|rot1",
        solid: !1,
        blockModel: "Maple Ladder",
        blockModelItem: !0
      }),
      ...(0, ZU.Gb)("Vines", {
        displayName: {
          translationKey: "item:vines"
        },
        ttb: 225,
        itemTexture: "vine_coloured",
        harvestType: "cuttable",
        model: "rotatableOffset",
        solid: !1,
        rootMetaDesc: "Vines|meta|rot1",
        blockModel: "Vines",
        modelScale: 10,
        heldItemScale: 10,
        blockModelItem: !0,
        particlesIgnoreBlack: !0
      }),
      "Dirt|GrassRoots": {
        ttb: 600,
        textureInfo: "dirt",
        harvestType: "granule"
      },
      ...(0, ZU.Gb)("Iron Ladder", {
        displayName: {
          translationKey: "item:ironLadder"
        },
        ttb: 1800,
        itemTexture: "iron_ladder",
        model: "rotatableOffset",
        harvestType: "rock",
        rootMetaDesc: "Iron Ladder|meta|rot1",
        solid: !1,
        blockModel: "Iron Ladder",
        blockModelItem: !0,
        particlesIgnoreBlack: !0
      }),
      "White Planks": {
        displayName: {
          translationKey: "item:whitePlanks"
        },
        ttb: 1800,
        textureInfo: "white_planks",
        harvestType: "wood"
      },
      "Orange Planks": {
        displayName: {
          translationKey: "item:orangePlanks"
        },
        ttb: 1800,
        textureInfo: "orange_planks",
        harvestType: "wood"
      },
      "Magenta Planks": {
        displayName: {
          translationKey: "item:magentaPlanks"
        },
        ttb: 1800,
        textureInfo: "magenta_planks",
        harvestType: "wood"
      },
      "Light Blue Planks": {
        displayName: {
          translationKey: "item:lightBluePlanks"
        },
        ttb: 1800,
        textureInfo: "light_blue_planks",
        harvestType: "wood"
      },
      "Yellow Planks": {
        displayName: {
          translationKey: "item:yellowPlanks"
        },
        ttb: 1800,
        textureInfo: "yellow_planks",
        harvestType: "wood"
      },
      "Lime Planks": {
        displayName: {
          translationKey: "item:limePlanks"
        },
        ttb: 1800,
        textureInfo: "lime_planks",
        harvestType: "wood"
      },
      "Pink Planks": {
        displayName: {
          translationKey: "item:pinkPlanks"
        },
        ttb: 1800,
        textureInfo: "pink_planks",
        harvestType: "wood"
      },
      "Gray Planks": {
        displayName: {
          translationKey: "item:grayPlanks"
        },
        ttb: 1800,
        textureInfo: "gray_planks",
        harvestType: "wood"
      },
      "Light Gray Planks": {
        displayName: {
          translationKey: "item:lightGrayPlanks"
        },
        ttb: 1800,
        textureInfo: "light_gray_planks",
        harvestType: "wood"
      },
      "Cyan Planks": {
        displayName: {
          translationKey: "item:cyanPlanks"
        },
        ttb: 1800,
        textureInfo: "cyan_planks",
        harvestType: "wood"
      },
      "Purple Planks": {
        displayName: {
          translationKey: "item:purplePlanks"
        },
        ttb: 1800,
        textureInfo: "purple_planks",
        harvestType: "wood"
      },
      "Blue Planks": {
        displayName: {
          translationKey: "item:bluePlanks"
        },
        ttb: 1800,
        textureInfo: "blue_planks",
        harvestType: "wood"
      },
      "Brown Planks": {
        displayName: {
          translationKey: "item:brownPlanks"
        },
        ttb: 1800,
        textureInfo: "brown_planks",
        harvestType: "wood"
      },
      "Green Planks": {
        displayName: {
          translationKey: "item:greenPlanks"
        },
        ttb: 1800,
        textureInfo: "green_planks",
        harvestType: "wood"
      },
      "Red Planks": {
        displayName: {
          translationKey: "item:redPlanks"
        },
        ttb: 1800,
        textureInfo: "red_planks",
        harvestType: "wood"
      },
      "Black Planks": {
        displayName: {
          translationKey: "item:blackPlanks"
        },
        ttb: 1800,
        textureInfo: "black_planks",
        harvestType: "wood"
      },
      "Artisan Bench": {
        displayName: {
          translationKey: "item:artisanBench"
        },
        ttb: 3e3,
        harvestType: "wood",
        description: {
          translationKey: "item:artisanBenchDescription"
        },
        ...GU("Artisan Bench", "artisan_bench", {
          rotatable: !1
        })
      },
      "White Ceramic": {
        displayName: {
          translationKey: "item:whiteCeramic"
        },
        ttb: 1500,
        textureInfo: ["white_glazed_terracotta[rot[1", "white_glazed_terracotta[rot[2", "white_glazed_terracotta[rot[3", "white_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "White Ceramic|meta|rot1"
      },
      "White Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["white_glazed_terracotta[rot[1", "white_glazed_terracotta[rot[2", "white_glazed_terracotta[rot[3", "white_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "White Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["white_glazed_terracotta[rot[1", "white_glazed_terracotta[rot[2", "white_glazed_terracotta[rot[3", "white_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "White Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["white_glazed_terracotta[rot[1", "white_glazed_terracotta[rot[2", "white_glazed_terracotta[rot[3", "white_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Orange Ceramic": {
        displayName: {
          translationKey: "item:orangeCeramic"
        },
        ttb: 1500,
        textureInfo: ["orange_glazed_terracotta[rot[1", "orange_glazed_terracotta[rot[2", "orange_glazed_terracotta[rot[3", "orange_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Orange Ceramic|meta|rot1"
      },
      "Orange Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["orange_glazed_terracotta[rot[1", "orange_glazed_terracotta[rot[2", "orange_glazed_terracotta[rot[3", "orange_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Orange Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["orange_glazed_terracotta[rot[1", "orange_glazed_terracotta[rot[2", "orange_glazed_terracotta[rot[3", "orange_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Orange Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["orange_glazed_terracotta[rot[1", "orange_glazed_terracotta[rot[2", "orange_glazed_terracotta[rot[3", "orange_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Magenta Ceramic": {
        displayName: {
          translationKey: "item:magentaCeramic"
        },
        ttb: 1500,
        textureInfo: ["magenta_glazed_terracotta[rot[1", "magenta_glazed_terracotta[rot[2", "magenta_glazed_terracotta[rot[3", "magenta_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Magenta Ceramic|meta|rot1"
      },
      "Magenta Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["magenta_glazed_terracotta[rot[1", "magenta_glazed_terracotta[rot[2", "magenta_glazed_terracotta[rot[3", "magenta_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Magenta Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["magenta_glazed_terracotta[rot[1", "magenta_glazed_terracotta[rot[2", "magenta_glazed_terracotta[rot[3", "magenta_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Magenta Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["magenta_glazed_terracotta[rot[1", "magenta_glazed_terracotta[rot[2", "magenta_glazed_terracotta[rot[3", "magenta_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Light Blue Ceramic": {
        displayName: {
          translationKey: "item:lightBlueCeramic"
        },
        ttb: 1500,
        textureInfo: ["light_blue_glazed_terracotta[rot[1", "light_blue_glazed_terracotta[rot[2", "light_blue_glazed_terracotta[rot[3", "light_blue_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Light Blue Ceramic|meta|rot1"
      },
      "Light Blue Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["light_blue_glazed_terracotta[rot[1", "light_blue_glazed_terracotta[rot[2", "light_blue_glazed_terracotta[rot[3", "light_blue_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Light Blue Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["light_blue_glazed_terracotta[rot[1", "light_blue_glazed_terracotta[rot[2", "light_blue_glazed_terracotta[rot[3", "light_blue_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Light Blue Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["light_blue_glazed_terracotta[rot[1", "light_blue_glazed_terracotta[rot[2", "light_blue_glazed_terracotta[rot[3", "light_blue_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Yellow Ceramic": {
        displayName: {
          translationKey: "item:yellowCeramic"
        },
        ttb: 1500,
        textureInfo: ["yellow_glazed_terracotta[rot[1", "yellow_glazed_terracotta[rot[2", "yellow_glazed_terracotta[rot[3", "yellow_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Yellow Ceramic|meta|rot1"
      },
      "Yellow Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["yellow_glazed_terracotta[rot[1", "yellow_glazed_terracotta[rot[2", "yellow_glazed_terracotta[rot[3", "yellow_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Yellow Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["yellow_glazed_terracotta[rot[1", "yellow_glazed_terracotta[rot[2", "yellow_glazed_terracotta[rot[3", "yellow_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Yellow Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["yellow_glazed_terracotta[rot[1", "yellow_glazed_terracotta[rot[2", "yellow_glazed_terracotta[rot[3", "yellow_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Lime Ceramic": {
        displayName: {
          translationKey: "item:limeCeramic"
        },
        ttb: 1500,
        textureInfo: ["lime_glazed_terracotta[rot[1", "lime_glazed_terracotta[rot[2", "lime_glazed_terracotta[rot[3", "lime_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Lime Ceramic|meta|rot1"
      },
      "Lime Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["lime_glazed_terracotta[rot[1", "lime_glazed_terracotta[rot[2", "lime_glazed_terracotta[rot[3", "lime_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Lime Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["lime_glazed_terracotta[rot[1", "lime_glazed_terracotta[rot[2", "lime_glazed_terracotta[rot[3", "lime_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Lime Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["lime_glazed_terracotta[rot[1", "lime_glazed_terracotta[rot[2", "lime_glazed_terracotta[rot[3", "lime_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Pink Ceramic": {
        displayName: {
          translationKey: "item:pinkCeramic"
        },
        ttb: 1500,
        textureInfo: ["pink_glazed_terracotta[rot[1", "pink_glazed_terracotta[rot[2", "pink_glazed_terracotta[rot[3", "pink_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Pink Ceramic|meta|rot1"
      },
      "Pink Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["pink_glazed_terracotta[rot[1", "pink_glazed_terracotta[rot[2", "pink_glazed_terracotta[rot[3", "pink_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Pink Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["pink_glazed_terracotta[rot[1", "pink_glazed_terracotta[rot[2", "pink_glazed_terracotta[rot[3", "pink_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Pink Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["pink_glazed_terracotta[rot[1", "pink_glazed_terracotta[rot[2", "pink_glazed_terracotta[rot[3", "pink_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Gray Ceramic": {
        displayName: {
          translationKey: "item:grayCeramic"
        },
        ttb: 1500,
        textureInfo: ["gray_glazed_terracotta[rot[1", "gray_glazed_terracotta[rot[2", "gray_glazed_terracotta[rot[3", "gray_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Gray Ceramic|meta|rot1"
      },
      "Gray Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["gray_glazed_terracotta[rot[1", "gray_glazed_terracotta[rot[2", "gray_glazed_terracotta[rot[3", "gray_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Gray Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["gray_glazed_terracotta[rot[1", "gray_glazed_terracotta[rot[2", "gray_glazed_terracotta[rot[3", "gray_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Gray Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["gray_glazed_terracotta[rot[1", "gray_glazed_terracotta[rot[2", "gray_glazed_terracotta[rot[3", "gray_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Light Gray Ceramic": {
        displayName: {
          translationKey: "item:lightGrayCeramic"
        },
        ttb: 1500,
        textureInfo: ["light_gray_glazed_terracotta[rot[1", "light_gray_glazed_terracotta[rot[2", "light_gray_glazed_terracotta[rot[3", "light_gray_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Light Gray Ceramic|meta|rot1"
      },
      "Light Gray Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["light_gray_glazed_terracotta[rot[1", "light_gray_glazed_terracotta[rot[2", "light_gray_glazed_terracotta[rot[3", "light_gray_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Light Gray Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["light_gray_glazed_terracotta[rot[1", "light_gray_glazed_terracotta[rot[2", "light_gray_glazed_terracotta[rot[3", "light_gray_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Light Gray Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["light_gray_glazed_terracotta[rot[1", "light_gray_glazed_terracotta[rot[2", "light_gray_glazed_terracotta[rot[3", "light_gray_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Cyan Ceramic": {
        displayName: {
          translationKey: "item:cyanCeramic"
        },
        ttb: 1500,
        textureInfo: ["cyan_glazed_terracotta[rot[1", "cyan_glazed_terracotta[rot[2", "cyan_glazed_terracotta[rot[3", "cyan_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Cyan Ceramic|meta|rot1"
      },
      "Cyan Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["cyan_glazed_terracotta[rot[1", "cyan_glazed_terracotta[rot[2", "cyan_glazed_terracotta[rot[3", "cyan_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Cyan Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["cyan_glazed_terracotta[rot[1", "cyan_glazed_terracotta[rot[2", "cyan_glazed_terracotta[rot[3", "cyan_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Cyan Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["cyan_glazed_terracotta[rot[1", "cyan_glazed_terracotta[rot[2", "cyan_glazed_terracotta[rot[3", "cyan_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Purple Ceramic": {
        displayName: {
          translationKey: "item:purpleCeramic"
        },
        ttb: 1500,
        textureInfo: ["purple_glazed_terracotta[rot[1", "purple_glazed_terracotta[rot[2", "purple_glazed_terracotta[rot[3", "purple_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Purple Ceramic|meta|rot1"
      },
      "Purple Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["purple_glazed_terracotta[rot[1", "purple_glazed_terracotta[rot[2", "purple_glazed_terracotta[rot[3", "purple_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Purple Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["purple_glazed_terracotta[rot[1", "purple_glazed_terracotta[rot[2", "purple_glazed_terracotta[rot[3", "purple_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Purple Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["purple_glazed_terracotta[rot[1", "purple_glazed_terracotta[rot[2", "purple_glazed_terracotta[rot[3", "purple_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Blue Ceramic": {
        displayName: {
          translationKey: "item:blueCeramic"
        },
        ttb: 1500,
        textureInfo: ["blue_glazed_terracotta[rot[1", "blue_glazed_terracotta[rot[2", "blue_glazed_terracotta[rot[3", "blue_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Blue Ceramic|meta|rot1"
      },
      "Blue Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["blue_glazed_terracotta[rot[1", "blue_glazed_terracotta[rot[2", "blue_glazed_terracotta[rot[3", "blue_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Blue Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["blue_glazed_terracotta[rot[1", "blue_glazed_terracotta[rot[2", "blue_glazed_terracotta[rot[3", "blue_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Blue Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["blue_glazed_terracotta[rot[1", "blue_glazed_terracotta[rot[2", "blue_glazed_terracotta[rot[3", "blue_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Brown Ceramic": {
        displayName: {
          translationKey: "item:brownCeramic"
        },
        ttb: 1500,
        textureInfo: ["brown_glazed_terracotta[rot[1", "brown_glazed_terracotta[rot[2", "brown_glazed_terracotta[rot[3", "brown_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Brown Ceramic|meta|rot1"
      },
      "Brown Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["brown_glazed_terracotta[rot[1", "brown_glazed_terracotta[rot[2", "brown_glazed_terracotta[rot[3", "brown_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Brown Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["brown_glazed_terracotta[rot[1", "brown_glazed_terracotta[rot[2", "brown_glazed_terracotta[rot[3", "brown_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Brown Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["brown_glazed_terracotta[rot[1", "brown_glazed_terracotta[rot[2", "brown_glazed_terracotta[rot[3", "brown_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Green Ceramic": {
        displayName: {
          translationKey: "item:greenCeramic"
        },
        ttb: 1500,
        textureInfo: ["green_glazed_terracotta[rot[1", "green_glazed_terracotta[rot[2", "green_glazed_terracotta[rot[3", "green_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Green Ceramic|meta|rot1"
      },
      "Green Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["green_glazed_terracotta[rot[1", "green_glazed_terracotta[rot[2", "green_glazed_terracotta[rot[3", "green_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Green Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["green_glazed_terracotta[rot[1", "green_glazed_terracotta[rot[2", "green_glazed_terracotta[rot[3", "green_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Green Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["green_glazed_terracotta[rot[1", "green_glazed_terracotta[rot[2", "green_glazed_terracotta[rot[3", "green_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Red Ceramic": {
        displayName: {
          translationKey: "item:redCeramic"
        },
        ttb: 1500,
        textureInfo: ["red_glazed_terracotta[rot[1", "red_glazed_terracotta[rot[2", "red_glazed_terracotta[rot[3", "red_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Red Ceramic|meta|rot1"
      },
      "Red Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["red_glazed_terracotta[rot[1", "red_glazed_terracotta[rot[2", "red_glazed_terracotta[rot[3", "red_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Red Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["red_glazed_terracotta[rot[1", "red_glazed_terracotta[rot[2", "red_glazed_terracotta[rot[3", "red_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Red Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["red_glazed_terracotta[rot[1", "red_glazed_terracotta[rot[2", "red_glazed_terracotta[rot[3", "red_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Black Ceramic": {
        displayName: {
          translationKey: "item:blackCeramic"
        },
        ttb: 1500,
        textureInfo: ["black_glazed_terracotta[rot[1", "black_glazed_terracotta[rot[2", "black_glazed_terracotta[rot[3", "black_glazed_terracotta[rot[4"],
        texturePerSide: [0, 2, 2, 2, 3, 1],
        harvestType: "rock",
        rootMetaDesc: "Black Ceramic|meta|rot1"
      },
      "Black Ceramic|meta|rot2": {
        ttb: 1500,
        textureInfo: ["black_glazed_terracotta[rot[1", "black_glazed_terracotta[rot[2", "black_glazed_terracotta[rot[3", "black_glazed_terracotta[rot[4"],
        texturePerSide: [3, 1, 3, 3, 2, 0],
        harvestType: "rock"
      },
      "Black Ceramic|meta|rot3": {
        ttb: 1500,
        textureInfo: ["black_glazed_terracotta[rot[1", "black_glazed_terracotta[rot[2", "black_glazed_terracotta[rot[3", "black_glazed_terracotta[rot[4"],
        texturePerSide: [2, 0, 0, 0, 1, 3],
        harvestType: "rock"
      },
      "Black Ceramic|meta|rot4": {
        ttb: 1500,
        textureInfo: ["black_glazed_terracotta[rot[1", "black_glazed_terracotta[rot[2", "black_glazed_terracotta[rot[3", "black_glazed_terracotta[rot[4"],
        texturePerSide: [1, 3, 1, 1, 0, 2],
        harvestType: "rock"
      },
      "Wheat Seeds": {
        displayName: {
          translationKey: "item:wheatSeeds"
        },
        ttb: 400,
        textureInfo: "wheat_stage0",
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "wheat_seeds",
        description: {
          translationKey: "item:wheatSeedsDescription"
        }
      },
      ...(0, ZU.xb)("Wheat", {
        displayName: {
          translationKey: "item:wheat"
        },
        ttb: 400,
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        drops: "Wheat Seeds"
      }, ["wheat_stage2", "wheat_stage3", "wheat_stage4", "wheat_stage5", "wheat_stage6"]),
      Wheat: {
        displayName: {
          translationKey: "item:wheat"
        },
        ttb: 400,
        textureInfo: "wheat_stage7",
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "wheat"
      },
      "Wheat|FreshlyGrown": {
        ttb: 400,
        textureInfo: "wheat_stage7",
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        onMinedAura: 5
      },
      "Tilled Soil": {
        displayName: {
          translationKey: "item:tilledSoil"
        },
        ttb: 600,
        textureInfo: "farmland",
        harvestType: "granule"
      },
      "Bread Block": {
        displayName: {
          translationKey: "item:breadBlock"
        },
        ttb: 600,
        textureInfo: ["bread_block_front", "bread_block_back", "bread_block_side", "bread_block_top"],
        texturePerSide: [2, 2, 3, 3, 0, 1],
        harvestType: "cuttable"
      },
      "ReservedBread BlockRotation1": {
        ttb: 600,
        textureInfo: ["bread_block_front", "bread_block_back", "bread_block_side", "bread_block_top"],
        texturePerSide: [2, 2, 3, 3, 0, 1],
        harvestType: "cuttable"
      },
      "ReservedBread BlockRotation2": {
        ttb: 600,
        textureInfo: ["bread_block_front", "bread_block_back", "bread_block_side", "bread_block_top"],
        texturePerSide: [2, 2, 3, 3, 0, 1],
        harvestType: "cuttable"
      },
      "ReservedBread BlockRotation3": {
        ttb: 600,
        textureInfo: ["bread_block_front", "bread_block_back", "bread_block_side", "bread_block_top"],
        texturePerSide: [2, 2, 3, 3, 0, 1],
        harvestType: "cuttable"
      },
      "Mossy Messy Stone": {
        displayName: {
          translationKey: "item:mossyMessyStone"
        },
        ttb: 1800,
        textureInfo: "mossy_cobblestone",
        harvestType: "rock"
      },
      "Dandelion|Roots": {
        ttb: 300,
        textureInfo: "dandelion",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "dandelion"
      },
      "Poppy|Roots": {
        ttb: 300,
        textureInfo: "poppy",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "poppy"
      },
      "Red Tulip|Roots": {
        ttb: 300,
        textureInfo: "red_tulip",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "red_tulip"
      },
      "Pink Tulip|Roots": {
        ttb: 300,
        textureInfo: "pink_tulip",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "pink_tulip"
      },
      "White Tulip|Roots": {
        ttb: 300,
        textureInfo: "white_tulip",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "white_tulip"
      },
      "Orange Tulip|Roots": {
        ttb: 300,
        textureInfo: "orange_tulip",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "orange_tulip"
      },
      "Daisy|Roots": {
        ttb: 300,
        textureInfo: "oxeye_daisy",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "oxeye_daisy"
      },
      "Bluebell|Roots": {
        ttb: 300,
        textureInfo: "blue_orchid",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "blue_orchid"
      },
      "Forget-me-not|Roots": {
        ttb: 300,
        textureInfo: "cornflower",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "cornflower"
      },
      "Allium|Roots": {
        ttb: 300,
        textureInfo: "allium",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "allium"
      },
      "Azure Bluet|Roots": {
        ttb: 300,
        textureInfo: "azure_bluet",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "azure_bluet"
      },
      "Lily of the Valley|Roots": {
        ttb: 300,
        textureInfo: "lily_of_the_valley",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "lily_of_the_valley"
      },
      "Shadow Rose|Roots": {
        ttb: 300,
        textureInfo: "shadow_rose",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "shadow_rose"
      },
      ...(0, ZU.Gb)("White Bed", {
        displayName: {
          translationKey: "item:whiteBed"
        },
        ttb: 240,
        itemTexture: "white_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "White Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "White Bed"
      }),
      ...(0, ZU.Gb)("_White Bed Head", {
        ttb: 240,
        itemTexture: "white_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "White Bed",
        rootMetaDesc: "_White Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_White Bed Head"
      }),
      ...(0, ZU.Gb)("Orange Bed", {
        displayName: {
          translationKey: "item:orangeBed"
        },
        ttb: 240,
        itemTexture: "orange_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Orange Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Orange Bed"
      }),
      ...(0, ZU.Gb)("_Orange Bed Head", {
        ttb: 240,
        itemTexture: "orange_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Orange Bed",
        rootMetaDesc: "_Orange Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Orange Bed Head"
      }),
      ...(0, ZU.Gb)("Magenta Bed", {
        displayName: {
          translationKey: "item:magentaBed"
        },
        ttb: 240,
        itemTexture: "magenta_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Magenta Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Magenta Bed"
      }),
      ...(0, ZU.Gb)("_Magenta Bed Head", {
        ttb: 240,
        itemTexture: "magenta_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Magenta Bed",
        rootMetaDesc: "_Magenta Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Magenta Bed Head"
      }),
      ...(0, ZU.Gb)("Light Blue Bed", {
        displayName: {
          translationKey: "item:lightBlueBed"
        },
        ttb: 240,
        itemTexture: "light_blue_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Light Blue Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Light Blue Bed"
      }),
      ...(0, ZU.Gb)("_Light Blue Bed Head", {
        ttb: 240,
        itemTexture: "light_blue_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Light Blue Bed",
        rootMetaDesc: "_Light Blue Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Light Blue Bed Head"
      }),
      ...(0, ZU.Gb)("Yellow Bed", {
        displayName: {
          translationKey: "item:yellowBed"
        },
        ttb: 240,
        itemTexture: "yellow_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Yellow Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Yellow Bed"
      }),
      ...(0, ZU.Gb)("_Yellow Bed Head", {
        ttb: 240,
        itemTexture: "yellow_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Yellow Bed",
        rootMetaDesc: "_Yellow Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Yellow Bed Head"
      }),
      ...(0, ZU.Gb)("Lime Bed", {
        displayName: {
          translationKey: "item:limeBed"
        },
        ttb: 240,
        itemTexture: "lime_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Lime Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Lime Bed"
      }),
      ...(0, ZU.Gb)("_Lime Bed Head", {
        ttb: 240,
        itemTexture: "lime_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Lime Bed",
        rootMetaDesc: "_Lime Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Lime Bed Head"
      }),
      ...(0, ZU.Gb)("Pink Bed", {
        displayName: {
          translationKey: "item:pinkBed"
        },
        ttb: 240,
        itemTexture: "pink_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Pink Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Pink Bed"
      }),
      ...(0, ZU.Gb)("_Pink Bed Head", {
        ttb: 240,
        itemTexture: "pink_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Pink Bed",
        rootMetaDesc: "_Pink Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Pink Bed Head"
      }),
      ...(0, ZU.Gb)("Gray Bed", {
        displayName: {
          translationKey: "item:grayBed"
        },
        ttb: 240,
        itemTexture: "gray_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Gray Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Gray Bed"
      }),
      ...(0, ZU.Gb)("_Gray Bed Head", {
        ttb: 240,
        itemTexture: "gray_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Gray Bed",
        rootMetaDesc: "_Gray Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Gray Bed Head"
      }),
      ...(0, ZU.Gb)("Light Gray Bed", {
        displayName: {
          translationKey: "item:lightGrayBed"
        },
        ttb: 240,
        itemTexture: "light_gray_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Light Gray Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Light Gray Bed"
      }),
      ...(0, ZU.Gb)("_Light Gray Bed Head", {
        ttb: 240,
        itemTexture: "light_gray_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Light Gray Bed",
        rootMetaDesc: "_Light Gray Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Light Gray Bed Head"
      }),
      ...(0, ZU.Gb)("Cyan Bed", {
        displayName: {
          translationKey: "item:cyanBed"
        },
        ttb: 240,
        itemTexture: "cyan_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Cyan Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Cyan Bed"
      }),
      ...(0, ZU.Gb)("_Cyan Bed Head", {
        ttb: 240,
        itemTexture: "cyan_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Cyan Bed",
        rootMetaDesc: "_Cyan Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Cyan Bed Head"
      }),
      ...(0, ZU.Gb)("Purple Bed", {
        displayName: {
          translationKey: "item:purpleBed"
        },
        ttb: 240,
        itemTexture: "purple_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Purple Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Purple Bed"
      }),
      ...(0, ZU.Gb)("_Purple Bed Head", {
        ttb: 240,
        itemTexture: "purple_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Purple Bed",
        rootMetaDesc: "_Purple Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Purple Bed Head"
      }),
      ...(0, ZU.Gb)("Blue Bed", {
        displayName: {
          translationKey: "item:blueBed"
        },
        ttb: 240,
        itemTexture: "blue_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Blue Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Blue Bed"
      }),
      ...(0, ZU.Gb)("_Blue Bed Head", {
        ttb: 240,
        itemTexture: "blue_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Blue Bed",
        rootMetaDesc: "_Blue Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Blue Bed Head"
      }),
      ...(0, ZU.Gb)("Brown Bed", {
        displayName: {
          translationKey: "item:brownBed"
        },
        ttb: 240,
        itemTexture: "brown_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Brown Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Brown Bed"
      }),
      ...(0, ZU.Gb)("_Brown Bed Head", {
        ttb: 240,
        itemTexture: "brown_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Brown Bed",
        rootMetaDesc: "_Brown Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Brown Bed Head"
      }),
      ...(0, ZU.Gb)("Green Bed", {
        displayName: {
          translationKey: "item:greenBed"
        },
        ttb: 240,
        itemTexture: "green_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Green Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Green Bed"
      }),
      ...(0, ZU.Gb)("_Green Bed Head", {
        ttb: 240,
        itemTexture: "green_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Green Bed",
        rootMetaDesc: "_Green Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Green Bed Head"
      }),
      ...(0, ZU.Gb)("Red Bed", {
        displayName: {
          translationKey: "item:redBed"
        },
        ttb: 240,
        itemTexture: "red_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Red Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Red Bed"
      }),
      ...(0, ZU.Gb)("_Red Bed Head", {
        ttb: 240,
        itemTexture: "red_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Red Bed",
        rootMetaDesc: "_Red Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Red Bed Head"
      }),
      ...(0, ZU.Gb)("Black Bed", {
        displayName: {
          translationKey: "item:blackBed"
        },
        ttb: 240,
        itemTexture: "black_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Black Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Black Bed"
      }),
      ...(0, ZU.Gb)("_Black Bed Head", {
        ttb: 240,
        itemTexture: "black_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Black Bed",
        rootMetaDesc: "_Black Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Black Bed Head"
      }),
      "Apple Block": {
        displayName: {
          translationKey: "item:appleBlock"
        },
        ttb: 600,
        textureInfo: ["apple_block_side", "apple_block_top", "apple_block_bottom"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "wood"
      },
      "Moonstone Ore": {
        displayName: {
          translationKey: "item:moonstoneOre"
        },
        ttb: 5e3,
        textureInfo: "moonstone_ore",
        harvestType: "rock",
        harvestLevel: 3,
        drops: "Moonstone",
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Moonstone Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": RU.m
        },
        description: {
          translationKey: "item:moonstoneOreDescription"
        },
        onMinedAura: 50,
        mR: [6, 6, 6]
      },
      ...(0, ZU.Kb)("Moonstone Chest", {
        displayName: {
          translationKey: "item:moonstoneChest"
        },
        ttb: 3e3,
        textureInfo: ["moonstone_chest_front", "moonstone_chest_side", "moonstone_chest_top[rot[1", "moonstone_chest_top[rot[2", "moonstone_chest_top[rot[3", "moonstone_chest_top[rot[4", "moonstone_chest_back"],
        harvestType: "rock",
        rootMetaDesc: "Moonstone Chest|meta|rot1",
        description: {
          translationKey: "item:moonstoneChestDescription"
        }
      }, [
        [1, 1, 2, 2, 0, 6],
        [0, 6, 3, 3, 1, 1],
        [1, 1, 4, 4, 6, 0],
        [6, 0, 5, 5, 1, 1]
      ]),
      "Block of Moonstone": {
        displayName: {
          translationKey: "item:blockOfMoonstone"
        },
        ttb: 6750,
        textureInfo: "moonstone_block",
        harvestType: "rock"
      },
      Magma: {
        displayName: {
          translationKey: "item:magma"
        },
        ttb: 600,
        textureInfo: "magma",
        harvestType: "rock",
        mR: [9, 3, 1]
      },
      "Useless Soil": {
        displayName: {
          translationKey: "item:uselessSoil"
        },
        ttb: 600,
        textureInfo: "podzol_top",
        harvestType: "granule"
      },
      "Marked Sandstone": {
        displayName: {
          translationKey: "item:markedSandstone"
        },
        ttb: 960,
        textureInfo: "cut_sandstone",
        harvestType: "rock"
      },
      "Red Sandstone": {
        displayName: {
          translationKey: "item:redSandstone"
        },
        ttb: 960,
        textureInfo: "red_sandstone",
        harvestType: "rock"
      },
      "Smooth Red Sandstone": {
        displayName: {
          translationKey: "item:smoothRedSandstone"
        },
        ttb: 960,
        textureInfo: "red_sandstone_top",
        harvestType: "rock"
      },
      "Engraved Red Sandstone": {
        displayName: {
          translationKey: "item:engravedRedSandstone"
        },
        ttb: 960,
        textureInfo: "chiseled_red_sandstone",
        harvestType: "rock"
      },
      "Marked Red Sandstone": {
        displayName: {
          translationKey: "item:markedRedSandstone"
        },
        ttb: 960,
        textureInfo: "cut_red_sandstone",
        harvestType: "rock"
      },
      "Green Stone": {
        displayName: {
          translationKey: "item:greenStone"
        },
        ttb: 1800,
        textureInfo: "green_stone",
        harvestType: "rock"
      },
      "Green Bricks": {
        displayName: {
          translationKey: "item:greenBricks"
        },
        ttb: 1800,
        textureInfo: "green_bricks",
        harvestType: "rock"
      },
      "Dark Green Bricks": {
        displayName: {
          translationKey: "item:darkGreenBricks"
        },
        ttb: 1800,
        textureInfo: "dark_green_bricks",
        harvestType: "rock"
      },
      "Sandstone Bricks": {
        displayName: {
          translationKey: "item:sandstoneBricks"
        },
        ttb: 960,
        textureInfo: "sandstone_brick",
        harvestType: "rock"
      },
      "Engraved Diorite": {
        displayName: {
          translationKey: "item:engravedDiorite"
        },
        ttb: 1800,
        textureInfo: "engraved_diorite",
        harvestType: "rock"
      },
      "Diorite Bricks": {
        displayName: {
          translationKey: "item:dioriteBricks"
        },
        ttb: 1800,
        textureInfo: "diorite_brick",
        harvestType: "rock"
      },
      "Engraved Andesite": {
        displayName: {
          translationKey: "item:engravedAndesite"
        },
        ttb: 1800,
        textureInfo: "engraved_andesite",
        harvestType: "rock"
      },
      "Andesite Bricks": {
        displayName: {
          translationKey: "item:andesiteBricks"
        },
        ttb: 1800,
        textureInfo: "andesite_brick",
        harvestType: "rock"
      },
      "Engraved Granite": {
        displayName: {
          translationKey: "item:engravedGranite"
        },
        ttb: 1800,
        textureInfo: "engraved_granite",
        harvestType: "rock"
      },
      "Granite Bricks": {
        displayName: {
          translationKey: "item:graniteBricks"
        },
        ttb: 1800,
        textureInfo: "granite_brick",
        harvestType: "rock"
      },
      "Ice Bricks": {
        displayName: {
          translationKey: "item:iceBricks"
        },
        ttb: 1800,
        textureInfo: "ice_brick",
        harvestType: "rock",
        harvestLevel: 0,
        stoodOnSpeedMultiplier: 1.4
      },
      "Placeholder Packed Ice": {
        ttb: 1800,
        textureInfo: "ice_brick",
        harvestType: "rock",
        harvestLevel: 0,
        stoodOnSpeedMultiplier: 1.4
      },
      "Placeholder Blue Ice": {
        ttb: 1800,
        textureInfo: "ice_brick",
        harvestType: "rock",
        harvestLevel: 0,
        stoodOnSpeedMultiplier: 1.4
      },
      "Plum Leaves": {
        displayName: {
          translationKey: "item:plumLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_plum",
        harvestType: "cuttable"
      },
      "Cedar Leaves": {
        displayName: {
          translationKey: "item:cedarLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_cedar",
        harvestType: "cuttable"
      },
      "Palm Leaves": {
        displayName: {
          translationKey: "item:palmLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_palm",
        harvestType: "cuttable"
      },
      "Plum Leaves|TreeCanopy": {
        ttb: 350,
        textureInfo: "leaves_plum",
        harvestType: "cuttable",
        drops: "Plum Leaves"
      },
      "Cedar Leaves|TreeCanopy": {
        ttb: 350,
        textureInfo: "leaves_cedar",
        harvestType: "cuttable",
        drops: "Cedar Leaves"
      },
      "Palm Leaves|TreeCanopy": {
        ttb: 350,
        textureInfo: "leaves_palm",
        harvestType: "cuttable",
        drops: "Palm Leaves"
      },
      "Pine Log|TreeBase|Pine": {
        ttb: 2400,
        textureInfo: "log_pine",
        harvestType: "wood",
        drops: "Pine Log"
      },
      "Plum Log|TreeBase|Plum": {
        ttb: 2400,
        textureInfo: "log_plum",
        harvestType: "wood",
        drops: "Plum Log"
      },
      "Cedar Log|TreeBase|Cedar": {
        ttb: 2400,
        textureInfo: "log_cedar",
        harvestType: "wood",
        drops: "Cedar Log"
      },
      "Aspen Log|TreeBase|Aspen": {
        ttb: 2400,
        textureInfo: "log_aspen",
        harvestType: "wood",
        drops: "Aspen Log"
      },
      "Jungle Log|TreeBase|Jungle": {
        ttb: 2400,
        textureInfo: "log_jungle",
        harvestType: "wood",
        drops: "Jungle Log"
      },
      "Palm Log": {
        displayName: {
          translationKey: "item:palmLog"
        },
        ttb: 2400,
        textureInfo: "log_palm",
        harvestType: "wood"
      },
      "Palm Log|TreeBase|Palm": {
        ttb: 2400,
        textureInfo: "log_palm",
        harvestType: "wood",
        drops: "Palm Log"
      },
      "Palm Wood Planks": {
        displayName: {
          translationKey: "item:palmWoodPlanks"
        },
        ttb: 1800,
        textureInfo: "planks_palm",
        harvestType: "wood"
      },
      "Palm Sapling": {
        displayName: {
          translationKey: "item:palmSapling"
        },
        ttb: 1,
        textureInfo: "palm_sapling",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "palm_sapling"
      },
      "Pine Door": {
        displayName: {
          translationKey: "item:pineDoor"
        },
        ttb: 3600,
        itemTexture: "pine_door",
        model: "door",
        harvestType: "wood",
        rootMetaDesc: "Pine Door|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "Pine Door"
      },
      "Pine Door|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Pine Door|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Pine Door|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Pine Door|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Pine Door|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Pine Door|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Pine Door|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "_Pine Door Top": {
        ttb: 3600,
        itemTexture: "pine_door",
        harvestType: "wood",
        model: "door",
        drops: "Pine Door",
        rootMetaDesc: "_Pine Door Top|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "_Pine Door Top"
      },
      "_Pine Door Top|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pine Door"
      },
      "_Pine Door Top|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pine Door"
      },
      "_Pine Door Top|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pine Door"
      },
      "_Pine Door Top|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pine Door"
      },
      "_Pine Door Top|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pine Door"
      },
      "_Pine Door Top|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pine Door"
      },
      "_Pine Door Top|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pine Door"
      },
      "Plum Door": {
        displayName: {
          translationKey: "item:plumDoor"
        },
        ttb: 3600,
        itemTexture: "plum_door",
        model: "door",
        harvestType: "wood",
        rootMetaDesc: "Plum Door|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "Plum Door"
      },
      "Plum Door|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Plum Door|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Plum Door|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Plum Door|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Plum Door|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Plum Door|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Plum Door|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "_Plum Door Top": {
        ttb: 3600,
        itemTexture: "plum_door",
        harvestType: "wood",
        model: "door",
        drops: "Plum Door",
        rootMetaDesc: "_Plum Door Top|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "_Plum Door Top"
      },
      "_Plum Door Top|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Plum Door"
      },
      "_Plum Door Top|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Plum Door"
      },
      "_Plum Door Top|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Plum Door"
      },
      "_Plum Door Top|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Plum Door"
      },
      "_Plum Door Top|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Plum Door"
      },
      "_Plum Door Top|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Plum Door"
      },
      "_Plum Door Top|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Plum Door"
      },
      "Cedar Door": {
        displayName: {
          translationKey: "item:cedarDoor"
        },
        ttb: 3600,
        itemTexture: "cedar_door",
        model: "door",
        harvestType: "wood",
        rootMetaDesc: "Cedar Door|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "Cedar Door"
      },
      "Cedar Door|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Cedar Door|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Cedar Door|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Cedar Door|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Cedar Door|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Cedar Door|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Cedar Door|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "_Cedar Door Top": {
        ttb: 3600,
        itemTexture: "cedar_door",
        harvestType: "wood",
        model: "door",
        drops: "Cedar Door",
        rootMetaDesc: "_Cedar Door Top|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "_Cedar Door Top"
      },
      "_Cedar Door Top|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cedar Door"
      },
      "_Cedar Door Top|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cedar Door"
      },
      "_Cedar Door Top|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cedar Door"
      },
      "_Cedar Door Top|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cedar Door"
      },
      "_Cedar Door Top|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cedar Door"
      },
      "_Cedar Door Top|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cedar Door"
      },
      "_Cedar Door Top|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cedar Door"
      },
      "Aspen Door": {
        displayName: {
          translationKey: "item:aspenDoor"
        },
        ttb: 3600,
        itemTexture: "aspen_door",
        model: "door",
        harvestType: "wood",
        rootMetaDesc: "Aspen Door|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "Aspen Door"
      },
      "Aspen Door|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Aspen Door|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Aspen Door|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Aspen Door|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Aspen Door|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Aspen Door|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Aspen Door|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "_Aspen Door Top": {
        ttb: 3600,
        itemTexture: "aspen_door",
        harvestType: "wood",
        model: "door",
        drops: "Aspen Door",
        rootMetaDesc: "_Aspen Door Top|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "_Aspen Door Top"
      },
      "_Aspen Door Top|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Aspen Door"
      },
      "_Aspen Door Top|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Aspen Door"
      },
      "_Aspen Door Top|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Aspen Door"
      },
      "_Aspen Door Top|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Aspen Door"
      },
      "_Aspen Door Top|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Aspen Door"
      },
      "_Aspen Door Top|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Aspen Door"
      },
      "_Aspen Door Top|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Aspen Door"
      },
      "Jungle Door": {
        displayName: {
          translationKey: "item:jungleDoor"
        },
        ttb: 3600,
        itemTexture: "jungle_door",
        model: "door",
        harvestType: "wood",
        rootMetaDesc: "Jungle Door|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "Jungle Door"
      },
      "Jungle Door|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Jungle Door|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Jungle Door|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Jungle Door|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Jungle Door|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Jungle Door|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Jungle Door|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "_Jungle Door Top": {
        ttb: 3600,
        itemTexture: "jungle_door",
        harvestType: "wood",
        model: "door",
        drops: "Jungle Door",
        rootMetaDesc: "_Jungle Door Top|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "_Jungle Door Top"
      },
      "_Jungle Door Top|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Jungle Door"
      },
      "_Jungle Door Top|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Jungle Door"
      },
      "_Jungle Door Top|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Jungle Door"
      },
      "_Jungle Door Top|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Jungle Door"
      },
      "_Jungle Door Top|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Jungle Door"
      },
      "_Jungle Door Top|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Jungle Door"
      },
      "_Jungle Door Top|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Jungle Door"
      },
      "Palm Door": {
        displayName: {
          translationKey: "item:palmDoor"
        },
        ttb: 3600,
        itemTexture: "palm_door",
        model: "door",
        harvestType: "wood",
        rootMetaDesc: "Palm Door|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "Palm Door"
      },
      "Palm Door|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Palm Door|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Palm Door|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Palm Door|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Palm Door|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Palm Door|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Palm Door|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "_Palm Door Top": {
        ttb: 3600,
        itemTexture: "palm_door",
        harvestType: "wood",
        model: "door",
        drops: "Palm Door",
        rootMetaDesc: "_Palm Door Top|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "_Palm Door Top"
      },
      "_Palm Door Top|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Palm Door"
      },
      "_Palm Door Top|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Palm Door"
      },
      "_Palm Door Top|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Palm Door"
      },
      "_Palm Door Top|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Palm Door"
      },
      "_Palm Door Top|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Palm Door"
      },
      "_Palm Door Top|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Palm Door"
      },
      "_Palm Door Top|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Palm Door"
      },
      "Pine Trapdoor": {
        displayName: {
          translationKey: "item:pineTrapdoor"
        },
        ttb: 2800,
        itemTexture: "pine_trapdoor",
        model: "trapdoor",
        harvestType: "wood",
        rootMetaDesc: "Pine Trapdoor|meta|rot1|closed",
        blockModel: "Pine Trapdoor",
        heldItemScale: .5,
        blockModelItem: !0
      },
      "Pine Trapdoor|meta|rot1|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Pine Trapdoor|meta|rot2|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Pine Trapdoor|meta|rot2|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Pine Trapdoor|meta|rot3|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Pine Trapdoor|meta|rot3|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Pine Trapdoor|meta|rot4|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Pine Trapdoor|meta|rot4|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Plum Trapdoor": {
        displayName: {
          translationKey: "item:plumTrapdoor"
        },
        ttb: 2800,
        itemTexture: "plum_trapdoor",
        model: "trapdoor",
        harvestType: "wood",
        rootMetaDesc: "Plum Trapdoor|meta|rot1|closed",
        blockModel: "Plum Trapdoor",
        heldItemScale: .5,
        blockModelItem: !0
      },
      "Plum Trapdoor|meta|rot1|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Plum Trapdoor|meta|rot2|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Plum Trapdoor|meta|rot2|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Plum Trapdoor|meta|rot3|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Plum Trapdoor|meta|rot3|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Plum Trapdoor|meta|rot4|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Plum Trapdoor|meta|rot4|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Cedar Trapdoor": {
        displayName: {
          translationKey: "item:cedarTrapdoor"
        },
        ttb: 2800,
        itemTexture: "cedar_trapdoor",
        model: "trapdoor",
        harvestType: "wood",
        rootMetaDesc: "Cedar Trapdoor|meta|rot1|closed",
        blockModel: "Cedar Trapdoor",
        heldItemScale: .5,
        blockModelItem: !0
      },
      "Cedar Trapdoor|meta|rot1|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Cedar Trapdoor|meta|rot2|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Cedar Trapdoor|meta|rot2|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Cedar Trapdoor|meta|rot3|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Cedar Trapdoor|meta|rot3|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Cedar Trapdoor|meta|rot4|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Cedar Trapdoor|meta|rot4|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Aspen Trapdoor": {
        displayName: {
          translationKey: "item:aspenTrapdoor"
        },
        ttb: 2800,
        itemTexture: "aspen_trapdoor",
        model: "trapdoor",
        harvestType: "wood",
        rootMetaDesc: "Aspen Trapdoor|meta|rot1|closed",
        blockModel: "Aspen Trapdoor",
        heldItemScale: .5,
        blockModelItem: !0
      },
      "Aspen Trapdoor|meta|rot1|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Aspen Trapdoor|meta|rot2|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Aspen Trapdoor|meta|rot2|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Aspen Trapdoor|meta|rot3|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Aspen Trapdoor|meta|rot3|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Aspen Trapdoor|meta|rot4|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Aspen Trapdoor|meta|rot4|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Jungle Trapdoor": {
        displayName: {
          translationKey: "item:jungleTrapdoor"
        },
        ttb: 2800,
        itemTexture: "jungle_trapdoor",
        model: "trapdoor",
        harvestType: "wood",
        rootMetaDesc: "Jungle Trapdoor|meta|rot1|closed",
        blockModel: "Jungle Trapdoor",
        heldItemScale: .5,
        blockModelItem: !0
      },
      "Jungle Trapdoor|meta|rot1|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Jungle Trapdoor|meta|rot2|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Jungle Trapdoor|meta|rot2|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Jungle Trapdoor|meta|rot3|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Jungle Trapdoor|meta|rot3|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Jungle Trapdoor|meta|rot4|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Jungle Trapdoor|meta|rot4|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Palm Trapdoor": {
        displayName: {
          translationKey: "item:palmTrapdoor"
        },
        ttb: 2800,
        itemTexture: "palm_trapdoor",
        model: "trapdoor",
        harvestType: "wood",
        rootMetaDesc: "Palm Trapdoor|meta|rot1|closed",
        blockModel: "Palm Trapdoor",
        heldItemScale: .5,
        blockModelItem: !0
      },
      "Palm Trapdoor|meta|rot1|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Palm Trapdoor|meta|rot2|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Palm Trapdoor|meta|rot2|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Palm Trapdoor|meta|rot3|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Palm Trapdoor|meta|rot3|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Palm Trapdoor|meta|rot4|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Palm Trapdoor|meta|rot4|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Red Sand": {
        displayName: {
          translationKey: "item:redSand"
        },
        ttb: 600,
        textureInfo: "red_sand",
        harvestType: "granule",
        soundType: {
          break: "sand",
          place: "sand"
        }
      },
      "Red Sandstone Bricks": {
        displayName: {
          translationKey: "item:redSandstoneBricks"
        },
        ttb: 960,
        textureInfo: "red_sandstone_brick",
        harvestType: "rock"
      },
      "Rocky Dirt": {
        displayName: {
          translationKey: "item:rockyDirt"
        },
        ttb: 600,
        textureInfo: "rocky_dirt",
        harvestType: "granule"
      },
      "Autumn Maple Leaves": {
        displayName: {
          translationKey: "item:autumnMapleLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_maple_autumn",
        harvestType: "cuttable"
      },
      "Autumn Maple Leaves|TreeCanopy": {
        ttb: 350,
        textureInfo: "leaves_maple_autumn",
        harvestType: "cuttable",
        drops: "Autumn Maple Leaves"
      },
      ...(0, ZU.Nb)("Fallen Maple Leaves", {
        displayName: {
          translationKey: "item:fallenMapleLeaves"
        },
        ttb: 350,
        textureInfo: ["fallen_maple_leaves_side", "leaves_maple_autumn"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        solid: !1,
        harvestType: "cuttable",
        rootMetaDesc: "Fallen Maple Leaves|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Maple Slab", {
        displayName: {
          translationKey: "item:mapleSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_maple_side", "planks_maple"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "wood",
        slabFullBlock: "Maple Wood Planks",
        rootMetaDesc: "Maple Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Pine Slab", {
        displayName: {
          translationKey: "item:pineSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_pine_side", "planks_pine"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "wood",
        slabFullBlock: "Pine Wood Planks",
        rootMetaDesc: "Pine Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Plum Slab", {
        displayName: {
          translationKey: "item:plumSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_plum_side", "planks_plum"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "wood",
        slabFullBlock: "Plum Wood Planks",
        rootMetaDesc: "Plum Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Cedar Slab", {
        displayName: {
          translationKey: "item:cedarSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_cedar_side", "planks_cedar"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "wood",
        slabFullBlock: "Cedar Wood Planks",
        rootMetaDesc: "Cedar Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Aspen Slab", {
        displayName: {
          translationKey: "item:aspenSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_aspen_side", "planks_aspen"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "wood",
        slabFullBlock: "Aspen Wood Planks",
        rootMetaDesc: "Aspen Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Jungle Slab", {
        displayName: {
          translationKey: "item:jungleSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_jungle_side", "planks_jungle"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "wood",
        slabFullBlock: "Jungle Wood Planks",
        rootMetaDesc: "Jungle Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Palm Slab", {
        displayName: {
          translationKey: "item:palmSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_palm_side", "planks_palm"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "wood",
        slabFullBlock: "Palm Wood Planks",
        rootMetaDesc: "Palm Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Dirt Slab", {
        displayName: {
          translationKey: "item:dirtSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_dirt_side", "dirt"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "granule",
        slabFullBlock: "Dirt",
        rootMetaDesc: "Dirt Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Grass Slab", {
        displayName: {
          translationKey: "item:grassSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_grass_top_side", "grass_top"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "granule",
        slabFullBlock: "Grass Block",
        rootMetaDesc: "Grass Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Messy Stone Slab", {
        displayName: {
          translationKey: "item:messyStoneSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_cobblestone_side", "messy_stone"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Messy Stone",
        rootMetaDesc: "Messy Stone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Stone Slab", {
        displayName: {
          translationKey: "item:stoneSlab"
        },
        ttb: 800,
        textureInfo: ["slab_stone_side", "stone"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Stone",
        rootMetaDesc: "Stone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Smooth Stone Slab", {
        displayName: {
          translationKey: "item:smoothStoneSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_smooth_stone_side", "smooth_stone"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Smooth Stone",
        rootMetaDesc: "Smooth Stone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Engraved Stone Slab", {
        displayName: {
          translationKey: "item:engravedStoneSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_stonebrick_carved_side", "stonebrick_carved"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Engraved Stone",
        rootMetaDesc: "Engraved Stone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Stone Bricks Slab", {
        displayName: {
          translationKey: "item:stoneBricksSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_stonebrick_side", "stonebrick"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Stone Bricks",
        rootMetaDesc: "Stone Bricks Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Mossy Stone Slab", {
        displayName: {
          translationKey: "item:mossyStoneSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_mossy_cobblestone_side", "mossy_cobblestone"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Mossy Messy Stone",
        rootMetaDesc: "Mossy Stone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Mossy Stone Bricks Slab", {
        displayName: {
          translationKey: "item:mossyStoneBricksSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_stonebrick_mossy_side", "stonebrick_mossy"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Mossy Stone Bricks",
        rootMetaDesc: "Mossy Stone Bricks Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Andesite Slab", {
        displayName: {
          translationKey: "item:andesiteSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_stone_andesite_side", "stone_andesite"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Andesite",
        rootMetaDesc: "Andesite Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Smooth Andesite Slab", {
        displayName: {
          translationKey: "item:smoothAndesiteSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_stone_andesite_smooth_side", "stone_andesite_smooth"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Smooth Andesite",
        rootMetaDesc: "Smooth Andesite Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Engraved Andesite Slab", {
        displayName: {
          translationKey: "item:engravedAndesiteSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_engraved_andesite_side", "engraved_andesite"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Engraved Andesite",
        rootMetaDesc: "Engraved Andesite Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Andesite Bricks Slab", {
        displayName: {
          translationKey: "item:andesiteBricksSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_andesite_brick_side", "andesite_brick"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Andesite Bricks",
        rootMetaDesc: "Andesite Bricks Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Diorite Slab", {
        displayName: {
          translationKey: "item:dioriteSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_stone_diorite_side", "stone_diorite"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Diorite",
        rootMetaDesc: "Diorite Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Smooth Diorite Slab", {
        displayName: {
          translationKey: "item:smoothDioriteSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_stone_diorite_smooth_side", "stone_diorite_smooth"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Smooth Diorite",
        rootMetaDesc: "Smooth Diorite Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Engraved Diorite Slab", {
        displayName: {
          translationKey: "item:engravedDioriteSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_engraved_diorite_side", "engraved_diorite"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Engraved Diorite",
        rootMetaDesc: "Engraved Diorite Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Diorite Bricks Slab", {
        displayName: {
          translationKey: "item:dioriteBricksSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_diorite_brick_side", "diorite_brick"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Diorite Bricks",
        rootMetaDesc: "Diorite Bricks Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Granite Slab", {
        displayName: {
          translationKey: "item:graniteSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_stone_granite_side", "stone_granite"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Granite",
        rootMetaDesc: "Granite Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Smooth Granite Slab", {
        displayName: {
          translationKey: "item:smoothGraniteSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_stone_granite_smooth_side", "stone_granite_smooth"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Smooth Granite",
        rootMetaDesc: "Smooth Granite Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Engraved Granite Slab", {
        displayName: {
          translationKey: "item:engravedGraniteSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_engraved_granite_side", "engraved_granite"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Engraved Granite",
        rootMetaDesc: "Engraved Granite Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Granite Bricks Slab", {
        displayName: {
          translationKey: "item:graniteBricksSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_granite_brick_side", "granite_brick"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Granite Bricks",
        rootMetaDesc: "Granite Bricks Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Sandstone Slab", {
        displayName: {
          translationKey: "item:sandstoneSlab"
        },
        ttb: 640,
        textureInfo: ["slab_sandstone_normal_side", "sandstone_normal"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Sandstone",
        rootMetaDesc: "Sandstone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Smooth Sandstone Slab", {
        displayName: {
          translationKey: "item:smoothSandstoneSlab"
        },
        ttb: 640,
        textureInfo: "sandstone_top",
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Smooth Sandstone",
        rootMetaDesc: "Smooth Sandstone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Engraved Sandstone Slab", {
        displayName: {
          translationKey: "item:engravedSandstoneSlab"
        },
        ttb: 640,
        textureInfo: ["slab_chiseled_sandstone_side", "chiseled_sandstone"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Engraved Sandstone",
        rootMetaDesc: "Engraved Sandstone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Marked Sandstone Slab", {
        displayName: {
          translationKey: "item:markedSandstoneSlab"
        },
        ttb: 640,
        textureInfo: ["slab_cut_sandstone_side", "cut_sandstone"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Marked Sandstone",
        rootMetaDesc: "Marked Sandstone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Sandstone Bricks Slab", {
        displayName: {
          translationKey: "item:sandstoneBricksSlab"
        },
        ttb: 640,
        textureInfo: ["slab_sandstone_brick_side", "sandstone_brick"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Sandstone Bricks",
        rootMetaDesc: "Sandstone Bricks Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Red Sandstone Slab", {
        displayName: {
          translationKey: "item:redSandstoneSlab"
        },
        ttb: 640,
        textureInfo: ["slab_red_sandstone_side", "red_sandstone"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Red Sandstone",
        rootMetaDesc: "Red Sandstone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Smooth Red Sandstone Slab", {
        displayName: {
          translationKey: "item:smoothRedSandstoneSlab"
        },
        ttb: 640,
        textureInfo: "red_sandstone_top",
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Smooth Red Sandstone",
        rootMetaDesc: "Smooth Red Sandstone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Engraved Red Sandstone Slab", {
        displayName: {
          translationKey: "item:engravedRedSandstoneSlab"
        },
        ttb: 640,
        textureInfo: ["slab_chiseled_red_sandstone_side", "chiseled_red_sandstone"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Engraved Red Sandstone",
        rootMetaDesc: "Engraved Red Sandstone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Marked Red Sandstone Slab", {
        displayName: {
          translationKey: "item:markedRedSandstoneSlab"
        },
        ttb: 640,
        textureInfo: ["slab_cut_red_sandstone_side", "cut_red_sandstone"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Marked Red Sandstone",
        rootMetaDesc: "Marked Red Sandstone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Red Sandstone Bricks Slab", {
        displayName: {
          translationKey: "item:redSandstoneBricksSlab"
        },
        ttb: 640,
        textureInfo: ["slab_red_sandstone_brick_side", "red_sandstone_brick"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Red Sandstone Bricks",
        rootMetaDesc: "Red Sandstone Bricks Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Bricks Slab", {
        displayName: {
          translationKey: "item:bricksSlab"
        },
        ttb: 1600,
        textureInfo: ["slab_brick_side", "brick"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Bricks",
        rootMetaDesc: "Bricks Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Nb)("Ice Bricks Slab", {
        displayName: {
          translationKey: "item:iceBricksSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_ice_brick_side", "ice_brick"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Ice Bricks",
        rootMetaDesc: "Ice Bricks Slab|meta|rot1|bot",
        harvestLevel: 0,
        stoodOnSpeedMultiplier: 1.4
      }),
      "Vines|meta|rot1|Growing": {
        ttb: 225,
        itemTexture: "vine_coloured",
        harvestType: "cuttable",
        model: "rotatableOffset",
        solid: !1,
        rootMetaDesc: "Vines|meta|rot1|Growing",
        blockModel: "Vines",
        modelScale: 10,
        heldItemScale: 10,
        blockModelItem: !0
      },
      "Vines|meta|rot2|Growing": {
        ttb: 225,
        itemTexture: "vine_coloured",
        harvestType: "cuttable",
        model: "rotatableOffset",
        solid: !1,
        modelScale: 10,
        heldItemScale: 10
      },
      "Vines|meta|rot3|Growing": {
        ttb: 225,
        itemTexture: "vine_coloured",
        harvestType: "cuttable",
        model: "rotatableOffset",
        solid: !1,
        modelScale: 10,
        heldItemScale: 10
      },
      "Vines|meta|rot4|Growing": {
        ttb: 225,
        itemTexture: "vine_coloured",
        harvestType: "cuttable",
        model: "rotatableOffset",
        solid: !1,
        modelScale: 10,
        heldItemScale: 10
      },
      "Cactus|Growing": {
        ttb: 300,
        textureInfo: "small_cactus",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "small_cactus"
      },
      "Fat Cactus|Growing": {
        ttb: 400,
        textureInfo: "cactus_top",
        harvestType: "cuttable",
        damage: 22
      },
      "Plum Block": {
        displayName: {
          translationKey: "item:plumBlock"
        },
        ttb: 600,
        textureInfo: ["plum_block_side", "plum_block_top", "plum_block_bottom"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "wood"
      },
      "Coconut Block": {
        displayName: {
          translationKey: "item:coconutBlock"
        },
        ttb: 600,
        textureInfo: ["coconut_block_side", "coconut_block_top", "coconut_block_bottom"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "wood"
      },
      "Pear Log": {
        displayName: {
          translationKey: "item:pearLog"
        },
        ttb: 2400,
        textureInfo: "log_pear",
        harvestType: "wood"
      },
      "Pear Wood Planks": {
        displayName: {
          translationKey: "item:pearWoodPlanks"
        },
        ttb: 1800,
        textureInfo: "planks_pear",
        harvestType: "wood"
      },
      "Pear Leaves": {
        displayName: {
          translationKey: "item:pearLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_pear",
        harvestType: "cuttable"
      },
      "Pear Door": {
        displayName: {
          translationKey: "item:pearDoor"
        },
        ttb: 3600,
        itemTexture: "pear_door",
        model: "door",
        harvestType: "wood",
        rootMetaDesc: "Pear Door|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "Pear Door"
      },
      "Pear Door|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Pear Door|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Pear Door|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Pear Door|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Pear Door|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Pear Door|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Pear Door|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "_Pear Door Top": {
        ttb: 3600,
        itemTexture: "pear_door",
        harvestType: "wood",
        model: "door",
        drops: "Pear Door",
        rootMetaDesc: "_Pear Door Top|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "_Pear Door Top"
      },
      "_Pear Door Top|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pear Door"
      },
      "_Pear Door Top|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pear Door"
      },
      "_Pear Door Top|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pear Door"
      },
      "_Pear Door Top|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pear Door"
      },
      "_Pear Door Top|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pear Door"
      },
      "_Pear Door Top|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pear Door"
      },
      "_Pear Door Top|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Pear Door"
      },
      "Pear Trapdoor": {
        displayName: {
          translationKey: "item:pearTrapdoor"
        },
        ttb: 2800,
        itemTexture: "pear_trapdoor",
        model: "trapdoor",
        harvestType: "wood",
        rootMetaDesc: "Pear Trapdoor|meta|rot1|closed",
        blockModel: "Pear Trapdoor",
        heldItemScale: .5,
        blockModelItem: !0
      },
      "Pear Trapdoor|meta|rot1|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Pear Trapdoor|meta|rot2|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Pear Trapdoor|meta|rot2|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Pear Trapdoor|meta|rot3|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Pear Trapdoor|meta|rot3|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Pear Trapdoor|meta|rot4|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Pear Trapdoor|meta|rot4|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Pear Sapling": {
        displayName: {
          translationKey: "item:pearSapling"
        },
        ttb: 1,
        textureInfo: "pear_sapling",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "pear_sapling"
      },
      "Pear Log|TreeBase|Pear": {
        ttb: 2400,
        textureInfo: "log_pear",
        harvestType: "wood",
        drops: "Pear Log"
      },
      "Pear Leaves|TreeCanopy": {
        ttb: 350,
        textureInfo: "leaves_pear",
        harvestType: "cuttable",
        drops: "Pear Leaves"
      },
      ...(0, ZU.Nb)("Pear Slab", {
        displayName: {
          translationKey: "item:pearSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_pear_side", "planks_pear"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "wood",
        slabFullBlock: "Pear Wood Planks",
        rootMetaDesc: "Pear Slab|meta|rot1|bot"
      }),
      "Pear Block": {
        displayName: {
          translationKey: "item:pearBlock"
        },
        ttb: 600,
        textureInfo: ["pear_block_side", "pear_block_top", "pear_block_bottom"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "wood"
      },
      "Compressed Messy Stone": {
        displayName: {
          translationKey: "item:compressedMessyStone"
        },
        ttb: 12e3,
        textureInfo: "compressed_messy_stone",
        harvestType: "rock"
      },
      "Extra Compressed Messy Stone": {
        displayName: {
          translationKey: "item:extraCompressedMessyStone"
        },
        ttb: 24e3,
        textureInfo: "extra_compressed_messy_stone",
        harvestType: "rock"
      },
      "Super Compressed Messy Stone": {
        displayName: {
          translationKey: "item:superCompressedMessyStone"
        },
        ttb: 36e3,
        textureInfo: "super_compressed_messy_stone",
        harvestType: "rock"
      },
      "Hyper Compressed Messy Stone": {
        displayName: {
          translationKey: "item:hyperCompressedMessyStone"
        },
        ttb: 48e3,
        textureInfo: "hyper_compressed_messy_stone",
        harvestType: "rock"
      },
      "Ultra Compressed Messy Stone": {
        displayName: {
          translationKey: "item:ultraCompressedMessyStone"
        },
        ttb: 6e4,
        textureInfo: "ultra_compressed_messy_stone",
        harvestType: "rock"
      },
      "Mega Compressed Messy Stone": {
        displayName: {
          translationKey: "item:megaCompressedMessyStone"
        },
        ttb: 72e3,
        textureInfo: "mega_compressed_messy_stone",
        harvestType: "rock"
      },
      ...(0, ZU.Gb)("Board", {
        displayName: {
          translationKey: "item:board"
        },
        ttb: 1200,
        itemTexture: "board",
        model: "rotatableOffset",
        harvestType: "wood",
        solid: !1,
        rootMetaDesc: "Board|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: .8,
        blockModel: "Board"
      }),
      Net: {
        displayName: {
          translationKey: "item:net"
        },
        ttb: 400,
        textureInfo: "net",
        model: "CentreCross",
        heldItemScale: 1,
        solid: !1,
        harvestType: "wood",
        description: {
          translationKey: "item:netDescription"
        },
        itemTexture: "net"
      },
      Cobweb: {
        displayName: {
          translationKey: "item:cobweb"
        },
        ttb: 300,
        textureInfo: "cobweb",
        model: "CentreCross",
        heldItemScale: 1,
        solid: !1,
        harvestType: "cuttable",
        description: {
          translationKey: "item:cobwebDescription"
        },
        itemTexture: "cobweb"
      },
      "Brown Mushroom Block": {
        displayName: {
          translationKey: "item:brownMushroomBlock"
        },
        ttb: 1200,
        textureInfo: "brown_mushroom_block",
        harvestType: "cuttable"
      },
      "Red Mushroom Block": {
        displayName: {
          translationKey: "item:redMushroomBlock"
        },
        ttb: 1200,
        textureInfo: "red_mushroom_block",
        harvestType: "cuttable"
      },
      "Mushroom Stem": {
        displayName: {
          translationKey: "item:mushroomStem"
        },
        ttb: 1200,
        textureInfo: "mushroom_stem",
        harvestType: "cuttable"
      },
      "Fireball Block": {
        displayName: {
          translationKey: "item:fireballBlock"
        },
        ttb: 1,
        textureInfo: "fireball_block",
        harvestType: "rock",
        unlitStandaloneMesh: !0
      },
      "Iceball Block": {
        displayName: {
          translationKey: "item:iceballBlock"
        },
        ttb: 1,
        textureInfo: "iceball_block",
        harvestType: "rock",
        unlitStandaloneMesh: !0
      },
      "Watermelon Seeds": {
        displayName: {
          translationKey: "item:watermelonSeeds"
        },
        ttb: 400,
        textureInfo: "melon_stem",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "watermelon_seeds",
        description: {
          translationKey: "item:watermelonSeedsDescription"
        }
      },
      "Watermelon Seeds|Growing": {
        ttb: 400,
        textureInfo: "melon_stem",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: "Watermelon Seeds"
      },
      ...(0, ZU.Gb)("Attached Watermelon Stem", {
        displayName: {
          translationKey: "item:attachedWatermelonStem"
        },
        ttb: 400,
        textureInfo: ["attached_melon_stem_wrapper", "attached_melon_stem"],
        model: "CustomPlanes|rotatable",
        solid: !1,
        harvestType: "cuttable",
        drops: "Watermelon Seeds",
        rootMetaDesc: "Attached Watermelon Stem|meta|rot1",
        customPlanesInfo: [{
          textureIdx: 0,
          yRot: Math.PI / 4
        }, {
          textureIdx: 0,
          yRot: 3 * Math.PI / 4
        }, {
          textureIdx: 1,
          yRot: 3 * Math.PI / 2
        }]
      }),
      "Pumpkin Seeds": {
        displayName: {
          translationKey: "item:pumpkinSeeds"
        },
        ttb: 400,
        textureInfo: "melon_stem",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "pumpkin_seeds",
        description: {
          translationKey: "item:pumpkinSeedsDescription"
        }
      },
      "Pumpkin Seeds|Growing": {
        ttb: 400,
        textureInfo: "melon_stem",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: "Pumpkin Seeds"
      },
      ...(0, ZU.Gb)("Attached Pumpkin Stem", {
        displayName: {
          translationKey: "item:attachedPumpkinStem"
        },
        ttb: 400,
        textureInfo: ["attached_melon_stem_wrapper", "attached_melon_stem"],
        model: "CustomPlanes|rotatable",
        solid: !1,
        harvestType: "cuttable",
        drops: "Pumpkin Seeds",
        rootMetaDesc: "Attached Pumpkin Stem|meta|rot1",
        customPlanesInfo: [{
          textureIdx: 0,
          yRot: Math.PI / 4
        }, {
          textureIdx: 0,
          yRot: 3 * Math.PI / 4
        }, {
          textureIdx: 1,
          yRot: 3 * Math.PI / 2
        }]
      }),
      Pumpkin: {
        displayName: {
          translationKey: "item:pumpkin"
        },
        ttb: 1200,
        textureInfo: ["pumpkin_side", "pumpkin_top"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "wood"
      },
      ...(0, ZU.Kb)("Carved Pumpkin", {
        displayName: {
          translationKey: "item:carvedPumpkin"
        },
        ttb: 1200,
        textureInfo: ["carved_pumpkin", "pumpkin_side", "pumpkin_top"],
        harvestType: "wood",
        rootMetaDesc: "Carved Pumpkin|meta|rot1"
      }),
      ...(0, ZU.Kb)("Jack o'Lantern", {
        displayName: {
          translationKey: "item:jackO'Lantern"
        },
        ttb: 1200,
        textureInfo: ["pumpkin_face_on", "pumpkin_side", "pumpkin_top"],
        harvestType: "wood",
        rootMetaDesc: "Jack o'Lantern|meta|rot1",
        mR: [14, 10, 4]
      }),
      "Melon Seeds": {
        displayName: {
          translationKey: "item:melonSeeds"
        },
        ttb: 400,
        textureInfo: "melon_stem",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "melon_seeds",
        description: {
          translationKey: "item:melonSeedsDescription"
        }
      },
      "Melon Seeds|Growing": {
        ttb: 400,
        textureInfo: "melon_stem",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: "Melon Seeds"
      },
      ...(0, ZU.Gb)("Attached Melon Stem", {
        displayName: {
          translationKey: "item:attachedMelonStem"
        },
        ttb: 400,
        textureInfo: ["attached_melon_stem_wrapper", "attached_melon_stem"],
        model: "CustomPlanes|rotatable",
        solid: !1,
        harvestType: "cuttable",
        drops: "Melon Seeds",
        rootMetaDesc: "Attached Melon Stem|meta|rot1",
        customPlanesInfo: [{
          textureIdx: 0,
          yRot: Math.PI / 4
        }, {
          textureIdx: 0,
          yRot: 3 * Math.PI / 4
        }, {
          textureIdx: 1,
          yRot: 3 * Math.PI / 2
        }]
      }),
      Melon: {
        displayName: {
          translationKey: "item:melon"
        },
        ttb: 1200,
        textureInfo: ["melon_side", "melon_top"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "wood"
      },
      "Iron Watermelon": {
        displayName: {
          translationKey: "item:ironWatermelon"
        },
        ttb: 1200,
        textureInfo: ["iron_watermelon_side", "iron_watermelon_top"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "rock"
      },
      ...tU,
      ...(0, ZU.Gb)("Potion Table", {
        displayName: {
          translationKey: "item:potionTable"
        },
        ttb: 1200,
        harvestType: "rock",
        harvestLevel: 0,
        rootMetaDesc: "Potion Table|meta|rot1",
        description: {
          translationKey: "item:potionTableDescription"
        },
        ...GU("Potion Table", "potion_table", {
          textureAnimation: {
            frames: 4,
            animationInterval: 200
          }
        })
      }),
      ...(0, ZU.Gb)("Pine Ladder", {
        displayName: {
          translationKey: "item:pineLadder"
        },
        ttb: 1e3,
        itemTexture: "ladder_pine",
        model: "rotatableOffset",
        harvestType: "wood",
        rootMetaDesc: "Pine Ladder|meta|rot1",
        modelScale: 10,
        solid: !1,
        blockModel: "Pine Ladder",
        heldItemScale: 10,
        blockModelItem: !0,
        rotatableOffsetAmt: .375
      }),
      ...(0, ZU.Gb)("Plum Ladder", {
        displayName: {
          translationKey: "item:plumLadder"
        },
        ttb: 1e3,
        itemTexture: "ladder_plum",
        model: "rotatableOffset",
        harvestType: "wood",
        rootMetaDesc: "Plum Ladder|meta|rot1",
        modelScale: 10,
        solid: !1,
        blockModel: "Plum Ladder",
        heldItemScale: 10,
        blockModelItem: !0,
        rotatableOffsetAmt: .375
      }),
      ...(0, ZU.Gb)("Cedar Ladder", {
        displayName: {
          translationKey: "item:cedarLadder"
        },
        ttb: 1e3,
        itemTexture: "ladder_cedar",
        model: "rotatableOffset",
        harvestType: "wood",
        rootMetaDesc: "Cedar Ladder|meta|rot1",
        modelScale: 10,
        solid: !1,
        blockModel: "Cedar Ladder",
        heldItemScale: 10,
        blockModelItem: !0
      }),
      ...(0, ZU.Gb)("Aspen Ladder", {
        displayName: {
          translationKey: "item:aspenLadder"
        },
        ttb: 1e3,
        itemTexture: "ladder_aspen",
        model: "rotatableOffset",
        harvestType: "wood",
        rootMetaDesc: "Aspen Ladder|meta|rot1",
        modelScale: 10,
        solid: !1,
        blockModel: "Aspen Ladder",
        heldItemScale: 10,
        blockModelItem: !0
      }),
      ...(0, ZU.Gb)("Jungle Ladder", {
        displayName: {
          translationKey: "item:jungleLadder"
        },
        ttb: 1e3,
        itemTexture: "ladder_jungle",
        model: "rotatableOffset",
        harvestType: "wood",
        rootMetaDesc: "Jungle Ladder|meta|rot1",
        modelScale: 10,
        solid: !1,
        blockModel: "Jungle Ladder",
        heldItemScale: 10,
        blockModelItem: !0,
        rotatableOffsetAmt: .375
      }),
      ...(0, ZU.Gb)("Palm Ladder", {
        displayName: {
          translationKey: "item:palmLadder"
        },
        ttb: 1e3,
        itemTexture: "ladder_palm",
        model: "rotatableOffset",
        harvestType: "wood",
        rootMetaDesc: "Palm Ladder|meta|rot1",
        modelScale: 10,
        solid: !1,
        blockModel: "Palm Ladder",
        heldItemScale: 10,
        blockModelItem: !0
      }),
      ...(0, ZU.Gb)("Pear Ladder", {
        displayName: {
          translationKey: "item:pearLadder"
        },
        ttb: 1e3,
        itemTexture: "ladder_pear",
        model: "rotatableOffset",
        harvestType: "wood",
        rootMetaDesc: "Pear Ladder|meta|rot1",
        modelScale: 10,
        solid: !1,
        blockModel: "Pear Ladder",
        heldItemScale: 10,
        blockModelItem: !0
      }),
      "Black Carpet": {
        displayName: {
          translationKey: "item:blackCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_black_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_black_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Blue Carpet": {
        displayName: {
          translationKey: "item:blueCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_blue_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_blue_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Brown Carpet": {
        displayName: {
          translationKey: "item:brownCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_brown_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_brown_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Cyan Carpet": {
        displayName: {
          translationKey: "item:cyanCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_cyan_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_cyan_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Gray Carpet": {
        displayName: {
          translationKey: "item:grayCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_gray_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_gray_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Light Gray Carpet": {
        displayName: {
          translationKey: "item:lightGrayCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_light_gray_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_light_gray_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Green Carpet": {
        displayName: {
          translationKey: "item:greenCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_green_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_green_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Light Blue Carpet": {
        displayName: {
          translationKey: "item:lightBlueCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_light_blue_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_light_blue_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Lime Carpet": {
        displayName: {
          translationKey: "item:limeCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_lime_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_lime_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Magenta Carpet": {
        displayName: {
          translationKey: "item:magentaCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_magenta_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_magenta_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Orange Carpet": {
        displayName: {
          translationKey: "item:orangeCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_orange_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_orange_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Pink Carpet": {
        displayName: {
          translationKey: "item:pinkCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_pink_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_pink_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Purple Carpet": {
        displayName: {
          translationKey: "item:purpleCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_purple_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_purple_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Red Carpet": {
        displayName: {
          translationKey: "item:redCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_red_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_red_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "White Carpet": {
        displayName: {
          translationKey: "item:whiteCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_white_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_white_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      "Yellow Carpet": {
        displayName: {
          translationKey: "item:yellowCarpet"
        },
        ttb: 300,
        itemTexture: "carpet_yellow_icon",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        lN: iU,
        blockModel: "carpet_yellow_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      ...(0, ZU.D)("Bookshelf", {
        displayName: {
          translationKey: "item:bookshelf"
        },
        ttb: 1800,
        textureInfo: ["bookshelf", "planks_maple"],
        texturePerSide: [1, 1, 1, 1, 0, 0],
        harvestType: "wood",
        drops: null,
        rootMetaDesc: "Bookshelf|meta|rot1|books6"
      }),
      ...(0, ZU.cb)("Mailbox", {
        displayName: {
          translationKey: "item:mailbox"
        },
        ttb: 4200,
        textureInfo: ["mailbox_front", "mailbox_side"],
        texturePerSide: [1, 1, 1, 1, 0, 1],
        harvestType: "wood",
        rootMetaDesc: "Mailbox|meta|rot1|empty",
        description: {
          translationKey: "item:mailboxDescription"
        }
      }),
      Rice: {
        displayName: {
          translationKey: "item:rice"
        },
        ttb: 400,
        textureInfo: "rice_stage0",
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "rice",
        description: {
          translationKey: "item:riceDescription"
        }
      },
      ...(0, ZU.xb)("Rice", {
        displayName: {
          translationKey: "item:rice"
        },
        ttb: 400,
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        drops: "Rice"
      }, ["rice_stage2", "rice_stage3", "rice_stage4", "rice_stage5", "rice_stage6"]),
      "Rice|FreshlyGrown": {
        ttb: 400,
        textureInfo: "rice_stage7",
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        onMinedAura: 5
      },
      Cranberries: {
        displayName: {
          translationKey: "item:cranberries"
        },
        ttb: 400,
        textureInfo: "berry_bush_stage0",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "cranberries",
        description: {
          translationKey: "item:cranberriesDescription"
        }
      },
      ...(0, ZU.xb)("Cranberries", {
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: "Cranberries"
      }, ["berry_bush_stage1", "berry_bush_stage2"], {
        2: {
          onMinedAura: 5
        }
      }),
      "Red Mushroom": {
        displayName: {
          translationKey: "item:redMushroom"
        },
        ttb: 400,
        textureInfo: "red_mushroom",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "red_mushroom"
      },
      "Brown Mushroom": {
        displayName: {
          translationKey: "item:brownMushroom"
        },
        ttb: 400,
        textureInfo: "brown_mushroom",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "brown_mushroom"
      },
      "Cotton Seeds": {
        displayName: {
          translationKey: "item:cottonSeeds"
        },
        ttb: 400,
        textureInfo: "cotton_plant_stage0",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "cotton_seeds",
        description: {
          translationKey: "item:cottonSeedsDescription"
        }
      },
      ...(0, ZU.xb)("Cotton", {
        displayName: {
          translationKey: "item:cotton"
        },
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: "Cotton Seeds"
      }, ["cotton_plant_stage1", "cotton_plant_stage2", "cotton_plant_stage3"], {
        3: {
          onMinedAura: 5
        }
      }),
      "Tribe Protector": {
        displayName: {
          translationKey: "item:tribeProtector"
        },
        ttb: 5e3,
        textureInfo: "protector_tribe",
        harvestType: "rock",
        description: {
          translationKey: "item:tribeProtectorDescription"
        }
      },
      "Tall Grass": {
        displayName: {
          translationKey: "item:tallGrass"
        },
        ttb: 1,
        textureInfo: "tall_grass_bottom",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        drops: null,
        specialToolDrop: {
          tool: "Shears",
          drops: "Tall Grass"
        },
        itemTexture: "tall_grass_bottom",
        canBePlacedOver: !0
      },
      "Tall Grass|Top": {
        ttb: 1,
        textureInfo: "tall_grass_top",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        drops: null,
        specialToolDrop: {
          tool: "Shears",
          drops: "Tall Grass"
        },
        itemTexture: "tall_grass_top",
        canBePlacedOver: !0
      },
      "Faction Protector": {
        ttb: 5e3,
        textureInfo: "protector_faction",
        harvestType: "rock",
        description: "Prevents other factions from changing blocks and\nopening chests in the placed chunk"
      },
      "Barkless Palm Log": {
        displayName: {
          translationKey: "item:barklessPalmLog"
        },
        ttb: 2e3,
        textureInfo: "stripped_palm_log",
        harvestType: "wood"
      },
      "Barkless Pear Log": {
        displayName: {
          translationKey: "item:barklessPearLog"
        },
        ttb: 2e3,
        textureInfo: "stripped_pear_log",
        harvestType: "wood"
      },
      "Barkless Maple Log|TreeBase|Maple": {
        ttb: 2e3,
        textureInfo: "stripped_maple_log",
        harvestType: "wood",
        drops: "Barkless Maple Log"
      },
      "Barkless Plum Log|TreeBase|Plum": {
        ttb: 2e3,
        textureInfo: "stripped_plum_log",
        harvestType: "wood",
        drops: "Barkless Plum Log"
      },
      "Barkless Cedar Log|TreeBase|Cedar": {
        ttb: 2e3,
        textureInfo: "stripped_cedar_log",
        harvestType: "wood",
        drops: "Barkless Cedar Log"
      },
      "Barkless Aspen Log|TreeBase|Aspen": {
        ttb: 2e3,
        textureInfo: "stripped_aspen_log",
        harvestType: "wood",
        drops: "Barkless Aspen Log"
      },
      "Barkless Jungle Log|TreeBase|Jungle": {
        ttb: 2e3,
        textureInfo: "stripped_jungle_log",
        harvestType: "wood",
        drops: "Barkless Jungle Log"
      },
      "Barkless Pine Log|TreeBase|Pine": {
        ttb: 2e3,
        textureInfo: "stripped_pine_log",
        harvestType: "wood",
        drops: "Barkless Pine Log"
      },
      "Barkless Palm Log|TreeBase|Palm": {
        ttb: 2e3,
        textureInfo: "stripped_palm_log",
        harvestType: "wood",
        drops: "Barkless Palm Log"
      },
      "Barkless Pear Log|TreeBase|Pear": {
        ttb: 2e3,
        textureInfo: "stripped_pear_log",
        harvestType: "wood",
        drops: "Barkless Pear Log"
      },
      "Mystery Block": {
        displayName: {
          translationKey: "item:mysteryBlock"
        },
        ttb: 1200,
        textureInfo: "mystery_block",
        harvestType: "rock"
      },
      Rocket: {
        displayName: {
          translationKey: "item:rocket"
        },
        ttb: 1,
        textureInfo: "rocket_block",
        harvestType: "rock",
        unlitStandaloneMesh: !0
      },
      "Super Rocket": {
        displayName: {
          translationKey: "item:superRocket"
        },
        ttb: 1,
        textureInfo: "super_rocket_block",
        harvestType: "rock",
        unlitStandaloneMesh: !0
      },
      ...(0, ZU.N)(),
      Grenade: {
        displayName: {
          translationKey: "item:grenade"
        },
        ttb: 1,
        textureInfo: "grenade_block",
        harvestType: "rock",
        unlitStandaloneMesh: !0
      },
      "Cherry Log": {
        displayName: {
          translationKey: "item:cherryLog"
        },
        ttb: 2400,
        textureInfo: "log_cherry",
        harvestType: "wood"
      },
      "Barkless Cherry Log": {
        displayName: {
          translationKey: "item:barklessCherryLog"
        },
        ttb: 2e3,
        textureInfo: "stripped_cherry_log",
        harvestType: "wood"
      },
      "Barkless Cherry Log|TreeBase|Cherry": {
        ttb: 2e3,
        textureInfo: "stripped_cherry_log",
        harvestType: "wood",
        drops: "Barkless Cherry Log"
      },
      "Cherry Wood Planks": {
        displayName: {
          translationKey: "item:cherryWoodPlanks"
        },
        ttb: 1800,
        textureInfo: "planks_cherry",
        harvestType: "wood"
      },
      "Cherry Leaves": {
        displayName: {
          translationKey: "item:cherryLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_cherry",
        harvestType: "cuttable"
      },
      ...(0, ZU.Nb)("Fallen Cherry Leaves", {
        displayName: {
          translationKey: "item:fallenCherryLeaves"
        },
        ttb: 350,
        textureInfo: ["fallen_cherry_leaves_side", "leaves_cherry"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        solid: !1,
        harvestType: "cuttable",
        rootMetaDesc: "Fallen Cherry Leaves|meta|rot1|bot"
      }),
      "Cherry Door": {
        displayName: {
          translationKey: "item:cherryDoor"
        },
        ttb: 3600,
        itemTexture: "cherry_door",
        model: "door",
        harvestType: "wood",
        rootMetaDesc: "Cherry Door|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "Cherry Door"
      },
      "Cherry Door|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Cherry Door|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Cherry Door|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Cherry Door|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Cherry Door|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Cherry Door|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Cherry Door|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "_Cherry Door Top": {
        ttb: 3600,
        itemTexture: "cherry_door",
        harvestType: "wood",
        model: "door",
        drops: "Cherry Door",
        rootMetaDesc: "_Cherry Door Top|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "_Cherry Door Top"
      },
      "_Cherry Door Top|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cherry Door"
      },
      "_Cherry Door Top|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cherry Door"
      },
      "_Cherry Door Top|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cherry Door"
      },
      "_Cherry Door Top|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cherry Door"
      },
      "_Cherry Door Top|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cherry Door"
      },
      "_Cherry Door Top|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cherry Door"
      },
      "_Cherry Door Top|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Cherry Door"
      },
      "Cherry Trapdoor": {
        displayName: {
          translationKey: "item:cherryTrapdoor"
        },
        ttb: 2800,
        itemTexture: "cherry_trapdoor",
        model: "trapdoor",
        harvestType: "wood",
        rootMetaDesc: "Cherry Trapdoor|meta|rot1|closed",
        blockModel: "Cherry Trapdoor",
        heldItemScale: .5,
        blockModelItem: !0
      },
      "Cherry Trapdoor|meta|rot1|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Cherry Trapdoor|meta|rot2|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Cherry Trapdoor|meta|rot2|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Cherry Trapdoor|meta|rot3|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Cherry Trapdoor|meta|rot3|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Cherry Trapdoor|meta|rot4|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Cherry Trapdoor|meta|rot4|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Cherry Sapling": {
        displayName: {
          translationKey: "item:cherrySapling"
        },
        ttb: 1,
        textureInfo: "cherry_sapling",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "cherry_sapling"
      },
      "Cherry Log|TreeBase|Cherry": {
        ttb: 2400,
        textureInfo: "log_cherry",
        harvestType: "wood",
        drops: "Cherry Log"
      },
      "Cherry Leaves|TreeCanopy": {
        ttb: 350,
        textureInfo: "leaves_cherry",
        harvestType: "cuttable",
        drops: "Cherry Leaves"
      },
      ...(0, ZU.Nb)("Cherry Slab", {
        displayName: {
          translationKey: "item:cherrySlab"
        },
        ttb: 1200,
        textureInfo: ["slab_cherry_side", "planks_cherry"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "wood",
        slabFullBlock: "Cherry Wood Planks",
        rootMetaDesc: "Cherry Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Gb)("Cherry Ladder", {
        displayName: {
          translationKey: "item:cherryLadder"
        },
        ttb: 1e3,
        itemTexture: "ladder_cherry",
        model: "rotatableOffset",
        harvestType: "wood",
        rootMetaDesc: "Cherry Ladder|meta|rot1",
        modelScale: 1,
        solid: !1,
        blockModel: "Cherry Ladder",
        heldItemScale: 1,
        blockModelItem: !0
      }),
      "Cherry Block": {
        displayName: {
          translationKey: "item:cherryBlock"
        },
        ttb: 600,
        textureInfo: ["cherry_block_side", "cherry_block_top", "cherry_block_bottom"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "wood"
      },
      "Bouncy Bomb Block": {
        displayName: {
          translationKey: "item:bouncyBombBlock"
        },
        ttb: 1,
        textureInfo: "bouncy_bomb_block",
        harvestType: "rock",
        unlitStandaloneMesh: !0
      },
      "Obby Rocket": {
        displayName: {
          translationKey: "item:rocket"
        },
        ttb: 1,
        textureInfo: "rocket_block",
        harvestType: "rock",
        unlitStandaloneMesh: !0
      },
      "Wood Spikes": {
        displayName: {
          translationKey: "item:woodSpikes"
        },
        ttb: 1200,
        harvestType: "wood",
        model: "CustomModel",
        customModelInfo: {
          yOffset: -2 / 16
        },
        itemTexture: "spikes_wood",
        solid: !1,
        modelScale: 10,
        blockModel: "Spikes_Wood",
        description: {
          translationKey: "item:spikesDescription"
        }
      },
      "Stone Spikes": {
        displayName: {
          translationKey: "item:stoneSpikes"
        },
        ttb: 1200,
        harvestType: "rock",
        model: "CustomModel",
        customModelInfo: {
          yOffset: -2 / 16
        },
        itemTexture: "spikes_stone",
        solid: !1,
        modelScale: 10,
        blockModel: "Spikes_Stone",
        description: {
          translationKey: "item:spikesDescription"
        }
      },
      "Iron Spikes": {
        displayName: {
          translationKey: "item:ironSpikes"
        },
        ttb: 1200,
        harvestType: "rock",
        model: "CustomModel",
        customModelInfo: {
          yOffset: -2 / 16
        },
        itemTexture: "spikes_iron",
        solid: !1,
        modelScale: 10,
        blockModel: "Spikes_Iron",
        description: {
          translationKey: "item:spikesDescription"
        }
      },
      "Gold Spikes": {
        displayName: {
          translationKey: "item:goldSpikes"
        },
        ttb: 1200,
        harvestType: "rock",
        model: "CustomModel",
        customModelInfo: {
          yOffset: -2 / 16
        },
        itemTexture: "spikes_gold",
        solid: !1,
        modelScale: 10,
        blockModel: "Spikes_Gold",
        description: {
          translationKey: "item:spikesDescription"
        }
      },
      "Diamond Spikes": {
        displayName: {
          translationKey: "item:diamondSpikes"
        },
        ttb: 1200,
        harvestType: "rock",
        model: "CustomModel",
        customModelInfo: {
          yOffset: -2 / 16
        },
        itemTexture: "spikes_diamond",
        solid: !1,
        modelScale: 10,
        blockModel: "Spikes_Diamond",
        description: {
          translationKey: "item:spikesDescription"
        }
      },
      "Kill Spikes": {
        displayName: {
          translationKey: "item:killSpikes"
        },
        ttb: 1200,
        harvestType: "rock",
        model: "CustomModel",
        customModelInfo: {
          yOffset: -2 / 16
        },
        itemTexture: "spikes_kill",
        solid: !1,
        modelScale: 10,
        blockModel: "Spikes_Kill",
        description: {
          translationKey: "item:killSpikesDescription"
        }
      },
      "Corn Block": {
        displayName: {
          translationKey: "item:cornBlock"
        },
        ttb: 600,
        textureInfo: ["corn_block_side", "corn_block_top", "corn_block_bottom"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "wood"
      },
      "Corn Seeds": {
        displayName: {
          translationKey: "item:cornSeeds"
        },
        ttb: 400,
        textureInfo: "corn_stage0",
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "corn_seeds",
        description: {
          translationKey: "item:cornSeedsDescription"
        }
      },
      ...(0, ZU.xb)("Corn Seeds", {
        displayName: {
          translationKey: "item:cornSeeds"
        },
        ttb: 400,
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        drops: "Corn Seeds"
      }, ["corn_stage1"]),
      "Corn Seeds|FreshlyGrown": {
        ttb: 400,
        textureInfo: "corn_stage2",
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        drops: "Corn Seeds"
      },
      "Corn Seeds|Growing": {
        ttb: 400,
        textureInfo: "corn_stage2",
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        drops: "Corn Seeds"
      },
      ...(0, ZU.xb)("Corn Plant", {
        displayName: {
          translationKey: "item:corn"
        },
        ttb: 400,
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        drops: "Corn Seeds"
      }, ["corn_stage0", "corn_stage1", "corn_stage2", "corn_stage3", "corn_stage4"]),
      "Corn Plant": {
        displayName: {
          translationKey: "item:corn"
        },
        ttb: 400,
        textureInfo: "corn_stage5",
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        drops: "Corn Seeds"
      },
      "Corn Plant|FreshlyGrown": {
        ttb: 400,
        textureInfo: "corn_stage5",
        model: "SquareSided",
        solid: !1,
        harvestType: "cuttable",
        drops: "Corn Seeds",
        onMinedAura: 10
      },
      ...(0, ZU.Kb)("Loot Chest", {
        displayName: {
          translationKey: "item:chest"
        },
        ttb: 3e3,
        textureInfo: ["chest_front", "chest_side", "chest_top[rot[1", "chest_top[rot[2", "chest_top[rot[3", "chest_top[rot[4", "chest_back"],
        harvestType: "wood",
        rootMetaDesc: "Loot Chest|meta|rot1",
        drops: "Chest"
      }, [
        [1, 1, 2, 2, 0, 6],
        [0, 6, 3, 3, 1, 1],
        [1, 1, 4, 4, 6, 0],
        [6, 0, 5, 5, 1, 1]
      ]),
      "Melting Ice": {
        displayName: {
          translationKey: "item:ice"
        },
        ttb: 1200,
        textureInfo: "ice",
        harvestType: "rock",
        harvestLevel: 0,
        stoodOnSpeedMultiplier: 1.4,
        drops: "Ice"
      },
      "Melting Ice|Breaking": {
        ttb: 200,
        textureInfo: "melting_ice",
        harvestType: "rock",
        harvestLevel: 0,
        stoodOnSpeedMultiplier: 1.4,
        drops: null
      },
      ...(0, ZU.F)((UU => `${UU} Paintball Explosive`), {
        textureInfo: UU => [`explosive_paint_${(0,lU.Gd)(UU)}_side`, `explosive_paint_${(0,lU.Gd)(UU)}_top`],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, ZU.F)((UU => `${UU} Quick Paintball Explosive`), {
        textureInfo: UU => `explosive_paint_quick_${(0,lU.Gd)(UU)}`,
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, ZU.F)((UU => `${UU} Seeking Paintball Explosive`), {
        textureInfo: UU => `explosive_paint_seeking_${(0,lU.Gd)(UU)}`,
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, ZU.F)((UU => `${UU} Sticky Paintball Explosive`), {
        textureInfo: UU => `explosive_paint_sticky_${(0,lU.Gd)(UU)}`,
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, ZU.Gb)("White Strongbed", {
        displayName: {
          translationKey: "item:whiteStrongbed"
        },
        ttb: 480,
        itemTexture: "white_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "White Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "White Strongbed"
      }),
      ...(0, ZU.Gb)("_White Strongbed Head", {
        ttb: 480,
        itemTexture: "white_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "White Strongbed",
        rootMetaDesc: "_White Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_White Strongbed Head"
      }),
      ...(0, ZU.Gb)("Orange Strongbed", {
        displayName: {
          translationKey: "item:orangeStrongbed"
        },
        ttb: 480,
        itemTexture: "orange_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Orange Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Orange Strongbed"
      }),
      ...(0, ZU.Gb)("_Orange Strongbed Head", {
        ttb: 480,
        itemTexture: "orange_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Orange Strongbed",
        rootMetaDesc: "_Orange Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Orange Strongbed Head"
      }),
      ...(0, ZU.Gb)("Magenta Strongbed", {
        displayName: {
          translationKey: "item:magentaStrongbed"
        },
        ttb: 480,
        itemTexture: "magenta_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Magenta Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Magenta Strongbed"
      }),
      ...(0, ZU.Gb)("_Magenta Strongbed Head", {
        ttb: 480,
        itemTexture: "magenta_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Magenta Strongbed",
        rootMetaDesc: "_Magenta Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Magenta Strongbed Head"
      }),
      ...(0, ZU.Gb)("Light Blue Strongbed", {
        displayName: {
          translationKey: "item:lightBlueStrongbed"
        },
        ttb: 480,
        itemTexture: "light_blue_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Light Blue Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Light Blue Strongbed"
      }),
      ...(0, ZU.Gb)("_Light Blue Strongbed Head", {
        ttb: 480,
        itemTexture: "light_blue_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Light Blue Strongbed",
        rootMetaDesc: "_Light Blue Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Light Blue Strongbed Head"
      }),
      ...(0, ZU.Gb)("Yellow Strongbed", {
        displayName: {
          translationKey: "item:yellowStrongbed"
        },
        ttb: 480,
        itemTexture: "yellow_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Yellow Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Yellow Strongbed"
      }),
      ...(0, ZU.Gb)("_Yellow Strongbed Head", {
        ttb: 480,
        itemTexture: "yellow_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Yellow Strongbed",
        rootMetaDesc: "_Yellow Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Yellow Strongbed Head"
      }),
      ...(0, ZU.Gb)("Lime Strongbed", {
        displayName: {
          translationKey: "item:limeStrongbed"
        },
        ttb: 480,
        itemTexture: "lime_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Lime Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Lime Strongbed"
      }),
      ...(0, ZU.Gb)("_Lime Strongbed Head", {
        ttb: 480,
        itemTexture: "lime_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Lime Strongbed",
        rootMetaDesc: "_Lime Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Lime Strongbed Head"
      }),
      ...(0, ZU.Gb)("Pink Strongbed", {
        displayName: {
          translationKey: "item:pinkStrongbed"
        },
        ttb: 480,
        itemTexture: "pink_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Pink Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Pink Strongbed"
      }),
      ...(0, ZU.Gb)("_Pink Strongbed Head", {
        ttb: 480,
        itemTexture: "pink_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Pink Strongbed",
        rootMetaDesc: "_Pink Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Pink Strongbed Head"
      }),
      ...(0, ZU.Gb)("Gray Strongbed", {
        displayName: {
          translationKey: "item:grayStrongbed"
        },
        ttb: 480,
        itemTexture: "gray_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Gray Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Gray Strongbed"
      }),
      ...(0, ZU.Gb)("_Gray Strongbed Head", {
        ttb: 480,
        itemTexture: "gray_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Gray Strongbed",
        rootMetaDesc: "_Gray Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Gray Strongbed Head"
      }),
      ...(0, ZU.Gb)("Light Gray Strongbed", {
        displayName: {
          translationKey: "item:lightGrayStrongbed"
        },
        ttb: 480,
        itemTexture: "light_gray_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Light Gray Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Light Gray Strongbed"
      }),
      ...(0, ZU.Gb)("_Light Gray Strongbed Head", {
        ttb: 480,
        itemTexture: "light_gray_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Light Gray Strongbed",
        rootMetaDesc: "_Light Gray Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Light Gray Strongbed Head"
      }),
      ...(0, ZU.Gb)("Cyan Strongbed", {
        displayName: {
          translationKey: "item:cyanStrongbed"
        },
        ttb: 480,
        itemTexture: "cyan_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Cyan Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Cyan Strongbed"
      }),
      ...(0, ZU.Gb)("_Cyan Strongbed Head", {
        ttb: 480,
        itemTexture: "cyan_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Cyan Strongbed",
        rootMetaDesc: "_Cyan Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Cyan Strongbed Head"
      }),
      ...(0, ZU.Gb)("Purple Strongbed", {
        displayName: {
          translationKey: "item:purpleStrongbed"
        },
        ttb: 480,
        itemTexture: "purple_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Purple Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Purple Strongbed"
      }),
      ...(0, ZU.Gb)("_Purple Strongbed Head", {
        ttb: 480,
        itemTexture: "purple_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Purple Strongbed",
        rootMetaDesc: "_Purple Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Purple Strongbed Head"
      }),
      ...(0, ZU.Gb)("Blue Strongbed", {
        displayName: {
          translationKey: "item:blueStrongbed"
        },
        ttb: 480,
        itemTexture: "blue_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Blue Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Blue Strongbed"
      }),
      ...(0, ZU.Gb)("_Blue Strongbed Head", {
        ttb: 480,
        itemTexture: "blue_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Blue Strongbed",
        rootMetaDesc: "_Blue Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Blue Strongbed Head"
      }),
      ...(0, ZU.Gb)("Brown Strongbed", {
        displayName: {
          translationKey: "item:brownStrongbed"
        },
        ttb: 480,
        itemTexture: "brown_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Brown Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Brown Strongbed"
      }),
      ...(0, ZU.Gb)("_Brown Strongbed Head", {
        ttb: 480,
        itemTexture: "brown_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Brown Strongbed",
        rootMetaDesc: "_Brown Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Brown Strongbed Head"
      }),
      ...(0, ZU.Gb)("Green Strongbed", {
        displayName: {
          translationKey: "item:greenStrongbed"
        },
        ttb: 480,
        itemTexture: "green_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Green Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Green Strongbed"
      }),
      ...(0, ZU.Gb)("_Green Strongbed Head", {
        ttb: 480,
        itemTexture: "green_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Green Strongbed",
        rootMetaDesc: "_Green Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Green Strongbed Head"
      }),
      ...(0, ZU.Gb)("Red Strongbed", {
        displayName: {
          translationKey: "item:redStrongbed"
        },
        ttb: 480,
        itemTexture: "red_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Red Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Red Strongbed"
      }),
      ...(0, ZU.Gb)("_Red Strongbed Head", {
        ttb: 480,
        itemTexture: "red_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Red Strongbed",
        rootMetaDesc: "_Red Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Red Strongbed Head"
      }),
      ...(0, ZU.Gb)("Black Strongbed", {
        displayName: {
          translationKey: "item:blackStrongbed"
        },
        ttb: 480,
        itemTexture: "black_strongbed",
        model: "rotatable",
        harvestType: "rock",
        rootMetaDesc: "Black Strongbed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Black Strongbed"
      }),
      ...(0, ZU.Gb)("_Black Strongbed Head", {
        ttb: 480,
        itemTexture: "black_strongbed",
        model: "rotatable",
        harvestType: "rock",
        drops: "Black Strongbed",
        rootMetaDesc: "_Black Strongbed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "_Black Strongbed Head"
      }),
      "Timed Spike Bomb Block": {
        ttb: 3e4,
        itemTexture: "timed_spike_bomb",
        harvestType: "rock",
        drops: null,
        modelScale: 10,
        model: "CustomModel",
        blockModel: "Timed Spike Bomb Block",
        solid: !1
      },
      "Timed Spike Bomb Block|Flashing": {
        ttb: 3e4,
        itemTexture: "timed_spike_bomb",
        harvestType: "rock",
        drops: null,
        modelScale: 10,
        model: "CustomModel",
        blockModel: "Timed Spike Bomb Block",
        solid: !1,
        customModelInfo: {
          emissiveColor: [255, 255, 255]
        }
      },
      Lava: {
        displayName: {
          translationKey: "item:lava"
        },
        textureInfo: {
          colour: [.95, .4, .05, .95],
          animTextures: ["lava0", "lava1", "lava2", "lava3", "lava4", "lava5", "lava6", "lava7"],
          animationInterval: 800
        },
        YA: !0,
        drops: null,
        harvestType: "rock",
        mR: [14, 8, 2]
      },
      "Fat Brown Mushroom": {
        displayName: {
          translationKey: "item:fatBrownMushroom"
        },
        ttb: 1200,
        itemTexture: "fatBrownMushroom",
        harvestType: "cuttable",
        blockModel: "Fat Brown Mushroom",
        blockModelItem: !0,
        model: "CustomModel",
        modelScale: 10,
        heldItemScale: 10,
        description: {
          translationKey: "item:fatMushroomDescription"
        }
      },
      "Fat Red Mushroom": {
        displayName: {
          translationKey: "item:fatRedMushroom"
        },
        ttb: 1200,
        itemTexture: "fatRedMushroom",
        harvestType: "cuttable",
        blockModel: "Fat Red Mushroom",
        blockModelItem: !0,
        model: "CustomModel",
        modelScale: 10,
        heldItemScale: 10,
        description: {
          translationKey: "item:fatMushroomDescription"
        }
      },
      "Chili Pepper Block": {
        displayName: {
          translationKey: "item:chiliPepperBlock"
        },
        ttb: 600,
        textureInfo: ["chili_pepper_block_side", "chili_pepper_block_top", "chili_pepper_block_bottom"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "wood"
      },
      "Chili Pepper Seeds": {
        displayName: {
          translationKey: "item:chiliPepperSeeds"
        },
        ttb: 400,
        itemTexture: "chili_pepper_seeds",
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage0_model",
        description: {
          translationKey: "item:chiliPepperSeedsDescription"
        }
      },
      "Chili Pepper Plant_stage1": {
        ttb: 400,
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage1_model",
        drops: "Chili Pepper Seeds"
      },
      "Chili Pepper Plant_stage2": {
        ttb: 400,
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage2_model",
        drops: "Chili Pepper Seeds"
      },
      "Chili Pepper Plant_stage3": {
        ttb: 400,
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage3_model",
        drops: "Chili Pepper Seeds"
      },
      "Chili Pepper Plant_stage4": {
        ttb: 400,
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage4_model",
        drops: "Chili Pepper Seeds"
      },
      "Chili Pepper Plant": {
        ttb: 400,
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage5_model",
        drops: "Chili Pepper Seeds"
      },
      "Chili Pepper Plant|FreshlyGrown": {
        ttb: 400,
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage5_model",
        drops: "Chili Pepper Seeds",
        onMinedAura: 10
      },
      "Chili Pepper Seeds|Lava": {
        displayName: {
          translationKey: "item:chiliPepperSeeds"
        },
        ttb: 400,
        itemTexture: "chili_pepper_seeds",
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage0_lava_model",
        description: {
          translationKey: "item:chiliPepperSeedsDescription"
        },
        drops: "Chili Pepper Seeds"
      },
      "Chili Pepper Plant_stage1|Lava": {
        ttb: 400,
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage1_lava_model",
        drops: "Chili Pepper Seeds"
      },
      "Chili Pepper Plant_stage2|Lava": {
        ttb: 400,
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage2_lava_model",
        drops: "Chili Pepper Seeds"
      },
      "Chili Pepper Plant_stage3|Lava": {
        ttb: 400,
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage3_lava_model",
        drops: "Chili Pepper Seeds"
      },
      "Chili Pepper Plant_stage4|Lava": {
        ttb: 400,
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage4_lava_model",
        drops: "Chili Pepper Seeds"
      },
      "Chili Pepper Plant_stage5": {
        ttb: 400,
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage5_model",
        drops: "Chili Pepper Seeds"
      },
      "Chili Pepper Plant_stage5|Lava": {
        ttb: 400,
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage5_lava_model",
        drops: "Chili Pepper Seeds"
      },
      "Chili Pepper Plant|Lava|FreshlyGrown": {
        ttb: 400,
        model: "CustomModel",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        harvestType: "cuttable",
        solid: !1,
        blockModel: "chili_pepper_stage6_lava_model",
        drops: "Chili Pepper Seeds",
        onMinedAura: 20
      },
      "Code Block": {
        displayName: {
          translationKey: "item:codeBlock"
        },
        ttb: 5e11,
        textureInfo: "code_block",
        soundType: {
          break: "stone",
          place: "stone"
        }
      },
      "Toxin Ball Block": {
        displayName: {
          translationKey: "item:toxinBallBlock"
        },
        ttb: 1,
        textureInfo: "toxin_ball_block",
        harvestType: "rock",
        unlitStandaloneMesh: !0
      },
      ...(0, ZU.F)((UU => `Spawn Block (${UU})`), {
        displayName: UU => ({
          translationKey: `item:${(0,lU.Ed)(UU)}SpawnBlock`
        }),
        ttb: 1500,
        textureInfo: UU => [`${(0,lU.Gd)(UU)}_spawn_block_top[rot[1`, `${(0,lU.Gd)(UU)}_spawn_block_top[rot[2`, `${(0,lU.Gd)(UU)}_spawn_block_top[rot[3`, `${(0,lU.Gd)(UU)}_spawn_block_top[rot[4`, `${(0,lU.Gd)(UU)}_spawn_block_side`],
        texturePerSide: [4, 4, 2, 4, 4, 4],
        harvestType: "rock",
        rootMetaDesc: UU => `Spawn Block (${UU})|meta|rot1`,
        description: {
          translationKey: "item:spawnBlockDescription"
        }
      }),
      ...(0, ZU.F)((UU => `Spawn Block (${UU})|meta|rot2`), {
        ttb: 1500,
        textureInfo: UU => [`${(0,lU.Gd)(UU)}_spawn_block_top[rot[1`, `${(0,lU.Gd)(UU)}_spawn_block_top[rot[2`, `${(0,lU.Gd)(UU)}_spawn_block_top[rot[3`, `${(0,lU.Gd)(UU)}_spawn_block_top[rot[4`, `${(0,lU.Gd)(UU)}_spawn_block_side`],
        texturePerSide: [4, 4, 3, 4, 4, 4],
        harvestType: "rock"
      }),
      ...(0, ZU.F)((UU => `Spawn Block (${UU})|meta|rot3`), {
        ttb: 1500,
        textureInfo: UU => [`${(0,lU.Gd)(UU)}_spawn_block_top[rot[1`, `${(0,lU.Gd)(UU)}_spawn_block_top[rot[2`, `${(0,lU.Gd)(UU)}_spawn_block_top[rot[3`, `${(0,lU.Gd)(UU)}_spawn_block_top[rot[4`, `${(0,lU.Gd)(UU)}_spawn_block_side`],
        texturePerSide: [4, 4, 0, 4, 4, 4],
        harvestType: "rock"
      }),
      ...(0, ZU.F)((UU => `Spawn Block (${UU})|meta|rot4`), {
        ttb: 1500,
        textureInfo: UU => [`${(0,lU.Gd)(UU)}_spawn_block_top[rot[1`, `${(0,lU.Gd)(UU)}_spawn_block_top[rot[2`, `${(0,lU.Gd)(UU)}_spawn_block_top[rot[3`, `${(0,lU.Gd)(UU)}_spawn_block_top[rot[4`, `${(0,lU.Gd)(UU)}_spawn_block_side`],
        texturePerSide: [4, 4, 1, 4, 4, 4],
        harvestType: "rock"
      }),
      ...(0, ZU.Kb)("Checkpoint Block", {
        displayName: {
          translationKey: "item:checkpointBlock"
        },
        ttb: 1500,
        textureInfo: ["checkpoint_block[rot[1", "checkpoint_block[rot[2", "checkpoint_block[rot[3", "checkpoint_block[rot[4"],
        harvestType: "rock",
        rootMetaDesc: "Checkpoint Block|meta|rot1",
        description: {
          translationKey: "item:checkpointBlockDescription"
        }
      }, [
        [0, 0, 2, 0, 0, 0],
        [0, 0, 3, 0, 0, 0],
        [0, 0, 0, 0, 0, 0],
        [0, 0, 1, 0, 0, 0]
      ]),
      ...(0, ZU.Kb)("Custom Lobby Block", {
        displayName: {
          translationKey: "item:customLobbyBlock"
        },
        ttb: 1500,
        textureInfo: ["custom_lobby_block_top[rot[1", "custom_lobby_block_top[rot[2", "custom_lobby_block_top[rot[3", "custom_lobby_block_top[rot[4", "custom_lobby_block_side"],
        harvestType: "rock",
        rootMetaDesc: "Custom Lobby Block|meta|rot1",
        description: {
          translationKey: "item:customLobbyBlockDescription"
        }
      }, [
        [4, 4, 2, 4, 4, 4],
        [4, 4, 3, 4, 4, 4],
        [4, 4, 0, 4, 4, 4],
        [4, 4, 1, 4, 4, 4]
      ]),
      ...(0, ZU.F)((UU => `Generator Spawn Block (${UU})`), {
        displayName: UU => ({
          translationKey: `item:${(0,lU.Ed)(UU)}GeneratorSpawnBlock`
        }),
        ttb: 1500,
        textureInfo: UU => [`${(0,lU.Gd)(UU)}_gen_spawn_top`, `${(0,lU.Gd)(UU)}_gen_spawn_coal`, `${(0,lU.Gd)(UU)}_gen_spawn_iron`],
        texturePerSide: [2, 2, 0, 0, 1, 1],
        harvestType: "rock",
        description: {
          translationKey: "item:teamGeneratorSpawnBlockDescription"
        }
      }, ["Red", "Blue", "Lime", "Yellow", "Cyan", "White", "Pink", "Gray"]),
      ...(0, ZU.Kb)("Trader Shop Spawn Block", {
        displayName: {
          translationKey: "item:traderShopSpawnBlock"
        },
        ttb: 1500,
        textureInfo: ["shop_trader_spawn_top[rot[1", "shop_trader_spawn_top[rot[2", "shop_trader_spawn_top[rot[3", "shop_trader_spawn_top[rot[4", "shop_trader_spawn_side", "shop_trader_spawn_face"],
        harvestType: "rock",
        rootMetaDesc: "Trader Shop Spawn Block|meta|rot1",
        description: {
          translationKey: "item:traderShopSpawnBlockDescription"
        }
      }, [
        [5, 5, 2, 4, 4, 4],
        [5, 5, 3, 4, 4, 4],
        [5, 5, 0, 4, 4, 4],
        [5, 5, 1, 4, 4, 4]
      ]),
      ...(0, ZU.Kb)("Wizard Shop Spawn Block", {
        displayName: {
          translationKey: "item:wizardShopSpawnBlock"
        },
        ttb: 1500,
        textureInfo: ["shop_wizard_spawn_top[rot[1", "shop_wizard_spawn_top[rot[2", "shop_wizard_spawn_top[rot[3", "shop_wizard_spawn_top[rot[4", "shop_wizard_spawn_side", "shop_wizard_spawn_face"],
        harvestType: "rock",
        rootMetaDesc: "Wizard Shop Spawn Block|meta|rot1",
        description: {
          translationKey: "item:wizardShopSpawnBlockDescription"
        }
      }, [
        [5, 5, 2, 4, 4, 4],
        [5, 5, 3, 4, 4, 4],
        [5, 5, 0, 4, 4, 4],
        [5, 5, 1, 4, 4, 4]
      ]),
      "Generator Spawn Block (Diamond)": {
        displayName: {
          translationKey: "item:diamondGeneratorSpawnBlock"
        },
        ttb: 1500,
        textureInfo: ["diamond_gen_spawn_top", "diamond_gen_spawn_side"],
        texturePerSide: [1, 1, 0, 0, 1, 1],
        harvestType: "rock",
        description: {
          translationKey: "item:diamondGeneratorSpawnBlockDescription"
        }
      },
      "Generator Spawn Block (Moonstone)": {
        displayName: {
          translationKey: "item:moonstoneGeneratorSpawnBlock"
        },
        ttb: 1500,
        textureInfo: ["moonstone_gen_spawn_top", "moonstone_gen_spawn_side"],
        texturePerSide: [1, 1, 0, 0, 1, 1],
        harvestType: "rock",
        description: {
          translationKey: "item:moonstoneGeneratorSpawnBlockDescription"
        }
      },
      "Generator Spawn Block (Ore)": {
        displayName: {
          translationKey: "item:oreGeneratorSpawnBlock"
        },
        ttb: 1500,
        textureInfo: ["ore_gen_spawn_top", "ore_gen_spawn_side"],
        texturePerSide: [1, 1, 0, 0, 1, 1],
        harvestType: "rock",
        description: {
          translationKey: "item:oreGeneratorSpawnBlockDescription"
        }
      },
      "Goal Block (Red)": {
        displayName: {
          translationKey: "item:redGoalBlock"
        },
        ttb: 1500,
        textureInfo: ["explosive_paint_red_top", "red_spawn_block_top[rot[3"],
        texturePerSide: [1, 1, 0, 0, 1, 1],
        harvestType: "rock",
        description: {
          translationKey: "item:goalBlockDescription"
        }
      },
      "Goal Block (Blue)": {
        displayName: {
          translationKey: "item:blueGoalBlock"
        },
        ttb: 1500,
        textureInfo: ["explosive_paint_blue_top", "blue_spawn_block_top[rot[3"],
        texturePerSide: [1, 1, 0, 0, 1, 1],
        harvestType: "rock",
        description: {
          translationKey: "item:goalBlockDescription"
        }
      },
      "Finish Block": {
        displayName: {
          translationKey: "item:finishBlock"
        },
        ttb: 1500,
        textureInfo: "finish_block",
        harvestType: "rock",
        description: {
          translationKey: "item:finishBlockDescription"
        }
      },
      "Drop Location Block": {
        displayName: {
          translationKey: "item:dropLocationBlock"
        },
        ttb: 1500,
        textureInfo: ["drop_location_block_top", "drop_location_block_side"],
        texturePerSide: [1, 1, 0, 0, 1, 1],
        harvestType: "rock",
        description: {
          translationKey: "item:dropLocationBlockDescription"
        }
      },
      "Obby Death Block": {
        displayName: {
          translationKey: "item:obbyDeathBlock"
        },
        ttb: 1500,
        textureInfo: "obby_death_block",
        harvestType: "rock",
        description: {
          translationKey: "item:obbyDeathBlockDescription"
        }
      },
      "Obby Absorb Block": {
        displayName: {
          translationKey: "item:obbyAbsorbBlock"
        },
        ttb: 1500,
        textureInfo: "obby_absorb_block",
        harvestType: "rock",
        description: {
          translationKey: "item:obbyAbsorbBlockDescription"
        }
      },
      "Obby Absorb Death Block": {
        displayName: {
          translationKey: "item:obbyAbsorbDeathBlock"
        },
        ttb: 1500,
        textureInfo: "obby_absorb_death_block",
        harvestType: "rock",
        description: {
          translationKey: "item:obbyAbsorbDeathBlockDescription"
        }
      },
      "Bone Block": {
        displayName: {
          translationKey: "item:boneBlock"
        },
        ttb: 960,
        textureInfo: ["bone_block_side", "bone_block_top"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "rock"
      },
      ...(0, ZU.mb)("Pig"),
      ...(0, ZU.mb)("Cow"),
      ...(0, ZU.mb)("Sheep"),
      ...(0, ZU.mb)("Cave Golem"),
      ...(0, ZU.mb)("Draugr Zombie"),
      ...(0, ZU.mb)("Draugr Skeleton"),
      "Empty Spawner Block": {
        displayName: {
          translationKey: "item:emptyMobSpawnerBlock"
        },
        description: {
          translationKey: "item:emptyMobSpawnerBlockDescription"
        },
        itemTexture: "empty_spawner_block_icon",
        ttb: 5e3,
        textureInfo: ["mob_spawner_block_empty_side", "mob_spawner_block_top"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        transTex: !0,
        harvestType: "rock",
        drops: null,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Empty Spawner Block"
        },
        particlesIgnoreBlack: !0,
        twoDBlockItem: !0
      },
      ...(0, ZU.mb)("Frost Golem"),
      ...(0, ZU.mb)("Frost Zombie"),
      ...(0, ZU.mb)("Frost Skeleton"),
      "Snowy Messy Stone": {
        displayName: {
          translationKey: "item:snowyMessyStone"
        },
        ttb: 1800,
        textureInfo: "snowy_messy_stone",
        harvestType: "rock"
      },
      ...(0, ZU.Nb)("Snowy Stone Slab", {
        displayName: {
          translationKey: "item:snowyStoneSlab"
        },
        ttb: 1200,
        textureInfo: ["snowy_messy_stone_side", "snowy_messy_stone"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "rock",
        slabFullBlock: "Snowy Messy Stone",
        rootMetaDesc: "Snowy Stone Slab|meta|rot1|bot"
      }),
      ...(0, ZU.mb)("Draugr Knight"),
      "Packed Snow": {
        displayName: {
          translationKey: "item:packedSnow"
        },
        ttb: 1800,
        textureInfo: "packed_snow",
        harvestType: "granule",
        soundType: {
          break: "snow",
          place: "snow"
        }
      },
      "Carved Messy Stone": {
        displayName: {
          translationKey: "item:carvedMessyStone"
        },
        ttb: 1800,
        textureInfo: "carved_messy_stone",
        harvestType: "rock"
      },
      "Spectral Grass": {
        displayName: {
          translationKey: "item:spectralGrass"
        },
        ttb: 1,
        textureInfo: "spectral_grass",
        model: "CentreCross",
        solid: !1,
        drops: null,
        harvestType: "cuttable",
        specialToolDrop: {
          tool: "Shears",
          drops: "Spectral Grass"
        },
        canBePlacedOver: !0
      },
      "Spectral Log": {
        displayName: {
          translationKey: "item:spectralLog"
        },
        ttb: 2400,
        textureInfo: "log_spectral",
        harvestType: "wood"
      },
      "Barkless Spectral Log": {
        displayName: {
          translationKey: "item:barklessSpectralLog"
        },
        ttb: 2e3,
        textureInfo: "stripped_spectral_log",
        harvestType: "wood"
      },
      "Barkless Spectral Log|TreeBase|Spectral": {
        ttb: 2e3,
        textureInfo: "stripped_spectral_log",
        harvestType: "wood",
        drops: "Barkless Spectral Log"
      },
      "Spectral Wood Planks": {
        displayName: {
          translationKey: "item:spectralWoodPlanks"
        },
        ttb: 1800,
        textureInfo: "planks_spectral",
        harvestType: "wood"
      },
      "Spectral Leaves": {
        displayName: {
          translationKey: "item:spectralLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_spectral",
        harvestType: "cuttable"
      },
      "Spectral Door": {
        displayName: {
          translationKey: "item:spectralDoor"
        },
        ttb: 3600,
        itemTexture: "spectral_door",
        model: "door",
        harvestType: "wood",
        rootMetaDesc: "Spectral Door|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "Spectral Door"
      },
      "Spectral Door|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Spectral Door|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Spectral Door|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Spectral Door|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Spectral Door|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Spectral Door|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Spectral Door|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "_Spectral Door Top": {
        ttb: 3600,
        itemTexture: "spectral_door",
        harvestType: "wood",
        model: "door",
        drops: "Spectral Door",
        rootMetaDesc: "_Spectral Door Top|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "_Spectral Door Top"
      },
      "_Spectral Door Top|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Spectral Door"
      },
      "_Spectral Door Top|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Spectral Door"
      },
      "_Spectral Door Top|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Spectral Door"
      },
      "_Spectral Door Top|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Spectral Door"
      },
      "_Spectral Door Top|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Spectral Door"
      },
      "_Spectral Door Top|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Spectral Door"
      },
      "_Spectral Door Top|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Spectral Door"
      },
      "Spectral Trapdoor": {
        displayName: {
          translationKey: "item:spectralTrapdoor"
        },
        ttb: 2800,
        itemTexture: "spectral_trapdoor",
        model: "trapdoor",
        harvestType: "wood",
        rootMetaDesc: "Spectral Trapdoor|meta|rot1|closed",
        blockModel: "Spectral Trapdoor",
        heldItemScale: .5,
        blockModelItem: !0
      },
      "Spectral Trapdoor|meta|rot1|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Spectral Trapdoor|meta|rot2|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Spectral Trapdoor|meta|rot2|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Spectral Trapdoor|meta|rot3|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Spectral Trapdoor|meta|rot3|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Spectral Trapdoor|meta|rot4|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Spectral Trapdoor|meta|rot4|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Spectral Sapling": {
        displayName: {
          translationKey: "item:spectralSapling"
        },
        ttb: 1,
        textureInfo: "spectral_sapling",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "spectral_sapling"
      },
      "Spectral Log|TreeBase|Spectral": {
        ttb: 2400,
        textureInfo: "log_spectral",
        harvestType: "wood",
        drops: "Spectral Log"
      },
      "Spectral Leaves|TreeCanopy": {
        ttb: 350,
        textureInfo: "leaves_spectral",
        harvestType: "cuttable",
        drops: "Spectral Leaves"
      },
      ...(0, ZU.Nb)("Spectral Slab", {
        displayName: {
          translationKey: "item:spectralSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_spectral_side", "planks_spectral"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "wood",
        slabFullBlock: "Spectral Wood Planks",
        rootMetaDesc: "Spectral Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Gb)("Spectral Ladder", {
        displayName: {
          translationKey: "item:spectralLadder"
        },
        ttb: 1e3,
        itemTexture: "ladder_spectral",
        model: "rotatableOffset",
        harvestType: "wood",
        rootMetaDesc: "Spectral Ladder|meta|rot1",
        modelScale: 1,
        solid: !1,
        blockModel: "Spectral Ladder",
        heldItemScale: 1,
        blockModelItem: !0
      }),
      ...(0, ZU.Gb)("Wood Enchanting Table", {
        displayName: {
          translationKey: "item:woodEnchantingTable"
        },
        ttb: 800,
        harvestType: "wood",
        model: "rotatable",
        itemTexture: "wood_enchanting_table",
        rootMetaDesc: "Wood Enchanting Table|meta|rot1",
        modelScale: 10,
        blockModel: "Wood Enchanting Table",
        description: {
          translationKey: "item:enchantingTableDescription"
        },
        mR: [2, 0, 2]
      }),
      ...(0, ZU.Gb)("Stone Enchanting Table", {
        displayName: {
          translationKey: "item:stoneEnchantingTable"
        },
        ttb: 1e3,
        harvestType: "wood",
        model: "rotatable",
        itemTexture: "stone_enchanting_table",
        rootMetaDesc: "Stone Enchanting Table|meta|rot1",
        modelScale: 10,
        blockModel: "Stone Enchanting Table",
        description: {
          translationKey: "item:enchantingTableDescription"
        },
        mR: [4, 0, 4]
      }),
      ...(0, ZU.Gb)("Iron Enchanting Table", {
        displayName: {
          translationKey: "item:ironEnchantingTable"
        },
        ttb: 1200,
        harvestType: "wood",
        model: "rotatable",
        itemTexture: "iron_enchanting_table",
        rootMetaDesc: "Iron Enchanting Table|meta|rot1",
        modelScale: 10,
        blockModel: "Iron Enchanting Table",
        description: {
          translationKey: "item:enchantingTableDescription"
        },
        mR: [6, 0, 6]
      }),
      ...(0, ZU.Gb)("Gold Enchanting Table", {
        displayName: {
          translationKey: "item:goldEnchantingTable"
        },
        ttb: 1500,
        harvestType: "wood",
        model: "rotatable",
        itemTexture: "gold_enchanting_table",
        rootMetaDesc: "Gold Enchanting Table|meta|rot1",
        modelScale: 10,
        blockModel: "Gold Enchanting Table",
        description: {
          translationKey: "item:enchantingTableDescription"
        },
        mR: [8, 0, 8]
      }),
      ...(0, ZU.Gb)("Diamond Enchanting Table", {
        displayName: {
          translationKey: "item:diamondEnchantingTable"
        },
        ttb: 2e3,
        harvestType: "wood",
        model: "rotatable",
        itemTexture: "diamond_enchanting_table",
        rootMetaDesc: "Diamond Enchanting Table|meta|rot1",
        modelScale: 10,
        blockModel: "Diamond Enchanting Table",
        description: {
          translationKey: "item:enchantingTableDescription"
        },
        mR: [10, 0, 10]
      }),
      "Pine Grass Block": {
        displayName: {
          translationKey: "item:pineGrassBlock"
        },
        ttb: 720,
        textureInfo: ["pine_grass_block_side", "pine_grass_block", "dirt"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "granule",
        soundType: {
          break: "grass",
          place: "grass"
        }
      },
      ...(0, ZU.Nb)("Pine Grass Slab", {
        displayName: {
          translationKey: "item:pineGrassSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_pine_grass_top_side", "pine_grass_block"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "granule",
        slabFullBlock: "Pine Grass Block",
        rootMetaDesc: "Pine Grass Slab|meta|rot1|bot"
      }),
      "Pine Grass": {
        displayName: {
          translationKey: "item:pineGrass"
        },
        ttb: 1,
        textureInfo: "pine_grass",
        model: "CentreCross",
        solid: !1,
        drops: null,
        harvestType: "cuttable",
        specialToolDrop: {
          tool: "Shears",
          drops: "Pine Grass"
        },
        canBePlacedOver: !0
      },
      "Pine Fern": {
        displayName: {
          translationKey: "item:pineFern"
        },
        ttb: 1,
        textureInfo: "pine_fern",
        model: "CentreCross",
        solid: !1,
        drops: null,
        harvestType: "cuttable",
        specialToolDrop: {
          tool: "Shears",
          drops: "Pine Fern"
        },
        canBePlacedOver: !0
      },
      "Fallen Pine Cone": {
        displayName: {
          translationKey: "item:fallenPineCone"
        },
        ttb: 1,
        textureInfo: "fallen_pine_cone",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable"
      },
      "Pine Cone Block": {
        displayName: {
          translationKey: "item:pineConeBlock"
        },
        ttb: 600,
        textureInfo: ["pine_cone_block_side", "pine_cone_block_top"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "wood"
      },
      ...(0, ZU.mb)("Wolf"),
      ...(0, ZU.mb)("Bear"),
      ...(0, ZU.mb)("Deer"),
      ...(0, ZU.mb)("Stag"),
      ...(0, ZU.Gb)("Bone Antlers", {
        displayName: {
          translationKey: "item:boneAntlers"
        },
        description: {
          translationKey: "item:antlersDescription"
        },
        ttb: 1500,
        itemTexture: "bone_antlers_icon",
        model: "rotatableOffset",
        harvestType: "rock",
        rootMetaDesc: "Bone Antlers|meta|rot1",
        solid: !1,
        blockModel: "bone_antlers_model",
        modelScale: 10,
        particlesIgnoreBlack: !0
      }),
      ...(0, ZU.Gb)("Gold Antlers", {
        displayName: {
          translationKey: "item:goldAntlers"
        },
        description: {
          translationKey: "item:antlersDescription"
        },
        ttb: 1500,
        itemTexture: "gold_antlers_icon",
        model: "rotatableOffset",
        harvestType: "rock",
        rootMetaDesc: "Gold Antlers|meta|rot1",
        solid: !1,
        blockModel: "gold_antlers_model",
        modelScale: 10,
        particlesIgnoreBlack: !0,
        mR: [7, 7, 2]
      }),
      ...(0, ZU.mb)("Gold Watermelon Stag"),
      ...(0, ZU.Gb)("Salvaging Table", {
        displayName: {
          translationKey: "item:salvagingTable"
        },
        ttb: 1200,
        harvestType: "wood",
        rootMetaDesc: "Salvaging Table|meta|rot1",
        description: {
          translationKey: "item:salvagingTableDescription"
        },
        ...GU("Salvaging Table", "salvaging_table")
      }),
      Chalk: {
        displayName: {
          translationKey: "item:chalk"
        },
        description: {
          translationKey: "item:chalkDescription"
        },
        ttb: 850,
        textureInfo: "chalk",
        harvestType: "rock"
      },
      ...(0, ZU.F)((UU => `${UU} Chalk`), {
        displayName: UU => ({
          translationKey: "item:colouredChalk",
          params: {
            colour: `$t(colour:${(0,lU.Gd)(UU)})`
          }
        }),
        description: UU => ({
          translationKey: "item:colouredChalkDescription",
          params: {
            colour: `$t(colour:${(0,lU.Gd)(UU)})`
          }
        }),
        ttb: 850,
        textureInfo: UU => `chalk_${(0,lU.Gd)(UU)}`,
        harvestType: "rock"
      }),
      ...(0, ZU.F)((UU => `${UU} Chalk Bricks`), {
        displayName: UU => ({
          translationKey: "item:colouredChalkBricks",
          params: {
            colour: `$t(colour:${(0,lU.Gd)(UU)})`
          }
        }),
        description: UU => ({
          translationKey: "item:colouredChalkBricksDescription",
          params: {
            colour: `$t(colour:${(0,lU.Gd)(UU)})`
          }
        }),
        ttb: 850,
        textureInfo: UU => `chalk_bricks_${(0,lU.Gd)(UU)}`,
        harvestType: "rock"
      }),
      ...(0, ZU.L)("$colour$ Chalk Slab", "$colour$ Chalk", "chalk_$colour$", "item:colouredChalkSlab", "item:colouredChalkSlabDescription", {
        ttb: 550,
        harvestType: "rock"
      }),
      ...(0, ZU.L)("$colour$ Chalk Bricks Slab", "$colour$ Chalk Bricks", ["chalk_bricks_slab_side_$colour$", "chalk_bricks_$colour$"], "item:colouredChalkBricksSlab", "item:colouredChalkBricksSlabDescription", {
        ttb: 550,
        harvestType: "rock"
      }),
      ...(0, ZU.Gb)("Leaf Bed", {
        displayName: {
          translationKey: "item:leafBed"
        },
        ttb: 240,
        itemTexture: "leaf_bed",
        model: "rotatable",
        harvestType: "wood",
        rootMetaDesc: "Leaf Bed|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Leaf Bed"
      }),
      ...(0, ZU.Gb)("_Leaf Bed Head", {
        ttb: 240,
        itemTexture: "leaf_bed",
        model: "rotatable",
        harvestType: "wood",
        drops: "Leaf Bed",
        rootMetaDesc: "_Leaf Bed Head|meta|rot1",
        particlesIgnoreBlack: !0,
        modelScale: 5,
        blockModel: "Leaf Bed"
      }),
      "Jungle Grass Block": {
        displayName: {
          translationKey: "item:jungleGrassBlock"
        },
        ttb: 720,
        textureInfo: ["jungle_grass_block_side", "jungle_grass_block", "dirt"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "granule",
        soundType: {
          break: "grass",
          place: "grass"
        }
      },
      ...(0, ZU.Nb)("Jungle Grass Slab", {
        displayName: {
          translationKey: "item:jungleGrassSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_jungle_grass_top_side", "jungle_grass_block"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "granule",
        slabFullBlock: "Jungle Grass Block",
        rootMetaDesc: "Jungle Grass Slab|meta|rot1|bot"
      }),
      "Jungle Tall Grass": {
        displayName: {
          translationKey: "item:jungleTallGrass"
        },
        ttb: 1,
        textureInfo: "jungle_tall_grass_bottom",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        drops: null,
        specialToolDrop: {
          tool: "Shears",
          drops: "Jungle Tall Grass"
        },
        itemTexture: "jungle_tall_grass_bottom",
        canBePlacedOver: !0
      },
      "Jungle Tall Grass|Top": {
        ttb: 1,
        textureInfo: "jungle_tall_grass_top",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        harvestType: "cuttable",
        drops: null,
        specialToolDrop: {
          tool: "Shears",
          drops: "Jungle Tall Grass"
        },
        itemTexture: "jungle_tall_grass_top",
        canBePlacedOver: !0
      },
      Catnip: {
        displayName: {
          translationKey: "item:catnip"
        },
        ttb: 1,
        textureInfo: "catnip",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        drops: null,
        harvestType: "cuttable",
        specialToolDrop: {
          tool: "Shears",
          drops: "Catnip"
        },
        canBePlacedOver: !0
      },
      "Mango Log": {
        displayName: {
          translationKey: "item:mangoLog"
        },
        ttb: 2400,
        textureInfo: "log_mango",
        harvestType: "wood"
      },
      "Barkless Mango Log": {
        displayName: {
          translationKey: "item:barklessMangoLog"
        },
        ttb: 2e3,
        textureInfo: "stripped_mango_log",
        harvestType: "wood"
      },
      "Barkless Mango Log|TreeBase|Mango": {
        ttb: 2e3,
        textureInfo: "stripped_mango_log",
        harvestType: "wood",
        drops: "Barkless Mango Log"
      },
      "Mango Wood Planks": {
        displayName: {
          translationKey: "item:mangoWoodPlanks"
        },
        ttb: 1800,
        textureInfo: "planks_mango",
        harvestType: "wood"
      },
      "Mango Leaves": {
        displayName: {
          translationKey: "item:mangoLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_mango",
        harvestType: "cuttable"
      },
      "Mango Door": {
        displayName: {
          translationKey: "item:mangoDoor"
        },
        ttb: 3600,
        itemTexture: "mango_door",
        model: "door",
        harvestType: "wood",
        rootMetaDesc: "Mango Door|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "Mango Door"
      },
      "Mango Door|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Mango Door|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Mango Door|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Mango Door|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Mango Door|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Mango Door|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood"
      },
      "Mango Door|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood"
      },
      "_Mango Door Top": {
        ttb: 3600,
        itemTexture: "mango_door",
        harvestType: "wood",
        model: "door",
        drops: "Mango Door",
        rootMetaDesc: "_Mango Door Top|meta|rot1|closed",
        particlesIgnoreBlack: !0,
        blockModel: "_Mango Door Top"
      },
      "_Mango Door Top|meta|rot1|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Mango Door"
      },
      "_Mango Door Top|meta|rot2|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Mango Door"
      },
      "_Mango Door Top|meta|rot2|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Mango Door"
      },
      "_Mango Door Top|meta|rot3|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Mango Door"
      },
      "_Mango Door Top|meta|rot3|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Mango Door"
      },
      "_Mango Door Top|meta|rot4|closed": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Mango Door"
      },
      "_Mango Door Top|meta|rot4|open": {
        ttb: 3600,
        harvestType: "wood",
        drops: "Mango Door"
      },
      "Mango Trapdoor": {
        displayName: {
          translationKey: "item:mangoTrapdoor"
        },
        ttb: 2800,
        itemTexture: "mango_trapdoor",
        model: "trapdoor",
        harvestType: "wood",
        rootMetaDesc: "Mango Trapdoor|meta|rot1|closed",
        blockModel: "Mango Trapdoor",
        heldItemScale: .5,
        blockModelItem: !0
      },
      "Mango Trapdoor|meta|rot1|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Mango Trapdoor|meta|rot2|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Mango Trapdoor|meta|rot2|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Mango Trapdoor|meta|rot3|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Mango Trapdoor|meta|rot3|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Mango Trapdoor|meta|rot4|closed": {
        ttb: 2800,
        harvestType: "wood"
      },
      "Mango Trapdoor|meta|rot4|open": {
        ttb: 2800,
        harvestType: "wood",
        solid: !1
      },
      "Mango Sapling": {
        displayName: {
          translationKey: "item:mangoSapling"
        },
        ttb: 1,
        textureInfo: "mango_sapling",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "mango_sapling"
      },
      "Mango Log|TreeBase|Mango": {
        ttb: 2400,
        textureInfo: "log_mango",
        harvestType: "wood",
        drops: "Mango Log"
      },
      "Mango Leaves|TreeCanopy": {
        ttb: 350,
        textureInfo: "leaves_mango",
        harvestType: "cuttable",
        drops: "Mango Leaves"
      },
      ...(0, ZU.Nb)("Mango Slab", {
        displayName: {
          translationKey: "item:mangoSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_mango_side", "planks_mango"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "wood",
        slabFullBlock: "Mango Wood Planks",
        rootMetaDesc: "Mango Slab|meta|rot1|bot"
      }),
      ...(0, ZU.Gb)("Mango Ladder", {
        displayName: {
          translationKey: "item:mangoLadder"
        },
        ttb: 1e3,
        itemTexture: "ladder_mango",
        model: "rotatableOffset",
        harvestType: "wood",
        rootMetaDesc: "Mango Ladder|meta|rot1",
        modelScale: 1,
        solid: !1,
        blockModel: "Mango Ladder",
        heldItemScale: 1,
        blockModelItem: !0
      }),
      "Mango Block": {
        displayName: {
          translationKey: "item:mangoBlock"
        },
        ttb: 600,
        textureInfo: ["mango_block_side", "mango_block_top", "mango_block_bottom"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "wood"
      },
      "Banana Block": {
        displayName: {
          translationKey: "item:bananaBlock"
        },
        ttb: 1200,
        textureInfo: ["banana_block_side", "banana_block_top"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "wood"
      },
      "Banana Seeds": {
        displayName: {
          translationKey: "item:bananaSeeds"
        },
        ttb: 400,
        textureInfo: "banana_stem",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "banana_seeds",
        description: {
          translationKey: "item:bananaSeedsDescription"
        }
      },
      "Banana Seeds|Growing": {
        ttb: 400,
        textureInfo: "banana_stem",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: "Banana Seeds"
      },
      ...(0, ZU.Gb)("Attached Banana Stem", {
        displayName: {
          translationKey: "item:attachedBananaStem"
        },
        ttb: 400,
        textureInfo: ["attached_banana_stem_wrapper", "attached_banana_stem"],
        model: "CustomPlanes|rotatable",
        solid: !1,
        harvestType: "cuttable",
        drops: "Banana Seeds",
        rootMetaDesc: "Attached Banana Stem|meta|rot1",
        customPlanesInfo: [{
          textureIdx: 0,
          yRot: Math.PI / 4
        }, {
          textureIdx: 0,
          yRot: 3 * Math.PI / 4
        }, {
          textureIdx: 1,
          yRot: 3 * Math.PI / 2
        }]
      }),
      "Dangling Rope": {
        displayName: {
          translationKey: "item:danglingRope"
        },
        ttb: 225,
        itemTexture: "dangling_rope",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        blockModel: "Dangling Rope",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375,
          backFaceCulling: !0
        },
        description: {
          translationKey: "item:ceilingClimbableDescription"
        },
        climbableInside: {
          upForceScalar: .95
        }
      },
      "Dangling Vine": {
        displayName: {
          translationKey: "item:danglingVine"
        },
        ttb: 225,
        itemTexture: "dangling_vine",
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        blockModel: "Dangling Vine",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375,
          backFaceCulling: !0
        },
        description: {
          translationKey: "item:ceilingClimbableDescription"
        },
        climbableInside: {
          upForceScalar: .95
        }
      },
      ...(0, ZU.mb)("Gorilla"),
      ...(0, ZU.mb)("Wildcat"),
      "Fruity Maple Leaves": {
        displayName: {
          translationKey: "item:fruityMapleLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_maple_fruity",
        harvestType: "cuttable",
        drops: null,
        specialToolDrop: {
          tool: "Shears",
          drops: "Fruity Maple Leaves"
        }
      },
      "Pine Cone Leaves": {
        displayName: {
          translationKey: "item:pineConeLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_pine_cone",
        harvestType: "cuttable",
        drops: null,
        specialToolDrop: {
          tool: "Shears",
          drops: "Pine Cone Leaves"
        }
      },
      "Fruity Plum Leaves": {
        displayName: {
          translationKey: "item:fruityPlumLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_plum_fruity",
        harvestType: "cuttable",
        drops: null,
        specialToolDrop: {
          tool: "Shears",
          drops: "Fruity Plum Leaves"
        }
      },
      "Fruity Palm Leaves": {
        displayName: {
          translationKey: "item:fruityPalmLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_palm_fruity",
        harvestType: "cuttable",
        drops: null,
        specialToolDrop: {
          tool: "Shears",
          drops: "Fruity Palm Leaves"
        }
      },
      "Fruity Pear Leaves": {
        displayName: {
          translationKey: "item:fruityPearLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_pear_fruity",
        harvestType: "cuttable",
        drops: null,
        specialToolDrop: {
          tool: "Shears",
          drops: "Fruity Pear Leaves"
        }
      },
      "Fruity Cherry Leaves": {
        displayName: {
          translationKey: "item:fruityCherryLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_cherry_fruity",
        harvestType: "cuttable",
        drops: null,
        specialToolDrop: {
          tool: "Shears",
          drops: "Fruity Cherry Leaves"
        }
      },
      "Fruity Mango Leaves": {
        displayName: {
          translationKey: "item:fruityMangoLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_mango_fruity",
        harvestType: "cuttable",
        drops: null,
        specialToolDrop: {
          tool: "Shears",
          drops: "Fruity Mango Leaves"
        }
      },
      ...(0, ZU.mb)("Draugr Huntress"),
      ...(0, ZU.mb)("Magma Golem"),
      "Black Portal": {
        displayName: {
          translationKey: "item:blackPortal"
        },
        textureInfo: {
          animTextures: ["black_portal0", "black_portal1", "black_portal2", "black_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Black")
      },
      "Blue Portal": {
        displayName: {
          translationKey: "item:bluePortal"
        },
        textureInfo: {
          animTextures: ["blue_portal0", "blue_portal1", "blue_portal2", "blue_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Blue")
      },
      "Brown Portal": {
        displayName: {
          translationKey: "item:brownPortal"
        },
        textureInfo: {
          animTextures: ["brown_portal0", "brown_portal1", "brown_portal2", "brown_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Brown")
      },
      "Cyan Portal": {
        displayName: {
          translationKey: "item:cyanPortal"
        },
        textureInfo: {
          animTextures: ["cyan_portal0", "cyan_portal1", "cyan_portal2", "cyan_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Cyan")
      },
      "Gray Portal": {
        displayName: {
          translationKey: "item:grayPortal"
        },
        textureInfo: {
          animTextures: ["gray_portal0", "gray_portal1", "gray_portal2", "gray_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Gray")
      },
      "Green Portal": {
        displayName: {
          translationKey: "item:greenPortal"
        },
        textureInfo: {
          animTextures: ["green_portal0", "green_portal1", "green_portal2", "green_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Green")
      },
      "Grey Portal": {
        displayName: {
          translationKey: "item:greyPortal"
        },
        textureInfo: {
          animTextures: ["grey_portal0", "grey_portal1", "grey_portal2", "grey_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Grey")
      },
      "Light Blue Portal": {
        displayName: {
          translationKey: "item:lightbluePortal"
        },
        textureInfo: {
          animTextures: ["lightblue_portal0", "lightblue_portal1", "lightblue_portal2", "lightblue_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Light Blue")
      },
      "Light Gray Portal": {
        displayName: {
          translationKey: "item:lightgrayPortal"
        },
        textureInfo: {
          animTextures: ["lightgray_portal0", "lightgray_portal1", "lightgray_portal2", "lightgray_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Light Gray")
      },
      "Lime Portal": {
        displayName: {
          translationKey: "item:limePortal"
        },
        textureInfo: {
          animTextures: ["lime_portal0", "lime_portal1", "lime_portal2", "lime_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Lime")
      },
      "Magenta Portal": {
        displayName: {
          translationKey: "item:magentaPortal"
        },
        textureInfo: {
          animTextures: ["magenta_portal0", "magenta_portal1", "magenta_portal2", "magenta_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Magenta")
      },
      "Orange Portal": {
        displayName: {
          translationKey: "item:orangePortal"
        },
        textureInfo: {
          animTextures: ["orange_portal0", "orange_portal1", "orange_portal2", "orange_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Orange")
      },
      "Pink Portal": {
        displayName: {
          translationKey: "item:pinkPortal"
        },
        textureInfo: {
          animTextures: ["pink_portal0", "pink_portal1", "pink_portal2", "pink_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Pink")
      },
      "Purple Portal": {
        displayName: {
          translationKey: "item:purplePortal"
        },
        textureInfo: {
          animTextures: ["purple_portal0", "purple_portal1", "purple_portal2", "purple_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Purple")
      },
      "Red Portal": {
        displayName: {
          translationKey: "item:redPortal"
        },
        textureInfo: {
          animTextures: ["red_portal0", "red_portal1", "red_portal2", "red_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Red")
      },
      "White Portal": {
        displayName: {
          translationKey: "item:whitePortal"
        },
        textureInfo: {
          animTextures: ["white_portal0", "white_portal1", "white_portal2", "white_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("White")
      },
      "Yellow Portal": {
        displayName: {
          translationKey: "item:yellowPortal"
        },
        textureInfo: {
          animTextures: ["yellow_portal0", "yellow_portal1", "yellow_portal2", "yellow_portal3"],
          animationInterval: 500,
          interpolateFrames: !1
        },
        drops: null,
        harvestType: "rock",
        solid: !0,
        mR: (0, ZU.zb)("Yellow")
      },
      "Leather Block": {
        displayName: {
          translationKey: "item:leatherBlock"
        },
        ttb: 960,
        textureInfo: ["leather_block_side", "leather_block_top"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      ...(0, ZU.mb)("Horse"),
      "Tomato Plant": {
        displayName: {
          translationKey: "item:tomato"
        },
        ttb: 400,
        textureInfo: "tomato_plant_stage0",
        itemTexture: "tomato_plant_stage0",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable"
      },
      ...(0, ZU.xb)("Tomato Plant", {
        displayName: {
          translationKey: "item:tomato"
        },
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: null
      }, ["tomato_plant_stage1"], {
        1: {
          itemTexture: "tomato_plant_stage1"
        }
      }),
      "Tomato Plant|FreshlyGrown": {
        displayName: {
          translationKey: "item:tomato"
        },
        ttb: 400,
        textureInfo: "tomato_plant_stage2",
        itemTexture: "tomato_plant_stage2",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        onMinedAura: 5
      },
      "Tomato Plant|Top|FreshlyGrown": {
        displayName: {
          translationKey: "item:tomato"
        },
        ttb: 400,
        textureInfo: "tomato_plant_stage2_top",
        itemTexture: "tomato_plant_stage2_top",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        onMinedAura: 5
      },
      "Carrot Plant": {
        displayName: {
          translationKey: "item:carrotSeeds"
        },
        ttb: 400,
        textureInfo: "carrot_plant_stage0",
        itemTexture: "carrot_seeds",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: "Carrot Seeds",
        description: {
          translationKey: "item:carrotSeedsDescription"
        }
      },
      ...(0, ZU.xb)("Carrot Plant", {
        displayName: {
          translationKey: "item:carrotSeeds"
        },
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "carrot_seeds",
        drops: "Carrot Seeds",
        description: {
          translationKey: "item:carrotSeedsDescription"
        }
      }, ["carrot_plant_stage1"]),
      "Carrot Plant|FreshlyGrown": {
        displayName: {
          translationKey: "item:carrotSeeds"
        },
        ttb: 400,
        textureInfo: "carrot_plant_stage2",
        itemTexture: "carrot_seeds",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        description: {
          translationKey: "item:carrotSeedsDescription"
        },
        onMinedAura: 5
      },
      "Potato Plant": {
        displayName: {
          translationKey: "item:potatoSeeds"
        },
        ttb: 400,
        textureInfo: "potato_plant_stage0",
        itemTexture: "potato_seeds",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: "Potato Seeds",
        description: {
          translationKey: "item:potatoSeedsDescription"
        }
      },
      ...(0, ZU.xb)("Potato Plant", {
        displayName: {
          translationKey: "item:potatoSeeds"
        },
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "potato_seeds",
        drops: "Potato Seeds",
        description: {
          translationKey: "item:potatoSeedsDescription"
        }
      }, ["potato_plant_stage1"]),
      "Potato Plant|FreshlyGrown": {
        displayName: {
          translationKey: "item:potatoSeeds"
        },
        ttb: 400,
        textureInfo: "potato_plant_stage2",
        itemTexture: "potato_seeds",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        onMinedAura: 5,
        description: {
          translationKey: "item:potatoSeedsDescription"
        }
      },
      "Strawberry Bush": {
        displayName: {
          translationKey: "item:strawberries"
        },
        ttb: 400,
        textureInfo: "strawberry_bush_stage0",
        itemTexture: "strawberry_bush_stage0",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable"
      },
      ...(0, ZU.xb)("Strawberry Bush", {
        displayName: {
          translationKey: "item:strawberries"
        },
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: null
      }, ["strawberry_bush_stage1", "strawberry_bush_stage2"], {
        1: {
          itemTexture: "strawberry_bush_stage1"
        },
        2: {
          itemTexture: "strawberry_bush_stage2",
          onMinedAura: 5
        }
      }),
      "Sugar Cane Plant": {
        displayName: {
          translationKey: "item:sugarCane"
        },
        ttb: 400,
        textureInfo: "sugar_cane_plant_stage0",
        itemTexture: "sugar_cane_plant_stage0",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable"
      },
      ...(0, ZU.xb)("Sugar Cane Plant", {
        displayName: {
          translationKey: "item:sugarCane"
        },
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: null
      }, ["sugar_cane_plant_stage1"], {
        1: {
          itemTexture: "sugar_cane_plant_stage1"
        }
      }),
      "Sugar Cane Plant|FreshlyGrown": {
        displayName: {
          translationKey: "item:sugarCane"
        },
        ttb: 400,
        textureInfo: "sugar_cane_plant_stage2",
        itemTexture: "sugar_cane_plant_stage2",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        onMinedAura: 5
      },
      "Sugar Cane Plant|Top|FreshlyGrown": {
        displayName: {
          translationKey: "item:sugarCane"
        },
        ttb: 400,
        textureInfo: "sugar_cane_plant_stage2_top",
        itemTexture: "sugar_cane_plant_stage2_top",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        onMinedAura: 5
      },
      "Lettuce Plant": {
        displayName: {
          translationKey: "item:lettuce"
        },
        ttb: 400,
        textureInfo: "lettuce_plant_stage0",
        itemTexture: "lettuce_plant_stage0",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable"
      },
      ...(0, ZU.xb)("Lettuce Plant", {
        displayName: {
          translationKey: "item:lettuce"
        },
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: null
      }, ["lettuce_plant_stage1"], {
        1: {
          itemTexture: "lettuce_plant_stage1"
        }
      }),
      "Lettuce Plant|FreshlyGrown": {
        displayName: {
          translationKey: "item:lettuce"
        },
        ttb: 400,
        textureInfo: "lettuce_plant_stage2",
        itemTexture: "lettuce_plant_stage2",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        onMinedAura: 5
      },
      "Coffee Plant": {
        displayName: {
          translationKey: "item:coffeeBean"
        },
        ttb: 400,
        textureInfo: "coffee_plant_stage0",
        itemTexture: "coffee_plant_stage0",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable"
      },
      ...(0, ZU.xb)("Coffee Plant", {
        displayName: {
          translationKey: "item:coffeeBean"
        },
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: null
      }, ["coffee_plant_stage1"], {
        1: {
          itemTexture: "coffee_plant_stage1"
        }
      }),
      "Coffee Plant|FreshlyGrown": {
        displayName: {
          translationKey: "item:coffeeBean"
        },
        ttb: 400,
        textureInfo: "coffee_plant_stage2",
        itemTexture: "coffee_plant_stage2",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        onMinedAura: 5
      },
      "Cauliflower Plant": {
        displayName: {
          translationKey: "item:cauliflower"
        },
        ttb: 400,
        textureInfo: "cauliflower_plant_stage0",
        itemTexture: "cauliflower_plant_stage0",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable"
      },
      ...(0, ZU.xb)("Cauliflower Plant", {
        displayName: {
          translationKey: "item:cauliflower"
        },
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: null
      }, ["cauliflower_plant_stage1"], {
        1: {
          itemTexture: "cauliflower_plant_stage1"
        }
      }),
      "Cauliflower Plant|FreshlyGrown": {
        displayName: {
          translationKey: "item:cauliflower"
        },
        ttb: 400,
        textureInfo: "cauliflower_plant_stage2",
        itemTexture: "cauliflower_plant_stage2",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        onMinedAura: 5
      },
      "Parsnip Plant": {
        displayName: {
          translationKey: "item:parsnip"
        },
        ttb: 400,
        textureInfo: "parsnip_plant_stage0",
        itemTexture: "parsnip_plant_stage0",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable"
      },
      ...(0, ZU.xb)("Parsnip Plant", {
        displayName: {
          translationKey: "item:parsnip"
        },
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: null
      }, ["parsnip_plant_stage1"], {
        1: {
          itemTexture: "parsnip_plant_stage1"
        }
      }),
      "Parsnip Plant|FreshlyGrown": {
        displayName: {
          translationKey: "item:parsnip"
        },
        ttb: 400,
        textureInfo: "parsnip_plant_stage2",
        itemTexture: "parsnip_plant_stage2",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        onMinedAura: 5
      },
      "Blueberry Bush": {
        displayName: {
          translationKey: "item:blueberries"
        },
        ttb: 400,
        textureInfo: "blueberry_bush_stage0",
        itemTexture: "blueberry_bush_stage0",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable"
      },
      ...(0, ZU.xb)("Blueberry Bush", {
        displayName: {
          translationKey: "item:blueberries"
        },
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: null
      }, ["blueberry_bush_stage1", "blueberry_bush_stage2"], {
        1: {
          itemTexture: "blueberry_bush_stage1"
        },
        2: {
          itemTexture: "blueberry_bush_stage2",
          onMinedAura: 5
        }
      }),
      "Red Cabbage Plant": {
        displayName: {
          translationKey: "item:redCabbage"
        },
        ttb: 400,
        textureInfo: "red_cabbage_stage0",
        itemTexture: "red_cabbage_stage0",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable"
      },
      ...(0, ZU.xb)("Red Cabbage Plant", {
        displayName: {
          translationKey: "item:redCabbage"
        },
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: null
      }, ["red_cabbage_stage1"], {
        1: {
          itemTexture: "red_cabbage_stage1"
        }
      }),
      "Red Cabbage Plant|FreshlyGrown": {
        displayName: {
          translationKey: "item:redCabbage"
        },
        ttb: 400,
        textureInfo: "red_cabbage_stage2",
        itemTexture: "red_cabbage_stage2",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        onMinedAura: 5
      },
      "Beetroot Plant": {
        displayName: {
          translationKey: "item:beetrootSeeds"
        },
        ttb: 400,
        textureInfo: "beetroot_plant_stage0",
        itemTexture: "beetroot_seeds",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        drops: "Beetroot Seeds",
        description: {
          translationKey: "item:beetrootSeedsDescription"
        }
      },
      ...(0, ZU.xb)("Beetroot Plant", {
        displayName: {
          translationKey: "item:beetrootSeeds"
        },
        ttb: 400,
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        itemTexture: "beetroot_seeds",
        drops: "Beetroot Seeds",
        description: {
          translationKey: "item:beetrootSeedsDescription"
        }
      }, ["beetroot_plant_stage1"]),
      "Beetroot Plant|FreshlyGrown": {
        displayName: {
          translationKey: "item:beetrootSeeds"
        },
        ttb: 400,
        textureInfo: "beetroot_plant_stage2",
        itemTexture: "beetroot_seeds",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        onMinedAura: 5,
        description: {
          translationKey: "item:beetrootSeedsDescription"
        }
      },
      "Autumn Aspen Leaves": {
        displayName: {
          translationKey: "item:autumnAspenLeaves"
        },
        ttb: 350,
        textureInfo: "leaves_aspen_autumn",
        harvestType: "cuttable"
      },
      "Autumn Aspen Leaves|TreeCanopy": {
        ttb: 350,
        textureInfo: "leaves_aspen_autumn",
        harvestType: "cuttable",
        drops: "Autumn Aspen Leaves"
      },
      "Autumn Fern": {
        displayName: {
          translationKey: "item:autumnFern"
        },
        ttb: 1,
        textureInfo: "autumn_fern",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        drops: null,
        harvestType: "cuttable",
        specialToolDrop: {
          tool: "Shears",
          drops: "Autumn Fern"
        },
        canBePlacedOver: !0
      },
      ...(0, ZU.Kb)("Iron Chest", {
        displayName: {
          translationKey: "item:ironChest"
        },
        ttb: 7200,
        textureInfo: ["iron_chest_front", "iron_chest_side", "iron_chest_top[rot[1", "iron_chest_top[rot[2", "iron_chest_top[rot[3", "iron_chest_top[rot[4", "iron_chest_back"],
        harvestType: "rock",
        rootMetaDesc: "Iron Chest|meta|rot1",
        description: {
          translationKey: "item:ironChestDescription"
        }
      }, [
        [1, 1, 2, 2, 0, 6],
        [0, 6, 3, 3, 1, 1],
        [1, 1, 4, 4, 6, 0],
        [6, 0, 5, 5, 1, 1]
      ]),
      Crate: {
        displayName: {
          translationKey: "item:crate"
        },
        ttb: 600,
        textureInfo: "crate",
        harvestType: "wood"
      },
      "Carrot Block": {
        displayName: {
          translationKey: "item:carrotBlock"
        },
        ttb: 600,
        textureInfo: ["carrot_block_side", "carrot_block_top", "carrot_block_bottom"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "wood"
      },
      "Carrot Seeds": {
        displayName: {
          translationKey: "item:carrotSeeds"
        },
        ttb: 400,
        textureInfo: "carrot_plant_stage0",
        itemTexture: "carrot_seeds",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        description: {
          translationKey: "item:carrotSeedsDescription"
        }
      },
      "Potato Block": {
        displayName: {
          translationKey: "item:potatoBlock"
        },
        ttb: 600,
        textureInfo: "potato_block",
        harvestType: "wood"
      },
      "Potato Seeds": {
        displayName: {
          translationKey: "item:potatoSeeds"
        },
        ttb: 400,
        textureInfo: "potato_plant_stage0",
        itemTexture: "potato_seeds",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        description: {
          translationKey: "item:potatoSeedsDescription"
        }
      },
      "Beetroot Block": {
        displayName: {
          translationKey: "item:beetrootBlock"
        },
        ttb: 600,
        textureInfo: ["beetroot_block_side", "beetroot_block_top", "beetroot_block_bottom"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "wood"
      },
      "Beetroot Seeds": {
        displayName: {
          translationKey: "item:beetrootSeeds"
        },
        ttb: 400,
        textureInfo: "beetroot_plant_stage0",
        itemTexture: "beetroot_seeds",
        model: "CentreCross",
        solid: !1,
        harvestType: "cuttable",
        description: {
          translationKey: "item:beetrootSeedsDescription"
        }
      },
      ...(0, ZU.C)("White Banner", {
        displayName: {
          translationKey: "item:whiteBanner"
        },
        ttb: 240,
        itemTexture: "banner_white",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "White Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "White Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Orange Banner", {
        displayName: {
          translationKey: "item:orangeBanner"
        },
        ttb: 240,
        itemTexture: "banner_orange",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Orange Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Orange Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Magenta Banner", {
        displayName: {
          translationKey: "item:magentaBanner"
        },
        ttb: 240,
        itemTexture: "banner_magenta",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Magenta Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Magenta Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Light Blue Banner", {
        displayName: {
          translationKey: "item:lightBlueBanner"
        },
        ttb: 240,
        itemTexture: "banner_light_blue",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Light Blue Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Light Blue Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Yellow Banner", {
        displayName: {
          translationKey: "item:yellowBanner"
        },
        ttb: 240,
        itemTexture: "banner_yellow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Yellow Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Yellow Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Lime Banner", {
        displayName: {
          translationKey: "item:limeBanner"
        },
        ttb: 240,
        itemTexture: "banner_lime",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Lime Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Lime Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Pink Banner", {
        displayName: {
          translationKey: "item:pinkBanner"
        },
        ttb: 240,
        itemTexture: "banner_pink",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Pink Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Pink Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Gray Banner", {
        displayName: {
          translationKey: "item:grayBanner"
        },
        ttb: 240,
        itemTexture: "banner_gray",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Gray Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Gray Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Light Gray Banner", {
        displayName: {
          translationKey: "item:lightGrayBanner"
        },
        ttb: 240,
        itemTexture: "banner_light_gray",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Light Gray Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Light Gray Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Cyan Banner", {
        displayName: {
          translationKey: "item:cyanBanner"
        },
        ttb: 240,
        itemTexture: "banner_cyan",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Cyan Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Cyan Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Purple Banner", {
        displayName: {
          translationKey: "item:purpleBanner"
        },
        ttb: 240,
        itemTexture: "banner_purple",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Purple Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Purple Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Blue Banner", {
        displayName: {
          translationKey: "item:blueBanner"
        },
        ttb: 240,
        itemTexture: "banner_blue",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Blue Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Blue Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Brown Banner", {
        displayName: {
          translationKey: "item:brownBanner"
        },
        ttb: 240,
        itemTexture: "banner_brown",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Brown Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Brown Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Green Banner", {
        displayName: {
          translationKey: "item:greenBanner"
        },
        ttb: 240,
        itemTexture: "banner_green",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Green Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Green Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Red Banner", {
        displayName: {
          translationKey: "item:redBanner"
        },
        ttb: 240,
        itemTexture: "banner_red",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Red Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Red Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Black Banner", {
        displayName: {
          translationKey: "item:blackBanner"
        },
        ttb: 240,
        itemTexture: "banner_black",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Black Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Black Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Draugr Banner", {
        displayName: {
          translationKey: "item:draugrBanner"
        },
        ttb: 240,
        itemTexture: "banner_draugr",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Draugr Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Draugr Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.mb)("Spirit Golem"),
      ...(0, ZU.mb)("Spirit Wolf"),
      ...(0, ZU.mb)("Spirit Bear"),
      ...(0, ZU.mb)("Spirit Stag"),
      ...(0, ZU.mb)("Spirit Gorilla"),
      "Fertilised Soil": {
        displayName: {
          translationKey: "item:fertilisedSoil"
        },
        ttb: 600,
        textureInfo: "fertilised_soil",
        harvestType: "granule",
        drops: "Tilled Soil"
      },
      ...(0, ZU.jb)("Sheep"),
      ...(0, ZU.jb)("Cow"),
      ...(0, ZU.jb)("Pig"),
      ...(0, ZU.jb)("Horse"),
      ...(0, ZU.jb)("Wolf"),
      ...(0, ZU.jb)("Deer"),
      ...(0, ZU.jb)("Wildcat"),
      "Hollow Crate": {
        displayName: {
          translationKey: "item:hollowCrate"
        },
        ttb: 600,
        textureInfo: "crate",
        harvestType: "wood",
        solid: !1
      },
      ...(0, ZU.mb)("Draugr Warper"),
      ...(0, ZU.Ab)("Radar", "_Radar Dish Up", "active_radar", "radar_side_active", "radar_top_active"),
      ...(0, ZU.Ab)("Inactive Radar", "_Radar Dish Down", "inactive_radar", "radar_side_inactive", "radar_top_inactive"),
      ...(0, ZU.Ab)("Active Radar", "_Radar Dish Up", "active_radar", "radar_side_active", {
        textureInfo: ["radar_side_active", "radar_bottom", {
          animTextures: ["radar_screen0[rot[1", "radar_screen1[rot[1", "radar_screen2[rot[1", "radar_screen3[rot[1"],
          animationInterval: 275
        }, {
          animTextures: ["radar_screen0[rot[2", "radar_screen1[rot[2", "radar_screen2[rot[2", "radar_screen3[rot[2"],
          animationInterval: 275
        }, {
          animTextures: ["radar_screen0[rot[3", "radar_screen1[rot[3", "radar_screen2[rot[3", "radar_screen3[rot[3"],
          animationInterval: 275
        }, {
          animTextures: ["radar_screen0[rot[4", "radar_screen1[rot[4", "radar_screen2[rot[4", "radar_screen3[rot[4"],
          animationInterval: 275
        }],
        texturesPerSide: [
          [0, 0, 2, 1, 0, 0],
          [0, 0, 3, 1, 0, 0],
          [0, 0, 4, 1, 0, 0],
          [0, 0, 5, 1, 0, 0]
        ]
      }),
      "Lucky Block": {
        displayName: {
          translationKey: "item:luckyBlock"
        },
        ttb: 1200,
        textureInfo: "yellow_lucky_block",
        harvestType: "rock"
      },
      "Ultra Lucky Block": {
        displayName: {
          translationKey: "item:ultraLuckyBlock"
        },
        ttb: 1200,
        textureInfo: "light_blue_lucky_block",
        harvestType: "rock"
      },
      ...(0, ZU.Gb)("Gold Trophy", {
        displayName: {
          translationKey: "item:goldTrophy"
        },
        ttb: 2e3,
        harvestType: "rock",
        model: "rotatable",
        itemTexture: "gold_trophy",
        rootMetaDesc: "Gold Trophy|meta|rot1",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        blockModel: "Gold Trophy"
      }),
      ...(0, ZU.Pb)("Magenta"),
      ...(0, ZU.Pb)("Light Gray"),
      ...(0, ZU.Pb)("Red"),
      "INTERNAL_MESH_Gold Trophy": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "Gold Trophy",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1
      },
      ...(0, ZU.mb)("Frost Wraith"),
      ...(0, ZU.mb)("Draugr Reaver"),
      ...(0, ZU.Pb)("White"),
      ...(0, ZU.Pb)("Orange"),
      ...(0, ZU.Pb)("Light Blue"),
      ...(0, ZU.Pb)("Yellow"),
      ...(0, ZU.Pb)("Lime"),
      ...(0, ZU.Pb)("Pink"),
      ...(0, ZU.Pb)("Gray"),
      ...(0, ZU.Pb)("Cyan"),
      ...(0, ZU.Pb)("Purple"),
      ...(0, ZU.Pb)("Blue"),
      ...(0, ZU.Pb)("Brown"),
      ...(0, ZU.Pb)("Green"),
      ...(0, ZU.Pb)("Black"),
      ...(0, ZU.C)("Skull Banner", {
        displayName: {
          translationKey: "item:skullBanner"
        },
        ttb: 240,
        itemTexture: "banner_skull",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Skull Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Skull Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      ...(0, ZU.C)("Rainbow Banner", {
        displayName: {
          translationKey: "item:rainbowBanner"
        },
        ttb: 240,
        itemTexture: "banner_rainbow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Rainbow Banner|meta|rot1|bot",
        particlesIgnoreBlack: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        solid: !1,
        blockModel: "Rainbow Banner",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      }),
      "Duo Blocchino Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "2_block",
        blockModel: "2_block",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Bebek Bebek Bebek Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "bebek_bebek_bebek",
        blockModel: "bebek_bebek_bebek",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Bobino Musculino Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "bobino_musculino",
        blockModel: "bobino_musculino",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Bobzilla Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "bobzilla",
        blockModel: "bobzilla",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Brra Brra Pachim Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "brra_brra_pachim",
        blockModel: "brra_brra_pachim",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 2.5,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Capitano Explovissimo Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "capitano_explovissimo",
        blockModel: "capitano_explovissimo",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Cappuccino Ninjino Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "cappuccino_ninjino",
        blockModel: "cappuccino_ninjino",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Chimpanzano Bananano Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "chimpanzano_bananano",
        blockModel: "chimpanzano_bananano",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Il Wizardini Del Porko Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "il_wizardini_del_porko",
        blockModel: "il_wizardini_del_porko",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Lucchia Blocchi Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "lucchia_blocchi",
        blockModel: "lucchia_blocchi",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Monsieur Bedwar Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "monsieur_bedwar",
        blockModel: "monsieur_bedwar",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Twirlina Cappucina Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "twirlina_cappucina",
        blockModel: "twirlina_cappucina",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Weapon Lucky Block": {
        displayName: {
          translationKey: "item:weaponLuckyBlock"
        },
        ttb: 1200,
        textureInfo: ["red_lucky_block", "weapon_lucky_block"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Boiling Pot": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "boiling_pot",
        blockModel: "boiling_pot",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Chopping Board": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "chopping_board",
        blockModel: "chopping_board",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Frying Pan": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "frying_pan",
        blockModel: "frying_pan",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Hob Boiling": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "hob_boiling",
        blockModel: "hob_boiling",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Hob Frying": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "hob_frying",
        blockModel: "hob_frying",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Kitchen Worktop": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "kitchen_worktop",
        blockModel: "kitchen_worktop",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Slicing Board": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "slicing_board",
        blockModel: "slicing_board",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      },
      ...(0, ZU.Gb)("Wood Trophy", {
        displayName: {
          translationKey: "item:woodTrophy"
        },
        ttb: 2e3,
        harvestType: "rock",
        model: "rotatable",
        itemTexture: "wood_trophy",
        rootMetaDesc: "Wood Trophy|meta|rot1",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        blockModel: "Wood Trophy"
      }),
      "INTERNAL_MESH_Wood Trophy": {
        ttb: 2e3,
        harvestType: "wood",
        blockModel: "Wood Trophy",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1
      },
      ...(0, ZU.Gb)("Stone Trophy", {
        displayName: {
          translationKey: "item:stoneTrophy"
        },
        ttb: 2e3,
        harvestType: "rock",
        model: "rotatable",
        itemTexture: "stone_trophy",
        rootMetaDesc: "Stone Trophy|meta|rot1",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        blockModel: "Stone Trophy"
      }),
      "INTERNAL_MESH_Stone Trophy": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "Stone Trophy",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1
      },
      ...(0, ZU.Gb)("Iron Trophy", {
        displayName: {
          translationKey: "item:ironTrophy"
        },
        ttb: 2e3,
        harvestType: "rock",
        model: "rotatable",
        itemTexture: "iron_trophy",
        rootMetaDesc: "Iron Trophy|meta|rot1",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        blockModel: "Iron Trophy"
      }),
      "INTERNAL_MESH_Iron Trophy": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "Iron Trophy",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1
      },
      ...(0, ZU.Gb)("Diamond Trophy", {
        displayName: {
          translationKey: "item:diamondTrophy"
        },
        ttb: 2e3,
        harvestType: "rock",
        model: "rotatable",
        itemTexture: "diamond_trophy",
        rootMetaDesc: "Diamond Trophy|meta|rot1",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        blockModel: "Diamond Trophy"
      }),
      "INTERNAL_MESH_Diamond Trophy": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "Diamond Trophy",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1
      },
      ...(0, ZU.Gb)("Moonstone Trophy", {
        displayName: {
          translationKey: "item:moonstoneTrophy"
        },
        ttb: 2e3,
        harvestType: "rock",
        model: "rotatable",
        itemTexture: "moonstone_trophy",
        rootMetaDesc: "Moonstone Trophy|meta|rot1",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        blockModel: "Moonstone Trophy",
        mR: [5, 6, 8]
      }),
      "INTERNAL_MESH_Moonstone Trophy": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "Moonstone Trophy",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1
      },
      "Black Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_black",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Blue Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_blue",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Brown Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_brown",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Cyan Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_cyan",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Green Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_green",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Grey Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_grey",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Light Blue Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_light_blue",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Light Grey Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_light_grey",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Lime Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_lime",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Magenta Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_magenta",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Orange Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_orange",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Pink Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_pink",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Purple Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_purple",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Red Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_red",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "White Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_white",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Yellow Wave": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "wave_yellow",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        customModelInfo: {
          yOffset: -.5
        }
      },
      ...(0, ZU.Gb)("White Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:white)"
          }
        },
        ttb: 400,
        itemTexture: "white_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "White Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "White Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Orange Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:orange)"
          }
        },
        ttb: 400,
        itemTexture: "orange_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Orange Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Orange Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Magenta Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:magenta)"
          }
        },
        ttb: 400,
        itemTexture: "magenta_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Magenta Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Magenta Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Light Blue Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:light_blue)"
          }
        },
        ttb: 400,
        itemTexture: "light_blue_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Light Blue Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Light Blue Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Yellow Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:yellow)"
          }
        },
        ttb: 400,
        itemTexture: "yellow_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Yellow Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Yellow Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Lime Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:lime)"
          }
        },
        ttb: 400,
        itemTexture: "lime_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Lime Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Lime Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Pink Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:pink)"
          }
        },
        ttb: 400,
        itemTexture: "pink_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Pink Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Pink Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Grey Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:gray)"
          }
        },
        ttb: 400,
        itemTexture: "grey_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Grey Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Grey Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Light Grey Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:light_gray)"
          }
        },
        ttb: 400,
        itemTexture: "light_grey_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Light Grey Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Light Grey Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Cyan Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:cyan)"
          }
        },
        ttb: 400,
        itemTexture: "cyan_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Cyan Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Cyan Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Purple Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:purple)"
          }
        },
        ttb: 400,
        itemTexture: "purple_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Purple Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Purple Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Blue Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:blue)"
          }
        },
        ttb: 400,
        itemTexture: "blue_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Blue Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Blue Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Brown Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:brown)"
          }
        },
        ttb: 400,
        itemTexture: "brown_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Brown Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Brown Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Green Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:green)"
          }
        },
        ttb: 400,
        itemTexture: "green_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Green Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Green Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Red Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:red)"
          }
        },
        ttb: 400,
        itemTexture: "red_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Red Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Red Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      ...(0, ZU.Gb)("Black Directional Arrow", {
        displayName: {
          translationKey: "item:directionalArrow",
          params: {
            colour: "$t(colour:black)"
          }
        },
        ttb: 400,
        itemTexture: "black_directional_arrow",
        model: "rotatable",
        harvestType: "cuttable",
        rootMetaDesc: "Black Directional Arrow|meta|rot1",
        solid: !1,
        blockModel: "Black Directional Arrow",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        }
      }),
      Bin: {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "bin",
        blockModel: "bin",
        blockModelItem: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        heldItemScale: 4
      },
      ...(0, ZU.Gb)("Vending Machine", {
        ttb: 2e3,
        harvestType: "rock",
        model: "rotatable",
        itemTexture: "vending_machine",
        blockModel: "vending_machine_bottom",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        rootMetaDesc: "Vending Machine|meta|rot1"
      }),
      ...(0, ZU.Gb)("_Vending Machine Top", {
        ttb: 2e3,
        harvestType: "rock",
        model: "rotatable",
        blockModel: "vending_machine_top",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        drops: "Vending Machine",
        rootMetaDesc: "_Vending Machine Top|meta|rot1"
      }),
      "Job Application Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "job_application",
        blockModel: "job_application",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "John Beef Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "john_beef",
        blockModel: "john_beef",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "67 Statue": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "67",
        blockModel: "67",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 3,
        customModelInfo: {
          yOffset: -.5
        }
      },
      "Coloured Wheel": {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        itemTexture: "wheel",
        blockModel: "wheel",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 4,
        customModelInfo: {
          yOffset: 0
        }
      },
      UFO: {
        ttb: 2e3,
        harvestType: "rock",
        model: "CustomModel",
        blockModel: "ufo",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1
      },
      ...(0, ZU.pb)("Torch", {
        ttb: 300,
        harvestType: "cuttable",
        itemTexture: "torch",
        solid: !1,
        model: "CustomModel",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5,
          unlit: !0
        },
        blockModel: "torch",
        blockModelItem: !0,
        heldItemScale: 8,
        unlitStandaloneMesh: !0,
        rootMetaDesc: "Torch|meta|rot1|bot",
        mR: [14, 14, 12]
      }, {
        wallBlockModel: "torch_wall"
      }),
      ...(0, ZU.I)((UU => `${UU} Torch`), {
        ttb: 300,
        harvestType: "cuttable",
        itemTexture: UU => `torch_${(0,lU.Gd)(UU)}`,
        solid: !1,
        model: "CustomModel",
        modelScale: 8,
        customModelInfo: () => ({
          yOffset: -.5,
          unlit: !0
        }),
        blockModel: UU => `torch_${(0,lU.Gd)(UU)}`,
        blockModelItem: !0,
        heldItemScale: 8,
        unlitStandaloneMesh: !0,
        rootMetaDesc: UU => `${UU} Torch|meta|rot1|bot`,
        mR: UU => lU.z[UU]
      }, (UU => `torch_wall_${(0,lU.Gd)(UU)}`)),
      ...(0, ZU.F)((UU => `${UU} Neon`), {
        ttb: 200,
        harvestType: "granule",
        soundType: {
          break: "glass",
          place: "stone"
        },
        textureInfo: UU => `neon_${(0,lU.Gd)(UU)}`,
        unlitStandaloneMesh: !0,
        mR: UU => lU.z[UU]
      }),
      ...(0, ZU.Z)(),
      ...(0, ZU.F)((UU => `Invisible ${UU} Light`), {
        ttb: 3e3,
        harvestType: "rock",
        soundType: {
          break: "glass",
          place: "stone"
        },
        textureInfo: "invisible_solid",
        transTex: !0,
        solid: !1,
        mR: UU => lU.z[UU],
        drops: null
      }),
      "Invisible Sky Light": {
        ttb: 3e3,
        harvestType: "rock",
        soundType: {
          break: "glass",
          place: "stone"
        },
        textureInfo: "invisible_solid",
        transTex: !0,
        solid: !1,
        iN: 15,
        drops: null
      },
      "Dirt|PineGrassRoots": {
        ttb: 600,
        textureInfo: "dirt",
        harvestType: "granule"
      },
      "Dirt|JungleGrassRoots": {
        ttb: 600,
        textureInfo: "dirt",
        harvestType: "granule"
      },
      "Gun Lucky Block": {
        displayName: {
          translationKey: "item:gunLuckyBlock"
        },
        ttb: 1200,
        textureInfo: ["red_lucky_block", "gun_lucky_block"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Ghost Chest": {
        ttb: 1,
        textureInfo: ["ghost_chest_front", "ghost_chest_side", "ghost_chest_top", "ghost_chest_back"],
        texturePerSide: [1, 1, 2, 2, 0, 3],
        harvestType: "wood",
        transTex: !0,
        solid: !1,
        drops: null
      },
      "Ghost Lucky Block": {
        ttb: 1,
        textureInfo: "ghost_lucky_block",
        harvestType: "rock",
        transTex: !0,
        solid: !1,
        drops: null
      },
      "Ghost Mystery Block": {
        ttb: 1,
        textureInfo: "ghost_mystery_block",
        harvestType: "rock",
        transTex: !0,
        solid: !1,
        drops: null
      },
      Football: {
        textureInfo: "football_block",
        harvestType: "rock",
        ttb: 600,
        model: "CustomModel",
        itemTexture: "football",
        blockModel: "football",
        blockModelItem: !0,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        heldItemScale: 7
      },
      "Pet Lucky Block": {
        displayName: {
          translationKey: "item:petLuckyBlock"
        },
        ttb: 1200,
        textureInfo: ["lucky_block_pink_question", "pet_lucky_block"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      ...(0, ZU.pb)("Glowing Mushroom", {
        ttb: 240,
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        },
        itemTexture: "glowing_mushroom",
        model: "CustomModel",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5,
          unlit: !0
        },
        blockModel: "glowing_mushroom",
        blockModelItem: !0,
        heldItemScale: 6,
        unlitStandaloneMesh: !0,
        rootMetaDesc: "Glowing Mushroom|meta|rot1|bot",
        mR: [8, 15, 15]
      }, {
        wallBlockModel: "glowing_mushroom_wall",
        yRotOffset: Math.PI / 2
      }),
      ...(0, ZU.pb)("Crystal", {
        ttb: 600,
        harvestType: "rock",
        soundType: {
          break: "glass",
          place: "stone"
        },
        itemTexture: "crystal",
        model: "CustomModel",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5,
          unlit: !0
        },
        blockModel: "crystal",
        blockModelItem: !0,
        heldItemScale: 6,
        unlitStandaloneMesh: !0,
        rootMetaDesc: "Crystal|meta|rot1|bot",
        mR: [8, 15, 7],
        drops: null,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Crystal"
        },
        onMinedAura: 50
      }, {
        xRotOffset: -Math.PI / 2
      }),
      ...(0, ZU.Gb)("Slime Trail", {
        ...LU,
        rootMetaDesc: "Slime Trail|meta|rot1"
      }),
      "Overgrown Grass Block": {
        displayName: {
          translationKey: "item:overgrownGrassBlock"
        },
        ttb: 720,
        textureInfo: "grass_top",
        harvestType: "granule",
        soundType: {
          break: "grass",
          place: "grass"
        }
      },
      "Overgrown Pine Grass Block": {
        displayName: {
          translationKey: "item:overgrownPineGrassBlock"
        },
        ttb: 720,
        textureInfo: "pine_grass_block",
        harvestType: "granule",
        soundType: {
          break: "grass",
          place: "grass"
        }
      },
      "Overgrown Jungle Grass Block": {
        displayName: {
          translationKey: "item:overgrownJungleGrassBlock"
        },
        ttb: 720,
        textureInfo: "jungle_grass_block",
        harvestType: "granule",
        soundType: {
          break: "grass",
          place: "grass"
        }
      },
      "Smoke Block": {
        displayName: "Smoke Block",
        ttb: 100,
        textureInfo: {
          animTextures: ["smoke0", "smoke1", "smoke2", "smoke3"],
          animationInterval: 400
        },
        transTex: !0,
        solid: !1,
        drops: null,
        harvestType: "cuttable"
      },
      ...(0, ZU.tb)("Pipe", "pipe", {
        displayName: {
          translationKey: "item:pipe"
        },
        description: {
          translationKey: "item:pipeDescription"
        },
        ttb: 600,
        itemTexture: "pipe",
        model: "CustomModel",
        harvestType: "rock",
        solid: !1,
        blockModelItem: !0,
        modelScale: 8,
        heldItemScale: 6,
        particlesIgnoreBlack: !0,
        rootMetaDesc: "Pipe|meta|conn|none"
      }),
      ...(0, ZU.z)(),
      "Auto Crafter": {
        displayName: {
          translationKey: "item:autoCrafter"
        },
        description: {
          translationKey: "item:autoCrafterDescription"
        },
        ttb: 3600,
        textureInfo: ["autocrafter_side", "crafting_table_top", "autocrafter_bottom"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "rock",
        particlesIgnoreBlack: !0,
        altActionable: !0
      },
      ...(0, ZU.Db)(),
      ...(0, ZU.tb)("Extractor Pipe", "extractor_pipe", {
        displayName: {
          translationKey: "item:extractorPipe"
        },
        description: {
          translationKey: "item:extractorPipeDescription"
        },
        ttb: 600,
        itemTexture: "extractor_pipe",
        model: "CustomModel",
        harvestType: "rock",
        solid: !1,
        modelScale: 8,
        heldItemScale: 6,
        blockModelItem: !0,
        particlesIgnoreBlack: !0,
        rootMetaDesc: "Extractor Pipe|meta|conn|none"
      }),
      "Splitter Pipe": {
        displayName: {
          translationKey: "item:splitterPipe"
        },
        description: {
          translationKey: "item:splitterPipeDescription"
        },
        ttb: 600,
        itemTexture: "splitter_pipe",
        model: "CustomModel",
        blockModel: "splitter_pipe",
        blockModelItem: !0,
        harvestType: "rock",
        solid: !1,
        modelScale: 8,
        heldItemScale: 6,
        particlesIgnoreBlack: !0
      },
      ...(0, ZU.Tb)(),
      ...(0, ZU.tb)("Wire", "wire", {
        displayName: {
          translationKey: "item:wire"
        },
        description: {
          translationKey: "item:wireDescription"
        },
        ttb: 400,
        itemTexture: "wire",
        model: "CustomModel",
        harvestType: "rock",
        solid: !1,
        modelScale: 8,
        heldItemScale: 6,
        blockModelItem: !0,
        particlesIgnoreBlack: !0,
        rootMetaDesc: "Wire|meta|conn|none"
      }),
      ...(0, ZU.W)("Filter Pipe", "filter_pipe", "pz", {
        displayName: {
          translationKey: "item:filterPipe"
        },
        description: {
          translationKey: "item:filterPipeDescription"
        },
        ttb: 600,
        itemTexture: "filter_pipe",
        model: "CustomModel",
        harvestType: "rock",
        solid: !1,
        modelScale: 8,
        heldItemScale: 6,
        blockModelItem: !0,
        particlesIgnoreBlack: !0,
        altActionable: !0,
        rootMetaDesc: "Filter Pipe|meta|input|none"
      }),
      ...(0, ZU.fb)("Merger Pipe", "merger_pipe", "pz", {
        displayName: {
          translationKey: "item:mergerPipe"
        },
        description: {
          translationKey: "item:mergerPipeDescription"
        },
        ttb: 600,
        itemTexture: "merger_pipe",
        model: "CustomModel",
        harvestType: "rock",
        solid: !1,
        modelScale: 8,
        heldItemScale: 6,
        blockModelItem: !0,
        particlesIgnoreBlack: !0,
        altActionable: !0,
        rootMetaDesc: "Merger Pipe|meta|output|none"
      }),
      "Auto Harvester": {
        displayName: {
          translationKey: "item:autoHarvester"
        },
        description: {
          translationKey: "item:autoHarvesterDescription"
        },
        ttb: 3600,
        textureInfo: ["harvester_side0", "harvester_side1", "harvester_top", "harvester_bottom"],
        texturePerSide: [0, 1, 2, 3, 0, 1],
        harvestType: "rock",
        particlesIgnoreBlack: !0,
        altActionable: !0
      },
      ...(0, ZU.mb)("Stalker"),
      "Lunite Ore": {
        displayName: {
          translationKey: "item:luniteOre"
        },
        ttb: 5e3,
        textureInfo: "lunite_ore",
        harvestType: "rock",
        harvestLevel: 3,
        drops: "Lunite",
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Lunite Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": RU.m
        },
        description: {
          translationKey: "item:luniteOreDescription"
        },
        onMinedAura: 40,
        mR: [10, 3, 12]
      },
      "Block of Lunite": {
        displayName: {
          translationKey: "item:blockOfLunite"
        },
        description: {
          translationKey: "item:blockOfLuniteDescription"
        },
        ttb: 6750,
        textureInfo: "lunite_block",
        harvestType: "rock"
      },
      ...(0, ZU.$)(),
      "Lunite Auto Crafter": {
        displayName: {
          translationKey: "item:luniteAutoCrafter"
        },
        description: {
          translationKey: "item:luniteAutoCrafterDescription"
        },
        ttb: 3600,
        textureInfo: ["autocrafter_lunite_side", "crafting_table_top", "autocrafter_lunite_bottom"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "rock",
        particlesIgnoreBlack: !0,
        altActionable: !0
      },
      "Lunite Auto Harvester": {
        displayName: {
          translationKey: "item:luniteAutoHarvester"
        },
        description: {
          translationKey: "item:luniteAutoHarvesterDescription"
        },
        ttb: 3600,
        textureInfo: ["harvester_lunite_side_0", "harvester_lunite_side_1", "harvester_lunite_top", "harvester_lunite_bottom"],
        texturePerSide: [0, 1, 2, 3, 0, 1],
        harvestType: "rock",
        particlesIgnoreBlack: !0,
        altActionable: !0
      },
      "Bowling Alley Floor": {
        displayName: {
          translationKey: "item:bowlingAlleyFloor"
        },
        ttb: 960,
        textureInfo: "bowling_alley_floor",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      ...(0, ZU.mb)("Crone"),
      ...(0, ZU.mb)("Slime"),
      "Slime Trail|meta|rot1|Decaying": {
        ...LU
      },
      "Slime Trail|meta|rot2|Decaying": {
        ...LU
      },
      "Slime Trail|meta|rot3|Decaying": {
        ...LU
      },
      "Slime Trail|meta|rot4|Decaying": {
        ...LU
      },
      ...(0, ZU.mb)("Iron Guardian"),
      ...(0, ZU.mb)("Gold Guardian"),
      ...(0, ZU.mb)("Diamond Guardian"),
      ...(0, ZU.mb)("Moonstone Guardian"),
      "Dry Grass Block": {
        displayName: {
          translationKey: "item:dryGrassBlock"
        },
        ttb: 720,
        textureInfo: ["dry_grass_block_side", "dry_grass_block", "dirt"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "granule",
        soundType: {
          break: "grass",
          place: "grass"
        }
      },
      "Overgrown Dry Grass Block": {
        displayName: {
          translationKey: "item:overgrownDryGrassBlock"
        },
        ttb: 720,
        textureInfo: "dry_grass_block",
        harvestType: "granule",
        soundType: {
          break: "grass",
          place: "grass"
        }
      },
      "Dead Bush": {
        displayName: {
          translationKey: "item:deadBush"
        },
        ttb: 1,
        textureInfo: "dead_bush",
        model: "CentreCross",
        heldItemScale: .5,
        solid: !1,
        drops: null,
        harvestType: "cuttable",
        specialToolDrop: {
          tool: "Shears",
          drops: "Dead Bush"
        },
        canBePlacedOver: !0
      },
      "Dirt|DryGrassRoots": {
        ttb: 600,
        textureInfo: "dirt",
        harvestType: "granule"
      },
      ...(0, ZU.Nb)("Dry Grass Slab", {
        displayName: {
          translationKey: "item:dryGrassSlab"
        },
        ttb: 1200,
        textureInfo: ["slab_dry_grass_top_side", "dry_grass_block"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        model: "Slab",
        harvestType: "granule",
        slabFullBlock: "Dry Grass Block",
        rootMetaDesc: "Dry Grass Slab|meta|rot1|bot"
      }),
      ...(0, ZU.pb)("Lantern", {
        displayName: {
          translationKey: "item:lantern"
        },
        ttb: 2500,
        harvestType: "rock",
        soundType: {
          break: "glass",
          place: "stone"
        },
        itemTexture: "lantern",
        model: "CustomModel",
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5,
          unlit: !0
        },
        blockModel: "lantern",
        blockModelItem: !0,
        heldItemScale: 8,
        unlitStandaloneMesh: !0,
        rootMetaDesc: "Lantern|meta|rot1|bot",
        mR: [15, 15, 13]
      }, {
        wallBlockModel: "lantern_wall",
        yRotOffset: -Math.PI,
        noCeilingVariant: !0
      }),
      ...(0, ZU.Gb)("Lily Pad", {
        rootMetaDesc: "Lily Pad|meta|rot1",
        displayName: {
          translationKey: "item:lilyPad"
        },
        ttb: 300,
        itemTexture: "lily_pad",
        model: "rotatable",
        harvestType: "cuttable",
        solid: !0,
        lN: (0, EU.e)([
          [
            [0, 0, 0],
            [8, 1, 8]
          ]
        ]),
        blockModel: "lily_pad_model",
        modelScale: 7.5,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      }),
      ...(0, ZU.mb)("Camel"),
      ...(0, ZU.jb)("Camel", 8),
      "Rare Lucky Block": {
        displayName: "Rare Lucky Block",
        ttb: 1200,
        textureInfo: "yellow_lucky_block_rare",
        harvestType: "rock"
      },
      "Super Lucky Block": {
        displayName: "Super Lucky Block",
        ttb: 1200,
        textureInfo: "yellow_lucky_block_super",
        harvestType: "rock"
      },
      "Rare Weapon Lucky Block": {
        displayName: "Rare Weapon Lucky Block",
        ttb: 1200,
        textureInfo: ["red_lucky_block_rare", "weapon_lucky_block_rare"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Super Weapon Lucky Block": {
        displayName: "Super Weapon Lucky Block",
        ttb: 1200,
        textureInfo: ["red_lucky_block_super", "weapon_lucky_block_super"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Building Lucky Block": {
        displayName: "Building Lucky Block",
        ttb: 1200,
        textureInfo: ["purple_lucky_block", "building_lucky_block"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Rare Building Lucky Block": {
        displayName: "Rare Building Lucky Block",
        ttb: 1200,
        textureInfo: ["purple_lucky_block_rare", "building_lucky_block_rare"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Super Building Lucky Block": {
        displayName: "Super Building Lucky Block",
        ttb: 1200,
        textureInfo: ["purple_lucky_block_super", "building_lucky_block_super"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Armour Lucky Block": {
        displayName: "Armour Lucky Block",
        ttb: 1200,
        textureInfo: ["blue_lucky_block", "armour_lucky_block"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Rare Armour Lucky Block": {
        displayName: "Rare Armour Lucky Block",
        ttb: 1200,
        textureInfo: ["blue_lucky_block_rare", "armour_lucky_block_rare"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Super Armour Lucky Block": {
        displayName: "Super Armour Lucky Block",
        ttb: 1200,
        textureInfo: ["blue_lucky_block_super", "armour_lucky_block_super"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Tools Lucky Block": {
        displayName: "Tools Lucky Block",
        ttb: 1200,
        textureInfo: ["orange_lucky_block", "tools_lucky_block"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Rare Tools Lucky Block": {
        displayName: "Rare Tools Lucky Block",
        ttb: 1200,
        textureInfo: ["orange_lucky_block_rare", "tools_lucky_block_rare"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Super Tools Lucky Block": {
        displayName: "Super Tools Lucky Block",
        ttb: 1200,
        textureInfo: ["orange_lucky_block_super", "tools_lucky_block_super"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Food Lucky Block": {
        displayName: "Food Lucky Block",
        ttb: 1200,
        textureInfo: ["green_lucky_block", "food_lucky_block"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Rare Food Lucky Block": {
        displayName: "Rare Food Lucky Block",
        ttb: 1200,
        textureInfo: ["green_lucky_block_rare", "food_lucky_block_rare"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Super Food Lucky Block": {
        displayName: "Super Food Lucky Block",
        ttb: 1200,
        textureInfo: ["green_lucky_block_super", "food_lucky_block_super"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Potion Lucky Block": {
        displayName: "Potion Lucky Block",
        ttb: 1200,
        textureInfo: ["lucky_block_pink_question", "potion_lucky_block"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Rare Potion Lucky Block": {
        displayName: "Rare Potion Lucky Block",
        ttb: 1200,
        textureInfo: ["lucky_block_pink_question_rare", "potion_lucky_block_rare"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Super Potion Lucky Block": {
        displayName: "Super Potion Lucky Block",
        ttb: 1200,
        textureInfo: ["lucky_block_pink_question_super", "potion_lucky_block_super"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock"
      },
      "Block Destroyer TNT": {
        displayName: "Block Destroyer TNT",
        ttb: 50,
        textureInfo: ["block_destroyer_tnt_side", "block_destroyer_tnt_top"],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "cuttable",
        description: "Place it to start a 30 second fuse. When it goes off, every placed block on the map is removed. Lucky blocks survive."
      },
      ...(0, ZU.v)(jU),
      "Toxic Waste Barrel": {
        displayName: {
          translationKey: "item:toxicWasteBarrel"
        },
        ttb: 4e4,
        textureInfo: ["toxic_waste_barrel_side", "toxic_waste_barrel_bottom", {
          animTextures: ["toxic_waste_barrel_top0", "toxic_waste_barrel_top1", "toxic_waste_barrel_top2", "toxic_waste_barrel_top3"],
          animationInterval: 300
        }],
        texturePerSide: [0, 0, 2, 1, 0, 0],
        harvestType: "rock",
        harvestLevel: 5
      },
      "Toxic Waste": {
        displayName: {
          translationKey: "item:toxicWaste"
        },
        textureInfo: {
          colour: [.36, .93, .3, .95],
          animTextures: ["toxic_waste0", "toxic_waste1", "toxic_waste2", "toxic_waste3", "toxic_waste4", "toxic_waste5", "toxic_waste6", "toxic_waste7"],
          animationInterval: 800
        },
        YA: !0,
        drops: null,
        harvestType: "rock",
        mR: [6, 14, 4]
      },
      "Ancient Maple Log": {
        displayName: {
          translationKey: "item:ancientMapleLog"
        },
        description: {
          translationKey: "item:ancientMapleLogDescription"
        },
        ttb: 2400,
        textureInfo: "log_ancient_maple",
        harvestType: "wood"
      },
      "Evil Lucky Block": {
        displayName: {
          translationKey: "item:evilLuckyBlock"
        },
        ttb: 1200,
        textureInfo: ["evil_lucky_block", "evil_lucky_block_face"],
        texturePerSide: [1, 1, 0, 0, 0, 0],
        harvestType: "rock",
        description: {
          translationKey: "item:evilLuckyBlockDescription"
        }
      },
      ...(0, ZU.Vb)(jU),
      "INTERNAL_MESH_Small Twin Icicle": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "Small Twin Icicle",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        drops: null
      },
      "INTERNAL_MESH_Medium Icicle": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "Medium Icicle",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        drops: null
      },
      "INTERNAL_MESH_Large Icicle": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "Large Icicle",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        drops: null
      },
      "INTERNAL_MESH_Large Twin Icicle": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "Large Twin Icicle",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        drops: null
      },
      ...(0, ZU.qb)(),
      ...(0, ZU.mb)("Tiki Terror"),
      ...(0, ZU.dc)(uU),
      ...(0, ZU.O)(),
      "Pure Coal Ore": {
        displayName: {
          translationKey: "item:pureCoalOre"
        },
        ttb: 27e3,
        textureInfo: "pure_coal_ore",
        harvestType: "rock",
        drops: "Coal",
        Zh: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Coal Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": RU.m
        },
        onMinedAura: 45,
        mR: [6, 6, 6]
      },
      "Pure Iron Ore": {
        displayName: {
          translationKey: "item:pureIronOre"
        },
        ttb: 32400,
        textureInfo: "pure_iron_ore",
        harvestType: "rock",
        harvestLevel: 2,
        drops: "Raw Iron",
        Zh: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Iron Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": RU.m
        },
        onMinedAura: 135,
        mR: [6, 6, 6]
      },
      "Pure Gold Ore": {
        displayName: {
          translationKey: "item:pureGoldOre"
        },
        ttb: 37800,
        textureInfo: "pure_gold_ore",
        harvestType: "rock",
        harvestLevel: 3,
        drops: "Raw Gold",
        Zh: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Gold Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": RU.m
        },
        onMinedAura: 270,
        mR: [6, 6, 0]
      },
      "Pure Diamond Ore": {
        displayName: {
          translationKey: "item:pureDiamondOre"
        },
        ttb: 45e3,
        textureInfo: "pure_diamond_ore",
        harvestType: "rock",
        harvestLevel: 3,
        drops: "Diamond",
        Zh: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Diamond Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": RU.m
        },
        onMinedAura: 360,
        mR: [2, 6, 6]
      },
      "Pure Moonstone Ore": {
        displayName: {
          translationKey: "item:pureMoonstoneOre"
        },
        ttb: 45e3,
        textureInfo: "pure_moonstone_ore",
        harvestType: "rock",
        harvestLevel: 3,
        drops: "Moonstone",
        Zh: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Moonstone Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": RU.m
        },
        onMinedAura: 450,
        mR: [6, 6, 6]
      },
      ...(0, ZU.bc)(uU),
      ...(0, ZU.mb)("Iron Goofy Golem"),
      ...(0, ZU.mb)("Gold Goofy Golem"),
      ...(0, ZU.mb)("Diamond Goofy Golem"),
      ...(0, ZU.mb)("Moonstone Goofy Golem"),
      ...(0, ZU.E)(),
      "Crystal Block": {
        displayName: {
          translationKey: "item:crystalBlock"
        },
        ttb: 1500,
        textureInfo: "crystal_block",
        harvestType: "rock",
        soundType: {
          break: "glass",
          place: "stone"
        },
        mR: [9, 15, 5]
      },
      "Rope Block": {
        displayName: {
          translationKey: "item:ropeBlock"
        },
        ttb: 960,
        textureInfo: "rope_block",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      Ash: {
        displayName: {
          translationKey: "item:ash"
        },
        ttb: 600,
        textureInfo: "ash",
        harvestType: "granule",
        soundType: {
          break: "sand",
          place: "sand"
        }
      },
      ...(0, XU.h)(),
      Darkstone: {
        displayName: {
          translationKey: "item:darkstone"
        },
        ttb: 1800,
        textureInfo: "darkstone",
        harvestType: "rock"
      },
      "Darkstone Bricks": {
        displayName: {
          translationKey: "item:darkstoneBricks"
        },
        ttb: 1800,
        textureInfo: "darkstone_bricks",
        harvestType: "rock"
      },
      "Cracked Darkstone Bricks": {
        displayName: {
          translationKey: "item:crackedDarkstoneBricks"
        },
        ttb: 1800,
        textureInfo: "darkstone_bricks_cracked",
        harvestType: "rock"
      },
      "Molten Darkstone Bricks": {
        displayName: {
          translationKey: "item:moltenDarkstoneBricks"
        },
        ttb: 1800,
        textureInfo: "darkstone_bricks_lava",
        harvestType: "rock",
        mR: [9, 3, 1]
      },
      "Engraved Darkstone": {
        displayName: {
          translationKey: "item:engravedDarkstone"
        },
        ttb: 1800,
        textureInfo: "darkstone_engraved",
        harvestType: "rock"
      },
      "Smooth Darkstone": {
        displayName: {
          translationKey: "item:smoothDarkstone"
        },
        ttb: 1800,
        textureInfo: "darkstone_smooth",
        harvestType: "rock"
      },
      ...(0, ZU.U)(xU.j, eU),
      "INTERNAL_MESH_Floor Quarters": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "floor_quarters",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        unlitStandaloneMesh: !0,
        drops: null
      },
      "Scorpion Eggs Block": {
        displayName: {
          translationKey: "item:scorpionEggsBlock"
        },
        ttb: 600,
        textureInfo: "scorpion_eggs",
        harvestType: "cuttable",
        soundType: {
          break: "cloth",
          place: "cloth"
        }
      },
      "INTERNAL_MESH_Boss Target": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "boss_target",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        unlitStandaloneMesh: !0,
        drops: null
      },
      "INTERNAL_MESH_Rune Sigil": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "rune_sigil",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        unlitStandaloneMesh: !0,
        drops: null
      },
      "INTERNAL_MESH_Eclipse Dial": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "eclipse_dial",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        unlitStandaloneMesh: !0,
        drops: null
      },
      "INTERNAL_MESH_Beam Arm": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "beam_arm",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        unlitStandaloneMesh: !0,
        drops: null
      },
      "INTERNAL_MESH_Beam Arm Mirrored": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "beam_arm_mirrored",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        unlitStandaloneMesh: !0,
        drops: null
      },
      INTERNAL_MESH_Mortar: {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "mortar_goblin",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1,
        meshEntityBones: ["Cannon", "LeftArm", "RightArm"],
        drops: null
      },
      ...(0, ZU.Kb)("Trading Terminal", {
        displayName: {
          translationKey: "item:tradingTerminal"
        },
        description: {
          translationKey: "item:tradingTerminalDescription"
        },
        ttb: 3e3,
        textureInfo: [{
          animTextures: [0, 1, 2, 3, 4, 5, 6, 7].map((UU => `trading_terminal_front${UU}`)),
          animationInterval: 400,
          interpolateFrames: !1
        }, "trading_terminal_side", "trading_terminal_top"],
        harvestType: "rock",
        harvestLevel: 0,
        altActionable: !0,
        rootMetaDesc: "Trading Terminal|meta|rot1"
      }),
      "Stone Generator": {
        displayName: {
          translationKey: "item:stoneGenerator"
        },
        description: {
          translationKey: "item:stoneGeneratorDescription"
        },
        ttb: 3e3,
        textureInfo: ["stone_generator_side", "stone_generator_top", "messy_stone"],
        texturePerSide: [0, 0, 1, 2, 0, 0],
        harvestType: "rock",
        harvestLevel: 0
      },
      "Wheat Helper": {
        displayName: {
          translationKey: "item:wheatHelper"
        },
        description: {
          translationKey: "item:wheatHelperDescription"
        },
        ttb: 1500,
        textureInfo: ["crate", "hay_block_top"],
        texturePerSide: [0, 0, 1, 0, 0, 0],
        harvestType: "wood",
        harvestLevel: 0,
        altActionable: !0
      },
      "Carrot Helper": {
        displayName: {
          translationKey: "item:carrotHelper"
        },
        description: {
          translationKey: "item:carrotHelperDescription"
        },
        ttb: 1500,
        textureInfo: ["crate", "carrot_block_top"],
        texturePerSide: [0, 0, 1, 0, 0, 0],
        harvestType: "wood",
        harvestLevel: 0,
        altActionable: !0
      },
      "Melon Helper": {
        displayName: {
          translationKey: "item:melonHelper"
        },
        description: {
          translationKey: "item:melonHelperDescription"
        },
        ttb: 1500,
        textureInfo: ["crate", "melon_top"],
        texturePerSide: [0, 0, 1, 0, 0, 0],
        harvestType: "wood",
        harvestLevel: 0,
        altActionable: !0
      },
      ... function() {
        const UU = {};
        for (const {
            wood: pU,
            block: aU
          }
          of YU) UU[aU] = {
          displayName: {
            translationKey: `item:${(0,lU.Ed)(aU)}`
          },
          ttb: 960,
          harvestType: "wood",
          ..."Maple" === pU ? {
            showInCreativeInven: !1
          } : {},
          ...GU(aU, (0, lU.Gd)(aU), {
            rotatable: !1
          })
        };
        return UU
      }(),
      ...(0, dU.q)(),
      ... function() {
        const UU = {};
        for (const pU of ["White", "Light Grey", "Light Blue", "Cyan", "Green", "Lime", "Yellow", "Orange", "Magenta", "Red"]) UU[`INTERNAL_MESH_${pU} Directional Arrow`] = {
          ttb: 400,
          harvestType: "cuttable",
          model: "rotatable",
          solid: !1,
          blockModel: `${pU} Directional Arrow`,
          blockModelItem: !0,
          twoDBlockItem: !0,
          modelScale: 8,
          customModelInfo: {
            yOffset: -.5
          },
          drops: null
        };
        return UU
      }(),
      ...(0, HU.t)(),
      ... function() {
        const UU = {};
        for (const pU of NU) UU[pU] = {
          displayName: {
            translationKey: `item:${(0,lU.Ed)(pU)}`
          },
          textureInfo: `${(0,lU.Gd)(pU)}_top`,
          ttb: 600,
          harvestType: "wood",
          soundType: {
            break: "cloth",
            place: "cloth"
          },
          ...GU(pU, (0, lU.Gd)(pU), {
            rotatable: !1
          })
        };
        return UU
      }(),
      ... function() {
        const UU = {};
        for (const pU of sU) UU[nU(pU)] = VU(DU, "gray_concrete", pU), UU[MU(pU)] = VU(vU, "white_concrete", pU);
        for (const pU of sU) UU[KU(pU)] = VU(AU, "yellow_concrete", pU);
        for (const pU of hU) UU[nU(pU)] = VU(DU, "gray_concrete", pU), UU[MU(pU)] = VU(vU, "white_concrete", pU), UU[KU(pU)] = VU(AU, "yellow_concrete", pU);
        return UU
      }(),
      ...(0, bU.n)(QU)
    };
    Object.assign(JU, (0, zU.e)(JU));
    let yU = {
      ...(0, rU.m)(),
      ...(0, HU.q)(),
      ... function() {
        const UU = {};
        return TU.g.forEach((pU => {
          UU[pU] = {
            ...SU(),
            mR: [...TU.e]
          }
        })), UU
      }(),
      ...(0, bU.l)(QU),
      ...(0, CU.x)(QU),
      ...(0, CU.E)(tU),
      ...(0, CU.v)(QU, tU),
      ...(0, rU.o)(),
      ...(0, rU.e)(),
      ...(0, rU.n)(),
      ...(0, rU.i)(),
      ...(0, CU.A)(QU, tU)
    };
    Object.assign(JU, yU);
    let kU = 1,
      oU = 0;
    const gU = [],
      mU = [],
      wU = {},
      OU = [],
      Up = [(0, qU.j)((() => Object.keys(JU)), (UU => {
        if (kU > 65535) throw new Error(`block ID was ${kU}, which is over 65535 - there is a limit of 65535 block types!`);
        const pU = JU[UU];
        if (pU.id = kU, JU[kU] = pU, pU.name = UU, pU.stackable = !0, (0, FU.g)(JU, pU), "door" === JU[pU.meta.rootName].model) pU.lN = (0, ZU.Q)(pU.meta.rot, pU.meta.open, (0, zU.f)(pU.meta.metaStr));
        else if ("trapdoor" === JU[pU.meta.rootName].model) pU.lN = (0, ZU.Zb)(pU.meta.rot, pU.meta.open);
        else {
          const UU = (0, fU.e)(pU, JU[pU.meta.rootName]);
          UU && (pU.lN = UU)
        }
        if ("object" === typeof pU.textureInfo && "animTextures" in pU.textureInfo) {
          var aU;
          const EU = [];
          pU.atlasIdx = EU, gU.push({
            blockName: UU,
            animTextures: pU.textureInfo.animTextures,
            atlasIndices: EU,
            animationInterval: null !== (aU = pU.textureInfo.animationInterval) && void 0 !== aU ? aU : 200
          })
        } else if (Array.isArray(pU.textureInfo)) {
          for (const aU of pU.textureInfo) {
            var EU;
            if ("object" !== typeof aU || !("animTextures" in aU)) continue;
            const pU = [];
            gU.push({
              blockName: UU,
              animTextures: aU.animTextures,
              atlasIndices: pU,
              animationInterval: null !== (EU = aU.animationInterval) && void 0 !== EU ? EU : 200
            })
          }
          mU.push(UU)
        } else mU.push(UU);
        kU++
      })), (0, qU.j)((() => gU), (UU => {
        let {
          blockName: pU,
          animTextures: aU,
          atlasIndices: EU
        } = UU;
        const cU = aU.length;
        if (Math.log(cU) / Math.log(2) % 1 !== 0) throw new Error(`${pU} has ${cU} animation states, which is not a power of 2`);
        wU[aU[0]] ??= oU++, EU.push(wU[aU[0]])
      })), (0, qU.j)((() => gU), (UU => {
        let {
          animTextures: pU,
          atlasIndices: aU,
          animationInterval: EU
        } = UU;
        OU[aU[0]] ??= {
          numAnimStates: pU.length,
          animStartIdx: oU,
          animationInterval: EU
        };
        for (let XU = 1; XU < pU.length; XU++) {
          var cU;
          const UU = pU[XU],
            EU = null !== (cU = wU[UU]) && void 0 !== cU ? cU : oU++;
          wU[UU] = EU, aU.push(EU)
        }
      })), (0, qU.j)((() => mU), (UU => {
        var pU;
        const aU = JU[UU];
        aU.stackable = !0;
        const EU = JU[aU.meta.rootName],
          cU = null === (pU = EU.model) || void 0 === pU ? void 0 : pU.split("|")[0];
        if (aU.textureInfo && !EU.blockModel && (!cU || "Slab" === cU || "Stairs" === cU || "fence" === cU || "fenceGate" === cU))
          if ("string" === typeof aU.textureInfo) {
            const UU = aU.textureInfo;
            let pU = wU[UU];
            void 0 === pU && (pU = oU++, wU[UU] = pU), aU.atlasIdx = pU
          } else if (!Array.isArray(aU.textureInfo) || "number" !== typeof aU.textureInfo[0]) {
          const UU = aU.textureInfo;
          aU.atlasIdx = [];
          for (let pU = 0; pU < UU.length; pU++) {
            const EU = UU[pU],
              cU = "string" === typeof EU ? EU : EU.animTextures[0];
            let XU = wU[cU];
            void 0 === XU && (XU = oU++, wU[cU] = XU), aU.atlasIdx.push(XU)
          }
        }
      }))],
      pp = {},
      ap = {},
      Ep = [(0, qU.j)((() => Object.values(JU)), (UU => {
        for (const pU of Array.isArray(UU.textureInfo) ? UU.textureInfo : [UU.textureInfo]) "object" === typeof pU && null !== pU && "animTextures" in pU && (0, WU.b)(pU)
      })), ...Up, (0, qU.j)((() => Object.keys(JU)), (UU => {
        var pU;
        const aU = JU[UU];
        pp[UU] = null !== (pU = pp[aU.id]) && void 0 !== pU ? pU : new RU.c(aU)
      })), (0, qU.j)((() => Object.keys(pp)), (UU => {
        const pU = UU.split("|");
        if ("meta" === pU[1]) {
          var aU;
          const EU = null !== (aU = ap[pU[0]]) && void 0 !== aU ? aU : [];
          EU.push(UU), ap[pU[0]] = EU
        }
      })), {
        nA: () => 1,
        item: () => {
          np()
        }
      }],
      cp = new qU.b(Ep, (() => {
        Hp = pp, sp = ap, Xp = wU, dp = OU, JU = null, yU = null, gU.length = 0, mU.length = 0
      }), "blockDefinitions");
    let Xp = (0, qU.e)(wU, cp),
      dp = (0, qU.e)(OU, cp),
      Hp = (0, qU.e)(pp, cp),
      sp = (0, qU.e)(ap, cp);
    const hp = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (UU === BU.c) return 0;
        const aU = (0, cU.c)(Hp, UU);
        if (aU) return aU.id;
        const EU = (0, cU.c)(Hp, UU.split("|")[0]);
        if (EU && UU === EU.rootMetaDesc) return EU.id;
        if (!pU) throw new Error(`Invalid block name. You sent ${UU}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      },
      Dp = UU => 0 === UU ? BU.c : Hp[UU].name;
    const vp = 1,
      Ap = {
        "Patterned Yellow Glass": 1007,
        "Black Concrete Slab|meta|rot4|side": 1220,
        Grenade: 1221,
        "Cherry Block": 1270,
        "Bouncy Bomb Block": 1271,
        "Obby Rocket": 1272,
        "Kill Spikes": 1278,
        "Corn Plant|FreshlyGrown": 1290,
        "Loot Chest|meta|rot4": 1294,
        "Melting Ice|Breaking": 1296,
        "Black Sticky Paintball Explosive": 1360,
        "_Black Strongbed Head|meta|rot4": 1488,
        "Timed Spike Bomb Block|Flashing": 1490,
        Lava: 1491,
        "Fat Red Mushroom": 1493,
        "Chili Pepper Block": 1494,
        "Chili Pepper Plant|FreshlyGrown": 1501,
        "Chili Pepper Plant|Lava|FreshlyGrown": 1509,
        "Code Block": 1510,
        "Toxin Ball Block": 1511,
        "Checkpoint Block|meta|rot4": 1579,
        "Generator Spawn Block (Ore)": 1602,
        "Obby Absorb Death Block": 1609,
        "Bone Block": 1610,
        "Draugr Skeleton Spawner Block": 1616,
        "Empty Spawner Block": 1617,
        "Frost Skeleton Spawner Block": 1620,
        "Snowy Stone Slab|meta|rot4|side": 1627,
        "Draugr Knight Spawner Block": 1628,
        "Packed Snow": 1629,
        "Carved Messy Stone": 1630,
        "Spectral Grass": 1631,
        "Spectral Ladder|meta|rot4": 1673,
        "Diamond Enchanting Table|meta|rot4": 1693,
        "Gold Watermelon Stag Spawner Block": 1717,
        "Salvaging Table|meta|rot4": 1721,
        "Black Chalk Bricks Slab|meta|rot4|side": 1946,
        "_Leaf Bed Head|meta|rot4": 1954,
        "Jungle Tall Grass|Top": 1963,
        Catnip: 1964,
        "Mango Block": 2007,
        "Attached Banana Stem|meta|rot4": 2014,
        "Dangling Vine": 2016,
        "Gorilla Spawner Block": 2017,
        "Wildcat Spawner Block": 2018,
        "Fruity Mango Leaves": 2025,
        "Draugr Huntress Spawner Block": 2026,
        "Magma Golem Spawner Block": 2027,
        "Yellow Portal": 2044,
        "Leather Block": 2045,
        "Horse Spawner Block": 2046,
        "Beetroot Plant|FreshlyGrown": 2084,
        "Autumn Aspen Leaves|TreeCanopy": 2086,
        "Autumn Fern": 2087,
        "Iron Chest|meta|rot4": 2091,
        Crate: 2092,
        "Carrot Seeds": 2094,
        "Potato Seeds": 2096,
        "Beetroot Seeds": 2098,
        "Black Banner|meta|rot4|side": 2482,
        "Draugr Banner|meta|rot4|side": 2506,
        "Spirit Gorilla Spawner Block": 2511,
        "Fertilised Soil": 2512,
        "_Whiskers Bottom Right|meta|rot4": 2624,
        "Hollow Crate": 2625,
        "Draugr Warper Spawner Block": 2626,
        "_Active Radar Dish|meta|rot4": 2662,
        "Lucky Block": 2663,
        "Ultra Lucky Block": 2664,
        "Gold Trophy|meta|rot4": 2668,
        "_Small Red Pod Top": 2677,
        "INTERNAL_MESH_Gold Trophy": 2678,
        "Draugr Reaver Spawner Block": 2680,
        "_Small Black Pod Top": 2719,
        "Rainbow Banner|meta|rot4|side": 2767,
        "Twirlina Cappucina Statue": 2779,
        "Weapon Lucky Block": 2780,
        "Slicing Board": 2787,
        "INTERNAL_MESH_Moonstone Trophy": 2812,
        "Yellow Wave": 2828,
        "Black Directional Arrow|meta|rot4": 2892,
        "_Vending Machine Top|meta|rot4": 2901,
        "Coloured Wheel": 2905,
        UFO: 2906,
        "Black Neon": 3024,
        "Super Jump Pad": 3029,
        "Invisible Sky Light": 3046,
        "Dirt|JungleGrassRoots": 3048,
        "Gun Lucky Block": 3049,
        "Ghost Mystery Block": 3052,
        Football: 3053,
        "Pet Lucky Block": 3054,
        "Slime Trail|meta|rot4": 3070,
        "Overgrown Jungle Grass Block": 3073,
        "Smoke Block": 3074,
        "Pipe|meta|conn|py_pz": 3096,
        "_Auto Miner Body|meta|rot4": 3116,
        "Auto Crafter": 3117,
        "_Rocket Ship Northeast L5": 3137,
        "Rocket Ship S2": 3138,
        "Rocket Ship S3": 3139,
        "Rocket Ship S4": 3140,
        "Rocket Ship S5": 3141,
        "INTERNAL_MESH_Rocket Ship Full": 3142,
        "Extractor Pipe|meta|conn|py_pz": 3164,
        "_Solar Panel NE|meta|rot4": 3181,
        "Wire|meta|conn|py_pz": 3203,
        "Filter Pipe|meta|input|py": 3209,
        "Merger Pipe|meta|output|py": 3215,
        "Auto Harvester": 3216,
        "Stalker Spawner Block": 3217,
        "Lunite Auto Harvester": 3241,
        "Bowling Alley Floor": 3242,
        "Crone Spawner Block": 3243,
        "Slime Spawner Block": 3244,
        "Slime Trail|meta|rot1|Decaying": 3245,
        "Slime Trail|meta|rot2|Decaying": 3246,
        "Slime Trail|meta|rot3|Decaying": 3247,
        "Slime Trail|meta|rot4|Decaying": 3248,
        "Iron Guardian Spawner Block": 3249,
        "Gold Guardian Spawner Block": 3250,
        "Diamond Guardian Spawner Block": 3251,
        "Moonstone Guardian Spawner Block": 3252,
        "Dry Grass Block": 3253,
        "Overgrown Dry Grass Block": 3254,
        "Dead Bush": 3255,
        "Dirt|DryGrassRoots": 3256,
        "Dry Grass Slab|meta|rot4|side": 3262,
        "Lantern|meta|rot4|side": 3267,
        "Lily Pad": 3268,
        "Camel Spawner Block": 3272,
        "_Hump Day Bottom Right|meta|rot4": 3288,
        "Super Potion Lucky Block": 3307,
        "Block Destroyer TNT": 3308,
        "Black Chalk Bricks Stairs|meta|rot4|top": 4028,
        "Toxic Waste Barrel": 4029,
        "Toxic Waste": 4030,
        "Ancient Maple Log": 4031,
        "Evil Lucky Block": 4032,
        "Maple Stairs|meta|rot1|bot|innerLeft": 4033,
        "Black Chalk Bricks Stairs|meta|rot4|top|outerRight": 6912,
        "INTERNAL_MESH_Small Twin Icicle": 6913,
        "INTERNAL_MESH_Medium Icicle": 6914,
        "INTERNAL_MESH_Large Icicle": 6915,
        "INTERNAL_MESH_Large Twin Icicle": 6916,
        "Noticeboard Wall Bottom Right|meta|rot4": 6992,
        "Tiki Terror Spawner Block": 6993,
        "Maple Fence": 6994,
        "_Mango Fence Top|meta|nesw": 7521,
        "Standing Noticeboard|meta|rot4|lrud": 7649,
        "Pure Moonstone Ore": 7654,
        "Maple Fence Gate": 7655,
        "_Mango Fence Gate Top|meta|rot4|open": 7830,
        "Iron Goofy Golem Spawner Block": 7831,
        "Gold Goofy Golem Spawner Block": 7832,
        "Diamond Goofy Golem Spawner Block": 7833,
        "Moonstone Goofy Golem Spawner Block": 7834,
        Cannon: 7835,
        "_Cannon Top Front|meta|rot4": 7858,
        "Crystal Block": 7859,
        "Rope Block": 7860,
        Ash: 7861,
        "Smelter|meta|rot4": 7881,
        "Wire Mill|meta|rot4": 7893,
        "Conveyor Belt|meta|rot4": 7897,
        "Splitter|meta|rot4": 7901,
        "Voltite Ore": 7902,
        "Belt Loader|meta|rot4": 7922,
        "Charge Vault": 7924,
        "Tool Bench": 7927,
        "_Homestead Core Top": 7929,
        "Assembler|meta|rot4|Running": 7965,
        "Tree Cutter|meta|rot4|Running": 7973,
        "Charging Pad": 8011,
        "Crystal Vat|meta|rot4|Running": 8019,
        "Comet Heart": 8023,
        "_Starframe Spire": 8024,
        "Fast Belt|meta|rot4|turnRight": 8040,
        "Recycler|meta|rot4|Running": 8048,
        "Belt Drop": 8050,
        "Crop Harvester|meta|rot4|Running": 8058,
        "Belt Tunnel|meta|rot4|exit": 8066,
        "Pure Copper Ore": 8067,
        "Pure Voltite Ore": 8068,
        Darkstone: 8069,
        "Darkstone Bricks": 8070,
        "Cracked Darkstone Bricks": 8071,
        "Molten Darkstone Bricks": 8072,
        "Engraved Darkstone": 8073,
        "Smooth Darkstone": 8074,
        "Chest|meta|rot4|right": 8082,
        "INTERNAL_MESH_Floor Quarters": 8083,
        "Scorpion Eggs Block": 8084,
        "INTERNAL_MESH_Boss Target": 8085,
        "INTERNAL_MESH_Rune Sigil": 8086,
        "INTERNAL_MESH_Eclipse Dial": 8087,
        "INTERNAL_MESH_Beam Arm": 8088,
        "INTERNAL_MESH_Beam Arm Mirrored": 8089,
        INTERNAL_MESH_Mortar: 8090,
        "Trading Terminal": 8091,
        "Trading Terminal|meta|rot4": 8094,
        "Stone Generator": 8095,
        "Wheat Helper": 8096,
        "Carrot Helper": 8097,
        "Melon Helper": 8098,
        Showcase: 8099,
        "Pine Item Pedestal": 8100,
        "Plum Item Pedestal": 8101,
        "Cedar Item Pedestal": 8102,
        "Aspen Item Pedestal": 8103,
        "Jungle Item Pedestal": 8104,
        "Palm Item Pedestal": 8105,
        "Pear Item Pedestal": 8106,
        "Cherry Item Pedestal": 8107,
        "Spectral Item Pedestal": 8108,
        "Mango Item Pedestal": 8109,
        "Reactor Controller|meta|rot4|Alarm": 8174,
        "Express Belt|meta|rot4|turnRight": 8231,
        "Isotope Comet Heart": 8253,
        "Fluid Pipe|meta|conn|nx_ny_nz_px_py_pz": 8325,
        "Coolant Pipe|meta|conn|nx_ny_nz_px_py_pz": 8397,
        "Fluid Tank|meta|rot1|Fill4": 8401,
        "Fluid Pipe|meta|conn|nx_ny_nz_px_py_pz|Full": 8465,
        "Coolant Pipe|meta|conn|nx_ny_nz_px_py_pz|Full": 8529,
        "Reactor Port|meta|rot1|Formed|Waste": 8534,
        "Collider|meta|rot4|Running": 8538,
        Scaffolding: 8539,
        "Nova Trophy|meta|rot4": 8543,
        "Pure Uranium Ore": 8545,
        "Nova Bomb": 8548,
        "INTERNAL_MESH_Red Directional Arrow": 8558,
        "Placed Lava|Falling": 8574,
        "Red Present": 8575,
        "Green Present": 8576,
        "Blue Present": 8577,
        "Yellow Present": 8578,
        "Dash Centre Line 44": 8629,
        "Yellow Glass|meta|single": 8646,
        "_Mango Door Top|meta|rot4|open|right": 8822,
        "One Way Glass|meta|rot4": 8826,
        "River Water": 8827,
        "River Water|Falling": 8832,
        "Furnace|meta|rot4|Lit": 8836,
        "Glass|meta|conn|nx": 8837,
        "Yellow Glass|meta|conn|px_ny_py_nz_pz": 9890,
        "Patterned Yellow Glass Pane|meta|x": 10466,
        "Glass Pane|meta|arms|nx_nz": 10467,
        "Patterned Yellow Glass Pane|meta|arms|nx_px_nz_pz": 11222,
        "One Way Glass|meta|rot1|Down": 11224,
        "Pink One Way Glass|meta|rot1|Down": 11320,
        "One Way Glass|meta|rot1|single": 11321,
        "Pink One Way Glass|meta|rot1|Down|single": 11422,
        "One Way Glass|meta|rot1|conn|nx": 11423,
        "Pink One Way Glass|meta|rot1|Down|conn|px_nz_pz": 12850,
        "Glass Pane|meta|arms|nx_nz|x": 12851,
        "Patterned Yellow Glass Pane|meta|arms|px_pz|x": 13186
      };

    function np() {
      if (pp.Unloaded.id !== vp) throw new Error(`Unloaded's id is ${pp.Unloaded.id}, not UNLOADED_ID (${vp}): "Unloaded" must stay the first block in blockInitInfo`);
      const [UU, pU] = Object.entries(pp).at(-1);
      if (UU !== Object.keys(Ap).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${UU}": ${pU.id},\nRemember that new blocks must come after existing blocks, at the end of blocksAfterDoubleDoors.`);
      Object.entries(Ap).forEach((UU => {
        let [pU, aU] = UU;
        if (pp[pU].id !== aU) throw new Error(`${pU} id is not ${aU}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blocksAfterDoubleDoors`)
      }));
      for (const EU of PU.r) {
        const UU = (0, lU.ac)(EU);
        if (!pp[UU]) throw new Error(`Missing Mob Spawner Block for mob type ${EU}: please add '...getMobSpawnerBlock("${EU}"),' to the end of blockInitInfo.ts`)
      }
      for (const EU of IU.k) {
        var aU;
        if (null === (aU = IU.g[EU]) || void 0 === aU || !aU.supportsFriendship) continue;
        const UU = (0, lU.Ub)(EU);
        if (!pp[UU]) throw new Error(`Missing Mob Painting Block for mob type ${EU}: please add '...getMobPaintingBlock("${EU}"),' to the end of blockInitInfo`)
      }
    }(0, qU.g)() ? (0, qU.d)(cp) : cp.finish()
  },
  10744: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      d: () => DU,
      e: () => sU,
      g: () => hU,
      j: () => HU
    });
    const EU = 8,
      cU = 15,
      XU = 100;
    class dU {
      constructor(UU, pU, aU) {
        this.steps = UU, this.onDone = pU, this.markName = aU, this.stepIndex = 0, this.itemIndex = 0, this.itemCount = -1, this.running = !1, this.failure = null, this.isDone = !1
      }
      get done() {
        return this.isDone
      }
      get started() {
        return this.stepIndex > 0 || this.itemCount >= 0 || this.isDone || null !== this.failure
      }
      get failed() {
        return null !== this.failure
      }
      finish() {
        if (null !== this.failure) throw this.failure.error;
        this.isDone || this.running || (this.mark("finish"), this.run(1 / 0))
      }
      runSlice(UU) {
        if (null !== this.failure) throw this.failure.error;
        return this.isDone || this.running ? this.isDone : this.run(UU)
      }
      run(UU) {
        this.running = !0;
        const pU = UU === 1 / 0 ? 0 : performance.now(),
          aU = () => UU !== 1 / 0 && performance.now() - pU >= UU;
        let EU = 0;
        try {
          for (; this.stepIndex < this.steps.length;) {
            const UU = this.steps[this.stepIndex];
            if (this.itemCount < 0) {
              if (EU > 0 && aU()) return !1;
              this.itemCount = UU.nA()
            }
            for (; this.itemIndex < this.itemCount;)
              if (UU.item(this.itemIndex), this.itemIndex++, EU++, EU % 64 === 0 && aU()) return !1;
            this.stepIndex++, this.itemIndex = 0, this.itemCount = -1
          }
          return this.onDone(), this.isDone = !0, this.mark("done"), !0
        } catch (cU) {
          throw this.failure = {
            error: cU
          }, cU
        } finally {
          this.running = !1
        }
      }
      mark(UU) {
        if (void 0 !== this.markName && "undefined" !== typeof performance && "function" === typeof performance.mark) try {
          performance.mark(`${this.markName}:${UU}`)
        } catch {}
      }
    }

    function HU(UU, pU) {
      let aU = [];
      return {
        nA: () => (aU = UU(), aU.length),
        item: UU => {
          pU(aU[UU]), UU === aU.length - 1 && (aU = [])
        }
      }
    }

    function sU(UU, pU) {
      return new Proxy(UU, {
        get: (UU, aU) => (pU.finish(), Reflect.get(UU, aU)),
        has: (UU, aU) => (pU.finish(), Reflect.has(UU, aU)),
        ownKeys: UU => (pU.finish(), Reflect.ownKeys(UU)),
        getOwnPropertyDescriptor: (UU, aU) => (pU.finish(), Reflect.getOwnPropertyDescriptor(UU, aU)),
        set: (UU, aU, EU) => (pU.finish(), Reflect.set(UU, aU, EU)),
        defineProperty: (UU, aU, EU) => (pU.finish(), Reflect.defineProperty(UU, aU, EU)),
        deleteProperty: (UU, aU) => (pU.finish(), Reflect.deleteProperty(UU, aU))
      })
    }

    function hU() {
      return "undefined" !== typeof window && "undefined" !== typeof document
    }

    function DU(UU) {
      var pU;
      let {
        sliceMs: aU = EU,
        waitMs: dU = XU,
        after: HU
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const sU = globalThis,
        hU = null !== (pU = sU.nativeRequestIdleCallback) && void 0 !== pU ? pU : sU.requestIdleCallback,
        DU = pU => {
          const EU = void 0 === pU || pU.didTimeout ? aU : Math.min(pU.timeRemaining(), cU),
            XU = void 0 === HU || HU.done ? UU : HU;
          XU.failed || XU.runSlice(EU) && XU === UU || vU()
        },
        vU = "function" === typeof hU ? () => {
          hU.call(globalThis, DU, {
            timeout: dU
          })
        } : () => {
          setTimeout((() => {
            DU()
          }), 0)
        };
      vU()
    }
  },
  10635: (UU, pU, aU) => {
    aU.d(pU, {
      $: () => pp,
      Ab: () => mU,
      C: () => BU,
      D: () => KU,
      Db: () => np,
      E: () => cp,
      F: () => Vp,
      Gb: () => eU,
      I: () => Cp,
      Kb: () => yU,
      L: () => bU,
      N: () => VU,
      Nb: () => qU,
      O: () => JU,
      Pb: () => Mp,
      Q: () => TU,
      Tb: () => wU,
      U: () => kU,
      Vb: () => IU,
      W: () => SU,
      Z: () => rp,
      Zb: () => WU,
      bc: () => zU,
      cb: () => MU,
      dc: () => xU,
      e: () => Ep,
      ec: () => vp,
      fb: () => iU,
      i: () => uU,
      ic: () => Ap,
      j: () => dp,
      jb: () => gU,
      jc: () => RU,
      l: () => Dp,
      m: () => sp,
      mb: () => oU,
      n: () => hp,
      pb: () => bp,
      qb: () => tU,
      r: () => FU,
      tb: () => jU,
      v: () => PU,
      xb: () => nU,
      z: () => Up,
      zb: () => Tp
    });
    var EU = aU(10616),
      cU = aU(10639),
      XU = aU(10648),
      dU = aU(10666),
      HU = aU(10673),
      sU = aU(10677),
      hU = aU(7017),
      DU = aU(153),
      vU = aU(10663),
      AU = aU(447);

    function nU(UU, pU, aU, EU) {
      const cU = {
          ...pU
        },
        XU = {};
      for (let HU = 0; HU < aU.length; HU++) {
        var dU;
        Object.assign(XU, {
          [`${UU}_stage${HU+1}`]: Object.assign({
            ...cU
          }, {
            textureInfo: aU[HU]
          }, null !== (dU = null === EU || void 0 === EU ? void 0 : EU[HU + 1]) && void 0 !== dU ? dU : {})
        })
      }
      return XU
    }

    function MU(UU, pU) {
      console.assert("meta|rot1|empty" === pU.rootMetaDesc.split("|").slice(1).join("|"), "mailbox root block .rootMetaDesc must be |meta|rot1|empty");
      const aU = {
        ...pU
      };
      delete aU.rootMetaDesc;
      const EU = {
          ...aU
        },
        cU = {
          ...aU
        },
        XU = {
          ...aU
        };
      Object.assign(EU, {
        texturePerSide: [0, 1, 1, 1, 1, 1]
      }), Object.assign(cU, {
        texturePerSide: [1, 1, 1, 1, 1, 0]
      }), Object.assign(XU, {
        texturePerSide: [1, 0, 1, 1, 1, 1]
      });
      const dU = ["mailbox_front_full", "mailbox_side"];
      return {
        [UU]: pU,
        [`${UU}|meta|rot2|empty`]: {
          ...EU
        },
        [`${UU}|meta|rot3|empty`]: {
          ...cU
        },
        [`${UU}|meta|rot4|empty`]: {
          ...XU
        },
        [`${UU}|meta|rot1|full`]: Object.assign({
          ...aU
        }, {
          textureInfo: dU
        }),
        [`${UU}|meta|rot2|full`]: Object.assign({
          ...EU
        }, {
          textureInfo: dU
        }),
        [`${UU}|meta|rot3|full`]: Object.assign({
          ...cU
        }, {
          textureInfo: dU
        }),
        [`${UU}|meta|rot4|full`]: Object.assign({
          ...XU
        }, {
          textureInfo: dU
        })
      }
    }

    function KU(UU, pU) {
      console.assert("meta|rot1|books6" === pU.rootMetaDesc.split("|").slice(1).join("|"), "bookshelf root block .rootMetaDesc must be |meta|rot1|books6");
      const aU = {
        ...pU
      };
      delete aU.rootMetaDesc;
      const EU = {
          ...aU
        },
        cU = {
          ...aU
        },
        XU = {
          ...aU
        },
        dU = {
          0: ["bookshelf_empty", "planks_maple"],
          1: ["bookshelf_1", "planks_maple"],
          2: ["bookshelf_2", "planks_maple"],
          3: ["bookshelf_3", "planks_maple"],
          4: ["bookshelf_4", "planks_maple"],
          5: ["bookshelf_5", "planks_maple"]
        };
      Object.assign(EU, {
        texturePerSide: [0, 0, 1, 1, 1, 1]
      }), Object.assign(cU, {
        texturePerSide: [1, 1, 1, 1, 0, 0]
      }), Object.assign(XU, {
        texturePerSide: [0, 0, 1, 1, 1, 1]
      });
      const HU = {
        [UU]: pU,
        [`${UU}|meta|rot2|books6`]: {
          ...EU
        },
        [`${UU}|meta|rot3|books6`]: {
          ...cU
        },
        [`${UU}|meta|rot4|books6`]: {
          ...XU
        },
        [`Empty ${UU}`]: Object.assign({
          ...aU
        }, {
          textureInfo: dU[0],
          description: {
            translationKey: "item:emptyBookshelfDescription"
          },
          rootMetaDesc: `Empty ${UU}|meta|rot1|books0`
        }),
        [`Empty ${UU}|meta|rot2|books0`]: Object.assign({
          ...EU
        }, {
          textureInfo: dU[0]
        }),
        [`Empty ${UU}|meta|rot3|books0`]: Object.assign({
          ...cU
        }, {
          textureInfo: dU[0]
        }),
        [`Empty ${UU}|meta|rot4|books0`]: Object.assign({
          ...XU
        }, {
          textureInfo: dU[0]
        })
      };
      for (let sU = 1; sU <= 5; sU++) Object.assign(HU, {
        [`${UU}|meta|rot1|books${sU}`]: Object.assign({
          ...aU
        }, {
          textureInfo: dU[sU]
        })
      }), Object.assign(HU, {
        [`${UU}|meta|rot2|books${sU}`]: Object.assign({
          ...EU
        }, {
          textureInfo: dU[sU]
        })
      }), Object.assign(HU, {
        [`${UU}|meta|rot3|books${sU}`]: Object.assign({
          ...cU
        }, {
          textureInfo: dU[sU]
        })
      }), Object.assign(HU, {
        [`${UU}|meta|rot4|books${sU}`]: Object.assign({
          ...XU
        }, {
          textureInfo: dU[sU]
        })
      });
      return HU
    }

    function VU() {
      const UU = {};
      for (const pU of DU.Kc) {
        const aU = `${pU.toLowerCase().split(" ").join("_")}_concrete`;
        Object.assign(UU, qU(`${pU} Concrete Slab`, {
          displayName: {
            translationKey: `item:${(0,DU.Ed)(pU)}ConcreteSlab`
          },
          ttb: 1080,
          textureInfo: aU,
          model: "Slab",
          harvestType: "rock",
          slabFullBlock: `${pU} Concrete`,
          rootMetaDesc: `${pU} Concrete Slab|meta|rot1|bot`
        }))
      }
      return UU
    }

    function bU(UU, pU, aU, EU, cU, XU) {
      const dU = {};
      for (const HU of DU.Kc) {
        const sU = UU.replace("$colour$", HU);
        let hU;
        hU = Array.isArray(aU) ? {
          textureInfo: aU.map((UU => UU.replace("$colour$", (0, DU.Gd)(HU)))),
          texturePerSide: [0, 0, 1, 1, 0, 0]
        } : {
          textureInfo: aU.replace("$colour$", (0, DU.Gd)(HU))
        }, Object.assign(dU, qU(sU, {
          displayName: {
            translationKey: EU,
            params: {
              colour: `$t(colour:${(0,DU.Gd)(HU)})`
            }
          },
          description: {
            translationKey: cU,
            params: {
              colour: `$t(colour:${(0,DU.Gd)(HU)})`
            }
          },
          model: "Slab",
          slabFullBlock: pU.replace("$colour$", HU),
          ...hU,
          rootMetaDesc: `${sU}|meta|rot1|bot`,
          ...XU
        }))
      }
      return dU
    }
    const CU = {
        bot: (0, EU.e)([
          [
            [0, 0, 0],
            [8, 4, 8]
          ]
        ]),
        top: (0, EU.e)([
          [
            [0, 4, 0],
            [8, 8, 8]
          ]
        ]),
        side1: (0, EU.e)([
          [
            [0, 0, 0],
            [8, 8, 4]
          ]
        ]),
        side2: (0, EU.e)([
          [
            [0, 0, 0],
            [4, 8, 8]
          ]
        ]),
        side3: (0, EU.e)([
          [
            [0, 0, 4],
            [8, 8, 8]
          ]
        ]),
        side4: (0, EU.e)([
          [
            [4, 0, 0],
            [8, 8, 8]
          ]
        ])
      },
      rU = [(0, EU.e)([
        [
          [0, 0, 7],
          [8, 8, 8]
        ]
      ]), (0, EU.e)([
        [
          [7, 0, 0],
          [8, 8, 8]
        ]
      ]), (0, EU.e)([
        [
          [0, 0, 0],
          [8, 8, 1]
        ]
      ]), (0, EU.e)([
        [
          [0, 0, 0],
          [1, 8, 8]
        ]
      ])];

    function TU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      return rU[((0, hU.c)(UU, pU, aU) - 1 + Number(pU)) % 4]
    }
    const fU = (0, EU.e)([
      [
        [0, 7, 0],
        [8, 8, 8]
      ]
    ]);

    function WU(UU, pU) {
      return pU ? rU[(UU + 1) % 4] : fU
    }

    function qU(UU, pU) {
      console.assert("meta|rot1|bot" === pU.rootMetaDesc.split("|").slice(1).join("|"), "slab root block .rootMetaDesc must be |meta|rot1|bot");
      const aU = {
        ...pU
      };
      return delete aU.rootMetaDesc, {
        [UU]: {
          ...pU,
          lN: CU.bot
        },
        [`${UU}|meta|rot1|top`]: {
          ...aU,
          lN: CU.top
        },
        [`${UU}|meta|rot1|side`]: {
          ...aU,
          lN: CU.side1
        },
        [`${UU}|meta|rot2|side`]: {
          ...aU,
          lN: CU.side2
        },
        [`${UU}|meta|rot3|side`]: {
          ...aU,
          lN: CU.side3
        },
        [`${UU}|meta|rot4|side`]: {
          ...aU,
          lN: CU.side4
        }
      }
    }

    function lU(UU, pU) {
      const aU = {
          ...pU,
          model: "Stairs"
        },
        EU = {};
      for (const XU of ["bot", "top"])
        for (let pU = 1; pU <= 4; pU++) {
          const dU = cU.i[XU][pU - 1];
          1 === pU && "bot" === XU ? EU[UU] = {
            ...aU,
            rootMetaDesc: `${UU}|meta|rot1|bot`,
            lN: dU
          } : EU[`${UU}|meta|rot${pU}|${XU}`] = {
            ...aU,
            lN: dU
          }
        }
      return EU
    }

    function RU(UU, pU) {
      return {
        name: UU,
        data: pU
      }
    }

    function FU(UU, pU) {
      return DU.Kc.map((aU => RU(`${aU} ${UU} Stairs`, pU(aU))))
    }

    function PU(UU) {
      const pU = {};
      for (const {
          name: aU,
          data: EU
        }
        of UU) Object.assign(pU, lU(aU, EU));
      return pU
    }

    function IU(UU) {
      const pU = {};
      for (const {
          name: aU,
          data: EU
        }
        of UU) {
        const UU = {
          ...EU,
          model: "Stairs"
        };
        for (const EU of ["bot", "top"])
          for (const XU of vU.k)
            for (let dU = 1; dU <= 4; dU++) pU[`${aU}|meta|rot${dU}|${EU}|${XU}`] = {
              ...UU,
              lN: cU.l[EU][XU][dU - 1]
            }
      }
      return pU
    }

    function ZU(UU, pU) {
      const aU = `_${UU} Top`,
        EU = {};
      for (const cU of [0, dU.i])
        for (const XU of dU.f) EU[(0, dU.m)(UU, XU | cU)] = {
          ...pU,
          model: "fence",
          lN: dU.p[XU],
          attachedTop: (0, dU.m)(aU, XU)
        };
      for (const cU of dU.f) EU[(0, dU.m)(aU, cU)] = {
        ...pU,
        model: "fence",
        lN: dU.q[cU],
        canBePlacedOver: !0,
        drops: null
      };
      return EU
    }

    function xU(UU) {
      const pU = {};
      for (const aU of UU) {
        const UU = `${aU} Fence`;
        Object.assign(pU, ZU(UU, {
          displayName: {
            translationKey: `item:${(0,DU.Ed)(UU)}`
          },
          ttb: 1800,
          textureInfo: `planks_${aU.toLowerCase()}`,
          itemTexture: `${aU.toLowerCase()}_fence`,
          harvestType: "wood"
        }))
      }
      return pU
    }

    function zU(UU) {
      const pU = {};
      for (const aU of UU) {
        const UU = `${aU} Fence Gate`,
          EU = `_${UU} Top`,
          cU = {
            displayName: {
              translationKey: `item:${(0,DU.Ed)(UU)}`
            },
            ttb: 1800,
            textureInfo: `planks_${aU.toLowerCase()}`,
            itemTexture: `${aU.toLowerCase()}_fence_gate`,
            harvestType: "wood",
            model: HU.e
          };
        for (const {
            rot: aU,
            open: XU
          }
          of HU.i) pU[(0, HU.m)(UU, aU, XU)] = {
          ...cU,
          ...1 !== aU || XU ? {} : {
            rootMetaDesc: `${UU}|meta|rot1|closed`
          },
          lN: (0, HU.q)(!1, aU, XU),
          attachedTop: (0, HU.m)(EU, aU, XU)
        };
        for (const {
            rot: aU,
            open: XU
          }
          of HU.i) pU[(0, HU.m)(EU, aU, XU)] = {
          ...cU,
          ...1 !== aU || XU ? {} : {
            rootMetaDesc: `${EU}|meta|rot1|closed`
          },
          lN: (0, HU.q)(!0, aU, XU),
          canBePlacedOver: !0,
          drops: null
        }
      }
      return pU
    }

    function BU(UU, pU) {
      console.assert("meta|rot1|bot" === pU.rootMetaDesc.split("|").slice(1).join("|"), "banner root block .rootMetaDesc must be |meta|rot1|bot");
      const aU = {
        ...pU
      };
      delete aU.rootMetaDesc;
      const EU = {
          ...aU,
          blockModel: `_${UU} Hanging`
        },
        cU = `_${UU} Flag`,
        XU = {
          ...pU,
          drops: UU,
          rootMetaDesc: `${cU}|meta|rot1|top`,
          blockModel: `${cU} Hanging`
        },
        dU = {
          ...XU
        };
      delete dU.rootMetaDesc;
      const HU = {
        ...dU,
        blockModel: cU
      };
      return {
        [UU]: pU,
        [`${UU}|meta|rot2|bot`]: {
          ...aU
        },
        [`${UU}|meta|rot3|bot`]: {
          ...aU
        },
        [`${UU}|meta|rot4|bot`]: {
          ...aU
        },
        [cU]: XU,
        [`${cU}|meta|rot2|top`]: {
          ...dU
        },
        [`${cU}|meta|rot3|top`]: {
          ...dU
        },
        [`${cU}|meta|rot4|top`]: {
          ...dU
        },
        [`${cU}|meta|rot1|side`]: {
          ...dU
        },
        [`${cU}|meta|rot2|side`]: {
          ...dU
        },
        [`${cU}|meta|rot3|side`]: {
          ...dU
        },
        [`${cU}|meta|rot4|side`]: {
          ...dU
        },
        [`${cU}|meta|rot1|bot`]: {
          ...HU
        },
        [`${cU}|meta|rot2|bot`]: {
          ...HU
        },
        [`${cU}|meta|rot3|bot`]: {
          ...HU
        },
        [`${cU}|meta|rot4|bot`]: {
          ...HU
        },
        [`${UU}|meta|rot1|top`]: {
          ...EU
        },
        [`${UU}|meta|rot2|top`]: {
          ...EU
        },
        [`${UU}|meta|rot3|top`]: {
          ...EU
        },
        [`${UU}|meta|rot4|top`]: {
          ...EU
        },
        [`${UU}|meta|rot1|side`]: {
          ...EU
        },
        [`${UU}|meta|rot2|side`]: {
          ...EU
        },
        [`${UU}|meta|rot3|side`]: {
          ...EU
        },
        [`${UU}|meta|rot4|side`]: {
          ...EU
        }
      }
    }
    const uU = ["nx", "ny", "nz", "px", "py", "pz"];

    function YU(UU, pU) {
      const [aU, EU] = UU < pU ? [UU, pU] : [pU, UU];
      return `${aU}_${EU}`
    }

    function NU(UU) {
      return UU[1]
    }

    function LU(UU, pU, aU) {
      return NU(pU) === NU(aU) ? `${UU}_straight_${NU(pU)}` : `${UU}_elbow_${YU(pU,aU)}`
    }

    function GU(UU, pU, aU, EU, cU) {
      const XU = `meta|${EU}|none`;
      if (cU.rootMetaDesc.split("|").slice(1).join("|") !== XU) throw new Error(`${UU} root hub pipe .rootMetaDesc must be |${XU}, got "${cU.rootMetaDesc}"`);
      if (void 0 !== cU.blockModel) throw new Error(`${UU} root hub pipe data must NOT set blockModel - the builder fills it per-variant`);
      const dU = UU => {
          const pU = {
            ...cU,
            blockModel: UU
          };
          return delete pU.rootMetaDesc, pU
        },
        HU = {
          [UU]: {
            ...cU,
            blockModel: `${pU}_${EU}_${aU}`
          }
        };
      for (const sU of uU) sU !== aU && (HU[`${UU}|meta|${EU}|${sU}`] = dU(`${pU}_${EU}_${sU}`));
      return HU
    }

    function SU(UU, pU, aU, EU) {
      return GU(UU, pU, aU, "input", EU)
    }

    function iU(UU, pU, aU, EU) {
      return GU(UU, pU, aU, "output", EU)
    }

    function jU(UU, pU, aU) {
      console.assert("meta|conn|none" === aU.rootMetaDesc.split("|").slice(1).join("|"), `${UU} root pipe .rootMetaDesc must be |meta|conn|none`), console.assert(void 0 === aU.blockModel, `${UU} root pipe data must NOT set blockModel - the builder fills it per-variant`);
      const EU = UU => {
          const pU = {
            ...aU,
            blockModel: UU
          };
          return delete pU.rootMetaDesc, pU
        },
        cU = {
          [UU]: {
            ...aU,
            blockModel: `${pU}_isolated`
          }
        };
      for (const XU of uU) cU[`${UU}|meta|conn|${XU}`] = EU(`${pU}_end_${XU}`);
      for (let XU = 0; XU < uU.length; XU++)
        for (let aU = XU + 1; aU < uU.length; aU++) {
          const [dU, HU] = [uU[XU], uU[aU]];
          cU[`${UU}|meta|conn|${YU(dU,HU)}`] = EU(LU(pU, dU, HU))
        }
      return cU
    }

    function eU(UU, pU) {
      console.assert("meta|rot1" === pU.rootMetaDesc.split("|").slice(1).join("|"), `${UU} root block .rootMetaDesc must be |meta|rot1`);
      const aU = {
        ...pU
      };
      return delete aU.rootMetaDesc, {
        [UU]: pU,
        [`${UU}|meta|rot2`]: {
          ...aU
        },
        [`${UU}|meta|rot3`]: {
          ...aU
        },
        [`${UU}|meta|rot4`]: {
          ...aU
        }
      }
    }
    const QU = {
      ttb: 1800,
      harvestType: "wood",
      solid: !0,
      model: "rotatable",
      blockModelItem: !0,
      modelScale: 8,
      heldItemScale: 4,
      customModelInfo: {
        yOffset: -.5
      }
    };

    function tU() {
      const UU = {},
        pU = ["", "Top", "Bottom", "Left", "Right", "Top Left", "Top Right", "Bottom Left", "Bottom Right"];
      for (const aU of ["Standing", "Wall"])
        for (const EU of "Standing" === aU ? [...pU, "Leg"] : pU) {
          const pU = `Noticeboard ${aU}${EU?` ${EU}`:""}`;
          Object.assign(UU, eU(pU, {
            ...QU,
            displayName: {
              translationKey: `item:${(0,DU.Ed)(pU)}`
            },
            rootMetaDesc: `${pU}|meta|rot1`,
            blockModel: (0, DU.Gd)(pU),
            itemTexture: (0, DU.Gd)(pU)
          }))
        }
      return UU
    }

    function JU() {
      const UU = {};
      for (const {
          root: pU,
          blockModelPrefix: aU
        }
        of XU.j) {
        const EU = {
          ...QU,
          displayName: {
            translationKey: `item:${(0,DU.Ed)(XU.l)}`
          },
          drops: XU.l,
          itemTexture: "noticeboard",
          customModelInfo: {
            yOffset: -.5,
            yRotOffset: Math.PI
          }
        };
        for (let cU = 1; cU <= 4; cU++)
          for (const dU of XU.b) {
            const HU = (0, XU.c)(pU, cU, dU),
              sU = `${aU}${XU.q[dU]}`;
            UU[HU] = HU === pU ? {
              ...EU,
              rootMetaDesc: `${pU}|meta|rot1`,
              blockModel: sU
            } : {
              ...EU,
              blockModel: sU
            }
          }
      }
      return UU
    }

    function yU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [
        [1, 1, 2, 2, 0, 1],
        [0, 1, 2, 2, 1, 1],
        [1, 1, 2, 2, 1, 0],
        [1, 0, 2, 2, 1, 1]
      ];
      console.assert("meta|rot1" === pU.rootMetaDesc.split("|").slice(1).join("|"), "threeTexRotBlock root block .rootMetaDesc must be |meta|rot1");
      const EU = {
        ...pU
      };
      return delete EU.rootMetaDesc, {
        [UU]: {
          ...pU,
          texturePerSide: aU[0]
        },
        [`${UU}|meta|rot2`]: {
          ...EU,
          texturePerSide: aU[1]
        },
        [`${UU}|meta|rot3`]: {
          ...EU,
          texturePerSide: aU[2]
        },
        [`${UU}|meta|rot4`]: {
          ...EU,
          texturePerSide: aU[3]
        }
      }
    }

    function kU(UU, pU) {
      const aU = ["chest_double_front_lo", "chest_double_front_hi", "chest_side", "chest_double_top_1_lo", "chest_double_top_1_hi", "chest_double_top_2_lo", "chest_double_top_2_hi", "chest_double_back_lo", "chest_double_back_hi"],
        EU = {
          left: [
            [2, 2, 6, 5, 0, 8],
            [0, 8, 4, 4, 2, 2],
            [2, 2, 5, 6, 8, 0],
            [8, 0, 3, 3, 2, 2]
          ],
          right: [
            [2, 2, 5, 6, 1, 7],
            [1, 7, 3, 3, 2, 2],
            [2, 2, 6, 5, 7, 1],
            [7, 1, 4, 4, 2, 2]
          ]
        },
        cU = {};
      for (const XU of sU.g)
        for (let dU = 1; dU <= 4; dU++) cU[(0, sU.e)(UU, dU, XU)] = {
          ...pU,
          textureInfo: aU,
          texturePerSide: EU[XU][dU - 1]
        };
      return cU
    }

    function oU(UU) {
      const pU = (0, DU.ac)(UU),
        aU = AU.s.includes(UU) || AU.f.includes(UU) ? "passive" : AU.u.has(UU) ? "hostile" : "neutral";
      return {
        [pU]: {
          displayName: {
            translationKey: `item:${(0,DU.Ed)(UU)}MobSpawnerBlock`
          },
          description: {
            translationKey: `item:${(0,DU.Ed)(UU)}MobSpawnerBlockDescription`
          },
          itemTexture: `${(0,DU.Gd)(UU)}_spawner_block_icon`,
          ttb: 5e3,
          textureInfo: [`mob_spawner_${aU}_block_side`, "mob_spawner_block_top"],
          texturePerSide: [0, 0, 1, 1, 0, 0],
          transTex: !0,
          harvestType: "rock",
          drops: null,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: pU
          },
          particlesIgnoreBlack: !0,
          onMinedAura: 75,
          twoDBlockItem: !0
        }
      }
    }

    function gU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
      const aU = (0, DU.Ub)(UU),
        EU = `${(0,DU.Gd)(UU)}_painting`,
        cU = UU.replaceAll(" ", "_") + " Painting";
      return {
        ...eU(`_${aU} Top Left`, {
          ttb: 240,
          itemTexture: EU,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `_${aU} Top Left|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: pU,
          blockModel: `_${cU} Top Left`,
          heldItemGlb: cU,
          drops: aU
        }),
        ...eU(`_${aU} Top Right`, {
          ttb: 240,
          itemTexture: EU,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `_${aU} Top Right|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: pU,
          blockModel: `_${cU} Top Right`,
          heldItemGlb: cU,
          drops: aU
        }),
        ...eU(`${aU}`, {
          ttb: 240,
          itemTexture: EU,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `${aU}|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: pU,
          blockModel: `_${cU} Bottom Left`,
          heldItemGlb: cU,
          drops: aU
        }),
        ...eU(`_${aU} Bottom Right`, {
          ttb: 240,
          itemTexture: EU,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `_${aU} Bottom Right|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: pU,
          blockModel: `_${cU} Bottom Right`,
          heldItemGlb: cU,
          drops: aU
        })
      }
    }

    function mU(UU, pU, aU, EU, cU) {
      const XU = `_${UU} Back`,
        dU = `_${UU} Dish`,
        HU = 3e3,
        sU = "rock",
        hU = "Radar";
      return {
        ...yU(UU, {
          displayName: {
            translationKey: `item:${(0,DU.Ed)(UU)}`
          },
          ttb: HU,
          itemTexture: aU,
          textureInfo: "string" === typeof cU ? [EU, cU, "radar_bottom"] : cU.textureInfo,
          harvestType: sU,
          drops: hU,
          twoDBlockItem: !0,
          rootMetaDesc: `${UU}|meta|rot1`
        }, "object" === typeof cU ? cU.texturesPerSide : [
          [0, 0, 1, 2, 0, 0],
          [0, 0, 1, 2, 0, 0],
          [0, 0, 1, 2, 0, 0],
          [0, 0, 1, 2, 0, 0]
        ]),
        ...eU(XU, {
          ttb: HU,
          textureInfo: [EU, "radar_bottom"],
          texturePerSide: [0, 0, 1, 1, 0, 0],
          harvestType: sU,
          drops: hU,
          rootMetaDesc: `${XU}|meta|rot1`
        }),
        ...eU(dU, {
          ttb: HU,
          model: "rotatable",
          harvestType: sU,
          drops: hU,
          rootMetaDesc: `${dU}|meta|rot1`,
          particlesIgnoreBlack: !0,
          modelScale: 8,
          customModelInfo: {
            yOffset: -.5
          },
          solid: !1,
          blockModel: pU
        })
      }
    }

    function wU() {
      const UU = "Solar Panel",
        pU = [UU, "_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"],
        aU = {
          ttb: 2400,
          textureInfo: ["solar_panel_side", "solar_panel_top", "solar_panel_bottom"],
          texturePerSide: [0, 0, 1, 2, 0, 0],
          harvestType: "rock"
        },
        EU = {};
      for (const cU of pU) {
        const pU = cU === UU ? {
          displayName: {
            translationKey: "item:solarPanel"
          },
          description: {
            translationKey: "item:solarPanelDescription"
          },
          itemTexture: "solar_panel"
        } : {
          drops: UU
        };
        Object.assign(EU, eU(cU, {
          ...aU,
          rootMetaDesc: `${cU}|meta|rot1`,
          ...pU
        }))
      }
      return EU
    }

    function OU(UU) {
      const {
        root: pU,
        cells: aU,
        displayNameKey: EU,
        descriptionKey: cU,
        itemTexture: XU
      } = UU, dU = {
        ttb: 3600,
        model: "rotatable",
        modelScale: 8,
        harvestType: "rock",
        particlesIgnoreBlack: !0,
        altActionable: !0
      }, HU = {};
      for (const [sU, hU] of aU) {
        const UU = sU === pU ? {
          displayName: {
            translationKey: EU
          },
          description: {
            translationKey: cU
          },
          itemTexture: XU
        } : {
          drops: pU
        };
        Object.assign(HU, eU(sU, {
          ...dU,
          blockModel: hU,
          rootMetaDesc: `${sU}|meta|rot1`,
          ...UU
        }))
      }
      return HU
    }

    function Up() {
      return OU({
        root: "Auto Miner",
        cells: [
          ["Auto Miner", "auto_miner_foot_back"],
          ["_Auto Miner Drill Front", "auto_miner_drill_front"],
          ["_Auto Miner Drill Back", "auto_miner_drill_back"],
          ["_Auto Miner Foot Front", "auto_miner_foot_front"],
          ["_Auto Miner Body", "auto_miner_body"]
        ],
        displayNameKey: "item:autoMiner",
        descriptionKey: "item:autoMinerDescription",
        itemTexture: "auto_miner"
      })
    }

    function pp() {
      return OU({
        root: "Lunite Auto Miner",
        cells: [
          ["Lunite Auto Miner", "auto_miner_lunite_foot_back"],
          ["_Lunite Auto Miner Drill Front", "auto_miner_lunite_drill_front"],
          ["_Lunite Auto Miner Drill Back", "auto_miner_lunite_drill_back"],
          ["_Lunite Auto Miner Foot Front", "auto_miner_lunite_foot_front"],
          ["_Lunite Auto Miner Body", "auto_miner_lunite_body"]
        ],
        displayNameKey: "item:luniteAutoMiner",
        descriptionKey: "item:luniteAutoMinerDescription",
        itemTexture: "autominer_lunite"
      })
    }
    const ap = "Cannon",
      Ep = [{
        block: ap,
        blockModel: "cannon_bottom_back",
        x: 0,
        y: 0,
        z: 0
      }, {
        block: "_Cannon Bottom Front",
        blockModel: "cannon_bottom_front",
        x: 0,
        y: 0,
        z: -1
      }, {
        block: "_Cannon Barrel Back",
        blockModel: "cannon_barrel_back",
        x: 0,
        y: 1,
        z: -2
      }, {
        block: "_Cannon Barrel Front",
        blockModel: "cannon_barrel_front",
        x: 0,
        y: 1,
        z: -3
      }, {
        block: "_Cannon Top Back",
        blockModel: "cannon_top_back",
        x: 0,
        y: 1,
        z: 0
      }, {
        block: "_Cannon Top Front",
        blockModel: "cannon_top_front",
        x: 0,
        y: 1,
        z: -1
      }];

    function cp() {
      const UU = {
          ttb: 3600,
          model: "rotatable",
          modelScale: 8,
          harvestType: "rock",
          particlesIgnoreBlack: !0,
          customModelInfo: {
            yOffset: -.5
          }
        },
        pU = {};
      for (const {
          block: aU,
          blockModel: EU
        }
        of Ep) {
        const cU = aU === ap ? {
          displayName: {
            translationKey: "item:cannon"
          },
          blockModelItem: !0,
          heldItemScale: 4
        } : {
          drops: ap
        };
        Object.assign(pU, eU(aU, {
          ...UU,
          blockModel: EU,
          rootMetaDesc: `${aU}|meta|rot1`,
          ...cU
        }))
      }
      return pU
    }
    const Xp = "Rocket Ship",
      dp = ["southwest", "southeast", "northwest", "northeast"],
      Hp = 5,
      sp = Hp,
      hp = Array.from({
        length: Hp
      }, ((UU, pU) => pU + 1)),
      Dp = {
        southwest: {
          x: 0,
          z: 0
        },
        southeast: {
          x: 1,
          z: 0
        },
        northwest: {
          x: 0,
          z: -1
        },
        northeast: {
          x: 1,
          z: -1
        }
      };

    function vp(UU, pU) {
      const aU = UU[0].toUpperCase() + UU.slice(1);
      return `_${Xp} ${aU} L${pU}`
    }

    function Ap(UU) {
      return 1 === UU ? Xp : `${Xp} S${UU}`
    }

    function np() {
      const UU = {
          ttb: 3600,
          model: "CustomModel",
          modelScale: 8,
          harvestType: "rock",
          particlesIgnoreBlack: !0,
          altActionable: !0
        },
        pU = pU => ({
          ...UU,
          blockModel: "rocket_southwest_1",
          displayName: {
            translationKey: 1 === pU ? "item:rocketShip" : `item:rocketShipS${pU}`
          },
          description: {
            translationKey: "item:rocketShipDescription"
          },
          itemTexture: "rocket",
          drops: null
        }),
        aU = {
          [Xp]: pU(1)
        };
      for (const EU of dp)
        for (let pU = 1; pU <= Hp; pU++) "southwest" === EU && 1 === pU || (aU[vp(EU, pU)] = {
          ...UU,
          blockModel: `rocket_${EU}_${pU}`,
          drops: null
        });
      for (let EU = 2; EU <= sp; EU++) aU[Ap(EU)] = {
        ...pU(EU),
        heldItemGlb: Xp
      };
      return aU["INTERNAL_MESH_Rocket Ship Full"] = {
        ttb: 3600,
        harvestType: "rock",
        blockModel: "rocket_full",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 8,
        drops: null
      }, aU
    }

    function Mp(UU) {
      const pU = {
        displayName: {
          translationKey: `item:small${UU.replaceAll(" ","")}Pod`
        },
        ttb: 300,
        itemTexture: `small_pod_${(0,DU.Gd)(UU)}_icon`,
        model: "CustomModel",
        harvestType: "rock",
        solid: !1,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        particlesIgnoreBlack: !0
      };
      return {
        [`Small ${UU} Pod`]: {
          ...pU,
          blockModel: `Small ${UU} Pod`
        },
        [`_Small ${UU} Pod Mid`]: {
          ...pU,
          blockModel: `_Small ${UU} Pod Mid`
        },
        [`_Small ${UU} Pod Top`]: {
          ...pU,
          blockModel: `_Small ${UU} Pod Top`
        }
      }
    }

    function Kp(UU, pU) {
      const aU = {};
      for (const EU in UU) {
        const cU = UU[EU];
        aU[EU] = "function" === typeof cU ? cU(pU) : cU
      }
      return aU
    }

    function Vp(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DU.Kc;
      const EU = {};
      for (const cU of aU) EU[UU(cU)] = Kp(pU, cU);
      return EU
    }

    function bp(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      console.assert("meta|rot1|bot" === pU.rootMetaDesc.split("|").slice(1).join("|"), `${UU} root block .rootMetaDesc must be |meta|rot1|bot`), console.assert("string" === typeof pU.blockModel, `${UU} root block .blockModel must be a string`);
      const EU = {
        ...pU
      };
      delete EU.rootMetaDesc;
      const {
        wallBlockModel: cU,
        yRotOffset: XU,
        xRotOffset: dU,
        noCeilingVariant: HU
      } = aU, sU = {
        ...EU,
        ...cU ? {
          blockModel: cU
        } : {},
        model: "rotatable",
        customModelInfo: {
          ...EU.customModelInfo,
          yRotOffset: Math.PI + (null !== XU && void 0 !== XU ? XU : 0),
          ...void 0 !== dU ? {
            xRotOffset: dU
          } : {}
        }
      };
      return {
        [UU]: pU,
        ...HU ? {} : {
          [`${UU}|meta|rot1|top`]: {
            ...EU
          }
        },
        [`${UU}|meta|rot1|side`]: {
          ...sU
        },
        [`${UU}|meta|rot2|side`]: {
          ...sU
        },
        [`${UU}|meta|rot3|side`]: {
          ...sU
        },
        [`${UU}|meta|rot4|side`]: {
          ...sU
        }
      }
    }

    function Cp(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DU.Kc;
      const cU = {};
      for (const XU of EU) Object.assign(cU, bp(UU(XU), Kp(pU, XU), {
        wallBlockModel: aU(XU)
      }));
      return cU
    }

    function rp() {
      const UU = {
        ttb: 300,
        model: "CustomModel",
        harvestType: "cuttable",
        solid: !1,
        modelScale: 8,
        customModelInfo: {
          yOffset: -.5
        },
        particlesIgnoreBlack: !0,
        canBePlacedOver: !1
      };
      return {
        "Landing Pad": {
          ...UU,
          displayName: {
            translationKey: "item:landingPad"
          },
          description: {
            translationKey: "item:landingPadDescription"
          },
          itemTexture: "landing_pad",
          blockModel: "landing_pad"
        },
        "Weak Jump Pad": {
          ...UU,
          displayName: {
            translationKey: "item:weakJumpPad"
          },
          description: {
            translationKey: "item:jumpPadDescription"
          },
          itemTexture: "jump_pad_weak",
          blockModel: "jump_pad_weak"
        },
        "Jump Pad": {
          ...UU,
          displayName: {
            translationKey: "item:jumpPad"
          },
          description: {
            translationKey: "item:jumpPadDescription"
          },
          itemTexture: "jump_pad",
          blockModel: "jump_pad"
        },
        "Strong Jump Pad": {
          ...UU,
          displayName: {
            translationKey: "item:strongJumpPad"
          },
          description: {
            translationKey: "item:jumpPadDescription"
          },
          itemTexture: "jump_pad_strong",
          blockModel: "jump_pad_strong"
        },
        "Super Jump Pad": {
          ...UU,
          displayName: {
            translationKey: "item:superJumpPad"
          },
          description: {
            translationKey: "item:jumpPadDescription"
          },
          itemTexture: "jump_pad_super",
          blockModel: "jump_pad_super"
        }
      }
    }

    function Tp(UU) {
      const pU = "Grey" === UU ? "Gray" : UU;
      return DU.z[pU].map((UU => Math.floor(UU / 2) + 2))
    }
  },
  10627: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU,
      h: () => DU,
      k: () => vU,
      n: () => nU,
      p: () => bU,
      q: () => MU,
      s: () => AU
    });
    var EU = aU(10616),
      cU = aU(10635),
      XU = aU(10680),
      dU = aU(10683),
      HU = aU(10689);
    const sU = [1, 1, 0, 2, 1, 1],
      hU = (0, EU.e)([
        [
          [0, 0, 0],
          [8, 4, 8]
        ]
      ]),
      DU = 1e3 * dU.f;

    function vU(UU, pU) {
      return {
        displayName: {
          translationKey: `item:${UU}`
        },
        description: {
          translationKey: `item:${UU}Description`
        },
        ttb: 600,
        textureInfo: pU,
        model: "Slab|rotatable",
        customModelInfo: {
          yOffset: -.25
        },
        lN: hU,
        harvestType: "rock",
        harvestLevel: 0,
        showInCreativeInven: !1
      }
    }

    function AU(UU, pU) {
      const [aU, EU] = HU.d[UU - 1];
      return [aU * pU, 0, EU * pU]
    }

    function nU(UU, pU, aU, EU) {
      let XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DU;
      const dU = (0, cU.Kb)(UU, {
        ...vU(pU, aU),
        rootMetaDesc: `${UU}|meta|rot1`
      }, [EU, EU, EU, EU]);
      for (let cU = 1; cU <= 4; cU++) dU[1 === cU ? UU : `${UU}|meta|rot${cU}`].surfaceVelocity = AU(cU, XU);
      return dU
    }

    function MU(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DU;
      const XU = {};
      for (const dU of HU.g) {
        const hU = `${aU}_${"turnLeft"===dU?"turn_left":"turn_right"}`;
        for (let aU = 1; aU <= 4; aU++) XU[(0, HU.M)(UU, aU, dU)] = {
          ...vU(pU, [hU, ...EU]),
          texturePerSide: sU,
          surfaceVelocity: AU(aU, cU)
        }
      }
      return XU
    }
    const KU = XU.q,
      VU = KU.map((UU => UU.map((UU => 0 === UU ? 7 : 7 === UU ? 0 : UU))));

    function bU(UU, pU) {
      const aU = UU => ({
          displayName: {
            translationKey: `item:${pU}`
          },
          description: {
            translationKey: `item:${pU}Description`
          },
          ttb: 600,
          textureInfo: ["belt_tunnel_mouth", "belt_tunnel_side", ...[1, 2, 3, 4].map((pU => `${UU}[rot[${pU}`)), "conveyor_belt_bottom", "belt_tunnel_back"],
          harvestType: "rock",
          harvestLevel: 0,
          showInCreativeInven: !1
        }),
        EU = (0, cU.Kb)(UU, {
          ...aU("belt_tunnel_top"),
          rootMetaDesc: `${UU}|meta|rot1`
        }, KU);
      return VU.forEach(((pU, cU) => {
        EU[`${UU}|meta|rot${cU+1}|exit`] = {
          ...aU("belt_tunnel_exit_top"),
          texturePerSide: pU
        }
      })), EU
    }
  },
  10625: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU,
      e: () => vU,
      h: () => HU,
      k: () => DU
    });
    var EU = aU(10695),
      cU = aU(10627),
      XU = aU(10680),
      dU = aU(10683);

    function HU() {
      return {
        ...AU("Coal Deposit", "coalDeposit", "coal_deposit"),
        ...AU("Iron Deposit", "ironDeposit", "iron_deposit"),
        ...AU("Stone Deposit", "stoneDeposit", "stone_deposit"),
        ...AU("Copper Deposit", "copperDeposit", "copper_deposit"),
        ...AU("Gold Deposit", "goldDeposit", "gold_deposit"),
        "Homestead Core": {
          displayName: {
            translationKey: "item:homesteadCore"
          },
          description: {
            translationKey: "item:homesteadCoreDescription"
          },
          ttb: 5e11,
          textureInfo: "homestead_core",
          harvestType: "rock",
          drops: null,
          altActionable: !0,
          mR: [4, 12, 14],
          showInCreativeInven: !1
        },
        "Drop Pad": {
          displayName: {
            translationKey: "item:dropPad"
          },
          description: {
            translationKey: "item:dropPadDescription"
          },
          ttb: 5e11,
          textureInfo: ["drop_pad", "machine_side"],
          texturePerSide: [1, 1, 0, 1, 1, 1],
          harvestType: "rock",
          drops: null,
          showInCreativeInven: !1
        },
        "Copper Ore": {
          displayName: {
            translationKey: "item:copperOre"
          },
          description: {
            translationKey: "item:copperOreDescription"
          },
          ttb: 3300,
          textureInfo: "copper_ore",
          harvestType: "rock",
          drops: "Raw Copper",
          showInCreativeInven: !1
        },
        ...(0, XU.E)("Burner Drill", "burnerDrill", "burner_drill", XU.c),
        ...(0, XU.E)("Crusher", "crusher", "crusher"),
        ...(0, XU.E)("Smelter", "smelter", "smelter"),
        ...(0, XU.E)("Generator", "generator", "generator", XU.t),
        ...(0, XU.E)("Press", "press", "press"),
        ...(0, XU.E)("Wire Mill", "wireMill", "wire_mill"),
        ...(0, cU.n)("Conveyor Belt", "conveyorBelt", ["conveyor_belt_top", "conveyor_belt_slab_side", "conveyor_belt_bottom"], cU.e),
        ...(0, cU.n)("Splitter", "splitter", ["splitter_top", "splitter_slab_side", "conveyor_belt_bottom"], cU.e),
        "Voltite Ore": {
          displayName: {
            translationKey: "item:voltiteOre"
          },
          description: {
            translationKey: "item:voltiteOreDescription"
          },
          ttb: 4200,
          textureInfo: "voltite_ore",
          harvestType: "rock",
          harvestLevel: 3,
          drops: "Raw Voltite",
          mR: [2, 6, 6],
          showInCreativeInven: !1
        },
        ...(0, XU.E)("Alloy Kiln", "alloyKiln", "alloy_kiln"),
        ...(0, XU.E)("Electric Drill", "electricDrill", "electric_drill", XU.o),
        ...(0, XU.E)("Assembler", "autoBench", "auto_bench"),
        ...(0, cU.n)("Sorting Gate", "sortingGate", ["sorting_gate_top", "sorting_gate_slab_side", "conveyor_belt_bottom"], cU.e),
        ...(0, cU.n)("Belt Loader", "beltLoader", ["belt_loader_top", "conveyor_belt_slab_side", "conveyor_belt_bottom", "belt_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
        ...vU("Storage Silo", "storageSilo", "storage_silo"),
        ...vU("Charge Vault", "chargeVault", "charge_vault"),
        ...DU("Machine Bench", "machineBench", "machine_bench"),
        ...DU("Parts Bench", "partsBench", "parts_bench"),
        ...DU("Tool Bench", "toolBench", "tool_bench"),
        "_Homestead Core Mid": hU([{
          animTextures: ["homestead_core_mid0", "homestead_core_mid1", "homestead_core_mid2", "homestead_core_mid3"],
          animationInterval: 250
        }], [0, 0, 0, 0, 0, 0], [3, 10, 12]),
        "_Homestead Core Top": hU(["homestead_core_crown", "homestead_core_cap"], [0, 0, 1, 0, 0, 0], [4, 12, 14]),
        ...(0, XU.H)("Burner Drill", "burnerDrill", "burner_drill", XU.D, XU.c),
        ...(0, XU.H)("Crusher", "crusher", "crusher", XU.D),
        ...(0, XU.H)("Smelter", "smelter", "smelter", XU.D),
        ...(0, XU.H)("Generator", "generator", "generator", XU.D, XU.t),
        ...(0, XU.H)("Press", "press", "press", XU.e),
        ...(0, XU.H)("Wire Mill", "wireMill", "wire_mill", XU.e),
        ...(0, XU.H)("Alloy Kiln", "alloyKiln", "alloy_kiln", XU.D),
        ...(0, XU.H)("Electric Drill", "electricDrill", "electric_drill", XU.e, XU.o),
        ...(0, XU.H)("Assembler", "autoBench", "auto_bench", XU.e),
        ...(0, XU.E)("Tree Cutter", "treeCutter", "tree_cutter", XU.A),
        ...(0, XU.H)("Tree Cutter", "treeCutter", "tree_cutter", XU.D, XU.A),
        ...AU("Voltite Deposit", "voltiteDeposit", "voltite_deposit", [2, 6, 6]),
        ...(0, XU.E)("Volt Engine", "voltEngine", "volt_engine", XU.t),
        ...(0, XU.H)("Volt Engine", "voltEngine", "volt_engine", [2, 6, 8], XU.t),
        ...(0, XU.E)("Deep Drill", "deepDrill", "deep_drill", XU.k),
        ...(0, XU.H)("Deep Drill", "deepDrill", "deep_drill", [6, 4, 2], XU.k),
        ...(0, XU.E)("Shatter Mill", "shatterMill", "shatter_mill"),
        ...(0, XU.H)("Shatter Mill", "shatterMill", "shatter_mill", [6, 4, 2]),
        ...(0, XU.E)("Sky Tap", "skyTap", "sky_tap", XU.x),
        ...(0, XU.H)("Sky Tap", "skyTap", "sky_tap", [4, 6, 8], XU.x),
        ...(0, cU.n)("Fast Belt", "fastBelt", ["fast_belt_top", "fast_belt_slab_side", "conveyor_belt_bottom"], cU.e, 1e3 * dU.f * dU.r),
        ...vU("Charging Pad", "chargingPad", "charging_pad"),
        ...(0, XU.E)("Crystal Vat", "crystalVat", "crystal_vat"),
        ...(0, XU.H)("Crystal Vat", "crystalVat", "crystal_vat", [6, 3, 9]),
        Starframe: {
          displayName: {
            translationKey: "item:starframe"
          },
          description: {
            translationKey: "item:starframeDescription"
          },
          ttb: 1500,
          textureInfo: "starframe",
          harvestType: "rock",
          harvestLevel: 0,
          mR: [6, 6, 10],
          showInCreativeInven: !1
        },
        ...vU("Forge Hopper", "forgeHopper", "forge_hopper", "machine_side"),
        "Comet Ore": {
          displayName: {
            translationKey: "item:cometOre"
          },
          description: {
            translationKey: "item:cometOreDescription"
          },
          ttb: 5e3,
          textureInfo: "comet_ore",
          harvestType: "rock",
          harvestLevel: 3,
          drops: null,
          mR: [8, 6, 10],
          showInCreativeInven: !1
        },
        "Comet Heart": {
          displayName: {
            translationKey: "item:cometHeart"
          },
          description: {
            translationKey: "item:cometHeartDescription"
          },
          ttb: 18e3,
          textureInfo: "comet_heart",
          harvestType: "rock",
          harvestLevel: 3,
          drops: null,
          mR: [12, 10, 14],
          showInCreativeInven: !1
        },
        "_Starframe Spire": {
          displayName: {
            translationKey: "item:starframe"
          },
          description: {
            translationKey: "item:starframeDescription"
          },
          ttb: 5e11,
          textureInfo: "starframe",
          harvestType: "rock",
          drops: null,
          mR: [6, 6, 10],
          showInCreativeInven: !1
        },
        ...(0, cU.q)("Conveyor Belt", "conveyorBelt", "conveyor_belt", ["conveyor_belt_slab_side", "conveyor_belt_bottom"]),
        ...(0, cU.q)("Fast Belt", "fastBelt", "fast_belt", ["fast_belt_slab_side", "conveyor_belt_bottom"], 1e3 * dU.f * dU.r),
        ...(0, XU.E)("Recycler", "recycler", "recycler"),
        ...(0, XU.H)("Recycler", "recycler", "recycler", [3, 8, 4]),
        ...sU("Belt Lift", "beltLift", "belt_lift"),
        ...sU("Belt Drop", "beltDrop", "belt_drop"),
        ...(0, XU.E)("Crop Harvester", "cropHarvester", "crop_harvester", XU.g),
        ...(0, XU.H)("Crop Harvester", "cropHarvester", "crop_harvester", XU.e, XU.g),
        ...(0, cU.p)("Belt Tunnel", "beltTunnel"),
        "Pure Copper Ore": {
          displayName: {
            translationKey: "item:pureCopperOre"
          },
          ttb: 29700,
          textureInfo: "pure_copper_ore",
          harvestType: "rock",
          drops: "Raw Copper",
          Zh: 9,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: "Pure Copper Ore"
          },
          specialToolBonusDrops: {
            "Golem Pickaxe": EU.m
          },
          mR: [6, 6, 6],
          showInCreativeInven: !1
        },
        "Pure Voltite Ore": {
          displayName: {
            translationKey: "item:pureVoltiteOre"
          },
          ttb: 37800,
          textureInfo: "pure_voltite_ore",
          harvestType: "rock",
          harvestLevel: 3,
          drops: "Raw Voltite",
          Zh: 9,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: "Pure Voltite Ore"
          },
          specialToolBonusDrops: {
            "Golem Pickaxe": EU.m
          },
          mR: [2, 6, 6],
          showInCreativeInven: !1
        }
      }
    }

    function sU(UU, pU, aU) {
      const EU = {
        displayName: {
          translationKey: `item:${pU}`
        },
        description: {
          translationKey: `item:${pU}Description`
        },
        ttb: 600,
        textureInfo: [`${aU}_top`, `${aU}_side`, "conveyor_belt_bottom"],
        texturePerSide: [1, 1, 0, 2, 1, 1],
        harvestType: "rock",
        harvestLevel: 0,
        showInCreativeInven: !1
      };
      return {
        [UU]: EU
      }
    }

    function hU(UU, pU, aU) {
      return {
        displayName: {
          translationKey: "item:homesteadCore"
        },
        description: {
          translationKey: "item:homesteadCoreDescription"
        },
        ttb: 5e11,
        textureInfo: UU,
        texturePerSide: pU,
        harvestType: "rock",
        drops: null,
        altActionable: !0,
        mR: aU,
        showInCreativeInven: !1
      }
    }

    function DU(UU, pU, aU) {
      const EU = {
        displayName: {
          translationKey: `item:${pU}`
        },
        description: {
          translationKey: `item:${pU}Description`
        },
        ttb: 3e3,
        textureInfo: [`${aU}_side`, `${aU}_top`],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "wood",
        altActionable: !0,
        showInCreativeInven: !1
      };
      return {
        [UU]: EU
      }
    }

    function vU(UU, pU, aU) {
      const EU = {
        displayName: {
          translationKey: `item:${pU}`
        },
        description: {
          translationKey: `item:${pU}Description`
        },
        ttb: 1500,
        textureInfo: [`${aU}_top`, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : `${aU}_side`],
        texturePerSide: [1, 1, 0, 0, 1, 1],
        harvestType: "rock",
        harvestLevel: 0,
        altActionable: !0,
        showInCreativeInven: !1
      };
      return {
        [UU]: EU
      }
    }

    function AU(UU, pU, aU, EU) {
      const cU = {
        displayName: {
          translationKey: `item:${pU}`
        },
        description: {
          translationKey: `item:${pU}Description`
        },
        ttb: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 6e3,
        textureInfo: aU,
        harvestType: "rock",
        harvestLevel: 0,
        drops: null,
        showInCreativeInven: !1,
        ...EU ? {
          mR: EU
        } : {}
      };
      return {
        [UU]: cU
      }
    }
  },
  10680: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => AU,
      D: () => HU,
      E: () => TU,
      H: () => fU,
      c: () => hU,
      e: () => sU,
      g: () => nU,
      k: () => vU,
      o: () => DU,
      q: () => cU,
      t: () => KU,
      x: () => MU
    });
    var EU = aU(10635);
    const cU = [
        [1, 1, 2, 6, 0, 7],
        [0, 7, 3, 6, 1, 1],
        [1, 1, 4, 6, 7, 0],
        [7, 0, 5, 6, 1, 1]
      ],
      XU = [
        [1, 8, 2, 6, 0, 7],
        [0, 7, 3, 6, 8, 1],
        [8, 1, 4, 6, 7, 0],
        [7, 0, 5, 6, 1, 8]
      ],
      dU = [0, 0, 1, 2, 0, 0],
      HU = [9, 6, 3],
      sU = [3, 7, 9],
      hU = {
        underside: "burner_drill_bottom"
      },
      DU = {
        underside: "electric_drill_bottom"
      },
      vU = {
        underside: "deep_drill_bottom"
      },
      AU = {
        backRuns: !0
      },
      nU = {
        backRuns: !0
      },
      MU = {
        underside: "sky_tap_bottom"
      },
      KU = {
        uniform: !0
      },
      VU = {
        burner_drill_side: {
          animationInterval: 200
        },
        crusher_side: {
          animationInterval: 400,
          interpolateFrames: !1
        },
        smelter_side: {
          animationInterval: 650
        },
        press_side: {
          animationInterval: 400,
          interpolateFrames: !1
        },
        wire_mill_side: {
          animationInterval: 325
        },
        tree_cutter_back: {
          animationInterval: 325,
          interpolateFrames: !1
        },
        shatter_mill_side: {
          animationInterval: 400,
          interpolateFrames: !1
        },
        crop_harvester_side: {
          animationInterval: 400,
          interpolateFrames: !1
        },
        crop_harvester_back: {
          animationInterval: 400,
          interpolateFrames: !1
        },
        centrifuge_side: {
          animationInterval: 200
        },
        centrifuge_side_flip: {
          animationInterval: 200
        },
        synthesizer_side: {
          animationInterval: 400,
          interpolateFrames: !1
        },
        synthesizer_side_flip: {
          animationInterval: 400,
          interpolateFrames: !1
        },
        mob_farm_side: {
          animationInterval: 200
        },
        coolant_mixer_side: {
          animationInterval: 200
        },
        coolant_mixer_side_flip: {
          animationInterval: 200
        }
      };

    function bU(UU) {
      return {
        animTextures: [0, 1, 2, 3].map((pU => `${UU}_running${pU}`)),
        animationInterval: 250,
        ...VU[UU]
      }
    }

    function CU(UU, pU, aU) {
      var EU, HU;
      const sU = aU ? bU(`${UU}_side`) : `${UU}_side`,
        hU = null !== (EU = pU.underside) && void 0 !== EU ? EU : "machine_side";
      if (pU.uniform) return {
        textureInfo: [sU, `${UU}_top`, hU],
        faces: [dU, dU, dU, dU]
      };
      const DU = aU && pU.backRuns ? bU(`${UU}_back`) : `${UU}_back`,
        vU = [1, 2, 3, 4].map((pU => `${UU}_top[rot[${pU}`)),
        AU = [null !== (HU = pU.front) && void 0 !== HU ? HU : `${UU}_front`, sU, ...vU, hU, DU];
      if (pU.mirroredSides) {
        const pU = aU ? bU(`${UU}_side_flip`) : `${UU}_side_flip`;
        return {
          textureInfo: [...AU, pU],
          faces: XU
        }
      }
      return {
        textureInfo: AU,
        faces: cU
      }
    }

    function rU(UU, pU) {
      return {
        displayName: {
          translationKey: `item:${UU}`
        },
        description: {
          translationKey: `item:${UU}Description`
        },
        ttb: 1500,
        textureInfo: pU,
        harvestType: "rock",
        harvestLevel: 0,
        altActionable: !0,
        showInCreativeInven: !1
      }
    }

    function TU(UU, pU, aU) {
      let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        textureInfo: XU,
        faces: dU
      } = CU(aU, cU, !1);
      return (0, EU.Kb)(UU, {
        ...rU(pU, XU),
        rootMetaDesc: `${UU}|meta|rot1`
      }, dU)
    }

    function fU(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const {
        textureInfo: XU,
        faces: dU
      } = CU(aU, cU, !0), HU = {};
      return dU.forEach(((aU, cU) => {
        HU[`${UU}|meta|rot${cU+1}|Running`] = {
          ...rU(pU, XU),
          texturePerSide: aU,
          mR: EU
        }
      })), HU
    }
  },
  10699: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      h: () => DU,
      l: () => CU,
      m: () => AU,
      n: () => VU,
      p: () => rU,
      q: () => hp
    });
    var EU = aU(10635),
      cU = aU(10625),
      XU = aU(10627),
      dU = aU(10680),
      HU = aU(10683);
    const sU = {
      uniform: !0,
      underside: "pump_bottom"
    };

    function hU(UU) {
      return {
        front: "output",
        underside: `${UU}_bottom`,
        mirroredSides: !0,
        backRuns: !0
      }
    }
    const DU = "Fluid Pipe",
      vU = "Coolant Pipe";

    function AU(UU) {
      return UU === DU || UU === vU
    }
    const nU = "Full",
      MU = 2,
      KU = 350;

    function VU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const EU = "cryo" === UU ? vU : DU;
      return aU || 0 !== pU ? `${EU}|meta|conn|${TU(pU)}${aU?`|${nU}`:""}` : EU
    }
    const bU = "Fluid Tank",
      CU = 4;

    function rU(UU) {
      return 0 === UU ? bU : `${bU}|meta|rot1|Fill${UU}`
    }

    function TU(UU) {
      const pU = EU.i.filter(((pU, aU) => UU >> aU & 1));
      return pU.length ? pU.join("_") : "none"
    }

    function fU(UU, pU, aU, EU) {
      const cU = {
          displayName: {
            translationKey: `item:${aU}`
          },
          description: {
            translationKey: "item:fluidPipeDescription"
          },
          ttb: 600,
          harvestType: "rock",
          harvestLevel: 0,
          showInCreativeInven: !1,
          itemTexture: "fluid_pipe",
          model: "CustomModel",
          solid: !1,
          modelScale: 8,
          particlesIgnoreBlack: !0
        },
        XU = {};
      for (let dU = 0; dU < 64; dU++) {
        const aU = VU(UU, dU, pU);
        XU[aU] = {
          ...cU,
          blockModel: `${EU}_${TU(dU)}`,
          ...AU(aU) ? {
            rootMetaDesc: `${aU}|meta|conn|none`
          } : {},
          ..."cryo" === UU ? {
            drops: DU
          } : {},
          ...pU ? {
            customModelInfo: {
              textureAnimation: {
                frames: MU,
                animationInterval: KU
              }
            }
          } : {}
        }
      }
      return XU
    }
    const WU = 300;

    function qU() {
      const UU = {};
      for (let pU = 1; pU <= CU; pU++) {
        const aU = YU(`fluid_tank_fill${pU}`, 4, "_", WU),
          EU = pU === CU;
        UU[rU(pU)] = GU("fluidTank", [aU.animTextures[0], aU, ...EU ? [] : ["fluid_tank"]], {
          ...iU,
          texturePerSide: EU ? [1, 1, 1, 1, 1, 1] : [1, 1, 2, 1, 1, 1]
        })
      }
      return UU
    }
    const lU = dU.q.map((UU => UU.map((UU => 0 === UU ? 0 : 1))));
    const RU = [0, 0, 0, 0, 0, 0],
      FU = [1, 1, 1, 1, 1, 1],
      PU = ["reactor_base", "reactor_base_top"],
      IU = [0, 0, 1, 1, 0, 0],
      ZU = {
        Calm: {
          texture: "reactor_controller_green",
          ms: 800,
          light: [2, 11, 3]
        },
        Warm: {
          texture: "reactor_controller_yellow",
          ms: 800,
          light: [10, 10, 1]
        },
        Hot: {
          texture: "reactor_controller_orange",
          ms: 800,
          light: [12, 6, 1]
        },
        Alarm: {
          texture: "reactor_controller_red",
          ms: 400,
          light: [13, 1, 1]
        }
      },
      xU = "reactor_frame",
      zU = 4,
      BU = 4,
      uU = 400;

    function YU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "_running",
        EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 250;
      return {
        animTextures: Array.from({
          length: pU
        }, ((pU, EU) => `${UU}${aU}${EU}`)),
        animationInterval: EU
      }
    }

    function NU(UU, pU) {
      return [`${UU}0`, YU(UU, pU, "")]
    }

    function LU(UU) {
      return [1, 2, 3, 4].map((pU => `${UU}[rot[${pU}`))
    }

    function GU(UU, pU) {
      return {
        displayName: {
          translationKey: `item:${UU}`
        },
        description: {
          translationKey: `item:${UU}Description`
        },
        ttb: 1500,
        textureInfo: pU,
        harvestType: "rock",
        harvestLevel: 0,
        showInCreativeInven: !1,
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}
      }
    }
    const SU = {
        transTex: !0,
        soundType: {
          break: "glass",
          place: "stone"
        }
      },
      iU = {
        ...SU,
        altActionable: !0
      },
      jU = {
        ttb: 5e11,
        drops: null
      };

    function eU(UU, pU, aU, EU) {
      return {
        [UU]: pU,
        [`${UU}|meta|rot1|${aU}`]: {
          ...pU,
          ...EU
        }
      }
    }

    function QU(UU, pU, aU) {
      return (0, EU.Kb)(UU, {
        ...pU,
        rootMetaDesc: `${UU}|meta|rot1`
      }, aU)
    }

    function tU(UU, pU, aU, EU) {
      const cU = {};
      return EU.forEach(((EU, XU) => {
        cU[`${UU}|meta|rot${XU+1}|${pU}`] = {
          ...aU,
          texturePerSide: EU
        }
      })), cU
    }

    function JU(UU, pU, aU, EU) {
      const cU = {};
      for (let dU = 1; dU <= 4; dU++) cU[`${UU}|meta|rot${dU}|${aU}`] = {
        ...(0, XU.k)(pU, EU),
        texturePerSide: XU.e,
        surfaceVelocity: (0, XU.s)(dU, XU.h),
        drops: UU
      };
      return cU
    }

    function yU() {
      const UU = "Reactor Controller",
        pU = [RU, RU, RU, RU],
        aU = (UU, pU) => GU("reactorFrame", [UU], {
          drops: "Reactor Frame",
          ...pU ? {
            mR: pU
          } : {}
        });
      let EU = QU(UU, aU(xU), pU);
      for (const [cU, XU] of Object.entries(ZU)) {
        const dU = {
          animTextures: [`${XU.texture}0`, `${XU.texture}1`],
          animationInterval: XU.ms
        };
        EU = {
          ...EU,
          ...tU(UU, cU, aU(dU, XU.light), pU)
        }
      }
      return EU
    }

    function kU() {
      const UU = "Battery Controller",
        pU = GU("batteryController", ["battery_controller_front", "battery_casing"], {
          altActionable: !0
        }),
        aU = GU("batteryController", [YU("battery_controller_front"), "battery_casing"], {
          altActionable: !0,
          mR: dU.e
        });
      return {
        ...QU(UU, pU, lU),
        ...tU(UU, "Running", aU, lU)
      }
    }
    const oU = "collider_side_off",
      gU = 16,
      mU = 200,
      wU = [...LU("collider_top"), "collider_bottom"],
      OU = "collider_top[rot[1",
      Up = [0, 0, 1, 2, 0, 0];

    function pp(UU) {
      return UU ? YU("collider_side", gU, "_running", mU) : oU
    }

    function ap(UU) {
      const pU = pp(UU);
      return ["output", pU, ...wU, pU]
    }

    function Ep(UU) {
      return UU ? {
        textureInfo: [oU, pp(!0), OU, "collider_bottom"],
        texturePerSide: [1, 1, 2, 3, 1, 1]
      } : {
        textureInfo: [oU, OU, "collider_bottom"],
        texturePerSide: Up
      }
    }

    function cp() {
      const UU = Ep(!1),
        pU = [UU.texturePerSide, UU.texturePerSide, UU.texturePerSide, UU.texturePerSide];
      return {
        ...QU("Collider", GU("collider", ap(!1), {
          altActionable: !0,
          drops: null
        }), dU.q),
        ...QU("_Collider Focus", GU("collider", UU.textureInfo, {
          altActionable: !0,
          drops: null
        }), pU),
        ...QU("_Collider Output", GU("collider", UU.textureInfo, {
          altActionable: !0,
          drops: null
        }), pU)
      }
    }
    const Xp = ["laser_front", "laser_side", ...Array(4).fill("laser_side"), "laser_side", "laser_back"];

    function dp() {
      const {
        textureInfo: UU,
        texturePerSide: pU
      } = Ep(!0);
      return tU("_Collider Focus", "Running", GU("collider", UU, {
        altActionable: !0,
        drops: null,
        mR: [8, 3, 8]
      }), [pU, pU, pU, pU])
    }

    function Hp() {
      const UU = "wireless_terminal_top[rot[1";
      return QU("Wireless Terminal", GU("wirelessTerminal", ["wireless_terminal_front", UU, ...LU("wireless_terminal_top"), "wireless_terminal_bottom", UU], {
        altActionable: !0,
        mR: [2, 6, 3]
      }), dU.q)
    }

    function sp(UU, pU, aU) {
      return GU(UU, pU, {
        ttb: aU,
        harvestLevel: 3,
        drops: null,
        mR: [6, 10, 2]
      })
    }

    function hp() {
      return {
        "Uranium Ore": GU("uraniumOre", "uranium_ore", {
          ttb: 5400,
          harvestLevel: 3,
          drops: "Raw Uranium",
          mR: [5, 8, 1]
        }),
        ...(0, cU.c)("Uranium Deposit", "uraniumDeposit", "uranium_deposit", [5, 8, 1], 36e3),
        "Sky Spring": {
          ...(0, cU.c)("Sky Spring", "skySpring", "stone")["Sky Spring"],
          textureInfo: [{
            animTextures: ["sky_spring0", "sky_spring1", "sky_spring2", "sky_spring3"],
            animationInterval: 800
          }, "stone"],
          texturePerSide: [1, 1, 0, 1, 1, 1]
        },
        ...(0, cU.k)("Atomic Bench", "atomicBench", "atomic_bench"),
        ...vp((0, dU.E)("Pump", "pump", "pump", sU)),
        ...vp((0, dU.H)("Pump", "pump", "pump", dU.e, sU)),
        ...(0, dU.E)("Condenser", "condenser", "condenser", hU("condenser")),
        ...(0, dU.H)("Condenser", "condenser", "condenser", dU.e, hU("condenser")),
        ...(0, dU.E)("Centrifuge", "centrifuge", "centrifuge", hU("centrifuge")),
        ...(0, dU.H)("Centrifuge", "centrifuge", "centrifuge", [6, 9, 2], hU("centrifuge")),
        ...(0, dU.E)("Synthesizer", "synthesizer", "synthesizer", hU("synthesizer")),
        ...(0, dU.H)("Synthesizer", "synthesizer", "synthesizer", [3, 8, 3], hU("synthesizer")),
        ...(0, dU.E)("Mob Farm", "mobFarm", "mob_farm"),
        ...(0, dU.H)("Mob Farm", "mobFarm", "mob_farm", dU.D),
        "Fluid Tank": GU("fluidTank", "fluid_tank", iU),
        ...yU(),
        "Reactor Frame": GU("reactorFrame", "reactor_frame"),
        "Reactor Casing": GU("reactorCasing", "reactor_casing"),
        "Reactor Glass": GU("reactorGlass", "reactor_glass", SU),
        ...eU("Reactor Port", GU("reactorPort", "fuel_port"), "Water", {
          textureInfo: "water_port"
        }),
        "Reactor Port|meta|rot1|Waste": GU("reactorPort", "output"),
        ...eU("Fuel Rod", GU("fuelRod", "fuel_rod0"), "Running", {
          textureInfo: NU("fuel_rod", zU),
          texturePerSide: FU,
          mR: [5, 9, 2]
        }),
        "Graphite Block": GU("graphiteBlock", "graphite_block"),
        ...eU("Coolant Channel", GU("coolantChannel", "coolant_channel0"), "Running", {
          textureInfo: NU("coolant_channel", BU),
          texturePerSide: FU
        }),
        "Reactor Slag": GU("reactorSlag", "reactor_slag", {
          drops: null,
          mR: [3, 5, 1]
        }),
        "Atomic Bomb": Dp("atomicBomb", "atomic_bomb"),
        ...kU(),
        "Battery Casing": GU("batteryCasing", "battery_casing"),
        ...eU("Battery Cell", GU("batteryCell", ["battery_cell", "battery_cell_top", "battery_cell_bottom"], {
          texturePerSide: [0, 0, 1, 2, 0, 0]
        }), "Running", {
          textureInfo: ["battery_cell", YU("battery_cell", 4, "_running", uU), "battery_cell_top", "battery_cell_bottom"],
          texturePerSide: [1, 1, 2, 3, 1, 1],
          mR: dU.e
        }),
        ...cp(),
        ...QU("Laser", GU("laser", Xp, {
          altActionable: !0
        }), dU.q),
        ...Hp(),
        ...(0, cU.e)("Dense Silo", "denseSilo", "dense_silo"),
        ...(0, XU.n)("Express Belt", "expressBelt", ["express_belt_top", "express_belt_slab_side", "conveyor_belt_bottom"], XU.e, 1e3 * HU.f * HU.o),
        ...(0, XU.q)("Express Belt", "expressBelt", "express_belt", ["express_belt_slab_side", "conveyor_belt_bottom"], 1e3 * HU.f * HU.o),
        ...(0, XU.n)("Fast Loader", "fastLoader", ["fast_loader_top", "fast_belt_slab_side", "conveyor_belt_bottom", "fast_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
        ...JU("Splitter", "splitter", "leftFront", ["splitter_top_left_front", "splitter_slab_side", "conveyor_belt_bottom"]),
        ...JU("Splitter", "splitter", "frontRight", ["splitter_top_front_right", "splitter_slab_side", "conveyor_belt_bottom"]),
        ...JU("Sorting Gate", "sortingGate", "right", ["sorting_gate_top_right", "sorting_gate_slab_side", "conveyor_belt_bottom"]),
        "Uranium Glass": GU("uraniumGlass", "uranium_glass", {
          ...SU,
          harvestType: "wood",
          ttb: 450,
          mR: [4, 7, 1]
        }),
        "Glow Lamp": GU("glowLamp", "glow_lamp", {
          harvestType: "wood",
          ttb: 450,
          mR: [8, 12, 13]
        }),
        "_Jetpack Back": GU("jetChestplate", "jetpack_back", jU),
        "_Atomic Spire": GU("atomicSpire", "atomic_spire", {
          ...jU,
          mR: [5, 9, 2]
        }),
        "Isotope Comet Ore": sp("isotopeCometOre", "isotope_comet_ore", 5e3),
        "Isotope Comet Heart": sp("isotopeCometHeart", "isotope_comet_heart", 18e3),
        ...tU("Laser", "Running", GU("laser", Xp, {
          altActionable: !0,
          mR: [9, 3, 9]
        }), dU.q),
        ...dp(),
        ...fU("water", !1, "fluidPipe", "baf2_fluid_pipe"),
        ...(0, dU.E)("Coolant Mixer", "coolantMixer", "coolant_mixer", hU("coolant_mixer")),
        ...(0, dU.H)("Coolant Mixer", "coolantMixer", "coolant_mixer", dU.e, hU("coolant_mixer")),
        ...fU("cryo", !1, "fluidPipe", "baf2_fluid_pipe"),
        ...qU(),
        ...fU("water", !0, "waterPipe", "baf2_water_pipe"),
        ...fU("cryo", !0, "coolantPipe", "baf2_coolant_pipe"),
        "Reactor Frame|meta|rot1|Formed": GU("reactorFrame", PU, {
          texturePerSide: IU
        }),
        "Reactor Glass|meta|rot1|Formed": GU("reactorGlass", PU, {
          texturePerSide: IU,
          soundType: SU.soundType
        }),
        "Reactor Port|meta|rot1|Formed": GU("reactorPort", "fuel_port"),
        "Reactor Port|meta|rot1|Formed|Water": GU("reactorPort", "water_port"),
        "Reactor Port|meta|rot1|Formed|Waste": GU("reactorPort", "output"),
        ...tU("Collider", "Running", GU("collider", ap(!0), {
          altActionable: !0,
          drops: null,
          mR: [8, 3, 8]
        }), dU.q),
        Scaffolding: GU("scaffolding", "scaffolding", {
          transTex: !0,
          ttb: 300,
          solid: !1,
          climbableInside: {
            upForceScalar: 1.05
          }
        }),
        ...(0, EU.Gb)("Nova Trophy", {
          displayName: {
            translationKey: "item:novaTrophy"
          },
          description: {
            translationKey: "item:novaTrophyDescription"
          },
          ttb: 2e3,
          harvestType: "rock",
          showInCreativeInven: !1,
          model: "rotatable",
          itemTexture: "nova_trophy",
          rootMetaDesc: "Nova Trophy|meta|rot1",
          modelScale: 8,
          customModelInfo: {
            yOffset: -.5
          },
          blockModel: "Nova Trophy",
          mR: [4, 10, 5]
        }),
        "Uranium Block": GU("uraniumBlock", "uranium_block", {
          ttb: 3e3,
          mR: [5, 9, 2]
        }),
        "Pure Uranium Ore": GU("pureUraniumOre", "pure_uranium_ore", {
          ttb: 48600,
          harvestLevel: 3,
          drops: "Raw Uranium",
          Zh: 9,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: "Pure Uranium Ore"
          },
          mR: [6, 10, 2]
        }),
        "Copper Block": GU("copperBlock", "copper_block", {
          ttb: 3e3
        }),
        "Voltite Block": GU("voltiteBlock", "voltite_block", {
          ttb: 3e3,
          mR: [2, 6, 6]
        }),
        "Nova Bomb": Dp("novaBomb", "nova_bomb")
      }
    }

    function Dp(UU, pU) {
      return GU(UU, [`${pU}_side`, `${pU}_top`], {
        ttb: 50,
        texturePerSide: [0, 0, 1, 0, 0, 0],
        harvestType: "cuttable"
      })
    }

    function vp(UU) {
      for (const pU of Object.values(UU)) pU.drops = "Condenser";
      return UU
    }
  },
  10648: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => MU,
      c: () => bU,
      f: () => HU,
      j: () => dU,
      l: () => sU,
      p: () => CU,
      q: () => KU,
      r: () => VU
    });
    var EU = aU(10654);
    const cU = {
        root: "Noticeboard",
        blockModelPrefix: "noticeboard_wall",
        faceOffset: -.25
      },
      XU = {
        root: "Standing Noticeboard",
        blockModelPrefix: "noticeboard_standing",
        faceOffset: .125
      },
      dU = [cU, XU],
      HU = dU.map((UU => {
        let {
          root: pU
        } = UU;
        return pU
      })),
      sU = cU.root,
      hU = ["l", "r", "u", "d"],
      [DU, vU, AU, nU] = hU.map(((UU, pU) => 1 << pU)),
      MU = Array.from({
        length: 1 << hU.length
      }, ((UU, pU) => pU)),
      KU = {
        0: "_single",
        [DU]: "_horizontal_right",
        [vU]: "_horizontal_left",
        [DU | vU]: "_horizontal",
        [AU]: "_vertical_bottom",
        [nU]: "_vertical_top",
        [AU | nU]: "_vertical",
        [vU | nU]: "_top_left",
        [DU | nU]: "_top_right",
        [vU | AU]: "_bottom_left",
        [DU | AU]: "_bottom_right",
        [DU | vU | nU]: "_top",
        [DU | vU | AU]: "_bottom",
        [vU | AU | nU]: "_left",
        [DU | AU | nU]: "_right",
        [DU | vU | AU | nU]: ""
      },
      VU = (Object.fromEntries(Object.entries(EU.c).map((UU => {
        let [pU, [aU, EU]] = UU;
        return [pU, [-EU, aU]]
      }))), Object.fromEntries(Object.entries(EU.c).map((UU => {
        let [pU, [aU, EU]] = UU;
        return [pU, [
          [aU, 0, EU],
          [-aU, 0, -EU],
          [0, 1, 0],
          [0, -1, 0]
        ]]
      }))));

    function bU(UU, pU, aU) {
      const EU = hU.filter(((UU, pU) => aU & 1 << pU)).join("");
      return "" === EU ? 1 === pU ? UU : `${UU}|meta|rot${pU}` : `${UU}|meta|rot${pU}|${EU}`
    }

    function CU(UU) {
      var pU;
      const aU = null !== (pU = UU.split("|")[2]) && void 0 !== pU ? pU : "";
      let EU = 0;
      return hU.forEach(((UU, pU) => {
        aU.includes(UU) && (EU |= 1 << pU)
      })), EU
    }
  },
  10666: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      f: () => HU,
      i: () => sU,
      m: () => vU,
      n: () => cU,
      p: () => KU,
      q: () => VU,
      t: () => dU
    });
    var EU = aU(10616);
    const cU = [{
        letter: "n",
        name: "North",
        dx: 0,
        dz: -1
      }, {
        letter: "e",
        name: "East",
        dx: 1,
        dz: 0
      }, {
        letter: "s",
        name: "South",
        dx: 0,
        dz: 1
      }, {
        letter: "w",
        name: "West",
        dx: -1,
        dz: 0
      }],
      XU = 56 == aU.j ? ["fence"] : null;

    function dU(UU) {
      return XU.includes(UU.model)
    }
    const HU = Array.from({
        length: 1 << cU.length
      }, ((UU, pU) => pU)),
      sU = 1 << cU.length,
      hU = "Stacked";

    function DU(UU) {
      return cU.filter(((pU, aU) => UU & 1 << aU)).map((UU => {
        let {
          letter: pU
        } = UU;
        return pU
      })).join("")
    }

    function vU(UU, pU) {
      const aU = [DU(pU), pU & sU ? hU : ""].filter(Boolean);
      return aU.length ? `${UU}|meta|${aU.join("|")}` : UU
    }

    function AU(UU) {
      let [pU, aU, EU, cU, XU, dU] = UU;
      return [8 - dU, aU, pU, 8 - EU, XU, cU]
    }

    function nU(UU, pU) {
      let {
        post: aU,
        northArm: EU
      } = UU;
      const XU = [aU];
      let dU = EU;
      return cU.forEach(((UU, aU) => {
        pU & 1 << aU && XU.push(dU), dU = AU(dU)
      })), XU
    }

    function MU(UU) {
      return HU.map((pU => (0, EU.e)(nU(UU, pU).map((UU => {
        let [pU, aU, EU, cU, XU, dU] = UU;
        return [
          [pU, aU, EU],
          [cU, XU, dU]
        ]
      })))))
    }
    const KU = MU({
        post: [3, 0, 3, 5, 8, 5],
        northArm: [3, 0, 0, 5, 8, 3]
      }),
      VU = MU({
        post: [3, 0, 3, 5, 4, 5],
        northArm: [3, 0, 0, 5, 4, 3]
      })
  },
  10677: (UU, pU, aU) => {
    if (aU.d(pU, {
        e: () => dU,
        f: () => HU,
        g: () => XU,
        i: () => hU,
        j: () => cU,
        n: () => sU
      }), 56 == aU.j) var EU = aU(10654);
    const cU = "Chest",
      XU = ["left", "right"];

    function dU(UU, pU, aU) {
      return `${UU}|meta|rot${pU}|${aU}`
    }

    function HU(UU, pU) {
      var aU;
      return UU !== cU ? null : null !== (aU = XU.find((UU => pU.endsWith(`|${UU}`)))) && void 0 !== aU ? aU : null
    }
    const sU = {
      left: "right",
      right: "left"
    };

    function hU(UU, pU) {
      const [aU, cU] = EU.c[UU];
      return "left" === pU ? [-aU, -cU] : [aU, cU]
    }
  },
  10673: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      i: () => AU,
      m: () => nU,
      p: () => HU,
      q: () => vU,
      r: () => dU
    });
    var EU = aU(10639);
    const cU = "fenceGate";

    function XU(UU) {
      return (null === UU || void 0 === UU ? void 0 : UU.model) === cU
    }

    function dU(UU) {
      return XU(UU) && void 0 !== UU.attachedTop
    }

    function HU(UU) {
      return UU % 2 === 1
    }

    function sU(UU, pU) {
      return pU ? [
        [0, 0, 0, 1, UU, 5],
        [7, 0, 0, 8, UU, 5]
      ] : [
        [0, 0, 3, 8, UU, 5]
      ]
    }

    function hU(UU, pU, aU) {
      return (0, EU.o)(sU(UU ? 4 : 8, aU), pU - 1)
    }
    const DU = new Map;

    function vU(UU, pU, aU) {
      const cU = `${UU}|${pU}|${aU}`;
      return DU.has(cU) || DU.set(cU, (0, EU.b)(hU(UU, pU, aU))), DU.get(cU)
    }
    const AU = [1, 2, 3, 4].flatMap((UU => [!1, !0].map((pU => ({
      rot: UU,
      open: pU
    })))));

    function nU(UU, pU, aU) {
      return 1 !== pU || aU ? `${UU}|meta|rot${pU}|${aU?"open":"closed"}` : UU
    }
  },
  10706: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU,
      e: () => cU,
      h: () => sU,
      j: () => HU,
      k: () => dU,
      o: () => XU,
      q: () => bU,
      t: () => VU,
      u: () => MU
    });
    const EU = !1,
      cU = !1,
      XU = [{
        kind: "placedWater",
        source: "Placed Water",
        family: "water",
        reach: 8,
        still: "Water"
      }, {
        kind: "placedLava",
        source: "Placed Lava",
        family: "lava",
        reach: 4,
        still: "Lava"
      }, {
        kind: "bX",
        source: "River Water",
        family: "water",
        reach: 4,
        still: "Water"
      }];

    function dU(UU, pU) {
      return `${UU}|Flow${pU}`
    }

    function HU(UU, pU) {
      const aU = [];
      for (let EU = 1; EU <= pU; EU++) aU.push(dU(UU, EU));
      return aU
    }

    function sU(UU) {
      return `${UU}|Falling`
    }
    const hU = [.42, .56, .86, .9],
      DU = [.5, .5, .8, .9],
      vU = ["bX"],
      AU = [.26, .45, .86, .8];

    function nU() {
      return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU) ? {
        colour: [...AU],
        animTextures: Array.from({
          length: 8
        }, ((UU, pU) => `water_v2_${pU}`)),
        animationInterval: 300
      } : {
        colour: [...hU],
        animTextures: ["flowing_water0", "flowing_water1", "flowing_water2", "flowing_water3", "flowing_water4", "flowing_water5", "flowing_water6", "flowing_water7"],
        animationInterval: 300
      }
    }

    function MU() {
      return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EU) ? nU(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU) : [...DU]
    }

    function KU(UU) {
      return {
        textureInfo: "water" === UU ? MU() : {
          colour: [.95, .4, .05, .95],
          animTextures: ["lava0", "lava1", "lava2", "lava3", "lava4", "lava5", "lava6", "lava7"],
          animationInterval: 800
        },
        YA: !0,
        drops: null,
        harvestType: "rock",
        ..."lava" === UU ? {
          mR: [14, 8, 2]
        } : {}
      }
    }

    function VU() {
      const UU = {},
        pU = XU.filter((UU => {
          let {
            kind: pU
          } = UU;
          return !vU.includes(pU)
        }));
      for (const aU of pU) CU(UU, aU);
      for (const aU of pU) rU(UU, aU);
      return UU
    }

    function bU() {
      const UU = {};
      for (const pU of XU) vU.includes(pU.kind) && (CU(UU, pU), rU(UU, pU));
      return UU
    }

    function CU(UU, pU) {
      let {
        source: aU,
        kind: EU,
        family: cU
      } = pU;
      UU[aU] = {
        displayName: {
          translationKey: `item:${EU}`
        },
        ...KU(cU)
      }
    }

    function rU(UU, pU) {
      let {
        source: aU,
        family: EU,
        reach: cU
      } = pU;
      for (const XU of HU(aU, cU)) UU[XU] = {
        ...KU(EU),
        canBePlacedOver: !0
      };
      UU[sU(aU)] = {
        ...KU(EU),
        canBePlacedOver: !0
      }
    }
  },
  10736: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU,
      e: () => cU,
      g: () => dU
    });
    const EU = 6e3,
      cU = [8, 5, 2],
      XU = "Furnace";
    const dU = [1, 2, 3, 4].map((function(UU) {
      return `${XU}|meta|rot${UU}|Lit`
    }));
    new Set(dU)
  },
  10728: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => fU,
      i: () => IU,
      m: () => rU,
      n: () => bU,
      o: () => TU,
      p: () => qU,
      t: () => RU,
      x: () => vU,
      z: () => FU
    });
    var EU = aU(10635),
      cU = aU(153);
    const XU = ["Green", "White", "Light Gray", "Gray", "Black", "Brown", "Red", "Orange", "Yellow", "Lime", "Cyan", "Light Blue", "Blue", "Purple", "Magenta", "Pink"];

    function dU(UU) {
      return `${UU} One Way Glass`
    }
    var HU = aU(10713);
    const sU = [
        [1, 1, 1, 1, 0, 1],
        [0, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 0],
        [1, 0, 1, 1, 1, 1]
      ],
      hU = [1, 1, 0, 1, 1, 1],
      DU = [1, 1, 1, 0, 1, 1];
    Math.sin(Math.PI / 3);

    function vU(UU) {
      return `${AU(UU)}|single`
    }

    function AU(UU) {
      return UU.includes("|meta|") ? UU : `${UU}|meta|rot1`
    }

    function nU(UU, pU) {
      return `${UU}|meta|rot1|${pU?"Up":"Down"}`
    }

    function MU(UU, pU, aU, EU) {
      return {
        displayName: {
          translationKey: `item:${aU}`
        },
        description: {
          translationKey: `item:${EU}`
        },
        ttb: 450,
        textureInfo: pU,
        transTex: !0,
        connectedTexture: !0,
        unjoinedTextures: [1],
        rotationsShareMaterials: !0,
        harvestType: "wood",
        soundType: {
          break: "glass",
          place: "stone"
        },
        rootMetaDesc: `${UU}|meta|rot1`
      }
    }

    function KU(UU, pU) {
      const aU = {
        ...pU
      };
      return delete aU.rootMetaDesc, {
        [nU(UU, !0)]: {
          ...aU,
          texturePerSide: hU
        },
        [nU(UU, !1)]: {
          ...aU,
          texturePerSide: DU
        }
      }
    }

    function VU(UU, pU) {
      const aU = {};
      for (const [EU, cU] of Object.entries(pU)) {
        const pU = {
          ...cU,
          materialOwner: vU(UU)
        };
        delete pU.connectedTexture, delete pU.unjoinedTextures, delete pU.rotationsShareMaterials, delete pU.rootMetaDesc, aU[vU(EU)] = pU
      }
      return aU
    }

    function bU() {
      const UU = VU("One Way Glass", {
        ...rU(),
        ...TU()
      });
      for (const pU of XU) Object.assign(UU, VU(dU(pU), WU(pU)));
      return UU
    }
    const CU = MU("One Way Glass", ["one_way_glass_clear", "one_way_glass"], "oneWayGlass", "oneWayGlassDescription");

    function rU() {
      return (0, EU.Kb)("One Way Glass", CU, sU)
    }

    function TU() {
      return KU("One Way Glass", CU)
    }

    function fU() {
      const UU = {};
      for (const pU of XU) Object.assign(UU, WU(pU));
      return UU
    }

    function WU(UU) {
      const pU = (0, cU.Gd)(UU),
        aU = dU(UU),
        XU = MU(aU, [`glass_${pU}`, `one_way_glass_${pU}`], `${(0,cU.Ed)(UU)}OneWayGlass`, "colouredOneWayGlassDescription");
      return {
        ...(0, EU.Kb)(aU, XU, sU),
        ...KU(aU, XU)
      }
    }

    function qU(UU) {
      const pU = UU.indexOf(0);
      if (pU < 0) throw new Error("A one-way glass facing needs a clear face");
      return 3 << 2 * (pU >> 1)
    }

    function lU(UU) {
      return HU.d.map(((UU, pU) => pU)).filter((pU => 0 === (UU >> pU & 1)))
    }

    function RU(UU, pU) {
      return lU(UU).reduce(((UU, aU, EU) => pU >> EU & 1 ? UU | 1 << aU : UU), UU)
    }

    function FU(UU, pU, aU) {
      if ((pU & aU) !== aU || pU > 63 || pU < 0) throw new Error(`One-way glass joins ${pU} drop its fixed joins ${aU}`);
      if (63 === pU) return UU;
      if (pU === aU) return vU(UU);
      const EU = lU(aU).filter((UU => pU >> UU & 1)).map((UU => HU.d[UU]));
      return `${AU(UU)}|conn|${EU.join("_")}`
    }

    function PU(UU) {
      const pU = {};
      for (const [aU, EU] of Object.entries(UU)) {
        const UU = qU(EU.texturePerSide),
          cU = {
            ...EU
          };
        delete cU.rootMetaDesc;
        for (let EU = 1; EU < 15; EU++) pU[FU(aU, RU(UU, EU), UU)] = {
          ...cU
        }
      }
      return pU
    }

    function IU() {
      const UU = PU({
        ...rU(),
        ...TU()
      });
      for (const pU of XU) Object.assign(UU, PU(WU(pU)));
      return UU
    }
  },
  10639: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      e: () => LU,
      i: () => MU,
      l: () => CU,
      o: () => dU
    });
    var EU = aU(10616),
      cU = aU(10663),
      XU = aU(10648);

    function dU(UU, pU) {
      let aU = [...UU];
      for (let EU = 0; EU < pU; EU++) aU = aU.map((UU => {
        let [pU, aU, EU, cU, XU, dU] = UU;
        return [EU, aU, 8 - cU, dU, XU, 8 - pU]
      }));
      return aU
    }

    function HU(UU) {
      return (0, EU.e)(UU.map((UU => {
        let [pU, aU, EU, cU, XU, dU] = UU;
        return [
          [pU, aU, EU],
          [cU, XU, dU]
        ]
      })))
    }

    function sU() {
      for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
      return [0, 1, 2, 3].map((UU => HU(dU(pU, UU))))
    }

    function hU(UU) {
      return UU.map((UU => {
        let [pU, aU, EU, cU, XU, dU] = UU;
        return [pU, 8 - XU, EU, cU, 8 - aU, dU]
      }))
    }
    const DU = [0, 0, 0, 8, 4, 8],
      vU = [0, 4, 0, 8, 8, 4],
      AU = [DU, vU],
      nU = hU(AU),
      MU = {
        bot: sU(...AU),
        top: sU(...nU)
      };

    function KU(UU) {
      return Object.fromEntries(cU.k.map((pU => [pU, UU(pU)])))
    }
    const VU = {
        innerLeft: [DU, vU, [4, 4, 4, 8, 8, 8]],
        innerRight: [DU, vU, [0, 4, 4, 4, 8, 8]],
        outerLeft: [DU, [4, 4, 0, 8, 8, 4]],
        outerRight: [DU, [0, 4, 0, 4, 8, 4]]
      },
      bU = KU((UU => hU(VU[UU]))),
      CU = {
        bot: KU((UU => sU(...VU[UU]))),
        top: KU((UU => sU(...bU[UU])))
      },
      rU = sU([0, 0, 0, 8, 8, 1]),
      TU = sU([0, 0, 0, 8, 1, 8]),
      fU = sU([0, 0, 0, 8, 6, 8]),
      WU = sU([0, 0, 0, 8, 3, 8]),
      qU = sU([0, 0, 3, 8, 8, 6]),
      lU = sU([0, 0, 0, 8, 8, 2]),
      RU = sU([0, 0, 2, 8, 8, 3]),
      FU = sU([1, 0, 0, 7, 8, 6]),
      PU = sU([0, 0, 0, 8, 8, 2]),
      IU = sU([0, 0, 3, 8, 8, 5]),
      ZU = sU([0, 0, 6, 8, 8, 8]),
      xU = sU([3, 0, 3, 5, 8, 5]),
      zU = [0, 0, 0, 8, 6, 8],
      BU = sU(zU),
      uU = sU(zU, [0, 6, 7, 8, 7, 8]),
      YU = sU(zU, [0, 6, 0, 8, 8, 1]),
      NU = {
        "Dangling Rope": sU([3, 0, 3, 5, 8, 5]),
        "Dangling Vine": sU([2, 0, 2, 6, 8, 6]),
        Vines: rU,
        Board: rU,
        "Slime Trail": TU,
        "Wood Spikes": fU,
        "Stone Spikes": fU,
        "Iron Spikes": fU,
        "Gold Spikes": fU,
        "Diamond Spikes": fU,
        "Kill Spikes": fU,
        "Landing Pad": WU,
        "Weak Jump Pad": WU,
        "Jump Pad": WU,
        "Strong Jump Pad": WU,
        "Super Jump Pad": WU,
        "Slicing Board": sU([1, 0, 1, 7, 2, 7]),
        Football: sU([2, 0, 2, 6, 4, 6]),
        "Coloured Wheel": sU([0, 0, 3, 8, 8, 5]),
        Lantern: sU([1, 0, 1, 7, 8, 7])
      };

    function LU(UU, pU) {
      var aU, EU, cU, dU;
      let HU = NU[UU.meta.rootName];
      const sU = null !== (aU = null !== (EU = UU.blockModel) && void 0 !== EU ? EU : pU.blockModel) && void 0 !== aU ? aU : "";
      "noticeboard_standing_leg" === sU ? HU = xU : sU.startsWith("noticeboard_standing") ? HU = IU : sU.startsWith("noticeboard_wall") ? HU = ZU : UU.meta.rootName.endsWith(" Directional Arrow") ? HU = TU : UU.meta.rootName.endsWith(" Ladder") ? HU = PU : UU.meta.rootName.endsWith(" Strongbed Head") ? HU = YU : UU.meta.rootName.endsWith(" Strongbed") ? HU = uU : / Bed(?: Head)?$/.test(UU.meta.rootName) ? HU = BU : /^_(Sheep|Cow|Pig|Horse|Wolf|Deer|Wildcat|Camel) Painting /.test(sU) ? HU = rU : / Banner(?: Flag)?(?: Hanging)?$/.test(sU) ? HU = sU.endsWith(" Flag Hanging") ? RU : sU.endsWith(" Hanging") ? lU : qU : "lantern_wall" === sU && (HU = FU);
      const hU = XU.f.includes(UU.meta.rootName) ? 2 : 0;
      return null === (cU = HU) || void 0 === cU ? void 0 : cU[((null !== (dU = UU.meta.rot) && void 0 !== dU ? dU : 1) - 1 + hU) % 4]
    }
  },
  10663: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU,
      d: () => XU,
      g: () => dU,
      h: () => hU,
      k: () => cU,
      o: () => sU
    });
    let EU = function(UU) {
      return UU[UU.bot = 0] = "bot", UU[UU.top = 1] = "top", UU[UU.side = 2] = "side", UU
    }({});
    const cU = ["innerLeft", "innerRight", "outerLeft", "outerRight"];
    class XU {
      constructor(UU, pU, aU, EU) {
        this.rootName = UU, this.rootId = pU, this.metaStr = aU, this.variant = void 0, this.variant = EU, Object.freeze(this)
      }
      get rot() {
        return this.variant.rot
      }
      get open() {
        return this.variant.open
      }
      get halfblockPlacement() {
        return this.variant.halfblockPlacement
      }
      get fp() {
        return this.variant.fp
      }
      get treeBase() {
        return this.variant.treeBase
      }
      get treeCanopy() {
        return this.variant.treeCanopy
      }
      get books() {
        return this.variant.books
      }
      get freshlyGrown() {
        return this.variant.freshlyGrown
      }
      get roots() {
        return this.variant.roots
      }
      get lava() {
        return this.variant.lava
      }
      get top() {
        return this.variant.top
      }
      get grassRoots() {
        return this.variant.grassRoots
      }
      get breaking() {
        return this.variant.breaking
      }
      get flashing() {
        return this.variant.flashing
      }
      get stairsCorner() {
        return this.variant.stairsCorner
      }
      get charging() {
        return this.variant.charging
      }
      get direction() {
        return this.variant.direction
      }
      get requiresAmmo() {
        return this.variant.requiresAmmo
      }
      get woodType() {
        return this.variant.woodType
      }
      get caughtMobType() {
        return this.variant.caughtMobType
      }
      toJSON() {
        return {
          rootName: this.rootName,
          rootId: this.rootId,
          metaStr: this.metaStr,
          ...this.variant
        }
      }
    }
    new Set(["rot", "halfblockPlacement", "stairsCorner"]);

    function dU(UU, pU) {
      pU.meta = hU(pU.name, pU.id, (pU => UU[pU].id), pU.rootMetaDesc)
    }
    const HU = new Map;

    function sU(UU) {
      var pU;
      const aU = HU.get(UU);
      if (void 0 !== aU) return aU;
      const XU = UU.includes("rot") ? parseInt(UU.split("rot")[1][0]) : null;
      let dU = !!UU.includes("open") || null;
      UU.includes("closed") && (dU = !1);
      let sU = UU.includes("bot") ? EU.bot : null;
      UU.includes("top") ? sU = EU.top : UU.includes("side") && (sU = EU.side);
      const hU = !!UU.includes("Growing") || null,
        DU = !!UU.includes("TreeBase") || null,
        vU = !!UU.includes("TreeCanopy") || null,
        AU = UU.includes("books") ? parseInt(UU.split("books")[1][0]) : null,
        nU = !!UU.includes("FreshlyGrown") || null,
        MU = !(!UU.includes("Roots") || UU.includes("GrassRoots")) || null,
        KU = !!UU.includes("Lava") || null,
        VU = !("Top" !== UU && !UU.includes("|Top") && !UU.startsWith("Top|")) || null,
        bU = !!UU.includes("GrassRoots") || null,
        CU = !!UU.includes("Breaking") || null,
        rU = !!UU.includes("Flashing") || null,
        TU = null !== (pU = cU.find((pU => UU.endsWith(`|${pU}`)))) && void 0 !== pU ? pU : null,
        fU = UU.includes("charging") ? parseInt(UU.split("charging")[1][0]) : null,
        WU = UU.includes("dir") ? parseInt(UU.split("dir")[1][0]) : null,
        qU = !!UU.includes("RequiresAmmo") || null,
        lU = DU ? UU.split("|")[1] : null,
        RU = Object.freeze({
          rot: XU,
          open: dU,
          halfblockPlacement: sU,
          fp: hU,
          treeBase: DU,
          treeCanopy: vU,
          books: AU,
          freshlyGrown: nU,
          roots: MU,
          lava: KU,
          top: VU,
          grassRoots: bU,
          breaking: CU,
          flashing: rU,
          stairsCorner: TU,
          charging: fU,
          direction: WU,
          requiresAmmo: qU,
          woodType: lU,
          caughtMobType: null
        });
      return HU.set(UU, RU), RU
    }
    Object.keys(sU(""));

    function hU(UU, pU, aU, EU) {
      const cU = null !== EU && void 0 !== EU ? EU : UU,
        [dU, ...HU] = cU.split("|"),
        hU = HU.join("|");
      if (cU.startsWith("Caught Mob")) {
        const UU = cU.split(" ")[2].replaceAll("_", " ");
        return new XU(dU, aU(dU), hU, Object.freeze({
          ...sU(hU),
          caughtMobType: UU
        }))
      }
      return HU.length > 0 ? new XU(dU, aU(dU), hU, sU(hU)) : new XU(UU, pU, "", sU(""))
    }
  },
  10695: (UU, pU, aU) => {
    function EU(UU) {
      return "string" === typeof UU ? UU : UU.animTextures[0]
    }
    aU.d(pU, {
      c: () => cU,
      g: () => XU,
      i: () => EU,
      l: () => HU,
      m: () => dU
    });
    class cU {
      constructor(UU) {
        Object.assign(this, UU)
      }
    }
    class XU {
      constructor(UU) {
        Object.assign(this, UU)
      }
    }
    const dU = [{
        bonusDrop: "Iron Fragment",
        probabilityOfDrop: 1 / 3
      }, {
        bonusDrop: "Gold Fragment",
        probabilityOfDrop: 1 / 4
      }, {
        bonusDrop: "Diamond Fragment",
        probabilityOfDrop: .2
      }, {
        bonusDrop: "Moonstone Fragment",
        probabilityOfDrop: 1 / 6
      }, {
        bonusDrop: "Coal",
        probabilityOfDrop: 1 / 7
      }],
      HU = 56 == aU.j ? ["ttb", "displayName", "harvestLevel", "stoodOnSpeedMultiplier", "specialToolDrop", "specialToolBonusDrops", "drops", "onMinedAura", "description", "altActionable", "eatHealAmt", "eatShieldAmt", "afterEatenItem", "minChargeStateToUse", "damage", "attackRange", "attackCooldownMs", "abilityCooldownMs", "dashImpulse", "knockbackHorizontalScalar", "knockbackVerticalScalar", "comboInfo", "velocityMultiplier", "fishingRodInfo", "secondaryDamage", "absorbThrowable", "armourReduction", "knockbackReduction", "CrosshairText", "gunStats", "showInCreativeInven", "bridgeLength", "fireInterval"] : null
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);