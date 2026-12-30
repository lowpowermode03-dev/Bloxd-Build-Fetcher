export const id = 102;
export const ids = [102];
export const modules = {
  10511: (DD, ED) => {
    ED.b = function(DD) {
      for (var ED = [], aD = 0; aD < DD.length; aD++) {
        var cD = DD[aD];
        if (2 !== cD.length || 3 !== cD[0].length || 3 !== cD[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
        for (var mD = 0; mD < 3; mD++) {
          var kD = cD[0][mD],
            TD = cD[1][mD];
          if (!Number.isInteger(kD) || !Number.isInteger(TD) || kD < 0 || TD > 8 || kD >= TD) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
          ED[6 * aD + mD] = kD / 8, ED[6 * aD + mD + 3] = TD / 8
        }
      }
      return ED
    }
  },
  10579: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => FD,
      E: () => CD,
      H: () => sD,
      K: () => yD,
      b: () => cD,
      f: () => mD,
      j: () => jD,
      n: () => nD,
      p: () => VD,
      s: () => vD,
      t: () => TD,
      v: () => kD,
      z: () => SD
    });
    const cD = 56 == aD.j ? ["Conveyor Belt", "Splitter", "Sorting Gate", "Belt Loader", "Fast Belt", "Belt Lift", "Belt Drop", "Belt Tunnel", "Express Belt", "Fast Loader"] : null,
      mD = .002,
      kD = 2,
      TD = 3,
      vD = .5,
      nD = 200;

    function sD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mD;
      return Math.max(0, Math.min((aD - DD) * cD, ED))
    }

    function ID(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mD;
      const kD = [];
      let TD = ED;
      for (const mD of DD) {
        const DD = sD(mD.at, TD, aD, cD);
        kD.push(DD), TD = DD - vD
      }
      return kD
    }

    function uD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mD;
      return 0 === DD.length ? 1 / 0 : DD[0].at + ED / aD
    }

    function yD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mD,
        kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const TD = ID(DD, ED, aD, cD),
        [vD] = DD.splice(kD, 1);
      return TD.splice(kD, 1), DD.forEach(((DD, ED) => {
        DD.at = aD - TD[ED] / cD
      })), vD
    }

    function SD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mD;
      for (let mD = uD(DD, ED, cD); mD <= aD; mD = uD(DD, ED, cD)) {
        const aD = yD(DD, ED, mD, cD);
        aD.at = mD, DD.push(aD)
      }
    }

    function CD(DD, ED, aD) {
      return {
        name: DD,
        at: aD - ED / (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mD)
      }
    }

    function FD(DD, ED, aD, cD, kD) {
      let TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mD;
      const vD = ID(DD, ED, kD, TD);
      let nD = 0;
      DD.forEach(((DD, ED) => {
        DD.at = kD - vD[ED] / TD, vD[ED] > cD && (nD = ED + 1)
      })), aD.at = kD - cD / TD, DD.splice(nD, 0, aD)
    }
    const jD = "baf2BeltLines",
      VD = "baf2BeltMoves"
  },
  10585: (DD, ED, aD) => {
    aD.d(ED, {
      C: () => yD,
      G: () => uD,
      J: () => SD,
      L: () => TD,
      O: () => WD,
      P: () => MD,
      R: () => bD,
      V: () => eD,
      Z: () => sD,
      b: () => mD,
      bb: () => jD,
      e: () => ID,
      fb: () => VD,
      gb: () => nD,
      i: () => kD,
      j: () => wD,
      l: () => FD,
      o: () => ND,
      r: () => GD,
      v: () => AD,
      z: () => PD
    });
    var cD = aD(433);
    const mD = {
        "Belt Lift": 1,
        "Belt Drop": -1
      },
      kD = "Belt Tunnel",
      TD = 5,
      vD = "|exit";

    function nD(DD, ED) {
      return ED ? `${kD}|meta|rot${DD}${vD}` : 1 === DD ? kD : `${kD}|meta|rot${DD}`
    }

    function sD(DD) {
      return DD.endsWith(vD) && DD.startsWith(`${kD}|`)
    }
    const ID = [
        [0, -1],
        [-1, 0],
        [0, 1],
        [1, 0]
      ],
      uD = "Splitter",
      yD = "Sorting Gate",
      SD = {
        leftRight: "",
        leftFront: "|leftFront",
        frontRight: "|frontRight"
      },
      CD = {
        leftRight: ["right", "left"],
        leftFront: ["left", "front"],
        frontRight: ["front", "right"]
      },
      FD = "|right";

    function jD(DD) {
      return DD.split("|")[0] !== uD ? null : DD.endsWith(SD.leftFront) ? "leftFront" : DD.endsWith(SD.frontRight) ? "frontRight" : "leftRight"
    }

    function VD(DD, ED, aD) {
      return function(DD) {
        const ED = jD(DD);
        return null === ED ? [] : CD[ED]
      }(DD).map((DD => "right" === DD ? [aD, -ED] : "left" === DD ? [-aD, ED] : [ED, aD]))
    }

    function eD(DD) {
      return DD.split("|")[0] === yD && DD.endsWith(FD)
    }

    function bD(DD, ED, aD) {
      return eD(DD) ? [aD, -ED] : [-aD, ED]
    }
    const WD = 56 == aD.j ? ["Conveyor Belt", "Fast Belt", "Express Belt"] : null,
      wD = ["turnLeft", "turnRight"];

    function MD(DD, ED, aD) {
      return null !== aD ? `${DD}|meta|rot${ED}|${aD}` : 1 === ED ? DD : `${DD}|meta|rot${ED}`
    }
    const AD = 56 == aD.j ? ["Burner Drill", "Crusher", "Smelter", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Centrifuge", "Synthesizer", "Mob Farm"] : null,
      PD = 192,
      ND = 7 * cD.y,
      GD = 4 * cD.y
  },
  10549: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    const cD = {
      1: [1, 0],
      2: [0, -1],
      3: [-1, 0],
      4: [0, 1]
    }
  },
  10504: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => uE,
      g: () => mE,
      i: () => IE,
      m: () => vE,
      q: () => sE,
      r: () => vE,
      v: () => TE,
      z: () => kE
    });
    var cD = aD(10511);
    if (56 == aD.j) var mD = aD(140);
    var kD = aD(10517),
      TD = aD(10595);
    var vD = aD(10600);
    const nD = [12, 14, 16, 18, 20, 22, 24, 26, 28, 30],
      sD = [32, 34, 36, 38, 40, 42, 44],
      ID = "Dash Road",
      uD = "Dash Lane Line",
      yD = "Dash Centre Line";

    function SD(DD) {
      return `${ID} ${DD}`
    }

    function CD(DD) {
      return `${uD} ${DD}`
    }

    function FD(DD) {
      return `${yD} ${DD}`
    }

    function jD(DD, ED, aD) {
      return {
        displayName: DD,
        ttb: 5e11,
        textureInfo: ED,
        harvestType: "rock",
        drops: null,
        showInCreativeInven: !1,
        soundType: {
          break: "glass",
          place: "glass"
        },
        surfaceVelocity: [0, 0, aD]
      }
    }
    var VD = aD(10608),
      eD = aD(10610),
      bD = aD(10612),
      WD = aD(10616),
      wD = aD(10539),
      MD = aD(6854),
      AD = aD(10624),
      PD = aD(148),
      ND = aD(10592),
      GD = aD(10551),
      tD = aD(428),
      KD = aD(4691),
      HD = aD(10531),
      QD = aD(10571),
      rD = aD(6891);
    if (56 == aD.j) var qD = aD(10632);
    const BD = ["Maple", "Pine", "Plum", "Cedar", "Aspen", "Jungle", "Palm", "Pear", "Cherry", "Spectral", "Mango"],
      JD = BD.map((DD => ({
        wood: DD,
        block: "Maple" === DD ? "Showcase" : `${DD} Item Pedestal`
      })));
    new Set(JD.map((DD => {
      let {
        block: ED
      } = DD;
      return ED
    })));
    const RD = ["Red", "Green", "Blue", "Yellow"].map((DD => `${DD} Present`));
    new Set(RD);
    const XD = {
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
      jK: [14, 8, 11],
      drops: null,
      specialToolDrop: {
        tool: [...PD.fd],
        drops: "Slime Trail"
      }
    };

    function oD(DD, ED) {
      let {
        textureAnimation: aD,
        rotatable: cD = !0
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      return {
        model: cD ? "rotatable" : "CustomModel",
        modelScale: 8,
        blockModel: DD,
        blockModelItem: !0,
        heldItemScale: 4,
        itemTexture: ED,
        customModelInfo: {
          yOffset: -.5,
          yRotOffset: cD ? Math.PI : void 0,
          textureAnimation: aD
        }
      }
    }

    function LD() {
      return {
        displayName: {
          translationKey: "item:furnace"
        },
        ttb: 4200,
        harvestType: "rock",
        description: {
          translationKey: "item:furnaceDescription"
        },
        ...oD("Furnace", "furnace")
      }
    }
    const xD = (0, cD.b)([
        [
          [0, 0, 0],
          [8, 1, 8]
        ]
      ]),
      iD = [(0, HD.mc)("Maple Stairs", {
        displayName: {
          translationKey: "item:mapleStairs"
        },
        ttb: 1800,
        textureInfo: "planks_maple",
        harvestType: "wood"
      }), (0, HD.mc)("Pine Stairs", {
        displayName: {
          translationKey: "item:pineStairs"
        },
        ttb: 1800,
        textureInfo: "planks_pine",
        harvestType: "wood"
      }), (0, HD.mc)("Plum Stairs", {
        displayName: {
          translationKey: "item:plumStairs"
        },
        ttb: 1800,
        textureInfo: "planks_plum",
        harvestType: "wood"
      }), (0, HD.mc)("Cedar Stairs", {
        displayName: {
          translationKey: "item:cedarStairs"
        },
        ttb: 1800,
        textureInfo: "planks_cedar",
        harvestType: "wood"
      }), (0, HD.mc)("Aspen Stairs", {
        displayName: {
          translationKey: "item:aspenStairs"
        },
        ttb: 1800,
        textureInfo: "planks_aspen",
        harvestType: "wood"
      }), (0, HD.mc)("Jungle Stairs", {
        displayName: {
          translationKey: "item:jungleStairs"
        },
        ttb: 1800,
        textureInfo: "planks_jungle",
        harvestType: "wood"
      }), (0, HD.mc)("Palm Stairs", {
        displayName: {
          translationKey: "item:palmStairs"
        },
        ttb: 1800,
        textureInfo: "planks_palm",
        harvestType: "wood"
      }), (0, HD.mc)("Pear Stairs", {
        displayName: {
          translationKey: "item:pearStairs"
        },
        ttb: 1800,
        textureInfo: "planks_pear",
        harvestType: "wood"
      }), (0, HD.mc)("Cherry Stairs", {
        displayName: {
          translationKey: "item:cherryStairs"
        },
        ttb: 1800,
        textureInfo: "planks_cherry",
        harvestType: "wood"
      }), (0, HD.mc)("Spectral Stairs", {
        displayName: {
          translationKey: "item:spectralStairs"
        },
        ttb: 1800,
        textureInfo: "planks_spectral",
        harvestType: "wood"
      }), (0, HD.mc)("Mango Stairs", {
        displayName: {
          translationKey: "item:mangoStairs"
        },
        ttb: 1800,
        textureInfo: "planks_mango",
        harvestType: "wood"
      }), (0, HD.mc)("Messy Stone Stairs", {
        displayName: {
          translationKey: "item:messyStoneStairs"
        },
        ttb: 1800,
        textureInfo: "messy_stone",
        harvestType: "rock"
      }), (0, HD.mc)("Stone Stairs", {
        displayName: {
          translationKey: "item:stoneStairs"
        },
        ttb: 1800,
        textureInfo: "stone",
        harvestType: "rock"
      }), (0, HD.mc)("Smooth Stone Stairs", {
        displayName: {
          translationKey: "item:smoothStoneStairs"
        },
        ttb: 1800,
        textureInfo: "smooth_stone",
        harvestType: "rock"
      }), (0, HD.mc)("Engraved Stone Stairs", {
        displayName: {
          translationKey: "item:engravedStoneStairs"
        },
        ttb: 1800,
        textureInfo: "stonebrick_carved",
        harvestType: "rock"
      }), (0, HD.mc)("Stone Bricks Stairs", {
        displayName: {
          translationKey: "item:stoneBricksStairs"
        },
        ttb: 1800,
        textureInfo: "stonebrick",
        harvestType: "rock"
      }), (0, HD.mc)("Mossy Stone Stairs", {
        displayName: {
          translationKey: "item:mossyStoneStairs"
        },
        ttb: 1800,
        textureInfo: "mossy_cobblestone",
        harvestType: "rock"
      }), (0, HD.mc)("Mossy Stone Bricks Stairs", {
        displayName: {
          translationKey: "item:mossyStoneBricksStairs"
        },
        ttb: 1800,
        textureInfo: "stonebrick_mossy",
        harvestType: "rock"
      }), (0, HD.mc)("Andesite Stairs", {
        displayName: {
          translationKey: "item:andesiteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_andesite",
        harvestType: "rock"
      }), (0, HD.mc)("Smooth Andesite Stairs", {
        displayName: {
          translationKey: "item:smoothAndesiteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_andesite_smooth",
        harvestType: "rock"
      }), (0, HD.mc)("Engraved Andesite Stairs", {
        displayName: {
          translationKey: "item:engravedAndesiteStairs"
        },
        ttb: 1800,
        textureInfo: "engraved_andesite",
        harvestType: "rock"
      }), (0, HD.mc)("Andesite Bricks Stairs", {
        displayName: {
          translationKey: "item:andesiteBricksStairs"
        },
        ttb: 1800,
        textureInfo: "andesite_brick",
        harvestType: "rock"
      }), (0, HD.mc)("Diorite Stairs", {
        displayName: {
          translationKey: "item:dioriteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_diorite",
        harvestType: "rock"
      }), (0, HD.mc)("Smooth Diorite Stairs", {
        displayName: {
          translationKey: "item:smoothDioriteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_diorite_smooth",
        harvestType: "rock"
      }), (0, HD.mc)("Engraved Diorite Stairs", {
        displayName: {
          translationKey: "item:engravedDioriteStairs"
        },
        ttb: 1800,
        textureInfo: "engraved_diorite",
        harvestType: "rock"
      }), (0, HD.mc)("Diorite Bricks Stairs", {
        displayName: {
          translationKey: "item:dioriteBricksStairs"
        },
        ttb: 1800,
        textureInfo: "diorite_brick",
        harvestType: "rock"
      }), (0, HD.mc)("Granite Stairs", {
        displayName: {
          translationKey: "item:graniteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_granite",
        harvestType: "rock"
      }), (0, HD.mc)("Smooth Granite Stairs", {
        displayName: {
          translationKey: "item:smoothGraniteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_granite_smooth",
        harvestType: "rock"
      }), (0, HD.mc)("Engraved Granite Stairs", {
        displayName: {
          translationKey: "item:engravedGraniteStairs"
        },
        ttb: 1800,
        textureInfo: "engraved_granite",
        harvestType: "rock"
      }), (0, HD.mc)("Granite Bricks Stairs", {
        displayName: {
          translationKey: "item:graniteBricksStairs"
        },
        ttb: 1800,
        textureInfo: "granite_brick",
        harvestType: "rock"
      }), (0, HD.mc)("Sandstone Stairs", {
        displayName: {
          translationKey: "item:sandstoneStairs"
        },
        ttb: 960,
        textureInfo: "sandstone_normal",
        harvestType: "rock"
      }), (0, HD.mc)("Smooth Sandstone Stairs", {
        displayName: {
          translationKey: "item:smoothSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "sandstone_top",
        harvestType: "rock"
      }), (0, HD.mc)("Engraved Sandstone Stairs", {
        displayName: {
          translationKey: "item:engravedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "chiseled_sandstone",
        harvestType: "rock"
      }), (0, HD.mc)("Marked Sandstone Stairs", {
        displayName: {
          translationKey: "item:markedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "cut_sandstone",
        harvestType: "rock"
      }), (0, HD.mc)("Sandstone Bricks Stairs", {
        displayName: {
          translationKey: "item:sandstoneBricksStairs"
        },
        ttb: 960,
        textureInfo: "sandstone_brick",
        harvestType: "rock"
      }), (0, HD.mc)("Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:redSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "red_sandstone",
        harvestType: "rock"
      }), (0, HD.mc)("Smooth Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:smoothRedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "red_sandstone_top",
        harvestType: "rock"
      }), (0, HD.mc)("Engraved Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:engravedRedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "chiseled_red_sandstone",
        harvestType: "rock"
      }), (0, HD.mc)("Marked Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:markedRedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "cut_red_sandstone",
        harvestType: "rock"
      }), (0, HD.mc)("Red Sandstone Bricks Stairs", {
        displayName: {
          translationKey: "item:redSandstoneBricksStairs"
        },
        ttb: 960,
        textureInfo: "red_sandstone_brick",
        harvestType: "rock"
      }), (0, HD.mc)("Bricks Stairs", {
        displayName: {
          translationKey: "item:bricksStairs"
        },
        ttb: 2400,
        textureInfo: "brick",
        harvestType: "rock"
      }), (0, HD.mc)("Ice Bricks Stairs", {
        displayName: {
          translationKey: "item:iceBricksStairs"
        },
        ttb: 1800,
        textureInfo: "ice_brick",
        harvestType: "rock",
        harvestLevel: 0,
        stoodOnSpeedMultiplier: 1.4
      }), ...(0, HD.r)("Concrete", (DD => ({
        displayName: {
          translationKey: `item:${(0,PD.nd)(DD)}ConcreteStairs`
        },
        ttb: 2160,
        textureInfo: `${(0,PD.pd)(DD)}_concrete`,
        harvestType: "rock"
      }))), ...(0, HD.r)("Chalk", (DD => {
        const ED = {
          colour: `$t(colour:${(0,PD.pd)(DD)})`
        };
        return {
          displayName: {
            translationKey: "item:colouredChalkStairs",
            params: ED
          },
          description: {
            translationKey: "item:colouredChalkStairsDescription",
            params: ED
          },
          ttb: 850,
          textureInfo: `chalk_${(0,PD.pd)(DD)}`,
          harvestType: "rock"
        }
      })), ...(0, HD.r)("Chalk Bricks", (DD => {
        const ED = {
          colour: `$t(colour:${(0,PD.pd)(DD)})`
        };
        return {
          displayName: {
            translationKey: "item:colouredChalkBricksStairs",
            params: ED
          },
          description: {
            translationKey: "item:colouredChalkBricksStairsDescription",
            params: ED
          },
          ttb: 850,
          textureInfo: `chalk_bricks_${(0,PD.pd)(DD)}`,
          harvestType: "rock"
        }
      }))],
      zD = {
        displayName: {
          translationKey: "item:chest"
        },
        ttb: 3e3,
        harvestType: "wood"
      },
      fD = {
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
      lD = {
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
    let hD = {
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
          "Golem Pickaxe": ND.k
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
          "Golem Pickaxe": ND.k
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
          "Golem Pickaxe": ND.k
        },
        harvestLevel: 3,
        onMinedAura: 30,
        jK: [4, 4, 0]
      },
      "Lapis Lazuli Ore": {
        displayName: {
          translationKey: "item:lapisLazuliOre"
        },
        ttb: 4200,
        textureInfo: "lapis_ore",
        harvestType: "rock",
        harvestLevel: 3,
        jK: [0, 0, 2]
      },
      "Emerald Ore": {
        displayName: {
          translationKey: "item:emeraldOre"
        },
        ttb: 4500,
        textureInfo: "emerald_ore",
        harvestType: "rock",
        harvestLevel: 3,
        jK: [1, 3, 1]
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
          "Golem Pickaxe": ND.k
        },
        description: {
          translationKey: "item:diamondOreDescription"
        },
        onMinedAura: 40,
        jK: [2, 5, 5]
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
        jK: [14, 10, 4]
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
      ...fD,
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
        jK: [14, 14, 14]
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
        textureInfo: (0, vD.u)(),
        xy: !0,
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
        jK: [5, 14, 14]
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
        jK: [15, 15, 13]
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
      ...(0, HD.Hb)("Furnace", {
        ...LD(),
        rootMetaDesc: "Furnace|meta|rot1"
      }),
      ...(0, HD.Hb)("Workbench", {
        displayName: {
          translationKey: "item:workbench"
        },
        ttb: 3e3,
        harvestType: "wood",
        rootMetaDesc: "Workbench|meta|rot1",
        description: {
          translationKey: "item:workbenchDescription"
        },
        ...oD("Workbench", "workbench")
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
      ...(0, HD.Kb)("Chest", {
        ...zD,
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
      ...(0, HD.Hb)("Maple Ladder", {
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
      ...(0, HD.Hb)("Vines", {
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
      ...(0, HD.Hb)("Iron Ladder", {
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
        ...oD("Artisan Bench", "artisan_bench", {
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
      ...(0, HD.xb)("Wheat", {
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
      ...(0, HD.Hb)("White Bed", {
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
      ...(0, HD.Hb)("_White Bed Head", {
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
      ...(0, HD.Hb)("Orange Bed", {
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
      ...(0, HD.Hb)("_Orange Bed Head", {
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
      ...(0, HD.Hb)("Magenta Bed", {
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
      ...(0, HD.Hb)("_Magenta Bed Head", {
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
      ...(0, HD.Hb)("Light Blue Bed", {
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
      ...(0, HD.Hb)("_Light Blue Bed Head", {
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
      ...(0, HD.Hb)("Yellow Bed", {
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
      ...(0, HD.Hb)("_Yellow Bed Head", {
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
      ...(0, HD.Hb)("Lime Bed", {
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
      ...(0, HD.Hb)("_Lime Bed Head", {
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
      ...(0, HD.Hb)("Pink Bed", {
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
      ...(0, HD.Hb)("_Pink Bed Head", {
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
      ...(0, HD.Hb)("Gray Bed", {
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
      ...(0, HD.Hb)("_Gray Bed Head", {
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
      ...(0, HD.Hb)("Light Gray Bed", {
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
      ...(0, HD.Hb)("_Light Gray Bed Head", {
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
      ...(0, HD.Hb)("Cyan Bed", {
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
      ...(0, HD.Hb)("_Cyan Bed Head", {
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
      ...(0, HD.Hb)("Purple Bed", {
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
      ...(0, HD.Hb)("_Purple Bed Head", {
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
      ...(0, HD.Hb)("Blue Bed", {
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
      ...(0, HD.Hb)("_Blue Bed Head", {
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
      ...(0, HD.Hb)("Brown Bed", {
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
      ...(0, HD.Hb)("_Brown Bed Head", {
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
      ...(0, HD.Hb)("Green Bed", {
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
      ...(0, HD.Hb)("_Green Bed Head", {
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
      ...(0, HD.Hb)("Red Bed", {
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
      ...(0, HD.Hb)("_Red Bed Head", {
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
      ...(0, HD.Hb)("Black Bed", {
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
      ...(0, HD.Hb)("_Black Bed Head", {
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
          "Golem Pickaxe": ND.k
        },
        description: {
          translationKey: "item:moonstoneOreDescription"
        },
        onMinedAura: 50,
        jK: [6, 6, 6]
      },
      ...(0, HD.Kb)("Moonstone Chest", {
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
        jK: [9, 3, 1]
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
      ...(0, HD.Nb)("Fallen Maple Leaves", {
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
      ...(0, HD.Nb)("Maple Slab", {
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
      ...(0, HD.Nb)("Pine Slab", {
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
      ...(0, HD.Nb)("Plum Slab", {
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
      ...(0, HD.Nb)("Cedar Slab", {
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
      ...(0, HD.Nb)("Aspen Slab", {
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
      ...(0, HD.Nb)("Jungle Slab", {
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
      ...(0, HD.Nb)("Palm Slab", {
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
      ...(0, HD.Nb)("Dirt Slab", {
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
      ...(0, HD.Nb)("Grass Slab", {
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
      ...(0, HD.Nb)("Messy Stone Slab", {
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
      ...(0, HD.Nb)("Stone Slab", {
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
      ...(0, HD.Nb)("Smooth Stone Slab", {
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
      ...(0, HD.Nb)("Engraved Stone Slab", {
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
      ...(0, HD.Nb)("Stone Bricks Slab", {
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
      ...(0, HD.Nb)("Mossy Stone Slab", {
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
      ...(0, HD.Nb)("Mossy Stone Bricks Slab", {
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
      ...(0, HD.Nb)("Andesite Slab", {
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
      ...(0, HD.Nb)("Smooth Andesite Slab", {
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
      ...(0, HD.Nb)("Engraved Andesite Slab", {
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
      ...(0, HD.Nb)("Andesite Bricks Slab", {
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
      ...(0, HD.Nb)("Diorite Slab", {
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
      ...(0, HD.Nb)("Smooth Diorite Slab", {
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
      ...(0, HD.Nb)("Engraved Diorite Slab", {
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
      ...(0, HD.Nb)("Diorite Bricks Slab", {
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
      ...(0, HD.Nb)("Granite Slab", {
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
      ...(0, HD.Nb)("Smooth Granite Slab", {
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
      ...(0, HD.Nb)("Engraved Granite Slab", {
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
      ...(0, HD.Nb)("Granite Bricks Slab", {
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
      ...(0, HD.Nb)("Sandstone Slab", {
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
      ...(0, HD.Nb)("Smooth Sandstone Slab", {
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
      ...(0, HD.Nb)("Engraved Sandstone Slab", {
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
      ...(0, HD.Nb)("Marked Sandstone Slab", {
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
      ...(0, HD.Nb)("Sandstone Bricks Slab", {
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
      ...(0, HD.Nb)("Red Sandstone Slab", {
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
      ...(0, HD.Nb)("Smooth Red Sandstone Slab", {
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
      ...(0, HD.Nb)("Engraved Red Sandstone Slab", {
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
      ...(0, HD.Nb)("Marked Red Sandstone Slab", {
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
      ...(0, HD.Nb)("Red Sandstone Bricks Slab", {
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
      ...(0, HD.Nb)("Bricks Slab", {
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
      ...(0, HD.Nb)("Ice Bricks Slab", {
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
      ...(0, HD.Nb)("Pear Slab", {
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
      ...(0, HD.Hb)("Board", {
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
      ...(0, HD.Hb)("Attached Watermelon Stem", {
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
      ...(0, HD.Hb)("Attached Pumpkin Stem", {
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
      ...(0, HD.Kb)("Carved Pumpkin", {
        displayName: {
          translationKey: "item:carvedPumpkin"
        },
        ttb: 1200,
        textureInfo: ["carved_pumpkin", "pumpkin_side", "pumpkin_top"],
        harvestType: "wood",
        rootMetaDesc: "Carved Pumpkin|meta|rot1"
      }),
      ...(0, HD.Kb)("Jack o'Lantern", {
        displayName: {
          translationKey: "item:jackO'Lantern"
        },
        ttb: 1200,
        textureInfo: ["pumpkin_face_on", "pumpkin_side", "pumpkin_top"],
        harvestType: "wood",
        rootMetaDesc: "Jack o'Lantern|meta|rot1",
        jK: [14, 10, 4]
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
      ...(0, HD.Hb)("Attached Melon Stem", {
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
      ...lD,
      ...(0, HD.Hb)("Potion Table", {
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
        ...oD("Potion Table", "potion_table", {
          textureAnimation: {
            frames: 4,
            animationInterval: 200
          }
        })
      }),
      ...(0, HD.Hb)("Pine Ladder", {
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
      ...(0, HD.Hb)("Plum Ladder", {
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
      ...(0, HD.Hb)("Cedar Ladder", {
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
      ...(0, HD.Hb)("Aspen Ladder", {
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
      ...(0, HD.Hb)("Jungle Ladder", {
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
      ...(0, HD.Hb)("Palm Ladder", {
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
      ...(0, HD.Hb)("Pear Ladder", {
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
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
        oR: xD,
        blockModel: "carpet_yellow_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      ...(0, HD.C)("Bookshelf", {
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
      ...(0, HD.fb)("Mailbox", {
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
      ...(0, HD.xb)("Rice", {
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
      ...(0, HD.xb)("Cranberries", {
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
      ...(0, HD.xb)("Cotton", {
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
      ...(0, HD.S)(),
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
      ...(0, HD.Nb)("Fallen Cherry Leaves", {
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
      ...(0, HD.Nb)("Cherry Slab", {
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
      ...(0, HD.Hb)("Cherry Ladder", {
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
      ...(0, HD.xb)("Corn Seeds", {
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
      ...(0, HD.xb)("Corn Plant", {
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
      ...(0, HD.Kb)("Loot Chest", {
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
      ...(0, HD.K)((DD => `${DD} Paintball Explosive`), {
        textureInfo: DD => [`explosive_paint_${(0,PD.pd)(DD)}_side`, `explosive_paint_${(0,PD.pd)(DD)}_top`],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, HD.K)((DD => `${DD} Quick Paintball Explosive`), {
        textureInfo: DD => `explosive_paint_quick_${(0,PD.pd)(DD)}`,
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, HD.K)((DD => `${DD} Seeking Paintball Explosive`), {
        textureInfo: DD => `explosive_paint_seeking_${(0,PD.pd)(DD)}`,
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, HD.K)((DD => `${DD} Sticky Paintball Explosive`), {
        textureInfo: DD => `explosive_paint_sticky_${(0,PD.pd)(DD)}`,
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, HD.Hb)("White Strongbed", {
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
      ...(0, HD.Hb)("_White Strongbed Head", {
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
      ...(0, HD.Hb)("Orange Strongbed", {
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
      ...(0, HD.Hb)("_Orange Strongbed Head", {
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
      ...(0, HD.Hb)("Magenta Strongbed", {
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
      ...(0, HD.Hb)("_Magenta Strongbed Head", {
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
      ...(0, HD.Hb)("Light Blue Strongbed", {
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
      ...(0, HD.Hb)("_Light Blue Strongbed Head", {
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
      ...(0, HD.Hb)("Yellow Strongbed", {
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
      ...(0, HD.Hb)("_Yellow Strongbed Head", {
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
      ...(0, HD.Hb)("Lime Strongbed", {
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
      ...(0, HD.Hb)("_Lime Strongbed Head", {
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
      ...(0, HD.Hb)("Pink Strongbed", {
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
      ...(0, HD.Hb)("_Pink Strongbed Head", {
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
      ...(0, HD.Hb)("Gray Strongbed", {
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
      ...(0, HD.Hb)("_Gray Strongbed Head", {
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
      ...(0, HD.Hb)("Light Gray Strongbed", {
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
      ...(0, HD.Hb)("_Light Gray Strongbed Head", {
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
      ...(0, HD.Hb)("Cyan Strongbed", {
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
      ...(0, HD.Hb)("_Cyan Strongbed Head", {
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
      ...(0, HD.Hb)("Purple Strongbed", {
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
      ...(0, HD.Hb)("_Purple Strongbed Head", {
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
      ...(0, HD.Hb)("Blue Strongbed", {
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
      ...(0, HD.Hb)("_Blue Strongbed Head", {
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
      ...(0, HD.Hb)("Brown Strongbed", {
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
      ...(0, HD.Hb)("_Brown Strongbed Head", {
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
      ...(0, HD.Hb)("Green Strongbed", {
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
      ...(0, HD.Hb)("_Green Strongbed Head", {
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
      ...(0, HD.Hb)("Red Strongbed", {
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
      ...(0, HD.Hb)("_Red Strongbed Head", {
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
      ...(0, HD.Hb)("Black Strongbed", {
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
      ...(0, HD.Hb)("_Black Strongbed Head", {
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
        xy: !0,
        drops: null,
        harvestType: "rock",
        jK: [14, 8, 2]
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
      ...(0, HD.K)((DD => `Spawn Block (${DD})`), {
        displayName: DD => ({
          translationKey: `item:${(0,PD.nd)(DD)}SpawnBlock`
        }),
        ttb: 1500,
        textureInfo: DD => [`${(0,PD.pd)(DD)}_spawn_block_top[rot[1`, `${(0,PD.pd)(DD)}_spawn_block_top[rot[2`, `${(0,PD.pd)(DD)}_spawn_block_top[rot[3`, `${(0,PD.pd)(DD)}_spawn_block_top[rot[4`, `${(0,PD.pd)(DD)}_spawn_block_side`],
        texturePerSide: [4, 4, 2, 4, 4, 4],
        harvestType: "rock",
        rootMetaDesc: DD => `Spawn Block (${DD})|meta|rot1`,
        description: {
          translationKey: "item:spawnBlockDescription"
        }
      }),
      ...(0, HD.K)((DD => `Spawn Block (${DD})|meta|rot2`), {
        ttb: 1500,
        textureInfo: DD => [`${(0,PD.pd)(DD)}_spawn_block_top[rot[1`, `${(0,PD.pd)(DD)}_spawn_block_top[rot[2`, `${(0,PD.pd)(DD)}_spawn_block_top[rot[3`, `${(0,PD.pd)(DD)}_spawn_block_top[rot[4`, `${(0,PD.pd)(DD)}_spawn_block_side`],
        texturePerSide: [4, 4, 3, 4, 4, 4],
        harvestType: "rock"
      }),
      ...(0, HD.K)((DD => `Spawn Block (${DD})|meta|rot3`), {
        ttb: 1500,
        textureInfo: DD => [`${(0,PD.pd)(DD)}_spawn_block_top[rot[1`, `${(0,PD.pd)(DD)}_spawn_block_top[rot[2`, `${(0,PD.pd)(DD)}_spawn_block_top[rot[3`, `${(0,PD.pd)(DD)}_spawn_block_top[rot[4`, `${(0,PD.pd)(DD)}_spawn_block_side`],
        texturePerSide: [4, 4, 0, 4, 4, 4],
        harvestType: "rock"
      }),
      ...(0, HD.K)((DD => `Spawn Block (${DD})|meta|rot4`), {
        ttb: 1500,
        textureInfo: DD => [`${(0,PD.pd)(DD)}_spawn_block_top[rot[1`, `${(0,PD.pd)(DD)}_spawn_block_top[rot[2`, `${(0,PD.pd)(DD)}_spawn_block_top[rot[3`, `${(0,PD.pd)(DD)}_spawn_block_top[rot[4`, `${(0,PD.pd)(DD)}_spawn_block_side`],
        texturePerSide: [4, 4, 1, 4, 4, 4],
        harvestType: "rock"
      }),
      ...(0, HD.Kb)("Checkpoint Block", {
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
      ...(0, HD.Kb)("Custom Lobby Block", {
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
      ...(0, HD.K)((DD => `Generator Spawn Block (${DD})`), {
        displayName: DD => ({
          translationKey: `item:${(0,PD.nd)(DD)}GeneratorSpawnBlock`
        }),
        ttb: 1500,
        textureInfo: DD => [`${(0,PD.pd)(DD)}_gen_spawn_top`, `${(0,PD.pd)(DD)}_gen_spawn_coal`, `${(0,PD.pd)(DD)}_gen_spawn_iron`],
        texturePerSide: [2, 2, 0, 0, 1, 1],
        harvestType: "rock",
        description: {
          translationKey: "item:teamGeneratorSpawnBlockDescription"
        }
      }, ["Red", "Blue", "Lime", "Yellow", "Cyan", "White", "Pink", "Gray"]),
      ...(0, HD.Kb)("Trader Shop Spawn Block", {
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
      ...(0, HD.Kb)("Wizard Shop Spawn Block", {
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
      ...(0, HD.ob)("Pig"),
      ...(0, HD.ob)("Cow"),
      ...(0, HD.ob)("Sheep"),
      ...(0, HD.ob)("Cave Golem"),
      ...(0, HD.ob)("Draugr Zombie"),
      ...(0, HD.ob)("Draugr Skeleton"),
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
      ...(0, HD.ob)("Frost Golem"),
      ...(0, HD.ob)("Frost Zombie"),
      ...(0, HD.ob)("Frost Skeleton"),
      "Snowy Messy Stone": {
        displayName: {
          translationKey: "item:snowyMessyStone"
        },
        ttb: 1800,
        textureInfo: "snowy_messy_stone",
        harvestType: "rock"
      },
      ...(0, HD.Nb)("Snowy Stone Slab", {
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
      ...(0, HD.ob)("Draugr Knight"),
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
      ...(0, HD.Nb)("Spectral Slab", {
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
      ...(0, HD.Hb)("Spectral Ladder", {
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
      ...(0, HD.Hb)("Wood Enchanting Table", {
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
        jK: [2, 0, 2]
      }),
      ...(0, HD.Hb)("Stone Enchanting Table", {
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
        jK: [4, 0, 4]
      }),
      ...(0, HD.Hb)("Iron Enchanting Table", {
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
        jK: [6, 0, 6]
      }),
      ...(0, HD.Hb)("Gold Enchanting Table", {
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
        jK: [8, 0, 8]
      }),
      ...(0, HD.Hb)("Diamond Enchanting Table", {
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
        jK: [10, 0, 10]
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
      ...(0, HD.Nb)("Pine Grass Slab", {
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
      ...(0, HD.ob)("Wolf"),
      ...(0, HD.ob)("Bear"),
      ...(0, HD.ob)("Deer"),
      ...(0, HD.ob)("Stag"),
      ...(0, HD.Hb)("Bone Antlers", {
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
      ...(0, HD.Hb)("Gold Antlers", {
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
        jK: [7, 7, 2]
      }),
      ...(0, HD.ob)("Gold Watermelon Stag"),
      ...(0, HD.Hb)("Salvaging Table", {
        displayName: {
          translationKey: "item:salvagingTable"
        },
        ttb: 1200,
        harvestType: "wood",
        rootMetaDesc: "Salvaging Table|meta|rot1",
        description: {
          translationKey: "item:salvagingTableDescription"
        },
        ...oD("Salvaging Table", "salvaging_table")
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
      ...(0, HD.K)((DD => `${DD} Chalk`), {
        displayName: DD => ({
          translationKey: "item:colouredChalk",
          params: {
            colour: `$t(colour:${(0,PD.pd)(DD)})`
          }
        }),
        description: DD => ({
          translationKey: "item:colouredChalkDescription",
          params: {
            colour: `$t(colour:${(0,PD.pd)(DD)})`
          }
        }),
        ttb: 850,
        textureInfo: DD => `chalk_${(0,PD.pd)(DD)}`,
        harvestType: "rock"
      }),
      ...(0, HD.K)((DD => `${DD} Chalk Bricks`), {
        displayName: DD => ({
          translationKey: "item:colouredChalkBricks",
          params: {
            colour: `$t(colour:${(0,PD.pd)(DD)})`
          }
        }),
        description: DD => ({
          translationKey: "item:colouredChalkBricksDescription",
          params: {
            colour: `$t(colour:${(0,PD.pd)(DD)})`
          }
        }),
        ttb: 850,
        textureInfo: DD => `chalk_bricks_${(0,PD.pd)(DD)}`,
        harvestType: "rock"
      }),
      ...(0, HD.P)("$colour$ Chalk Slab", "$colour$ Chalk", "chalk_$colour$", "item:colouredChalkSlab", "item:colouredChalkSlabDescription", {
        ttb: 550,
        harvestType: "rock"
      }),
      ...(0, HD.P)("$colour$ Chalk Bricks Slab", "$colour$ Chalk Bricks", ["chalk_bricks_slab_side_$colour$", "chalk_bricks_$colour$"], "item:colouredChalkBricksSlab", "item:colouredChalkBricksSlabDescription", {
        ttb: 550,
        harvestType: "rock"
      }),
      ...(0, HD.Hb)("Leaf Bed", {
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
      ...(0, HD.Hb)("_Leaf Bed Head", {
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
      ...(0, HD.Nb)("Jungle Grass Slab", {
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
      ...(0, HD.Nb)("Mango Slab", {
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
      ...(0, HD.Hb)("Mango Ladder", {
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
      ...(0, HD.Hb)("Attached Banana Stem", {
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
      ...(0, HD.ob)("Gorilla"),
      ...(0, HD.ob)("Wildcat"),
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
      ...(0, HD.ob)("Draugr Huntress"),
      ...(0, HD.ob)("Magma Golem"),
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
        jK: (0, HD.Bb)("Black")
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
        jK: (0, HD.Bb)("Blue")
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
        jK: (0, HD.Bb)("Brown")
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
        jK: (0, HD.Bb)("Cyan")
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
        jK: (0, HD.Bb)("Gray")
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
        jK: (0, HD.Bb)("Green")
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
        jK: (0, HD.Bb)("Grey")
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
        jK: (0, HD.Bb)("Light Blue")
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
        jK: (0, HD.Bb)("Light Gray")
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
        jK: (0, HD.Bb)("Lime")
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
        jK: (0, HD.Bb)("Magenta")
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
        jK: (0, HD.Bb)("Orange")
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
        jK: (0, HD.Bb)("Pink")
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
        jK: (0, HD.Bb)("Purple")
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
        jK: (0, HD.Bb)("Red")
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
        jK: (0, HD.Bb)("White")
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
        jK: (0, HD.Bb)("Yellow")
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
      ...(0, HD.ob)("Horse"),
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
      ...(0, HD.xb)("Tomato Plant", {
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
      ...(0, HD.xb)("Carrot Plant", {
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
      ...(0, HD.xb)("Potato Plant", {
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
      ...(0, HD.xb)("Strawberry Bush", {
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
      ...(0, HD.xb)("Sugar Cane Plant", {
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
      ...(0, HD.xb)("Lettuce Plant", {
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
      ...(0, HD.xb)("Coffee Plant", {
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
      ...(0, HD.xb)("Cauliflower Plant", {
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
      ...(0, HD.xb)("Parsnip Plant", {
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
      ...(0, HD.xb)("Blueberry Bush", {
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
      ...(0, HD.xb)("Red Cabbage Plant", {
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
      ...(0, HD.xb)("Beetroot Plant", {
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
      ...(0, HD.Kb)("Iron Chest", {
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
      ...(0, HD.y)("White Banner", {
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
      ...(0, HD.y)("Orange Banner", {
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
      ...(0, HD.y)("Magenta Banner", {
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
      ...(0, HD.y)("Light Blue Banner", {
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
      ...(0, HD.y)("Yellow Banner", {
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
      ...(0, HD.y)("Lime Banner", {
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
      ...(0, HD.y)("Pink Banner", {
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
      ...(0, HD.y)("Gray Banner", {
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
      ...(0, HD.y)("Light Gray Banner", {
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
      ...(0, HD.y)("Cyan Banner", {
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
      ...(0, HD.y)("Purple Banner", {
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
      ...(0, HD.y)("Blue Banner", {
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
      ...(0, HD.y)("Brown Banner", {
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
      ...(0, HD.y)("Green Banner", {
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
      ...(0, HD.y)("Red Banner", {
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
      ...(0, HD.y)("Black Banner", {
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
      ...(0, HD.y)("Draugr Banner", {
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
      ...(0, HD.ob)("Spirit Golem"),
      ...(0, HD.ob)("Spirit Wolf"),
      ...(0, HD.ob)("Spirit Bear"),
      ...(0, HD.ob)("Spirit Stag"),
      ...(0, HD.ob)("Spirit Gorilla"),
      "Fertilised Soil": {
        displayName: {
          translationKey: "item:fertilisedSoil"
        },
        ttb: 600,
        textureInfo: "fertilised_soil",
        harvestType: "granule",
        drops: "Tilled Soil"
      },
      ...(0, HD.kb)("Sheep"),
      ...(0, HD.kb)("Cow"),
      ...(0, HD.kb)("Pig"),
      ...(0, HD.kb)("Horse"),
      ...(0, HD.kb)("Wolf"),
      ...(0, HD.kb)("Deer"),
      ...(0, HD.kb)("Wildcat"),
      "Hollow Crate": {
        displayName: {
          translationKey: "item:hollowCrate"
        },
        ttb: 600,
        textureInfo: "crate",
        harvestType: "wood",
        solid: !1
      },
      ...(0, HD.ob)("Draugr Warper"),
      ...(0, HD.Db)("Radar", "_Radar Dish Up", "active_radar", "radar_side_active", "radar_top_active"),
      ...(0, HD.Db)("Inactive Radar", "_Radar Dish Down", "inactive_radar", "radar_side_inactive", "radar_top_inactive"),
      ...(0, HD.Db)("Active Radar", "_Radar Dish Up", "active_radar", "radar_side_active", {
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
      ...(0, HD.Hb)("Gold Trophy", {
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
      ...(0, HD.Pb)("Magenta"),
      ...(0, HD.Pb)("Light Gray"),
      ...(0, HD.Pb)("Red"),
      "INTERNAL_MESH_Gold Trophy": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "Gold Trophy",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1
      },
      ...(0, HD.ob)("Frost Wraith"),
      ...(0, HD.ob)("Draugr Reaver"),
      ...(0, HD.Pb)("White"),
      ...(0, HD.Pb)("Orange"),
      ...(0, HD.Pb)("Light Blue"),
      ...(0, HD.Pb)("Yellow"),
      ...(0, HD.Pb)("Lime"),
      ...(0, HD.Pb)("Pink"),
      ...(0, HD.Pb)("Gray"),
      ...(0, HD.Pb)("Cyan"),
      ...(0, HD.Pb)("Purple"),
      ...(0, HD.Pb)("Blue"),
      ...(0, HD.Pb)("Brown"),
      ...(0, HD.Pb)("Green"),
      ...(0, HD.Pb)("Black"),
      ...(0, HD.y)("Skull Banner", {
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
      ...(0, HD.y)("Rainbow Banner", {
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
      ...(0, HD.Hb)("Wood Trophy", {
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
      ...(0, HD.Hb)("Stone Trophy", {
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
      ...(0, HD.Hb)("Iron Trophy", {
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
      ...(0, HD.Hb)("Diamond Trophy", {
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
      ...(0, HD.Hb)("Moonstone Trophy", {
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
        jK: [5, 6, 8]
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
      ...(0, HD.Hb)("White Directional Arrow", {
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
      ...(0, HD.Hb)("Orange Directional Arrow", {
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
      ...(0, HD.Hb)("Magenta Directional Arrow", {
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
      ...(0, HD.Hb)("Light Blue Directional Arrow", {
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
      ...(0, HD.Hb)("Yellow Directional Arrow", {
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
      ...(0, HD.Hb)("Lime Directional Arrow", {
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
      ...(0, HD.Hb)("Pink Directional Arrow", {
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
      ...(0, HD.Hb)("Grey Directional Arrow", {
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
      ...(0, HD.Hb)("Light Grey Directional Arrow", {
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
      ...(0, HD.Hb)("Cyan Directional Arrow", {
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
      ...(0, HD.Hb)("Purple Directional Arrow", {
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
      ...(0, HD.Hb)("Blue Directional Arrow", {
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
      ...(0, HD.Hb)("Brown Directional Arrow", {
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
      ...(0, HD.Hb)("Green Directional Arrow", {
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
      ...(0, HD.Hb)("Red Directional Arrow", {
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
      ...(0, HD.Hb)("Black Directional Arrow", {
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
      ...(0, HD.Hb)("Vending Machine", {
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
      ...(0, HD.Hb)("_Vending Machine Top", {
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
      ...(0, HD.qb)("Torch", {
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
        jK: [14, 14, 12]
      }, {
        wallBlockModel: "torch_wall"
      }),
      ...(0, HD.L)((DD => `${DD} Torch`), {
        ttb: 300,
        harvestType: "cuttable",
        itemTexture: DD => `torch_${(0,PD.pd)(DD)}`,
        solid: !1,
        model: "CustomModel",
        modelScale: 8,
        customModelInfo: () => ({
          yOffset: -.5,
          unlit: !0
        }),
        blockModel: DD => `torch_${(0,PD.pd)(DD)}`,
        blockModelItem: !0,
        heldItemScale: 8,
        unlitStandaloneMesh: !0,
        rootMetaDesc: DD => `${DD} Torch|meta|rot1|bot`,
        jK: DD => PD.z[DD]
      }, (DD => `torch_wall_${(0,PD.pd)(DD)}`)),
      ...(0, HD.K)((DD => `${DD} Neon`), {
        ttb: 200,
        harvestType: "granule",
        soundType: {
          break: "glass",
          place: "stone"
        },
        textureInfo: DD => `neon_${(0,PD.pd)(DD)}`,
        unlitStandaloneMesh: !0,
        jK: DD => PD.z[DD]
      }),
      ...(0, HD.$)(),
      ...(0, HD.K)((DD => `Invisible ${DD} Light`), {
        ttb: 3e3,
        harvestType: "rock",
        soundType: {
          break: "glass",
          place: "stone"
        },
        textureInfo: "invisible_solid",
        transTex: !0,
        solid: !1,
        jK: DD => PD.z[DD],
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
        iR: 15,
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
      ...(0, HD.qb)("Glowing Mushroom", {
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
        jK: [8, 15, 15]
      }, {
        wallBlockModel: "glowing_mushroom_wall",
        yRotOffset: Math.PI / 2
      }),
      ...(0, HD.qb)("Crystal", {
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
        jK: [8, 15, 7],
        drops: null,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Crystal"
        },
        onMinedAura: 50
      }, {
        xRotOffset: -Math.PI / 2
      }),
      ...(0, HD.Hb)("Slime Trail", {
        ...XD,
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
      ...(0, HD.vb)("Pipe", "pipe", {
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
      ...(0, HD.v)(),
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
      ...(0, HD.Fb)(),
      ...(0, HD.vb)("Extractor Pipe", "extractor_pipe", {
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
      ...(0, HD.Sb)(),
      ...(0, HD.vb)("Wire", "wire", {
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
      ...(0, HD.Z)("Filter Pipe", "filter_pipe", "pz", {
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
      ...(0, HD.jb)("Merger Pipe", "merger_pipe", "pz", {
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
      ...(0, HD.ob)("Stalker"),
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
          "Golem Pickaxe": ND.k
        },
        description: {
          translationKey: "item:luniteOreDescription"
        },
        onMinedAura: 40,
        jK: [10, 3, 12]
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
      ...(0, HD.db)(),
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
      ...(0, HD.ob)("Crone"),
      ...(0, HD.ob)("Slime"),
      "Slime Trail|meta|rot1|Decaying": {
        ...XD
      },
      "Slime Trail|meta|rot2|Decaying": {
        ...XD
      },
      "Slime Trail|meta|rot3|Decaying": {
        ...XD
      },
      "Slime Trail|meta|rot4|Decaying": {
        ...XD
      },
      ...(0, HD.ob)("Iron Guardian"),
      ...(0, HD.ob)("Gold Guardian"),
      ...(0, HD.ob)("Diamond Guardian"),
      ...(0, HD.ob)("Moonstone Guardian"),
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
      ...(0, HD.Nb)("Dry Grass Slab", {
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
      ...(0, HD.qb)("Lantern", {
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
        jK: [15, 15, 13]
      }, {
        wallBlockModel: "lantern_wall",
        yRotOffset: -Math.PI,
        noCeilingVariant: !0
      }),
      ...(0, HD.Hb)("Lily Pad", {
        rootMetaDesc: "Lily Pad|meta|rot1",
        displayName: {
          translationKey: "item:lilyPad"
        },
        ttb: 300,
        itemTexture: "lily_pad",
        model: "rotatable",
        harvestType: "cuttable",
        solid: !0,
        oR: (0, cD.b)([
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
      ...(0, HD.ob)("Camel"),
      ...(0, HD.kb)("Camel", 8),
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
      ...(0, HD.t)(iD),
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
        xy: !0,
        drops: null,
        harvestType: "rock",
        jK: [6, 14, 4]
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
      ...(0, HD.Vb)(iD),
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
      ...(0, HD.rb)(),
      ...(0, HD.ob)("Tiki Terror"),
      ...(0, HD.bc)(BD),
      ...(0, HD.T)(),
      "Pure Coal Ore": {
        displayName: {
          translationKey: "item:pureCoalOre"
        },
        ttb: 27e3,
        textureInfo: "pure_coal_ore",
        harvestType: "rock",
        drops: "Coal",
        Bu: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Coal Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": ND.k
        },
        onMinedAura: 45,
        jK: [6, 6, 6]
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
        Bu: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Iron Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": ND.k
        },
        onMinedAura: 135,
        jK: [6, 6, 6]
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
        Bu: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Gold Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": ND.k
        },
        onMinedAura: 270,
        jK: [6, 6, 0]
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
        Bu: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Diamond Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": ND.k
        },
        onMinedAura: 360,
        jK: [2, 6, 6]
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
        Bu: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Moonstone Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": ND.k
        },
        onMinedAura: 450,
        jK: [6, 6, 6]
      },
      ...(0, HD.$b)(BD),
      ...(0, HD.ob)("Iron Goofy Golem"),
      ...(0, HD.ob)("Gold Goofy Golem"),
      ...(0, HD.ob)("Diamond Goofy Golem"),
      ...(0, HD.ob)("Moonstone Goofy Golem"),
      ...(0, HD.G)(),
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
        jK: [9, 15, 5]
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
      ...(0, kD.g)(),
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
        jK: [9, 3, 1]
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
      ...(0, HD.Y)(QD.k, zD),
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
      ...(0, HD.Kb)("Trading Terminal", {
        displayName: {
          translationKey: "item:tradingTerminal"
        },
        description: {
          translationKey: "item:tradingTerminalDescription"
        },
        ttb: 3e3,
        textureInfo: [{
          animTextures: [0, 1, 2, 3, 4, 5, 6, 7].map((DD => `trading_terminal_front${DD}`)),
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
        const DD = {};
        for (const {
            wood: ED,
            block: aD
          }
          of JD) DD[aD] = {
          displayName: {
            translationKey: `item:${(0,PD.nd)(aD)}`
          },
          ttb: 960,
          harvestType: "wood",
          ..."Maple" === ED ? {
            showInCreativeInven: !1
          } : {},
          ...oD(aD, (0, PD.pd)(aD), {
            rotatable: !1
          })
        };
        return DD
      }(),
      ...(0, TD.q)(),
      ... function() {
        const DD = {};
        for (const ED of ["White", "Light Grey", "Light Blue", "Cyan", "Green", "Lime", "Yellow", "Orange", "Magenta", "Red"]) DD[`INTERNAL_MESH_${ED} Directional Arrow`] = {
          ttb: 400,
          harvestType: "cuttable",
          model: "rotatable",
          solid: !1,
          blockModel: `${ED} Directional Arrow`,
          blockModelItem: !0,
          twoDBlockItem: !0,
          modelScale: 8,
          customModelInfo: {
            yOffset: -.5
          },
          drops: null
        };
        return DD
      }(),
      ...(0, vD.s)(),
      ... function() {
        const DD = {};
        for (const ED of RD) DD[ED] = {
          displayName: {
            translationKey: `item:${(0,PD.nd)(ED)}`
          },
          textureInfo: `${(0,PD.pd)(ED)}_top`,
          ttb: 600,
          harvestType: "wood",
          soundType: {
            break: "cloth",
            place: "cloth"
          },
          ...oD(ED, (0, PD.pd)(ED), {
            rotatable: !1
          })
        };
        return DD
      }(),
      ... function() {
        const DD = {};
        for (const ED of nD) DD[SD(ED)] = jD(ID, "gray_concrete", ED), DD[CD(ED)] = jD(uD, "white_concrete", ED);
        for (const ED of nD) DD[FD(ED)] = jD(yD, "yellow_concrete", ED);
        for (const ED of sD) DD[SD(ED)] = jD(ID, "gray_concrete", ED), DD[CD(ED)] = jD(uD, "white_concrete", ED), DD[FD(ED)] = jD(yD, "yellow_concrete", ED);
        return DD
      }(),
      ...(0, VD.l)(fD)
    };
    Object.assign(hD, (0, rD.c)(hD));
    let YD = {
      ...(0, bD.i)(),
      ...(0, vD.o)(),
      ... function() {
        const DD = {};
        return WD.k.forEach((ED => {
          DD[ED] = {
            ...LD(),
            jK: [...WD.g]
          }
        })), DD
      }(),
      ...(0, VD.h)(fD),
      ...(0, eD.A)(fD),
      ...(0, eD.G)(lD),
      ...(0, eD.y)(fD, lD),
      ...(0, bD.m)(),
      ...(0, bD.b)(),
      ...(0, bD.l)(),
      ...(0, bD.e)(),
      ...(0, eD.E)(fD, lD)
    };
    Object.assign(hD, YD);
    let UD = 1,
      pD = 0;
    const gD = [],
      ZD = [],
      OD = {},
      dD = [],
      DE = [(0, AD.n)((() => Object.keys(hD)), (DD => {
        if (UD > 65535) throw new Error(`block ID was ${UD}, which is over 65535 - there is a limit of 65535 block types!`);
        const ED = hD[DD];
        if (ED.id = UD, hD[UD] = ED, ED.name = DD, ED.stackable = !0, (0, GD.g)(hD, ED), "door" === hD[ED.meta.rootName].model) ED.oR = (0, HD.V)(ED.meta.rot, ED.meta.open, (0, rD.g)(ED.meta.metaStr));
        else if ("trapdoor" === hD[ED.meta.rootName].model) ED.oR = (0, HD.Xb)(ED.meta.rot, ED.meta.open);
        else {
          const DD = (0, wD.g)(ED, hD[ED.meta.rootName]);
          DD && (ED.oR = DD)
        }
        if ("object" === typeof ED.textureInfo && "animTextures" in ED.textureInfo) {
          var aD;
          const cD = [];
          ED.atlasIdx = cD, gD.push({
            blockName: DD,
            animTextures: ED.textureInfo.animTextures,
            atlasIndices: cD,
            animationInterval: null !== (aD = ED.textureInfo.animationInterval) && void 0 !== aD ? aD : 200
          })
        } else if (Array.isArray(ED.textureInfo)) {
          for (const aD of ED.textureInfo) {
            var cD;
            if ("object" !== typeof aD || !("animTextures" in aD)) continue;
            const ED = [];
            gD.push({
              blockName: DD,
              animTextures: aD.animTextures,
              atlasIndices: ED,
              animationInterval: null !== (cD = aD.animationInterval) && void 0 !== cD ? cD : 200
            })
          }
          ZD.push(DD)
        } else ZD.push(DD);
        UD++
      })), (0, AD.n)((() => gD), (DD => {
        let {
          blockName: ED,
          animTextures: aD,
          atlasIndices: cD
        } = DD;
        const mD = aD.length;
        if (Math.log(mD) / Math.log(2) % 1 !== 0) throw new Error(`${ED} has ${mD} animation states, which is not a power of 2`);
        OD[aD[0]] ??= pD++, cD.push(OD[aD[0]])
      })), (0, AD.n)((() => gD), (DD => {
        let {
          animTextures: ED,
          atlasIndices: aD,
          animationInterval: cD
        } = DD;
        dD[aD[0]] ??= {
          numAnimStates: ED.length,
          animStartIdx: pD,
          animationInterval: cD
        };
        for (let kD = 1; kD < ED.length; kD++) {
          var mD;
          const DD = ED[kD],
            cD = null !== (mD = OD[DD]) && void 0 !== mD ? mD : pD++;
          OD[DD] = cD, aD.push(cD)
        }
      })), (0, AD.n)((() => ZD), (DD => {
        var ED;
        const aD = hD[DD];
        aD.stackable = !0;
        const cD = hD[aD.meta.rootName],
          mD = null === (ED = cD.model) || void 0 === ED ? void 0 : ED.split("|")[0];
        if (aD.textureInfo && !cD.blockModel && (!mD || "Slab" === mD || "Stairs" === mD || "fence" === mD || "fenceGate" === mD))
          if ("string" === typeof aD.textureInfo) {
            const DD = aD.textureInfo;
            let ED = OD[DD];
            void 0 === ED && (ED = pD++, OD[DD] = ED), aD.atlasIdx = ED
          } else if (!Array.isArray(aD.textureInfo) || "number" !== typeof aD.textureInfo[0]) {
          const DD = aD.textureInfo;
          aD.atlasIdx = [];
          for (let ED = 0; ED < DD.length; ED++) {
            const cD = DD[ED],
              mD = "string" === typeof cD ? cD : cD.animTextures[0];
            let kD = OD[mD];
            void 0 === kD && (kD = pD++, OD[mD] = kD), aD.atlasIdx.push(kD)
          }
        }
      }))],
      EE = {},
      aE = {},
      cE = [(0, AD.n)((() => Object.values(hD)), (DD => {
        for (const ED of Array.isArray(DD.textureInfo) ? DD.textureInfo : [DD.textureInfo]) "object" === typeof ED && null !== ED && "animTextures" in ED && (0, MD.b)(ED)
      })), ...DE, (0, AD.n)((() => Object.keys(hD)), (DD => {
        var ED;
        const aD = hD[DD];
        EE[DD] = null !== (ED = EE[aD.id]) && void 0 !== ED ? ED : new ND.c(aD)
      })), (0, AD.n)((() => Object.keys(EE)), (DD => {
        const ED = DD.split("|");
        if ("meta" === ED[1]) {
          var aD;
          const cD = null !== (aD = aE[ED[0]]) && void 0 !== aD ? aD : [];
          cD.push(DD), aE[ED[0]] = cD
        }
      })), {
        Fy: () => 1,
        item: () => {
          ! function() {
            if (EE.Unloaded.id !== uE) throw new Error(`Unloaded's id is ${EE.Unloaded.id}, not UNLOADED_ID (${uE}): "Unloaded" must stay the first block in blockInitInfo`);
            const [DD, ED] = Object.entries(EE).at(-1);
            if (DD !== Object.keys(yE).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${DD}": ${ED.id},\nRemember that new blocks must come after existing blocks, at the end of blocksAfterDoubleDoors.`);
            Object.entries(yE).forEach((DD => {
              let [ED, aD] = DD;
              if (EE[ED].id !== aD) throw new Error(`${ED} id is not ${aD}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blocksAfterDoubleDoors`)
            }));
            for (const cD of tD.q) {
              const DD = (0, PD.Tb)(cD);
              if (!EE[DD]) throw new Error(`Missing Mob Spawner Block for mob type ${cD}: please add '...getMobSpawnerBlock("${cD}"),' to the end of blockInitInfo.ts`)
            }
            for (const cD of KD.i) {
              var aD;
              if (null === (aD = KD.g[cD]) || void 0 === aD || !aD.supportsFriendship) continue;
              const DD = (0, PD.Pb)(cD);
              if (!EE[DD]) throw new Error(`Missing Mob Painting Block for mob type ${cD}: please add '...getMobPaintingBlock("${cD}"),' to the end of blockInitInfo`)
            }
          }()
        }
      }],
      mE = new AD.b(cE, (() => {
        vE = EE, nE = aE, kE = OD, TE = dD, hD = null, YD = null, gD.length = 0, ZD.length = 0
      }), "blockDefinitions");
    let kE = (0, AD.f)(OD, mE),
      TE = (0, AD.f)(dD, mE),
      vE = (0, AD.f)(EE, mE),
      nE = (0, AD.f)(aE, mE);
    const sE = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (DD === qD.b) return 0;
        const aD = (0, mD.b)(vE, DD);
        if (aD) return aD.id;
        const cD = (0, mD.b)(vE, DD.split("|")[0]);
        if (cD && DD === cD.rootMetaDesc) return cD.id;
        if (!ED) throw new Error(`Invalid block name. You sent ${DD}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      },
      IE = DD => 0 === DD ? qD.b : vE[DD].name;
    const uE = 1,
      yE = {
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
    (0, AD.j)() ? (0, AD.c)(mE) : mE.finish()
  },
  10624: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      c: () => ID,
      f: () => nD,
      j: () => sD,
      n: () => vD
    });
    const cD = 8,
      mD = 15,
      kD = 100;
    class TD {
      constructor(DD, ED, aD) {
        this.steps = DD, this.onDone = ED, this.markName = aD, this.stepIndex = 0, this.itemIndex = 0, this.itemCount = -1, this.running = !1, this.failure = null, this.isDone = !1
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
      runSlice(DD) {
        if (null !== this.failure) throw this.failure.error;
        return this.isDone || this.running ? this.isDone : this.run(DD)
      }
      run(DD) {
        this.running = !0;
        const ED = DD === 1 / 0 ? 0 : performance.now(),
          aD = () => DD !== 1 / 0 && performance.now() - ED >= DD;
        let cD = 0;
        try {
          for (; this.stepIndex < this.steps.length;) {
            const DD = this.steps[this.stepIndex];
            if (this.itemCount < 0) {
              if (cD > 0 && aD()) return !1;
              this.itemCount = DD.Fy()
            }
            for (; this.itemIndex < this.itemCount;)
              if (DD.item(this.itemIndex), this.itemIndex++, cD++, cD % 64 === 0 && aD()) return !1;
            this.stepIndex++, this.itemIndex = 0, this.itemCount = -1
          }
          return this.onDone(), this.isDone = !0, this.mark("done"), !0
        } catch (mD) {
          throw this.failure = {
            error: mD
          }, mD
        } finally {
          this.running = !1
        }
      }
      mark(DD) {
        if (void 0 !== this.markName && "undefined" !== typeof performance && "function" === typeof performance.mark) try {
          performance.mark(`${this.markName}:${DD}`)
        } catch {}
      }
    }

    function vD(DD, ED) {
      let aD = [];
      return {
        Fy: () => (aD = DD(), aD.length),
        item: DD => {
          ED(aD[DD]), DD === aD.length - 1 && (aD = [])
        }
      }
    }

    function nD(DD, ED) {
      return new Proxy(DD, {
        get: (DD, aD) => (ED.finish(), Reflect.get(DD, aD)),
        has: (DD, aD) => (ED.finish(), Reflect.has(DD, aD)),
        ownKeys: DD => (ED.finish(), Reflect.ownKeys(DD)),
        getOwnPropertyDescriptor: (DD, aD) => (ED.finish(), Reflect.getOwnPropertyDescriptor(DD, aD)),
        set: (DD, aD, cD) => (ED.finish(), Reflect.set(DD, aD, cD)),
        defineProperty: (DD, aD, cD) => (ED.finish(), Reflect.defineProperty(DD, aD, cD)),
        deleteProperty: (DD, aD) => (ED.finish(), Reflect.deleteProperty(DD, aD))
      })
    }

    function sD() {
      return "undefined" !== typeof window && "undefined" !== typeof document
    }

    function ID(DD) {
      var ED;
      let {
        sliceMs: aD = cD,
        waitMs: TD = kD,
        after: vD
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const nD = globalThis,
        sD = null !== (ED = nD.nativeRequestIdleCallback) && void 0 !== ED ? ED : nD.requestIdleCallback,
        ID = ED => {
          const cD = void 0 === ED || ED.didTimeout ? aD : Math.min(ED.timeRemaining(), mD),
            kD = void 0 === vD || vD.done ? DD : vD;
          kD.failed || kD.runSlice(cD) && kD === DD || uD()
        },
        uD = "function" === typeof sD ? () => {
          sD.call(globalThis, ID, {
            timeout: TD
          })
        } : () => {
          setTimeout((() => {
            ID()
          }), 0)
        };
      uD()
    }
  },
  10531: (DD, ED, aD) => {
    aD.d(ED, {
      $: () => bE,
      $b: () => rD,
      Bb: () => WE,
      C: () => FD,
      Db: () => ZD,
      Fb: () => SE,
      G: () => mE,
      Hb: () => zD,
      K: () => jE,
      Kb: () => YD,
      L: () => eE,
      Nb: () => AD,
      P: () => VD,
      Pb: () => CE,
      S: () => jD,
      Sb: () => OD,
      T: () => hD,
      V: () => WD,
      Vb: () => KD,
      Xb: () => MD,
      Y: () => UD,
      Z: () => LD,
      b: () => cE,
      bc: () => QD,
      d: () => BD,
      db: () => EE,
      fb: () => CD,
      fc: () => uE,
      h: () => TE,
      i: () => IE,
      jb: () => xD,
      jc: () => yE,
      kb: () => gD,
      m: () => nE,
      mc: () => ND,
      ob: () => pD,
      q: () => sE,
      qb: () => VE,
      r: () => GD,
      rb: () => lD,
      t: () => tD,
      v: () => DE,
      vb: () => iD,
      xb: () => SD,
      y: () => qD
    });
    var cD = aD(10511),
      mD = aD(10539),
      kD = aD(10543),
      TD = aD(10559),
      vD = aD(10564),
      nD = aD(10571),
      sD = aD(6891),
      ID = aD(148),
      uD = aD(10551),
      yD = aD(428);

    function SD(DD, ED, aD, cD) {
      const mD = {
          ...ED
        },
        kD = {};
      for (let vD = 0; vD < aD.length; vD++) {
        var TD;
        Object.assign(kD, {
          [`${DD}_stage${vD+1}`]: Object.assign({
            ...mD
          }, {
            textureInfo: aD[vD]
          }, null !== (TD = null === cD || void 0 === cD ? void 0 : cD[vD + 1]) && void 0 !== TD ? TD : {})
        })
      }
      return kD
    }

    function CD(DD, ED) {
      console.assert("meta|rot1|empty" === ED.rootMetaDesc.split("|").slice(1).join("|"), "mailbox root block .rootMetaDesc must be |meta|rot1|empty");
      const aD = {
        ...ED
      };
      delete aD.rootMetaDesc;
      const cD = {
          ...aD
        },
        mD = {
          ...aD
        },
        kD = {
          ...aD
        };
      Object.assign(cD, {
        texturePerSide: [0, 1, 1, 1, 1, 1]
      }), Object.assign(mD, {
        texturePerSide: [1, 1, 1, 1, 1, 0]
      }), Object.assign(kD, {
        texturePerSide: [1, 0, 1, 1, 1, 1]
      });
      const TD = ["mailbox_front_full", "mailbox_side"];
      return {
        [DD]: ED,
        [`${DD}|meta|rot2|empty`]: {
          ...cD
        },
        [`${DD}|meta|rot3|empty`]: {
          ...mD
        },
        [`${DD}|meta|rot4|empty`]: {
          ...kD
        },
        [`${DD}|meta|rot1|full`]: Object.assign({
          ...aD
        }, {
          textureInfo: TD
        }),
        [`${DD}|meta|rot2|full`]: Object.assign({
          ...cD
        }, {
          textureInfo: TD
        }),
        [`${DD}|meta|rot3|full`]: Object.assign({
          ...mD
        }, {
          textureInfo: TD
        }),
        [`${DD}|meta|rot4|full`]: Object.assign({
          ...kD
        }, {
          textureInfo: TD
        })
      }
    }

    function FD(DD, ED) {
      console.assert("meta|rot1|books6" === ED.rootMetaDesc.split("|").slice(1).join("|"), "bookshelf root block .rootMetaDesc must be |meta|rot1|books6");
      const aD = {
        ...ED
      };
      delete aD.rootMetaDesc;
      const cD = {
          ...aD
        },
        mD = {
          ...aD
        },
        kD = {
          ...aD
        },
        TD = {
          0: ["bookshelf_empty", "planks_maple"],
          1: ["bookshelf_1", "planks_maple"],
          2: ["bookshelf_2", "planks_maple"],
          3: ["bookshelf_3", "planks_maple"],
          4: ["bookshelf_4", "planks_maple"],
          5: ["bookshelf_5", "planks_maple"]
        };
      Object.assign(cD, {
        texturePerSide: [0, 0, 1, 1, 1, 1]
      }), Object.assign(mD, {
        texturePerSide: [1, 1, 1, 1, 0, 0]
      }), Object.assign(kD, {
        texturePerSide: [0, 0, 1, 1, 1, 1]
      });
      const vD = {
        [DD]: ED,
        [`${DD}|meta|rot2|books6`]: {
          ...cD
        },
        [`${DD}|meta|rot3|books6`]: {
          ...mD
        },
        [`${DD}|meta|rot4|books6`]: {
          ...kD
        },
        [`Empty ${DD}`]: Object.assign({
          ...aD
        }, {
          textureInfo: TD[0],
          description: {
            translationKey: "item:emptyBookshelfDescription"
          },
          rootMetaDesc: `Empty ${DD}|meta|rot1|books0`
        }),
        [`Empty ${DD}|meta|rot2|books0`]: Object.assign({
          ...cD
        }, {
          textureInfo: TD[0]
        }),
        [`Empty ${DD}|meta|rot3|books0`]: Object.assign({
          ...mD
        }, {
          textureInfo: TD[0]
        }),
        [`Empty ${DD}|meta|rot4|books0`]: Object.assign({
          ...kD
        }, {
          textureInfo: TD[0]
        })
      };
      for (let nD = 1; nD <= 5; nD++) Object.assign(vD, {
        [`${DD}|meta|rot1|books${nD}`]: Object.assign({
          ...aD
        }, {
          textureInfo: TD[nD]
        })
      }), Object.assign(vD, {
        [`${DD}|meta|rot2|books${nD}`]: Object.assign({
          ...cD
        }, {
          textureInfo: TD[nD]
        })
      }), Object.assign(vD, {
        [`${DD}|meta|rot3|books${nD}`]: Object.assign({
          ...mD
        }, {
          textureInfo: TD[nD]
        })
      }), Object.assign(vD, {
        [`${DD}|meta|rot4|books${nD}`]: Object.assign({
          ...kD
        }, {
          textureInfo: TD[nD]
        })
      });
      return vD
    }

    function jD() {
      const DD = {};
      for (const ED of ID.yc) {
        const aD = `${ED.toLowerCase().split(" ").join("_")}_concrete`;
        Object.assign(DD, AD(`${ED} Concrete Slab`, {
          displayName: {
            translationKey: `item:${(0,ID.nd)(ED)}ConcreteSlab`
          },
          ttb: 1080,
          textureInfo: aD,
          model: "Slab",
          harvestType: "rock",
          slabFullBlock: `${ED} Concrete`,
          rootMetaDesc: `${ED} Concrete Slab|meta|rot1|bot`
        }))
      }
      return DD
    }

    function VD(DD, ED, aD, cD, mD, kD) {
      const TD = {};
      for (const vD of ID.yc) {
        const nD = DD.replace("$colour$", vD);
        let sD;
        sD = Array.isArray(aD) ? {
          textureInfo: aD.map((DD => DD.replace("$colour$", (0, ID.pd)(vD)))),
          texturePerSide: [0, 0, 1, 1, 0, 0]
        } : {
          textureInfo: aD.replace("$colour$", (0, ID.pd)(vD))
        }, Object.assign(TD, AD(nD, {
          displayName: {
            translationKey: cD,
            params: {
              colour: `$t(colour:${(0,ID.pd)(vD)})`
            }
          },
          description: {
            translationKey: mD,
            params: {
              colour: `$t(colour:${(0,ID.pd)(vD)})`
            }
          },
          model: "Slab",
          slabFullBlock: ED.replace("$colour$", vD),
          ...sD,
          rootMetaDesc: `${nD}|meta|rot1|bot`,
          ...kD
        }))
      }
      return TD
    }
    const eD = {
        bot: (0, cD.b)([
          [
            [0, 0, 0],
            [8, 4, 8]
          ]
        ]),
        top: (0, cD.b)([
          [
            [0, 4, 0],
            [8, 8, 8]
          ]
        ]),
        side1: (0, cD.b)([
          [
            [0, 0, 0],
            [8, 8, 4]
          ]
        ]),
        side2: (0, cD.b)([
          [
            [0, 0, 0],
            [4, 8, 8]
          ]
        ]),
        side3: (0, cD.b)([
          [
            [0, 0, 4],
            [8, 8, 8]
          ]
        ]),
        side4: (0, cD.b)([
          [
            [4, 0, 0],
            [8, 8, 8]
          ]
        ])
      },
      bD = [(0, cD.b)([
        [
          [0, 0, 7],
          [8, 8, 8]
        ]
      ]), (0, cD.b)([
        [
          [7, 0, 0],
          [8, 8, 8]
        ]
      ]), (0, cD.b)([
        [
          [0, 0, 0],
          [8, 8, 1]
        ]
      ]), (0, cD.b)([
        [
          [0, 0, 0],
          [1, 8, 8]
        ]
      ])];

    function WD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      return bD[((0, sD.b)(DD, ED, aD) - 1 + Number(ED)) % 4]
    }
    const wD = (0, cD.b)([
      [
        [0, 7, 0],
        [8, 8, 8]
      ]
    ]);

    function MD(DD, ED) {
      return ED ? bD[(DD + 1) % 4] : wD
    }

    function AD(DD, ED) {
      console.assert("meta|rot1|bot" === ED.rootMetaDesc.split("|").slice(1).join("|"), "slab root block .rootMetaDesc must be |meta|rot1|bot");
      const aD = {
        ...ED
      };
      return delete aD.rootMetaDesc, {
        [DD]: {
          ...ED,
          oR: eD.bot
        },
        [`${DD}|meta|rot1|top`]: {
          ...aD,
          oR: eD.top
        },
        [`${DD}|meta|rot1|side`]: {
          ...aD,
          oR: eD.side1
        },
        [`${DD}|meta|rot2|side`]: {
          ...aD,
          oR: eD.side2
        },
        [`${DD}|meta|rot3|side`]: {
          ...aD,
          oR: eD.side3
        },
        [`${DD}|meta|rot4|side`]: {
          ...aD,
          oR: eD.side4
        }
      }
    }

    function PD(DD, ED) {
      const aD = {
          ...ED,
          model: "Stairs"
        },
        cD = {};
      for (const kD of ["bot", "top"])
        for (let ED = 1; ED <= 4; ED++) {
          const TD = mD.k[kD][ED - 1];
          1 === ED && "bot" === kD ? cD[DD] = {
            ...aD,
            rootMetaDesc: `${DD}|meta|rot1|bot`,
            oR: TD
          } : cD[`${DD}|meta|rot${ED}|${kD}`] = {
            ...aD,
            oR: TD
          }
        }
      return cD
    }

    function ND(DD, ED) {
      return {
        name: DD,
        data: ED
      }
    }

    function GD(DD, ED) {
      return ID.yc.map((aD => ND(`${aD} ${DD} Stairs`, ED(aD))))
    }

    function tD(DD) {
      const ED = {};
      for (const {
          name: aD,
          data: cD
        }
        of DD) Object.assign(ED, PD(aD, cD));
      return ED
    }

    function KD(DD) {
      const ED = {};
      for (const {
          name: aD,
          data: cD
        }
        of DD) {
        const DD = {
          ...cD,
          model: "Stairs"
        };
        for (const cD of ["bot", "top"])
          for (const kD of uD.j)
            for (let TD = 1; TD <= 4; TD++) ED[`${aD}|meta|rot${TD}|${cD}|${kD}`] = {
              ...DD,
              oR: mD.m[cD][kD][TD - 1]
            }
      }
      return ED
    }

    function HD(DD, ED) {
      const aD = `_${DD} Top`,
        cD = {};
      for (const mD of [0, TD.j])
        for (const kD of TD.i) cD[(0, TD.m)(DD, kD | mD)] = {
          ...ED,
          model: "fence",
          oR: TD.p[kD],
          attachedTop: (0, TD.m)(aD, kD)
        };
      for (const mD of TD.i) cD[(0, TD.m)(aD, mD)] = {
        ...ED,
        model: "fence",
        oR: TD.q[mD],
        canBePlacedOver: !0,
        drops: null
      };
      return cD
    }

    function QD(DD) {
      const ED = {};
      for (const aD of DD) {
        const DD = `${aD} Fence`;
        Object.assign(ED, HD(DD, {
          displayName: {
            translationKey: `item:${(0,ID.nd)(DD)}`
          },
          ttb: 1800,
          textureInfo: `planks_${aD.toLowerCase()}`,
          itemTexture: `${aD.toLowerCase()}_fence`,
          harvestType: "wood"
        }))
      }
      return ED
    }

    function rD(DD) {
      const ED = {};
      for (const aD of DD) {
        const DD = `${aD} Fence Gate`,
          cD = `_${DD} Top`,
          mD = {
            displayName: {
              translationKey: `item:${(0,ID.nd)(DD)}`
            },
            ttb: 1800,
            textureInfo: `planks_${aD.toLowerCase()}`,
            itemTexture: `${aD.toLowerCase()}_fence_gate`,
            harvestType: "wood",
            model: vD.c
          };
        for (const {
            rot: aD,
            open: kD
          }
          of vD.e) ED[(0, vD.f)(DD, aD, kD)] = {
          ...mD,
          ...1 !== aD || kD ? {} : {
            rootMetaDesc: `${DD}|meta|rot1|closed`
          },
          oR: (0, vD.k)(!1, aD, kD),
          attachedTop: (0, vD.f)(cD, aD, kD)
        };
        for (const {
            rot: aD,
            open: kD
          }
          of vD.e) ED[(0, vD.f)(cD, aD, kD)] = {
          ...mD,
          ...1 !== aD || kD ? {} : {
            rootMetaDesc: `${cD}|meta|rot1|closed`
          },
          oR: (0, vD.k)(!0, aD, kD),
          canBePlacedOver: !0,
          drops: null
        }
      }
      return ED
    }

    function qD(DD, ED) {
      console.assert("meta|rot1|bot" === ED.rootMetaDesc.split("|").slice(1).join("|"), "banner root block .rootMetaDesc must be |meta|rot1|bot");
      const aD = {
        ...ED
      };
      delete aD.rootMetaDesc;
      const cD = {
          ...aD,
          blockModel: `_${DD} Hanging`
        },
        mD = `_${DD} Flag`,
        kD = {
          ...ED,
          drops: DD,
          rootMetaDesc: `${mD}|meta|rot1|top`,
          blockModel: `${mD} Hanging`
        },
        TD = {
          ...kD
        };
      delete TD.rootMetaDesc;
      const vD = {
        ...TD,
        blockModel: mD
      };
      return {
        [DD]: ED,
        [`${DD}|meta|rot2|bot`]: {
          ...aD
        },
        [`${DD}|meta|rot3|bot`]: {
          ...aD
        },
        [`${DD}|meta|rot4|bot`]: {
          ...aD
        },
        [mD]: kD,
        [`${mD}|meta|rot2|top`]: {
          ...TD
        },
        [`${mD}|meta|rot3|top`]: {
          ...TD
        },
        [`${mD}|meta|rot4|top`]: {
          ...TD
        },
        [`${mD}|meta|rot1|side`]: {
          ...TD
        },
        [`${mD}|meta|rot2|side`]: {
          ...TD
        },
        [`${mD}|meta|rot3|side`]: {
          ...TD
        },
        [`${mD}|meta|rot4|side`]: {
          ...TD
        },
        [`${mD}|meta|rot1|bot`]: {
          ...vD
        },
        [`${mD}|meta|rot2|bot`]: {
          ...vD
        },
        [`${mD}|meta|rot3|bot`]: {
          ...vD
        },
        [`${mD}|meta|rot4|bot`]: {
          ...vD
        },
        [`${DD}|meta|rot1|top`]: {
          ...cD
        },
        [`${DD}|meta|rot2|top`]: {
          ...cD
        },
        [`${DD}|meta|rot3|top`]: {
          ...cD
        },
        [`${DD}|meta|rot4|top`]: {
          ...cD
        },
        [`${DD}|meta|rot1|side`]: {
          ...cD
        },
        [`${DD}|meta|rot2|side`]: {
          ...cD
        },
        [`${DD}|meta|rot3|side`]: {
          ...cD
        },
        [`${DD}|meta|rot4|side`]: {
          ...cD
        }
      }
    }
    const BD = ["nx", "ny", "nz", "px", "py", "pz"];

    function JD(DD, ED) {
      const [aD, cD] = DD < ED ? [DD, ED] : [ED, DD];
      return `${aD}_${cD}`
    }

    function RD(DD) {
      return DD[1]
    }

    function XD(DD, ED, aD) {
      return RD(ED) === RD(aD) ? `${DD}_straight_${RD(ED)}` : `${DD}_elbow_${JD(ED,aD)}`
    }

    function oD(DD, ED, aD, cD, mD) {
      const kD = `meta|${cD}|none`;
      if (mD.rootMetaDesc.split("|").slice(1).join("|") !== kD) throw new Error(`${DD} root hub pipe .rootMetaDesc must be |${kD}, got "${mD.rootMetaDesc}"`);
      if (void 0 !== mD.blockModel) throw new Error(`${DD} root hub pipe data must NOT set blockModel - the builder fills it per-variant`);
      const TD = DD => {
          const ED = {
            ...mD,
            blockModel: DD
          };
          return delete ED.rootMetaDesc, ED
        },
        vD = {
          [DD]: {
            ...mD,
            blockModel: `${ED}_${cD}_${aD}`
          }
        };
      for (const nD of BD) nD !== aD && (vD[`${DD}|meta|${cD}|${nD}`] = TD(`${ED}_${cD}_${nD}`));
      return vD
    }

    function LD(DD, ED, aD, cD) {
      return oD(DD, ED, aD, "input", cD)
    }

    function xD(DD, ED, aD, cD) {
      return oD(DD, ED, aD, "output", cD)
    }

    function iD(DD, ED, aD) {
      console.assert("meta|conn|none" === aD.rootMetaDesc.split("|").slice(1).join("|"), `${DD} root pipe .rootMetaDesc must be |meta|conn|none`), console.assert(void 0 === aD.blockModel, `${DD} root pipe data must NOT set blockModel - the builder fills it per-variant`);
      const cD = DD => {
          const ED = {
            ...aD,
            blockModel: DD
          };
          return delete ED.rootMetaDesc, ED
        },
        mD = {
          [DD]: {
            ...aD,
            blockModel: `${ED}_isolated`
          }
        };
      for (const kD of BD) mD[`${DD}|meta|conn|${kD}`] = cD(`${ED}_end_${kD}`);
      for (let kD = 0; kD < BD.length; kD++)
        for (let aD = kD + 1; aD < BD.length; aD++) {
          const [TD, vD] = [BD[kD], BD[aD]];
          mD[`${DD}|meta|conn|${JD(TD,vD)}`] = cD(XD(ED, TD, vD))
        }
      return mD
    }

    function zD(DD, ED) {
      console.assert("meta|rot1" === ED.rootMetaDesc.split("|").slice(1).join("|"), `${DD} root block .rootMetaDesc must be |meta|rot1`);
      const aD = {
        ...ED
      };
      return delete aD.rootMetaDesc, {
        [DD]: ED,
        [`${DD}|meta|rot2`]: {
          ...aD
        },
        [`${DD}|meta|rot3`]: {
          ...aD
        },
        [`${DD}|meta|rot4`]: {
          ...aD
        }
      }
    }
    const fD = {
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

    function lD() {
      const DD = {},
        ED = ["", "Top", "Bottom", "Left", "Right", "Top Left", "Top Right", "Bottom Left", "Bottom Right"];
      for (const aD of ["Standing", "Wall"])
        for (const cD of "Standing" === aD ? [...ED, "Leg"] : ED) {
          const ED = `Noticeboard ${aD}${cD?` ${cD}`:""}`;
          Object.assign(DD, zD(ED, {
            ...fD,
            displayName: {
              translationKey: `item:${(0,ID.nd)(ED)}`
            },
            rootMetaDesc: `${ED}|meta|rot1`,
            blockModel: (0, ID.pd)(ED),
            itemTexture: (0, ID.pd)(ED)
          }))
        }
      return DD
    }

    function hD() {
      const DD = {};
      for (const {
          root: ED,
          blockModelPrefix: aD
        }
        of kD.j) {
        const cD = {
          ...fD,
          displayName: {
            translationKey: `item:${(0,ID.nd)(kD.l)}`
          },
          drops: kD.l,
          itemTexture: "noticeboard",
          customModelInfo: {
            yOffset: -.5,
            yRotOffset: Math.PI
          }
        };
        for (let mD = 1; mD <= 4; mD++)
          for (const TD of kD.b) {
            const vD = (0, kD.d)(ED, mD, TD),
              nD = `${aD}${kD.r[TD]}`;
            DD[vD] = vD === ED ? {
              ...cD,
              rootMetaDesc: `${ED}|meta|rot1`,
              blockModel: nD
            } : {
              ...cD,
              blockModel: nD
            }
          }
      }
      return DD
    }

    function YD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [
        [1, 1, 2, 2, 0, 1],
        [0, 1, 2, 2, 1, 1],
        [1, 1, 2, 2, 1, 0],
        [1, 0, 2, 2, 1, 1]
      ];
      console.assert("meta|rot1" === ED.rootMetaDesc.split("|").slice(1).join("|"), "threeTexRotBlock root block .rootMetaDesc must be |meta|rot1");
      const cD = {
        ...ED
      };
      return delete cD.rootMetaDesc, {
        [DD]: {
          ...ED,
          texturePerSide: aD[0]
        },
        [`${DD}|meta|rot2`]: {
          ...cD,
          texturePerSide: aD[1]
        },
        [`${DD}|meta|rot3`]: {
          ...cD,
          texturePerSide: aD[2]
        },
        [`${DD}|meta|rot4`]: {
          ...cD,
          texturePerSide: aD[3]
        }
      }
    }

    function UD(DD, ED) {
      const aD = ["chest_double_front_lo", "chest_double_front_hi", "chest_side", "chest_double_top_1_lo", "chest_double_top_1_hi", "chest_double_top_2_lo", "chest_double_top_2_hi", "chest_double_back_lo", "chest_double_back_hi"],
        cD = {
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
        mD = {};
      for (const kD of nD.i)
        for (let TD = 1; TD <= 4; TD++) mD[(0, nD.b)(DD, TD, kD)] = {
          ...ED,
          textureInfo: aD,
          texturePerSide: cD[kD][TD - 1]
        };
      return mD
    }

    function pD(DD) {
      const ED = (0, ID.Tb)(DD),
        aD = yD.u.includes(DD) || yD.f.includes(DD) ? "passive" : yD.x.has(DD) ? "hostile" : "neutral";
      return {
        [ED]: {
          displayName: {
            translationKey: `item:${(0,ID.nd)(DD)}MobSpawnerBlock`
          },
          description: {
            translationKey: `item:${(0,ID.nd)(DD)}MobSpawnerBlockDescription`
          },
          itemTexture: `${(0,ID.pd)(DD)}_spawner_block_icon`,
          ttb: 5e3,
          textureInfo: [`mob_spawner_${aD}_block_side`, "mob_spawner_block_top"],
          texturePerSide: [0, 0, 1, 1, 0, 0],
          transTex: !0,
          harvestType: "rock",
          drops: null,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: ED
          },
          particlesIgnoreBlack: !0,
          onMinedAura: 75,
          twoDBlockItem: !0
        }
      }
    }

    function gD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
      const aD = (0, ID.Pb)(DD),
        cD = `${(0,ID.pd)(DD)}_painting`,
        mD = DD.replaceAll(" ", "_") + " Painting";
      return {
        ...zD(`_${aD} Top Left`, {
          ttb: 240,
          itemTexture: cD,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `_${aD} Top Left|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: ED,
          blockModel: `_${mD} Top Left`,
          heldItemGlb: mD,
          drops: aD
        }),
        ...zD(`_${aD} Top Right`, {
          ttb: 240,
          itemTexture: cD,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `_${aD} Top Right|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: ED,
          blockModel: `_${mD} Top Right`,
          heldItemGlb: mD,
          drops: aD
        }),
        ...zD(`${aD}`, {
          ttb: 240,
          itemTexture: cD,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `${aD}|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: ED,
          blockModel: `_${mD} Bottom Left`,
          heldItemGlb: mD,
          drops: aD
        }),
        ...zD(`_${aD} Bottom Right`, {
          ttb: 240,
          itemTexture: cD,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `_${aD} Bottom Right|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: ED,
          blockModel: `_${mD} Bottom Right`,
          heldItemGlb: mD,
          drops: aD
        })
      }
    }

    function ZD(DD, ED, aD, cD, mD) {
      const kD = `_${DD} Back`,
        TD = `_${DD} Dish`,
        vD = 3e3,
        nD = "rock",
        sD = "Radar";
      return {
        ...YD(DD, {
          displayName: {
            translationKey: `item:${(0,ID.nd)(DD)}`
          },
          ttb: vD,
          itemTexture: aD,
          textureInfo: "string" === typeof mD ? [cD, mD, "radar_bottom"] : mD.textureInfo,
          harvestType: nD,
          drops: sD,
          twoDBlockItem: !0,
          rootMetaDesc: `${DD}|meta|rot1`
        }, "object" === typeof mD ? mD.texturesPerSide : [
          [0, 0, 1, 2, 0, 0],
          [0, 0, 1, 2, 0, 0],
          [0, 0, 1, 2, 0, 0],
          [0, 0, 1, 2, 0, 0]
        ]),
        ...zD(kD, {
          ttb: vD,
          textureInfo: [cD, "radar_bottom"],
          texturePerSide: [0, 0, 1, 1, 0, 0],
          harvestType: nD,
          drops: sD,
          rootMetaDesc: `${kD}|meta|rot1`
        }),
        ...zD(TD, {
          ttb: vD,
          model: "rotatable",
          harvestType: nD,
          drops: sD,
          rootMetaDesc: `${TD}|meta|rot1`,
          particlesIgnoreBlack: !0,
          modelScale: 8,
          customModelInfo: {
            yOffset: -.5
          },
          solid: !1,
          blockModel: ED
        })
      }
    }

    function OD() {
      const DD = "Solar Panel",
        ED = [DD, "_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"],
        aD = {
          ttb: 2400,
          textureInfo: ["solar_panel_side", "solar_panel_top", "solar_panel_bottom"],
          texturePerSide: [0, 0, 1, 2, 0, 0],
          harvestType: "rock"
        },
        cD = {};
      for (const mD of ED) {
        const ED = mD === DD ? {
          displayName: {
            translationKey: "item:solarPanel"
          },
          description: {
            translationKey: "item:solarPanelDescription"
          },
          itemTexture: "solar_panel"
        } : {
          drops: DD
        };
        Object.assign(cD, zD(mD, {
          ...aD,
          rootMetaDesc: `${mD}|meta|rot1`,
          ...ED
        }))
      }
      return cD
    }

    function dD(DD) {
      const {
        root: ED,
        cells: aD,
        displayNameKey: cD,
        descriptionKey: mD,
        itemTexture: kD
      } = DD, TD = {
        ttb: 3600,
        model: "rotatable",
        modelScale: 8,
        harvestType: "rock",
        particlesIgnoreBlack: !0,
        altActionable: !0
      }, vD = {};
      for (const [nD, sD] of aD) {
        const DD = nD === ED ? {
          displayName: {
            translationKey: cD
          },
          description: {
            translationKey: mD
          },
          itemTexture: kD
        } : {
          drops: ED
        };
        Object.assign(vD, zD(nD, {
          ...TD,
          blockModel: sD,
          rootMetaDesc: `${nD}|meta|rot1`,
          ...DD
        }))
      }
      return vD
    }

    function DE() {
      return dD({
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

    function EE() {
      return dD({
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
    const aE = "Cannon",
      cE = [{
        block: aE,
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

    function mE() {
      const DD = {
          ttb: 3600,
          model: "rotatable",
          modelScale: 8,
          harvestType: "rock",
          particlesIgnoreBlack: !0,
          customModelInfo: {
            yOffset: -.5
          }
        },
        ED = {};
      for (const {
          block: aD,
          blockModel: cD
        }
        of cE) {
        const mD = aD === aE ? {
          displayName: {
            translationKey: "item:cannon"
          },
          blockModelItem: !0,
          heldItemScale: 4
        } : {
          drops: aE
        };
        Object.assign(ED, zD(aD, {
          ...DD,
          blockModel: cD,
          rootMetaDesc: `${aD}|meta|rot1`,
          ...mD
        }))
      }
      return ED
    }
    const kE = "Rocket Ship",
      TE = ["southwest", "southeast", "northwest", "northeast"],
      vE = 5,
      nE = vE,
      sE = Array.from({
        length: vE
      }, ((DD, ED) => ED + 1)),
      IE = {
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

    function uE(DD, ED) {
      const aD = DD[0].toUpperCase() + DD.slice(1);
      return `_${kE} ${aD} L${ED}`
    }

    function yE(DD) {
      return 1 === DD ? kE : `${kE} S${DD}`
    }

    function SE() {
      const DD = {
          ttb: 3600,
          model: "CustomModel",
          modelScale: 8,
          harvestType: "rock",
          particlesIgnoreBlack: !0,
          altActionable: !0
        },
        ED = ED => ({
          ...DD,
          blockModel: "rocket_southwest_1",
          displayName: {
            translationKey: 1 === ED ? "item:rocketShip" : `item:rocketShipS${ED}`
          },
          description: {
            translationKey: "item:rocketShipDescription"
          },
          itemTexture: "rocket",
          drops: null
        }),
        aD = {
          [kE]: ED(1)
        };
      for (const cD of TE)
        for (let ED = 1; ED <= vE; ED++) "southwest" === cD && 1 === ED || (aD[uE(cD, ED)] = {
          ...DD,
          blockModel: `rocket_${cD}_${ED}`,
          drops: null
        });
      for (let cD = 2; cD <= nE; cD++) aD[yE(cD)] = {
        ...ED(cD),
        heldItemGlb: kE
      };
      return aD["INTERNAL_MESH_Rocket Ship Full"] = {
        ttb: 3600,
        harvestType: "rock",
        blockModel: "rocket_full",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 8,
        drops: null
      }, aD
    }

    function CE(DD) {
      const ED = {
        displayName: {
          translationKey: `item:small${DD.replaceAll(" ","")}Pod`
        },
        ttb: 300,
        itemTexture: `small_pod_${(0,ID.pd)(DD)}_icon`,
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
        [`Small ${DD} Pod`]: {
          ...ED,
          blockModel: `Small ${DD} Pod`
        },
        [`_Small ${DD} Pod Mid`]: {
          ...ED,
          blockModel: `_Small ${DD} Pod Mid`
        },
        [`_Small ${DD} Pod Top`]: {
          ...ED,
          blockModel: `_Small ${DD} Pod Top`
        }
      }
    }

    function FE(DD, ED) {
      const aD = {};
      for (const cD in DD) {
        const mD = DD[cD];
        aD[cD] = "function" === typeof mD ? mD(ED) : mD
      }
      return aD
    }

    function jE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ID.yc;
      const cD = {};
      for (const mD of aD) cD[DD(mD)] = FE(ED, mD);
      return cD
    }

    function VE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      console.assert("meta|rot1|bot" === ED.rootMetaDesc.split("|").slice(1).join("|"), `${DD} root block .rootMetaDesc must be |meta|rot1|bot`), console.assert("string" === typeof ED.blockModel, `${DD} root block .blockModel must be a string`);
      const cD = {
        ...ED
      };
      delete cD.rootMetaDesc;
      const {
        wallBlockModel: mD,
        yRotOffset: kD,
        xRotOffset: TD,
        noCeilingVariant: vD
      } = aD, nD = {
        ...cD,
        ...mD ? {
          blockModel: mD
        } : {},
        model: "rotatable",
        customModelInfo: {
          ...cD.customModelInfo,
          yRotOffset: Math.PI + (null !== kD && void 0 !== kD ? kD : 0),
          ...void 0 !== TD ? {
            xRotOffset: TD
          } : {}
        }
      };
      return {
        [DD]: ED,
        ...vD ? {} : {
          [`${DD}|meta|rot1|top`]: {
            ...cD
          }
        },
        [`${DD}|meta|rot1|side`]: {
          ...nD
        },
        [`${DD}|meta|rot2|side`]: {
          ...nD
        },
        [`${DD}|meta|rot3|side`]: {
          ...nD
        },
        [`${DD}|meta|rot4|side`]: {
          ...nD
        }
      }
    }

    function eE(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ID.yc;
      const mD = {};
      for (const kD of cD) Object.assign(mD, VE(DD(kD), FE(ED, kD), {
        wallBlockModel: aD(kD)
      }));
      return mD
    }

    function bE() {
      const DD = {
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
          ...DD,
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
          ...DD,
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
          ...DD,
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
          ...DD,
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
          ...DD,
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

    function WE(DD) {
      const ED = "Grey" === DD ? "Gray" : DD;
      return ID.z[ED].map((DD => Math.floor(DD / 2) + 2))
    }
  },
  10525: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      d: () => ID,
      h: () => uD,
      k: () => SD,
      m: () => VD,
      o: () => CD,
      s: () => yD
    });
    var cD = aD(10511),
      mD = aD(10531),
      kD = aD(10573),
      TD = aD(10579),
      vD = aD(10585);
    const nD = [1, 1, 0, 2, 1, 1],
      sD = (0, cD.b)([
        [
          [0, 0, 0],
          [8, 4, 8]
        ]
      ]),
      ID = 1e3 * TD.f;

    function uD(DD, ED) {
      return {
        displayName: {
          translationKey: `item:${DD}`
        },
        description: {
          translationKey: `item:${DD}Description`
        },
        ttb: 600,
        textureInfo: ED,
        model: "Slab|rotatable",
        customModelInfo: {
          yOffset: -.25
        },
        oR: sD,
        harvestType: "rock",
        harvestLevel: 0,
        showInCreativeInven: !1
      }
    }

    function yD(DD, ED) {
      const [aD, cD] = vD.e[DD - 1];
      return [aD * ED, 0, cD * ED]
    }

    function SD(DD, ED, aD, cD) {
      let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ID;
      const TD = (0, mD.Kb)(DD, {
        ...uD(ED, aD),
        rootMetaDesc: `${DD}|meta|rot1`
      }, [cD, cD, cD, cD]);
      for (let mD = 1; mD <= 4; mD++) TD[1 === mD ? DD : `${DD}|meta|rot${mD}`].surfaceVelocity = yD(mD, kD);
      return TD
    }

    function CD(DD, ED, aD, cD) {
      let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ID;
      const kD = {};
      for (const TD of vD.j) {
        const sD = `${aD}_${"turnLeft"===TD?"turn_left":"turn_right"}`;
        for (let aD = 1; aD <= 4; aD++) kD[(0, vD.P)(DD, aD, TD)] = {
          ...uD(ED, [sD, ...cD]),
          texturePerSide: nD,
          surfaceVelocity: yD(aD, mD)
        }
      }
      return kD
    }
    const FD = kD.s,
      jD = FD.map((DD => DD.map((DD => 0 === DD ? 7 : 7 === DD ? 0 : DD))));

    function VD(DD, ED) {
      const aD = DD => ({
          displayName: {
            translationKey: `item:${ED}`
          },
          description: {
            translationKey: `item:${ED}Description`
          },
          ttb: 600,
          textureInfo: ["belt_tunnel_mouth", "belt_tunnel_side", ...[1, 2, 3, 4].map((ED => `${DD}[rot[${ED}`)), "conveyor_belt_bottom", "belt_tunnel_back"],
          harvestType: "rock",
          harvestLevel: 0,
          showInCreativeInven: !1
        }),
        cD = (0, mD.Kb)(DD, {
          ...aD("belt_tunnel_top"),
          rootMetaDesc: `${DD}|meta|rot1`
        }, FD);
      return jD.forEach(((ED, mD) => {
        cD[`${DD}|meta|rot${mD+1}|exit`] = {
          ...aD("belt_tunnel_exit_top"),
          texturePerSide: ED
        }
      })), cD
    }
  },
  10517: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => yD,
      e: () => uD,
      g: () => vD,
      j: () => ID
    });
    var cD = aD(10592),
      mD = aD(10525),
      kD = aD(10573),
      TD = aD(10579);

    function vD() {
      return {
        ...yD("Coal Deposit", "coalDeposit", "coal_deposit"),
        ...yD("Iron Deposit", "ironDeposit", "iron_deposit"),
        ...yD("Stone Deposit", "stoneDeposit", "stone_deposit"),
        ...yD("Copper Deposit", "copperDeposit", "copper_deposit"),
        ...yD("Gold Deposit", "goldDeposit", "gold_deposit"),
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
          jK: [4, 12, 14],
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
        ...(0, kD.F)("Burner Drill", "burnerDrill", "burner_drill", kD.d),
        ...(0, kD.F)("Crusher", "crusher", "crusher"),
        ...(0, kD.F)("Smelter", "smelter", "smelter"),
        ...(0, kD.F)("Generator", "generator", "generator", kD.w),
        ...(0, kD.F)("Press", "press", "press"),
        ...(0, kD.F)("Wire Mill", "wireMill", "wire_mill"),
        ...(0, mD.k)("Conveyor Belt", "conveyorBelt", ["conveyor_belt_top", "conveyor_belt_slab_side", "conveyor_belt_bottom"], mD.c),
        ...(0, mD.k)("Splitter", "splitter", ["splitter_top", "splitter_slab_side", "conveyor_belt_bottom"], mD.c),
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
          jK: [2, 6, 6],
          showInCreativeInven: !1
        },
        ...(0, kD.F)("Alloy Kiln", "alloyKiln", "alloy_kiln"),
        ...(0, kD.F)("Electric Drill", "electricDrill", "electric_drill", kD.o),
        ...(0, kD.F)("Assembler", "autoBench", "auto_bench"),
        ...(0, mD.k)("Sorting Gate", "sortingGate", ["sorting_gate_top", "sorting_gate_slab_side", "conveyor_belt_bottom"], mD.c),
        ...(0, mD.k)("Belt Loader", "beltLoader", ["belt_loader_top", "conveyor_belt_slab_side", "conveyor_belt_bottom", "belt_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
        ...uD("Storage Silo", "storageSilo", "storage_silo"),
        ...uD("Charge Vault", "chargeVault", "charge_vault"),
        ...ID("Machine Bench", "machineBench", "machine_bench"),
        ...ID("Parts Bench", "partsBench", "parts_bench"),
        ...ID("Tool Bench", "toolBench", "tool_bench"),
        "_Homestead Core Mid": sD([{
          animTextures: ["homestead_core_mid0", "homestead_core_mid1", "homestead_core_mid2", "homestead_core_mid3"],
          animationInterval: 250
        }], [0, 0, 0, 0, 0, 0], [3, 10, 12]),
        "_Homestead Core Top": sD(["homestead_core_crown", "homestead_core_cap"], [0, 0, 1, 0, 0, 0], [4, 12, 14]),
        ...(0, kD.G)("Burner Drill", "burnerDrill", "burner_drill", kD.D, kD.d),
        ...(0, kD.G)("Crusher", "crusher", "crusher", kD.D),
        ...(0, kD.G)("Smelter", "smelter", "smelter", kD.D),
        ...(0, kD.G)("Generator", "generator", "generator", kD.D, kD.w),
        ...(0, kD.G)("Press", "press", "press", kD.g),
        ...(0, kD.G)("Wire Mill", "wireMill", "wire_mill", kD.g),
        ...(0, kD.G)("Alloy Kiln", "alloyKiln", "alloy_kiln", kD.D),
        ...(0, kD.G)("Electric Drill", "electricDrill", "electric_drill", kD.g, kD.o),
        ...(0, kD.G)("Assembler", "autoBench", "auto_bench", kD.g),
        ...(0, kD.F)("Tree Cutter", "treeCutter", "tree_cutter", kD.B),
        ...(0, kD.G)("Tree Cutter", "treeCutter", "tree_cutter", kD.D, kD.B),
        ...yD("Voltite Deposit", "voltiteDeposit", "voltite_deposit", [2, 6, 6]),
        ...(0, kD.F)("Volt Engine", "voltEngine", "volt_engine", kD.w),
        ...(0, kD.G)("Volt Engine", "voltEngine", "volt_engine", [2, 6, 8], kD.w),
        ...(0, kD.F)("Deep Drill", "deepDrill", "deep_drill", kD.n),
        ...(0, kD.G)("Deep Drill", "deepDrill", "deep_drill", [6, 4, 2], kD.n),
        ...(0, kD.F)("Shatter Mill", "shatterMill", "shatter_mill"),
        ...(0, kD.G)("Shatter Mill", "shatterMill", "shatter_mill", [6, 4, 2]),
        ...(0, kD.F)("Sky Tap", "skyTap", "sky_tap", kD.y),
        ...(0, kD.G)("Sky Tap", "skyTap", "sky_tap", [4, 6, 8], kD.y),
        ...(0, mD.k)("Fast Belt", "fastBelt", ["fast_belt_top", "fast_belt_slab_side", "conveyor_belt_bottom"], mD.c, 1e3 * TD.f * TD.v),
        ...uD("Charging Pad", "chargingPad", "charging_pad"),
        ...(0, kD.F)("Crystal Vat", "crystalVat", "crystal_vat"),
        ...(0, kD.G)("Crystal Vat", "crystalVat", "crystal_vat", [6, 3, 9]),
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
          jK: [6, 6, 10],
          showInCreativeInven: !1
        },
        ...uD("Forge Hopper", "forgeHopper", "forge_hopper", "machine_side"),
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
          jK: [8, 6, 10],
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
          jK: [12, 10, 14],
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
          jK: [6, 6, 10],
          showInCreativeInven: !1
        },
        ...(0, mD.o)("Conveyor Belt", "conveyorBelt", "conveyor_belt", ["conveyor_belt_slab_side", "conveyor_belt_bottom"]),
        ...(0, mD.o)("Fast Belt", "fastBelt", "fast_belt", ["fast_belt_slab_side", "conveyor_belt_bottom"], 1e3 * TD.f * TD.v),
        ...(0, kD.F)("Recycler", "recycler", "recycler"),
        ...(0, kD.G)("Recycler", "recycler", "recycler", [3, 8, 4]),
        ...nD("Belt Lift", "beltLift", "belt_lift"),
        ...nD("Belt Drop", "beltDrop", "belt_drop"),
        ...(0, kD.F)("Crop Harvester", "cropHarvester", "crop_harvester", kD.j),
        ...(0, kD.G)("Crop Harvester", "cropHarvester", "crop_harvester", kD.g, kD.j),
        ...(0, mD.m)("Belt Tunnel", "beltTunnel"),
        "Pure Copper Ore": {
          displayName: {
            translationKey: "item:pureCopperOre"
          },
          ttb: 29700,
          textureInfo: "pure_copper_ore",
          harvestType: "rock",
          drops: "Raw Copper",
          Bu: 9,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: "Pure Copper Ore"
          },
          specialToolBonusDrops: {
            "Golem Pickaxe": cD.k
          },
          jK: [6, 6, 6],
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
          Bu: 9,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: "Pure Voltite Ore"
          },
          specialToolBonusDrops: {
            "Golem Pickaxe": cD.k
          },
          jK: [2, 6, 6],
          showInCreativeInven: !1
        }
      }
    }

    function nD(DD, ED, aD) {
      const cD = {
        displayName: {
          translationKey: `item:${ED}`
        },
        description: {
          translationKey: `item:${ED}Description`
        },
        ttb: 600,
        textureInfo: [`${aD}_top`, `${aD}_side`, "conveyor_belt_bottom"],
        texturePerSide: [1, 1, 0, 2, 1, 1],
        harvestType: "rock",
        harvestLevel: 0,
        showInCreativeInven: !1
      };
      return {
        [DD]: cD
      }
    }

    function sD(DD, ED, aD) {
      return {
        displayName: {
          translationKey: "item:homesteadCore"
        },
        description: {
          translationKey: "item:homesteadCoreDescription"
        },
        ttb: 5e11,
        textureInfo: DD,
        texturePerSide: ED,
        harvestType: "rock",
        drops: null,
        altActionable: !0,
        jK: aD,
        showInCreativeInven: !1
      }
    }

    function ID(DD, ED, aD) {
      const cD = {
        displayName: {
          translationKey: `item:${ED}`
        },
        description: {
          translationKey: `item:${ED}Description`
        },
        ttb: 3e3,
        textureInfo: [`${aD}_side`, `${aD}_top`],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "wood",
        altActionable: !0,
        showInCreativeInven: !1
      };
      return {
        [DD]: cD
      }
    }

    function uD(DD, ED, aD) {
      const cD = {
        displayName: {
          translationKey: `item:${ED}`
        },
        description: {
          translationKey: `item:${ED}Description`
        },
        ttb: 1500,
        textureInfo: [`${aD}_top`, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : `${aD}_side`],
        texturePerSide: [1, 1, 0, 0, 1, 1],
        harvestType: "rock",
        harvestLevel: 0,
        altActionable: !0,
        showInCreativeInven: !1
      };
      return {
        [DD]: cD
      }
    }

    function yD(DD, ED, aD, cD) {
      const mD = {
        displayName: {
          translationKey: `item:${ED}`
        },
        description: {
          translationKey: `item:${ED}Description`
        },
        ttb: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 6e3,
        textureInfo: aD,
        harvestType: "rock",
        harvestLevel: 0,
        drops: null,
        showInCreativeInven: !1,
        ...cD ? {
          jK: cD
        } : {}
      };
      return {
        [DD]: mD
      }
    }
  },
  10573: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => yD,
      D: () => vD,
      F: () => WD,
      G: () => wD,
      d: () => sD,
      g: () => nD,
      j: () => SD,
      n: () => uD,
      o: () => ID,
      s: () => mD,
      w: () => FD,
      y: () => CD
    });
    var cD = aD(10531);
    const mD = [
        [1, 1, 2, 6, 0, 7],
        [0, 7, 3, 6, 1, 1],
        [1, 1, 4, 6, 7, 0],
        [7, 0, 5, 6, 1, 1]
      ],
      kD = [
        [1, 8, 2, 6, 0, 7],
        [0, 7, 3, 6, 8, 1],
        [8, 1, 4, 6, 7, 0],
        [7, 0, 5, 6, 1, 8]
      ],
      TD = [0, 0, 1, 2, 0, 0],
      vD = [9, 6, 3],
      nD = [3, 7, 9],
      sD = {
        underside: "burner_drill_bottom"
      },
      ID = {
        underside: "electric_drill_bottom"
      },
      uD = {
        underside: "deep_drill_bottom"
      },
      yD = {
        backRuns: !0
      },
      SD = {
        backRuns: !0
      },
      CD = {
        underside: "sky_tap_bottom"
      },
      FD = {
        uniform: !0
      },
      jD = {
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

    function VD(DD) {
      return {
        animTextures: [0, 1, 2, 3].map((ED => `${DD}_running${ED}`)),
        animationInterval: 250,
        ...jD[DD]
      }
    }

    function eD(DD, ED, aD) {
      var cD, vD;
      const nD = aD ? VD(`${DD}_side`) : `${DD}_side`,
        sD = null !== (cD = ED.underside) && void 0 !== cD ? cD : "machine_side";
      if (ED.uniform) return {
        textureInfo: [nD, `${DD}_top`, sD],
        faces: [TD, TD, TD, TD]
      };
      const ID = aD && ED.backRuns ? VD(`${DD}_back`) : `${DD}_back`,
        uD = [1, 2, 3, 4].map((ED => `${DD}_top[rot[${ED}`)),
        yD = [null !== (vD = ED.front) && void 0 !== vD ? vD : `${DD}_front`, nD, ...uD, sD, ID];
      if (ED.mirroredSides) {
        const ED = aD ? VD(`${DD}_side_flip`) : `${DD}_side_flip`;
        return {
          textureInfo: [...yD, ED],
          faces: kD
        }
      }
      return {
        textureInfo: yD,
        faces: mD
      }
    }

    function bD(DD, ED) {
      return {
        displayName: {
          translationKey: `item:${DD}`
        },
        description: {
          translationKey: `item:${DD}Description`
        },
        ttb: 1500,
        textureInfo: ED,
        harvestType: "rock",
        harvestLevel: 0,
        altActionable: !0,
        showInCreativeInven: !1
      }
    }

    function WD(DD, ED, aD) {
      let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        textureInfo: kD,
        faces: TD
      } = eD(aD, mD, !1);
      return (0, cD.Kb)(DD, {
        ...bD(ED, kD),
        rootMetaDesc: `${DD}|meta|rot1`
      }, TD)
    }

    function wD(DD, ED, aD, cD) {
      let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const {
        textureInfo: kD,
        faces: TD
      } = eD(aD, mD, !0), vD = {};
      return TD.forEach(((aD, mD) => {
        vD[`${DD}|meta|rot${mD+1}|Running`] = {
          ...bD(ED, kD),
          texturePerSide: aD,
          jK: cD
        }
      })), vD
    }
  },
  10595: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => uD,
      e: () => ID,
      f: () => eD,
      i: () => yD,
      j: () => jD,
      m: () => bD,
      q: () => sE
    });
    var cD = aD(10531),
      mD = aD(10517),
      kD = aD(10525),
      TD = aD(10573),
      vD = aD(10579);
    const nD = {
      uniform: !0,
      underside: "pump_bottom"
    };

    function sD(DD) {
      return {
        front: "output",
        underside: `${DD}_bottom`,
        mirroredSides: !0,
        backRuns: !0
      }
    }
    const ID = "Fluid Pipe",
      uD = "Coolant Pipe";

    function yD(DD) {
      return DD === ID || DD === uD
    }
    const SD = "Full",
      CD = 2,
      FD = 350;

    function jD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const cD = "cryo" === DD ? uD : ID;
      return aD || 0 !== ED ? `${cD}|meta|conn|${WD(ED)}${aD?`|${SD}`:""}` : cD
    }
    const VD = "Fluid Tank",
      eD = 4;

    function bD(DD) {
      return 0 === DD ? VD : `${VD}|meta|rot1|Fill${DD}`
    }

    function WD(DD) {
      const ED = cD.d.filter(((ED, aD) => DD >> aD & 1));
      return ED.length ? ED.join("_") : "none"
    }

    function wD(DD, ED, aD, cD) {
      const mD = {
          displayName: {
            translationKey: `item:${aD}`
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
        kD = {};
      for (let TD = 0; TD < 64; TD++) {
        const aD = jD(DD, TD, ED);
        kD[aD] = {
          ...mD,
          blockModel: `${cD}_${WD(TD)}`,
          ...yD(aD) ? {
            rootMetaDesc: `${aD}|meta|conn|none`
          } : {},
          ..."cryo" === DD ? {
            drops: ID
          } : {},
          ...ED ? {
            customModelInfo: {
              textureAnimation: {
                frames: CD,
                animationInterval: FD
              }
            }
          } : {}
        }
      }
      return kD
    }
    const MD = 300;

    function AD() {
      const DD = {};
      for (let ED = 1; ED <= eD; ED++) {
        const aD = JD(`fluid_tank_fill${ED}`, 4, "_", MD),
          cD = ED === eD;
        DD[bD(ED)] = oD("fluidTank", [aD.animTextures[0], aD, ...cD ? [] : ["fluid_tank"]], {
          ...xD,
          texturePerSide: cD ? [1, 1, 1, 1, 1, 1] : [1, 1, 2, 1, 1, 1]
        })
      }
      return DD
    }
    const PD = TD.s.map((DD => DD.map((DD => 0 === DD ? 0 : 1))));
    const ND = [0, 0, 0, 0, 0, 0],
      GD = [1, 1, 1, 1, 1, 1],
      tD = ["reactor_base", "reactor_base_top"],
      KD = [0, 0, 1, 1, 0, 0],
      HD = {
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
      QD = "reactor_frame",
      rD = 4,
      qD = 4,
      BD = 400;

    function JD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "_running",
        cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 250;
      return {
        animTextures: Array.from({
          length: ED
        }, ((ED, cD) => `${DD}${aD}${cD}`)),
        animationInterval: cD
      }
    }

    function RD(DD, ED) {
      return [`${DD}0`, JD(DD, ED, "")]
    }

    function XD(DD) {
      return [1, 2, 3, 4].map((ED => `${DD}[rot[${ED}`))
    }

    function oD(DD, ED) {
      return {
        displayName: {
          translationKey: `item:${DD}`
        },
        description: {
          translationKey: `item:${DD}Description`
        },
        ttb: 1500,
        textureInfo: ED,
        harvestType: "rock",
        harvestLevel: 0,
        showInCreativeInven: !1,
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}
      }
    }
    const LD = {
        transTex: !0,
        soundType: {
          break: "glass",
          place: "stone"
        }
      },
      xD = {
        ...LD,
        altActionable: !0
      },
      iD = {
        ttb: 5e11,
        drops: null
      };

    function zD(DD, ED, aD, cD) {
      return {
        [DD]: ED,
        [`${DD}|meta|rot1|${aD}`]: {
          ...ED,
          ...cD
        }
      }
    }

    function fD(DD, ED, aD) {
      return (0, cD.Kb)(DD, {
        ...ED,
        rootMetaDesc: `${DD}|meta|rot1`
      }, aD)
    }

    function lD(DD, ED, aD, cD) {
      const mD = {};
      return cD.forEach(((cD, kD) => {
        mD[`${DD}|meta|rot${kD+1}|${ED}`] = {
          ...aD,
          texturePerSide: cD
        }
      })), mD
    }

    function hD(DD, ED, aD, cD) {
      const mD = {};
      for (let TD = 1; TD <= 4; TD++) mD[`${DD}|meta|rot${TD}|${aD}`] = {
        ...(0, kD.h)(ED, cD),
        texturePerSide: kD.c,
        surfaceVelocity: (0, kD.s)(TD, kD.d),
        drops: DD
      };
      return mD
    }

    function YD() {
      const DD = "Reactor Controller",
        ED = [ND, ND, ND, ND],
        aD = (DD, ED) => oD("reactorFrame", [DD], {
          drops: "Reactor Frame",
          ...ED ? {
            jK: ED
          } : {}
        });
      let cD = fD(DD, aD(QD), ED);
      for (const [mD, kD] of Object.entries(HD)) {
        const TD = {
          animTextures: [`${kD.texture}0`, `${kD.texture}1`],
          animationInterval: kD.ms
        };
        cD = {
          ...cD,
          ...lD(DD, mD, aD(TD, kD.light), ED)
        }
      }
      return cD
    }

    function UD() {
      const DD = "Battery Controller",
        ED = oD("batteryController", ["battery_controller_front", "battery_casing"], {
          altActionable: !0
        }),
        aD = oD("batteryController", [JD("battery_controller_front"), "battery_casing"], {
          altActionable: !0,
          jK: TD.g
        });
      return {
        ...fD(DD, ED, PD),
        ...lD(DD, "Running", aD, PD)
      }
    }
    const pD = "collider_side_off",
      gD = 16,
      ZD = 200,
      OD = [...XD("collider_top"), "collider_bottom"],
      dD = "collider_top[rot[1",
      DE = [0, 0, 1, 2, 0, 0];

    function EE(DD) {
      return DD ? JD("collider_side", gD, "_running", ZD) : pD
    }

    function aE(DD) {
      const ED = EE(DD);
      return ["output", ED, ...OD, ED]
    }

    function cE(DD) {
      return DD ? {
        textureInfo: [pD, EE(!0), dD, "collider_bottom"],
        texturePerSide: [1, 1, 2, 3, 1, 1]
      } : {
        textureInfo: [pD, dD, "collider_bottom"],
        texturePerSide: DE
      }
    }

    function mE() {
      const DD = cE(!1),
        ED = [DD.texturePerSide, DD.texturePerSide, DD.texturePerSide, DD.texturePerSide];
      return {
        ...fD("Collider", oD("collider", aE(!1), {
          altActionable: !0,
          drops: null
        }), TD.s),
        ...fD("_Collider Focus", oD("collider", DD.textureInfo, {
          altActionable: !0,
          drops: null
        }), ED),
        ...fD("_Collider Output", oD("collider", DD.textureInfo, {
          altActionable: !0,
          drops: null
        }), ED)
      }
    }
    const kE = ["laser_front", "laser_side", ...Array(4).fill("laser_side"), "laser_side", "laser_back"];

    function TE() {
      const {
        textureInfo: DD,
        texturePerSide: ED
      } = cE(!0);
      return lD("_Collider Focus", "Running", oD("collider", DD, {
        altActionable: !0,
        drops: null,
        jK: [8, 3, 8]
      }), [ED, ED, ED, ED])
    }

    function vE() {
      const DD = "wireless_terminal_top[rot[1";
      return fD("Wireless Terminal", oD("wirelessTerminal", ["wireless_terminal_front", DD, ...XD("wireless_terminal_top"), "wireless_terminal_bottom", DD], {
        altActionable: !0,
        jK: [2, 6, 3]
      }), TD.s)
    }

    function nE(DD, ED, aD) {
      return oD(DD, ED, {
        ttb: aD,
        harvestLevel: 3,
        drops: null,
        jK: [6, 10, 2]
      })
    }

    function sE() {
      return {
        "Uranium Ore": oD("uraniumOre", "uranium_ore", {
          ttb: 5400,
          harvestLevel: 3,
          drops: "Raw Uranium",
          jK: [5, 8, 1]
        }),
        ...(0, mD.d)("Uranium Deposit", "uraniumDeposit", "uranium_deposit", [5, 8, 1], 36e3),
        "Sky Spring": {
          ...(0, mD.d)("Sky Spring", "skySpring", "stone")["Sky Spring"],
          textureInfo: [{
            animTextures: ["sky_spring0", "sky_spring1", "sky_spring2", "sky_spring3"],
            animationInterval: 800
          }, "stone"],
          texturePerSide: [1, 1, 0, 1, 1, 1]
        },
        ...(0, mD.j)("Atomic Bench", "atomicBench", "atomic_bench"),
        ...uE((0, TD.F)("Pump", "pump", "pump", nD)),
        ...uE((0, TD.G)("Pump", "pump", "pump", TD.g, nD)),
        ...(0, TD.F)("Condenser", "condenser", "condenser", sD("condenser")),
        ...(0, TD.G)("Condenser", "condenser", "condenser", TD.g, sD("condenser")),
        ...(0, TD.F)("Centrifuge", "centrifuge", "centrifuge", sD("centrifuge")),
        ...(0, TD.G)("Centrifuge", "centrifuge", "centrifuge", [6, 9, 2], sD("centrifuge")),
        ...(0, TD.F)("Synthesizer", "synthesizer", "synthesizer", sD("synthesizer")),
        ...(0, TD.G)("Synthesizer", "synthesizer", "synthesizer", [3, 8, 3], sD("synthesizer")),
        ...(0, TD.F)("Mob Farm", "mobFarm", "mob_farm"),
        ...(0, TD.G)("Mob Farm", "mobFarm", "mob_farm", TD.D),
        "Fluid Tank": oD("fluidTank", "fluid_tank", xD),
        ...YD(),
        "Reactor Frame": oD("reactorFrame", "reactor_frame"),
        "Reactor Casing": oD("reactorCasing", "reactor_casing"),
        "Reactor Glass": oD("reactorGlass", "reactor_glass", LD),
        ...zD("Reactor Port", oD("reactorPort", "fuel_port"), "Water", {
          textureInfo: "water_port"
        }),
        "Reactor Port|meta|rot1|Waste": oD("reactorPort", "output"),
        ...zD("Fuel Rod", oD("fuelRod", "fuel_rod0"), "Running", {
          textureInfo: RD("fuel_rod", rD),
          texturePerSide: GD,
          jK: [5, 9, 2]
        }),
        "Graphite Block": oD("graphiteBlock", "graphite_block"),
        ...zD("Coolant Channel", oD("coolantChannel", "coolant_channel0"), "Running", {
          textureInfo: RD("coolant_channel", qD),
          texturePerSide: GD
        }),
        "Reactor Slag": oD("reactorSlag", "reactor_slag", {
          drops: null,
          jK: [3, 5, 1]
        }),
        "Atomic Bomb": IE("atomicBomb", "atomic_bomb"),
        ...UD(),
        "Battery Casing": oD("batteryCasing", "battery_casing"),
        ...zD("Battery Cell", oD("batteryCell", ["battery_cell", "battery_cell_top", "battery_cell_bottom"], {
          texturePerSide: [0, 0, 1, 2, 0, 0]
        }), "Running", {
          textureInfo: ["battery_cell", JD("battery_cell", 4, "_running", BD), "battery_cell_top", "battery_cell_bottom"],
          texturePerSide: [1, 1, 2, 3, 1, 1],
          jK: TD.g
        }),
        ...mE(),
        ...fD("Laser", oD("laser", kE, {
          altActionable: !0
        }), TD.s),
        ...vE(),
        ...(0, mD.e)("Dense Silo", "denseSilo", "dense_silo"),
        ...(0, kD.k)("Express Belt", "expressBelt", ["express_belt_top", "express_belt_slab_side", "conveyor_belt_bottom"], kD.c, 1e3 * vD.f * vD.t),
        ...(0, kD.o)("Express Belt", "expressBelt", "express_belt", ["express_belt_slab_side", "conveyor_belt_bottom"], 1e3 * vD.f * vD.t),
        ...(0, kD.k)("Fast Loader", "fastLoader", ["fast_loader_top", "fast_belt_slab_side", "conveyor_belt_bottom", "fast_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
        ...hD("Splitter", "splitter", "leftFront", ["splitter_top_left_front", "splitter_slab_side", "conveyor_belt_bottom"]),
        ...hD("Splitter", "splitter", "frontRight", ["splitter_top_front_right", "splitter_slab_side", "conveyor_belt_bottom"]),
        ...hD("Sorting Gate", "sortingGate", "right", ["sorting_gate_top_right", "sorting_gate_slab_side", "conveyor_belt_bottom"]),
        "Uranium Glass": oD("uraniumGlass", "uranium_glass", {
          ...LD,
          harvestType: "wood",
          ttb: 450,
          jK: [4, 7, 1]
        }),
        "Glow Lamp": oD("glowLamp", "glow_lamp", {
          harvestType: "wood",
          ttb: 450,
          jK: [8, 12, 13]
        }),
        "_Jetpack Back": oD("jetChestplate", "jetpack_back", iD),
        "_Atomic Spire": oD("atomicSpire", "atomic_spire", {
          ...iD,
          jK: [5, 9, 2]
        }),
        "Isotope Comet Ore": nE("isotopeCometOre", "isotope_comet_ore", 5e3),
        "Isotope Comet Heart": nE("isotopeCometHeart", "isotope_comet_heart", 18e3),
        ...lD("Laser", "Running", oD("laser", kE, {
          altActionable: !0,
          jK: [9, 3, 9]
        }), TD.s),
        ...TE(),
        ...wD("water", !1, "fluidPipe", "baf2_fluid_pipe"),
        ...(0, TD.F)("Coolant Mixer", "coolantMixer", "coolant_mixer", sD("coolant_mixer")),
        ...(0, TD.G)("Coolant Mixer", "coolantMixer", "coolant_mixer", TD.g, sD("coolant_mixer")),
        ...wD("cryo", !1, "fluidPipe", "baf2_fluid_pipe"),
        ...AD(),
        ...wD("water", !0, "waterPipe", "baf2_water_pipe"),
        ...wD("cryo", !0, "coolantPipe", "baf2_coolant_pipe"),
        "Reactor Frame|meta|rot1|Formed": oD("reactorFrame", tD, {
          texturePerSide: KD
        }),
        "Reactor Glass|meta|rot1|Formed": oD("reactorGlass", tD, {
          texturePerSide: KD,
          soundType: LD.soundType
        }),
        "Reactor Port|meta|rot1|Formed": oD("reactorPort", "fuel_port"),
        "Reactor Port|meta|rot1|Formed|Water": oD("reactorPort", "water_port"),
        "Reactor Port|meta|rot1|Formed|Waste": oD("reactorPort", "output"),
        ...lD("Collider", "Running", oD("collider", aE(!0), {
          altActionable: !0,
          drops: null,
          jK: [8, 3, 8]
        }), TD.s),
        Scaffolding: oD("scaffolding", "scaffolding", {
          transTex: !0,
          ttb: 300,
          solid: !1,
          climbableInside: {
            upForceScalar: 1.05
          }
        }),
        ...(0, cD.Hb)("Nova Trophy", {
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
          jK: [4, 10, 5]
        }),
        "Uranium Block": oD("uraniumBlock", "uranium_block", {
          ttb: 3e3,
          jK: [5, 9, 2]
        }),
        "Pure Uranium Ore": oD("pureUraniumOre", "pure_uranium_ore", {
          ttb: 48600,
          harvestLevel: 3,
          drops: "Raw Uranium",
          Bu: 9,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: "Pure Uranium Ore"
          },
          jK: [6, 10, 2]
        }),
        "Copper Block": oD("copperBlock", "copper_block", {
          ttb: 3e3
        }),
        "Voltite Block": oD("voltiteBlock", "voltite_block", {
          ttb: 3e3,
          jK: [2, 6, 6]
        }),
        "Nova Bomb": IE("novaBomb", "nova_bomb")
      }
    }

    function IE(DD, ED) {
      return oD(DD, [`${ED}_side`, `${ED}_top`], {
        ttb: 50,
        texturePerSide: [0, 0, 1, 0, 0, 0],
        harvestType: "cuttable"
      })
    }

    function uE(DD) {
      for (const ED of Object.values(DD)) ED.drops = "Condenser";
      return DD
    }
  },
  10543: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => CD,
      d: () => VD,
      f: () => vD,
      j: () => TD,
      l: () => nD,
      n: () => eD,
      r: () => FD,
      s: () => jD
    });
    var cD = aD(10549);
    const mD = {
        root: "Noticeboard",
        blockModelPrefix: "noticeboard_wall",
        faceOffset: -.25
      },
      kD = {
        root: "Standing Noticeboard",
        blockModelPrefix: "noticeboard_standing",
        faceOffset: .125
      },
      TD = [mD, kD],
      vD = TD.map((DD => {
        let {
          root: ED
        } = DD;
        return ED
      })),
      nD = mD.root,
      sD = ["l", "r", "u", "d"],
      [ID, uD, yD, SD] = sD.map(((DD, ED) => 1 << ED)),
      CD = Array.from({
        length: 1 << sD.length
      }, ((DD, ED) => ED)),
      FD = {
        0: "_single",
        [ID]: "_horizontal_right",
        [uD]: "_horizontal_left",
        [ID | uD]: "_horizontal",
        [yD]: "_vertical_bottom",
        [SD]: "_vertical_top",
        [yD | SD]: "_vertical",
        [uD | SD]: "_top_left",
        [ID | SD]: "_top_right",
        [uD | yD]: "_bottom_left",
        [ID | yD]: "_bottom_right",
        [ID | uD | SD]: "_top",
        [ID | uD | yD]: "_bottom",
        [uD | yD | SD]: "_left",
        [ID | yD | SD]: "_right",
        [ID | uD | yD | SD]: ""
      },
      jD = (Object.fromEntries(Object.entries(cD.e).map((DD => {
        let [ED, [aD, cD]] = DD;
        return [ED, [-cD, aD]]
      }))), Object.fromEntries(Object.entries(cD.e).map((DD => {
        let [ED, [aD, cD]] = DD;
        return [ED, [
          [aD, 0, cD],
          [-aD, 0, -cD],
          [0, 1, 0],
          [0, -1, 0]
        ]]
      }))));

    function VD(DD, ED, aD) {
      const cD = sD.filter(((DD, ED) => aD & 1 << ED)).join("");
      return "" === cD ? 1 === ED ? DD : `${DD}|meta|rot${ED}` : `${DD}|meta|rot${ED}|${cD}`
    }

    function eD(DD) {
      var ED;
      const aD = null !== (ED = DD.split("|")[2]) && void 0 !== ED ? ED : "";
      let cD = 0;
      return sD.forEach(((DD, ED) => {
        aD.includes(DD) && (cD |= 1 << ED)
      })), cD
    }
  },
  10559: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      i: () => vD,
      j: () => nD,
      m: () => uD,
      n: () => mD,
      p: () => SD,
      q: () => CD,
      s: () => TD
    });
    var cD = aD(10511);
    const mD = [{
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
      kD = 56 == aD.j ? ["fence"] : null;

    function TD(DD) {
      return kD.includes(DD.model)
    }
    const vD = Array.from({
        length: 1 << mD.length
      }, ((DD, ED) => ED)),
      nD = 1 << mD.length,
      sD = "Stacked";

    function ID(DD) {
      return mD.filter(((ED, aD) => DD & 1 << aD)).map((DD => {
        let {
          letter: ED
        } = DD;
        return ED
      })).join("")
    }

    function uD(DD, ED) {
      const aD = [ID(ED), ED & nD ? sD : ""].filter(Boolean);
      return aD.length ? `${DD}|meta|${aD.join("|")}` : DD
    }

    function yD(DD) {
      return vD.map((ED => (0, cD.b)(function(DD, ED) {
        let {
          post: aD,
          northArm: cD
        } = DD;
        const kD = [aD];
        let TD = cD;
        return mD.forEach(((DD, aD) => {
          ED & 1 << aD && kD.push(TD), TD = function(DD) {
            let [ED, aD, cD, mD, kD, TD] = DD;
            return [8 - TD, aD, ED, 8 - cD, kD, mD]
          }(TD)
        })), kD
      }(DD, ED).map((DD => {
        let [ED, aD, cD, mD, kD, TD] = DD;
        return [
          [ED, aD, cD],
          [mD, kD, TD]
        ]
      })))))
    }
    const SD = yD({
        post: [3, 0, 3, 5, 8, 5],
        northArm: [3, 0, 0, 5, 8, 3]
      }),
      CD = yD({
        post: [3, 0, 3, 5, 4, 5],
        northArm: [3, 0, 0, 5, 4, 3]
      })
  },
  10571: (DD, ED, aD) => {
    if (aD.d(ED, {
        b: () => TD,
        e: () => vD,
        i: () => kD,
        j: () => sD,
        k: () => mD,
        m: () => nD
      }), 56 == aD.j) var cD = aD(10549);
    const mD = "Chest",
      kD = ["left", "right"];

    function TD(DD, ED, aD) {
      return `${DD}|meta|rot${ED}|${aD}`
    }

    function vD(DD, ED) {
      var aD;
      return DD !== mD ? null : null !== (aD = kD.find((DD => ED.endsWith(`|${DD}`)))) && void 0 !== aD ? aD : null
    }
    const nD = {
      left: "right",
      right: "left"
    };

    function sD(DD, ED) {
      const [aD, mD] = cD.e[DD];
      return "left" === ED ? [-aD, -mD] : [aD, mD]
    }
  },
  10564: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      e: () => ID,
      f: () => uD,
      g: () => vD,
      k: () => sD,
      o: () => TD
    });
    var cD = aD(10539);
    const mD = "fenceGate";

    function kD(DD) {
      return (null === DD || void 0 === DD ? void 0 : DD.model) === mD
    }

    function TD(DD) {
      return kD(DD) && void 0 !== DD.attachedTop
    }

    function vD(DD) {
      return DD % 2 === 1
    }
    const nD = new Map;

    function sD(DD, ED, aD) {
      const mD = `${DD}|${ED}|${aD}`;
      return nD.has(mD) || nD.set(mD, (0, cD.d)(function(DD, ED, aD) {
        return (0, cD.n)(function(DD, ED) {
          return ED ? [
            [0, 0, 0, 1, DD, 5],
            [7, 0, 0, 8, DD, 5]
          ] : [
            [0, 0, 3, 8, DD, 5]
          ]
        }(DD ? 4 : 8, aD), ED - 1)
      }(DD, ED, aD))), nD.get(mD)
    }
    const ID = [1, 2, 3, 4].flatMap((DD => [!1, !0].map((ED => ({
      rot: DD,
      open: ED
    })))));

    function uD(DD, ED, aD) {
      return 1 !== ED || aD ? `${DD}|meta|rot${ED}|${aD?"open":"closed"}` : DD
    }
  },
  10600: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD,
      d: () => mD,
      h: () => nD,
      i: () => vD,
      l: () => TD,
      m: () => kD,
      o: () => jD,
      s: () => FD,
      u: () => SD
    });
    const cD = !1,
      mD = !1,
      kD = [{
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
        kind: "ca",
        source: "River Water",
        family: "water",
        reach: 4,
        still: "Water"
      }];

    function TD(DD, ED) {
      return `${DD}|Flow${ED}`
    }

    function vD(DD, ED) {
      const aD = [];
      for (let cD = 1; cD <= ED; cD++) aD.push(TD(DD, cD));
      return aD
    }

    function nD(DD) {
      return `${DD}|Falling`
    }
    const sD = [.42, .56, .86, .9],
      ID = [.5, .5, .8, .9],
      uD = ["ca"],
      yD = [.26, .45, .86, .8];

    function SD() {
      return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cD) ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mD) ? {
          colour: [...yD],
          animTextures: Array.from({
            length: 8
          }, ((DD, ED) => `water_v2_${ED}`)),
          animationInterval: 300
        } : {
          colour: [...sD],
          animTextures: ["flowing_water0", "flowing_water1", "flowing_water2", "flowing_water3", "flowing_water4", "flowing_water5", "flowing_water6", "flowing_water7"],
          animationInterval: 300
        }
      }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD) : [...ID]
    }

    function CD(DD) {
      return {
        textureInfo: "water" === DD ? SD() : {
          colour: [.95, .4, .05, .95],
          animTextures: ["lava0", "lava1", "lava2", "lava3", "lava4", "lava5", "lava6", "lava7"],
          animationInterval: 800
        },
        xy: !0,
        drops: null,
        harvestType: "rock",
        ..."lava" === DD ? {
          jK: [14, 8, 2]
        } : {}
      }
    }

    function FD() {
      const DD = {},
        ED = kD.filter((DD => {
          let {
            kind: ED
          } = DD;
          return !uD.includes(ED)
        }));
      for (const aD of ED) VD(DD, aD);
      for (const aD of ED) eD(DD, aD);
      return DD
    }

    function jD() {
      const DD = {};
      for (const ED of kD) uD.includes(ED.kind) && (VD(DD, ED), eD(DD, ED));
      return DD
    }

    function VD(DD, ED) {
      let {
        source: aD,
        kind: cD,
        family: mD
      } = ED;
      DD[aD] = {
        displayName: {
          translationKey: `item:${cD}`
        },
        ...CD(mD)
      }
    }

    function eD(DD, ED) {
      let {
        source: aD,
        family: cD,
        reach: mD
      } = ED;
      for (const kD of vD(aD, mD)) DD[kD] = {
        ...CD(cD),
        canBePlacedOver: !0
      };
      DD[nD(aD)] = {
        ...CD(cD),
        canBePlacedOver: !0
      }
    }
  },
  10616: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      g: () => mD,
      k: () => TD
    });
    const cD = 6e3,
      mD = [8, 5, 2],
      kD = "Furnace";
    const TD = [1, 2, 3, 4].map((function(DD) {
      return `${kD}|meta|rot${DD}|Lit`
    }));
    new Set(TD)
  },
  10612: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => wD,
      e: () => KD,
      i: () => bD,
      l: () => VD,
      m: () => WD,
      o: () => AD,
      s: () => ND,
      t: () => uD,
      u: () => GD
    });
    var cD = aD(10531),
      mD = aD(148);
    const kD = ["Green", "White", "Light Gray", "Gray", "Black", "Brown", "Red", "Orange", "Yellow", "Lime", "Cyan", "Light Blue", "Blue", "Purple", "Magenta", "Pink"];

    function TD(DD) {
      return `${DD} One Way Glass`
    }
    var vD = aD(10608);
    const nD = [
        [1, 1, 1, 1, 0, 1],
        [0, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 0],
        [1, 0, 1, 1, 1, 1]
      ],
      sD = [1, 1, 0, 1, 1, 1],
      ID = [1, 1, 1, 0, 1, 1];
    Math.sin(Math.PI / 3);

    function uD(DD) {
      return `${yD(DD)}|single`
    }

    function yD(DD) {
      return DD.includes("|meta|") ? DD : `${DD}|meta|rot1`
    }

    function SD(DD, ED) {
      return `${DD}|meta|rot1|${ED?"Up":"Down"}`
    }

    function CD(DD, ED, aD, cD) {
      return {
        displayName: {
          translationKey: `item:${aD}`
        },
        description: {
          translationKey: `item:${cD}`
        },
        ttb: 450,
        textureInfo: ED,
        transTex: !0,
        connectedTexture: !0,
        unjoinedTextures: [1],
        rotationsShareMaterials: !0,
        harvestType: "wood",
        soundType: {
          break: "glass",
          place: "stone"
        },
        rootMetaDesc: `${DD}|meta|rot1`
      }
    }

    function FD(DD, ED) {
      const aD = {
        ...ED
      };
      return delete aD.rootMetaDesc, {
        [SD(DD, !0)]: {
          ...aD,
          texturePerSide: sD
        },
        [SD(DD, !1)]: {
          ...aD,
          texturePerSide: ID
        }
      }
    }

    function jD(DD, ED) {
      const aD = {};
      for (const [cD, mD] of Object.entries(ED)) {
        const ED = {
          ...mD,
          materialOwner: uD(DD)
        };
        delete ED.connectedTexture, delete ED.unjoinedTextures, delete ED.rotationsShareMaterials, delete ED.rootMetaDesc, aD[uD(cD)] = ED
      }
      return aD
    }

    function VD() {
      const DD = jD("One Way Glass", {
        ...bD(),
        ...WD()
      });
      for (const ED of kD) Object.assign(DD, jD(TD(ED), MD(ED)));
      return DD
    }
    const eD = CD("One Way Glass", ["one_way_glass_clear", "one_way_glass"], "oneWayGlass", "oneWayGlassDescription");

    function bD() {
      return (0, cD.Kb)("One Way Glass", eD, nD)
    }

    function WD() {
      return FD("One Way Glass", eD)
    }

    function wD() {
      const DD = {};
      for (const ED of kD) Object.assign(DD, MD(ED));
      return DD
    }

    function MD(DD) {
      const ED = (0, mD.pd)(DD),
        aD = TD(DD),
        kD = CD(aD, [`glass_${ED}`, `one_way_glass_${ED}`], `${(0,mD.nd)(DD)}OneWayGlass`, "colouredOneWayGlassDescription");
      return {
        ...(0, cD.Kb)(aD, kD, nD),
        ...FD(aD, kD)
      }
    }

    function AD(DD) {
      const ED = DD.indexOf(0);
      if (ED < 0) throw new Error("A one-way glass facing needs a clear face");
      return 3 << 2 * (ED >> 1)
    }

    function PD(DD) {
      return vD.d.map(((DD, ED) => ED)).filter((ED => 0 === (DD >> ED & 1)))
    }

    function ND(DD, ED) {
      return PD(DD).reduce(((DD, aD, cD) => ED >> cD & 1 ? DD | 1 << aD : DD), DD)
    }

    function GD(DD, ED, aD) {
      if ((ED & aD) !== aD || ED > 63 || ED < 0) throw new Error(`One-way glass joins ${ED} drop its fixed joins ${aD}`);
      if (63 === ED) return DD;
      if (ED === aD) return uD(DD);
      const cD = PD(aD).filter((DD => ED >> DD & 1)).map((DD => vD.d[DD]));
      return `${yD(DD)}|conn|${cD.join("_")}`
    }

    function tD(DD) {
      const ED = {};
      for (const [aD, cD] of Object.entries(DD)) {
        const DD = AD(cD.texturePerSide),
          mD = {
            ...cD
          };
        delete mD.rootMetaDesc;
        for (let cD = 1; cD < 15; cD++) ED[GD(aD, ND(DD, cD), DD)] = {
          ...mD
        }
      }
      return ED
    }

    function KD() {
      const DD = tD({
        ...bD(),
        ...WD()
      });
      for (const ED of kD) Object.assign(DD, tD(MD(ED)));
      return DD
    }
  },
  10539: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      g: () => XD,
      k: () => CD,
      m: () => eD,
      n: () => TD
    });
    var cD = aD(10511),
      mD = aD(10551),
      kD = aD(10543);

    function TD(DD, ED) {
      let aD = [...DD];
      for (let cD = 0; cD < ED; cD++) aD = aD.map((DD => {
        let [ED, aD, cD, mD, kD, TD] = DD;
        return [cD, aD, 8 - mD, TD, kD, 8 - ED]
      }));
      return aD
    }

    function vD(DD) {
      return (0, cD.b)(DD.map((DD => {
        let [ED, aD, cD, mD, kD, TD] = DD;
        return [
          [ED, aD, cD],
          [mD, kD, TD]
        ]
      })))
    }

    function nD() {
      for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
      return [0, 1, 2, 3].map((DD => vD(TD(ED, DD))))
    }

    function sD(DD) {
      return DD.map((DD => {
        let [ED, aD, cD, mD, kD, TD] = DD;
        return [ED, 8 - kD, cD, mD, 8 - aD, TD]
      }))
    }
    const ID = [0, 0, 0, 8, 4, 8],
      uD = [0, 4, 0, 8, 8, 4],
      yD = [ID, uD],
      SD = sD(yD),
      CD = {
        bot: nD(...yD),
        top: nD(...SD)
      };

    function FD(DD) {
      return Object.fromEntries(mD.j.map((ED => [ED, DD(ED)])))
    }
    const jD = {
        innerLeft: [ID, uD, [4, 4, 4, 8, 8, 8]],
        innerRight: [ID, uD, [0, 4, 4, 4, 8, 8]],
        outerLeft: [ID, [4, 4, 0, 8, 8, 4]],
        outerRight: [ID, [0, 4, 0, 4, 8, 4]]
      },
      VD = FD((DD => sD(jD[DD]))),
      eD = {
        bot: FD((DD => nD(...jD[DD]))),
        top: FD((DD => nD(...VD[DD])))
      },
      bD = nD([0, 0, 0, 8, 8, 1]),
      WD = nD([0, 0, 0, 8, 1, 8]),
      wD = nD([0, 0, 0, 8, 6, 8]),
      MD = nD([0, 0, 0, 8, 3, 8]),
      AD = nD([0, 0, 3, 8, 8, 6]),
      PD = nD([0, 0, 0, 8, 8, 2]),
      ND = nD([0, 0, 2, 8, 8, 3]),
      GD = nD([1, 0, 0, 7, 8, 6]),
      tD = nD([0, 0, 0, 8, 8, 2]),
      KD = nD([0, 0, 3, 8, 8, 5]),
      HD = nD([0, 0, 6, 8, 8, 8]),
      QD = nD([3, 0, 3, 5, 8, 5]),
      rD = [0, 0, 0, 8, 6, 8],
      qD = nD(rD),
      BD = nD(rD, [0, 6, 7, 8, 7, 8]),
      JD = nD(rD, [0, 6, 0, 8, 8, 1]),
      RD = {
        "Dangling Rope": nD([3, 0, 3, 5, 8, 5]),
        "Dangling Vine": nD([2, 0, 2, 6, 8, 6]),
        Vines: bD,
        Board: bD,
        "Slime Trail": WD,
        "Wood Spikes": wD,
        "Stone Spikes": wD,
        "Iron Spikes": wD,
        "Gold Spikes": wD,
        "Diamond Spikes": wD,
        "Kill Spikes": wD,
        "Landing Pad": MD,
        "Weak Jump Pad": MD,
        "Jump Pad": MD,
        "Strong Jump Pad": MD,
        "Super Jump Pad": MD,
        "Slicing Board": nD([1, 0, 1, 7, 2, 7]),
        Football: nD([2, 0, 2, 6, 4, 6]),
        "Coloured Wheel": nD([0, 0, 3, 8, 8, 5]),
        Lantern: nD([1, 0, 1, 7, 8, 7])
      };

    function XD(DD, ED) {
      var aD, cD, mD, TD;
      let vD = RD[DD.meta.rootName];
      const nD = null !== (aD = null !== (cD = DD.blockModel) && void 0 !== cD ? cD : ED.blockModel) && void 0 !== aD ? aD : "";
      "noticeboard_standing_leg" === nD ? vD = QD : nD.startsWith("noticeboard_standing") ? vD = KD : nD.startsWith("noticeboard_wall") ? vD = HD : DD.meta.rootName.endsWith(" Directional Arrow") ? vD = WD : DD.meta.rootName.endsWith(" Ladder") ? vD = tD : DD.meta.rootName.endsWith(" Strongbed Head") ? vD = JD : DD.meta.rootName.endsWith(" Strongbed") ? vD = BD : / Bed(?: Head)?$/.test(DD.meta.rootName) ? vD = qD : /^_(Sheep|Cow|Pig|Horse|Wolf|Deer|Wildcat|Camel) Painting /.test(nD) ? vD = bD : / Banner(?: Flag)?(?: Hanging)?$/.test(nD) ? vD = nD.endsWith(" Flag Hanging") ? ND : nD.endsWith(" Hanging") ? PD : AD : "lantern_wall" === nD && (vD = GD);
      const sD = kD.f.includes(DD.meta.rootName) ? 2 : 0;
      return null === (mD = vD) || void 0 === mD ? void 0 : mD[((null !== (TD = DD.meta.rot) && void 0 !== TD ? TD : 1) - 1 + sD) % 4]
    }
  },
  10551: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD,
      f: () => kD,
      g: () => TD,
      i: () => sD,
      j: () => mD,
      k: () => nD
    });
    let cD = function(DD) {
      return DD[DD.bot = 0] = "bot", DD[DD.top = 1] = "top", DD[DD.side = 2] = "side", DD
    }({});
    const mD = ["innerLeft", "innerRight", "outerLeft", "outerRight"];
    class kD {
      constructor(DD, ED, aD, cD) {
        this.rootName = DD, this.rootId = ED, this.metaStr = aD, this.variant = void 0, this.variant = cD, Object.freeze(this)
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
      get qc() {
        return this.variant.qc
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

    function TD(DD, ED) {
      ED.meta = sD(ED.name, ED.id, (ED => DD[ED].id), ED.rootMetaDesc)
    }
    const vD = new Map;

    function nD(DD) {
      var ED;
      const aD = vD.get(DD);
      if (void 0 !== aD) return aD;
      const kD = DD.includes("rot") ? parseInt(DD.split("rot")[1][0]) : null;
      let TD = !!DD.includes("open") || null;
      DD.includes("closed") && (TD = !1);
      let nD = DD.includes("bot") ? cD.bot : null;
      DD.includes("top") ? nD = cD.top : DD.includes("side") && (nD = cD.side);
      const sD = !!DD.includes("Growing") || null,
        ID = !!DD.includes("TreeBase") || null,
        uD = !!DD.includes("TreeCanopy") || null,
        yD = DD.includes("books") ? parseInt(DD.split("books")[1][0]) : null,
        SD = !!DD.includes("FreshlyGrown") || null,
        CD = !(!DD.includes("Roots") || DD.includes("GrassRoots")) || null,
        FD = !!DD.includes("Lava") || null,
        jD = !("Top" !== DD && !DD.includes("|Top") && !DD.startsWith("Top|")) || null,
        VD = !!DD.includes("GrassRoots") || null,
        eD = !!DD.includes("Breaking") || null,
        bD = !!DD.includes("Flashing") || null,
        WD = null !== (ED = mD.find((ED => DD.endsWith(`|${ED}`)))) && void 0 !== ED ? ED : null,
        wD = DD.includes("charging") ? parseInt(DD.split("charging")[1][0]) : null,
        MD = DD.includes("dir") ? parseInt(DD.split("dir")[1][0]) : null,
        AD = !!DD.includes("RequiresAmmo") || null,
        PD = ID ? DD.split("|")[1] : null,
        ND = Object.freeze({
          rot: kD,
          open: TD,
          halfblockPlacement: nD,
          qc: sD,
          treeBase: ID,
          treeCanopy: uD,
          books: yD,
          freshlyGrown: SD,
          roots: CD,
          lava: FD,
          top: jD,
          grassRoots: VD,
          breaking: eD,
          flashing: bD,
          stairsCorner: WD,
          charging: wD,
          direction: MD,
          requiresAmmo: AD,
          woodType: PD,
          caughtMobType: null
        });
      return vD.set(DD, ND), ND
    }
    Object.keys(nD(""));

    function sD(DD, ED, aD, cD) {
      const mD = null !== cD && void 0 !== cD ? cD : DD,
        [TD, ...vD] = mD.split("|"),
        sD = vD.join("|");
      if (mD.startsWith("Caught Mob")) {
        const DD = mD.split(" ")[2].replaceAll("_", " ");
        return new kD(TD, aD(TD), sD, Object.freeze({
          ...nD(sD),
          caughtMobType: DD
        }))
      }
      return vD.length > 0 ? new kD(TD, aD(TD), sD, nD(sD)) : new kD(DD, ED, "", nD(""))
    }
  },
  10592: (DD, ED, aD) => {
    function cD(DD) {
      return "string" === typeof DD ? DD : DD.animTextures[0]
    }
    aD.d(ED, {
      c: () => mD,
      g: () => kD,
      h: () => cD,
      i: () => vD,
      k: () => TD
    });
    class mD {
      constructor(DD) {
        Object.assign(this, DD)
      }
    }
    class kD {
      constructor(DD) {
        Object.assign(this, DD)
      }
    }
    const TD = [{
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
      vD = 56 == aD.j ? ["ttb", "displayName", "harvestLevel", "stoodOnSpeedMultiplier", "specialToolDrop", "specialToolBonusDrops", "drops", "onMinedAura", "description", "altActionable", "eatHealAmt", "eatShieldAmt", "afterEatenItem", "minChargeStateToUse", "damage", "attackRange", "attackCooldownMs", "abilityCooldownMs", "dashImpulse", "knockbackHorizontalScalar", "knockbackVerticalScalar", "comboInfo", "velocityMultiplier", "fishingRodInfo", "secondaryDamage", "absorbThrowable", "armourReduction", "knockbackReduction", "CrosshairText", "gunStats", "showInCreativeInven", "bridgeLength", "fireInterval"] : null
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);