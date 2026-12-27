export const id = 101;
export const ids = [101];
export const modules = {
  10332: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => uZ,
      D: () => vZ,
      E: () => NZ,
      G: () => CZ,
      b: () => aZ,
      d: () => sZ,
      h: () => qZ,
      j: () => rZ,
      l: () => zZ,
      p: () => yZ,
      s: () => pZ,
      u: () => GZ,
      y: () => KZ
    });
    const aZ = 55 == QZ.j ? ["Conveyor Belt", "Splitter", "Sorting Gate", "Belt Loader", "Fast Belt", "Belt Lift", "Belt Drop", "Belt Tunnel", "Express Belt", "Fast Loader"] : null,
      sZ = .002,
      GZ = 2,
      pZ = 3,
      yZ = .5,
      rZ = 200;

    function NZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sZ;
      return Math.max(0, Math.min((QZ - ZZ) * aZ, fZ))
    }

    function gZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sZ;
      const GZ = [];
      let pZ = fZ;
      for (const sZ of ZZ) {
        const ZZ = NZ(sZ.at, pZ, QZ, aZ);
        GZ.push(ZZ), pZ = ZZ - yZ
      }
      return GZ
    }

    function IZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sZ;
      return 0 === ZZ.length ? 1 / 0 : ZZ[0].at + fZ / QZ
    }

    function CZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sZ,
        GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const pZ = gZ(ZZ, fZ, QZ, aZ),
        [yZ] = ZZ.splice(GZ, 1);
      return pZ.splice(GZ, 1), ZZ.forEach(((ZZ, fZ) => {
        ZZ.at = QZ - pZ[fZ] / aZ
      })), yZ
    }

    function KZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sZ;
      for (let sZ = IZ(ZZ, fZ, aZ); sZ <= QZ; sZ = IZ(ZZ, fZ, aZ)) {
        const QZ = CZ(ZZ, fZ, sZ, aZ);
        QZ.at = sZ, ZZ.push(QZ)
      }
    }

    function vZ(ZZ, fZ, QZ) {
      return {
        name: ZZ,
        at: QZ - fZ / (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sZ)
      }
    }

    function uZ(ZZ, fZ, QZ, aZ, GZ) {
      let pZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : sZ;
      const yZ = gZ(ZZ, fZ, GZ, pZ);
      let rZ = 0;
      ZZ.forEach(((ZZ, fZ) => {
        ZZ.at = GZ - yZ[fZ] / pZ, yZ[fZ] > aZ && (rZ = fZ + 1)
      })), QZ.at = GZ - aZ / pZ, ZZ.splice(rZ, 0, QZ)
    }
    const qZ = "baf2BeltLines",
      zZ = "baf2BeltMoves"
  },
  10334: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      C: () => CZ,
      F: () => IZ,
      I: () => KZ,
      M: () => pZ,
      P: () => nZ,
      R: () => cZ,
      U: () => oZ,
      V: () => hZ,
      Z: () => NZ,
      ab: () => qZ,
      b: () => sZ,
      cb: () => zZ,
      e: () => gZ,
      eb: () => rZ,
      i: () => GZ,
      k: () => JZ,
      o: () => uZ,
      r: () => WZ,
      u: () => SZ,
      y: () => bZ,
      z: () => AZ
    });
    var aZ = QZ(472);
    const sZ = {
        "Belt Lift": 1,
        "Belt Drop": -1
      },
      GZ = "Belt Tunnel",
      pZ = 5,
      yZ = "|exit";

    function rZ(ZZ, fZ) {
      return fZ ? `${GZ}|meta|rot${ZZ}${yZ}` : 1 === ZZ ? GZ : `${GZ}|meta|rot${ZZ}`
    }

    function NZ(ZZ) {
      return ZZ.endsWith(yZ) && ZZ.startsWith(`${GZ}|`)
    }
    const gZ = [
        [0, -1],
        [-1, 0],
        [0, 1],
        [1, 0]
      ],
      IZ = "Splitter",
      CZ = "Sorting Gate",
      KZ = {
        leftRight: "",
        leftFront: "|leftFront",
        frontRight: "|frontRight"
      },
      vZ = {
        leftRight: ["right", "left"],
        leftFront: ["left", "front"],
        frontRight: ["front", "right"]
      },
      uZ = "|right";

    function qZ(ZZ) {
      return ZZ.split("|")[0] !== IZ ? null : ZZ.endsWith(KZ.leftFront) ? "leftFront" : ZZ.endsWith(KZ.frontRight) ? "frontRight" : "leftRight"
    }

    function zZ(ZZ, fZ, QZ) {
      return function(ZZ) {
        const fZ = qZ(ZZ);
        return null === fZ ? [] : vZ[fZ]
      }(ZZ).map((ZZ => "right" === ZZ ? [QZ, -fZ] : "left" === ZZ ? [-QZ, fZ] : [fZ, QZ]))
    }

    function hZ(ZZ) {
      return ZZ.split("|")[0] === CZ && ZZ.endsWith(uZ)
    }

    function oZ(ZZ, fZ, QZ) {
      return hZ(ZZ) ? [QZ, -fZ] : [-QZ, fZ]
    }
    const nZ = 55 == QZ.j ? ["Conveyor Belt", "Fast Belt", "Express Belt"] : null,
      JZ = ["turnLeft", "turnRight"];

    function cZ(ZZ, fZ, QZ) {
      return null !== QZ ? `${ZZ}|meta|rot${fZ}|${QZ}` : 1 === fZ ? ZZ : `${ZZ}|meta|rot${fZ}`
    }
    const bZ = 55 == QZ.j ? ["Burner Drill", "Crusher", "Smelter", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Centrifuge", "Synthesizer", "Mob Farm"] : null,
      AZ = 192,
      WZ = 7 * aZ.z,
      SZ = 4 * aZ.z
  },
  10305: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ
    });
    const aZ = {
      1: [1, 0],
      2: [0, -1],
      3: [-1, 0],
      4: [0, 1]
    }
  },
  10264: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => If,
      f: () => sf,
      g: () => gf,
      j: () => yf,
      k: () => Nf,
      l: () => yf,
      o: () => pf,
      q: () => Gf
    });
    var aZ = QZ(10271);
    if (55 == QZ.j) var sZ = QZ(155);
    var GZ = QZ(10274),
      pZ = QZ(10341);
    var yZ = QZ(10348);
    const rZ = [12, 14, 16, 18, 20, 22, 24, 26, 28, 30],
      NZ = [32, 34, 36, 38, 40, 42, 44],
      gZ = "Dash Road",
      IZ = "Dash Lane Line",
      CZ = "Dash Centre Line";

    function KZ(ZZ) {
      return `${gZ} ${ZZ}`
    }

    function vZ(ZZ) {
      return `${IZ} ${ZZ}`
    }

    function uZ(ZZ) {
      return `${CZ} ${ZZ}`
    }

    function qZ(ZZ, fZ, QZ) {
      return {
        displayName: ZZ,
        ttb: 5e11,
        textureInfo: fZ,
        harvestType: "rock",
        drops: null,
        showInCreativeInven: !1,
        soundType: {
          break: "glass",
          place: "glass"
        },
        surfaceVelocity: [0, 0, QZ]
      }
    }
    var zZ = QZ(10352),
      hZ = QZ(10360),
      oZ = QZ(10365),
      nZ = QZ(10367),
      JZ = QZ(10290),
      cZ = QZ(6599),
      bZ = QZ(10375),
      AZ = QZ(167),
      WZ = QZ(10337),
      SZ = QZ(10310),
      LZ = QZ(467),
      eZ = QZ(3982),
      MZ = QZ(10285),
      XZ = QZ(10324),
      dZ = QZ(6640);
    if (55 == QZ.j) var EZ = QZ(10380);
    const tZ = ["Maple", "Pine", "Plum", "Cedar", "Aspen", "Jungle", "Palm", "Pear", "Cherry", "Spectral", "Mango"],
      iZ = tZ.map((ZZ => ({
        wood: ZZ,
        block: "Maple" === ZZ ? "Showcase" : `${ZZ} Item Pedestal`
      })));
    new Set(iZ.map((ZZ => {
      let {
        block: fZ
      } = ZZ;
      return fZ
    })));
    const HZ = ["Red", "Green", "Blue", "Yellow"].map((ZZ => `${ZZ} Present`));
    new Set(HZ);
    const PZ = {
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
      UH: [14, 8, 11],
      drops: null,
      specialToolDrop: {
        tool: [...AZ.ld],
        drops: "Slime Trail"
      }
    };

    function UZ(ZZ, fZ) {
      let {
        textureAnimation: QZ,
        rotatable: aZ = !0
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      return {
        model: aZ ? "rotatable" : "CustomModel",
        modelScale: 8,
        blockModel: ZZ,
        blockModelItem: !0,
        heldItemScale: 4,
        itemTexture: fZ,
        customModelInfo: {
          yOffset: -.5,
          yRotOffset: aZ ? Math.PI : void 0,
          textureAnimation: QZ
        }
      }
    }

    function kZ() {
      return {
        displayName: {
          translationKey: "item:furnace"
        },
        ttb: 4200,
        harvestType: "rock",
        description: {
          translationKey: "item:furnaceDescription"
        },
        ...UZ("Furnace", "furnace")
      }
    }
    const VZ = (0, aZ.b)([
        [
          [0, 0, 0],
          [8, 1, 8]
        ]
      ]),
      DZ = [(0, MZ.wc)("Maple Stairs", {
        displayName: {
          translationKey: "item:mapleStairs"
        },
        ttb: 1800,
        textureInfo: "planks_maple",
        harvestType: "wood"
      }), (0, MZ.wc)("Pine Stairs", {
        displayName: {
          translationKey: "item:pineStairs"
        },
        ttb: 1800,
        textureInfo: "planks_pine",
        harvestType: "wood"
      }), (0, MZ.wc)("Plum Stairs", {
        displayName: {
          translationKey: "item:plumStairs"
        },
        ttb: 1800,
        textureInfo: "planks_plum",
        harvestType: "wood"
      }), (0, MZ.wc)("Cedar Stairs", {
        displayName: {
          translationKey: "item:cedarStairs"
        },
        ttb: 1800,
        textureInfo: "planks_cedar",
        harvestType: "wood"
      }), (0, MZ.wc)("Aspen Stairs", {
        displayName: {
          translationKey: "item:aspenStairs"
        },
        ttb: 1800,
        textureInfo: "planks_aspen",
        harvestType: "wood"
      }), (0, MZ.wc)("Jungle Stairs", {
        displayName: {
          translationKey: "item:jungleStairs"
        },
        ttb: 1800,
        textureInfo: "planks_jungle",
        harvestType: "wood"
      }), (0, MZ.wc)("Palm Stairs", {
        displayName: {
          translationKey: "item:palmStairs"
        },
        ttb: 1800,
        textureInfo: "planks_palm",
        harvestType: "wood"
      }), (0, MZ.wc)("Pear Stairs", {
        displayName: {
          translationKey: "item:pearStairs"
        },
        ttb: 1800,
        textureInfo: "planks_pear",
        harvestType: "wood"
      }), (0, MZ.wc)("Cherry Stairs", {
        displayName: {
          translationKey: "item:cherryStairs"
        },
        ttb: 1800,
        textureInfo: "planks_cherry",
        harvestType: "wood"
      }), (0, MZ.wc)("Spectral Stairs", {
        displayName: {
          translationKey: "item:spectralStairs"
        },
        ttb: 1800,
        textureInfo: "planks_spectral",
        harvestType: "wood"
      }), (0, MZ.wc)("Mango Stairs", {
        displayName: {
          translationKey: "item:mangoStairs"
        },
        ttb: 1800,
        textureInfo: "planks_mango",
        harvestType: "wood"
      }), (0, MZ.wc)("Messy Stone Stairs", {
        displayName: {
          translationKey: "item:messyStoneStairs"
        },
        ttb: 1800,
        textureInfo: "messy_stone",
        harvestType: "rock"
      }), (0, MZ.wc)("Stone Stairs", {
        displayName: {
          translationKey: "item:stoneStairs"
        },
        ttb: 1800,
        textureInfo: "stone",
        harvestType: "rock"
      }), (0, MZ.wc)("Smooth Stone Stairs", {
        displayName: {
          translationKey: "item:smoothStoneStairs"
        },
        ttb: 1800,
        textureInfo: "smooth_stone",
        harvestType: "rock"
      }), (0, MZ.wc)("Engraved Stone Stairs", {
        displayName: {
          translationKey: "item:engravedStoneStairs"
        },
        ttb: 1800,
        textureInfo: "stonebrick_carved",
        harvestType: "rock"
      }), (0, MZ.wc)("Stone Bricks Stairs", {
        displayName: {
          translationKey: "item:stoneBricksStairs"
        },
        ttb: 1800,
        textureInfo: "stonebrick",
        harvestType: "rock"
      }), (0, MZ.wc)("Mossy Stone Stairs", {
        displayName: {
          translationKey: "item:mossyStoneStairs"
        },
        ttb: 1800,
        textureInfo: "mossy_cobblestone",
        harvestType: "rock"
      }), (0, MZ.wc)("Mossy Stone Bricks Stairs", {
        displayName: {
          translationKey: "item:mossyStoneBricksStairs"
        },
        ttb: 1800,
        textureInfo: "stonebrick_mossy",
        harvestType: "rock"
      }), (0, MZ.wc)("Andesite Stairs", {
        displayName: {
          translationKey: "item:andesiteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_andesite",
        harvestType: "rock"
      }), (0, MZ.wc)("Smooth Andesite Stairs", {
        displayName: {
          translationKey: "item:smoothAndesiteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_andesite_smooth",
        harvestType: "rock"
      }), (0, MZ.wc)("Engraved Andesite Stairs", {
        displayName: {
          translationKey: "item:engravedAndesiteStairs"
        },
        ttb: 1800,
        textureInfo: "engraved_andesite",
        harvestType: "rock"
      }), (0, MZ.wc)("Andesite Bricks Stairs", {
        displayName: {
          translationKey: "item:andesiteBricksStairs"
        },
        ttb: 1800,
        textureInfo: "andesite_brick",
        harvestType: "rock"
      }), (0, MZ.wc)("Diorite Stairs", {
        displayName: {
          translationKey: "item:dioriteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_diorite",
        harvestType: "rock"
      }), (0, MZ.wc)("Smooth Diorite Stairs", {
        displayName: {
          translationKey: "item:smoothDioriteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_diorite_smooth",
        harvestType: "rock"
      }), (0, MZ.wc)("Engraved Diorite Stairs", {
        displayName: {
          translationKey: "item:engravedDioriteStairs"
        },
        ttb: 1800,
        textureInfo: "engraved_diorite",
        harvestType: "rock"
      }), (0, MZ.wc)("Diorite Bricks Stairs", {
        displayName: {
          translationKey: "item:dioriteBricksStairs"
        },
        ttb: 1800,
        textureInfo: "diorite_brick",
        harvestType: "rock"
      }), (0, MZ.wc)("Granite Stairs", {
        displayName: {
          translationKey: "item:graniteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_granite",
        harvestType: "rock"
      }), (0, MZ.wc)("Smooth Granite Stairs", {
        displayName: {
          translationKey: "item:smoothGraniteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_granite_smooth",
        harvestType: "rock"
      }), (0, MZ.wc)("Engraved Granite Stairs", {
        displayName: {
          translationKey: "item:engravedGraniteStairs"
        },
        ttb: 1800,
        textureInfo: "engraved_granite",
        harvestType: "rock"
      }), (0, MZ.wc)("Granite Bricks Stairs", {
        displayName: {
          translationKey: "item:graniteBricksStairs"
        },
        ttb: 1800,
        textureInfo: "granite_brick",
        harvestType: "rock"
      }), (0, MZ.wc)("Sandstone Stairs", {
        displayName: {
          translationKey: "item:sandstoneStairs"
        },
        ttb: 960,
        textureInfo: "sandstone_normal",
        harvestType: "rock"
      }), (0, MZ.wc)("Smooth Sandstone Stairs", {
        displayName: {
          translationKey: "item:smoothSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "sandstone_top",
        harvestType: "rock"
      }), (0, MZ.wc)("Engraved Sandstone Stairs", {
        displayName: {
          translationKey: "item:engravedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "chiseled_sandstone",
        harvestType: "rock"
      }), (0, MZ.wc)("Marked Sandstone Stairs", {
        displayName: {
          translationKey: "item:markedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "cut_sandstone",
        harvestType: "rock"
      }), (0, MZ.wc)("Sandstone Bricks Stairs", {
        displayName: {
          translationKey: "item:sandstoneBricksStairs"
        },
        ttb: 960,
        textureInfo: "sandstone_brick",
        harvestType: "rock"
      }), (0, MZ.wc)("Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:redSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "red_sandstone",
        harvestType: "rock"
      }), (0, MZ.wc)("Smooth Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:smoothRedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "red_sandstone_top",
        harvestType: "rock"
      }), (0, MZ.wc)("Engraved Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:engravedRedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "chiseled_red_sandstone",
        harvestType: "rock"
      }), (0, MZ.wc)("Marked Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:markedRedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "cut_red_sandstone",
        harvestType: "rock"
      }), (0, MZ.wc)("Red Sandstone Bricks Stairs", {
        displayName: {
          translationKey: "item:redSandstoneBricksStairs"
        },
        ttb: 960,
        textureInfo: "red_sandstone_brick",
        harvestType: "rock"
      }), (0, MZ.wc)("Bricks Stairs", {
        displayName: {
          translationKey: "item:bricksStairs"
        },
        ttb: 2400,
        textureInfo: "brick",
        harvestType: "rock"
      }), (0, MZ.wc)("Ice Bricks Stairs", {
        displayName: {
          translationKey: "item:iceBricksStairs"
        },
        ttb: 1800,
        textureInfo: "ice_brick",
        harvestType: "rock",
        harvestLevel: 0,
        stoodOnSpeedMultiplier: 1.4
      }), ...(0, MZ.x)("Concrete", (ZZ => ({
        displayName: {
          translationKey: `item:${(0,AZ.td)(ZZ)}ConcreteStairs`
        },
        ttb: 2160,
        textureInfo: `${(0,AZ.xd)(ZZ)}_concrete`,
        harvestType: "rock"
      }))), ...(0, MZ.x)("Chalk", (ZZ => {
        const fZ = {
          colour: `$t(colour:${(0,AZ.xd)(ZZ)})`
        };
        return {
          displayName: {
            translationKey: "item:colouredChalkStairs",
            params: fZ
          },
          description: {
            translationKey: "item:colouredChalkStairsDescription",
            params: fZ
          },
          ttb: 850,
          textureInfo: `chalk_${(0,AZ.xd)(ZZ)}`,
          harvestType: "rock"
        }
      })), ...(0, MZ.x)("Chalk Bricks", (ZZ => {
        const fZ = {
          colour: `$t(colour:${(0,AZ.xd)(ZZ)})`
        };
        return {
          displayName: {
            translationKey: "item:colouredChalkBricksStairs",
            params: fZ
          },
          description: {
            translationKey: "item:colouredChalkBricksStairsDescription",
            params: fZ
          },
          ttb: 850,
          textureInfo: `chalk_bricks_${(0,AZ.xd)(ZZ)}`,
          harvestType: "rock"
        }
      }))],
      YZ = {
        displayName: {
          translationKey: "item:chest"
        },
        ttb: 3e3,
        harvestType: "wood"
      },
      OZ = {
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
      FZ = {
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
    let TZ = {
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
          "Golem Pickaxe": WZ.j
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
          "Golem Pickaxe": WZ.j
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
          "Golem Pickaxe": WZ.j
        },
        harvestLevel: 3,
        onMinedAura: 30,
        UH: [4, 4, 0]
      },
      "Lapis Lazuli Ore": {
        displayName: {
          translationKey: "item:lapisLazuliOre"
        },
        ttb: 4200,
        textureInfo: "lapis_ore",
        harvestType: "rock",
        harvestLevel: 3,
        UH: [0, 0, 2]
      },
      "Emerald Ore": {
        displayName: {
          translationKey: "item:emeraldOre"
        },
        ttb: 4500,
        textureInfo: "emerald_ore",
        harvestType: "rock",
        harvestLevel: 3,
        UH: [1, 3, 1]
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
          "Golem Pickaxe": WZ.j
        },
        description: {
          translationKey: "item:diamondOreDescription"
        },
        onMinedAura: 40,
        UH: [2, 5, 5]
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
        UH: [14, 10, 4]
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
      ...OZ,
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
        UH: [14, 14, 14]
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
        textureInfo: (0, yZ.y)(),
        iC: !0,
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
        UH: [5, 14, 14]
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
        UH: [15, 15, 13]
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
      ...(0, MZ.Tb)("Furnace", {
        ...kZ(),
        rootMetaDesc: "Furnace|meta|rot1"
      }),
      ...(0, MZ.Tb)("Workbench", {
        displayName: {
          translationKey: "item:workbench"
        },
        ttb: 3e3,
        harvestType: "wood",
        rootMetaDesc: "Workbench|meta|rot1",
        description: {
          translationKey: "item:workbenchDescription"
        },
        ...UZ("Workbench", "workbench")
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
      ...(0, MZ.Xb)("Chest", {
        ...YZ,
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
      ...(0, MZ.Tb)("Maple Ladder", {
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
      ...(0, MZ.Tb)("Vines", {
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
      ...(0, MZ.Tb)("Iron Ladder", {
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
        ...UZ("Artisan Bench", "artisan_bench", {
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
      ...(0, MZ.Gb)("Wheat", {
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
      ...(0, MZ.Tb)("White Bed", {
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
      ...(0, MZ.Tb)("_White Bed Head", {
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
      ...(0, MZ.Tb)("Orange Bed", {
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
      ...(0, MZ.Tb)("_Orange Bed Head", {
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
      ...(0, MZ.Tb)("Magenta Bed", {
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
      ...(0, MZ.Tb)("_Magenta Bed Head", {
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
      ...(0, MZ.Tb)("Light Blue Bed", {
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
      ...(0, MZ.Tb)("_Light Blue Bed Head", {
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
      ...(0, MZ.Tb)("Yellow Bed", {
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
      ...(0, MZ.Tb)("_Yellow Bed Head", {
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
      ...(0, MZ.Tb)("Lime Bed", {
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
      ...(0, MZ.Tb)("_Lime Bed Head", {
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
      ...(0, MZ.Tb)("Pink Bed", {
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
      ...(0, MZ.Tb)("_Pink Bed Head", {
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
      ...(0, MZ.Tb)("Gray Bed", {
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
      ...(0, MZ.Tb)("_Gray Bed Head", {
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
      ...(0, MZ.Tb)("Light Gray Bed", {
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
      ...(0, MZ.Tb)("_Light Gray Bed Head", {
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
      ...(0, MZ.Tb)("Cyan Bed", {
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
      ...(0, MZ.Tb)("_Cyan Bed Head", {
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
      ...(0, MZ.Tb)("Purple Bed", {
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
      ...(0, MZ.Tb)("_Purple Bed Head", {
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
      ...(0, MZ.Tb)("Blue Bed", {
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
      ...(0, MZ.Tb)("_Blue Bed Head", {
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
      ...(0, MZ.Tb)("Brown Bed", {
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
      ...(0, MZ.Tb)("_Brown Bed Head", {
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
      ...(0, MZ.Tb)("Green Bed", {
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
      ...(0, MZ.Tb)("_Green Bed Head", {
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
      ...(0, MZ.Tb)("Red Bed", {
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
      ...(0, MZ.Tb)("_Red Bed Head", {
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
      ...(0, MZ.Tb)("Black Bed", {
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
      ...(0, MZ.Tb)("_Black Bed Head", {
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
          "Golem Pickaxe": WZ.j
        },
        description: {
          translationKey: "item:moonstoneOreDescription"
        },
        onMinedAura: 50,
        UH: [6, 6, 6]
      },
      ...(0, MZ.Xb)("Moonstone Chest", {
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
        UH: [9, 3, 1]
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
      ...(0, MZ.$b)("Fallen Maple Leaves", {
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
      ...(0, MZ.$b)("Maple Slab", {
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
      ...(0, MZ.$b)("Pine Slab", {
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
      ...(0, MZ.$b)("Plum Slab", {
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
      ...(0, MZ.$b)("Cedar Slab", {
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
      ...(0, MZ.$b)("Aspen Slab", {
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
      ...(0, MZ.$b)("Jungle Slab", {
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
      ...(0, MZ.$b)("Palm Slab", {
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
      ...(0, MZ.$b)("Dirt Slab", {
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
      ...(0, MZ.$b)("Grass Slab", {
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
      ...(0, MZ.$b)("Messy Stone Slab", {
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
      ...(0, MZ.$b)("Stone Slab", {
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
      ...(0, MZ.$b)("Smooth Stone Slab", {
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
      ...(0, MZ.$b)("Engraved Stone Slab", {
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
      ...(0, MZ.$b)("Stone Bricks Slab", {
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
      ...(0, MZ.$b)("Mossy Stone Slab", {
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
      ...(0, MZ.$b)("Mossy Stone Bricks Slab", {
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
      ...(0, MZ.$b)("Andesite Slab", {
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
      ...(0, MZ.$b)("Smooth Andesite Slab", {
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
      ...(0, MZ.$b)("Engraved Andesite Slab", {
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
      ...(0, MZ.$b)("Andesite Bricks Slab", {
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
      ...(0, MZ.$b)("Diorite Slab", {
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
      ...(0, MZ.$b)("Smooth Diorite Slab", {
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
      ...(0, MZ.$b)("Engraved Diorite Slab", {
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
      ...(0, MZ.$b)("Diorite Bricks Slab", {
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
      ...(0, MZ.$b)("Granite Slab", {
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
      ...(0, MZ.$b)("Smooth Granite Slab", {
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
      ...(0, MZ.$b)("Engraved Granite Slab", {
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
      ...(0, MZ.$b)("Granite Bricks Slab", {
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
      ...(0, MZ.$b)("Sandstone Slab", {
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
      ...(0, MZ.$b)("Smooth Sandstone Slab", {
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
      ...(0, MZ.$b)("Engraved Sandstone Slab", {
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
      ...(0, MZ.$b)("Marked Sandstone Slab", {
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
      ...(0, MZ.$b)("Sandstone Bricks Slab", {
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
      ...(0, MZ.$b)("Red Sandstone Slab", {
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
      ...(0, MZ.$b)("Smooth Red Sandstone Slab", {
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
      ...(0, MZ.$b)("Engraved Red Sandstone Slab", {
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
      ...(0, MZ.$b)("Marked Red Sandstone Slab", {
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
      ...(0, MZ.$b)("Red Sandstone Bricks Slab", {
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
      ...(0, MZ.$b)("Bricks Slab", {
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
      ...(0, MZ.$b)("Ice Bricks Slab", {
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
      ...(0, MZ.$b)("Pear Slab", {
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
      ...(0, MZ.Tb)("Board", {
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
      ...(0, MZ.Tb)("Attached Watermelon Stem", {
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
      ...(0, MZ.Tb)("Attached Pumpkin Stem", {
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
      ...(0, MZ.Xb)("Carved Pumpkin", {
        displayName: {
          translationKey: "item:carvedPumpkin"
        },
        ttb: 1200,
        textureInfo: ["carved_pumpkin", "pumpkin_side", "pumpkin_top"],
        harvestType: "wood",
        rootMetaDesc: "Carved Pumpkin|meta|rot1"
      }),
      ...(0, MZ.Xb)("Jack o'Lantern", {
        displayName: {
          translationKey: "item:jackO'Lantern"
        },
        ttb: 1200,
        textureInfo: ["pumpkin_face_on", "pumpkin_side", "pumpkin_top"],
        harvestType: "wood",
        rootMetaDesc: "Jack o'Lantern|meta|rot1",
        UH: [14, 10, 4]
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
      ...(0, MZ.Tb)("Attached Melon Stem", {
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
      ...FZ,
      ...(0, MZ.Tb)("Potion Table", {
        displayName: {
          translationKey: "item:potionTable"
        },
        ttb: 1200,
        harvestType: "wood",
        rootMetaDesc: "Potion Table|meta|rot1",
        description: {
          translationKey: "item:potionTableDescription"
        },
        ...UZ("Potion Table", "potion_table", {
          textureAnimation: {
            frames: 4,
            animationInterval: 200
          }
        })
      }),
      ...(0, MZ.Tb)("Pine Ladder", {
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
      ...(0, MZ.Tb)("Plum Ladder", {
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
      ...(0, MZ.Tb)("Cedar Ladder", {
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
      ...(0, MZ.Tb)("Aspen Ladder", {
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
      ...(0, MZ.Tb)("Jungle Ladder", {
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
      ...(0, MZ.Tb)("Palm Ladder", {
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
      ...(0, MZ.Tb)("Pear Ladder", {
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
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
        pY: VZ,
        blockModel: "carpet_yellow_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      ...(0, MZ.J)("Bookshelf", {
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
      ...(0, MZ.tb)("Mailbox", {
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
      ...(0, MZ.Gb)("Rice", {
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
      ...(0, MZ.Gb)("Cranberries", {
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
      ...(0, MZ.Gb)("Cotton", {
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
      ...(0, MZ.ab)(),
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
      ...(0, MZ.$b)("Fallen Cherry Leaves", {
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
      ...(0, MZ.$b)("Cherry Slab", {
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
      ...(0, MZ.Tb)("Cherry Ladder", {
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
      ...(0, MZ.Gb)("Corn Seeds", {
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
      ...(0, MZ.Gb)("Corn Plant", {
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
      ...(0, MZ.Xb)("Loot Chest", {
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
      ...(0, MZ.R)((ZZ => `${ZZ} Paintball Explosive`), {
        textureInfo: ZZ => [`explosive_paint_${(0,AZ.xd)(ZZ)}_side`, `explosive_paint_${(0,AZ.xd)(ZZ)}_top`],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, MZ.R)((ZZ => `${ZZ} Quick Paintball Explosive`), {
        textureInfo: ZZ => `explosive_paint_quick_${(0,AZ.xd)(ZZ)}`,
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, MZ.R)((ZZ => `${ZZ} Seeking Paintball Explosive`), {
        textureInfo: ZZ => `explosive_paint_seeking_${(0,AZ.xd)(ZZ)}`,
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, MZ.R)((ZZ => `${ZZ} Sticky Paintball Explosive`), {
        textureInfo: ZZ => `explosive_paint_sticky_${(0,AZ.xd)(ZZ)}`,
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, MZ.Tb)("White Strongbed", {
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
      ...(0, MZ.Tb)("_White Strongbed Head", {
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
      ...(0, MZ.Tb)("Orange Strongbed", {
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
      ...(0, MZ.Tb)("_Orange Strongbed Head", {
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
      ...(0, MZ.Tb)("Magenta Strongbed", {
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
      ...(0, MZ.Tb)("_Magenta Strongbed Head", {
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
      ...(0, MZ.Tb)("Light Blue Strongbed", {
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
      ...(0, MZ.Tb)("_Light Blue Strongbed Head", {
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
      ...(0, MZ.Tb)("Yellow Strongbed", {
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
      ...(0, MZ.Tb)("_Yellow Strongbed Head", {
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
      ...(0, MZ.Tb)("Lime Strongbed", {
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
      ...(0, MZ.Tb)("_Lime Strongbed Head", {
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
      ...(0, MZ.Tb)("Pink Strongbed", {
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
      ...(0, MZ.Tb)("_Pink Strongbed Head", {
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
      ...(0, MZ.Tb)("Gray Strongbed", {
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
      ...(0, MZ.Tb)("_Gray Strongbed Head", {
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
      ...(0, MZ.Tb)("Light Gray Strongbed", {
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
      ...(0, MZ.Tb)("_Light Gray Strongbed Head", {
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
      ...(0, MZ.Tb)("Cyan Strongbed", {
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
      ...(0, MZ.Tb)("_Cyan Strongbed Head", {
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
      ...(0, MZ.Tb)("Purple Strongbed", {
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
      ...(0, MZ.Tb)("_Purple Strongbed Head", {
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
      ...(0, MZ.Tb)("Blue Strongbed", {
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
      ...(0, MZ.Tb)("_Blue Strongbed Head", {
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
      ...(0, MZ.Tb)("Brown Strongbed", {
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
      ...(0, MZ.Tb)("_Brown Strongbed Head", {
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
      ...(0, MZ.Tb)("Green Strongbed", {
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
      ...(0, MZ.Tb)("_Green Strongbed Head", {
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
      ...(0, MZ.Tb)("Red Strongbed", {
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
      ...(0, MZ.Tb)("_Red Strongbed Head", {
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
      ...(0, MZ.Tb)("Black Strongbed", {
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
      ...(0, MZ.Tb)("_Black Strongbed Head", {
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
        iC: !0,
        drops: null,
        harvestType: "rock",
        UH: [14, 8, 2]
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
      ...(0, MZ.R)((ZZ => `Spawn Block (${ZZ})`), {
        displayName: ZZ => ({
          translationKey: `item:${(0,AZ.td)(ZZ)}SpawnBlock`
        }),
        ttb: 1500,
        textureInfo: ZZ => [`${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[1`, `${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[2`, `${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[3`, `${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[4`, `${(0,AZ.xd)(ZZ)}_spawn_block_side`],
        texturePerSide: [4, 4, 2, 4, 4, 4],
        harvestType: "rock",
        rootMetaDesc: ZZ => `Spawn Block (${ZZ})|meta|rot1`,
        description: {
          translationKey: "item:spawnBlockDescription"
        }
      }),
      ...(0, MZ.R)((ZZ => `Spawn Block (${ZZ})|meta|rot2`), {
        ttb: 1500,
        textureInfo: ZZ => [`${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[1`, `${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[2`, `${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[3`, `${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[4`, `${(0,AZ.xd)(ZZ)}_spawn_block_side`],
        texturePerSide: [4, 4, 3, 4, 4, 4],
        harvestType: "rock"
      }),
      ...(0, MZ.R)((ZZ => `Spawn Block (${ZZ})|meta|rot3`), {
        ttb: 1500,
        textureInfo: ZZ => [`${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[1`, `${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[2`, `${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[3`, `${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[4`, `${(0,AZ.xd)(ZZ)}_spawn_block_side`],
        texturePerSide: [4, 4, 0, 4, 4, 4],
        harvestType: "rock"
      }),
      ...(0, MZ.R)((ZZ => `Spawn Block (${ZZ})|meta|rot4`), {
        ttb: 1500,
        textureInfo: ZZ => [`${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[1`, `${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[2`, `${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[3`, `${(0,AZ.xd)(ZZ)}_spawn_block_top[rot[4`, `${(0,AZ.xd)(ZZ)}_spawn_block_side`],
        texturePerSide: [4, 4, 1, 4, 4, 4],
        harvestType: "rock"
      }),
      ...(0, MZ.Xb)("Checkpoint Block", {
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
      ...(0, MZ.Xb)("Custom Lobby Block", {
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
      ...(0, MZ.R)((ZZ => `Generator Spawn Block (${ZZ})`), {
        displayName: ZZ => ({
          translationKey: `item:${(0,AZ.td)(ZZ)}GeneratorSpawnBlock`
        }),
        ttb: 1500,
        textureInfo: ZZ => [`${(0,AZ.xd)(ZZ)}_gen_spawn_top`, `${(0,AZ.xd)(ZZ)}_gen_spawn_coal`, `${(0,AZ.xd)(ZZ)}_gen_spawn_iron`],
        texturePerSide: [2, 2, 0, 0, 1, 1],
        harvestType: "rock",
        description: {
          translationKey: "item:teamGeneratorSpawnBlockDescription"
        }
      }, ["Red", "Blue", "Lime", "Yellow", "Cyan", "White", "Pink", "Gray"]),
      ...(0, MZ.Xb)("Trader Shop Spawn Block", {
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
      ...(0, MZ.Xb)("Wizard Shop Spawn Block", {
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
      ...(0, MZ.yb)("Pig"),
      ...(0, MZ.yb)("Cow"),
      ...(0, MZ.yb)("Sheep"),
      ...(0, MZ.yb)("Cave Golem"),
      ...(0, MZ.yb)("Draugr Zombie"),
      ...(0, MZ.yb)("Draugr Skeleton"),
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
      ...(0, MZ.yb)("Frost Golem"),
      ...(0, MZ.yb)("Frost Zombie"),
      ...(0, MZ.yb)("Frost Skeleton"),
      "Snowy Messy Stone": {
        displayName: {
          translationKey: "item:snowyMessyStone"
        },
        ttb: 1800,
        textureInfo: "snowy_messy_stone",
        harvestType: "rock"
      },
      ...(0, MZ.$b)("Snowy Stone Slab", {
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
      ...(0, MZ.yb)("Draugr Knight"),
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
      ...(0, MZ.$b)("Spectral Slab", {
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
      ...(0, MZ.Tb)("Spectral Ladder", {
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
      ...(0, MZ.Tb)("Wood Enchanting Table", {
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
        UH: [2, 0, 2]
      }),
      ...(0, MZ.Tb)("Stone Enchanting Table", {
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
        UH: [4, 0, 4]
      }),
      ...(0, MZ.Tb)("Iron Enchanting Table", {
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
        UH: [6, 0, 6]
      }),
      ...(0, MZ.Tb)("Gold Enchanting Table", {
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
        UH: [8, 0, 8]
      }),
      ...(0, MZ.Tb)("Diamond Enchanting Table", {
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
        UH: [10, 0, 10]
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
      ...(0, MZ.$b)("Pine Grass Slab", {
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
      ...(0, MZ.yb)("Wolf"),
      ...(0, MZ.yb)("Bear"),
      ...(0, MZ.yb)("Deer"),
      ...(0, MZ.yb)("Stag"),
      ...(0, MZ.Tb)("Bone Antlers", {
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
      ...(0, MZ.Tb)("Gold Antlers", {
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
        UH: [7, 7, 2]
      }),
      ...(0, MZ.yb)("Gold Watermelon Stag"),
      ...(0, MZ.Tb)("Salvaging Table", {
        displayName: {
          translationKey: "item:salvagingTable"
        },
        ttb: 1200,
        harvestType: "wood",
        rootMetaDesc: "Salvaging Table|meta|rot1",
        description: {
          translationKey: "item:salvagingTableDescription"
        },
        ...UZ("Salvaging Table", "salvaging_table")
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
      ...(0, MZ.R)((ZZ => `${ZZ} Chalk`), {
        displayName: ZZ => ({
          translationKey: "item:colouredChalk",
          params: {
            colour: `$t(colour:${(0,AZ.xd)(ZZ)})`
          }
        }),
        description: ZZ => ({
          translationKey: "item:colouredChalkDescription",
          params: {
            colour: `$t(colour:${(0,AZ.xd)(ZZ)})`
          }
        }),
        ttb: 850,
        textureInfo: ZZ => `chalk_${(0,AZ.xd)(ZZ)}`,
        harvestType: "rock"
      }),
      ...(0, MZ.R)((ZZ => `${ZZ} Chalk Bricks`), {
        displayName: ZZ => ({
          translationKey: "item:colouredChalkBricks",
          params: {
            colour: `$t(colour:${(0,AZ.xd)(ZZ)})`
          }
        }),
        description: ZZ => ({
          translationKey: "item:colouredChalkBricksDescription",
          params: {
            colour: `$t(colour:${(0,AZ.xd)(ZZ)})`
          }
        }),
        ttb: 850,
        textureInfo: ZZ => `chalk_bricks_${(0,AZ.xd)(ZZ)}`,
        harvestType: "rock"
      }),
      ...(0, MZ.Y)("$colour$ Chalk Slab", "$colour$ Chalk", "chalk_$colour$", "item:colouredChalkSlab", "item:colouredChalkSlabDescription", {
        ttb: 550,
        harvestType: "rock"
      }),
      ...(0, MZ.Y)("$colour$ Chalk Bricks Slab", "$colour$ Chalk Bricks", ["chalk_bricks_slab_side_$colour$", "chalk_bricks_$colour$"], "item:colouredChalkBricksSlab", "item:colouredChalkBricksSlabDescription", {
        ttb: 550,
        harvestType: "rock"
      }),
      ...(0, MZ.Tb)("Leaf Bed", {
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
      ...(0, MZ.Tb)("_Leaf Bed Head", {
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
      ...(0, MZ.$b)("Jungle Grass Slab", {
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
      ...(0, MZ.$b)("Mango Slab", {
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
      ...(0, MZ.Tb)("Mango Ladder", {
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
      ...(0, MZ.Tb)("Attached Banana Stem", {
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
      ...(0, MZ.yb)("Gorilla"),
      ...(0, MZ.yb)("Wildcat"),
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
      ...(0, MZ.yb)("Draugr Huntress"),
      ...(0, MZ.yb)("Magma Golem"),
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
        UH: (0, MZ.Jb)("Black")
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
        UH: (0, MZ.Jb)("Blue")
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
        UH: (0, MZ.Jb)("Brown")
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
        UH: (0, MZ.Jb)("Cyan")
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
        UH: (0, MZ.Jb)("Gray")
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
        UH: (0, MZ.Jb)("Green")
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
        UH: (0, MZ.Jb)("Grey")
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
        UH: (0, MZ.Jb)("Light Blue")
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
        UH: (0, MZ.Jb)("Light Gray")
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
        UH: (0, MZ.Jb)("Lime")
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
        UH: (0, MZ.Jb)("Magenta")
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
        UH: (0, MZ.Jb)("Orange")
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
        UH: (0, MZ.Jb)("Pink")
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
        UH: (0, MZ.Jb)("Purple")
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
        UH: (0, MZ.Jb)("Red")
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
        UH: (0, MZ.Jb)("White")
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
        UH: (0, MZ.Jb)("Yellow")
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
      ...(0, MZ.yb)("Horse"),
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
      ...(0, MZ.Gb)("Tomato Plant", {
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
      ...(0, MZ.Gb)("Carrot Plant", {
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
      ...(0, MZ.Gb)("Potato Plant", {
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
      ...(0, MZ.Gb)("Strawberry Bush", {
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
      ...(0, MZ.Gb)("Sugar Cane Plant", {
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
      ...(0, MZ.Gb)("Lettuce Plant", {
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
      ...(0, MZ.Gb)("Coffee Plant", {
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
      ...(0, MZ.Gb)("Cauliflower Plant", {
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
      ...(0, MZ.Gb)("Parsnip Plant", {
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
      ...(0, MZ.Gb)("Blueberry Bush", {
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
      ...(0, MZ.Gb)("Red Cabbage Plant", {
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
      ...(0, MZ.Gb)("Beetroot Plant", {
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
      ...(0, MZ.Xb)("Iron Chest", {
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
      ...(0, MZ.I)("White Banner", {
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
      ...(0, MZ.I)("Orange Banner", {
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
      ...(0, MZ.I)("Magenta Banner", {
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
      ...(0, MZ.I)("Light Blue Banner", {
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
      ...(0, MZ.I)("Yellow Banner", {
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
      ...(0, MZ.I)("Lime Banner", {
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
      ...(0, MZ.I)("Pink Banner", {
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
      ...(0, MZ.I)("Gray Banner", {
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
      ...(0, MZ.I)("Light Gray Banner", {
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
      ...(0, MZ.I)("Cyan Banner", {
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
      ...(0, MZ.I)("Purple Banner", {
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
      ...(0, MZ.I)("Blue Banner", {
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
      ...(0, MZ.I)("Brown Banner", {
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
      ...(0, MZ.I)("Green Banner", {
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
      ...(0, MZ.I)("Red Banner", {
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
      ...(0, MZ.I)("Black Banner", {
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
      ...(0, MZ.I)("Draugr Banner", {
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
      ...(0, MZ.yb)("Spirit Golem"),
      ...(0, MZ.yb)("Spirit Wolf"),
      ...(0, MZ.yb)("Spirit Bear"),
      ...(0, MZ.yb)("Spirit Stag"),
      ...(0, MZ.yb)("Spirit Gorilla"),
      "Fertilised Soil": {
        displayName: {
          translationKey: "item:fertilisedSoil"
        },
        ttb: 600,
        textureInfo: "fertilised_soil",
        harvestType: "granule",
        drops: "Tilled Soil"
      },
      ...(0, MZ.wb)("Sheep"),
      ...(0, MZ.wb)("Cow"),
      ...(0, MZ.wb)("Pig"),
      ...(0, MZ.wb)("Horse"),
      ...(0, MZ.wb)("Wolf"),
      ...(0, MZ.wb)("Deer"),
      ...(0, MZ.wb)("Wildcat"),
      "Hollow Crate": {
        displayName: {
          translationKey: "item:hollowCrate"
        },
        ttb: 600,
        textureInfo: "crate",
        harvestType: "wood",
        solid: !1
      },
      ...(0, MZ.yb)("Draugr Warper"),
      ...(0, MZ.Lb)("Radar", "_Radar Dish Up", "active_radar", "radar_side_active", "radar_top_active"),
      ...(0, MZ.Lb)("Inactive Radar", "_Radar Dish Down", "inactive_radar", "radar_side_inactive", "radar_top_inactive"),
      ...(0, MZ.Lb)("Active Radar", "_Radar Dish Up", "active_radar", "radar_side_active", {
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
      ...(0, MZ.Tb)("Gold Trophy", {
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
      ...(0, MZ.ac)("Magenta"),
      ...(0, MZ.ac)("Light Gray"),
      ...(0, MZ.ac)("Red"),
      "INTERNAL_MESH_Gold Trophy": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "Gold Trophy",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1
      },
      ...(0, MZ.yb)("Frost Wraith"),
      ...(0, MZ.yb)("Draugr Reaver"),
      ...(0, MZ.ac)("White"),
      ...(0, MZ.ac)("Orange"),
      ...(0, MZ.ac)("Light Blue"),
      ...(0, MZ.ac)("Yellow"),
      ...(0, MZ.ac)("Lime"),
      ...(0, MZ.ac)("Pink"),
      ...(0, MZ.ac)("Gray"),
      ...(0, MZ.ac)("Cyan"),
      ...(0, MZ.ac)("Purple"),
      ...(0, MZ.ac)("Blue"),
      ...(0, MZ.ac)("Brown"),
      ...(0, MZ.ac)("Green"),
      ...(0, MZ.ac)("Black"),
      ...(0, MZ.I)("Skull Banner", {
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
      ...(0, MZ.I)("Rainbow Banner", {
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
      ...(0, MZ.Tb)("Wood Trophy", {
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
      ...(0, MZ.Tb)("Stone Trophy", {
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
      ...(0, MZ.Tb)("Iron Trophy", {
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
      ...(0, MZ.Tb)("Diamond Trophy", {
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
      ...(0, MZ.Tb)("Moonstone Trophy", {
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
        UH: [5, 6, 8]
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
      ...(0, MZ.Tb)("White Directional Arrow", {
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
      ...(0, MZ.Tb)("Orange Directional Arrow", {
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
      ...(0, MZ.Tb)("Magenta Directional Arrow", {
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
      ...(0, MZ.Tb)("Light Blue Directional Arrow", {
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
      ...(0, MZ.Tb)("Yellow Directional Arrow", {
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
      ...(0, MZ.Tb)("Lime Directional Arrow", {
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
      ...(0, MZ.Tb)("Pink Directional Arrow", {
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
      ...(0, MZ.Tb)("Grey Directional Arrow", {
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
      ...(0, MZ.Tb)("Light Grey Directional Arrow", {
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
      ...(0, MZ.Tb)("Cyan Directional Arrow", {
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
      ...(0, MZ.Tb)("Purple Directional Arrow", {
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
      ...(0, MZ.Tb)("Blue Directional Arrow", {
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
      ...(0, MZ.Tb)("Brown Directional Arrow", {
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
      ...(0, MZ.Tb)("Green Directional Arrow", {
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
      ...(0, MZ.Tb)("Red Directional Arrow", {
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
      ...(0, MZ.Tb)("Black Directional Arrow", {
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
      ...(0, MZ.Tb)("Vending Machine", {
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
      ...(0, MZ.Tb)("_Vending Machine Top", {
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
      ...(0, MZ.Ab)("Torch", {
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
        UH: [14, 14, 12]
      }, {
        wallBlockModel: "torch_wall"
      }),
      ...(0, MZ.V)((ZZ => `${ZZ} Torch`), {
        ttb: 300,
        harvestType: "cuttable",
        itemTexture: ZZ => `torch_${(0,AZ.xd)(ZZ)}`,
        solid: !1,
        model: "CustomModel",
        modelScale: 8,
        customModelInfo: () => ({
          yOffset: -.5,
          unlit: !0
        }),
        blockModel: ZZ => `torch_${(0,AZ.xd)(ZZ)}`,
        blockModelItem: !0,
        heldItemScale: 8,
        unlitStandaloneMesh: !0,
        rootMetaDesc: ZZ => `${ZZ} Torch|meta|rot1|bot`,
        UH: ZZ => AZ.x[ZZ]
      }, (ZZ => `torch_wall_${(0,AZ.xd)(ZZ)}`)),
      ...(0, MZ.R)((ZZ => `${ZZ} Neon`), {
        ttb: 200,
        harvestType: "granule",
        soundType: {
          break: "glass",
          place: "stone"
        },
        textureInfo: ZZ => `neon_${(0,AZ.xd)(ZZ)}`,
        unlitStandaloneMesh: !0,
        UH: ZZ => AZ.x[ZZ]
      }),
      ...(0, MZ.lb)(),
      ...(0, MZ.R)((ZZ => `Invisible ${ZZ} Light`), {
        ttb: 3e3,
        harvestType: "rock",
        soundType: {
          break: "glass",
          place: "stone"
        },
        textureInfo: "invisible_solid",
        transTex: !0,
        solid: !1,
        UH: ZZ => AZ.x[ZZ],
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
        rY: 15,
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
      ...(0, MZ.Ab)("Glowing Mushroom", {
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
        UH: [8, 15, 15]
      }, {
        wallBlockModel: "glowing_mushroom_wall",
        yRotOffset: Math.PI / 2
      }),
      ...(0, MZ.Ab)("Crystal", {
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
        UH: [8, 15, 7],
        drops: null,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Crystal"
        },
        onMinedAura: 50
      }, {
        xRotOffset: -Math.PI / 2
      }),
      ...(0, MZ.Tb)("Slime Trail", {
        ...PZ,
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
      ...(0, MZ.Db)("Pipe", "pipe", {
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
      ...(0, MZ.F)(),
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
      ...(0, MZ.Pb)(),
      ...(0, MZ.Db)("Extractor Pipe", "extractor_pipe", {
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
      ...(0, MZ.bc)(),
      ...(0, MZ.Db)("Wire", "wire", {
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
      ...(0, MZ.ib)("Filter Pipe", "filter_pipe", "pz", {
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
      ...(0, MZ.vb)("Merger Pipe", "merger_pipe", "pz", {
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
      ...(0, MZ.yb)("Stalker"),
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
          "Golem Pickaxe": WZ.j
        },
        description: {
          translationKey: "item:luniteOreDescription"
        },
        onMinedAura: 40,
        UH: [10, 3, 12]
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
      ...(0, MZ.pb)(),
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
      ...(0, MZ.yb)("Crone"),
      ...(0, MZ.yb)("Slime"),
      "Slime Trail|meta|rot1|Decaying": {
        ...PZ
      },
      "Slime Trail|meta|rot2|Decaying": {
        ...PZ
      },
      "Slime Trail|meta|rot3|Decaying": {
        ...PZ
      },
      "Slime Trail|meta|rot4|Decaying": {
        ...PZ
      },
      ...(0, MZ.yb)("Iron Guardian"),
      ...(0, MZ.yb)("Gold Guardian"),
      ...(0, MZ.yb)("Diamond Guardian"),
      ...(0, MZ.yb)("Moonstone Guardian"),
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
      ...(0, MZ.$b)("Dry Grass Slab", {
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
      ...(0, MZ.Ab)("Lantern", {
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
        UH: [15, 15, 13]
      }, {
        wallBlockModel: "lantern_wall",
        yRotOffset: -Math.PI,
        noCeilingVariant: !0
      }),
      ...(0, MZ.Tb)("Lily Pad", {
        rootMetaDesc: "Lily Pad|meta|rot1",
        displayName: {
          translationKey: "item:lilyPad"
        },
        ttb: 300,
        itemTexture: "lily_pad",
        model: "rotatable",
        harvestType: "cuttable",
        solid: !0,
        pY: (0, aZ.b)([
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
      ...(0, MZ.yb)("Camel"),
      ...(0, MZ.wb)("Camel", 8),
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
      ...(0, MZ.B)(DZ),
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
        iC: !0,
        drops: null,
        harvestType: "rock",
        UH: [6, 14, 4]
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
      ...(0, MZ.cc)(DZ),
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
      ...(0, MZ.Bb)(),
      ...(0, MZ.yb)("Tiki Terror"),
      ...(0, MZ.lc)(tZ),
      ...(0, MZ.bb)(),
      "Pure Coal Ore": {
        displayName: {
          translationKey: "item:pureCoalOre"
        },
        ttb: 27e3,
        textureInfo: "pure_coal_ore",
        harvestType: "rock",
        drops: "Coal",
        rg: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Coal Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": WZ.j
        },
        onMinedAura: 45,
        UH: [6, 6, 6]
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
        rg: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Iron Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": WZ.j
        },
        onMinedAura: 135,
        UH: [6, 6, 6]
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
        rg: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Gold Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": WZ.j
        },
        onMinedAura: 270,
        UH: [6, 6, 0]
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
        rg: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Diamond Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": WZ.j
        },
        onMinedAura: 360,
        UH: [2, 6, 6]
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
        rg: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Moonstone Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": WZ.j
        },
        onMinedAura: 450,
        UH: [6, 6, 6]
      },
      ...(0, MZ.ic)(tZ),
      ...(0, MZ.yb)("Iron Goofy Golem"),
      ...(0, MZ.yb)("Gold Goofy Golem"),
      ...(0, MZ.yb)("Diamond Goofy Golem"),
      ...(0, MZ.yb)("Moonstone Goofy Golem"),
      ...(0, MZ.N)(),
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
        UH: [9, 15, 5]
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
      ...(0, GZ.k)(),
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
        UH: [9, 3, 1]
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
      ...(0, MZ.gb)(XZ.m, YZ),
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
      ...(0, MZ.Xb)("Trading Terminal", {
        displayName: {
          translationKey: "item:tradingTerminal"
        },
        description: {
          translationKey: "item:tradingTerminalDescription"
        },
        ttb: 3e3,
        textureInfo: [{
          animTextures: [0, 1, 2, 3, 4, 5, 6, 7].map((ZZ => `trading_terminal_front${ZZ}`)),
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
        const ZZ = {};
        for (const {
            wood: fZ,
            block: QZ
          }
          of iZ) ZZ[QZ] = {
          displayName: {
            translationKey: `item:${(0,AZ.td)(QZ)}`
          },
          ttb: 960,
          harvestType: "wood",
          ..."Maple" === fZ ? {
            showInCreativeInven: !1
          } : {},
          ...UZ(QZ, (0, AZ.xd)(QZ), {
            rotatable: !1
          })
        };
        return ZZ
      }(),
      ...(0, pZ.v)(),
      ... function() {
        const ZZ = {};
        for (const fZ of ["White", "Light Grey", "Light Blue", "Cyan", "Green", "Lime", "Yellow", "Orange", "Magenta", "Red"]) ZZ[`INTERNAL_MESH_${fZ} Directional Arrow`] = {
          ttb: 400,
          harvestType: "cuttable",
          model: "rotatable",
          solid: !1,
          blockModel: `${fZ} Directional Arrow`,
          blockModelItem: !0,
          twoDBlockItem: !0,
          modelScale: 8,
          customModelInfo: {
            yOffset: -.5
          },
          drops: null
        };
        return ZZ
      }(),
      ...(0, yZ.w)(),
      ... function() {
        const ZZ = {};
        for (const fZ of HZ) ZZ[fZ] = {
          displayName: {
            translationKey: `item:${(0,AZ.td)(fZ)}`
          },
          textureInfo: `${(0,AZ.xd)(fZ)}_top`,
          ttb: 600,
          harvestType: "wood",
          soundType: {
            break: "cloth",
            place: "cloth"
          },
          ...UZ(fZ, (0, AZ.xd)(fZ), {
            rotatable: !1
          })
        };
        return ZZ
      }(),
      ... function() {
        const ZZ = {};
        for (const fZ of rZ) ZZ[KZ(fZ)] = qZ(gZ, "gray_concrete", fZ), ZZ[vZ(fZ)] = qZ(IZ, "white_concrete", fZ);
        for (const fZ of rZ) ZZ[uZ(fZ)] = qZ(CZ, "yellow_concrete", fZ);
        for (const fZ of NZ) ZZ[KZ(fZ)] = qZ(gZ, "gray_concrete", fZ), ZZ[vZ(fZ)] = qZ(IZ, "white_concrete", fZ), ZZ[uZ(fZ)] = qZ(CZ, "yellow_concrete", fZ);
        return ZZ
      }(),
      ...(0, zZ.p)(OZ)
    };
    Object.assign(TZ, (0, dZ.i)(TZ));
    let RZ = {
      ...(0, oZ.i)(),
      ...(0, yZ.s)(),
      ... function() {
        const ZZ = {};
        return nZ.i.forEach((fZ => {
          ZZ[fZ] = {
            ...kZ(),
            UH: [...nZ.f]
          }
        })), ZZ
      }(),
      ...(0, zZ.l)(OZ),
      ...(0, hZ.y)(OZ),
      ...(0, hZ.B)(FZ),
      ...(0, hZ.v)(OZ, FZ),
      ...(0, oZ.l)(),
      ...(0, oZ.d)(),
      ...(0, oZ.j)(),
      ...(0, oZ.h)(),
      ...(0, hZ.z)(OZ, FZ)
    };
    Object.assign(TZ, RZ);
    let mZ = 1,
      lZ = 0;
    const xZ = [],
      wZ = [],
      jZ = {},
      BZ = [],
      Zf = [(0, bZ.k)((() => Object.keys(TZ)), (ZZ => {
        if (mZ > 65535) throw new Error(`block ID was ${mZ}, which is over 65535 - there is a limit of 65535 block types!`);
        const fZ = TZ[ZZ];
        if (fZ.id = mZ, TZ[mZ] = fZ, fZ.name = ZZ, fZ.stackable = !0, (0, SZ.g)(TZ, fZ), "door" === TZ[fZ.meta.rootName].model) fZ.pY = (0, MZ.cb)(fZ.meta.rot, fZ.meta.open, (0, dZ.k)(fZ.meta.metaStr));
        else if ("trapdoor" === TZ[fZ.meta.rootName].model) fZ.pY = (0, MZ.gc)(fZ.meta.rot, fZ.meta.open);
        else {
          const ZZ = (0, JZ.i)(fZ, TZ[fZ.meta.rootName]);
          ZZ && (fZ.pY = ZZ)
        }
        if ("object" === typeof fZ.textureInfo && "animTextures" in fZ.textureInfo) {
          var QZ;
          const aZ = [];
          fZ.atlasIdx = aZ, xZ.push({
            blockName: ZZ,
            animTextures: fZ.textureInfo.animTextures,
            atlasIndices: aZ,
            animationInterval: null !== (QZ = fZ.textureInfo.animationInterval) && void 0 !== QZ ? QZ : 200
          })
        } else if (Array.isArray(fZ.textureInfo)) {
          for (const QZ of fZ.textureInfo) {
            var aZ;
            if ("object" !== typeof QZ || !("animTextures" in QZ)) continue;
            const fZ = [];
            xZ.push({
              blockName: ZZ,
              animTextures: QZ.animTextures,
              atlasIndices: fZ,
              animationInterval: null !== (aZ = QZ.animationInterval) && void 0 !== aZ ? aZ : 200
            })
          }
          wZ.push(ZZ)
        } else wZ.push(ZZ);
        mZ++
      })), (0, bZ.k)((() => xZ), (ZZ => {
        let {
          blockName: fZ,
          animTextures: QZ,
          atlasIndices: aZ
        } = ZZ;
        const sZ = QZ.length;
        if (Math.log(sZ) / Math.log(2) % 1 !== 0) throw new Error(`${fZ} has ${sZ} animation states, which is not a power of 2`);
        jZ[QZ[0]] ??= lZ++, aZ.push(jZ[QZ[0]])
      })), (0, bZ.k)((() => xZ), (ZZ => {
        let {
          animTextures: fZ,
          atlasIndices: QZ,
          animationInterval: aZ
        } = ZZ;
        BZ[QZ[0]] ??= {
          numAnimStates: fZ.length,
          animStartIdx: lZ,
          animationInterval: aZ
        };
        for (let GZ = 1; GZ < fZ.length; GZ++) {
          var sZ;
          const ZZ = fZ[GZ],
            aZ = null !== (sZ = jZ[ZZ]) && void 0 !== sZ ? sZ : lZ++;
          jZ[ZZ] = aZ, QZ.push(aZ)
        }
      })), (0, bZ.k)((() => wZ), (ZZ => {
        var fZ;
        const QZ = TZ[ZZ];
        QZ.stackable = !0;
        const aZ = TZ[QZ.meta.rootName],
          sZ = null === (fZ = aZ.model) || void 0 === fZ ? void 0 : fZ.split("|")[0];
        if (QZ.textureInfo && !aZ.blockModel && (!sZ || "Slab" === sZ || "Stairs" === sZ || "fence" === sZ || "fenceGate" === sZ))
          if ("string" === typeof QZ.textureInfo) {
            const ZZ = QZ.textureInfo;
            let fZ = jZ[ZZ];
            void 0 === fZ && (fZ = lZ++, jZ[ZZ] = fZ), QZ.atlasIdx = fZ
          } else if (!Array.isArray(QZ.textureInfo) || "number" !== typeof QZ.textureInfo[0]) {
          const ZZ = QZ.textureInfo;
          QZ.atlasIdx = [];
          for (let fZ = 0; fZ < ZZ.length; fZ++) {
            const aZ = ZZ[fZ],
              sZ = "string" === typeof aZ ? aZ : aZ.animTextures[0];
            let GZ = jZ[sZ];
            void 0 === GZ && (GZ = lZ++, jZ[sZ] = GZ), QZ.atlasIdx.push(GZ)
          }
        }
      }))],
      ff = {},
      Qf = {},
      af = [(0, bZ.k)((() => Object.values(TZ)), (ZZ => {
        for (const fZ of Array.isArray(ZZ.textureInfo) ? ZZ.textureInfo : [ZZ.textureInfo]) "object" === typeof fZ && null !== fZ && "animTextures" in fZ && (0, cZ.e)(fZ)
      })), ...Zf, (0, bZ.k)((() => Object.keys(TZ)), (ZZ => {
        var fZ;
        const QZ = TZ[ZZ];
        ff[ZZ] = null !== (fZ = ff[QZ.id]) && void 0 !== fZ ? fZ : new WZ.c(QZ)
      })), (0, bZ.k)((() => Object.keys(ff)), (ZZ => {
        const fZ = ZZ.split("|");
        if ("meta" === fZ[1]) {
          var QZ;
          const aZ = null !== (QZ = Qf[fZ[0]]) && void 0 !== QZ ? QZ : [];
          aZ.push(ZZ), Qf[fZ[0]] = aZ
        }
      })), {
        KC: () => 1,
        item: () => {
          ! function() {
            if (ff.Unloaded.id !== If) throw new Error(`Unloaded's id is ${ff.Unloaded.id}, not UNLOADED_ID (${If}): "Unloaded" must stay the first block in blockInitInfo`);
            const [ZZ, fZ] = Object.entries(ff).at(-1);
            if (ZZ !== Object.keys(Cf).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${ZZ}": ${fZ.id},\nRemember that new blocks must come after existing blocks, at the end of blocksAfterDoubleDoors.`);
            Object.entries(Cf).forEach((ZZ => {
              let [fZ, QZ] = ZZ;
              if (ff[fZ].id !== QZ) throw new Error(`${fZ} id is not ${QZ}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blocksAfterDoubleDoors`)
            }));
            for (const aZ of LZ.o) {
              const ZZ = (0, AZ.Wb)(aZ);
              if (!ff[ZZ]) throw new Error(`Missing Mob Spawner Block for mob type ${aZ}: please add '...getMobSpawnerBlock("${aZ}"),' to the end of blockInitInfo.ts`)
            }
            for (const aZ of eZ.d) {
              var QZ;
              if (null === (QZ = eZ.c[aZ]) || void 0 === QZ || !QZ.supportsFriendship) continue;
              const ZZ = (0, AZ.Qb)(aZ);
              if (!ff[ZZ]) throw new Error(`Missing Mob Painting Block for mob type ${aZ}: please add '...getMobPaintingBlock("${aZ}"),' to the end of blockInitInfo`)
            }
          }()
        }
      }],
      sf = new bZ.c(af, (() => {
        yf = ff, rf = Qf, Gf = jZ, pf = BZ, TZ = null, RZ = null, xZ.length = 0, wZ.length = 0
      }), "blockDefinitions");
    let Gf = (0, bZ.h)(jZ, sf),
      pf = (0, bZ.h)(BZ, sf),
      yf = (0, bZ.h)(ff, sf),
      rf = (0, bZ.h)(Qf, sf);
    const Nf = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ZZ === EZ.d) return 0;
        const QZ = (0, sZ.e)(yf, ZZ);
        if (QZ) return QZ.id;
        const aZ = (0, sZ.e)(yf, ZZ.split("|")[0]);
        if (aZ && ZZ === aZ.rootMetaDesc) return aZ.id;
        if (!fZ) throw new Error(`Invalid block name. You sent ${ZZ}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      },
      gf = ZZ => 0 === ZZ ? EZ.d : yf[ZZ].name;
    const If = 1,
      Cf = {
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
    (0, bZ.j)() ? (0, bZ.e)(sf) : sf.finish()
  },
  10375: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      e: () => gZ,
      h: () => rZ,
      j: () => NZ,
      k: () => yZ
    });
    const aZ = 8,
      sZ = 15,
      GZ = 100;
    class pZ {
      constructor(ZZ, fZ, QZ) {
        this.steps = ZZ, this.onDone = fZ, this.markName = QZ, this.stepIndex = 0, this.itemIndex = 0, this.itemCount = -1, this.running = !1, this.failure = null, this.isDone = !1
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
      runSlice(ZZ) {
        if (null !== this.failure) throw this.failure.error;
        return this.isDone || this.running ? this.isDone : this.run(ZZ)
      }
      run(ZZ) {
        this.running = !0;
        const fZ = ZZ === 1 / 0 ? 0 : performance.now(),
          QZ = () => ZZ !== 1 / 0 && performance.now() - fZ >= ZZ;
        let aZ = 0;
        try {
          for (; this.stepIndex < this.steps.length;) {
            const ZZ = this.steps[this.stepIndex];
            if (this.itemCount < 0) {
              if (aZ > 0 && QZ()) return !1;
              this.itemCount = ZZ.KC()
            }
            for (; this.itemIndex < this.itemCount;)
              if (ZZ.item(this.itemIndex), this.itemIndex++, aZ++, aZ % 64 === 0 && QZ()) return !1;
            this.stepIndex++, this.itemIndex = 0, this.itemCount = -1
          }
          return this.onDone(), this.isDone = !0, this.mark("done"), !0
        } catch (sZ) {
          throw this.failure = {
            error: sZ
          }, sZ
        } finally {
          this.running = !1
        }
      }
      mark(ZZ) {
        if (void 0 !== this.markName && "undefined" !== typeof performance && "function" === typeof performance.mark) try {
          performance.mark(`${this.markName}:${ZZ}`)
        } catch {}
      }
    }

    function yZ(ZZ, fZ) {
      let QZ = [];
      return {
        KC: () => (QZ = ZZ(), QZ.length),
        item: ZZ => {
          fZ(QZ[ZZ]), ZZ === QZ.length - 1 && (QZ = [])
        }
      }
    }

    function rZ(ZZ, fZ) {
      return new Proxy(ZZ, {
        get: (ZZ, QZ) => (fZ.finish(), Reflect.get(ZZ, QZ)),
        has: (ZZ, QZ) => (fZ.finish(), Reflect.has(ZZ, QZ)),
        ownKeys: ZZ => (fZ.finish(), Reflect.ownKeys(ZZ)),
        getOwnPropertyDescriptor: (ZZ, QZ) => (fZ.finish(), Reflect.getOwnPropertyDescriptor(ZZ, QZ)),
        set: (ZZ, QZ, aZ) => (fZ.finish(), Reflect.set(ZZ, QZ, aZ)),
        defineProperty: (ZZ, QZ, aZ) => (fZ.finish(), Reflect.defineProperty(ZZ, QZ, aZ)),
        deleteProperty: (ZZ, QZ) => (fZ.finish(), Reflect.deleteProperty(ZZ, QZ))
      })
    }

    function NZ() {
      return "undefined" !== typeof window && "undefined" !== typeof document
    }

    function gZ(ZZ) {
      var fZ;
      let {
        sliceMs: QZ = aZ,
        waitMs: pZ = GZ,
        after: yZ
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const rZ = globalThis,
        NZ = null !== (fZ = rZ.nativeRequestIdleCallback) && void 0 !== fZ ? fZ : rZ.requestIdleCallback,
        gZ = fZ => {
          const aZ = void 0 === fZ || fZ.didTimeout ? QZ : Math.min(fZ.timeRemaining(), sZ),
            GZ = void 0 === yZ || yZ.done ? ZZ : yZ;
          GZ.failed || GZ.runSlice(aZ) && GZ === ZZ || IZ()
        },
        IZ = "function" === typeof NZ ? () => {
          NZ.call(globalThis, gZ, {
            timeout: pZ
          })
        } : () => {
          setTimeout((() => {
            gZ()
          }), 0)
        };
      IZ()
    }
  },
  10285: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      $b: () => bZ,
      Ab: () => zf,
      B: () => LZ,
      Bb: () => FZ,
      Db: () => DZ,
      F: () => Zf,
      Gb: () => KZ,
      I: () => EZ,
      J: () => uZ,
      Jb: () => nf,
      Lb: () => wZ,
      N: () => sf,
      Pb: () => Kf,
      R: () => qf,
      Tb: () => YZ,
      V: () => hf,
      Xb: () => RZ,
      Y: () => zZ,
      ab: () => qZ,
      ac: () => vf,
      bb: () => TZ,
      bc: () => jZ,
      c: () => af,
      cb: () => nZ,
      cc: () => eZ,
      f: () => tZ,
      gb: () => mZ,
      gc: () => cZ,
      ib: () => kZ,
      ic: () => dZ,
      j: () => pf,
      l: () => gf,
      lb: () => of,
      lc: () => XZ,
      p: () => rf,
      pb: () => ff,
      pc: () => If,
      sc: () => Cf,
      t: () => Nf,
      tb: () => vZ,
      vb: () => VZ,
      wb: () => xZ,
      wc: () => WZ,
      x: () => SZ,
      yb: () => lZ
    });
    var aZ = QZ(10271),
      sZ = QZ(10290),
      GZ = QZ(10297),
      pZ = QZ(10316),
      yZ = QZ(10320),
      rZ = QZ(10324),
      NZ = QZ(6640),
      gZ = QZ(167),
      IZ = QZ(10310),
      CZ = QZ(467);

    function KZ(ZZ, fZ, QZ, aZ) {
      const sZ = {
          ...fZ
        },
        GZ = {};
      for (let yZ = 0; yZ < QZ.length; yZ++) {
        var pZ;
        Object.assign(GZ, {
          [`${ZZ}_stage${yZ+1}`]: Object.assign({
            ...sZ
          }, {
            textureInfo: QZ[yZ]
          }, null !== (pZ = null === aZ || void 0 === aZ ? void 0 : aZ[yZ + 1]) && void 0 !== pZ ? pZ : {})
        })
      }
      return GZ
    }

    function vZ(ZZ, fZ) {
      console.assert("meta|rot1|empty" === fZ.rootMetaDesc.split("|").slice(1).join("|"), "mailbox root block .rootMetaDesc must be |meta|rot1|empty");
      const QZ = {
        ...fZ
      };
      delete QZ.rootMetaDesc;
      const aZ = {
          ...QZ
        },
        sZ = {
          ...QZ
        },
        GZ = {
          ...QZ
        };
      Object.assign(aZ, {
        texturePerSide: [0, 1, 1, 1, 1, 1]
      }), Object.assign(sZ, {
        texturePerSide: [1, 1, 1, 1, 1, 0]
      }), Object.assign(GZ, {
        texturePerSide: [1, 0, 1, 1, 1, 1]
      });
      const pZ = ["mailbox_front_full", "mailbox_side"];
      return {
        [ZZ]: fZ,
        [`${ZZ}|meta|rot2|empty`]: {
          ...aZ
        },
        [`${ZZ}|meta|rot3|empty`]: {
          ...sZ
        },
        [`${ZZ}|meta|rot4|empty`]: {
          ...GZ
        },
        [`${ZZ}|meta|rot1|full`]: Object.assign({
          ...QZ
        }, {
          textureInfo: pZ
        }),
        [`${ZZ}|meta|rot2|full`]: Object.assign({
          ...aZ
        }, {
          textureInfo: pZ
        }),
        [`${ZZ}|meta|rot3|full`]: Object.assign({
          ...sZ
        }, {
          textureInfo: pZ
        }),
        [`${ZZ}|meta|rot4|full`]: Object.assign({
          ...GZ
        }, {
          textureInfo: pZ
        })
      }
    }

    function uZ(ZZ, fZ) {
      console.assert("meta|rot1|books6" === fZ.rootMetaDesc.split("|").slice(1).join("|"), "bookshelf root block .rootMetaDesc must be |meta|rot1|books6");
      const QZ = {
        ...fZ
      };
      delete QZ.rootMetaDesc;
      const aZ = {
          ...QZ
        },
        sZ = {
          ...QZ
        },
        GZ = {
          ...QZ
        },
        pZ = {
          0: ["bookshelf_empty", "planks_maple"],
          1: ["bookshelf_1", "planks_maple"],
          2: ["bookshelf_2", "planks_maple"],
          3: ["bookshelf_3", "planks_maple"],
          4: ["bookshelf_4", "planks_maple"],
          5: ["bookshelf_5", "planks_maple"]
        };
      Object.assign(aZ, {
        texturePerSide: [0, 0, 1, 1, 1, 1]
      }), Object.assign(sZ, {
        texturePerSide: [1, 1, 1, 1, 0, 0]
      }), Object.assign(GZ, {
        texturePerSide: [0, 0, 1, 1, 1, 1]
      });
      const yZ = {
        [ZZ]: fZ,
        [`${ZZ}|meta|rot2|books6`]: {
          ...aZ
        },
        [`${ZZ}|meta|rot3|books6`]: {
          ...sZ
        },
        [`${ZZ}|meta|rot4|books6`]: {
          ...GZ
        },
        [`Empty ${ZZ}`]: Object.assign({
          ...QZ
        }, {
          textureInfo: pZ[0],
          description: {
            translationKey: "item:emptyBookshelfDescription"
          },
          rootMetaDesc: `Empty ${ZZ}|meta|rot1|books0`
        }),
        [`Empty ${ZZ}|meta|rot2|books0`]: Object.assign({
          ...aZ
        }, {
          textureInfo: pZ[0]
        }),
        [`Empty ${ZZ}|meta|rot3|books0`]: Object.assign({
          ...sZ
        }, {
          textureInfo: pZ[0]
        }),
        [`Empty ${ZZ}|meta|rot4|books0`]: Object.assign({
          ...GZ
        }, {
          textureInfo: pZ[0]
        })
      };
      for (let rZ = 1; rZ <= 5; rZ++) Object.assign(yZ, {
        [`${ZZ}|meta|rot1|books${rZ}`]: Object.assign({
          ...QZ
        }, {
          textureInfo: pZ[rZ]
        })
      }), Object.assign(yZ, {
        [`${ZZ}|meta|rot2|books${rZ}`]: Object.assign({
          ...aZ
        }, {
          textureInfo: pZ[rZ]
        })
      }), Object.assign(yZ, {
        [`${ZZ}|meta|rot3|books${rZ}`]: Object.assign({
          ...sZ
        }, {
          textureInfo: pZ[rZ]
        })
      }), Object.assign(yZ, {
        [`${ZZ}|meta|rot4|books${rZ}`]: Object.assign({
          ...GZ
        }, {
          textureInfo: pZ[rZ]
        })
      });
      return yZ
    }

    function qZ() {
      const ZZ = {};
      for (const fZ of gZ.zc) {
        const QZ = `${fZ.toLowerCase().split(" ").join("_")}_concrete`;
        Object.assign(ZZ, bZ(`${fZ} Concrete Slab`, {
          displayName: {
            translationKey: `item:${(0,gZ.td)(fZ)}ConcreteSlab`
          },
          ttb: 1080,
          textureInfo: QZ,
          model: "Slab",
          harvestType: "rock",
          slabFullBlock: `${fZ} Concrete`,
          rootMetaDesc: `${fZ} Concrete Slab|meta|rot1|bot`
        }))
      }
      return ZZ
    }

    function zZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      const pZ = {};
      for (const yZ of gZ.zc) {
        const rZ = ZZ.replace("$colour$", yZ);
        let NZ;
        NZ = Array.isArray(QZ) ? {
          textureInfo: QZ.map((ZZ => ZZ.replace("$colour$", (0, gZ.xd)(yZ)))),
          texturePerSide: [0, 0, 1, 1, 0, 0]
        } : {
          textureInfo: QZ.replace("$colour$", (0, gZ.xd)(yZ))
        }, Object.assign(pZ, bZ(rZ, {
          displayName: {
            translationKey: aZ,
            params: {
              colour: `$t(colour:${(0,gZ.xd)(yZ)})`
            }
          },
          description: {
            translationKey: sZ,
            params: {
              colour: `$t(colour:${(0,gZ.xd)(yZ)})`
            }
          },
          model: "Slab",
          slabFullBlock: fZ.replace("$colour$", yZ),
          ...NZ,
          rootMetaDesc: `${rZ}|meta|rot1|bot`,
          ...GZ
        }))
      }
      return pZ
    }
    const hZ = {
        bot: (0, aZ.b)([
          [
            [0, 0, 0],
            [8, 4, 8]
          ]
        ]),
        top: (0, aZ.b)([
          [
            [0, 4, 0],
            [8, 8, 8]
          ]
        ]),
        side1: (0, aZ.b)([
          [
            [0, 0, 0],
            [8, 8, 4]
          ]
        ]),
        side2: (0, aZ.b)([
          [
            [0, 0, 0],
            [4, 8, 8]
          ]
        ]),
        side3: (0, aZ.b)([
          [
            [0, 0, 4],
            [8, 8, 8]
          ]
        ]),
        side4: (0, aZ.b)([
          [
            [4, 0, 0],
            [8, 8, 8]
          ]
        ])
      },
      oZ = [(0, aZ.b)([
        [
          [0, 0, 7],
          [8, 8, 8]
        ]
      ]), (0, aZ.b)([
        [
          [7, 0, 0],
          [8, 8, 8]
        ]
      ]), (0, aZ.b)([
        [
          [0, 0, 0],
          [8, 8, 1]
        ]
      ]), (0, aZ.b)([
        [
          [0, 0, 0],
          [1, 8, 8]
        ]
      ])];

    function nZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      return oZ[((0, NZ.e)(ZZ, fZ, QZ) - 1 + Number(fZ)) % 4]
    }
    const JZ = (0, aZ.b)([
      [
        [0, 7, 0],
        [8, 8, 8]
      ]
    ]);

    function cZ(ZZ, fZ) {
      return fZ ? oZ[(ZZ + 1) % 4] : JZ
    }

    function bZ(ZZ, fZ) {
      console.assert("meta|rot1|bot" === fZ.rootMetaDesc.split("|").slice(1).join("|"), "slab root block .rootMetaDesc must be |meta|rot1|bot");
      const QZ = {
        ...fZ
      };
      return delete QZ.rootMetaDesc, {
        [ZZ]: {
          ...fZ,
          pY: hZ.bot
        },
        [`${ZZ}|meta|rot1|top`]: {
          ...QZ,
          pY: hZ.top
        },
        [`${ZZ}|meta|rot1|side`]: {
          ...QZ,
          pY: hZ.side1
        },
        [`${ZZ}|meta|rot2|side`]: {
          ...QZ,
          pY: hZ.side2
        },
        [`${ZZ}|meta|rot3|side`]: {
          ...QZ,
          pY: hZ.side3
        },
        [`${ZZ}|meta|rot4|side`]: {
          ...QZ,
          pY: hZ.side4
        }
      }
    }

    function AZ(ZZ, fZ) {
      const QZ = {
          ...fZ,
          model: "Stairs"
        },
        aZ = {};
      for (const GZ of ["bot", "top"])
        for (let fZ = 1; fZ <= 4; fZ++) {
          const pZ = sZ.m[GZ][fZ - 1];
          1 === fZ && "bot" === GZ ? aZ[ZZ] = {
            ...QZ,
            rootMetaDesc: `${ZZ}|meta|rot1|bot`,
            pY: pZ
          } : aZ[`${ZZ}|meta|rot${fZ}|${GZ}`] = {
            ...QZ,
            pY: pZ
          }
        }
      return aZ
    }

    function WZ(ZZ, fZ) {
      return {
        name: ZZ,
        data: fZ
      }
    }

    function SZ(ZZ, fZ) {
      return gZ.zc.map((QZ => WZ(`${QZ} ${ZZ} Stairs`, fZ(QZ))))
    }

    function LZ(ZZ) {
      const fZ = {};
      for (const {
          name: QZ,
          data: aZ
        }
        of ZZ) Object.assign(fZ, AZ(QZ, aZ));
      return fZ
    }

    function eZ(ZZ) {
      const fZ = {};
      for (const {
          name: QZ,
          data: aZ
        }
        of ZZ) {
        const ZZ = {
          ...aZ,
          model: "Stairs"
        };
        for (const aZ of ["bot", "top"])
          for (const GZ of IZ.l)
            for (let pZ = 1; pZ <= 4; pZ++) fZ[`${QZ}|meta|rot${pZ}|${aZ}|${GZ}`] = {
              ...ZZ,
              pY: sZ.o[aZ][GZ][pZ - 1]
            }
      }
      return fZ
    }

    function MZ(ZZ, fZ) {
      const QZ = `_${ZZ} Top`,
        aZ = {};
      for (const sZ of [0, pZ.f])
        for (const GZ of pZ.d) aZ[(0, pZ.h)(ZZ, GZ | sZ)] = {
          ...fZ,
          model: "fence",
          pY: pZ.l[GZ],
          attachedTop: (0, pZ.h)(QZ, GZ)
        };
      for (const sZ of pZ.d) aZ[(0, pZ.h)(QZ, sZ)] = {
        ...fZ,
        model: "fence",
        pY: pZ.m[sZ],
        canBePlacedOver: !0,
        drops: null
      };
      return aZ
    }

    function XZ(ZZ) {
      const fZ = {};
      for (const QZ of ZZ) {
        const ZZ = `${QZ} Fence`;
        Object.assign(fZ, MZ(ZZ, {
          displayName: {
            translationKey: `item:${(0,gZ.td)(ZZ)}`
          },
          ttb: 1800,
          textureInfo: `planks_${QZ.toLowerCase()}`,
          itemTexture: `${QZ.toLowerCase()}_fence`,
          harvestType: "wood"
        }))
      }
      return fZ
    }

    function dZ(ZZ) {
      const fZ = {};
      for (const QZ of ZZ) {
        const ZZ = `${QZ} Fence Gate`,
          aZ = `_${ZZ} Top`,
          sZ = {
            displayName: {
              translationKey: `item:${(0,gZ.td)(ZZ)}`
            },
            ttb: 1800,
            textureInfo: `planks_${QZ.toLowerCase()}`,
            itemTexture: `${QZ.toLowerCase()}_fence_gate`,
            harvestType: "wood",
            model: yZ.e
          };
        for (const {
            rot: QZ,
            open: GZ
          }
          of yZ.g) fZ[(0, yZ.k)(ZZ, QZ, GZ)] = {
          ...sZ,
          ...1 !== QZ || GZ ? {} : {
            rootMetaDesc: `${ZZ}|meta|rot1|closed`
          },
          pY: (0, yZ.m)(!1, QZ, GZ),
          attachedTop: (0, yZ.k)(aZ, QZ, GZ)
        };
        for (const {
            rot: QZ,
            open: GZ
          }
          of yZ.g) fZ[(0, yZ.k)(aZ, QZ, GZ)] = {
          ...sZ,
          ...1 !== QZ || GZ ? {} : {
            rootMetaDesc: `${aZ}|meta|rot1|closed`
          },
          pY: (0, yZ.m)(!0, QZ, GZ),
          canBePlacedOver: !0,
          drops: null
        }
      }
      return fZ
    }

    function EZ(ZZ, fZ) {
      console.assert("meta|rot1|bot" === fZ.rootMetaDesc.split("|").slice(1).join("|"), "banner root block .rootMetaDesc must be |meta|rot1|bot");
      const QZ = {
        ...fZ
      };
      delete QZ.rootMetaDesc;
      const aZ = {
          ...QZ,
          blockModel: `_${ZZ} Hanging`
        },
        sZ = `_${ZZ} Flag`,
        GZ = {
          ...fZ,
          drops: ZZ,
          rootMetaDesc: `${sZ}|meta|rot1|top`,
          blockModel: `${sZ} Hanging`
        },
        pZ = {
          ...GZ
        };
      delete pZ.rootMetaDesc;
      const yZ = {
        ...pZ,
        blockModel: sZ
      };
      return {
        [ZZ]: fZ,
        [`${ZZ}|meta|rot2|bot`]: {
          ...QZ
        },
        [`${ZZ}|meta|rot3|bot`]: {
          ...QZ
        },
        [`${ZZ}|meta|rot4|bot`]: {
          ...QZ
        },
        [sZ]: GZ,
        [`${sZ}|meta|rot2|top`]: {
          ...pZ
        },
        [`${sZ}|meta|rot3|top`]: {
          ...pZ
        },
        [`${sZ}|meta|rot4|top`]: {
          ...pZ
        },
        [`${sZ}|meta|rot1|side`]: {
          ...pZ
        },
        [`${sZ}|meta|rot2|side`]: {
          ...pZ
        },
        [`${sZ}|meta|rot3|side`]: {
          ...pZ
        },
        [`${sZ}|meta|rot4|side`]: {
          ...pZ
        },
        [`${sZ}|meta|rot1|bot`]: {
          ...yZ
        },
        [`${sZ}|meta|rot2|bot`]: {
          ...yZ
        },
        [`${sZ}|meta|rot3|bot`]: {
          ...yZ
        },
        [`${sZ}|meta|rot4|bot`]: {
          ...yZ
        },
        [`${ZZ}|meta|rot1|top`]: {
          ...aZ
        },
        [`${ZZ}|meta|rot2|top`]: {
          ...aZ
        },
        [`${ZZ}|meta|rot3|top`]: {
          ...aZ
        },
        [`${ZZ}|meta|rot4|top`]: {
          ...aZ
        },
        [`${ZZ}|meta|rot1|side`]: {
          ...aZ
        },
        [`${ZZ}|meta|rot2|side`]: {
          ...aZ
        },
        [`${ZZ}|meta|rot3|side`]: {
          ...aZ
        },
        [`${ZZ}|meta|rot4|side`]: {
          ...aZ
        }
      }
    }
    const tZ = ["nx", "ny", "nz", "px", "py", "pz"];

    function iZ(ZZ, fZ) {
      const [QZ, aZ] = ZZ < fZ ? [ZZ, fZ] : [fZ, ZZ];
      return `${QZ}_${aZ}`
    }

    function HZ(ZZ) {
      return ZZ[1]
    }

    function PZ(ZZ, fZ, QZ) {
      return HZ(fZ) === HZ(QZ) ? `${ZZ}_straight_${HZ(fZ)}` : `${ZZ}_elbow_${iZ(fZ,QZ)}`
    }

    function UZ(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = `meta|${aZ}|none`;
      if (sZ.rootMetaDesc.split("|").slice(1).join("|") !== GZ) throw new Error(`${ZZ} root hub pipe .rootMetaDesc must be |${GZ}, got "${sZ.rootMetaDesc}"`);
      if (void 0 !== sZ.blockModel) throw new Error(`${ZZ} root hub pipe data must NOT set blockModel - the builder fills it per-variant`);
      const pZ = ZZ => {
          const fZ = {
            ...sZ,
            blockModel: ZZ
          };
          return delete fZ.rootMetaDesc, fZ
        },
        yZ = {
          [ZZ]: {
            ...sZ,
            blockModel: `${fZ}_${aZ}_${QZ}`
          }
        };
      for (const rZ of tZ) rZ !== QZ && (yZ[`${ZZ}|meta|${aZ}|${rZ}`] = pZ(`${fZ}_${aZ}_${rZ}`));
      return yZ
    }

    function kZ(ZZ, fZ, QZ, aZ) {
      return UZ(ZZ, fZ, QZ, "input", aZ)
    }

    function VZ(ZZ, fZ, QZ, aZ) {
      return UZ(ZZ, fZ, QZ, "output", aZ)
    }

    function DZ(ZZ, fZ, QZ) {
      console.assert("meta|conn|none" === QZ.rootMetaDesc.split("|").slice(1).join("|"), `${ZZ} root pipe .rootMetaDesc must be |meta|conn|none`), console.assert(void 0 === QZ.blockModel, `${ZZ} root pipe data must NOT set blockModel - the builder fills it per-variant`);
      const aZ = ZZ => {
          const fZ = {
            ...QZ,
            blockModel: ZZ
          };
          return delete fZ.rootMetaDesc, fZ
        },
        sZ = {
          [ZZ]: {
            ...QZ,
            blockModel: `${fZ}_isolated`
          }
        };
      for (const GZ of tZ) sZ[`${ZZ}|meta|conn|${GZ}`] = aZ(`${fZ}_end_${GZ}`);
      for (let GZ = 0; GZ < tZ.length; GZ++)
        for (let QZ = GZ + 1; QZ < tZ.length; QZ++) {
          const [pZ, yZ] = [tZ[GZ], tZ[QZ]];
          sZ[`${ZZ}|meta|conn|${iZ(pZ,yZ)}`] = aZ(PZ(fZ, pZ, yZ))
        }
      return sZ
    }

    function YZ(ZZ, fZ) {
      console.assert("meta|rot1" === fZ.rootMetaDesc.split("|").slice(1).join("|"), `${ZZ} root block .rootMetaDesc must be |meta|rot1`);
      const QZ = {
        ...fZ
      };
      return delete QZ.rootMetaDesc, {
        [ZZ]: fZ,
        [`${ZZ}|meta|rot2`]: {
          ...QZ
        },
        [`${ZZ}|meta|rot3`]: {
          ...QZ
        },
        [`${ZZ}|meta|rot4`]: {
          ...QZ
        }
      }
    }
    const OZ = {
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

    function FZ() {
      const ZZ = {},
        fZ = ["", "Top", "Bottom", "Left", "Right", "Top Left", "Top Right", "Bottom Left", "Bottom Right"];
      for (const QZ of ["Standing", "Wall"])
        for (const aZ of "Standing" === QZ ? [...fZ, "Leg"] : fZ) {
          const fZ = `Noticeboard ${QZ}${aZ?` ${aZ}`:""}`;
          Object.assign(ZZ, YZ(fZ, {
            ...OZ,
            displayName: {
              translationKey: `item:${(0,gZ.td)(fZ)}`
            },
            rootMetaDesc: `${fZ}|meta|rot1`,
            blockModel: (0, gZ.xd)(fZ),
            itemTexture: (0, gZ.xd)(fZ)
          }))
        }
      return ZZ
    }

    function TZ() {
      const ZZ = {};
      for (const {
          root: fZ,
          blockModelPrefix: QZ
        }
        of GZ.n) {
        const aZ = {
          ...OZ,
          displayName: {
            translationKey: `item:${(0,gZ.td)(GZ.o)}`
          },
          drops: GZ.o,
          itemTexture: "noticeboard",
          customModelInfo: {
            yOffset: -.5,
            yRotOffset: Math.PI
          }
        };
        for (let sZ = 1; sZ <= 4; sZ++)
          for (const pZ of GZ.e) {
            const yZ = (0, GZ.i)(fZ, sZ, pZ),
              rZ = `${QZ}${GZ.r[pZ]}`;
            ZZ[yZ] = yZ === fZ ? {
              ...aZ,
              rootMetaDesc: `${fZ}|meta|rot1`,
              blockModel: rZ
            } : {
              ...aZ,
              blockModel: rZ
            }
          }
      }
      return ZZ
    }

    function RZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [
        [1, 1, 2, 2, 0, 1],
        [0, 1, 2, 2, 1, 1],
        [1, 1, 2, 2, 1, 0],
        [1, 0, 2, 2, 1, 1]
      ];
      console.assert("meta|rot1" === fZ.rootMetaDesc.split("|").slice(1).join("|"), "threeTexRotBlock root block .rootMetaDesc must be |meta|rot1");
      const aZ = {
        ...fZ
      };
      return delete aZ.rootMetaDesc, {
        [ZZ]: {
          ...fZ,
          texturePerSide: QZ[0]
        },
        [`${ZZ}|meta|rot2`]: {
          ...aZ,
          texturePerSide: QZ[1]
        },
        [`${ZZ}|meta|rot3`]: {
          ...aZ,
          texturePerSide: QZ[2]
        },
        [`${ZZ}|meta|rot4`]: {
          ...aZ,
          texturePerSide: QZ[3]
        }
      }
    }

    function mZ(ZZ, fZ) {
      const QZ = ["chest_double_front_lo", "chest_double_front_hi", "chest_side", "chest_double_top_1_lo", "chest_double_top_1_hi", "chest_double_top_2_lo", "chest_double_top_2_hi", "chest_double_back_lo", "chest_double_back_hi"],
        aZ = {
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
        sZ = {};
      for (const GZ of rZ.f)
        for (let pZ = 1; pZ <= 4; pZ++) sZ[(0, rZ.c)(ZZ, pZ, GZ)] = {
          ...fZ,
          textureInfo: QZ,
          texturePerSide: aZ[GZ][pZ - 1]
        };
      return sZ
    }

    function lZ(ZZ) {
      const fZ = (0, gZ.Wb)(ZZ),
        QZ = CZ.r.includes(ZZ) || CZ.d.includes(ZZ) ? "passive" : CZ.s.has(ZZ) ? "hostile" : "neutral";
      return {
        [fZ]: {
          displayName: {
            translationKey: `item:${(0,gZ.td)(ZZ)}MobSpawnerBlock`
          },
          description: {
            translationKey: `item:${(0,gZ.td)(ZZ)}MobSpawnerBlockDescription`
          },
          itemTexture: `${(0,gZ.xd)(ZZ)}_spawner_block_icon`,
          ttb: 5e3,
          textureInfo: [`mob_spawner_${QZ}_block_side`, "mob_spawner_block_top"],
          texturePerSide: [0, 0, 1, 1, 0, 0],
          transTex: !0,
          harvestType: "rock",
          drops: null,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: fZ
          },
          particlesIgnoreBlack: !0,
          onMinedAura: 75,
          twoDBlockItem: !0
        }
      }
    }

    function xZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
      const QZ = (0, gZ.Qb)(ZZ),
        aZ = `${(0,gZ.xd)(ZZ)}_painting`,
        sZ = ZZ.replaceAll(" ", "_") + " Painting";
      return {
        ...YZ(`_${QZ} Top Left`, {
          ttb: 240,
          itemTexture: aZ,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `_${QZ} Top Left|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: fZ,
          blockModel: `_${sZ} Top Left`,
          heldItemGlb: sZ,
          drops: QZ
        }),
        ...YZ(`_${QZ} Top Right`, {
          ttb: 240,
          itemTexture: aZ,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `_${QZ} Top Right|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: fZ,
          blockModel: `_${sZ} Top Right`,
          heldItemGlb: sZ,
          drops: QZ
        }),
        ...YZ(`${QZ}`, {
          ttb: 240,
          itemTexture: aZ,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `${QZ}|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: fZ,
          blockModel: `_${sZ} Bottom Left`,
          heldItemGlb: sZ,
          drops: QZ
        }),
        ...YZ(`_${QZ} Bottom Right`, {
          ttb: 240,
          itemTexture: aZ,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `_${QZ} Bottom Right|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: fZ,
          blockModel: `_${sZ} Bottom Right`,
          heldItemGlb: sZ,
          drops: QZ
        })
      }
    }

    function wZ(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = `_${ZZ} Back`,
        pZ = `_${ZZ} Dish`,
        yZ = 3e3,
        rZ = "rock",
        NZ = "Radar";
      return {
        ...RZ(ZZ, {
          displayName: {
            translationKey: `item:${(0,gZ.td)(ZZ)}`
          },
          ttb: yZ,
          itemTexture: QZ,
          textureInfo: "string" === typeof sZ ? [aZ, sZ, "radar_bottom"] : sZ.textureInfo,
          harvestType: rZ,
          drops: NZ,
          twoDBlockItem: !0,
          rootMetaDesc: `${ZZ}|meta|rot1`
        }, "object" === typeof sZ ? sZ.texturesPerSide : [
          [0, 0, 1, 2, 0, 0],
          [0, 0, 1, 2, 0, 0],
          [0, 0, 1, 2, 0, 0],
          [0, 0, 1, 2, 0, 0]
        ]),
        ...YZ(GZ, {
          ttb: yZ,
          textureInfo: [aZ, "radar_bottom"],
          texturePerSide: [0, 0, 1, 1, 0, 0],
          harvestType: rZ,
          drops: NZ,
          rootMetaDesc: `${GZ}|meta|rot1`
        }),
        ...YZ(pZ, {
          ttb: yZ,
          model: "rotatable",
          harvestType: rZ,
          drops: NZ,
          rootMetaDesc: `${pZ}|meta|rot1`,
          particlesIgnoreBlack: !0,
          modelScale: 8,
          customModelInfo: {
            yOffset: -.5
          },
          solid: !1,
          blockModel: fZ
        })
      }
    }

    function jZ() {
      const ZZ = "Solar Panel",
        fZ = [ZZ, "_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"],
        QZ = {
          ttb: 2400,
          textureInfo: ["solar_panel_side", "solar_panel_top", "solar_panel_bottom"],
          texturePerSide: [0, 0, 1, 2, 0, 0],
          harvestType: "rock"
        },
        aZ = {};
      for (const sZ of fZ) {
        const fZ = sZ === ZZ ? {
          displayName: {
            translationKey: "item:solarPanel"
          },
          description: {
            translationKey: "item:solarPanelDescription"
          },
          itemTexture: "solar_panel"
        } : {
          drops: ZZ
        };
        Object.assign(aZ, YZ(sZ, {
          ...QZ,
          rootMetaDesc: `${sZ}|meta|rot1`,
          ...fZ
        }))
      }
      return aZ
    }

    function BZ(ZZ) {
      const {
        root: fZ,
        cells: QZ,
        displayNameKey: aZ,
        descriptionKey: sZ,
        itemTexture: GZ
      } = ZZ, pZ = {
        ttb: 3600,
        model: "rotatable",
        modelScale: 8,
        harvestType: "rock",
        particlesIgnoreBlack: !0,
        altActionable: !0
      }, yZ = {};
      for (const [rZ, NZ] of QZ) {
        const ZZ = rZ === fZ ? {
          displayName: {
            translationKey: aZ
          },
          description: {
            translationKey: sZ
          },
          itemTexture: GZ
        } : {
          drops: fZ
        };
        Object.assign(yZ, YZ(rZ, {
          ...pZ,
          blockModel: NZ,
          rootMetaDesc: `${rZ}|meta|rot1`,
          ...ZZ
        }))
      }
      return yZ
    }

    function Zf() {
      return BZ({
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

    function ff() {
      return BZ({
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
    const Qf = "Cannon",
      af = [{
        block: Qf,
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

    function sf() {
      const ZZ = {
          ttb: 3600,
          model: "rotatable",
          modelScale: 8,
          harvestType: "rock",
          particlesIgnoreBlack: !0,
          customModelInfo: {
            yOffset: -.5
          }
        },
        fZ = {};
      for (const {
          block: QZ,
          blockModel: aZ
        }
        of af) {
        const sZ = QZ === Qf ? {
          displayName: {
            translationKey: "item:cannon"
          },
          blockModelItem: !0,
          heldItemScale: 4
        } : {
          drops: Qf
        };
        Object.assign(fZ, YZ(QZ, {
          ...ZZ,
          blockModel: aZ,
          rootMetaDesc: `${QZ}|meta|rot1`,
          ...sZ
        }))
      }
      return fZ
    }
    const Gf = "Rocket Ship",
      pf = ["southwest", "southeast", "northwest", "northeast"],
      yf = 5,
      rf = yf,
      Nf = Array.from({
        length: yf
      }, ((ZZ, fZ) => fZ + 1)),
      gf = {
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

    function If(ZZ, fZ) {
      const QZ = ZZ[0].toUpperCase() + ZZ.slice(1);
      return `_${Gf} ${QZ} L${fZ}`
    }

    function Cf(ZZ) {
      return 1 === ZZ ? Gf : `${Gf} S${ZZ}`
    }

    function Kf() {
      const ZZ = {
          ttb: 3600,
          model: "CustomModel",
          modelScale: 8,
          harvestType: "rock",
          particlesIgnoreBlack: !0,
          altActionable: !0
        },
        fZ = fZ => ({
          ...ZZ,
          blockModel: "rocket_southwest_1",
          displayName: {
            translationKey: 1 === fZ ? "item:rocketShip" : `item:rocketShipS${fZ}`
          },
          description: {
            translationKey: "item:rocketShipDescription"
          },
          itemTexture: "rocket",
          drops: null
        }),
        QZ = {
          [Gf]: fZ(1)
        };
      for (const aZ of pf)
        for (let fZ = 1; fZ <= yf; fZ++) "southwest" === aZ && 1 === fZ || (QZ[If(aZ, fZ)] = {
          ...ZZ,
          blockModel: `rocket_${aZ}_${fZ}`,
          drops: null
        });
      for (let aZ = 2; aZ <= rf; aZ++) QZ[Cf(aZ)] = {
        ...fZ(aZ),
        heldItemGlb: Gf
      };
      return QZ["INTERNAL_MESH_Rocket Ship Full"] = {
        ttb: 3600,
        harvestType: "rock",
        blockModel: "rocket_full",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 8,
        drops: null
      }, QZ
    }

    function vf(ZZ) {
      const fZ = {
        displayName: {
          translationKey: `item:small${ZZ.replaceAll(" ","")}Pod`
        },
        ttb: 300,
        itemTexture: `small_pod_${(0,gZ.xd)(ZZ)}_icon`,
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
        [`Small ${ZZ} Pod`]: {
          ...fZ,
          blockModel: `Small ${ZZ} Pod`
        },
        [`_Small ${ZZ} Pod Mid`]: {
          ...fZ,
          blockModel: `_Small ${ZZ} Pod Mid`
        },
        [`_Small ${ZZ} Pod Top`]: {
          ...fZ,
          blockModel: `_Small ${ZZ} Pod Top`
        }
      }
    }

    function uf(ZZ, fZ) {
      const QZ = {};
      for (const aZ in ZZ) {
        const sZ = ZZ[aZ];
        QZ[aZ] = "function" === typeof sZ ? sZ(fZ) : sZ
      }
      return QZ
    }

    function qf(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gZ.zc;
      const aZ = {};
      for (const sZ of QZ) aZ[ZZ(sZ)] = uf(fZ, sZ);
      return aZ
    }

    function zf(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      console.assert("meta|rot1|bot" === fZ.rootMetaDesc.split("|").slice(1).join("|"), `${ZZ} root block .rootMetaDesc must be |meta|rot1|bot`), console.assert("string" === typeof fZ.blockModel, `${ZZ} root block .blockModel must be a string`);
      const aZ = {
        ...fZ
      };
      delete aZ.rootMetaDesc;
      const {
        wallBlockModel: sZ,
        yRotOffset: GZ,
        xRotOffset: pZ,
        noCeilingVariant: yZ
      } = QZ, rZ = {
        ...aZ,
        ...sZ ? {
          blockModel: sZ
        } : {},
        model: "rotatable",
        customModelInfo: {
          ...aZ.customModelInfo,
          yRotOffset: Math.PI + (null !== GZ && void 0 !== GZ ? GZ : 0),
          ...void 0 !== pZ ? {
            xRotOffset: pZ
          } : {}
        }
      };
      return {
        [ZZ]: fZ,
        ...yZ ? {} : {
          [`${ZZ}|meta|rot1|top`]: {
            ...aZ
          }
        },
        [`${ZZ}|meta|rot1|side`]: {
          ...rZ
        },
        [`${ZZ}|meta|rot2|side`]: {
          ...rZ
        },
        [`${ZZ}|meta|rot3|side`]: {
          ...rZ
        },
        [`${ZZ}|meta|rot4|side`]: {
          ...rZ
        }
      }
    }

    function hf(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gZ.zc;
      const sZ = {};
      for (const GZ of aZ) Object.assign(sZ, zf(ZZ(GZ), uf(fZ, GZ), {
        wallBlockModel: QZ(GZ)
      }));
      return sZ
    }

    function of() {
      const ZZ = {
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
          ...ZZ,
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
          ...ZZ,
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
          ...ZZ,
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
          ...ZZ,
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
          ...ZZ,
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

    function nf(ZZ) {
      const fZ = "Grey" === ZZ ? "Gray" : ZZ;
      return gZ.x[fZ].map((ZZ => Math.floor(ZZ / 2) + 2))
    }
  },
  10280: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      c: () => gZ,
      g: () => IZ,
      k: () => KZ,
      n: () => zZ,
      p: () => vZ,
      q: () => CZ
    });
    var aZ = QZ(10271),
      sZ = QZ(10285),
      GZ = QZ(10327),
      pZ = QZ(10332),
      yZ = QZ(10334);
    const rZ = [1, 1, 0, 2, 1, 1],
      NZ = (0, aZ.b)([
        [
          [0, 0, 0],
          [8, 4, 8]
        ]
      ]),
      gZ = 1e3 * pZ.d;

    function IZ(ZZ, fZ) {
      return {
        displayName: {
          translationKey: `item:${ZZ}`
        },
        description: {
          translationKey: `item:${ZZ}Description`
        },
        ttb: 600,
        textureInfo: fZ,
        model: "Slab|rotatable",
        customModelInfo: {
          yOffset: -.25
        },
        pY: NZ,
        harvestType: "rock",
        harvestLevel: 0,
        showInCreativeInven: !1
      }
    }

    function CZ(ZZ, fZ) {
      const [QZ, aZ] = yZ.e[ZZ - 1];
      return [QZ * fZ, 0, aZ * fZ]
    }

    function KZ(ZZ, fZ, QZ, aZ) {
      let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : gZ;
      const pZ = (0, sZ.Xb)(ZZ, {
        ...IZ(fZ, QZ),
        rootMetaDesc: `${ZZ}|meta|rot1`
      }, [aZ, aZ, aZ, aZ]);
      for (let sZ = 1; sZ <= 4; sZ++) pZ[1 === sZ ? ZZ : `${ZZ}|meta|rot${sZ}`].surfaceVelocity = CZ(sZ, GZ);
      return pZ
    }

    function vZ(ZZ, fZ, QZ, aZ) {
      let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : gZ;
      const GZ = {};
      for (const pZ of yZ.k) {
        const NZ = `${QZ}_${"turnLeft"===pZ?"turn_left":"turn_right"}`;
        for (let QZ = 1; QZ <= 4; QZ++) GZ[(0, yZ.R)(ZZ, QZ, pZ)] = {
          ...IZ(fZ, [NZ, ...aZ]),
          texturePerSide: rZ,
          surfaceVelocity: CZ(QZ, sZ)
        }
      }
      return GZ
    }
    const uZ = GZ.q,
      qZ = uZ.map((ZZ => ZZ.map((ZZ => 0 === ZZ ? 7 : 7 === ZZ ? 0 : ZZ))));

    function zZ(ZZ, fZ) {
      const QZ = ZZ => ({
          displayName: {
            translationKey: `item:${fZ}`
          },
          description: {
            translationKey: `item:${fZ}Description`
          },
          ttb: 600,
          textureInfo: ["belt_tunnel_mouth", "belt_tunnel_side", ...[1, 2, 3, 4].map((fZ => `${ZZ}[rot[${fZ}`)), "conveyor_belt_bottom", "belt_tunnel_back"],
          harvestType: "rock",
          harvestLevel: 0,
          showInCreativeInven: !1
        }),
        aZ = (0, sZ.Xb)(ZZ, {
          ...QZ("belt_tunnel_top"),
          rootMetaDesc: `${ZZ}|meta|rot1`
        }, uZ);
      return qZ.forEach(((fZ, sZ) => {
        aZ[`${ZZ}|meta|rot${sZ+1}|exit`] = {
          ...QZ("belt_tunnel_exit_top"),
          texturePerSide: fZ
        }
      })), aZ
    }
  },
  10274: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ,
      h: () => IZ,
      k: () => yZ,
      l: () => gZ
    });
    var aZ = QZ(10337),
      sZ = QZ(10280),
      GZ = QZ(10327),
      pZ = QZ(10332);

    function yZ() {
      return {
        ...CZ("Coal Deposit", "coalDeposit", "coal_deposit"),
        ...CZ("Iron Deposit", "ironDeposit", "iron_deposit"),
        ...CZ("Stone Deposit", "stoneDeposit", "stone_deposit"),
        ...CZ("Copper Deposit", "copperDeposit", "copper_deposit"),
        ...CZ("Gold Deposit", "goldDeposit", "gold_deposit"),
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
          UH: [4, 12, 14],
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
        ...(0, GZ.D)("Burner Drill", "burnerDrill", "burner_drill", GZ.c),
        ...(0, GZ.D)("Crusher", "crusher", "crusher"),
        ...(0, GZ.D)("Smelter", "smelter", "smelter"),
        ...(0, GZ.D)("Generator", "generator", "generator", GZ.r),
        ...(0, GZ.D)("Press", "press", "press"),
        ...(0, GZ.D)("Wire Mill", "wireMill", "wire_mill"),
        ...(0, sZ.k)("Conveyor Belt", "conveyorBelt", ["conveyor_belt_top", "conveyor_belt_slab_side", "conveyor_belt_bottom"], sZ.b),
        ...(0, sZ.k)("Splitter", "splitter", ["splitter_top", "splitter_slab_side", "conveyor_belt_bottom"], sZ.b),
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
          UH: [2, 6, 6],
          showInCreativeInven: !1
        },
        ...(0, GZ.D)("Alloy Kiln", "alloyKiln", "alloy_kiln"),
        ...(0, GZ.D)("Electric Drill", "electricDrill", "electric_drill", GZ.m),
        ...(0, GZ.D)("Assembler", "autoBench", "auto_bench"),
        ...(0, sZ.k)("Sorting Gate", "sortingGate", ["sorting_gate_top", "sorting_gate_slab_side", "conveyor_belt_bottom"], sZ.b),
        ...(0, sZ.k)("Belt Loader", "beltLoader", ["belt_loader_top", "conveyor_belt_slab_side", "conveyor_belt_bottom", "belt_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
        ...IZ("Storage Silo", "storageSilo", "storage_silo"),
        ...IZ("Charge Vault", "chargeVault", "charge_vault"),
        ...gZ("Machine Bench", "machineBench", "machine_bench"),
        ...gZ("Parts Bench", "partsBench", "parts_bench"),
        ...gZ("Tool Bench", "toolBench", "tool_bench"),
        "_Homestead Core Mid": NZ([{
          animTextures: ["homestead_core_mid0", "homestead_core_mid1", "homestead_core_mid2", "homestead_core_mid3"],
          animationInterval: 250
        }], [0, 0, 0, 0, 0, 0], [3, 10, 12]),
        "_Homestead Core Top": NZ(["homestead_core_crown", "homestead_core_cap"], [0, 0, 1, 0, 0, 0], [4, 12, 14]),
        ...(0, GZ.H)("Burner Drill", "burnerDrill", "burner_drill", GZ.z, GZ.c),
        ...(0, GZ.H)("Crusher", "crusher", "crusher", GZ.z),
        ...(0, GZ.H)("Smelter", "smelter", "smelter", GZ.z),
        ...(0, GZ.H)("Generator", "generator", "generator", GZ.z, GZ.r),
        ...(0, GZ.H)("Press", "press", "press", GZ.e),
        ...(0, GZ.H)("Wire Mill", "wireMill", "wire_mill", GZ.e),
        ...(0, GZ.H)("Alloy Kiln", "alloyKiln", "alloy_kiln", GZ.z),
        ...(0, GZ.H)("Electric Drill", "electricDrill", "electric_drill", GZ.e, GZ.m),
        ...(0, GZ.H)("Assembler", "autoBench", "auto_bench", GZ.e),
        ...(0, GZ.D)("Tree Cutter", "treeCutter", "tree_cutter", GZ.x),
        ...(0, GZ.H)("Tree Cutter", "treeCutter", "tree_cutter", GZ.z, GZ.x),
        ...CZ("Voltite Deposit", "voltiteDeposit", "voltite_deposit", [2, 6, 6]),
        ...(0, GZ.D)("Volt Engine", "voltEngine", "volt_engine", GZ.r),
        ...(0, GZ.H)("Volt Engine", "voltEngine", "volt_engine", [2, 6, 8], GZ.r),
        ...(0, GZ.D)("Deep Drill", "deepDrill", "deep_drill", GZ.l),
        ...(0, GZ.H)("Deep Drill", "deepDrill", "deep_drill", [6, 4, 2], GZ.l),
        ...(0, GZ.D)("Shatter Mill", "shatterMill", "shatter_mill"),
        ...(0, GZ.H)("Shatter Mill", "shatterMill", "shatter_mill", [6, 4, 2]),
        ...(0, GZ.D)("Sky Tap", "skyTap", "sky_tap", GZ.u),
        ...(0, GZ.H)("Sky Tap", "skyTap", "sky_tap", [4, 6, 8], GZ.u),
        ...(0, sZ.k)("Fast Belt", "fastBelt", ["fast_belt_top", "fast_belt_slab_side", "conveyor_belt_bottom"], sZ.b, 1e3 * pZ.d * pZ.u),
        ...IZ("Charging Pad", "chargingPad", "charging_pad"),
        ...(0, GZ.D)("Crystal Vat", "crystalVat", "crystal_vat"),
        ...(0, GZ.H)("Crystal Vat", "crystalVat", "crystal_vat", [6, 3, 9]),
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
          UH: [6, 6, 10],
          showInCreativeInven: !1
        },
        ...IZ("Forge Hopper", "forgeHopper", "forge_hopper", "machine_side"),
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
          UH: [8, 6, 10],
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
          UH: [12, 10, 14],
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
          UH: [6, 6, 10],
          showInCreativeInven: !1
        },
        ...(0, sZ.p)("Conveyor Belt", "conveyorBelt", "conveyor_belt", ["conveyor_belt_slab_side", "conveyor_belt_bottom"]),
        ...(0, sZ.p)("Fast Belt", "fastBelt", "fast_belt", ["fast_belt_slab_side", "conveyor_belt_bottom"], 1e3 * pZ.d * pZ.u),
        ...(0, GZ.D)("Recycler", "recycler", "recycler"),
        ...(0, GZ.H)("Recycler", "recycler", "recycler", [3, 8, 4]),
        ...rZ("Belt Lift", "beltLift", "belt_lift"),
        ...rZ("Belt Drop", "beltDrop", "belt_drop"),
        ...(0, GZ.D)("Crop Harvester", "cropHarvester", "crop_harvester", GZ.h),
        ...(0, GZ.H)("Crop Harvester", "cropHarvester", "crop_harvester", GZ.e, GZ.h),
        ...(0, sZ.n)("Belt Tunnel", "beltTunnel"),
        "Pure Copper Ore": {
          displayName: {
            translationKey: "item:pureCopperOre"
          },
          ttb: 29700,
          textureInfo: "pure_copper_ore",
          harvestType: "rock",
          drops: "Raw Copper",
          rg: 9,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: "Pure Copper Ore"
          },
          specialToolBonusDrops: {
            "Golem Pickaxe": aZ.j
          },
          UH: [6, 6, 6],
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
          rg: 9,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: "Pure Voltite Ore"
          },
          specialToolBonusDrops: {
            "Golem Pickaxe": aZ.j
          },
          UH: [2, 6, 6],
          showInCreativeInven: !1
        }
      }
    }

    function rZ(ZZ, fZ, QZ) {
      const aZ = {
        displayName: {
          translationKey: `item:${fZ}`
        },
        description: {
          translationKey: `item:${fZ}Description`
        },
        ttb: 600,
        textureInfo: [`${QZ}_top`, `${QZ}_side`, "conveyor_belt_bottom"],
        texturePerSide: [1, 1, 0, 2, 1, 1],
        harvestType: "rock",
        harvestLevel: 0,
        showInCreativeInven: !1
      };
      return {
        [ZZ]: aZ
      }
    }

    function NZ(ZZ, fZ, QZ) {
      return {
        displayName: {
          translationKey: "item:homesteadCore"
        },
        description: {
          translationKey: "item:homesteadCoreDescription"
        },
        ttb: 5e11,
        textureInfo: ZZ,
        texturePerSide: fZ,
        harvestType: "rock",
        drops: null,
        altActionable: !0,
        UH: QZ,
        showInCreativeInven: !1
      }
    }

    function gZ(ZZ, fZ, QZ) {
      const aZ = {
        displayName: {
          translationKey: `item:${fZ}`
        },
        description: {
          translationKey: `item:${fZ}Description`
        },
        ttb: 3e3,
        textureInfo: [`${QZ}_side`, `${QZ}_top`],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "wood",
        altActionable: !0,
        showInCreativeInven: !1
      };
      return {
        [ZZ]: aZ
      }
    }

    function IZ(ZZ, fZ, QZ) {
      const aZ = {
        displayName: {
          translationKey: `item:${fZ}`
        },
        description: {
          translationKey: `item:${fZ}Description`
        },
        ttb: 1500,
        textureInfo: [`${QZ}_top`, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : `${QZ}_side`],
        texturePerSide: [1, 1, 0, 0, 1, 1],
        harvestType: "rock",
        harvestLevel: 0,
        altActionable: !0,
        showInCreativeInven: !1
      };
      return {
        [ZZ]: aZ
      }
    }

    function CZ(ZZ, fZ, QZ, aZ) {
      const sZ = {
        displayName: {
          translationKey: `item:${fZ}`
        },
        description: {
          translationKey: `item:${fZ}Description`
        },
        ttb: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 6e3,
        textureInfo: QZ,
        harvestType: "rock",
        harvestLevel: 0,
        drops: null,
        showInCreativeInven: !1,
        ...aZ ? {
          UH: aZ
        } : {}
      };
      return {
        [ZZ]: sZ
      }
    }
  },
  10327: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      D: () => nZ,
      H: () => JZ,
      c: () => NZ,
      e: () => rZ,
      h: () => KZ,
      l: () => IZ,
      m: () => gZ,
      q: () => sZ,
      r: () => uZ,
      u: () => vZ,
      x: () => CZ,
      z: () => yZ
    });
    var aZ = QZ(10285);
    const sZ = [
        [1, 1, 2, 6, 0, 7],
        [0, 7, 3, 6, 1, 1],
        [1, 1, 4, 6, 7, 0],
        [7, 0, 5, 6, 1, 1]
      ],
      GZ = [
        [1, 8, 2, 6, 0, 7],
        [0, 7, 3, 6, 8, 1],
        [8, 1, 4, 6, 7, 0],
        [7, 0, 5, 6, 1, 8]
      ],
      pZ = [0, 0, 1, 2, 0, 0],
      yZ = [9, 6, 3],
      rZ = [3, 7, 9],
      NZ = {
        underside: "burner_drill_bottom"
      },
      gZ = {
        underside: "electric_drill_bottom"
      },
      IZ = {
        underside: "deep_drill_bottom"
      },
      CZ = {
        backRuns: !0
      },
      KZ = {
        backRuns: !0
      },
      vZ = {
        underside: "sky_tap_bottom"
      },
      uZ = {
        uniform: !0
      },
      qZ = {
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

    function zZ(ZZ) {
      return {
        animTextures: [0, 1, 2, 3].map((fZ => `${ZZ}_running${fZ}`)),
        animationInterval: 250,
        ...qZ[ZZ]
      }
    }

    function hZ(ZZ, fZ, QZ) {
      var aZ, yZ;
      const rZ = QZ ? zZ(`${ZZ}_side`) : `${ZZ}_side`,
        NZ = null !== (aZ = fZ.underside) && void 0 !== aZ ? aZ : "machine_side";
      if (fZ.uniform) return {
        textureInfo: [rZ, `${ZZ}_top`, NZ],
        faces: [pZ, pZ, pZ, pZ]
      };
      const gZ = QZ && fZ.backRuns ? zZ(`${ZZ}_back`) : `${ZZ}_back`,
        IZ = [1, 2, 3, 4].map((fZ => `${ZZ}_top[rot[${fZ}`)),
        CZ = [null !== (yZ = fZ.front) && void 0 !== yZ ? yZ : `${ZZ}_front`, rZ, ...IZ, NZ, gZ];
      if (fZ.mirroredSides) {
        const fZ = QZ ? zZ(`${ZZ}_side_flip`) : `${ZZ}_side_flip`;
        return {
          textureInfo: [...CZ, fZ],
          faces: GZ
        }
      }
      return {
        textureInfo: CZ,
        faces: sZ
      }
    }

    function oZ(ZZ, fZ) {
      return {
        displayName: {
          translationKey: `item:${ZZ}`
        },
        description: {
          translationKey: `item:${ZZ}Description`
        },
        ttb: 1500,
        textureInfo: fZ,
        harvestType: "rock",
        harvestLevel: 0,
        altActionable: !0,
        showInCreativeInven: !1
      }
    }

    function nZ(ZZ, fZ, QZ) {
      let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        textureInfo: GZ,
        faces: pZ
      } = hZ(QZ, sZ, !1);
      return (0, aZ.Xb)(ZZ, {
        ...oZ(fZ, GZ),
        rootMetaDesc: `${ZZ}|meta|rot1`
      }, pZ)
    }

    function JZ(ZZ, fZ, QZ, aZ) {
      let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const {
        textureInfo: GZ,
        faces: pZ
      } = hZ(QZ, sZ, !0), yZ = {};
      return pZ.forEach(((QZ, sZ) => {
        yZ[`${ZZ}|meta|rot${sZ+1}|Running`] = {
          ...oZ(fZ, GZ),
          texturePerSide: QZ,
          UH: aZ
        }
      })), yZ
    }
  },
  10341: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => IZ,
      f: () => gZ,
      j: () => hZ,
      n: () => CZ,
      r: () => qZ,
      s: () => oZ,
      v: () => Nf
    });
    var aZ = QZ(10285),
      sZ = QZ(10274),
      GZ = QZ(10280),
      pZ = QZ(10327),
      yZ = QZ(10332);
    const rZ = {
      uniform: !0,
      underside: "pump_bottom"
    };

    function NZ(ZZ) {
      return {
        front: "output",
        underside: `${ZZ}_bottom`,
        mirroredSides: !0,
        backRuns: !0
      }
    }
    const gZ = "Fluid Pipe",
      IZ = "Coolant Pipe";

    function CZ(ZZ) {
      return ZZ === gZ || ZZ === IZ
    }
    const KZ = "Full",
      vZ = 2,
      uZ = 350;

    function qZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const aZ = "cryo" === ZZ ? IZ : gZ;
      return QZ || 0 !== fZ ? `${aZ}|meta|conn|${nZ(fZ)}${QZ?`|${KZ}`:""}` : aZ
    }
    const zZ = "Fluid Tank",
      hZ = 4;

    function oZ(ZZ) {
      return 0 === ZZ ? zZ : `${zZ}|meta|rot1|Fill${ZZ}`
    }

    function nZ(ZZ) {
      const fZ = aZ.f.filter(((fZ, QZ) => ZZ >> QZ & 1));
      return fZ.length ? fZ.join("_") : "none"
    }

    function JZ(ZZ, fZ, QZ, aZ) {
      const sZ = {
          displayName: {
            translationKey: `item:${QZ}`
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
        GZ = {};
      for (let pZ = 0; pZ < 64; pZ++) {
        const QZ = qZ(ZZ, pZ, fZ);
        GZ[QZ] = {
          ...sZ,
          blockModel: `${aZ}_${nZ(pZ)}`,
          ...CZ(QZ) ? {
            rootMetaDesc: `${QZ}|meta|conn|none`
          } : {},
          ..."cryo" === ZZ ? {
            drops: gZ
          } : {},
          ...fZ ? {
            customModelInfo: {
              textureAnimation: {
                frames: vZ,
                animationInterval: uZ
              }
            }
          } : {}
        }
      }
      return GZ
    }
    const cZ = 300;

    function bZ() {
      const ZZ = {};
      for (let fZ = 1; fZ <= hZ; fZ++) {
        const QZ = iZ(`fluid_tank_fill${fZ}`, 4, "_", cZ),
          aZ = fZ === hZ;
        ZZ[oZ(fZ)] = UZ("fluidTank", [QZ.animTextures[0], QZ, ...aZ ? [] : ["fluid_tank"]], {
          ...VZ,
          texturePerSide: aZ ? [1, 1, 1, 1, 1, 1] : [1, 1, 2, 1, 1, 1]
        })
      }
      return ZZ
    }
    const AZ = pZ.q.map((ZZ => ZZ.map((ZZ => 0 === ZZ ? 0 : 1))));
    const WZ = [0, 0, 0, 0, 0, 0],
      SZ = [1, 1, 1, 1, 1, 1],
      LZ = ["reactor_base", "reactor_base_top"],
      eZ = [0, 0, 1, 1, 0, 0],
      MZ = {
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
      XZ = "reactor_frame",
      dZ = 4,
      EZ = 4,
      tZ = 400;

    function iZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "_running",
        aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 250;
      return {
        animTextures: Array.from({
          length: fZ
        }, ((fZ, aZ) => `${ZZ}${QZ}${aZ}`)),
        animationInterval: aZ
      }
    }

    function HZ(ZZ, fZ) {
      return [`${ZZ}0`, iZ(ZZ, fZ, "")]
    }

    function PZ(ZZ) {
      return [1, 2, 3, 4].map((fZ => `${ZZ}[rot[${fZ}`))
    }

    function UZ(ZZ, fZ) {
      return {
        displayName: {
          translationKey: `item:${ZZ}`
        },
        description: {
          translationKey: `item:${ZZ}Description`
        },
        ttb: 1500,
        textureInfo: fZ,
        harvestType: "rock",
        harvestLevel: 0,
        showInCreativeInven: !1,
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}
      }
    }
    const kZ = {
        transTex: !0,
        soundType: {
          break: "glass",
          place: "stone"
        }
      },
      VZ = {
        ...kZ,
        altActionable: !0
      },
      DZ = {
        ttb: 5e11,
        drops: null
      };

    function YZ(ZZ, fZ, QZ, aZ) {
      return {
        [ZZ]: fZ,
        [`${ZZ}|meta|rot1|${QZ}`]: {
          ...fZ,
          ...aZ
        }
      }
    }

    function OZ(ZZ, fZ, QZ) {
      return (0, aZ.Xb)(ZZ, {
        ...fZ,
        rootMetaDesc: `${ZZ}|meta|rot1`
      }, QZ)
    }

    function FZ(ZZ, fZ, QZ, aZ) {
      const sZ = {};
      return aZ.forEach(((aZ, GZ) => {
        sZ[`${ZZ}|meta|rot${GZ+1}|${fZ}`] = {
          ...QZ,
          texturePerSide: aZ
        }
      })), sZ
    }

    function TZ(ZZ, fZ, QZ, aZ) {
      const sZ = {};
      for (let pZ = 1; pZ <= 4; pZ++) sZ[`${ZZ}|meta|rot${pZ}|${QZ}`] = {
        ...(0, GZ.g)(fZ, aZ),
        texturePerSide: GZ.b,
        surfaceVelocity: (0, GZ.q)(pZ, GZ.c),
        drops: ZZ
      };
      return sZ
    }

    function RZ() {
      const ZZ = "Reactor Controller",
        fZ = [WZ, WZ, WZ, WZ],
        QZ = (ZZ, fZ) => UZ("reactorFrame", [ZZ], {
          drops: "Reactor Frame",
          ...fZ ? {
            UH: fZ
          } : {}
        });
      let aZ = OZ(ZZ, QZ(XZ), fZ);
      for (const [sZ, GZ] of Object.entries(MZ)) {
        const pZ = {
          animTextures: [`${GZ.texture}0`, `${GZ.texture}1`],
          animationInterval: GZ.ms
        };
        aZ = {
          ...aZ,
          ...FZ(ZZ, sZ, QZ(pZ, GZ.light), fZ)
        }
      }
      return aZ
    }

    function mZ() {
      const ZZ = "Battery Controller",
        fZ = UZ("batteryController", ["battery_controller_front", "battery_casing"], {
          altActionable: !0
        }),
        QZ = UZ("batteryController", [iZ("battery_controller_front"), "battery_casing"], {
          altActionable: !0,
          UH: pZ.e
        });
      return {
        ...OZ(ZZ, fZ, AZ),
        ...FZ(ZZ, "Running", QZ, AZ)
      }
    }
    const lZ = "collider_side_off",
      xZ = 16,
      wZ = 200,
      jZ = [...PZ("collider_top"), "collider_bottom"],
      BZ = "collider_top[rot[1",
      Zf = [0, 0, 1, 2, 0, 0];

    function ff(ZZ) {
      return ZZ ? iZ("collider_side", xZ, "_running", wZ) : lZ
    }

    function Qf(ZZ) {
      const fZ = ff(ZZ);
      return ["output", fZ, ...jZ, fZ]
    }

    function af(ZZ) {
      return ZZ ? {
        textureInfo: [lZ, ff(!0), BZ, "collider_bottom"],
        texturePerSide: [1, 1, 2, 3, 1, 1]
      } : {
        textureInfo: [lZ, BZ, "collider_bottom"],
        texturePerSide: Zf
      }
    }

    function sf() {
      const ZZ = af(!1),
        fZ = [ZZ.texturePerSide, ZZ.texturePerSide, ZZ.texturePerSide, ZZ.texturePerSide];
      return {
        ...OZ("Collider", UZ("collider", Qf(!1), {
          altActionable: !0,
          drops: null
        }), pZ.q),
        ...OZ("_Collider Focus", UZ("collider", ZZ.textureInfo, {
          altActionable: !0,
          drops: null
        }), fZ),
        ...OZ("_Collider Output", UZ("collider", ZZ.textureInfo, {
          altActionable: !0,
          drops: null
        }), fZ)
      }
    }
    const Gf = ["laser_front", "laser_side", ...Array(4).fill("laser_side"), "laser_side", "laser_back"];

    function pf() {
      const {
        textureInfo: ZZ,
        texturePerSide: fZ
      } = af(!0);
      return FZ("_Collider Focus", "Running", UZ("collider", ZZ, {
        altActionable: !0,
        drops: null,
        UH: [8, 3, 8]
      }), [fZ, fZ, fZ, fZ])
    }

    function yf() {
      const ZZ = "wireless_terminal_top[rot[1";
      return OZ("Wireless Terminal", UZ("wirelessTerminal", ["wireless_terminal_front", ZZ, ...PZ("wireless_terminal_top"), "wireless_terminal_bottom", ZZ], {
        altActionable: !0,
        UH: [2, 6, 3]
      }), pZ.q)
    }

    function rf(ZZ, fZ, QZ) {
      return UZ(ZZ, fZ, {
        ttb: QZ,
        harvestLevel: 3,
        drops: null,
        UH: [6, 10, 2]
      })
    }

    function Nf() {
      return {
        "Uranium Ore": UZ("uraniumOre", "uranium_ore", {
          ttb: 5400,
          harvestLevel: 3,
          drops: "Raw Uranium",
          UH: [5, 8, 1]
        }),
        ...(0, sZ.e)("Uranium Deposit", "uraniumDeposit", "uranium_deposit", [5, 8, 1], 36e3),
        "Sky Spring": {
          ...(0, sZ.e)("Sky Spring", "skySpring", "stone")["Sky Spring"],
          textureInfo: [{
            animTextures: ["sky_spring0", "sky_spring1", "sky_spring2", "sky_spring3"],
            animationInterval: 800
          }, "stone"],
          texturePerSide: [1, 1, 0, 1, 1, 1]
        },
        ...(0, sZ.l)("Atomic Bench", "atomicBench", "atomic_bench"),
        ...If((0, pZ.D)("Pump", "pump", "pump", rZ)),
        ...If((0, pZ.H)("Pump", "pump", "pump", pZ.e, rZ)),
        ...(0, pZ.D)("Condenser", "condenser", "condenser", NZ("condenser")),
        ...(0, pZ.H)("Condenser", "condenser", "condenser", pZ.e, NZ("condenser")),
        ...(0, pZ.D)("Centrifuge", "centrifuge", "centrifuge", NZ("centrifuge")),
        ...(0, pZ.H)("Centrifuge", "centrifuge", "centrifuge", [6, 9, 2], NZ("centrifuge")),
        ...(0, pZ.D)("Synthesizer", "synthesizer", "synthesizer", NZ("synthesizer")),
        ...(0, pZ.H)("Synthesizer", "synthesizer", "synthesizer", [3, 8, 3], NZ("synthesizer")),
        ...(0, pZ.D)("Mob Farm", "mobFarm", "mob_farm"),
        ...(0, pZ.H)("Mob Farm", "mobFarm", "mob_farm", pZ.z),
        "Fluid Tank": UZ("fluidTank", "fluid_tank", VZ),
        ...RZ(),
        "Reactor Frame": UZ("reactorFrame", "reactor_frame"),
        "Reactor Casing": UZ("reactorCasing", "reactor_casing"),
        "Reactor Glass": UZ("reactorGlass", "reactor_glass", kZ),
        ...YZ("Reactor Port", UZ("reactorPort", "fuel_port"), "Water", {
          textureInfo: "water_port"
        }),
        "Reactor Port|meta|rot1|Waste": UZ("reactorPort", "output"),
        ...YZ("Fuel Rod", UZ("fuelRod", "fuel_rod0"), "Running", {
          textureInfo: HZ("fuel_rod", dZ),
          texturePerSide: SZ,
          UH: [5, 9, 2]
        }),
        "Graphite Block": UZ("graphiteBlock", "graphite_block"),
        ...YZ("Coolant Channel", UZ("coolantChannel", "coolant_channel0"), "Running", {
          textureInfo: HZ("coolant_channel", EZ),
          texturePerSide: SZ
        }),
        "Reactor Slag": UZ("reactorSlag", "reactor_slag", {
          drops: null,
          UH: [3, 5, 1]
        }),
        "Atomic Bomb": gf("atomicBomb", "atomic_bomb"),
        ...mZ(),
        "Battery Casing": UZ("batteryCasing", "battery_casing"),
        ...YZ("Battery Cell", UZ("batteryCell", ["battery_cell", "battery_cell_top", "battery_cell_bottom"], {
          texturePerSide: [0, 0, 1, 2, 0, 0]
        }), "Running", {
          textureInfo: ["battery_cell", iZ("battery_cell", 4, "_running", tZ), "battery_cell_top", "battery_cell_bottom"],
          texturePerSide: [1, 1, 2, 3, 1, 1],
          UH: pZ.e
        }),
        ...sf(),
        ...OZ("Laser", UZ("laser", Gf, {
          altActionable: !0
        }), pZ.q),
        ...yf(),
        ...(0, sZ.h)("Dense Silo", "denseSilo", "dense_silo"),
        ...(0, GZ.k)("Express Belt", "expressBelt", ["express_belt_top", "express_belt_slab_side", "conveyor_belt_bottom"], GZ.b, 1e3 * yZ.d * yZ.s),
        ...(0, GZ.p)("Express Belt", "expressBelt", "express_belt", ["express_belt_slab_side", "conveyor_belt_bottom"], 1e3 * yZ.d * yZ.s),
        ...(0, GZ.k)("Fast Loader", "fastLoader", ["fast_loader_top", "fast_belt_slab_side", "conveyor_belt_bottom", "fast_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
        ...TZ("Splitter", "splitter", "leftFront", ["splitter_top_left_front", "splitter_slab_side", "conveyor_belt_bottom"]),
        ...TZ("Splitter", "splitter", "frontRight", ["splitter_top_front_right", "splitter_slab_side", "conveyor_belt_bottom"]),
        ...TZ("Sorting Gate", "sortingGate", "right", ["sorting_gate_top_right", "sorting_gate_slab_side", "conveyor_belt_bottom"]),
        "Uranium Glass": UZ("uraniumGlass", "uranium_glass", {
          ...kZ,
          harvestType: "wood",
          ttb: 450,
          UH: [4, 7, 1]
        }),
        "Glow Lamp": UZ("glowLamp", "glow_lamp", {
          harvestType: "wood",
          ttb: 450,
          UH: [8, 12, 13]
        }),
        "_Jetpack Back": UZ("jetChestplate", "jetpack_back", DZ),
        "_Atomic Spire": UZ("atomicSpire", "atomic_spire", {
          ...DZ,
          UH: [5, 9, 2]
        }),
        "Isotope Comet Ore": rf("isotopeCometOre", "isotope_comet_ore", 5e3),
        "Isotope Comet Heart": rf("isotopeCometHeart", "isotope_comet_heart", 18e3),
        ...FZ("Laser", "Running", UZ("laser", Gf, {
          altActionable: !0,
          UH: [9, 3, 9]
        }), pZ.q),
        ...pf(),
        ...JZ("water", !1, "fluidPipe", "baf2_fluid_pipe"),
        ...(0, pZ.D)("Coolant Mixer", "coolantMixer", "coolant_mixer", NZ("coolant_mixer")),
        ...(0, pZ.H)("Coolant Mixer", "coolantMixer", "coolant_mixer", pZ.e, NZ("coolant_mixer")),
        ...JZ("cryo", !1, "fluidPipe", "baf2_fluid_pipe"),
        ...bZ(),
        ...JZ("water", !0, "waterPipe", "baf2_water_pipe"),
        ...JZ("cryo", !0, "coolantPipe", "baf2_coolant_pipe"),
        "Reactor Frame|meta|rot1|Formed": UZ("reactorFrame", LZ, {
          texturePerSide: eZ
        }),
        "Reactor Glass|meta|rot1|Formed": UZ("reactorGlass", LZ, {
          texturePerSide: eZ,
          soundType: kZ.soundType
        }),
        "Reactor Port|meta|rot1|Formed": UZ("reactorPort", "fuel_port"),
        "Reactor Port|meta|rot1|Formed|Water": UZ("reactorPort", "water_port"),
        "Reactor Port|meta|rot1|Formed|Waste": UZ("reactorPort", "output"),
        ...FZ("Collider", "Running", UZ("collider", Qf(!0), {
          altActionable: !0,
          drops: null,
          UH: [8, 3, 8]
        }), pZ.q),
        Scaffolding: UZ("scaffolding", "scaffolding", {
          transTex: !0,
          ttb: 300,
          solid: !1,
          climbableInside: {
            upForceScalar: 1.05
          }
        }),
        ...(0, aZ.Tb)("Nova Trophy", {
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
          UH: [4, 10, 5]
        }),
        "Uranium Block": UZ("uraniumBlock", "uranium_block", {
          ttb: 3e3,
          UH: [5, 9, 2]
        }),
        "Pure Uranium Ore": UZ("pureUraniumOre", "pure_uranium_ore", {
          ttb: 48600,
          harvestLevel: 3,
          drops: "Raw Uranium",
          rg: 9,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: "Pure Uranium Ore"
          },
          UH: [6, 10, 2]
        }),
        "Copper Block": UZ("copperBlock", "copper_block", {
          ttb: 3e3
        }),
        "Voltite Block": UZ("voltiteBlock", "voltite_block", {
          ttb: 3e3,
          UH: [2, 6, 6]
        }),
        "Nova Bomb": gf("novaBomb", "nova_bomb")
      }
    }

    function gf(ZZ, fZ) {
      return UZ(ZZ, [`${fZ}_side`, `${fZ}_top`], {
        ttb: 50,
        texturePerSide: [0, 0, 1, 0, 0, 0],
        harvestType: "cuttable"
      })
    }

    function If(ZZ) {
      for (const fZ of Object.values(ZZ)) fZ.drops = "Condenser";
      return ZZ
    }
  },
  10352: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      i: () => aZ,
      j: () => sZ,
      l: () => CZ,
      p: () => IZ,
      t: () => pZ,
      v: () => NZ,
      w: () => rZ
    });
    const aZ = ["nx", "px", "ny", "py", "nz", "pz"],
      sZ = 55 == QZ.j ? [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ] : null,
      GZ = 63;

    function pZ(ZZ) {
      return 1 ^ ZZ
    }

    function yZ(ZZ) {
      return `${ZZ}|meta|single`
    }

    function rZ(ZZ, fZ) {
      return !0 === fZ[ZZ].connectedTexture && yZ(ZZ) in fZ
    }

    function NZ(ZZ, fZ) {
      if (fZ === GZ) return ZZ;
      if (0 === fZ) return yZ(ZZ);
      return `${ZZ}|meta|conn|${aZ.filter(((ZZ,QZ)=>fZ>>QZ&1)).join("_")}`
    }

    function gZ(ZZ) {
      const fZ = {
        ...ZZ
      };
      return delete fZ.connectedTexture, fZ
    }

    function IZ(ZZ) {
      const fZ = {};
      for (const [QZ, aZ] of Object.entries(ZZ)) fZ[yZ(QZ)] = gZ(aZ);
      return fZ
    }

    function CZ(ZZ) {
      const fZ = {};
      for (const [QZ, aZ] of Object.entries(ZZ))
        for (let ZZ = 1; ZZ < GZ; ZZ++) fZ[NZ(QZ, ZZ)] = gZ(aZ);
      return fZ
    }
  },
  10297: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => vZ,
      i: () => zZ,
      l: () => yZ,
      n: () => pZ,
      o: () => rZ,
      p: () => hZ,
      r: () => uZ,
      t: () => qZ
    });
    var aZ = QZ(10305);
    const sZ = {
        root: "Noticeboard",
        blockModelPrefix: "noticeboard_wall",
        faceOffset: -.25
      },
      GZ = {
        root: "Standing Noticeboard",
        blockModelPrefix: "noticeboard_standing",
        faceOffset: .125
      },
      pZ = [sZ, GZ],
      yZ = pZ.map((ZZ => {
        let {
          root: fZ
        } = ZZ;
        return fZ
      })),
      rZ = sZ.root,
      NZ = ["l", "r", "u", "d"],
      [gZ, IZ, CZ, KZ] = NZ.map(((ZZ, fZ) => 1 << fZ)),
      vZ = Array.from({
        length: 1 << NZ.length
      }, ((ZZ, fZ) => fZ)),
      uZ = {
        0: "_single",
        [gZ]: "_horizontal_right",
        [IZ]: "_horizontal_left",
        [gZ | IZ]: "_horizontal",
        [CZ]: "_vertical_bottom",
        [KZ]: "_vertical_top",
        [CZ | KZ]: "_vertical",
        [IZ | KZ]: "_top_left",
        [gZ | KZ]: "_top_right",
        [IZ | CZ]: "_bottom_left",
        [gZ | CZ]: "_bottom_right",
        [gZ | IZ | KZ]: "_top",
        [gZ | IZ | CZ]: "_bottom",
        [IZ | CZ | KZ]: "_left",
        [gZ | CZ | KZ]: "_right",
        [gZ | IZ | CZ | KZ]: ""
      },
      qZ = (Object.fromEntries(Object.entries(aZ.e).map((ZZ => {
        let [fZ, [QZ, aZ]] = ZZ;
        return [fZ, [-aZ, QZ]]
      }))), Object.fromEntries(Object.entries(aZ.e).map((ZZ => {
        let [fZ, [QZ, aZ]] = ZZ;
        return [fZ, [
          [QZ, 0, aZ],
          [-QZ, 0, -aZ],
          [0, 1, 0],
          [0, -1, 0]
        ]]
      }))));

    function zZ(ZZ, fZ, QZ) {
      const aZ = NZ.filter(((ZZ, fZ) => QZ & 1 << fZ)).join("");
      return "" === aZ ? 1 === fZ ? ZZ : `${ZZ}|meta|rot${fZ}` : `${ZZ}|meta|rot${fZ}|${aZ}`
    }

    function hZ(ZZ) {
      var fZ;
      const QZ = null !== (fZ = ZZ.split("|")[2]) && void 0 !== fZ ? fZ : "";
      let aZ = 0;
      return NZ.forEach(((ZZ, fZ) => {
        QZ.includes(ZZ) && (aZ |= 1 << fZ)
      })), aZ
    }
  },
  10316: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => yZ,
      f: () => rZ,
      h: () => IZ,
      i: () => sZ,
      l: () => KZ,
      m: () => vZ,
      q: () => pZ
    });
    var aZ = QZ(10271);
    const sZ = [{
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
      GZ = 55 == QZ.j ? ["fence"] : null;

    function pZ(ZZ) {
      return GZ.includes(ZZ.model)
    }
    const yZ = Array.from({
        length: 1 << sZ.length
      }, ((ZZ, fZ) => fZ)),
      rZ = 1 << sZ.length,
      NZ = "Stacked";

    function gZ(ZZ) {
      return sZ.filter(((fZ, QZ) => ZZ & 1 << QZ)).map((ZZ => {
        let {
          letter: fZ
        } = ZZ;
        return fZ
      })).join("")
    }

    function IZ(ZZ, fZ) {
      const QZ = [gZ(fZ), fZ & rZ ? NZ : ""].filter(Boolean);
      return QZ.length ? `${ZZ}|meta|${QZ.join("|")}` : ZZ
    }

    function CZ(ZZ) {
      return yZ.map((fZ => (0, aZ.b)(function(ZZ, fZ) {
        let {
          post: QZ,
          northArm: aZ
        } = ZZ;
        const GZ = [QZ];
        let pZ = aZ;
        return sZ.forEach(((ZZ, QZ) => {
          fZ & 1 << QZ && GZ.push(pZ), pZ = function(ZZ) {
            let [fZ, QZ, aZ, sZ, GZ, pZ] = ZZ;
            return [8 - pZ, QZ, fZ, 8 - aZ, GZ, sZ]
          }(pZ)
        })), GZ
      }(ZZ, fZ).map((ZZ => {
        let [fZ, QZ, aZ, sZ, GZ, pZ] = ZZ;
        return [
          [fZ, QZ, aZ],
          [sZ, GZ, pZ]
        ]
      })))))
    }
    const KZ = CZ({
        post: [3, 0, 3, 5, 8, 5],
        northArm: [3, 0, 0, 5, 8, 3]
      }),
      vZ = CZ({
        post: [3, 0, 3, 5, 4, 5],
        northArm: [3, 0, 0, 5, 4, 3]
      })
  },
  10324: (ZZ, fZ, QZ) => {
    if (QZ.d(fZ, {
        c: () => pZ,
        d: () => yZ,
        f: () => GZ,
        j: () => NZ,
        m: () => sZ,
        o: () => rZ
      }), 55 == QZ.j) var aZ = QZ(10305);
    const sZ = "Chest",
      GZ = ["left", "right"];

    function pZ(ZZ, fZ, QZ) {
      return `${ZZ}|meta|rot${fZ}|${QZ}`
    }

    function yZ(ZZ, fZ) {
      var QZ;
      return ZZ !== sZ ? null : null !== (QZ = GZ.find((ZZ => fZ.endsWith(`|${ZZ}`)))) && void 0 !== QZ ? QZ : null
    }
    const rZ = {
      left: "right",
      right: "left"
    };

    function NZ(ZZ, fZ) {
      const [QZ, sZ] = aZ.e[ZZ];
      return "left" === fZ ? [-QZ, -sZ] : [QZ, sZ]
    }
  },
  10320: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ,
      g: () => gZ,
      k: () => IZ,
      l: () => yZ,
      m: () => NZ,
      p: () => pZ
    });
    var aZ = QZ(10290);
    const sZ = "fenceGate";

    function GZ(ZZ) {
      return (null === ZZ || void 0 === ZZ ? void 0 : ZZ.model) === sZ
    }

    function pZ(ZZ) {
      return GZ(ZZ) && void 0 !== ZZ.attachedTop
    }

    function yZ(ZZ) {
      return ZZ % 2 === 1
    }
    const rZ = new Map;

    function NZ(ZZ, fZ, QZ) {
      const sZ = `${ZZ}|${fZ}|${QZ}`;
      return rZ.has(sZ) || rZ.set(sZ, (0, aZ.e)(function(ZZ, fZ, QZ) {
        return (0, aZ.r)(function(ZZ, fZ) {
          return fZ ? [
            [0, 0, 0, 1, ZZ, 5],
            [7, 0, 0, 8, ZZ, 5]
          ] : [
            [0, 0, 3, 8, ZZ, 5]
          ]
        }(ZZ ? 4 : 8, QZ), fZ - 1)
      }(ZZ, fZ, QZ))), rZ.get(sZ)
    }
    const gZ = [1, 2, 3, 4].flatMap((ZZ => [!1, !0].map((fZ => ({
      rot: ZZ,
      open: fZ
    })))));

    function IZ(ZZ, fZ, QZ) {
      return 1 !== fZ || QZ ? `${ZZ}|meta|rot${fZ}|${QZ?"open":"closed"}` : ZZ
    }
  },
  10348: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ,
      g: () => sZ,
      j: () => rZ,
      m: () => yZ,
      p: () => GZ,
      s: () => qZ,
      w: () => uZ,
      y: () => KZ
    });
    const aZ = !1,
      sZ = !1,
      GZ = [{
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
        kind: "es",
        source: "River Water",
        family: "water",
        reach: 4,
        still: "Water"
      }];

    function pZ(ZZ, fZ) {
      return `${ZZ}|Flow${fZ}`
    }

    function yZ(ZZ, fZ) {
      const QZ = [];
      for (let aZ = 1; aZ <= fZ; aZ++) QZ.push(pZ(ZZ, aZ));
      return QZ
    }

    function rZ(ZZ) {
      return `${ZZ}|Falling`
    }
    const NZ = [.42, .56, .86, .9],
      gZ = [.5, .5, .8, .9],
      IZ = ["es"],
      CZ = [.26, .45, .86, .8];

    function KZ() {
      return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aZ) ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ) ? {
          colour: [...CZ],
          animTextures: Array.from({
            length: 8
          }, ((ZZ, fZ) => `water_v2_${fZ}`)),
          animationInterval: 300
        } : {
          colour: [...NZ],
          animTextures: ["flowing_water0", "flowing_water1", "flowing_water2", "flowing_water3", "flowing_water4", "flowing_water5", "flowing_water6", "flowing_water7"],
          animationInterval: 300
        }
      }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ) : [...gZ]
    }

    function vZ(ZZ) {
      return {
        textureInfo: "water" === ZZ ? KZ() : {
          colour: [.95, .4, .05, .95],
          animTextures: ["lava0", "lava1", "lava2", "lava3", "lava4", "lava5", "lava6", "lava7"],
          animationInterval: 800
        },
        iC: !0,
        drops: null,
        harvestType: "rock",
        ..."lava" === ZZ ? {
          UH: [14, 8, 2]
        } : {}
      }
    }

    function uZ() {
      const ZZ = {},
        fZ = GZ.filter((ZZ => {
          let {
            kind: fZ
          } = ZZ;
          return !IZ.includes(fZ)
        }));
      for (const QZ of fZ) zZ(ZZ, QZ);
      for (const QZ of fZ) hZ(ZZ, QZ);
      return ZZ
    }

    function qZ() {
      const ZZ = {};
      for (const fZ of GZ) IZ.includes(fZ.kind) && (zZ(ZZ, fZ), hZ(ZZ, fZ));
      return ZZ
    }

    function zZ(ZZ, fZ) {
      let {
        source: QZ,
        kind: aZ,
        family: sZ
      } = fZ;
      ZZ[QZ] = {
        displayName: {
          translationKey: `item:${aZ}`
        },
        ...vZ(sZ)
      }
    }

    function hZ(ZZ, fZ) {
      let {
        source: QZ,
        family: aZ,
        reach: sZ
      } = fZ;
      for (const GZ of yZ(QZ, sZ)) ZZ[GZ] = {
        ...vZ(aZ),
        canBePlacedOver: !0
      };
      ZZ[rZ(QZ)] = {
        ...vZ(aZ),
        canBePlacedOver: !0
      }
    }
  },
  10360: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      $: () => zZ,
      B: () => UZ,
      D: () => KZ,
      F: () => vZ,
      I: () => JZ,
      K: () => qZ,
      O: () => AZ,
      P: () => cZ,
      S: () => nZ,
      W: () => LZ,
      Z: () => oZ,
      cb: () => bZ,
      d: () => NZ,
      db: () => yZ,
      f: () => GZ,
      hb: () => eZ,
      i: () => pZ,
      m: () => IZ,
      o: () => rZ,
      q: () => gZ,
      t: () => EZ,
      v: () => VZ,
      y: () => PZ,
      z: () => DZ
    });
    var aZ = QZ(167),
      sZ = QZ(10352);
    const GZ = 1,
      pZ = 2;

    function yZ(ZZ) {
      return ZZ === GZ ? pZ : GZ
    }
    const rZ = 3,
      NZ = 51,
      gZ = 12,
      IZ = [17, 33, 18, 34, 19, 35, 49, 50, 51];

    function CZ(ZZ) {
      return ZZ === pZ ? 3 : 48
    }

    function KZ(ZZ, fZ) {
      return ZZ === rZ ? fZ & NZ : CZ(ZZ)
    }

    function vZ(ZZ) {
      const fZ = 3 === (3 & ZZ);
      return fZ === (48 === (48 & ZZ)) ? void 0 : fZ ? pZ : GZ
    }

    function uZ(ZZ, fZ) {
      const QZ = 1 === fZ || 16 === fZ;
      return ZZ === GZ ? QZ ? 32 : 16 : QZ ? 1 : 2
    }

    function qZ(ZZ) {
      return 1 === (3 & ZZ) === (16 === (48 & ZZ)) ? pZ : GZ
    }

    function zZ(ZZ) {
      const fZ = 3 & ZZ,
        QZ = 48 & ZZ;
      return (1 === fZ || 2 === fZ) && (16 === QZ || 32 === QZ)
    }
    const hZ = IZ.filter(zZ);

    function oZ(ZZ, fZ) {
      return zZ(ZZ) && fZ !== qZ(ZZ)
    }

    function nZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const sZ = fZ & NZ,
        yZ = zZ(QZ),
        gZ = ZZ => ({
          kind: ZZ,
          arms: CZ(ZZ)
        }),
        IZ = fZ => zZ(fZ) ? {
          kind: rZ,
          arms: fZ,
          sheet: null !== ZZ && void 0 !== ZZ ? ZZ : qZ(fZ)
        } : {
          kind: rZ,
          arms: fZ
        };
      if (0 === sZ) return gZ(null !== ZZ && void 0 !== ZZ ? ZZ : pZ);
      if (yZ && 0 === (sZ & ~QZ) && 0 === (QZ & ~sZ & aZ)) return IZ(QZ);
      if (0 !== (3 & sZ) && 0 !== (48 & sZ)) return IZ(sZ);
      const KZ = 0 === (48 & sZ) ? pZ : GZ;
      return yZ || void 0 === ZZ || ZZ === KZ || sZ === CZ(KZ) || 0 !== (uZ(ZZ, sZ) & aZ) ? gZ(KZ) : IZ(uZ(ZZ, sZ) | sZ)
    }

    function JZ(ZZ) {
      return ZZ === pZ ? 15 : ZZ === GZ ? 60 : 12
    }

    function cZ(ZZ) {
      return `${ZZ} Pane`
    }

    function bZ(ZZ) {
      return /^Patterned .+ Glass$/.test(ZZ)
    }

    function AZ(ZZ) {
      const fZ = ZZ === pZ ? 0 : 2;
      return Array.from({
        length: 16
      }, ((ZZ, QZ) => QZ << fZ))
    }

    function WZ(ZZ) {
      const fZ = sZ.i.filter(((fZ, QZ) => ZZ >> QZ & 1));
      return 0 === fZ.length ? "none" : fZ.join("_")
    }

    function SZ(ZZ) {
      return ZZ === pZ ? "z" : "x"
    }

    function LZ(ZZ, fZ, QZ, aZ) {
      if (fZ === rZ) {
        if (! function(ZZ) {
            return 0 === (-64 & ZZ) && IZ.includes(ZZ & NZ)
          }(QZ)) throw new Error(`Glass pane joins ${QZ} are no corner`);
        return function(ZZ, fZ, QZ) {
          const aZ = `${ZZ}|meta|arms|${WZ(fZ)}`;
          return void 0 !== QZ && oZ(fZ, QZ) ? `${aZ}|${SZ(QZ)}` : aZ
        }(ZZ, QZ, aZ)
      }
      const sZ = JZ(fZ);
      if (0 !== (QZ & ~sZ)) throw new Error(`Glass pane joins ${QZ} leave its plane`);
      return fZ === pZ && QZ === sZ ? ZZ : `${ZZ}|meta|${SZ(fZ)}|${WZ(QZ)}`
    }

    function eZ(ZZ, fZ) {
      return fZ === pZ ? ZZ : `${ZZ}|meta|x`
    }
    const MZ = {
      [pZ]: [0, 0, 7 / 16, 1, 1, 9 / 16],
      [GZ]: [7 / 16, 0, 0, 9 / 16, 1, 1]
    };

    function XZ(ZZ) {
      const fZ = (ZZ, fZ) => [ZZ ? 0 : 7 / 16, fZ ? 1 : 9 / 16],
        [QZ, aZ] = fZ(0 !== (1 & ZZ), 0 !== (2 & ZZ)),
        [sZ, GZ] = fZ(0 !== (16 & ZZ), 0 !== (32 & ZZ));
      return [QZ, 0, 7 / 16, aZ, 1, 9 / 16, 7 / 16, 0, sZ, 9 / 16, 1, GZ]
    }
    const dZ = new Map(IZ.map((ZZ => [ZZ, XZ(ZZ)]))),
      EZ = [0, 4, 8, 12];

    function tZ(ZZ) {
      if ("string" !== typeof ZZ.textureInfo) throw new Error("A glass pane's glass needs one texture");
      return `${ZZ.textureInfo}_pane`
    }
    const iZ = new WeakMap;

    function HZ(ZZ, fZ) {
      const QZ = iZ.get(fZ);
      if (void 0 !== QZ) return QZ;
      const sZ = {
        displayName: {
          translationKey: `item:${(0,aZ.td)(ZZ)}`
        },
        ttb: fZ.ttb,
        textureInfo: fZ.textureInfo,
        itemTexture: tZ(fZ),
        transTex: !0,
        harvestType: fZ.harvestType,
        soundType: fZ.soundType,
        twoDBlockItem: !0,
        heldItemScale: .5
      };
      return iZ.set(fZ, sZ), sZ
    }

    function PZ(ZZ) {
      const fZ = {};
      for (const [QZ, aZ] of Object.entries(ZZ)) {
        const ZZ = cZ(QZ),
          sZ = HZ(ZZ, aZ);
        fZ[ZZ] = {
          ...sZ,
          pY: MZ[pZ]
        };
        for (const QZ of [pZ, GZ])
          for (const aZ of AZ(QZ)) {
            const GZ = LZ(ZZ, QZ, aZ);
            GZ !== ZZ && (fZ[GZ] = {
              ...sZ,
              pY: MZ[QZ]
            })
          }
      }
      return fZ
    }

    function UZ(ZZ) {
      const fZ = {};
      for (const [QZ, aZ] of Object.entries(ZZ)) {
        const ZZ = cZ(QZ),
          sZ = HZ(ZZ, aZ);
        fZ[ZZ] = {
          ...sZ,
          pY: MZ[pZ]
        }, fZ[eZ(ZZ, GZ)] = {
          ...sZ,
          pY: MZ[GZ]
        }
      }
      return fZ
    }

    function kZ(ZZ, fZ, QZ) {
      const aZ = {};
      for (const [sZ, GZ] of Object.entries(ZZ)) {
        const ZZ = cZ(sZ),
          pZ = HZ(ZZ, GZ);
        for (const GZ of fZ)
          for (const fZ of bZ(sZ) ? [0] : EZ) {
            aZ[LZ(ZZ, rZ, GZ | fZ, null === QZ || void 0 === QZ ? void 0 : QZ(GZ))] = {
              ...pZ,
              pY: dZ.get(GZ)
            }
          }
      }
      return aZ
    }

    function VZ(ZZ, fZ) {
      return {
        ...kZ(ZZ, IZ),
        ...kZ(fZ, IZ)
      }
    }

    function DZ(ZZ, fZ) {
      const QZ = ZZ => yZ(qZ(ZZ));
      return {
        ...kZ(ZZ, hZ, QZ),
        ...kZ(fZ, hZ, QZ)
      }
    }
  },
  10367: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      f: () => sZ,
      i: () => pZ
    });
    const aZ = 6e3,
      sZ = [8, 5, 2],
      GZ = "Furnace";
    const pZ = [1, 2, 3, 4].map((function(ZZ) {
      return `${GZ}|meta|rot${ZZ}|Lit`
    }));
    new Set(pZ)
  },
  10365: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => JZ,
      h: () => eZ,
      i: () => oZ,
      j: () => zZ,
      l: () => nZ,
      p: () => bZ,
      s: () => WZ,
      w: () => IZ,
      y: () => SZ
    });
    var aZ = QZ(10285),
      sZ = QZ(167);
    const GZ = ["Green", "White", "Light Gray", "Gray", "Black", "Brown", "Red", "Orange", "Yellow", "Lime", "Cyan", "Light Blue", "Blue", "Purple", "Magenta", "Pink"];

    function pZ(ZZ) {
      return `${ZZ} One Way Glass`
    }
    var yZ = QZ(10352);
    const rZ = [
        [1, 1, 1, 1, 0, 1],
        [0, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 0],
        [1, 0, 1, 1, 1, 1]
      ],
      NZ = [1, 1, 0, 1, 1, 1],
      gZ = [1, 1, 1, 0, 1, 1];
    Math.sin(Math.PI / 3);

    function IZ(ZZ) {
      return `${CZ(ZZ)}|single`
    }

    function CZ(ZZ) {
      return ZZ.includes("|meta|") ? ZZ : `${ZZ}|meta|rot1`
    }

    function KZ(ZZ, fZ) {
      return `${ZZ}|meta|rot1|${fZ?"Up":"Down"}`
    }

    function vZ(ZZ, fZ, QZ, aZ) {
      return {
        displayName: {
          translationKey: `item:${QZ}`
        },
        description: {
          translationKey: `item:${aZ}`
        },
        ttb: 450,
        textureInfo: fZ,
        transTex: !0,
        connectedTexture: !0,
        unjoinedTextures: [1],
        rotationsShareMaterials: !0,
        harvestType: "wood",
        soundType: {
          break: "glass",
          place: "stone"
        },
        rootMetaDesc: `${ZZ}|meta|rot1`
      }
    }

    function uZ(ZZ, fZ) {
      const QZ = {
        ...fZ
      };
      return delete QZ.rootMetaDesc, {
        [KZ(ZZ, !0)]: {
          ...QZ,
          texturePerSide: NZ
        },
        [KZ(ZZ, !1)]: {
          ...QZ,
          texturePerSide: gZ
        }
      }
    }

    function qZ(ZZ, fZ) {
      const QZ = {};
      for (const [aZ, sZ] of Object.entries(fZ)) {
        const fZ = {
          ...sZ,
          materialOwner: IZ(ZZ)
        };
        delete fZ.connectedTexture, delete fZ.unjoinedTextures, delete fZ.rotationsShareMaterials, delete fZ.rootMetaDesc, QZ[IZ(aZ)] = fZ
      }
      return QZ
    }

    function zZ() {
      const ZZ = qZ("One Way Glass", {
        ...oZ(),
        ...nZ()
      });
      for (const fZ of GZ) Object.assign(ZZ, qZ(pZ(fZ), cZ(fZ)));
      return ZZ
    }
    const hZ = vZ("One Way Glass", ["one_way_glass_clear", "one_way_glass"], "oneWayGlass", "oneWayGlassDescription");

    function oZ() {
      return (0, aZ.Xb)("One Way Glass", hZ, rZ)
    }

    function nZ() {
      return uZ("One Way Glass", hZ)
    }

    function JZ() {
      const ZZ = {};
      for (const fZ of GZ) Object.assign(ZZ, cZ(fZ));
      return ZZ
    }

    function cZ(ZZ) {
      const fZ = (0, sZ.xd)(ZZ),
        QZ = pZ(ZZ),
        GZ = vZ(QZ, [`glass_${fZ}`, `one_way_glass_${fZ}`], `${(0,sZ.td)(ZZ)}OneWayGlass`, "colouredOneWayGlassDescription");
      return {
        ...(0, aZ.Xb)(QZ, GZ, rZ),
        ...uZ(QZ, GZ)
      }
    }

    function bZ(ZZ) {
      const fZ = ZZ.indexOf(0);
      if (fZ < 0) throw new Error("A one-way glass facing needs a clear face");
      return 3 << 2 * (fZ >> 1)
    }

    function AZ(ZZ) {
      return yZ.i.map(((ZZ, fZ) => fZ)).filter((fZ => 0 === (ZZ >> fZ & 1)))
    }

    function WZ(ZZ, fZ) {
      return AZ(ZZ).reduce(((ZZ, QZ, aZ) => fZ >> aZ & 1 ? ZZ | 1 << QZ : ZZ), ZZ)
    }

    function SZ(ZZ, fZ, QZ) {
      if ((fZ & QZ) !== QZ || fZ > 63 || fZ < 0) throw new Error(`One-way glass joins ${fZ} drop its fixed joins ${QZ}`);
      if (63 === fZ) return ZZ;
      if (fZ === QZ) return IZ(ZZ);
      const aZ = AZ(QZ).filter((ZZ => fZ >> ZZ & 1)).map((ZZ => yZ.i[ZZ]));
      return `${CZ(ZZ)}|conn|${aZ.join("_")}`
    }

    function LZ(ZZ) {
      const fZ = {};
      for (const [QZ, aZ] of Object.entries(ZZ)) {
        const ZZ = bZ(aZ.texturePerSide),
          sZ = {
            ...aZ
          };
        delete sZ.rootMetaDesc;
        for (let aZ = 1; aZ < 15; aZ++) fZ[SZ(QZ, WZ(ZZ, aZ), ZZ)] = {
          ...sZ
        }
      }
      return fZ
    }

    function eZ() {
      const ZZ = LZ({
        ...oZ(),
        ...nZ()
      });
      for (const fZ of GZ) Object.assign(ZZ, LZ(cZ(fZ)));
      return ZZ
    }
  },
  10290: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      i: () => PZ,
      m: () => vZ,
      o: () => hZ,
      r: () => pZ
    });
    var aZ = QZ(10271),
      sZ = QZ(10310),
      GZ = QZ(10297);

    function pZ(ZZ, fZ) {
      let QZ = [...ZZ];
      for (let aZ = 0; aZ < fZ; aZ++) QZ = QZ.map((ZZ => {
        let [fZ, QZ, aZ, sZ, GZ, pZ] = ZZ;
        return [aZ, QZ, 8 - sZ, pZ, GZ, 8 - fZ]
      }));
      return QZ
    }

    function yZ(ZZ) {
      return (0, aZ.b)(ZZ.map((ZZ => {
        let [fZ, QZ, aZ, sZ, GZ, pZ] = ZZ;
        return [
          [fZ, QZ, aZ],
          [sZ, GZ, pZ]
        ]
      })))
    }

    function rZ() {
      for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
      return [0, 1, 2, 3].map((ZZ => yZ(pZ(fZ, ZZ))))
    }

    function NZ(ZZ) {
      return ZZ.map((ZZ => {
        let [fZ, QZ, aZ, sZ, GZ, pZ] = ZZ;
        return [fZ, 8 - GZ, aZ, sZ, 8 - QZ, pZ]
      }))
    }
    const gZ = [0, 0, 0, 8, 4, 8],
      IZ = [0, 4, 0, 8, 8, 4],
      CZ = [gZ, IZ],
      KZ = NZ(CZ),
      vZ = {
        bot: rZ(...CZ),
        top: rZ(...KZ)
      };

    function uZ(ZZ) {
      return Object.fromEntries(sZ.l.map((fZ => [fZ, ZZ(fZ)])))
    }
    const qZ = {
        innerLeft: [gZ, IZ, [4, 4, 4, 8, 8, 8]],
        innerRight: [gZ, IZ, [0, 4, 4, 4, 8, 8]],
        outerLeft: [gZ, [4, 4, 0, 8, 8, 4]],
        outerRight: [gZ, [0, 4, 0, 4, 8, 4]]
      },
      zZ = uZ((ZZ => NZ(qZ[ZZ]))),
      hZ = {
        bot: uZ((ZZ => rZ(...qZ[ZZ]))),
        top: uZ((ZZ => rZ(...zZ[ZZ])))
      },
      oZ = rZ([0, 0, 0, 8, 8, 1]),
      nZ = rZ([0, 0, 0, 8, 1, 8]),
      JZ = rZ([0, 0, 0, 8, 6, 8]),
      cZ = rZ([0, 0, 0, 8, 3, 8]),
      bZ = rZ([0, 0, 3, 8, 8, 6]),
      AZ = rZ([0, 0, 0, 8, 8, 2]),
      WZ = rZ([0, 0, 2, 8, 8, 3]),
      SZ = rZ([1, 0, 0, 7, 8, 6]),
      LZ = rZ([0, 0, 0, 8, 8, 2]),
      eZ = rZ([0, 0, 3, 8, 8, 5]),
      MZ = rZ([0, 0, 6, 8, 8, 8]),
      XZ = rZ([3, 0, 3, 5, 8, 5]),
      dZ = [0, 0, 0, 8, 6, 8],
      EZ = rZ(dZ),
      tZ = rZ(dZ, [0, 6, 7, 8, 7, 8]),
      iZ = rZ(dZ, [0, 6, 0, 8, 8, 1]),
      HZ = {
        "Dangling Rope": rZ([3, 0, 3, 5, 8, 5]),
        "Dangling Vine": rZ([2, 0, 2, 6, 8, 6]),
        Vines: oZ,
        Board: oZ,
        "Slime Trail": nZ,
        "Wood Spikes": JZ,
        "Stone Spikes": JZ,
        "Iron Spikes": JZ,
        "Gold Spikes": JZ,
        "Diamond Spikes": JZ,
        "Kill Spikes": JZ,
        "Landing Pad": cZ,
        "Weak Jump Pad": cZ,
        "Jump Pad": cZ,
        "Strong Jump Pad": cZ,
        "Super Jump Pad": cZ,
        "Slicing Board": rZ([1, 0, 1, 7, 2, 7]),
        Football: rZ([2, 0, 2, 6, 4, 6]),
        "Coloured Wheel": rZ([0, 0, 3, 8, 8, 5]),
        Lantern: rZ([1, 0, 1, 7, 8, 7])
      };

    function PZ(ZZ, fZ) {
      var QZ, aZ, sZ, pZ;
      let yZ = HZ[ZZ.meta.rootName];
      const rZ = null !== (QZ = null !== (aZ = ZZ.blockModel) && void 0 !== aZ ? aZ : fZ.blockModel) && void 0 !== QZ ? QZ : "";
      "noticeboard_standing_leg" === rZ ? yZ = XZ : rZ.startsWith("noticeboard_standing") ? yZ = eZ : rZ.startsWith("noticeboard_wall") ? yZ = MZ : ZZ.meta.rootName.endsWith(" Directional Arrow") ? yZ = nZ : ZZ.meta.rootName.endsWith(" Ladder") ? yZ = LZ : ZZ.meta.rootName.endsWith(" Strongbed Head") ? yZ = iZ : ZZ.meta.rootName.endsWith(" Strongbed") ? yZ = tZ : / Bed(?: Head)?$/.test(ZZ.meta.rootName) ? yZ = EZ : /^_(Sheep|Cow|Pig|Horse|Wolf|Deer|Wildcat|Camel) Painting /.test(rZ) ? yZ = oZ : / Banner(?: Flag)?(?: Hanging)?$/.test(rZ) ? yZ = rZ.endsWith(" Flag Hanging") ? WZ : rZ.endsWith(" Hanging") ? AZ : bZ : "lantern_wall" === rZ && (yZ = SZ);
      const NZ = GZ.l.includes(ZZ.meta.rootName) ? 2 : 0;
      return null === (sZ = yZ) || void 0 === sZ ? void 0 : sZ[((null !== (pZ = ZZ.meta.rot) && void 0 !== pZ ? pZ : 1) - 1 + NZ) % 4]
    }
  },
  10310: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ,
      f: () => GZ,
      g: () => pZ,
      k: () => yZ,
      l: () => sZ
    });
    let aZ = function(ZZ) {
      return ZZ[ZZ.bot = 0] = "bot", ZZ[ZZ.top = 1] = "top", ZZ[ZZ.side = 2] = "side", ZZ
    }({});
    const sZ = ["innerLeft", "innerRight", "outerLeft", "outerRight"];
    class GZ {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ) {
        this.rootName = ZZ, this.rootId = fZ, this.metaStr = QZ, this.rot = aZ, this.open = sZ, this.halfblockPlacement = GZ, this.ZZ = pZ, this.treeBase = yZ, this.treeCanopy = rZ, this.books = NZ, this.freshlyGrown = gZ, this.roots = IZ, this.lava = CZ, this.top = KZ, this.grassRoots = vZ, this.breaking = uZ, this.flashing = qZ, this.stairsCorner = zZ, this.charging = hZ, this.direction = oZ, this.requiresAmmo = nZ, this.woodType = JZ, this.caughtMobType = cZ
      }
    }
    new Set(["metaStr", "rot", "halfblockPlacement", "stairsCorner"]);

    function pZ(ZZ, fZ) {
      fZ.meta = yZ(fZ.name, fZ.id, (fZ => ZZ[fZ].id), fZ.rootMetaDesc)
    }

    function yZ(ZZ, fZ, QZ, pZ) {
      const yZ = null !== pZ && void 0 !== pZ ? pZ : ZZ;
      if (yZ.split("|").length > 1 || yZ.startsWith("Caught Mob")) {
        var rZ;
        const ZZ = yZ.split("|")[0],
          fZ = yZ.split("|").slice(1).join("|"),
          pZ = fZ.includes("rot") ? parseInt(fZ.split("rot")[1][0]) : null;
        let NZ = !!fZ.includes("open") || null;
        fZ.includes("closed") && (NZ = !1);
        let gZ = fZ.includes("bot") ? aZ.bot : null;
        fZ.includes("top") ? gZ = aZ.top : fZ.includes("side") && (gZ = aZ.side);
        const IZ = !!fZ.includes("Growing") || null,
          CZ = !!fZ.includes("TreeBase") || null,
          KZ = !!fZ.includes("TreeCanopy") || null,
          vZ = fZ.includes("books") ? parseInt(fZ.split("books")[1][0]) : null,
          uZ = !!fZ.includes("FreshlyGrown") || null,
          qZ = !(!fZ.includes("Roots") || fZ.includes("GrassRoots")) || null,
          zZ = !!fZ.includes("Lava") || null,
          hZ = !("Top" !== fZ && !fZ.includes("|Top") && !fZ.startsWith("Top|")) || null,
          oZ = !!fZ.includes("GrassRoots") || null,
          nZ = !!fZ.includes("Breaking") || null,
          JZ = !!fZ.includes("Flashing") || null,
          cZ = null !== (rZ = sZ.find((ZZ => fZ.endsWith(`|${ZZ}`)))) && void 0 !== rZ ? rZ : null,
          bZ = fZ.includes("charging") ? parseInt(fZ.split("charging")[1][0]) : null,
          AZ = fZ.includes("dir") ? parseInt(fZ.split("dir")[1][0]) : null,
          WZ = !!fZ.includes("RequiresAmmo") || null,
          SZ = CZ ? fZ.split("|")[1] : null,
          LZ = yZ.startsWith("Caught Mob") ? yZ.split(" ")[2].replaceAll("_", " ") : null;
        return Object.freeze(new GZ(ZZ, QZ(ZZ), fZ, pZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ, SZ, LZ))
      }
      return Object.freeze(new GZ(ZZ, fZ, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
    }
  },
  10337: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return "string" === typeof ZZ ? ZZ : ZZ.animTextures[0]
    }
    QZ.d(fZ, {
      c: () => sZ,
      d: () => GZ,
      e: () => aZ,
      i: () => yZ,
      j: () => pZ
    });
    class sZ {
      constructor(ZZ) {
        Object.assign(this, ZZ)
      }
    }
    class GZ {
      constructor(ZZ) {
        Object.assign(this, ZZ)
      }
    }
    const pZ = [{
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
      yZ = 55 == QZ.j ? ["ttb", "displayName", "harvestLevel", "stoodOnSpeedMultiplier", "specialToolDrop", "specialToolBonusDrops", "drops", "onMinedAura", "description", "altActionable", "eatHealAmt", "eatShieldAmt", "afterEatenItem", "minChargeStateToUse", "damage", "attackRange", "attackCooldownMs", "abilityCooldownMs", "dashImpulse", "knockbackHorizontalScalar", "knockbackVerticalScalar", "comboInfo", "velocityMultiplier", "fishingRodInfo", "secondaryDamage", "absorbThrowable", "armourReduction", "knockbackReduction", "CrosshairText", "gunStats", "showInCreativeInven", "bridgeLength", "fireInterval"] : null
  },
  10271: (ZZ, fZ) => {
    fZ.b = function(ZZ) {
      for (var fZ = [], QZ = 0; QZ < ZZ.length; QZ++) {
        var aZ = ZZ[QZ];
        if (2 !== aZ.length || 3 !== aZ[0].length || 3 !== aZ[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
        for (var sZ = 0; sZ < 3; sZ++) {
          var GZ = aZ[0][sZ],
            pZ = aZ[1][sZ];
          if (!Number.isInteger(GZ) || !Number.isInteger(pZ) || GZ < 0 || pZ > 8 || GZ >= pZ) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
          fZ[6 * QZ + sZ] = GZ / 8, fZ[6 * QZ + sZ + 3] = pZ / 8
        }
      }
      return fZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);