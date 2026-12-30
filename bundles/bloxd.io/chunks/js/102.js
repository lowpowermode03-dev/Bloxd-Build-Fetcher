export const id = 102;
export const ids = [102];
export const modules = {
  10537: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => Lm,
      F: () => bm,
      e: () => dm,
      g: () => xm,
      i: () => lm,
      l: () => Pm,
      m: () => Im,
      p: () => Bm,
      t: () => Dm,
      u: () => Am,
      v: () => am,
      y: () => Rm,
      z: () => km
    });
    const dm = 56 == Um.j ? ["Conveyor Belt", "Splitter", "Sorting Gate", "Belt Loader", "Fast Belt", "Belt Lift", "Belt Drop", "Belt Tunnel", "Express Belt", "Fast Loader"] : null,
      xm = .002,
      Am = 2,
      Dm = 3,
      Bm = .5,
      Pm = 200;

    function Lm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xm;
      return Math.max(0, Math.min((Um - mm) * dm, Hm))
    }

    function Fm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xm;
      const Am = [];
      let Dm = Hm;
      for (const xm of mm) {
        const mm = Lm(xm.at, Dm, Um, dm);
        Am.push(mm), Dm = mm - Bm
      }
      return Am
    }

    function hm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm;
      return 0 === mm.length ? 1 / 0 : mm[0].at + Hm / Um
    }

    function bm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xm,
        Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Dm = Fm(mm, Hm, Um, dm),
        [Bm] = mm.splice(Am, 1);
      return Dm.splice(Am, 1), mm.forEach(((mm, Hm) => {
        mm.at = Um - Dm[Hm] / dm
      })), Bm
    }

    function am(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xm;
      for (let xm = hm(mm, Hm, dm); xm <= Um; xm = hm(mm, Hm, dm)) {
        const Um = bm(mm, Hm, xm, dm);
        Um.at = xm, mm.push(Um)
      }
    }

    function km(mm, Hm, Um) {
      return {
        name: mm,
        at: Um - Hm / (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xm)
      }
    }

    function Rm(mm, Hm, Um, dm, Am) {
      let Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xm;
      const Bm = Fm(mm, Hm, Am, Dm);
      let Pm = 0;
      mm.forEach(((mm, Hm) => {
        mm.at = Am - Bm[Hm] / Dm, Bm[Hm] > dm && (Pm = Hm + 1)
      })), Um.at = Am - dm / Dm, mm.splice(Pm, 0, Um)
    }
    const lm = "baf2BeltLines",
      Im = "baf2BeltMoves"
  },
  10545: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => am,
      C: () => Dm,
      G: () => pm,
      K: () => Km,
      M: () => sm,
      O: () => Nm,
      Q: () => Lm,
      R: () => lm,
      V: () => Im,
      X: () => Pm,
      b: () => xm,
      c: () => Fm,
      g: () => Am,
      i: () => Mm,
      l: () => Rm,
      m: () => cm,
      q: () => Xm,
      s: () => Qm,
      u: () => qm,
      v: () => bm,
      y: () => hm
    });
    var dm = Um(469);
    const xm = {
        "Belt Lift": 1,
        "Belt Drop": -1
      },
      Am = "Belt Tunnel",
      Dm = 5,
      Bm = "|exit";

    function Pm(mm, Hm) {
      return Hm ? `${Am}|meta|rot${mm}${Bm}` : 1 === mm ? Am : `${Am}|meta|rot${mm}`
    }

    function Lm(mm) {
      return mm.endsWith(Bm) && mm.startsWith(`${Am}|`)
    }
    const Fm = [
        [0, -1],
        [-1, 0],
        [0, 1],
        [1, 0]
      ],
      hm = "Splitter",
      bm = "Sorting Gate",
      am = {
        leftRight: "",
        leftFront: "|leftFront",
        frontRight: "|frontRight"
      },
      km = {
        leftRight: ["right", "left"],
        leftFront: ["left", "front"],
        frontRight: ["front", "right"]
      },
      Rm = "|right";

    function lm(mm) {
      return mm.split("|")[0] !== hm ? null : mm.endsWith(am.leftFront) ? "leftFront" : mm.endsWith(am.frontRight) ? "frontRight" : "leftRight"
    }

    function Im(mm, Hm, Um) {
      return function(mm) {
        const Hm = lm(mm);
        return null === Hm ? [] : km[Hm]
      }(mm).map((mm => "right" === mm ? [Um, -Hm] : "left" === mm ? [-Um, Hm] : [Hm, Um]))
    }

    function Nm(mm) {
      return mm.split("|")[0] === bm && mm.endsWith(Rm)
    }

    function sm(mm, Hm, Um) {
      return Nm(mm) ? [Um, -Hm] : [-Um, Hm]
    }
    const pm = 56 == Um.j ? ["Conveyor Belt", "Fast Belt", "Express Belt"] : null,
      Mm = ["turnLeft", "turnRight"];

    function Km(mm, Hm, Um) {
      return null !== Um ? `${mm}|meta|rot${Hm}|${Um}` : 1 === Hm ? mm : `${mm}|meta|rot${Hm}`
    }
    const Qm = 56 == Um.j ? ["Burner Drill", "Crusher", "Smelter", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Centrifuge", "Synthesizer", "Mob Farm"] : null,
      qm = 192,
      cm = 7 * dm.z,
      Xm = 4 * dm.z
  },
  10502: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm
    });
    const dm = {
      1: [1, 0],
      2: [0, -1],
      3: [-1, 0],
      4: [0, 1]
    }
  },
  10466: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bH,
      f: () => AH,
      i: () => hH,
      k: () => PH,
      m: () => FH,
      q: () => PH,
      s: () => BH,
      w: () => DH
    });
    var dm = Um(10472);
    if (56 == Um.j) var xm = Um(135);
    var Am = Um(10474),
      Dm = Um(10557);
    var Bm = Um(10559);
    const Pm = [12, 14, 16, 18, 20, 22, 24, 26, 28, 30],
      Lm = [32, 34, 36, 38, 40, 42, 44],
      Fm = "Dash Road",
      hm = "Dash Lane Line",
      bm = "Dash Centre Line";

    function am(mm) {
      return `${Fm} ${mm}`
    }

    function km(mm) {
      return `${hm} ${mm}`
    }

    function Rm(mm) {
      return `${bm} ${mm}`
    }

    function lm(mm, Hm, Um) {
      return {
        displayName: mm,
        ttb: 5e11,
        textureInfo: Hm,
        harvestType: "rock",
        drops: null,
        showInCreativeInven: !1,
        soundType: {
          break: "glass",
          place: "glass"
        },
        surfaceVelocity: [0, 0, Um]
      }
    }
    var Im = Um(10568),
      Nm = Um(10576),
      sm = Um(10583),
      pm = Um(10587),
      Mm = Um(10496),
      Km = Um(6785),
      Qm = Um(10589),
      qm = Um(151),
      cm = Um(10554),
      Xm = Um(10508),
      tm = Um(462),
      jm = Um(4708),
      Zm = Um(10487),
      Cm = Um(10526),
      nm = Um(6818);
    if (56 == Um.j) var om = Um(10594);
    const zm = ["Maple", "Pine", "Plum", "Cedar", "Aspen", "Jungle", "Palm", "Pear", "Cherry", "Spectral", "Mango"],
      Jm = zm.map((mm => ({
        wood: mm,
        block: "Maple" === mm ? "Showcase" : `${mm} Item Pedestal`
      })));
    new Set(Jm.map((mm => {
      let {
        block: Hm
      } = mm;
      return Hm
    })));
    const um = ["Red", "Green", "Blue", "Yellow"].map((mm => `${mm} Present`));
    new Set(um);
    const Tm = {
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
      VZ: [14, 8, 11],
      drops: null,
      specialToolDrop: {
        tool: [...qm.$c],
        drops: "Slime Trail"
      }
    };

    function em(mm, Hm) {
      let {
        textureAnimation: Um,
        rotatable: dm = !0
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      return {
        model: dm ? "rotatable" : "CustomModel",
        modelScale: 8,
        blockModel: mm,
        blockModelItem: !0,
        heldItemScale: 4,
        itemTexture: Hm,
        customModelInfo: {
          yOffset: -.5,
          yRotOffset: dm ? Math.PI : void 0,
          textureAnimation: Um
        }
      }
    }

    function Sm() {
      return {
        displayName: {
          translationKey: "item:furnace"
        },
        ttb: 4200,
        harvestType: "rock",
        description: {
          translationKey: "item:furnaceDescription"
        },
        ...em("Furnace", "furnace")
      }
    }
    const rm = (0, dm.b)([
        [
          [0, 0, 0],
          [8, 1, 8]
        ]
      ]),
      gm = [(0, Zm._b)("Maple Stairs", {
        displayName: {
          translationKey: "item:mapleStairs"
        },
        ttb: 1800,
        textureInfo: "planks_maple",
        harvestType: "wood"
      }), (0, Zm._b)("Pine Stairs", {
        displayName: {
          translationKey: "item:pineStairs"
        },
        ttb: 1800,
        textureInfo: "planks_pine",
        harvestType: "wood"
      }), (0, Zm._b)("Plum Stairs", {
        displayName: {
          translationKey: "item:plumStairs"
        },
        ttb: 1800,
        textureInfo: "planks_plum",
        harvestType: "wood"
      }), (0, Zm._b)("Cedar Stairs", {
        displayName: {
          translationKey: "item:cedarStairs"
        },
        ttb: 1800,
        textureInfo: "planks_cedar",
        harvestType: "wood"
      }), (0, Zm._b)("Aspen Stairs", {
        displayName: {
          translationKey: "item:aspenStairs"
        },
        ttb: 1800,
        textureInfo: "planks_aspen",
        harvestType: "wood"
      }), (0, Zm._b)("Jungle Stairs", {
        displayName: {
          translationKey: "item:jungleStairs"
        },
        ttb: 1800,
        textureInfo: "planks_jungle",
        harvestType: "wood"
      }), (0, Zm._b)("Palm Stairs", {
        displayName: {
          translationKey: "item:palmStairs"
        },
        ttb: 1800,
        textureInfo: "planks_palm",
        harvestType: "wood"
      }), (0, Zm._b)("Pear Stairs", {
        displayName: {
          translationKey: "item:pearStairs"
        },
        ttb: 1800,
        textureInfo: "planks_pear",
        harvestType: "wood"
      }), (0, Zm._b)("Cherry Stairs", {
        displayName: {
          translationKey: "item:cherryStairs"
        },
        ttb: 1800,
        textureInfo: "planks_cherry",
        harvestType: "wood"
      }), (0, Zm._b)("Spectral Stairs", {
        displayName: {
          translationKey: "item:spectralStairs"
        },
        ttb: 1800,
        textureInfo: "planks_spectral",
        harvestType: "wood"
      }), (0, Zm._b)("Mango Stairs", {
        displayName: {
          translationKey: "item:mangoStairs"
        },
        ttb: 1800,
        textureInfo: "planks_mango",
        harvestType: "wood"
      }), (0, Zm._b)("Messy Stone Stairs", {
        displayName: {
          translationKey: "item:messyStoneStairs"
        },
        ttb: 1800,
        textureInfo: "messy_stone",
        harvestType: "rock"
      }), (0, Zm._b)("Stone Stairs", {
        displayName: {
          translationKey: "item:stoneStairs"
        },
        ttb: 1800,
        textureInfo: "stone",
        harvestType: "rock"
      }), (0, Zm._b)("Smooth Stone Stairs", {
        displayName: {
          translationKey: "item:smoothStoneStairs"
        },
        ttb: 1800,
        textureInfo: "smooth_stone",
        harvestType: "rock"
      }), (0, Zm._b)("Engraved Stone Stairs", {
        displayName: {
          translationKey: "item:engravedStoneStairs"
        },
        ttb: 1800,
        textureInfo: "stonebrick_carved",
        harvestType: "rock"
      }), (0, Zm._b)("Stone Bricks Stairs", {
        displayName: {
          translationKey: "item:stoneBricksStairs"
        },
        ttb: 1800,
        textureInfo: "stonebrick",
        harvestType: "rock"
      }), (0, Zm._b)("Mossy Stone Stairs", {
        displayName: {
          translationKey: "item:mossyStoneStairs"
        },
        ttb: 1800,
        textureInfo: "mossy_cobblestone",
        harvestType: "rock"
      }), (0, Zm._b)("Mossy Stone Bricks Stairs", {
        displayName: {
          translationKey: "item:mossyStoneBricksStairs"
        },
        ttb: 1800,
        textureInfo: "stonebrick_mossy",
        harvestType: "rock"
      }), (0, Zm._b)("Andesite Stairs", {
        displayName: {
          translationKey: "item:andesiteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_andesite",
        harvestType: "rock"
      }), (0, Zm._b)("Smooth Andesite Stairs", {
        displayName: {
          translationKey: "item:smoothAndesiteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_andesite_smooth",
        harvestType: "rock"
      }), (0, Zm._b)("Engraved Andesite Stairs", {
        displayName: {
          translationKey: "item:engravedAndesiteStairs"
        },
        ttb: 1800,
        textureInfo: "engraved_andesite",
        harvestType: "rock"
      }), (0, Zm._b)("Andesite Bricks Stairs", {
        displayName: {
          translationKey: "item:andesiteBricksStairs"
        },
        ttb: 1800,
        textureInfo: "andesite_brick",
        harvestType: "rock"
      }), (0, Zm._b)("Diorite Stairs", {
        displayName: {
          translationKey: "item:dioriteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_diorite",
        harvestType: "rock"
      }), (0, Zm._b)("Smooth Diorite Stairs", {
        displayName: {
          translationKey: "item:smoothDioriteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_diorite_smooth",
        harvestType: "rock"
      }), (0, Zm._b)("Engraved Diorite Stairs", {
        displayName: {
          translationKey: "item:engravedDioriteStairs"
        },
        ttb: 1800,
        textureInfo: "engraved_diorite",
        harvestType: "rock"
      }), (0, Zm._b)("Diorite Bricks Stairs", {
        displayName: {
          translationKey: "item:dioriteBricksStairs"
        },
        ttb: 1800,
        textureInfo: "diorite_brick",
        harvestType: "rock"
      }), (0, Zm._b)("Granite Stairs", {
        displayName: {
          translationKey: "item:graniteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_granite",
        harvestType: "rock"
      }), (0, Zm._b)("Smooth Granite Stairs", {
        displayName: {
          translationKey: "item:smoothGraniteStairs"
        },
        ttb: 1800,
        textureInfo: "stone_granite_smooth",
        harvestType: "rock"
      }), (0, Zm._b)("Engraved Granite Stairs", {
        displayName: {
          translationKey: "item:engravedGraniteStairs"
        },
        ttb: 1800,
        textureInfo: "engraved_granite",
        harvestType: "rock"
      }), (0, Zm._b)("Granite Bricks Stairs", {
        displayName: {
          translationKey: "item:graniteBricksStairs"
        },
        ttb: 1800,
        textureInfo: "granite_brick",
        harvestType: "rock"
      }), (0, Zm._b)("Sandstone Stairs", {
        displayName: {
          translationKey: "item:sandstoneStairs"
        },
        ttb: 960,
        textureInfo: "sandstone_normal",
        harvestType: "rock"
      }), (0, Zm._b)("Smooth Sandstone Stairs", {
        displayName: {
          translationKey: "item:smoothSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "sandstone_top",
        harvestType: "rock"
      }), (0, Zm._b)("Engraved Sandstone Stairs", {
        displayName: {
          translationKey: "item:engravedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "chiseled_sandstone",
        harvestType: "rock"
      }), (0, Zm._b)("Marked Sandstone Stairs", {
        displayName: {
          translationKey: "item:markedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "cut_sandstone",
        harvestType: "rock"
      }), (0, Zm._b)("Sandstone Bricks Stairs", {
        displayName: {
          translationKey: "item:sandstoneBricksStairs"
        },
        ttb: 960,
        textureInfo: "sandstone_brick",
        harvestType: "rock"
      }), (0, Zm._b)("Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:redSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "red_sandstone",
        harvestType: "rock"
      }), (0, Zm._b)("Smooth Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:smoothRedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "red_sandstone_top",
        harvestType: "rock"
      }), (0, Zm._b)("Engraved Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:engravedRedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "chiseled_red_sandstone",
        harvestType: "rock"
      }), (0, Zm._b)("Marked Red Sandstone Stairs", {
        displayName: {
          translationKey: "item:markedRedSandstoneStairs"
        },
        ttb: 960,
        textureInfo: "cut_red_sandstone",
        harvestType: "rock"
      }), (0, Zm._b)("Red Sandstone Bricks Stairs", {
        displayName: {
          translationKey: "item:redSandstoneBricksStairs"
        },
        ttb: 960,
        textureInfo: "red_sandstone_brick",
        harvestType: "rock"
      }), (0, Zm._b)("Bricks Stairs", {
        displayName: {
          translationKey: "item:bricksStairs"
        },
        ttb: 2400,
        textureInfo: "brick",
        harvestType: "rock"
      }), (0, Zm._b)("Ice Bricks Stairs", {
        displayName: {
          translationKey: "item:iceBricksStairs"
        },
        ttb: 1800,
        textureInfo: "ice_brick",
        harvestType: "rock",
        harvestLevel: 0,
        stoodOnSpeedMultiplier: 1.4
      }), ...(0, Zm.k)("Concrete", (mm => ({
        displayName: {
          translationKey: `item:${(0,qm.fd)(mm)}ConcreteStairs`
        },
        ttb: 2160,
        textureInfo: `${(0,qm.gd)(mm)}_concrete`,
        harvestType: "rock"
      }))), ...(0, Zm.k)("Chalk", (mm => {
        const Hm = {
          colour: `$t(colour:${(0,qm.gd)(mm)})`
        };
        return {
          displayName: {
            translationKey: "item:colouredChalkStairs",
            params: Hm
          },
          description: {
            translationKey: "item:colouredChalkStairsDescription",
            params: Hm
          },
          ttb: 850,
          textureInfo: `chalk_${(0,qm.gd)(mm)}`,
          harvestType: "rock"
        }
      })), ...(0, Zm.k)("Chalk Bricks", (mm => {
        const Hm = {
          colour: `$t(colour:${(0,qm.gd)(mm)})`
        };
        return {
          displayName: {
            translationKey: "item:colouredChalkBricksStairs",
            params: Hm
          },
          description: {
            translationKey: "item:colouredChalkBricksStairsDescription",
            params: Hm
          },
          ttb: 850,
          textureInfo: `chalk_bricks_${(0,qm.gd)(mm)}`,
          harvestType: "rock"
        }
      }))],
      ym = {
        displayName: {
          translationKey: "item:chest"
        },
        ttb: 3e3,
        harvestType: "wood"
      },
      Em = {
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
      Vm = {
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
    let Wm = {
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
          "Golem Pickaxe": cm.k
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
          "Golem Pickaxe": cm.k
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
          "Golem Pickaxe": cm.k
        },
        harvestLevel: 3,
        onMinedAura: 30,
        VZ: [4, 4, 0]
      },
      "Lapis Lazuli Ore": {
        displayName: {
          translationKey: "item:lapisLazuliOre"
        },
        ttb: 4200,
        textureInfo: "lapis_ore",
        harvestType: "rock",
        harvestLevel: 3,
        VZ: [0, 0, 2]
      },
      "Emerald Ore": {
        displayName: {
          translationKey: "item:emeraldOre"
        },
        ttb: 4500,
        textureInfo: "emerald_ore",
        harvestType: "rock",
        harvestLevel: 3,
        VZ: [1, 3, 1]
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
          "Golem Pickaxe": cm.k
        },
        description: {
          translationKey: "item:diamondOreDescription"
        },
        onMinedAura: 40,
        VZ: [2, 5, 5]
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
        VZ: [14, 10, 4]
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
      ...Em,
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
        VZ: [14, 14, 14]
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
        textureInfo: (0, Bm.y)(),
        zb: !0,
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
        VZ: [5, 14, 14]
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
        VZ: [15, 15, 13]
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
      ...(0, Zm.Ab)("Furnace", {
        ...Sm(),
        rootMetaDesc: "Furnace|meta|rot1"
      }),
      ...(0, Zm.Ab)("Workbench", {
        displayName: {
          translationKey: "item:workbench"
        },
        ttb: 3e3,
        harvestType: "wood",
        rootMetaDesc: "Workbench|meta|rot1",
        description: {
          translationKey: "item:workbenchDescription"
        },
        ...em("Workbench", "workbench")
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
      ...(0, Zm.Cb)("Chest", {
        ...ym,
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
      ...(0, Zm.Ab)("Maple Ladder", {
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
      ...(0, Zm.Ab)("Vines", {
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
      ...(0, Zm.Ab)("Iron Ladder", {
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
        ...em("Artisan Bench", "artisan_bench", {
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
      ...(0, Zm.tb)("Wheat", {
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
      ...(0, Zm.Ab)("White Bed", {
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
      ...(0, Zm.Ab)("_White Bed Head", {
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
      ...(0, Zm.Ab)("Orange Bed", {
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
      ...(0, Zm.Ab)("_Orange Bed Head", {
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
      ...(0, Zm.Ab)("Magenta Bed", {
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
      ...(0, Zm.Ab)("_Magenta Bed Head", {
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
      ...(0, Zm.Ab)("Light Blue Bed", {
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
      ...(0, Zm.Ab)("_Light Blue Bed Head", {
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
      ...(0, Zm.Ab)("Yellow Bed", {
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
      ...(0, Zm.Ab)("_Yellow Bed Head", {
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
      ...(0, Zm.Ab)("Lime Bed", {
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
      ...(0, Zm.Ab)("_Lime Bed Head", {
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
      ...(0, Zm.Ab)("Pink Bed", {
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
      ...(0, Zm.Ab)("_Pink Bed Head", {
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
      ...(0, Zm.Ab)("Gray Bed", {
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
      ...(0, Zm.Ab)("_Gray Bed Head", {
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
      ...(0, Zm.Ab)("Light Gray Bed", {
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
      ...(0, Zm.Ab)("_Light Gray Bed Head", {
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
      ...(0, Zm.Ab)("Cyan Bed", {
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
      ...(0, Zm.Ab)("_Cyan Bed Head", {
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
      ...(0, Zm.Ab)("Purple Bed", {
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
      ...(0, Zm.Ab)("_Purple Bed Head", {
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
      ...(0, Zm.Ab)("Blue Bed", {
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
      ...(0, Zm.Ab)("_Blue Bed Head", {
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
      ...(0, Zm.Ab)("Brown Bed", {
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
      ...(0, Zm.Ab)("_Brown Bed Head", {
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
      ...(0, Zm.Ab)("Green Bed", {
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
      ...(0, Zm.Ab)("_Green Bed Head", {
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
      ...(0, Zm.Ab)("Red Bed", {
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
      ...(0, Zm.Ab)("_Red Bed Head", {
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
      ...(0, Zm.Ab)("Black Bed", {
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
      ...(0, Zm.Ab)("_Black Bed Head", {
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
          "Golem Pickaxe": cm.k
        },
        description: {
          translationKey: "item:moonstoneOreDescription"
        },
        onMinedAura: 50,
        VZ: [6, 6, 6]
      },
      ...(0, Zm.Cb)("Moonstone Chest", {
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
        VZ: [9, 3, 1]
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
      ...(0, Zm.Eb)("Fallen Maple Leaves", {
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
      ...(0, Zm.Eb)("Maple Slab", {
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
      ...(0, Zm.Eb)("Pine Slab", {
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
      ...(0, Zm.Eb)("Plum Slab", {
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
      ...(0, Zm.Eb)("Cedar Slab", {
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
      ...(0, Zm.Eb)("Aspen Slab", {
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
      ...(0, Zm.Eb)("Jungle Slab", {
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
      ...(0, Zm.Eb)("Palm Slab", {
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
      ...(0, Zm.Eb)("Dirt Slab", {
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
      ...(0, Zm.Eb)("Grass Slab", {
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
      ...(0, Zm.Eb)("Messy Stone Slab", {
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
      ...(0, Zm.Eb)("Stone Slab", {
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
      ...(0, Zm.Eb)("Smooth Stone Slab", {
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
      ...(0, Zm.Eb)("Engraved Stone Slab", {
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
      ...(0, Zm.Eb)("Stone Bricks Slab", {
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
      ...(0, Zm.Eb)("Mossy Stone Slab", {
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
      ...(0, Zm.Eb)("Mossy Stone Bricks Slab", {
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
      ...(0, Zm.Eb)("Andesite Slab", {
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
      ...(0, Zm.Eb)("Smooth Andesite Slab", {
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
      ...(0, Zm.Eb)("Engraved Andesite Slab", {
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
      ...(0, Zm.Eb)("Andesite Bricks Slab", {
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
      ...(0, Zm.Eb)("Diorite Slab", {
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
      ...(0, Zm.Eb)("Smooth Diorite Slab", {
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
      ...(0, Zm.Eb)("Engraved Diorite Slab", {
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
      ...(0, Zm.Eb)("Diorite Bricks Slab", {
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
      ...(0, Zm.Eb)("Granite Slab", {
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
      ...(0, Zm.Eb)("Smooth Granite Slab", {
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
      ...(0, Zm.Eb)("Engraved Granite Slab", {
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
      ...(0, Zm.Eb)("Granite Bricks Slab", {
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
      ...(0, Zm.Eb)("Sandstone Slab", {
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
      ...(0, Zm.Eb)("Smooth Sandstone Slab", {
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
      ...(0, Zm.Eb)("Engraved Sandstone Slab", {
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
      ...(0, Zm.Eb)("Marked Sandstone Slab", {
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
      ...(0, Zm.Eb)("Sandstone Bricks Slab", {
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
      ...(0, Zm.Eb)("Red Sandstone Slab", {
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
      ...(0, Zm.Eb)("Smooth Red Sandstone Slab", {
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
      ...(0, Zm.Eb)("Engraved Red Sandstone Slab", {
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
      ...(0, Zm.Eb)("Marked Red Sandstone Slab", {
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
      ...(0, Zm.Eb)("Red Sandstone Bricks Slab", {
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
      ...(0, Zm.Eb)("Bricks Slab", {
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
      ...(0, Zm.Eb)("Ice Bricks Slab", {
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
      ...(0, Zm.Eb)("Pear Slab", {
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
      ...(0, Zm.Ab)("Board", {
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
      ...(0, Zm.Ab)("Attached Watermelon Stem", {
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
      ...(0, Zm.Ab)("Attached Pumpkin Stem", {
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
      ...(0, Zm.Cb)("Carved Pumpkin", {
        displayName: {
          translationKey: "item:carvedPumpkin"
        },
        ttb: 1200,
        textureInfo: ["carved_pumpkin", "pumpkin_side", "pumpkin_top"],
        harvestType: "wood",
        rootMetaDesc: "Carved Pumpkin|meta|rot1"
      }),
      ...(0, Zm.Cb)("Jack o'Lantern", {
        displayName: {
          translationKey: "item:jackO'Lantern"
        },
        ttb: 1200,
        textureInfo: ["pumpkin_face_on", "pumpkin_side", "pumpkin_top"],
        harvestType: "wood",
        rootMetaDesc: "Jack o'Lantern|meta|rot1",
        VZ: [14, 10, 4]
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
      ...(0, Zm.Ab)("Attached Melon Stem", {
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
      ...Vm,
      ...(0, Zm.Ab)("Potion Table", {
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
        ...em("Potion Table", "potion_table", {
          textureAnimation: {
            frames: 4,
            animationInterval: 200
          }
        })
      }),
      ...(0, Zm.Ab)("Pine Ladder", {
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
      ...(0, Zm.Ab)("Plum Ladder", {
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
      ...(0, Zm.Ab)("Cedar Ladder", {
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
      ...(0, Zm.Ab)("Aspen Ladder", {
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
      ...(0, Zm.Ab)("Jungle Ladder", {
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
      ...(0, Zm.Ab)("Palm Ladder", {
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
      ...(0, Zm.Ab)("Pear Ladder", {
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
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
        jV: rm,
        blockModel: "carpet_yellow_model",
        modelScale: 10,
        customModelInfo: {
          yOffset: -.4375
        },
        particlesIgnoreBlack: !0
      },
      ...(0, Zm.y)("Bookshelf", {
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
      ...(0, Zm.db)("Mailbox", {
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
      ...(0, Zm.tb)("Rice", {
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
      ...(0, Zm.tb)("Cranberries", {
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
      ...(0, Zm.tb)("Cotton", {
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
      ...(0, Zm.O)(),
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
      ...(0, Zm.Eb)("Fallen Cherry Leaves", {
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
      ...(0, Zm.Eb)("Cherry Slab", {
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
      ...(0, Zm.Ab)("Cherry Ladder", {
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
      ...(0, Zm.tb)("Corn Seeds", {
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
      ...(0, Zm.tb)("Corn Plant", {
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
      ...(0, Zm.Cb)("Loot Chest", {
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
      ...(0, Zm.E)((mm => `${mm} Paintball Explosive`), {
        textureInfo: mm => [`explosive_paint_${(0,qm.gd)(mm)}_side`, `explosive_paint_${(0,qm.gd)(mm)}_top`],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, Zm.E)((mm => `${mm} Quick Paintball Explosive`), {
        textureInfo: mm => `explosive_paint_quick_${(0,qm.gd)(mm)}`,
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, Zm.E)((mm => `${mm} Seeking Paintball Explosive`), {
        textureInfo: mm => `explosive_paint_seeking_${(0,qm.gd)(mm)}`,
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, Zm.E)((mm => `${mm} Sticky Paintball Explosive`), {
        textureInfo: mm => `explosive_paint_sticky_${(0,qm.gd)(mm)}`,
        harvestType: "cuttable",
        ttb: 50
      }),
      ...(0, Zm.Ab)("White Strongbed", {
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
      ...(0, Zm.Ab)("_White Strongbed Head", {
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
      ...(0, Zm.Ab)("Orange Strongbed", {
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
      ...(0, Zm.Ab)("_Orange Strongbed Head", {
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
      ...(0, Zm.Ab)("Magenta Strongbed", {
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
      ...(0, Zm.Ab)("_Magenta Strongbed Head", {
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
      ...(0, Zm.Ab)("Light Blue Strongbed", {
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
      ...(0, Zm.Ab)("_Light Blue Strongbed Head", {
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
      ...(0, Zm.Ab)("Yellow Strongbed", {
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
      ...(0, Zm.Ab)("_Yellow Strongbed Head", {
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
      ...(0, Zm.Ab)("Lime Strongbed", {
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
      ...(0, Zm.Ab)("_Lime Strongbed Head", {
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
      ...(0, Zm.Ab)("Pink Strongbed", {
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
      ...(0, Zm.Ab)("_Pink Strongbed Head", {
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
      ...(0, Zm.Ab)("Gray Strongbed", {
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
      ...(0, Zm.Ab)("_Gray Strongbed Head", {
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
      ...(0, Zm.Ab)("Light Gray Strongbed", {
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
      ...(0, Zm.Ab)("_Light Gray Strongbed Head", {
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
      ...(0, Zm.Ab)("Cyan Strongbed", {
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
      ...(0, Zm.Ab)("_Cyan Strongbed Head", {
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
      ...(0, Zm.Ab)("Purple Strongbed", {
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
      ...(0, Zm.Ab)("_Purple Strongbed Head", {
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
      ...(0, Zm.Ab)("Blue Strongbed", {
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
      ...(0, Zm.Ab)("_Blue Strongbed Head", {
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
      ...(0, Zm.Ab)("Brown Strongbed", {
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
      ...(0, Zm.Ab)("_Brown Strongbed Head", {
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
      ...(0, Zm.Ab)("Green Strongbed", {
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
      ...(0, Zm.Ab)("_Green Strongbed Head", {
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
      ...(0, Zm.Ab)("Red Strongbed", {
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
      ...(0, Zm.Ab)("_Red Strongbed Head", {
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
      ...(0, Zm.Ab)("Black Strongbed", {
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
      ...(0, Zm.Ab)("_Black Strongbed Head", {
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
        zb: !0,
        drops: null,
        harvestType: "rock",
        VZ: [14, 8, 2]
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
      ...(0, Zm.E)((mm => `Spawn Block (${mm})`), {
        displayName: mm => ({
          translationKey: `item:${(0,qm.fd)(mm)}SpawnBlock`
        }),
        ttb: 1500,
        textureInfo: mm => [`${(0,qm.gd)(mm)}_spawn_block_top[rot[1`, `${(0,qm.gd)(mm)}_spawn_block_top[rot[2`, `${(0,qm.gd)(mm)}_spawn_block_top[rot[3`, `${(0,qm.gd)(mm)}_spawn_block_top[rot[4`, `${(0,qm.gd)(mm)}_spawn_block_side`],
        texturePerSide: [4, 4, 2, 4, 4, 4],
        harvestType: "rock",
        rootMetaDesc: mm => `Spawn Block (${mm})|meta|rot1`,
        description: {
          translationKey: "item:spawnBlockDescription"
        }
      }),
      ...(0, Zm.E)((mm => `Spawn Block (${mm})|meta|rot2`), {
        ttb: 1500,
        textureInfo: mm => [`${(0,qm.gd)(mm)}_spawn_block_top[rot[1`, `${(0,qm.gd)(mm)}_spawn_block_top[rot[2`, `${(0,qm.gd)(mm)}_spawn_block_top[rot[3`, `${(0,qm.gd)(mm)}_spawn_block_top[rot[4`, `${(0,qm.gd)(mm)}_spawn_block_side`],
        texturePerSide: [4, 4, 3, 4, 4, 4],
        harvestType: "rock"
      }),
      ...(0, Zm.E)((mm => `Spawn Block (${mm})|meta|rot3`), {
        ttb: 1500,
        textureInfo: mm => [`${(0,qm.gd)(mm)}_spawn_block_top[rot[1`, `${(0,qm.gd)(mm)}_spawn_block_top[rot[2`, `${(0,qm.gd)(mm)}_spawn_block_top[rot[3`, `${(0,qm.gd)(mm)}_spawn_block_top[rot[4`, `${(0,qm.gd)(mm)}_spawn_block_side`],
        texturePerSide: [4, 4, 0, 4, 4, 4],
        harvestType: "rock"
      }),
      ...(0, Zm.E)((mm => `Spawn Block (${mm})|meta|rot4`), {
        ttb: 1500,
        textureInfo: mm => [`${(0,qm.gd)(mm)}_spawn_block_top[rot[1`, `${(0,qm.gd)(mm)}_spawn_block_top[rot[2`, `${(0,qm.gd)(mm)}_spawn_block_top[rot[3`, `${(0,qm.gd)(mm)}_spawn_block_top[rot[4`, `${(0,qm.gd)(mm)}_spawn_block_side`],
        texturePerSide: [4, 4, 1, 4, 4, 4],
        harvestType: "rock"
      }),
      ...(0, Zm.Cb)("Checkpoint Block", {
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
      ...(0, Zm.Cb)("Custom Lobby Block", {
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
      ...(0, Zm.E)((mm => `Generator Spawn Block (${mm})`), {
        displayName: mm => ({
          translationKey: `item:${(0,qm.fd)(mm)}GeneratorSpawnBlock`
        }),
        ttb: 1500,
        textureInfo: mm => [`${(0,qm.gd)(mm)}_gen_spawn_top`, `${(0,qm.gd)(mm)}_gen_spawn_coal`, `${(0,qm.gd)(mm)}_gen_spawn_iron`],
        texturePerSide: [2, 2, 0, 0, 1, 1],
        harvestType: "rock",
        description: {
          translationKey: "item:teamGeneratorSpawnBlockDescription"
        }
      }, ["Red", "Blue", "Lime", "Yellow", "Cyan", "White", "Pink", "Gray"]),
      ...(0, Zm.Cb)("Trader Shop Spawn Block", {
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
      ...(0, Zm.Cb)("Wizard Shop Spawn Block", {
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
      ...(0, Zm.kb)("Pig"),
      ...(0, Zm.kb)("Cow"),
      ...(0, Zm.kb)("Sheep"),
      ...(0, Zm.kb)("Cave Golem"),
      ...(0, Zm.kb)("Draugr Zombie"),
      ...(0, Zm.kb)("Draugr Skeleton"),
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
      ...(0, Zm.kb)("Frost Golem"),
      ...(0, Zm.kb)("Frost Zombie"),
      ...(0, Zm.kb)("Frost Skeleton"),
      "Snowy Messy Stone": {
        displayName: {
          translationKey: "item:snowyMessyStone"
        },
        ttb: 1800,
        textureInfo: "snowy_messy_stone",
        harvestType: "rock"
      },
      ...(0, Zm.Eb)("Snowy Stone Slab", {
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
      ...(0, Zm.kb)("Draugr Knight"),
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
      ...(0, Zm.Eb)("Spectral Slab", {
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
      ...(0, Zm.Ab)("Spectral Ladder", {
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
      ...(0, Zm.Ab)("Wood Enchanting Table", {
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
        VZ: [2, 0, 2]
      }),
      ...(0, Zm.Ab)("Stone Enchanting Table", {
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
        VZ: [4, 0, 4]
      }),
      ...(0, Zm.Ab)("Iron Enchanting Table", {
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
        VZ: [6, 0, 6]
      }),
      ...(0, Zm.Ab)("Gold Enchanting Table", {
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
        VZ: [8, 0, 8]
      }),
      ...(0, Zm.Ab)("Diamond Enchanting Table", {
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
        VZ: [10, 0, 10]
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
      ...(0, Zm.Eb)("Pine Grass Slab", {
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
      ...(0, Zm.kb)("Wolf"),
      ...(0, Zm.kb)("Bear"),
      ...(0, Zm.kb)("Deer"),
      ...(0, Zm.kb)("Stag"),
      ...(0, Zm.Ab)("Bone Antlers", {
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
      ...(0, Zm.Ab)("Gold Antlers", {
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
        VZ: [7, 7, 2]
      }),
      ...(0, Zm.kb)("Gold Watermelon Stag"),
      ...(0, Zm.Ab)("Salvaging Table", {
        displayName: {
          translationKey: "item:salvagingTable"
        },
        ttb: 1200,
        harvestType: "wood",
        rootMetaDesc: "Salvaging Table|meta|rot1",
        description: {
          translationKey: "item:salvagingTableDescription"
        },
        ...em("Salvaging Table", "salvaging_table")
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
      ...(0, Zm.E)((mm => `${mm} Chalk`), {
        displayName: mm => ({
          translationKey: "item:colouredChalk",
          params: {
            colour: `$t(colour:${(0,qm.gd)(mm)})`
          }
        }),
        description: mm => ({
          translationKey: "item:colouredChalkDescription",
          params: {
            colour: `$t(colour:${(0,qm.gd)(mm)})`
          }
        }),
        ttb: 850,
        textureInfo: mm => `chalk_${(0,qm.gd)(mm)}`,
        harvestType: "rock"
      }),
      ...(0, Zm.E)((mm => `${mm} Chalk Bricks`), {
        displayName: mm => ({
          translationKey: "item:colouredChalkBricks",
          params: {
            colour: `$t(colour:${(0,qm.gd)(mm)})`
          }
        }),
        description: mm => ({
          translationKey: "item:colouredChalkBricksDescription",
          params: {
            colour: `$t(colour:${(0,qm.gd)(mm)})`
          }
        }),
        ttb: 850,
        textureInfo: mm => `chalk_bricks_${(0,qm.gd)(mm)}`,
        harvestType: "rock"
      }),
      ...(0, Zm.M)("$colour$ Chalk Slab", "$colour$ Chalk", "chalk_$colour$", "item:colouredChalkSlab", "item:colouredChalkSlabDescription", {
        ttb: 550,
        harvestType: "rock"
      }),
      ...(0, Zm.M)("$colour$ Chalk Bricks Slab", "$colour$ Chalk Bricks", ["chalk_bricks_slab_side_$colour$", "chalk_bricks_$colour$"], "item:colouredChalkBricksSlab", "item:colouredChalkBricksSlabDescription", {
        ttb: 550,
        harvestType: "rock"
      }),
      ...(0, Zm.Ab)("Leaf Bed", {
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
      ...(0, Zm.Ab)("_Leaf Bed Head", {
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
      ...(0, Zm.Eb)("Jungle Grass Slab", {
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
      ...(0, Zm.Eb)("Mango Slab", {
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
      ...(0, Zm.Ab)("Mango Ladder", {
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
      ...(0, Zm.Ab)("Attached Banana Stem", {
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
      ...(0, Zm.kb)("Gorilla"),
      ...(0, Zm.kb)("Wildcat"),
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
      ...(0, Zm.kb)("Draugr Huntress"),
      ...(0, Zm.kb)("Magma Golem"),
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
        VZ: (0, Zm.ub)("Black")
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
        VZ: (0, Zm.ub)("Blue")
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
        VZ: (0, Zm.ub)("Brown")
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
        VZ: (0, Zm.ub)("Cyan")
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
        VZ: (0, Zm.ub)("Gray")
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
        VZ: (0, Zm.ub)("Green")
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
        VZ: (0, Zm.ub)("Grey")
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
        VZ: (0, Zm.ub)("Light Blue")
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
        VZ: (0, Zm.ub)("Light Gray")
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
        VZ: (0, Zm.ub)("Lime")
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
        VZ: (0, Zm.ub)("Magenta")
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
        VZ: (0, Zm.ub)("Orange")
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
        VZ: (0, Zm.ub)("Pink")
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
        VZ: (0, Zm.ub)("Purple")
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
        VZ: (0, Zm.ub)("Red")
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
        VZ: (0, Zm.ub)("White")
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
        VZ: (0, Zm.ub)("Yellow")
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
      ...(0, Zm.kb)("Horse"),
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
      ...(0, Zm.tb)("Tomato Plant", {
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
      ...(0, Zm.tb)("Carrot Plant", {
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
      ...(0, Zm.tb)("Potato Plant", {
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
      ...(0, Zm.tb)("Strawberry Bush", {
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
      ...(0, Zm.tb)("Sugar Cane Plant", {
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
      ...(0, Zm.tb)("Lettuce Plant", {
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
      ...(0, Zm.tb)("Coffee Plant", {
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
      ...(0, Zm.tb)("Cauliflower Plant", {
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
      ...(0, Zm.tb)("Parsnip Plant", {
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
      ...(0, Zm.tb)("Blueberry Bush", {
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
      ...(0, Zm.tb)("Red Cabbage Plant", {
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
      ...(0, Zm.tb)("Beetroot Plant", {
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
      ...(0, Zm.Cb)("Iron Chest", {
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
      ...(0, Zm.u)("White Banner", {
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
      ...(0, Zm.u)("Orange Banner", {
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
      ...(0, Zm.u)("Magenta Banner", {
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
      ...(0, Zm.u)("Light Blue Banner", {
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
      ...(0, Zm.u)("Yellow Banner", {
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
      ...(0, Zm.u)("Lime Banner", {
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
      ...(0, Zm.u)("Pink Banner", {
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
      ...(0, Zm.u)("Gray Banner", {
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
      ...(0, Zm.u)("Light Gray Banner", {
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
      ...(0, Zm.u)("Cyan Banner", {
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
      ...(0, Zm.u)("Purple Banner", {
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
      ...(0, Zm.u)("Blue Banner", {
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
      ...(0, Zm.u)("Brown Banner", {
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
      ...(0, Zm.u)("Green Banner", {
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
      ...(0, Zm.u)("Red Banner", {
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
      ...(0, Zm.u)("Black Banner", {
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
      ...(0, Zm.u)("Draugr Banner", {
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
      ...(0, Zm.kb)("Spirit Golem"),
      ...(0, Zm.kb)("Spirit Wolf"),
      ...(0, Zm.kb)("Spirit Bear"),
      ...(0, Zm.kb)("Spirit Stag"),
      ...(0, Zm.kb)("Spirit Gorilla"),
      "Fertilised Soil": {
        displayName: {
          translationKey: "item:fertilisedSoil"
        },
        ttb: 600,
        textureInfo: "fertilised_soil",
        harvestType: "granule",
        drops: "Tilled Soil"
      },
      ...(0, Zm.jb)("Sheep"),
      ...(0, Zm.jb)("Cow"),
      ...(0, Zm.jb)("Pig"),
      ...(0, Zm.jb)("Horse"),
      ...(0, Zm.jb)("Wolf"),
      ...(0, Zm.jb)("Deer"),
      ...(0, Zm.jb)("Wildcat"),
      "Hollow Crate": {
        displayName: {
          translationKey: "item:hollowCrate"
        },
        ttb: 600,
        textureInfo: "crate",
        harvestType: "wood",
        solid: !1
      },
      ...(0, Zm.kb)("Draugr Warper"),
      ...(0, Zm.wb)("Radar", "_Radar Dish Up", "active_radar", "radar_side_active", "radar_top_active"),
      ...(0, Zm.wb)("Inactive Radar", "_Radar Dish Down", "inactive_radar", "radar_side_inactive", "radar_top_inactive"),
      ...(0, Zm.wb)("Active Radar", "_Radar Dish Up", "active_radar", "radar_side_active", {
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
      ...(0, Zm.Ab)("Gold Trophy", {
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
      ...(0, Zm.Ib)("Magenta"),
      ...(0, Zm.Ib)("Light Gray"),
      ...(0, Zm.Ib)("Red"),
      "INTERNAL_MESH_Gold Trophy": {
        ttb: 2e3,
        harvestType: "rock",
        blockModel: "Gold Trophy",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 1
      },
      ...(0, Zm.kb)("Frost Wraith"),
      ...(0, Zm.kb)("Draugr Reaver"),
      ...(0, Zm.Ib)("White"),
      ...(0, Zm.Ib)("Orange"),
      ...(0, Zm.Ib)("Light Blue"),
      ...(0, Zm.Ib)("Yellow"),
      ...(0, Zm.Ib)("Lime"),
      ...(0, Zm.Ib)("Pink"),
      ...(0, Zm.Ib)("Gray"),
      ...(0, Zm.Ib)("Cyan"),
      ...(0, Zm.Ib)("Purple"),
      ...(0, Zm.Ib)("Blue"),
      ...(0, Zm.Ib)("Brown"),
      ...(0, Zm.Ib)("Green"),
      ...(0, Zm.Ib)("Black"),
      ...(0, Zm.u)("Skull Banner", {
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
      ...(0, Zm.u)("Rainbow Banner", {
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
      ...(0, Zm.Ab)("Wood Trophy", {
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
      ...(0, Zm.Ab)("Stone Trophy", {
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
      ...(0, Zm.Ab)("Iron Trophy", {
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
      ...(0, Zm.Ab)("Diamond Trophy", {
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
      ...(0, Zm.Ab)("Moonstone Trophy", {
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
        VZ: [5, 6, 8]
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
      ...(0, Zm.Ab)("White Directional Arrow", {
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
      ...(0, Zm.Ab)("Orange Directional Arrow", {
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
      ...(0, Zm.Ab)("Magenta Directional Arrow", {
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
      ...(0, Zm.Ab)("Light Blue Directional Arrow", {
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
      ...(0, Zm.Ab)("Yellow Directional Arrow", {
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
      ...(0, Zm.Ab)("Lime Directional Arrow", {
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
      ...(0, Zm.Ab)("Pink Directional Arrow", {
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
      ...(0, Zm.Ab)("Grey Directional Arrow", {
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
      ...(0, Zm.Ab)("Light Grey Directional Arrow", {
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
      ...(0, Zm.Ab)("Cyan Directional Arrow", {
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
      ...(0, Zm.Ab)("Purple Directional Arrow", {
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
      ...(0, Zm.Ab)("Blue Directional Arrow", {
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
      ...(0, Zm.Ab)("Brown Directional Arrow", {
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
      ...(0, Zm.Ab)("Green Directional Arrow", {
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
      ...(0, Zm.Ab)("Red Directional Arrow", {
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
      ...(0, Zm.Ab)("Black Directional Arrow", {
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
      ...(0, Zm.Ab)("Vending Machine", {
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
      ...(0, Zm.Ab)("_Vending Machine Top", {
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
      ...(0, Zm.ob)("Torch", {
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
        VZ: [14, 14, 12]
      }, {
        wallBlockModel: "torch_wall"
      }),
      ...(0, Zm.I)((mm => `${mm} Torch`), {
        ttb: 300,
        harvestType: "cuttable",
        itemTexture: mm => `torch_${(0,qm.gd)(mm)}`,
        solid: !1,
        model: "CustomModel",
        modelScale: 8,
        customModelInfo: () => ({
          yOffset: -.5,
          unlit: !0
        }),
        blockModel: mm => `torch_${(0,qm.gd)(mm)}`,
        blockModelItem: !0,
        heldItemScale: 8,
        unlitStandaloneMesh: !0,
        rootMetaDesc: mm => `${mm} Torch|meta|rot1|bot`,
        VZ: mm => qm.u[mm]
      }, (mm => `torch_wall_${(0,qm.gd)(mm)}`)),
      ...(0, Zm.E)((mm => `${mm} Neon`), {
        ttb: 200,
        harvestType: "granule",
        soundType: {
          break: "glass",
          place: "stone"
        },
        textureInfo: mm => `neon_${(0,qm.gd)(mm)}`,
        unlitStandaloneMesh: !0,
        VZ: mm => qm.u[mm]
      }),
      ...(0, Zm._)(),
      ...(0, Zm.E)((mm => `Invisible ${mm} Light`), {
        ttb: 3e3,
        harvestType: "rock",
        soundType: {
          break: "glass",
          place: "stone"
        },
        textureInfo: "invisible_solid",
        transTex: !0,
        solid: !1,
        VZ: mm => qm.u[mm],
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
        oV: 15,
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
      ...(0, Zm.ob)("Glowing Mushroom", {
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
        VZ: [8, 15, 15]
      }, {
        wallBlockModel: "glowing_mushroom_wall",
        yRotOffset: Math.PI / 2
      }),
      ...(0, Zm.ob)("Crystal", {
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
        VZ: [8, 15, 7],
        drops: null,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Crystal"
        },
        onMinedAura: 50
      }, {
        xRotOffset: -Math.PI / 2
      }),
      ...(0, Zm.Ab)("Slime Trail", {
        ...Tm,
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
      ...(0, Zm.qb)("Pipe", "pipe", {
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
      ...(0, Zm.q)(),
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
      ...(0, Zm.zb)(),
      ...(0, Zm.qb)("Extractor Pipe", "extractor_pipe", {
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
      ...(0, Zm.Kb)(),
      ...(0, Zm.qb)("Wire", "wire", {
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
      ...(0, Zm.W)("Filter Pipe", "filter_pipe", "pz", {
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
      ...(0, Zm.fb)("Merger Pipe", "merger_pipe", "pz", {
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
      ...(0, Zm.kb)("Stalker"),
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
          "Golem Pickaxe": cm.k
        },
        description: {
          translationKey: "item:luniteOreDescription"
        },
        onMinedAura: 40,
        VZ: [10, 3, 12]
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
      ...(0, Zm.ab)(),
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
      ...(0, Zm.kb)("Crone"),
      ...(0, Zm.kb)("Slime"),
      "Slime Trail|meta|rot1|Decaying": {
        ...Tm
      },
      "Slime Trail|meta|rot2|Decaying": {
        ...Tm
      },
      "Slime Trail|meta|rot3|Decaying": {
        ...Tm
      },
      "Slime Trail|meta|rot4|Decaying": {
        ...Tm
      },
      ...(0, Zm.kb)("Iron Guardian"),
      ...(0, Zm.kb)("Gold Guardian"),
      ...(0, Zm.kb)("Diamond Guardian"),
      ...(0, Zm.kb)("Moonstone Guardian"),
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
      ...(0, Zm.Eb)("Dry Grass Slab", {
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
      ...(0, Zm.ob)("Lantern", {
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
        VZ: [15, 15, 13]
      }, {
        wallBlockModel: "lantern_wall",
        yRotOffset: -Math.PI,
        noCeilingVariant: !0
      }),
      ...(0, Zm.Ab)("Lily Pad", {
        rootMetaDesc: "Lily Pad|meta|rot1",
        displayName: {
          translationKey: "item:lilyPad"
        },
        ttb: 300,
        itemTexture: "lily_pad",
        model: "rotatable",
        harvestType: "cuttable",
        solid: !0,
        jV: (0, dm.b)([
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
      ...(0, Zm.kb)("Camel"),
      ...(0, Zm.jb)("Camel", 8),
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
      ...(0, Zm.m)(gm),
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
        zb: !0,
        drops: null,
        harvestType: "rock",
        VZ: [6, 14, 4]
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
      ...(0, Zm.Mb)(gm),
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
      ...(0, Zm.pb)(),
      ...(0, Zm.kb)("Tiki Terror"),
      ...(0, Zm.Ub)(zm),
      ...(0, Zm.Q)(),
      "Pure Coal Ore": {
        displayName: {
          translationKey: "item:pureCoalOre"
        },
        ttb: 27e3,
        textureInfo: "pure_coal_ore",
        harvestType: "rock",
        drops: "Coal",
        hP: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Coal Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": cm.k
        },
        onMinedAura: 45,
        VZ: [6, 6, 6]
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
        hP: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Iron Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": cm.k
        },
        onMinedAura: 135,
        VZ: [6, 6, 6]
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
        hP: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Gold Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": cm.k
        },
        onMinedAura: 270,
        VZ: [6, 6, 0]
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
        hP: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Diamond Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": cm.k
        },
        onMinedAura: 360,
        VZ: [2, 6, 6]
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
        hP: 9,
        specialToolDrop: {
          tool: "Moonstone Pickaxe",
          drops: "Pure Moonstone Ore"
        },
        specialToolBonusDrops: {
          "Golem Pickaxe": cm.k
        },
        onMinedAura: 450,
        VZ: [6, 6, 6]
      },
      ...(0, Zm.Rb)(zm),
      ...(0, Zm.kb)("Iron Goofy Golem"),
      ...(0, Zm.kb)("Gold Goofy Golem"),
      ...(0, Zm.kb)("Diamond Goofy Golem"),
      ...(0, Zm.kb)("Moonstone Goofy Golem"),
      ...(0, Zm.B)(),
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
        VZ: [9, 15, 5]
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
      ...(0, Am.g)(),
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
        VZ: [9, 3, 1]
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
      ...(0, Zm.V)(Cm.n, ym),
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
      ...(0, Zm.Cb)("Trading Terminal", {
        displayName: {
          translationKey: "item:tradingTerminal"
        },
        description: {
          translationKey: "item:tradingTerminalDescription"
        },
        ttb: 3e3,
        textureInfo: [{
          animTextures: [0, 1, 2, 3, 4, 5, 6, 7].map((mm => `trading_terminal_front${mm}`)),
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
        const mm = {};
        for (const {
            wood: Hm,
            block: Um
          }
          of Jm) mm[Um] = {
          displayName: {
            translationKey: `item:${(0,qm.fd)(Um)}`
          },
          ttb: 960,
          harvestType: "wood",
          ..."Maple" === Hm ? {
            showInCreativeInven: !1
          } : {},
          ...em(Um, (0, qm.gd)(Um), {
            rotatable: !1
          })
        };
        return mm
      }(),
      ...(0, Dm.o)(),
      ... function() {
        const mm = {};
        for (const Hm of ["White", "Light Grey", "Light Blue", "Cyan", "Green", "Lime", "Yellow", "Orange", "Magenta", "Red"]) mm[`INTERNAL_MESH_${Hm} Directional Arrow`] = {
          ttb: 400,
          harvestType: "cuttable",
          model: "rotatable",
          solid: !1,
          blockModel: `${Hm} Directional Arrow`,
          blockModelItem: !0,
          twoDBlockItem: !0,
          modelScale: 8,
          customModelInfo: {
            yOffset: -.5
          },
          drops: null
        };
        return mm
      }(),
      ...(0, Bm.u)(),
      ... function() {
        const mm = {};
        for (const Hm of um) mm[Hm] = {
          displayName: {
            translationKey: `item:${(0,qm.fd)(Hm)}`
          },
          textureInfo: `${(0,qm.gd)(Hm)}_top`,
          ttb: 600,
          harvestType: "wood",
          soundType: {
            break: "cloth",
            place: "cloth"
          },
          ...em(Hm, (0, qm.gd)(Hm), {
            rotatable: !1
          })
        };
        return mm
      }(),
      ... function() {
        const mm = {};
        for (const Hm of Pm) mm[am(Hm)] = lm(Fm, "gray_concrete", Hm), mm[km(Hm)] = lm(hm, "white_concrete", Hm);
        for (const Hm of Pm) mm[Rm(Hm)] = lm(bm, "yellow_concrete", Hm);
        for (const Hm of Lm) mm[am(Hm)] = lm(Fm, "gray_concrete", Hm), mm[km(Hm)] = lm(hm, "white_concrete", Hm), mm[Rm(Hm)] = lm(bm, "yellow_concrete", Hm);
        return mm
      }(),
      ...(0, Im.m)(Em)
    };
    Object.assign(Wm, (0, nm.g)(Wm));
    let Om = {
      ...(0, sm.l)(),
      ...(0, Bm.s)(),
      ... function() {
        const mm = {};
        return pm.j.forEach((Hm => {
          mm[Hm] = {
            ...Sm(),
            VZ: [...pm.h]
          }
        })), mm
      }(),
      ...(0, Im.i)(Em),
      ...(0, Nm.v)(Em),
      ...(0, Nm.z)(Vm),
      ...(0, Nm.t)(Em, Vm),
      ...(0, sm.t)(),
      ...(0, sm.e)(),
      ...(0, sm.p)(),
      ...(0, sm.i)(),
      ...(0, Nm.y)(Em, Vm)
    };
    Object.assign(Wm, Om);
    let fm = 1,
      Gm = 0;
    const wm = [],
      Ym = [],
      im = {},
      mH = [],
      HH = [(0, Qm.l)((() => Object.keys(Wm)), (mm => {
        if (fm > 65535) throw new Error(`block ID was ${fm}, which is over 65535 - there is a limit of 65535 block types!`);
        const Hm = Wm[mm];
        if (Hm.id = fm, Wm[fm] = Hm, Hm.name = mm, Hm.stackable = !0, (0, Xm.k)(Wm, Hm), "door" === Wm[Hm.meta.rootName].model) Hm.jV = (0, Zm.R)(Hm.meta.rot, Hm.meta.open, (0, nm.i)(Hm.meta.metaStr));
        else if ("trapdoor" === Wm[Hm.meta.rootName].model) Hm.jV = (0, Zm.Qb)(Hm.meta.rot, Hm.meta.open);
        else {
          const mm = (0, Mm.f)(Hm, Wm[Hm.meta.rootName]);
          mm && (Hm.jV = mm)
        }
        if ("object" === typeof Hm.textureInfo && "animTextures" in Hm.textureInfo) {
          var Um;
          const dm = [];
          Hm.atlasIdx = dm, wm.push({
            blockName: mm,
            animTextures: Hm.textureInfo.animTextures,
            atlasIndices: dm,
            animationInterval: null !== (Um = Hm.textureInfo.animationInterval) && void 0 !== Um ? Um : 200
          })
        } else if (Array.isArray(Hm.textureInfo)) {
          for (const Um of Hm.textureInfo) {
            var dm;
            if ("object" !== typeof Um || !("animTextures" in Um)) continue;
            const Hm = [];
            wm.push({
              blockName: mm,
              animTextures: Um.animTextures,
              atlasIndices: Hm,
              animationInterval: null !== (dm = Um.animationInterval) && void 0 !== dm ? dm : 200
            })
          }
          Ym.push(mm)
        } else Ym.push(mm);
        fm++
      })), (0, Qm.l)((() => wm), (mm => {
        let {
          blockName: Hm,
          animTextures: Um,
          atlasIndices: dm
        } = mm;
        const xm = Um.length;
        if (Math.log(xm) / Math.log(2) % 1 !== 0) throw new Error(`${Hm} has ${xm} animation states, which is not a power of 2`);
        im[Um[0]] ??= Gm++, dm.push(im[Um[0]])
      })), (0, Qm.l)((() => wm), (mm => {
        let {
          animTextures: Hm,
          atlasIndices: Um,
          animationInterval: dm
        } = mm;
        mH[Um[0]] ??= {
          numAnimStates: Hm.length,
          animStartIdx: Gm,
          animationInterval: dm
        };
        for (let Am = 1; Am < Hm.length; Am++) {
          var xm;
          const mm = Hm[Am],
            dm = null !== (xm = im[mm]) && void 0 !== xm ? xm : Gm++;
          im[mm] = dm, Um.push(dm)
        }
      })), (0, Qm.l)((() => Ym), (mm => {
        var Hm;
        const Um = Wm[mm];
        Um.stackable = !0;
        const dm = Wm[Um.meta.rootName],
          xm = null === (Hm = dm.model) || void 0 === Hm ? void 0 : Hm.split("|")[0];
        if (Um.textureInfo && !dm.blockModel && (!xm || "Slab" === xm || "Stairs" === xm || "fence" === xm || "fenceGate" === xm))
          if ("string" === typeof Um.textureInfo) {
            const mm = Um.textureInfo;
            let Hm = im[mm];
            void 0 === Hm && (Hm = Gm++, im[mm] = Hm), Um.atlasIdx = Hm
          } else if (!Array.isArray(Um.textureInfo) || "number" !== typeof Um.textureInfo[0]) {
          const mm = Um.textureInfo;
          Um.atlasIdx = [];
          for (let Hm = 0; Hm < mm.length; Hm++) {
            const dm = mm[Hm],
              xm = "string" === typeof dm ? dm : dm.animTextures[0];
            let Am = im[xm];
            void 0 === Am && (Am = Gm++, im[xm] = Am), Um.atlasIdx.push(Am)
          }
        }
      }))],
      UH = {},
      dH = {},
      xH = [(0, Qm.l)((() => Object.values(Wm)), (mm => {
        for (const Hm of Array.isArray(mm.textureInfo) ? mm.textureInfo : [mm.textureInfo]) "object" === typeof Hm && null !== Hm && "animTextures" in Hm && (0, Km.e)(Hm)
      })), ...HH, (0, Qm.l)((() => Object.keys(Wm)), (mm => {
        var Hm;
        const Um = Wm[mm];
        UH[mm] = null !== (Hm = UH[Um.id]) && void 0 !== Hm ? Hm : new cm.d(Um)
      })), (0, Qm.l)((() => Object.keys(UH)), (mm => {
        const Hm = mm.split("|");
        if ("meta" === Hm[1]) {
          var Um;
          const dm = null !== (Um = dH[Hm[0]]) && void 0 !== Um ? Um : [];
          dm.push(mm), dH[Hm[0]] = dm
        }
      })), {
        Lb: () => 1,
        item: () => {
          ! function() {
            if (UH.Unloaded.id !== bH) throw new Error(`Unloaded's id is ${UH.Unloaded.id}, not UNLOADED_ID (${bH}): "Unloaded" must stay the first block in blockInitInfo`);
            const [mm, Hm] = Object.entries(UH).at(-1);
            if (mm !== Object.keys(aH).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${mm}": ${Hm.id},\nRemember that new blocks must come after existing blocks, at the end of blocksAfterDoubleDoors.`);
            Object.entries(aH).forEach((mm => {
              let [Hm, Um] = mm;
              if (UH[Hm].id !== Um) throw new Error(`${Hm} id is not ${Um}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blocksAfterDoubleDoors`)
            }));
            for (const dm of tm.q) {
              const mm = (0, qm.Ob)(dm);
              if (!UH[mm]) throw new Error(`Missing Mob Spawner Block for mob type ${dm}: please add '...getMobSpawnerBlock("${dm}"),' to the end of blockInitInfo.ts`)
            }
            for (const dm of jm.k) {
              var Um;
              if (null === (Um = jm.h[dm]) || void 0 === Um || !Um.supportsFriendship) continue;
              const mm = (0, qm.Lb)(dm);
              if (!UH[mm]) throw new Error(`Missing Mob Painting Block for mob type ${dm}: please add '...getMobPaintingBlock("${dm}"),' to the end of blockInitInfo`)
            }
          }()
        }
      }],
      AH = new Qm.e(xH, (() => {
        PH = UH, LH = dH, DH = im, BH = mH, Wm = null, Om = null, wm.length = 0, Ym.length = 0
      }), "blockDefinitions");
    let DH = (0, Qm.g)(im, AH),
      BH = (0, Qm.g)(mH, AH),
      PH = (0, Qm.g)(UH, AH),
      LH = (0, Qm.g)(dH, AH);
    const FH = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (mm === om.c) return 0;
        const Um = (0, xm.c)(PH, mm);
        if (Um) return Um.id;
        const dm = (0, xm.c)(PH, mm.split("|")[0]);
        if (dm && mm === dm.rootMetaDesc) return dm.id;
        if (!Hm) throw new Error(`Invalid block name. You sent ${mm}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      },
      hH = mm => 0 === mm ? om.c : PH[mm].name;
    const bH = 1,
      aH = {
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
    (0, Qm.k)() ? (0, Qm.f)(AH) : AH.finish()
  },
  10589: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      f: () => Fm,
      g: () => Pm,
      k: () => Lm,
      l: () => Bm
    });
    const dm = 8,
      xm = 15,
      Am = 100;
    class Dm {
      constructor(mm, Hm, Um) {
        this.steps = mm, this.onDone = Hm, this.markName = Um, this.stepIndex = 0, this.itemIndex = 0, this.itemCount = -1, this.running = !1, this.failure = null, this.isDone = !1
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
      runSlice(mm) {
        if (null !== this.failure) throw this.failure.error;
        return this.isDone || this.running ? this.isDone : this.run(mm)
      }
      run(mm) {
        this.running = !0;
        const Hm = mm === 1 / 0 ? 0 : performance.now(),
          Um = () => mm !== 1 / 0 && performance.now() - Hm >= mm;
        let dm = 0;
        try {
          for (; this.stepIndex < this.steps.length;) {
            const mm = this.steps[this.stepIndex];
            if (this.itemCount < 0) {
              if (dm > 0 && Um()) return !1;
              this.itemCount = mm.Lb()
            }
            for (; this.itemIndex < this.itemCount;)
              if (mm.item(this.itemIndex), this.itemIndex++, dm++, dm % 64 === 0 && Um()) return !1;
            this.stepIndex++, this.itemIndex = 0, this.itemCount = -1
          }
          return this.onDone(), this.isDone = !0, this.mark("done"), !0
        } catch (xm) {
          throw this.failure = {
            error: xm
          }, xm
        } finally {
          this.running = !1
        }
      }
      mark(mm) {
        if (void 0 !== this.markName && "undefined" !== typeof performance && "function" === typeof performance.mark) try {
          performance.mark(`${this.markName}:${mm}`)
        } catch {}
      }
    }

    function Bm(mm, Hm) {
      let Um = [];
      return {
        Lb: () => (Um = mm(), Um.length),
        item: mm => {
          Hm(Um[mm]), mm === Um.length - 1 && (Um = [])
        }
      }
    }

    function Pm(mm, Hm) {
      return new Proxy(mm, {
        get: (mm, Um) => (Hm.finish(), Reflect.get(mm, Um)),
        has: (mm, Um) => (Hm.finish(), Reflect.has(mm, Um)),
        ownKeys: mm => (Hm.finish(), Reflect.ownKeys(mm)),
        getOwnPropertyDescriptor: (mm, Um) => (Hm.finish(), Reflect.getOwnPropertyDescriptor(mm, Um)),
        set: (mm, Um, dm) => (Hm.finish(), Reflect.set(mm, Um, dm)),
        defineProperty: (mm, Um, dm) => (Hm.finish(), Reflect.defineProperty(mm, Um, dm)),
        deleteProperty: (mm, Um) => (Hm.finish(), Reflect.deleteProperty(mm, Um))
      })
    }

    function Lm() {
      return "undefined" !== typeof window && "undefined" !== typeof document
    }

    function Fm(mm) {
      var Hm;
      let {
        sliceMs: Um = dm,
        waitMs: Dm = Am,
        after: Bm
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Pm = globalThis,
        Lm = null !== (Hm = Pm.nativeRequestIdleCallback) && void 0 !== Hm ? Hm : Pm.requestIdleCallback,
        Fm = Hm => {
          const dm = void 0 === Hm || Hm.didTimeout ? Um : Math.min(Hm.timeRemaining(), xm),
            Am = void 0 === Bm || Bm.done ? mm : Bm;
          Am.failed || Am.runSlice(dm) && Am === mm || hm()
        },
        hm = "function" === typeof Lm ? () => {
          Lm.call(globalThis, Fm, {
            timeout: Dm
          })
        } : () => {
          setTimeout((() => {
            Fm()
          }), 0)
        };
      hm()
    }
  },
  10487: (mm, Hm, Um) => {
    Um.d(Hm, {
      Ab: () => ym,
      B: () => AH,
      Cb: () => Om,
      E: () => IH,
      Eb: () => Qm,
      I: () => sH,
      Ib: () => RH,
      Kb: () => im,
      M: () => Im,
      Mb: () => jm,
      O: () => lm,
      Q: () => Wm,
      Qb: () => Km,
      R: () => pm,
      Rb: () => nm,
      Ub: () => Cm,
      V: () => fm,
      Vb: () => bH,
      W: () => Sm,
      Yb: () => aH,
      _: () => pH,
      _b: () => cm,
      ab: () => UH,
      b: () => xH,
      c: () => zm,
      d: () => BH,
      db: () => km,
      e: () => hH,
      fb: () => rm,
      h: () => LH,
      j: () => FH,
      jb: () => wm,
      k: () => Xm,
      kb: () => Gm,
      m: () => tm,
      ob: () => NH,
      pb: () => Vm,
      q: () => HH,
      qb: () => gm,
      tb: () => am,
      u: () => om,
      ub: () => MH,
      wb: () => Ym,
      y: () => Rm,
      zb: () => kH
    });
    var dm = Um(10472),
      xm = Um(10496),
      Am = Um(10500),
      Dm = Um(10517),
      Bm = Um(10522),
      Pm = Um(10526),
      Lm = Um(6818),
      Fm = Um(151),
      hm = Um(10508),
      bm = Um(462);

    function am(mm, Hm, Um, dm) {
      const xm = {
          ...Hm
        },
        Am = {};
      for (let Bm = 0; Bm < Um.length; Bm++) {
        var Dm;
        Object.assign(Am, {
          [`${mm}_stage${Bm+1}`]: Object.assign({
            ...xm
          }, {
            textureInfo: Um[Bm]
          }, null !== (Dm = null === dm || void 0 === dm ? void 0 : dm[Bm + 1]) && void 0 !== Dm ? Dm : {})
        })
      }
      return Am
    }

    function km(mm, Hm) {
      console.assert("meta|rot1|empty" === Hm.rootMetaDesc.split("|").slice(1).join("|"), "mailbox root block .rootMetaDesc must be |meta|rot1|empty");
      const Um = {
        ...Hm
      };
      delete Um.rootMetaDesc;
      const dm = {
          ...Um
        },
        xm = {
          ...Um
        },
        Am = {
          ...Um
        };
      Object.assign(dm, {
        texturePerSide: [0, 1, 1, 1, 1, 1]
      }), Object.assign(xm, {
        texturePerSide: [1, 1, 1, 1, 1, 0]
      }), Object.assign(Am, {
        texturePerSide: [1, 0, 1, 1, 1, 1]
      });
      const Dm = ["mailbox_front_full", "mailbox_side"];
      return {
        [mm]: Hm,
        [`${mm}|meta|rot2|empty`]: {
          ...dm
        },
        [`${mm}|meta|rot3|empty`]: {
          ...xm
        },
        [`${mm}|meta|rot4|empty`]: {
          ...Am
        },
        [`${mm}|meta|rot1|full`]: Object.assign({
          ...Um
        }, {
          textureInfo: Dm
        }),
        [`${mm}|meta|rot2|full`]: Object.assign({
          ...dm
        }, {
          textureInfo: Dm
        }),
        [`${mm}|meta|rot3|full`]: Object.assign({
          ...xm
        }, {
          textureInfo: Dm
        }),
        [`${mm}|meta|rot4|full`]: Object.assign({
          ...Am
        }, {
          textureInfo: Dm
        })
      }
    }

    function Rm(mm, Hm) {
      console.assert("meta|rot1|books6" === Hm.rootMetaDesc.split("|").slice(1).join("|"), "bookshelf root block .rootMetaDesc must be |meta|rot1|books6");
      const Um = {
        ...Hm
      };
      delete Um.rootMetaDesc;
      const dm = {
          ...Um
        },
        xm = {
          ...Um
        },
        Am = {
          ...Um
        },
        Dm = {
          0: ["bookshelf_empty", "planks_maple"],
          1: ["bookshelf_1", "planks_maple"],
          2: ["bookshelf_2", "planks_maple"],
          3: ["bookshelf_3", "planks_maple"],
          4: ["bookshelf_4", "planks_maple"],
          5: ["bookshelf_5", "planks_maple"]
        };
      Object.assign(dm, {
        texturePerSide: [0, 0, 1, 1, 1, 1]
      }), Object.assign(xm, {
        texturePerSide: [1, 1, 1, 1, 0, 0]
      }), Object.assign(Am, {
        texturePerSide: [0, 0, 1, 1, 1, 1]
      });
      const Bm = {
        [mm]: Hm,
        [`${mm}|meta|rot2|books6`]: {
          ...dm
        },
        [`${mm}|meta|rot3|books6`]: {
          ...xm
        },
        [`${mm}|meta|rot4|books6`]: {
          ...Am
        },
        [`Empty ${mm}`]: Object.assign({
          ...Um
        }, {
          textureInfo: Dm[0],
          description: {
            translationKey: "item:emptyBookshelfDescription"
          },
          rootMetaDesc: `Empty ${mm}|meta|rot1|books0`
        }),
        [`Empty ${mm}|meta|rot2|books0`]: Object.assign({
          ...dm
        }, {
          textureInfo: Dm[0]
        }),
        [`Empty ${mm}|meta|rot3|books0`]: Object.assign({
          ...xm
        }, {
          textureInfo: Dm[0]
        }),
        [`Empty ${mm}|meta|rot4|books0`]: Object.assign({
          ...Am
        }, {
          textureInfo: Dm[0]
        })
      };
      for (let Pm = 1; Pm <= 5; Pm++) Object.assign(Bm, {
        [`${mm}|meta|rot1|books${Pm}`]: Object.assign({
          ...Um
        }, {
          textureInfo: Dm[Pm]
        })
      }), Object.assign(Bm, {
        [`${mm}|meta|rot2|books${Pm}`]: Object.assign({
          ...dm
        }, {
          textureInfo: Dm[Pm]
        })
      }), Object.assign(Bm, {
        [`${mm}|meta|rot3|books${Pm}`]: Object.assign({
          ...xm
        }, {
          textureInfo: Dm[Pm]
        })
      }), Object.assign(Bm, {
        [`${mm}|meta|rot4|books${Pm}`]: Object.assign({
          ...Am
        }, {
          textureInfo: Dm[Pm]
        })
      });
      return Bm
    }

    function lm() {
      const mm = {};
      for (const Hm of Fm.tc) {
        const Um = `${Hm.toLowerCase().split(" ").join("_")}_concrete`;
        Object.assign(mm, Qm(`${Hm} Concrete Slab`, {
          displayName: {
            translationKey: `item:${(0,Fm.fd)(Hm)}ConcreteSlab`
          },
          ttb: 1080,
          textureInfo: Um,
          model: "Slab",
          harvestType: "rock",
          slabFullBlock: `${Hm} Concrete`,
          rootMetaDesc: `${Hm} Concrete Slab|meta|rot1|bot`
        }))
      }
      return mm
    }

    function Im(mm, Hm, Um, dm, xm, Am) {
      const Dm = {};
      for (const Bm of Fm.tc) {
        const Pm = mm.replace("$colour$", Bm);
        let Lm;
        Lm = Array.isArray(Um) ? {
          textureInfo: Um.map((mm => mm.replace("$colour$", (0, Fm.gd)(Bm)))),
          texturePerSide: [0, 0, 1, 1, 0, 0]
        } : {
          textureInfo: Um.replace("$colour$", (0, Fm.gd)(Bm))
        }, Object.assign(Dm, Qm(Pm, {
          displayName: {
            translationKey: dm,
            params: {
              colour: `$t(colour:${(0,Fm.gd)(Bm)})`
            }
          },
          description: {
            translationKey: xm,
            params: {
              colour: `$t(colour:${(0,Fm.gd)(Bm)})`
            }
          },
          model: "Slab",
          slabFullBlock: Hm.replace("$colour$", Bm),
          ...Lm,
          rootMetaDesc: `${Pm}|meta|rot1|bot`,
          ...Am
        }))
      }
      return Dm
    }
    const Nm = {
        bot: (0, dm.b)([
          [
            [0, 0, 0],
            [8, 4, 8]
          ]
        ]),
        top: (0, dm.b)([
          [
            [0, 4, 0],
            [8, 8, 8]
          ]
        ]),
        side1: (0, dm.b)([
          [
            [0, 0, 0],
            [8, 8, 4]
          ]
        ]),
        side2: (0, dm.b)([
          [
            [0, 0, 0],
            [4, 8, 8]
          ]
        ]),
        side3: (0, dm.b)([
          [
            [0, 0, 4],
            [8, 8, 8]
          ]
        ]),
        side4: (0, dm.b)([
          [
            [4, 0, 0],
            [8, 8, 8]
          ]
        ])
      },
      sm = [(0, dm.b)([
        [
          [0, 0, 7],
          [8, 8, 8]
        ]
      ]), (0, dm.b)([
        [
          [7, 0, 0],
          [8, 8, 8]
        ]
      ]), (0, dm.b)([
        [
          [0, 0, 0],
          [8, 8, 1]
        ]
      ]), (0, dm.b)([
        [
          [0, 0, 0],
          [1, 8, 8]
        ]
      ])];

    function pm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      return sm[((0, Lm.e)(mm, Hm, Um) - 1 + Number(Hm)) % 4]
    }
    const Mm = (0, dm.b)([
      [
        [0, 7, 0],
        [8, 8, 8]
      ]
    ]);

    function Km(mm, Hm) {
      return Hm ? sm[(mm + 1) % 4] : Mm
    }

    function Qm(mm, Hm) {
      console.assert("meta|rot1|bot" === Hm.rootMetaDesc.split("|").slice(1).join("|"), "slab root block .rootMetaDesc must be |meta|rot1|bot");
      const Um = {
        ...Hm
      };
      return delete Um.rootMetaDesc, {
        [mm]: {
          ...Hm,
          jV: Nm.bot
        },
        [`${mm}|meta|rot1|top`]: {
          ...Um,
          jV: Nm.top
        },
        [`${mm}|meta|rot1|side`]: {
          ...Um,
          jV: Nm.side1
        },
        [`${mm}|meta|rot2|side`]: {
          ...Um,
          jV: Nm.side2
        },
        [`${mm}|meta|rot3|side`]: {
          ...Um,
          jV: Nm.side3
        },
        [`${mm}|meta|rot4|side`]: {
          ...Um,
          jV: Nm.side4
        }
      }
    }

    function qm(mm, Hm) {
      const Um = {
          ...Hm,
          model: "Stairs"
        },
        dm = {};
      for (const Am of ["bot", "top"])
        for (let Hm = 1; Hm <= 4; Hm++) {
          const Dm = xm.j[Am][Hm - 1];
          1 === Hm && "bot" === Am ? dm[mm] = {
            ...Um,
            rootMetaDesc: `${mm}|meta|rot1|bot`,
            jV: Dm
          } : dm[`${mm}|meta|rot${Hm}|${Am}`] = {
            ...Um,
            jV: Dm
          }
        }
      return dm
    }

    function cm(mm, Hm) {
      return {
        name: mm,
        data: Hm
      }
    }

    function Xm(mm, Hm) {
      return Fm.tc.map((Um => cm(`${Um} ${mm} Stairs`, Hm(Um))))
    }

    function tm(mm) {
      const Hm = {};
      for (const {
          name: Um,
          data: dm
        }
        of mm) Object.assign(Hm, qm(Um, dm));
      return Hm
    }

    function jm(mm) {
      const Hm = {};
      for (const {
          name: Um,
          data: dm
        }
        of mm) {
        const mm = {
          ...dm,
          model: "Stairs"
        };
        for (const dm of ["bot", "top"])
          for (const Am of hm.p)
            for (let Dm = 1; Dm <= 4; Dm++) Hm[`${Um}|meta|rot${Dm}|${dm}|${Am}`] = {
              ...mm,
              jV: xm.k[dm][Am][Dm - 1]
            }
      }
      return Hm
    }

    function Zm(mm, Hm) {
      const Um = `_${mm} Top`,
        dm = {};
      for (const xm of [0, Dm.l])
        for (const Am of Dm.i) dm[(0, Dm.o)(mm, Am | xm)] = {
          ...Hm,
          model: "fence",
          jV: Dm.v[Am],
          attachedTop: (0, Dm.o)(Um, Am)
        };
      for (const xm of Dm.i) dm[(0, Dm.o)(Um, xm)] = {
        ...Hm,
        model: "fence",
        jV: Dm.w[xm],
        canBePlacedOver: !0,
        drops: null
      };
      return dm
    }

    function Cm(mm) {
      const Hm = {};
      for (const Um of mm) {
        const mm = `${Um} Fence`;
        Object.assign(Hm, Zm(mm, {
          displayName: {
            translationKey: `item:${(0,Fm.fd)(mm)}`
          },
          ttb: 1800,
          textureInfo: `planks_${Um.toLowerCase()}`,
          itemTexture: `${Um.toLowerCase()}_fence`,
          harvestType: "wood"
        }))
      }
      return Hm
    }

    function nm(mm) {
      const Hm = {};
      for (const Um of mm) {
        const mm = `${Um} Fence Gate`,
          dm = `_${mm} Top`,
          xm = {
            displayName: {
              translationKey: `item:${(0,Fm.fd)(mm)}`
            },
            ttb: 1800,
            textureInfo: `planks_${Um.toLowerCase()}`,
            itemTexture: `${Um.toLowerCase()}_fence_gate`,
            harvestType: "wood",
            model: Bm.e
          };
        for (const {
            rot: Um,
            open: Am
          }
          of Bm.g) Hm[(0, Bm.h)(mm, Um, Am)] = {
          ...xm,
          ...1 !== Um || Am ? {} : {
            rootMetaDesc: `${mm}|meta|rot1|closed`
          },
          jV: (0, Bm.l)(!1, Um, Am),
          attachedTop: (0, Bm.h)(dm, Um, Am)
        };
        for (const {
            rot: Um,
            open: Am
          }
          of Bm.g) Hm[(0, Bm.h)(dm, Um, Am)] = {
          ...xm,
          ...1 !== Um || Am ? {} : {
            rootMetaDesc: `${dm}|meta|rot1|closed`
          },
          jV: (0, Bm.l)(!0, Um, Am),
          canBePlacedOver: !0,
          drops: null
        }
      }
      return Hm
    }

    function om(mm, Hm) {
      console.assert("meta|rot1|bot" === Hm.rootMetaDesc.split("|").slice(1).join("|"), "banner root block .rootMetaDesc must be |meta|rot1|bot");
      const Um = {
        ...Hm
      };
      delete Um.rootMetaDesc;
      const dm = {
          ...Um,
          blockModel: `_${mm} Hanging`
        },
        xm = `_${mm} Flag`,
        Am = {
          ...Hm,
          drops: mm,
          rootMetaDesc: `${xm}|meta|rot1|top`,
          blockModel: `${xm} Hanging`
        },
        Dm = {
          ...Am
        };
      delete Dm.rootMetaDesc;
      const Bm = {
        ...Dm,
        blockModel: xm
      };
      return {
        [mm]: Hm,
        [`${mm}|meta|rot2|bot`]: {
          ...Um
        },
        [`${mm}|meta|rot3|bot`]: {
          ...Um
        },
        [`${mm}|meta|rot4|bot`]: {
          ...Um
        },
        [xm]: Am,
        [`${xm}|meta|rot2|top`]: {
          ...Dm
        },
        [`${xm}|meta|rot3|top`]: {
          ...Dm
        },
        [`${xm}|meta|rot4|top`]: {
          ...Dm
        },
        [`${xm}|meta|rot1|side`]: {
          ...Dm
        },
        [`${xm}|meta|rot2|side`]: {
          ...Dm
        },
        [`${xm}|meta|rot3|side`]: {
          ...Dm
        },
        [`${xm}|meta|rot4|side`]: {
          ...Dm
        },
        [`${xm}|meta|rot1|bot`]: {
          ...Bm
        },
        [`${xm}|meta|rot2|bot`]: {
          ...Bm
        },
        [`${xm}|meta|rot3|bot`]: {
          ...Bm
        },
        [`${xm}|meta|rot4|bot`]: {
          ...Bm
        },
        [`${mm}|meta|rot1|top`]: {
          ...dm
        },
        [`${mm}|meta|rot2|top`]: {
          ...dm
        },
        [`${mm}|meta|rot3|top`]: {
          ...dm
        },
        [`${mm}|meta|rot4|top`]: {
          ...dm
        },
        [`${mm}|meta|rot1|side`]: {
          ...dm
        },
        [`${mm}|meta|rot2|side`]: {
          ...dm
        },
        [`${mm}|meta|rot3|side`]: {
          ...dm
        },
        [`${mm}|meta|rot4|side`]: {
          ...dm
        }
      }
    }
    const zm = ["nx", "ny", "nz", "px", "py", "pz"];

    function Jm(mm, Hm) {
      const [Um, dm] = mm < Hm ? [mm, Hm] : [Hm, mm];
      return `${Um}_${dm}`
    }

    function um(mm) {
      return mm[1]
    }

    function Tm(mm, Hm, Um) {
      return um(Hm) === um(Um) ? `${mm}_straight_${um(Hm)}` : `${mm}_elbow_${Jm(Hm,Um)}`
    }

    function em(mm, Hm, Um, dm, xm) {
      const Am = `meta|${dm}|none`;
      if (xm.rootMetaDesc.split("|").slice(1).join("|") !== Am) throw new Error(`${mm} root hub pipe .rootMetaDesc must be |${Am}, got "${xm.rootMetaDesc}"`);
      if (void 0 !== xm.blockModel) throw new Error(`${mm} root hub pipe data must NOT set blockModel - the builder fills it per-variant`);
      const Dm = mm => {
          const Hm = {
            ...xm,
            blockModel: mm
          };
          return delete Hm.rootMetaDesc, Hm
        },
        Bm = {
          [mm]: {
            ...xm,
            blockModel: `${Hm}_${dm}_${Um}`
          }
        };
      for (const Pm of zm) Pm !== Um && (Bm[`${mm}|meta|${dm}|${Pm}`] = Dm(`${Hm}_${dm}_${Pm}`));
      return Bm
    }

    function Sm(mm, Hm, Um, dm) {
      return em(mm, Hm, Um, "input", dm)
    }

    function rm(mm, Hm, Um, dm) {
      return em(mm, Hm, Um, "output", dm)
    }

    function gm(mm, Hm, Um) {
      console.assert("meta|conn|none" === Um.rootMetaDesc.split("|").slice(1).join("|"), `${mm} root pipe .rootMetaDesc must be |meta|conn|none`), console.assert(void 0 === Um.blockModel, `${mm} root pipe data must NOT set blockModel - the builder fills it per-variant`);
      const dm = mm => {
          const Hm = {
            ...Um,
            blockModel: mm
          };
          return delete Hm.rootMetaDesc, Hm
        },
        xm = {
          [mm]: {
            ...Um,
            blockModel: `${Hm}_isolated`
          }
        };
      for (const Am of zm) xm[`${mm}|meta|conn|${Am}`] = dm(`${Hm}_end_${Am}`);
      for (let Am = 0; Am < zm.length; Am++)
        for (let Um = Am + 1; Um < zm.length; Um++) {
          const [Dm, Bm] = [zm[Am], zm[Um]];
          xm[`${mm}|meta|conn|${Jm(Dm,Bm)}`] = dm(Tm(Hm, Dm, Bm))
        }
      return xm
    }

    function ym(mm, Hm) {
      console.assert("meta|rot1" === Hm.rootMetaDesc.split("|").slice(1).join("|"), `${mm} root block .rootMetaDesc must be |meta|rot1`);
      const Um = {
        ...Hm
      };
      return delete Um.rootMetaDesc, {
        [mm]: Hm,
        [`${mm}|meta|rot2`]: {
          ...Um
        },
        [`${mm}|meta|rot3`]: {
          ...Um
        },
        [`${mm}|meta|rot4`]: {
          ...Um
        }
      }
    }
    const Em = {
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

    function Vm() {
      const mm = {},
        Hm = ["", "Top", "Bottom", "Left", "Right", "Top Left", "Top Right", "Bottom Left", "Bottom Right"];
      for (const Um of ["Standing", "Wall"])
        for (const dm of "Standing" === Um ? [...Hm, "Leg"] : Hm) {
          const Hm = `Noticeboard ${Um}${dm?` ${dm}`:""}`;
          Object.assign(mm, ym(Hm, {
            ...Em,
            displayName: {
              translationKey: `item:${(0,Fm.fd)(Hm)}`
            },
            rootMetaDesc: `${Hm}|meta|rot1`,
            blockModel: (0, Fm.gd)(Hm),
            itemTexture: (0, Fm.gd)(Hm)
          }))
        }
      return mm
    }

    function Wm() {
      const mm = {};
      for (const {
          root: Hm,
          blockModelPrefix: Um
        }
        of Am.l) {
        const dm = {
          ...Em,
          displayName: {
            translationKey: `item:${(0,Fm.fd)(Am.n)}`
          },
          drops: Am.n,
          itemTexture: "noticeboard",
          customModelInfo: {
            yOffset: -.5,
            yRotOffset: Math.PI
          }
        };
        for (let xm = 1; xm <= 4; xm++)
          for (const Dm of Am.d) {
            const Bm = (0, Am.h)(Hm, xm, Dm),
              Pm = `${Um}${Am.s[Dm]}`;
            mm[Bm] = Bm === Hm ? {
              ...dm,
              rootMetaDesc: `${Hm}|meta|rot1`,
              blockModel: Pm
            } : {
              ...dm,
              blockModel: Pm
            }
          }
      }
      return mm
    }

    function Om(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [
        [1, 1, 2, 2, 0, 1],
        [0, 1, 2, 2, 1, 1],
        [1, 1, 2, 2, 1, 0],
        [1, 0, 2, 2, 1, 1]
      ];
      console.assert("meta|rot1" === Hm.rootMetaDesc.split("|").slice(1).join("|"), "threeTexRotBlock root block .rootMetaDesc must be |meta|rot1");
      const dm = {
        ...Hm
      };
      return delete dm.rootMetaDesc, {
        [mm]: {
          ...Hm,
          texturePerSide: Um[0]
        },
        [`${mm}|meta|rot2`]: {
          ...dm,
          texturePerSide: Um[1]
        },
        [`${mm}|meta|rot3`]: {
          ...dm,
          texturePerSide: Um[2]
        },
        [`${mm}|meta|rot4`]: {
          ...dm,
          texturePerSide: Um[3]
        }
      }
    }

    function fm(mm, Hm) {
      const Um = ["chest_double_front_lo", "chest_double_front_hi", "chest_side", "chest_double_top_1_lo", "chest_double_top_1_hi", "chest_double_top_2_lo", "chest_double_top_2_hi", "chest_double_back_lo", "chest_double_back_hi"],
        dm = {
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
        xm = {};
      for (const Am of Pm.g)
        for (let Dm = 1; Dm <= 4; Dm++) xm[(0, Pm.b)(mm, Dm, Am)] = {
          ...Hm,
          textureInfo: Um,
          texturePerSide: dm[Am][Dm - 1]
        };
      return xm
    }

    function Gm(mm) {
      const Hm = (0, Fm.Ob)(mm),
        Um = bm.t.includes(mm) || bm.f.includes(mm) ? "passive" : bm.x.has(mm) ? "hostile" : "neutral";
      return {
        [Hm]: {
          displayName: {
            translationKey: `item:${(0,Fm.fd)(mm)}MobSpawnerBlock`
          },
          description: {
            translationKey: `item:${(0,Fm.fd)(mm)}MobSpawnerBlockDescription`
          },
          itemTexture: `${(0,Fm.gd)(mm)}_spawner_block_icon`,
          ttb: 5e3,
          textureInfo: [`mob_spawner_${Um}_block_side`, "mob_spawner_block_top"],
          texturePerSide: [0, 0, 1, 1, 0, 0],
          transTex: !0,
          harvestType: "rock",
          drops: null,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: Hm
          },
          particlesIgnoreBlack: !0,
          onMinedAura: 75,
          twoDBlockItem: !0
        }
      }
    }

    function wm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
      const Um = (0, Fm.Lb)(mm),
        dm = `${(0,Fm.gd)(mm)}_painting`,
        xm = mm.replaceAll(" ", "_") + " Painting";
      return {
        ...ym(`_${Um} Top Left`, {
          ttb: 240,
          itemTexture: dm,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `_${Um} Top Left|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: Hm,
          blockModel: `_${xm} Top Left`,
          heldItemGlb: xm,
          drops: Um
        }),
        ...ym(`_${Um} Top Right`, {
          ttb: 240,
          itemTexture: dm,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `_${Um} Top Right|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: Hm,
          blockModel: `_${xm} Top Right`,
          heldItemGlb: xm,
          drops: Um
        }),
        ...ym(`${Um}`, {
          ttb: 240,
          itemTexture: dm,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `${Um}|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: Hm,
          blockModel: `_${xm} Bottom Left`,
          heldItemGlb: xm,
          drops: Um
        }),
        ...ym(`_${Um} Bottom Right`, {
          ttb: 240,
          itemTexture: dm,
          model: "rotatable",
          harvestType: "wood",
          rootMetaDesc: `_${Um} Bottom Right|meta|rot1`,
          particlesIgnoreBlack: !0,
          solid: !1,
          modelScale: Hm,
          blockModel: `_${xm} Bottom Right`,
          heldItemGlb: xm,
          drops: Um
        })
      }
    }

    function Ym(mm, Hm, Um, dm, xm) {
      const Am = `_${mm} Back`,
        Dm = `_${mm} Dish`,
        Bm = 3e3,
        Pm = "rock",
        Lm = "Radar";
      return {
        ...Om(mm, {
          displayName: {
            translationKey: `item:${(0,Fm.fd)(mm)}`
          },
          ttb: Bm,
          itemTexture: Um,
          textureInfo: "string" === typeof xm ? [dm, xm, "radar_bottom"] : xm.textureInfo,
          harvestType: Pm,
          drops: Lm,
          twoDBlockItem: !0,
          rootMetaDesc: `${mm}|meta|rot1`
        }, "object" === typeof xm ? xm.texturesPerSide : [
          [0, 0, 1, 2, 0, 0],
          [0, 0, 1, 2, 0, 0],
          [0, 0, 1, 2, 0, 0],
          [0, 0, 1, 2, 0, 0]
        ]),
        ...ym(Am, {
          ttb: Bm,
          textureInfo: [dm, "radar_bottom"],
          texturePerSide: [0, 0, 1, 1, 0, 0],
          harvestType: Pm,
          drops: Lm,
          rootMetaDesc: `${Am}|meta|rot1`
        }),
        ...ym(Dm, {
          ttb: Bm,
          model: "rotatable",
          harvestType: Pm,
          drops: Lm,
          rootMetaDesc: `${Dm}|meta|rot1`,
          particlesIgnoreBlack: !0,
          modelScale: 8,
          customModelInfo: {
            yOffset: -.5
          },
          solid: !1,
          blockModel: Hm
        })
      }
    }

    function im() {
      const mm = "Solar Panel",
        Hm = [mm, "_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"],
        Um = {
          ttb: 2400,
          textureInfo: ["solar_panel_side", "solar_panel_top", "solar_panel_bottom"],
          texturePerSide: [0, 0, 1, 2, 0, 0],
          harvestType: "rock"
        },
        dm = {};
      for (const xm of Hm) {
        const Hm = xm === mm ? {
          displayName: {
            translationKey: "item:solarPanel"
          },
          description: {
            translationKey: "item:solarPanelDescription"
          },
          itemTexture: "solar_panel"
        } : {
          drops: mm
        };
        Object.assign(dm, ym(xm, {
          ...Um,
          rootMetaDesc: `${xm}|meta|rot1`,
          ...Hm
        }))
      }
      return dm
    }

    function mH(mm) {
      const {
        root: Hm,
        cells: Um,
        displayNameKey: dm,
        descriptionKey: xm,
        itemTexture: Am
      } = mm, Dm = {
        ttb: 3600,
        model: "rotatable",
        modelScale: 8,
        harvestType: "rock",
        particlesIgnoreBlack: !0,
        altActionable: !0
      }, Bm = {};
      for (const [Pm, Lm] of Um) {
        const mm = Pm === Hm ? {
          displayName: {
            translationKey: dm
          },
          description: {
            translationKey: xm
          },
          itemTexture: Am
        } : {
          drops: Hm
        };
        Object.assign(Bm, ym(Pm, {
          ...Dm,
          blockModel: Lm,
          rootMetaDesc: `${Pm}|meta|rot1`,
          ...mm
        }))
      }
      return Bm
    }

    function HH() {
      return mH({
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

    function UH() {
      return mH({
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
    const dH = "Cannon",
      xH = [{
        block: dH,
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

    function AH() {
      const mm = {
          ttb: 3600,
          model: "rotatable",
          modelScale: 8,
          harvestType: "rock",
          particlesIgnoreBlack: !0,
          customModelInfo: {
            yOffset: -.5
          }
        },
        Hm = {};
      for (const {
          block: Um,
          blockModel: dm
        }
        of xH) {
        const xm = Um === dH ? {
          displayName: {
            translationKey: "item:cannon"
          },
          blockModelItem: !0,
          heldItemScale: 4
        } : {
          drops: dH
        };
        Object.assign(Hm, ym(Um, {
          ...mm,
          blockModel: dm,
          rootMetaDesc: `${Um}|meta|rot1`,
          ...xm
        }))
      }
      return Hm
    }
    const DH = "Rocket Ship",
      BH = ["southwest", "southeast", "northwest", "northeast"],
      PH = 5,
      LH = PH,
      FH = Array.from({
        length: PH
      }, ((mm, Hm) => Hm + 1)),
      hH = {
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

    function bH(mm, Hm) {
      const Um = mm[0].toUpperCase() + mm.slice(1);
      return `_${DH} ${Um} L${Hm}`
    }

    function aH(mm) {
      return 1 === mm ? DH : `${DH} S${mm}`
    }

    function kH() {
      const mm = {
          ttb: 3600,
          model: "CustomModel",
          modelScale: 8,
          harvestType: "rock",
          particlesIgnoreBlack: !0,
          altActionable: !0
        },
        Hm = Hm => ({
          ...mm,
          blockModel: "rocket_southwest_1",
          displayName: {
            translationKey: 1 === Hm ? "item:rocketShip" : `item:rocketShipS${Hm}`
          },
          description: {
            translationKey: "item:rocketShipDescription"
          },
          itemTexture: "rocket",
          drops: null
        }),
        Um = {
          [DH]: Hm(1)
        };
      for (const dm of BH)
        for (let Hm = 1; Hm <= PH; Hm++) "southwest" === dm && 1 === Hm || (Um[bH(dm, Hm)] = {
          ...mm,
          blockModel: `rocket_${dm}_${Hm}`,
          drops: null
        });
      for (let dm = 2; dm <= LH; dm++) Um[aH(dm)] = {
        ...Hm(dm),
        heldItemGlb: DH
      };
      return Um["INTERNAL_MESH_Rocket Ship Full"] = {
        ttb: 3600,
        harvestType: "rock",
        blockModel: "rocket_full",
        blockModelItem: !0,
        twoDBlockItem: !0,
        modelScale: 8,
        drops: null
      }, Um
    }

    function RH(mm) {
      const Hm = {
        displayName: {
          translationKey: `item:small${mm.replaceAll(" ","")}Pod`
        },
        ttb: 300,
        itemTexture: `small_pod_${(0,Fm.gd)(mm)}_icon`,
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
        [`Small ${mm} Pod`]: {
          ...Hm,
          blockModel: `Small ${mm} Pod`
        },
        [`_Small ${mm} Pod Mid`]: {
          ...Hm,
          blockModel: `_Small ${mm} Pod Mid`
        },
        [`_Small ${mm} Pod Top`]: {
          ...Hm,
          blockModel: `_Small ${mm} Pod Top`
        }
      }
    }

    function lH(mm, Hm) {
      const Um = {};
      for (const dm in mm) {
        const xm = mm[dm];
        Um[dm] = "function" === typeof xm ? xm(Hm) : xm
      }
      return Um
    }

    function IH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fm.tc;
      const dm = {};
      for (const xm of Um) dm[mm(xm)] = lH(Hm, xm);
      return dm
    }

    function NH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      console.assert("meta|rot1|bot" === Hm.rootMetaDesc.split("|").slice(1).join("|"), `${mm} root block .rootMetaDesc must be |meta|rot1|bot`), console.assert("string" === typeof Hm.blockModel, `${mm} root block .blockModel must be a string`);
      const dm = {
        ...Hm
      };
      delete dm.rootMetaDesc;
      const {
        wallBlockModel: xm,
        yRotOffset: Am,
        xRotOffset: Dm,
        noCeilingVariant: Bm
      } = Um, Pm = {
        ...dm,
        ...xm ? {
          blockModel: xm
        } : {},
        model: "rotatable",
        customModelInfo: {
          ...dm.customModelInfo,
          yRotOffset: Math.PI + (null !== Am && void 0 !== Am ? Am : 0),
          ...void 0 !== Dm ? {
            xRotOffset: Dm
          } : {}
        }
      };
      return {
        [mm]: Hm,
        ...Bm ? {} : {
          [`${mm}|meta|rot1|top`]: {
            ...dm
          }
        },
        [`${mm}|meta|rot1|side`]: {
          ...Pm
        },
        [`${mm}|meta|rot2|side`]: {
          ...Pm
        },
        [`${mm}|meta|rot3|side`]: {
          ...Pm
        },
        [`${mm}|meta|rot4|side`]: {
          ...Pm
        }
      }
    }

    function sH(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Fm.tc;
      const xm = {};
      for (const Am of dm) Object.assign(xm, NH(mm(Am), lH(Hm, Am), {
        wallBlockModel: Um(Am)
      }));
      return xm
    }

    function pH() {
      const mm = {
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
          ...mm,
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
          ...mm,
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
          ...mm,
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
          ...mm,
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
          ...mm,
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

    function MH(mm) {
      const Hm = "Grey" === mm ? "Gray" : mm;
      return Fm.u[Hm].map((mm => Math.floor(mm / 2) + 2))
    }
  },
  10480: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm,
      h: () => Fm,
      i: () => hm,
      m: () => am,
      p: () => Im,
      s: () => km,
      u: () => bm
    });
    var dm = Um(10472),
      xm = Um(10487),
      Am = Um(10533),
      Dm = Um(10537),
      Bm = Um(10545);
    const Pm = [1, 1, 0, 2, 1, 1],
      Lm = (0, dm.b)([
        [
          [0, 0, 0],
          [8, 4, 8]
        ]
      ]),
      Fm = 1e3 * Dm.g;

    function hm(mm, Hm) {
      return {
        displayName: {
          translationKey: `item:${mm}`
        },
        description: {
          translationKey: `item:${mm}Description`
        },
        ttb: 600,
        textureInfo: Hm,
        model: "Slab|rotatable",
        customModelInfo: {
          yOffset: -.25
        },
        jV: Lm,
        harvestType: "rock",
        harvestLevel: 0,
        showInCreativeInven: !1
      }
    }

    function bm(mm, Hm) {
      const [Um, dm] = Bm.c[mm - 1];
      return [Um * Hm, 0, dm * Hm]
    }

    function am(mm, Hm, Um, dm) {
      let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Fm;
      const Dm = (0, xm.Cb)(mm, {
        ...hm(Hm, Um),
        rootMetaDesc: `${mm}|meta|rot1`
      }, [dm, dm, dm, dm]);
      for (let xm = 1; xm <= 4; xm++) Dm[1 === xm ? mm : `${mm}|meta|rot${xm}`].surfaceVelocity = bm(xm, Am);
      return Dm
    }

    function km(mm, Hm, Um, dm) {
      let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Fm;
      const Am = {};
      for (const Dm of Bm.i) {
        const Lm = `${Um}_${"turnLeft"===Dm?"turn_left":"turn_right"}`;
        for (let Um = 1; Um <= 4; Um++) Am[(0, Bm.K)(mm, Um, Dm)] = {
          ...hm(Hm, [Lm, ...dm]),
          texturePerSide: Pm,
          surfaceVelocity: bm(Um, xm)
        }
      }
      return Am
    }
    const Rm = Am.r,
      lm = Rm.map((mm => mm.map((mm => 0 === mm ? 7 : 7 === mm ? 0 : mm))));

    function Im(mm, Hm) {
      const Um = mm => ({
          displayName: {
            translationKey: `item:${Hm}`
          },
          description: {
            translationKey: `item:${Hm}Description`
          },
          ttb: 600,
          textureInfo: ["belt_tunnel_mouth", "belt_tunnel_side", ...[1, 2, 3, 4].map((Hm => `${mm}[rot[${Hm}`)), "conveyor_belt_bottom", "belt_tunnel_back"],
          harvestType: "rock",
          harvestLevel: 0,
          showInCreativeInven: !1
        }),
        dm = (0, xm.Cb)(mm, {
          ...Um("belt_tunnel_top"),
          rootMetaDesc: `${mm}|meta|rot1`
        }, Rm);
      return lm.forEach(((Hm, xm) => {
        dm[`${mm}|meta|rot${xm+1}|exit`] = {
          ...Um("belt_tunnel_exit_top"),
          texturePerSide: Hm
        }
      })), dm
    }
  },
  10474: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => bm,
      f: () => hm,
      g: () => Bm,
      h: () => Fm
    });
    var dm = Um(10554),
      xm = Um(10480),
      Am = Um(10533),
      Dm = Um(10537);

    function Bm() {
      return {
        ...bm("Coal Deposit", "coalDeposit", "coal_deposit"),
        ...bm("Iron Deposit", "ironDeposit", "iron_deposit"),
        ...bm("Stone Deposit", "stoneDeposit", "stone_deposit"),
        ...bm("Copper Deposit", "copperDeposit", "copper_deposit"),
        ...bm("Gold Deposit", "goldDeposit", "gold_deposit"),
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
          VZ: [4, 12, 14],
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
        ...(0, Am.z)("Burner Drill", "burnerDrill", "burner_drill", Am.e),
        ...(0, Am.z)("Crusher", "crusher", "crusher"),
        ...(0, Am.z)("Smelter", "smelter", "smelter"),
        ...(0, Am.z)("Generator", "generator", "generator", Am.s),
        ...(0, Am.z)("Press", "press", "press"),
        ...(0, Am.z)("Wire Mill", "wireMill", "wire_mill"),
        ...(0, xm.m)("Conveyor Belt", "conveyorBelt", ["conveyor_belt_top", "conveyor_belt_slab_side", "conveyor_belt_bottom"], xm.d),
        ...(0, xm.m)("Splitter", "splitter", ["splitter_top", "splitter_slab_side", "conveyor_belt_bottom"], xm.d),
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
          VZ: [2, 6, 6],
          showInCreativeInven: !1
        },
        ...(0, Am.z)("Alloy Kiln", "alloyKiln", "alloy_kiln"),
        ...(0, Am.z)("Electric Drill", "electricDrill", "electric_drill", Am.q),
        ...(0, Am.z)("Assembler", "autoBench", "auto_bench"),
        ...(0, xm.m)("Sorting Gate", "sortingGate", ["sorting_gate_top", "sorting_gate_slab_side", "conveyor_belt_bottom"], xm.d),
        ...(0, xm.m)("Belt Loader", "beltLoader", ["belt_loader_top", "conveyor_belt_slab_side", "conveyor_belt_bottom", "belt_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
        ...hm("Storage Silo", "storageSilo", "storage_silo"),
        ...hm("Charge Vault", "chargeVault", "charge_vault"),
        ...Fm("Machine Bench", "machineBench", "machine_bench"),
        ...Fm("Parts Bench", "partsBench", "parts_bench"),
        ...Fm("Tool Bench", "toolBench", "tool_bench"),
        "_Homestead Core Mid": Lm([{
          animTextures: ["homestead_core_mid0", "homestead_core_mid1", "homestead_core_mid2", "homestead_core_mid3"],
          animationInterval: 250
        }], [0, 0, 0, 0, 0, 0], [3, 10, 12]),
        "_Homestead Core Top": Lm(["homestead_core_crown", "homestead_core_cap"], [0, 0, 1, 0, 0, 0], [4, 12, 14]),
        ...(0, Am.C)("Burner Drill", "burnerDrill", "burner_drill", Am.y, Am.e),
        ...(0, Am.C)("Crusher", "crusher", "crusher", Am.y),
        ...(0, Am.C)("Smelter", "smelter", "smelter", Am.y),
        ...(0, Am.C)("Generator", "generator", "generator", Am.y, Am.s),
        ...(0, Am.C)("Press", "press", "press", Am.h),
        ...(0, Am.C)("Wire Mill", "wireMill", "wire_mill", Am.h),
        ...(0, Am.C)("Alloy Kiln", "alloyKiln", "alloy_kiln", Am.y),
        ...(0, Am.C)("Electric Drill", "electricDrill", "electric_drill", Am.h, Am.q),
        ...(0, Am.C)("Assembler", "autoBench", "auto_bench", Am.h),
        ...(0, Am.z)("Tree Cutter", "treeCutter", "tree_cutter", Am.w),
        ...(0, Am.C)("Tree Cutter", "treeCutter", "tree_cutter", Am.y, Am.w),
        ...bm("Voltite Deposit", "voltiteDeposit", "voltite_deposit", [2, 6, 6]),
        ...(0, Am.z)("Volt Engine", "voltEngine", "volt_engine", Am.s),
        ...(0, Am.C)("Volt Engine", "voltEngine", "volt_engine", [2, 6, 8], Am.s),
        ...(0, Am.z)("Deep Drill", "deepDrill", "deep_drill", Am.n),
        ...(0, Am.C)("Deep Drill", "deepDrill", "deep_drill", [6, 4, 2], Am.n),
        ...(0, Am.z)("Shatter Mill", "shatterMill", "shatter_mill"),
        ...(0, Am.C)("Shatter Mill", "shatterMill", "shatter_mill", [6, 4, 2]),
        ...(0, Am.z)("Sky Tap", "skyTap", "sky_tap", Am.u),
        ...(0, Am.C)("Sky Tap", "skyTap", "sky_tap", [4, 6, 8], Am.u),
        ...(0, xm.m)("Fast Belt", "fastBelt", ["fast_belt_top", "fast_belt_slab_side", "conveyor_belt_bottom"], xm.d, 1e3 * Dm.g * Dm.u),
        ...hm("Charging Pad", "chargingPad", "charging_pad"),
        ...(0, Am.z)("Crystal Vat", "crystalVat", "crystal_vat"),
        ...(0, Am.C)("Crystal Vat", "crystalVat", "crystal_vat", [6, 3, 9]),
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
          VZ: [6, 6, 10],
          showInCreativeInven: !1
        },
        ...hm("Forge Hopper", "forgeHopper", "forge_hopper", "machine_side"),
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
          VZ: [8, 6, 10],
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
          VZ: [12, 10, 14],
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
          VZ: [6, 6, 10],
          showInCreativeInven: !1
        },
        ...(0, xm.s)("Conveyor Belt", "conveyorBelt", "conveyor_belt", ["conveyor_belt_slab_side", "conveyor_belt_bottom"]),
        ...(0, xm.s)("Fast Belt", "fastBelt", "fast_belt", ["fast_belt_slab_side", "conveyor_belt_bottom"], 1e3 * Dm.g * Dm.u),
        ...(0, Am.z)("Recycler", "recycler", "recycler"),
        ...(0, Am.C)("Recycler", "recycler", "recycler", [3, 8, 4]),
        ...Pm("Belt Lift", "beltLift", "belt_lift"),
        ...Pm("Belt Drop", "beltDrop", "belt_drop"),
        ...(0, Am.z)("Crop Harvester", "cropHarvester", "crop_harvester", Am.l),
        ...(0, Am.C)("Crop Harvester", "cropHarvester", "crop_harvester", Am.h, Am.l),
        ...(0, xm.p)("Belt Tunnel", "beltTunnel"),
        "Pure Copper Ore": {
          displayName: {
            translationKey: "item:pureCopperOre"
          },
          ttb: 29700,
          textureInfo: "pure_copper_ore",
          harvestType: "rock",
          drops: "Raw Copper",
          hP: 9,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: "Pure Copper Ore"
          },
          specialToolBonusDrops: {
            "Golem Pickaxe": dm.k
          },
          VZ: [6, 6, 6],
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
          hP: 9,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: "Pure Voltite Ore"
          },
          specialToolBonusDrops: {
            "Golem Pickaxe": dm.k
          },
          VZ: [2, 6, 6],
          showInCreativeInven: !1
        }
      }
    }

    function Pm(mm, Hm, Um) {
      const dm = {
        displayName: {
          translationKey: `item:${Hm}`
        },
        description: {
          translationKey: `item:${Hm}Description`
        },
        ttb: 600,
        textureInfo: [`${Um}_top`, `${Um}_side`, "conveyor_belt_bottom"],
        texturePerSide: [1, 1, 0, 2, 1, 1],
        harvestType: "rock",
        harvestLevel: 0,
        showInCreativeInven: !1
      };
      return {
        [mm]: dm
      }
    }

    function Lm(mm, Hm, Um) {
      return {
        displayName: {
          translationKey: "item:homesteadCore"
        },
        description: {
          translationKey: "item:homesteadCoreDescription"
        },
        ttb: 5e11,
        textureInfo: mm,
        texturePerSide: Hm,
        harvestType: "rock",
        drops: null,
        altActionable: !0,
        VZ: Um,
        showInCreativeInven: !1
      }
    }

    function Fm(mm, Hm, Um) {
      const dm = {
        displayName: {
          translationKey: `item:${Hm}`
        },
        description: {
          translationKey: `item:${Hm}Description`
        },
        ttb: 3e3,
        textureInfo: [`${Um}_side`, `${Um}_top`],
        texturePerSide: [0, 0, 1, 1, 0, 0],
        harvestType: "wood",
        altActionable: !0,
        showInCreativeInven: !1
      };
      return {
        [mm]: dm
      }
    }

    function hm(mm, Hm, Um) {
      const dm = {
        displayName: {
          translationKey: `item:${Hm}`
        },
        description: {
          translationKey: `item:${Hm}Description`
        },
        ttb: 1500,
        textureInfo: [`${Um}_top`, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : `${Um}_side`],
        texturePerSide: [1, 1, 0, 0, 1, 1],
        harvestType: "rock",
        harvestLevel: 0,
        altActionable: !0,
        showInCreativeInven: !1
      };
      return {
        [mm]: dm
      }
    }

    function bm(mm, Hm, Um, dm) {
      const xm = {
        displayName: {
          translationKey: `item:${Hm}`
        },
        description: {
          translationKey: `item:${Hm}Description`
        },
        ttb: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 6e3,
        textureInfo: Um,
        harvestType: "rock",
        harvestLevel: 0,
        drops: null,
        showInCreativeInven: !1,
        ...dm ? {
          VZ: dm
        } : {}
      };
      return {
        [mm]: xm
      }
    }
  },
  10533: (mm, Hm, Um) => {
    Um.d(Hm, {
      C: () => Mm,
      e: () => Lm,
      h: () => Pm,
      l: () => am,
      n: () => hm,
      q: () => Fm,
      r: () => xm,
      s: () => Rm,
      u: () => km,
      w: () => bm,
      y: () => Bm,
      z: () => pm
    });
    var dm = Um(10487);
    const xm = [
        [1, 1, 2, 6, 0, 7],
        [0, 7, 3, 6, 1, 1],
        [1, 1, 4, 6, 7, 0],
        [7, 0, 5, 6, 1, 1]
      ],
      Am = [
        [1, 8, 2, 6, 0, 7],
        [0, 7, 3, 6, 8, 1],
        [8, 1, 4, 6, 7, 0],
        [7, 0, 5, 6, 1, 8]
      ],
      Dm = [0, 0, 1, 2, 0, 0],
      Bm = [9, 6, 3],
      Pm = [3, 7, 9],
      Lm = {
        underside: "burner_drill_bottom"
      },
      Fm = {
        underside: "electric_drill_bottom"
      },
      hm = {
        underside: "deep_drill_bottom"
      },
      bm = {
        backRuns: !0
      },
      am = {
        backRuns: !0
      },
      km = {
        underside: "sky_tap_bottom"
      },
      Rm = {
        uniform: !0
      },
      lm = {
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

    function Im(mm) {
      return {
        animTextures: [0, 1, 2, 3].map((Hm => `${mm}_running${Hm}`)),
        animationInterval: 250,
        ...lm[mm]
      }
    }

    function Nm(mm, Hm, Um) {
      var dm, Bm;
      const Pm = Um ? Im(`${mm}_side`) : `${mm}_side`,
        Lm = null !== (dm = Hm.underside) && void 0 !== dm ? dm : "machine_side";
      if (Hm.uniform) return {
        textureInfo: [Pm, `${mm}_top`, Lm],
        faces: [Dm, Dm, Dm, Dm]
      };
      const Fm = Um && Hm.backRuns ? Im(`${mm}_back`) : `${mm}_back`,
        hm = [1, 2, 3, 4].map((Hm => `${mm}_top[rot[${Hm}`)),
        bm = [null !== (Bm = Hm.front) && void 0 !== Bm ? Bm : `${mm}_front`, Pm, ...hm, Lm, Fm];
      if (Hm.mirroredSides) {
        const Hm = Um ? Im(`${mm}_side_flip`) : `${mm}_side_flip`;
        return {
          textureInfo: [...bm, Hm],
          faces: Am
        }
      }
      return {
        textureInfo: bm,
        faces: xm
      }
    }

    function sm(mm, Hm) {
      return {
        displayName: {
          translationKey: `item:${mm}`
        },
        description: {
          translationKey: `item:${mm}Description`
        },
        ttb: 1500,
        textureInfo: Hm,
        harvestType: "rock",
        harvestLevel: 0,
        altActionable: !0,
        showInCreativeInven: !1
      }
    }

    function pm(mm, Hm, Um) {
      let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        textureInfo: Am,
        faces: Dm
      } = Nm(Um, xm, !1);
      return (0, dm.Cb)(mm, {
        ...sm(Hm, Am),
        rootMetaDesc: `${mm}|meta|rot1`
      }, Dm)
    }

    function Mm(mm, Hm, Um, dm) {
      let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const {
        textureInfo: Am,
        faces: Dm
      } = Nm(Um, xm, !0), Bm = {};
      return Dm.forEach(((Um, xm) => {
        Bm[`${mm}|meta|rot${xm+1}|Running`] = {
          ...sm(Hm, Am),
          texturePerSide: Um,
          VZ: dm
        }
      })), Bm
    }
  },
  10557: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => hm,
      d: () => Fm,
      e: () => Nm,
      i: () => bm,
      j: () => lm,
      l: () => sm,
      o: () => FH
    });
    var dm = Um(10487),
      xm = Um(10474),
      Am = Um(10480),
      Dm = Um(10533),
      Bm = Um(10537);
    const Pm = {
      uniform: !0,
      underside: "pump_bottom"
    };

    function Lm(mm) {
      return {
        front: "output",
        underside: `${mm}_bottom`,
        mirroredSides: !0,
        backRuns: !0
      }
    }
    const Fm = "Fluid Pipe",
      hm = "Coolant Pipe";

    function bm(mm) {
      return mm === Fm || mm === hm
    }
    const am = "Full",
      km = 2,
      Rm = 350;

    function lm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const dm = "cryo" === mm ? hm : Fm;
      return Um || 0 !== Hm ? `${dm}|meta|conn|${pm(Hm)}${Um?`|${am}`:""}` : dm
    }
    const Im = "Fluid Tank",
      Nm = 4;

    function sm(mm) {
      return 0 === mm ? Im : `${Im}|meta|rot1|Fill${mm}`
    }

    function pm(mm) {
      const Hm = dm.c.filter(((Hm, Um) => mm >> Um & 1));
      return Hm.length ? Hm.join("_") : "none"
    }

    function Mm(mm, Hm, Um, dm) {
      const xm = {
          displayName: {
            translationKey: `item:${Um}`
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
        Am = {};
      for (let Dm = 0; Dm < 64; Dm++) {
        const Um = lm(mm, Dm, Hm);
        Am[Um] = {
          ...xm,
          blockModel: `${dm}_${pm(Dm)}`,
          ...bm(Um) ? {
            rootMetaDesc: `${Um}|meta|conn|none`
          } : {},
          ..."cryo" === mm ? {
            drops: Fm
          } : {},
          ...Hm ? {
            customModelInfo: {
              textureAnimation: {
                frames: km,
                animationInterval: Rm
              }
            }
          } : {}
        }
      }
      return Am
    }
    const Km = 300;

    function Qm() {
      const mm = {};
      for (let Hm = 1; Hm <= Nm; Hm++) {
        const Um = Jm(`fluid_tank_fill${Hm}`, 4, "_", Km),
          dm = Hm === Nm;
        mm[sm(Hm)] = em("fluidTank", [Um.animTextures[0], Um, ...dm ? [] : ["fluid_tank"]], {
          ...rm,
          texturePerSide: dm ? [1, 1, 1, 1, 1, 1] : [1, 1, 2, 1, 1, 1]
        })
      }
      return mm
    }
    const qm = Dm.r.map((mm => mm.map((mm => 0 === mm ? 0 : 1))));
    const cm = [0, 0, 0, 0, 0, 0],
      Xm = [1, 1, 1, 1, 1, 1],
      tm = ["reactor_base", "reactor_base_top"],
      jm = [0, 0, 1, 1, 0, 0],
      Zm = {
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
      Cm = "reactor_frame",
      nm = 4,
      om = 4,
      zm = 400;

    function Jm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "_running",
        dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 250;
      return {
        animTextures: Array.from({
          length: Hm
        }, ((Hm, dm) => `${mm}${Um}${dm}`)),
        animationInterval: dm
      }
    }

    function um(mm, Hm) {
      return [`${mm}0`, Jm(mm, Hm, "")]
    }

    function Tm(mm) {
      return [1, 2, 3, 4].map((Hm => `${mm}[rot[${Hm}`))
    }

    function em(mm, Hm) {
      return {
        displayName: {
          translationKey: `item:${mm}`
        },
        description: {
          translationKey: `item:${mm}Description`
        },
        ttb: 1500,
        textureInfo: Hm,
        harvestType: "rock",
        harvestLevel: 0,
        showInCreativeInven: !1,
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}
      }
    }
    const Sm = {
        transTex: !0,
        soundType: {
          break: "glass",
          place: "stone"
        }
      },
      rm = {
        ...Sm,
        altActionable: !0
      },
      gm = {
        ttb: 5e11,
        drops: null
      };

    function ym(mm, Hm, Um, dm) {
      return {
        [mm]: Hm,
        [`${mm}|meta|rot1|${Um}`]: {
          ...Hm,
          ...dm
        }
      }
    }

    function Em(mm, Hm, Um) {
      return (0, dm.Cb)(mm, {
        ...Hm,
        rootMetaDesc: `${mm}|meta|rot1`
      }, Um)
    }

    function Vm(mm, Hm, Um, dm) {
      const xm = {};
      return dm.forEach(((dm, Am) => {
        xm[`${mm}|meta|rot${Am+1}|${Hm}`] = {
          ...Um,
          texturePerSide: dm
        }
      })), xm
    }

    function Wm(mm, Hm, Um, dm) {
      const xm = {};
      for (let Dm = 1; Dm <= 4; Dm++) xm[`${mm}|meta|rot${Dm}|${Um}`] = {
        ...(0, Am.i)(Hm, dm),
        texturePerSide: Am.d,
        surfaceVelocity: (0, Am.u)(Dm, Am.h),
        drops: mm
      };
      return xm
    }

    function Om() {
      const mm = "Reactor Controller",
        Hm = [cm, cm, cm, cm],
        Um = (mm, Hm) => em("reactorFrame", [mm], {
          drops: "Reactor Frame",
          ...Hm ? {
            VZ: Hm
          } : {}
        });
      let dm = Em(mm, Um(Cm), Hm);
      for (const [xm, Am] of Object.entries(Zm)) {
        const Dm = {
          animTextures: [`${Am.texture}0`, `${Am.texture}1`],
          animationInterval: Am.ms
        };
        dm = {
          ...dm,
          ...Vm(mm, xm, Um(Dm, Am.light), Hm)
        }
      }
      return dm
    }

    function fm() {
      const mm = "Battery Controller",
        Hm = em("batteryController", ["battery_controller_front", "battery_casing"], {
          altActionable: !0
        }),
        Um = em("batteryController", [Jm("battery_controller_front"), "battery_casing"], {
          altActionable: !0,
          VZ: Dm.h
        });
      return {
        ...Em(mm, Hm, qm),
        ...Vm(mm, "Running", Um, qm)
      }
    }
    const Gm = "collider_side_off",
      wm = 16,
      Ym = 200,
      im = [...Tm("collider_top"), "collider_bottom"],
      mH = "collider_top[rot[1",
      HH = [0, 0, 1, 2, 0, 0];

    function UH(mm) {
      return mm ? Jm("collider_side", wm, "_running", Ym) : Gm
    }

    function dH(mm) {
      const Hm = UH(mm);
      return ["output", Hm, ...im, Hm]
    }

    function xH(mm) {
      return mm ? {
        textureInfo: [Gm, UH(!0), mH, "collider_bottom"],
        texturePerSide: [1, 1, 2, 3, 1, 1]
      } : {
        textureInfo: [Gm, mH, "collider_bottom"],
        texturePerSide: HH
      }
    }

    function AH() {
      const mm = xH(!1),
        Hm = [mm.texturePerSide, mm.texturePerSide, mm.texturePerSide, mm.texturePerSide];
      return {
        ...Em("Collider", em("collider", dH(!1), {
          altActionable: !0,
          drops: null
        }), Dm.r),
        ...Em("_Collider Focus", em("collider", mm.textureInfo, {
          altActionable: !0,
          drops: null
        }), Hm),
        ...Em("_Collider Output", em("collider", mm.textureInfo, {
          altActionable: !0,
          drops: null
        }), Hm)
      }
    }
    const DH = ["laser_front", "laser_side", ...Array(4).fill("laser_side"), "laser_side", "laser_back"];

    function BH() {
      const {
        textureInfo: mm,
        texturePerSide: Hm
      } = xH(!0);
      return Vm("_Collider Focus", "Running", em("collider", mm, {
        altActionable: !0,
        drops: null,
        VZ: [8, 3, 8]
      }), [Hm, Hm, Hm, Hm])
    }

    function PH() {
      const mm = "wireless_terminal_top[rot[1";
      return Em("Wireless Terminal", em("wirelessTerminal", ["wireless_terminal_front", mm, ...Tm("wireless_terminal_top"), "wireless_terminal_bottom", mm], {
        altActionable: !0,
        VZ: [2, 6, 3]
      }), Dm.r)
    }

    function LH(mm, Hm, Um) {
      return em(mm, Hm, {
        ttb: Um,
        harvestLevel: 3,
        drops: null,
        VZ: [6, 10, 2]
      })
    }

    function FH() {
      return {
        "Uranium Ore": em("uraniumOre", "uranium_ore", {
          ttb: 5400,
          harvestLevel: 3,
          drops: "Raw Uranium",
          VZ: [5, 8, 1]
        }),
        ...(0, xm.e)("Uranium Deposit", "uraniumDeposit", "uranium_deposit", [5, 8, 1], 36e3),
        "Sky Spring": {
          ...(0, xm.e)("Sky Spring", "skySpring", "stone")["Sky Spring"],
          textureInfo: [{
            animTextures: ["sky_spring0", "sky_spring1", "sky_spring2", "sky_spring3"],
            animationInterval: 800
          }, "stone"],
          texturePerSide: [1, 1, 0, 1, 1, 1]
        },
        ...(0, xm.h)("Atomic Bench", "atomicBench", "atomic_bench"),
        ...bH((0, Dm.z)("Pump", "pump", "pump", Pm)),
        ...bH((0, Dm.C)("Pump", "pump", "pump", Dm.h, Pm)),
        ...(0, Dm.z)("Condenser", "condenser", "condenser", Lm("condenser")),
        ...(0, Dm.C)("Condenser", "condenser", "condenser", Dm.h, Lm("condenser")),
        ...(0, Dm.z)("Centrifuge", "centrifuge", "centrifuge", Lm("centrifuge")),
        ...(0, Dm.C)("Centrifuge", "centrifuge", "centrifuge", [6, 9, 2], Lm("centrifuge")),
        ...(0, Dm.z)("Synthesizer", "synthesizer", "synthesizer", Lm("synthesizer")),
        ...(0, Dm.C)("Synthesizer", "synthesizer", "synthesizer", [3, 8, 3], Lm("synthesizer")),
        ...(0, Dm.z)("Mob Farm", "mobFarm", "mob_farm"),
        ...(0, Dm.C)("Mob Farm", "mobFarm", "mob_farm", Dm.y),
        "Fluid Tank": em("fluidTank", "fluid_tank", rm),
        ...Om(),
        "Reactor Frame": em("reactorFrame", "reactor_frame"),
        "Reactor Casing": em("reactorCasing", "reactor_casing"),
        "Reactor Glass": em("reactorGlass", "reactor_glass", Sm),
        ...ym("Reactor Port", em("reactorPort", "fuel_port"), "Water", {
          textureInfo: "water_port"
        }),
        "Reactor Port|meta|rot1|Waste": em("reactorPort", "output"),
        ...ym("Fuel Rod", em("fuelRod", "fuel_rod0"), "Running", {
          textureInfo: um("fuel_rod", nm),
          texturePerSide: Xm,
          VZ: [5, 9, 2]
        }),
        "Graphite Block": em("graphiteBlock", "graphite_block"),
        ...ym("Coolant Channel", em("coolantChannel", "coolant_channel0"), "Running", {
          textureInfo: um("coolant_channel", om),
          texturePerSide: Xm
        }),
        "Reactor Slag": em("reactorSlag", "reactor_slag", {
          drops: null,
          VZ: [3, 5, 1]
        }),
        "Atomic Bomb": hH("atomicBomb", "atomic_bomb"),
        ...fm(),
        "Battery Casing": em("batteryCasing", "battery_casing"),
        ...ym("Battery Cell", em("batteryCell", ["battery_cell", "battery_cell_top", "battery_cell_bottom"], {
          texturePerSide: [0, 0, 1, 2, 0, 0]
        }), "Running", {
          textureInfo: ["battery_cell", Jm("battery_cell", 4, "_running", zm), "battery_cell_top", "battery_cell_bottom"],
          texturePerSide: [1, 1, 2, 3, 1, 1],
          VZ: Dm.h
        }),
        ...AH(),
        ...Em("Laser", em("laser", DH, {
          altActionable: !0
        }), Dm.r),
        ...PH(),
        ...(0, xm.f)("Dense Silo", "denseSilo", "dense_silo"),
        ...(0, Am.m)("Express Belt", "expressBelt", ["express_belt_top", "express_belt_slab_side", "conveyor_belt_bottom"], Am.d, 1e3 * Bm.g * Bm.t),
        ...(0, Am.s)("Express Belt", "expressBelt", "express_belt", ["express_belt_slab_side", "conveyor_belt_bottom"], 1e3 * Bm.g * Bm.t),
        ...(0, Am.m)("Fast Loader", "fastLoader", ["fast_loader_top", "fast_belt_slab_side", "conveyor_belt_bottom", "fast_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
        ...Wm("Splitter", "splitter", "leftFront", ["splitter_top_left_front", "splitter_slab_side", "conveyor_belt_bottom"]),
        ...Wm("Splitter", "splitter", "frontRight", ["splitter_top_front_right", "splitter_slab_side", "conveyor_belt_bottom"]),
        ...Wm("Sorting Gate", "sortingGate", "right", ["sorting_gate_top_right", "sorting_gate_slab_side", "conveyor_belt_bottom"]),
        "Uranium Glass": em("uraniumGlass", "uranium_glass", {
          ...Sm,
          harvestType: "wood",
          ttb: 450,
          VZ: [4, 7, 1]
        }),
        "Glow Lamp": em("glowLamp", "glow_lamp", {
          harvestType: "wood",
          ttb: 450,
          VZ: [8, 12, 13]
        }),
        "_Jetpack Back": em("jetChestplate", "jetpack_back", gm),
        "_Atomic Spire": em("atomicSpire", "atomic_spire", {
          ...gm,
          VZ: [5, 9, 2]
        }),
        "Isotope Comet Ore": LH("isotopeCometOre", "isotope_comet_ore", 5e3),
        "Isotope Comet Heart": LH("isotopeCometHeart", "isotope_comet_heart", 18e3),
        ...Vm("Laser", "Running", em("laser", DH, {
          altActionable: !0,
          VZ: [9, 3, 9]
        }), Dm.r),
        ...BH(),
        ...Mm("water", !1, "fluidPipe", "baf2_fluid_pipe"),
        ...(0, Dm.z)("Coolant Mixer", "coolantMixer", "coolant_mixer", Lm("coolant_mixer")),
        ...(0, Dm.C)("Coolant Mixer", "coolantMixer", "coolant_mixer", Dm.h, Lm("coolant_mixer")),
        ...Mm("cryo", !1, "fluidPipe", "baf2_fluid_pipe"),
        ...Qm(),
        ...Mm("water", !0, "waterPipe", "baf2_water_pipe"),
        ...Mm("cryo", !0, "coolantPipe", "baf2_coolant_pipe"),
        "Reactor Frame|meta|rot1|Formed": em("reactorFrame", tm, {
          texturePerSide: jm
        }),
        "Reactor Glass|meta|rot1|Formed": em("reactorGlass", tm, {
          texturePerSide: jm,
          soundType: Sm.soundType
        }),
        "Reactor Port|meta|rot1|Formed": em("reactorPort", "fuel_port"),
        "Reactor Port|meta|rot1|Formed|Water": em("reactorPort", "water_port"),
        "Reactor Port|meta|rot1|Formed|Waste": em("reactorPort", "output"),
        ...Vm("Collider", "Running", em("collider", dH(!0), {
          altActionable: !0,
          drops: null,
          VZ: [8, 3, 8]
        }), Dm.r),
        Scaffolding: em("scaffolding", "scaffolding", {
          transTex: !0,
          ttb: 300,
          solid: !1,
          climbableInside: {
            upForceScalar: 1.05
          }
        }),
        ...(0, dm.Ab)("Nova Trophy", {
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
          VZ: [4, 10, 5]
        }),
        "Uranium Block": em("uraniumBlock", "uranium_block", {
          ttb: 3e3,
          VZ: [5, 9, 2]
        }),
        "Pure Uranium Ore": em("pureUraniumOre", "pure_uranium_ore", {
          ttb: 48600,
          harvestLevel: 3,
          drops: "Raw Uranium",
          hP: 9,
          specialToolDrop: {
            tool: "Moonstone Pickaxe",
            drops: "Pure Uranium Ore"
          },
          VZ: [6, 10, 2]
        }),
        "Copper Block": em("copperBlock", "copper_block", {
          ttb: 3e3
        }),
        "Voltite Block": em("voltiteBlock", "voltite_block", {
          ttb: 3e3,
          VZ: [2, 6, 6]
        }),
        "Nova Bomb": hH("novaBomb", "nova_bomb")
      }
    }

    function hH(mm, Hm) {
      return em(mm, [`${Hm}_side`, `${Hm}_top`], {
        ttb: 50,
        texturePerSide: [0, 0, 1, 0, 0, 0],
        harvestType: "cuttable"
      })
    }

    function bH(mm) {
      for (const Hm of Object.values(mm)) Hm.drops = "Condenser";
      return mm
    }
  },
  10568: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      d: () => dm,
      e: () => xm,
      i: () => bm,
      m: () => hm,
      o: () => Dm,
      r: () => Lm,
      s: () => Pm
    });
    const dm = ["nx", "px", "ny", "py", "nz", "pz"],
      xm = 56 == Um.j ? [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ] : null,
      Am = 63;

    function Dm(mm) {
      return 1 ^ mm
    }

    function Bm(mm) {
      return `${mm}|meta|single`
    }

    function Pm(mm, Hm) {
      return !0 === Hm[mm].connectedTexture && Bm(mm) in Hm
    }

    function Lm(mm, Hm) {
      if (Hm === Am) return mm;
      if (0 === Hm) return Bm(mm);
      return `${mm}|meta|conn|${dm.filter(((mm,Um)=>Hm>>Um&1)).join("_")}`
    }

    function Fm(mm) {
      const Hm = {
        ...mm
      };
      return delete Hm.connectedTexture, Hm
    }

    function hm(mm) {
      const Hm = {};
      for (const [Um, dm] of Object.entries(mm)) Hm[Bm(Um)] = Fm(dm);
      return Hm
    }

    function bm(mm) {
      const Hm = {};
      for (const [Um, dm] of Object.entries(mm))
        for (let mm = 1; mm < Am; mm++) Hm[Lm(Um, mm)] = Fm(dm);
      return Hm
    }
  },
  10500: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => km,
      h: () => Im,
      j: () => Bm,
      l: () => Dm,
      n: () => Pm,
      p: () => Nm,
      s: () => Rm,
      t: () => lm
    });
    var dm = Um(10502);
    const xm = {
        root: "Noticeboard",
        blockModelPrefix: "noticeboard_wall",
        faceOffset: -.25
      },
      Am = {
        root: "Standing Noticeboard",
        blockModelPrefix: "noticeboard_standing",
        faceOffset: .125
      },
      Dm = [xm, Am],
      Bm = Dm.map((mm => {
        let {
          root: Hm
        } = mm;
        return Hm
      })),
      Pm = xm.root,
      Lm = ["l", "r", "u", "d"],
      [Fm, hm, bm, am] = Lm.map(((mm, Hm) => 1 << Hm)),
      km = Array.from({
        length: 1 << Lm.length
      }, ((mm, Hm) => Hm)),
      Rm = {
        0: "_single",
        [Fm]: "_horizontal_right",
        [hm]: "_horizontal_left",
        [Fm | hm]: "_horizontal",
        [bm]: "_vertical_bottom",
        [am]: "_vertical_top",
        [bm | am]: "_vertical",
        [hm | am]: "_top_left",
        [Fm | am]: "_top_right",
        [hm | bm]: "_bottom_left",
        [Fm | bm]: "_bottom_right",
        [Fm | hm | am]: "_top",
        [Fm | hm | bm]: "_bottom",
        [hm | bm | am]: "_left",
        [Fm | bm | am]: "_right",
        [Fm | hm | bm | am]: ""
      },
      lm = (Object.fromEntries(Object.entries(dm.c).map((mm => {
        let [Hm, [Um, dm]] = mm;
        return [Hm, [-dm, Um]]
      }))), Object.fromEntries(Object.entries(dm.c).map((mm => {
        let [Hm, [Um, dm]] = mm;
        return [Hm, [
          [Um, 0, dm],
          [-Um, 0, -dm],
          [0, 1, 0],
          [0, -1, 0]
        ]]
      }))));

    function Im(mm, Hm, Um) {
      const dm = Lm.filter(((mm, Hm) => Um & 1 << Hm)).join("");
      return "" === dm ? 1 === Hm ? mm : `${mm}|meta|rot${Hm}` : `${mm}|meta|rot${Hm}|${dm}`
    }

    function Nm(mm) {
      var Hm;
      const Um = null !== (Hm = mm.split("|")[2]) && void 0 !== Hm ? Hm : "";
      let dm = 0;
      return Lm.forEach(((mm, Hm) => {
        Um.includes(mm) && (dm |= 1 << Hm)
      })), dm
    }
  },
  10517: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Dm,
      e: () => Am,
      i: () => Bm,
      l: () => Pm,
      o: () => hm,
      r: () => xm,
      v: () => am,
      w: () => km
    });
    var dm = Um(10472);
    const xm = [{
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
      Am = 56 == Um.j ? ["fence"] : null;

    function Dm(mm) {
      return Am.includes(mm.model)
    }
    const Bm = Array.from({
        length: 1 << xm.length
      }, ((mm, Hm) => Hm)),
      Pm = 1 << xm.length,
      Lm = "Stacked";

    function Fm(mm) {
      return xm.filter(((Hm, Um) => mm & 1 << Um)).map((mm => {
        let {
          letter: Hm
        } = mm;
        return Hm
      })).join("")
    }

    function hm(mm, Hm) {
      const Um = [Fm(Hm), Hm & Pm ? Lm : ""].filter(Boolean);
      return Um.length ? `${mm}|meta|${Um.join("|")}` : mm
    }

    function bm(mm) {
      return Bm.map((Hm => (0, dm.b)(function(mm, Hm) {
        let {
          post: Um,
          northArm: dm
        } = mm;
        const Am = [Um];
        let Dm = dm;
        return xm.forEach(((mm, Um) => {
          Hm & 1 << Um && Am.push(Dm), Dm = function(mm) {
            let [Hm, Um, dm, xm, Am, Dm] = mm;
            return [8 - Dm, Um, Hm, 8 - dm, Am, xm]
          }(Dm)
        })), Am
      }(mm, Hm).map((mm => {
        let [Hm, Um, dm, xm, Am, Dm] = mm;
        return [
          [Hm, Um, dm],
          [xm, Am, Dm]
        ]
      })))))
    }
    const am = bm({
        post: [3, 0, 3, 5, 8, 5],
        northArm: [3, 0, 0, 5, 8, 3]
      }),
      km = bm({
        post: [3, 0, 3, 5, 4, 5],
        northArm: [3, 0, 0, 5, 4, 3]
      })
  },
  10526: (mm, Hm, Um) => {
    if (Um.d(Hm, {
        b: () => Dm,
        f: () => Bm,
        g: () => Am,
        k: () => Lm,
        n: () => xm,
        q: () => Pm
      }), 56 == Um.j) var dm = Um(10502);
    const xm = "Chest",
      Am = ["left", "right"];

    function Dm(mm, Hm, Um) {
      return `${mm}|meta|rot${Hm}|${Um}`
    }

    function Bm(mm, Hm) {
      var Um;
      return mm !== xm ? null : null !== (Um = Am.find((mm => Hm.endsWith(`|${mm}`)))) && void 0 !== Um ? Um : null
    }
    const Pm = {
      left: "right",
      right: "left"
    };

    function Lm(mm, Hm) {
      const [Um, xm] = dm.c[mm];
      return "left" === Hm ? [-Um, -xm] : [Um, xm]
    }
  },
  10522: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      g: () => Fm,
      h: () => hm,
      j: () => Bm,
      l: () => Lm,
      p: () => Dm
    });
    var dm = Um(10496);
    const xm = "fenceGate";

    function Am(mm) {
      return (null === mm || void 0 === mm ? void 0 : mm.model) === xm
    }

    function Dm(mm) {
      return Am(mm) && void 0 !== mm.attachedTop
    }

    function Bm(mm) {
      return mm % 2 === 1
    }
    const Pm = new Map;

    function Lm(mm, Hm, Um) {
      const xm = `${mm}|${Hm}|${Um}`;
      return Pm.has(xm) || Pm.set(xm, (0, dm.e)(function(mm, Hm, Um) {
        return (0, dm.m)(function(mm, Hm) {
          return Hm ? [
            [0, 0, 0, 1, mm, 5],
            [7, 0, 0, 8, mm, 5]
          ] : [
            [0, 0, 3, 8, mm, 5]
          ]
        }(mm ? 4 : 8, Um), Hm - 1)
      }(mm, Hm, Um))), Pm.get(xm)
    }
    const Fm = [1, 2, 3, 4].flatMap((mm => [!1, !0].map((Hm => ({
      rot: mm,
      open: Hm
    })))));

    function hm(mm, Hm, Um) {
      return 1 !== Hm || Um ? `${mm}|meta|rot${Hm}|${Um?"open":"closed"}` : mm
    }
  },
  10559: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm,
      h: () => xm,
      i: () => Pm,
      j: () => Bm,
      n: () => Dm,
      o: () => Am,
      s: () => lm,
      u: () => Rm,
      y: () => am
    });
    const dm = !1,
      xm = !1,
      Am = [{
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
        kind: "mU",
        source: "River Water",
        family: "water",
        reach: 4,
        still: "Water"
      }];

    function Dm(mm, Hm) {
      return `${mm}|Flow${Hm}`
    }

    function Bm(mm, Hm) {
      const Um = [];
      for (let dm = 1; dm <= Hm; dm++) Um.push(Dm(mm, dm));
      return Um
    }

    function Pm(mm) {
      return `${mm}|Falling`
    }
    const Lm = [.42, .56, .86, .9],
      Fm = [.5, .5, .8, .9],
      hm = ["mU"],
      bm = [.26, .45, .86, .8];

    function am() {
      return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dm) ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm) ? {
          colour: [...bm],
          animTextures: Array.from({
            length: 8
          }, ((mm, Hm) => `water_v2_${Hm}`)),
          animationInterval: 300
        } : {
          colour: [...Lm],
          animTextures: ["flowing_water0", "flowing_water1", "flowing_water2", "flowing_water3", "flowing_water4", "flowing_water5", "flowing_water6", "flowing_water7"],
          animationInterval: 300
        }
      }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm) : [...Fm]
    }

    function km(mm) {
      return {
        textureInfo: "water" === mm ? am() : {
          colour: [.95, .4, .05, .95],
          animTextures: ["lava0", "lava1", "lava2", "lava3", "lava4", "lava5", "lava6", "lava7"],
          animationInterval: 800
        },
        zb: !0,
        drops: null,
        harvestType: "rock",
        ..."lava" === mm ? {
          VZ: [14, 8, 2]
        } : {}
      }
    }

    function Rm() {
      const mm = {},
        Hm = Am.filter((mm => {
          let {
            kind: Hm
          } = mm;
          return !hm.includes(Hm)
        }));
      for (const Um of Hm) Im(mm, Um);
      for (const Um of Hm) Nm(mm, Um);
      return mm
    }

    function lm() {
      const mm = {};
      for (const Hm of Am) hm.includes(Hm.kind) && (Im(mm, Hm), Nm(mm, Hm));
      return mm
    }

    function Im(mm, Hm) {
      let {
        source: Um,
        kind: dm,
        family: xm
      } = Hm;
      mm[Um] = {
        displayName: {
          translationKey: `item:${dm}`
        },
        ...km(xm)
      }
    }

    function Nm(mm, Hm) {
      let {
        source: Um,
        family: dm,
        reach: xm
      } = Hm;
      for (const Am of Bm(Um, xm)) mm[Am] = {
        ...km(dm),
        canBePlacedOver: !0
      };
      mm[Pm(Um)] = {
        ...km(dm),
        canBePlacedOver: !0
      }
    }
  },
  10576: (mm, Hm, Um) => {
    Um.d(Hm, {
      $: () => Qm,
      D: () => am,
      H: () => km,
      L: () => Mm,
      N: () => lm,
      Q: () => qm,
      R: () => Km,
      V: () => pm,
      W: () => tm,
      X: () => sm,
      Y: () => Im,
      ab: () => Bm,
      c: () => Lm,
      d: () => Am,
      db: () => jm,
      g: () => Dm,
      k: () => hm,
      o: () => Pm,
      p: () => Fm,
      s: () => om,
      t: () => rm,
      v: () => Tm,
      y: () => gm,
      z: () => em
    });
    var dm = Um(151),
      xm = Um(10568);
    const Am = 1,
      Dm = 2;

    function Bm(mm) {
      return mm === Am ? Dm : Am
    }
    const Pm = 3,
      Lm = 51,
      Fm = 12,
      hm = [17, 33, 18, 34, 19, 35, 49, 50, 51];

    function bm(mm) {
      return mm === Dm ? 3 : 48
    }

    function am(mm, Hm) {
      return mm === Pm ? Hm & Lm : bm(mm)
    }

    function km(mm) {
      const Hm = 3 === (3 & mm);
      return Hm === (48 === (48 & mm)) ? void 0 : Hm ? Dm : Am
    }

    function Rm(mm, Hm) {
      const Um = 1 === Hm || 16 === Hm;
      return mm === Am ? Um ? 32 : 16 : Um ? 1 : 2
    }

    function lm(mm) {
      return 1 === (3 & mm) === (16 === (48 & mm)) ? Dm : Am
    }

    function Im(mm) {
      const Hm = 3 & mm,
        Um = 48 & mm;
      return (1 === Hm || 2 === Hm) && (16 === Um || 32 === Um)
    }
    const Nm = hm.filter(Im);

    function sm(mm, Hm) {
      return Im(mm) && Hm !== lm(mm)
    }

    function pm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const xm = Hm & Lm,
        Bm = Im(Um),
        Fm = mm => ({
          kind: mm,
          arms: bm(mm)
        }),
        hm = Hm => Im(Hm) ? {
          kind: Pm,
          arms: Hm,
          sheet: null !== mm && void 0 !== mm ? mm : lm(Hm)
        } : {
          kind: Pm,
          arms: Hm
        };
      if (0 === xm) return Fm(null !== mm && void 0 !== mm ? mm : Dm);
      if (Bm && 0 === (xm & ~Um) && 0 === (Um & ~xm & dm)) return hm(Um);
      if (0 !== (3 & xm) && 0 !== (48 & xm)) return hm(xm);
      const am = 0 === (48 & xm) ? Dm : Am;
      return Bm || void 0 === mm || mm === am || xm === bm(am) || 0 !== (Rm(mm, xm) & dm) ? Fm(am) : hm(Rm(mm, xm) | xm)
    }

    function Mm(mm) {
      return mm === Dm ? 15 : mm === Am ? 60 : 12
    }

    function Km(mm) {
      return `${mm} Pane`
    }

    function Qm(mm) {
      return /^Patterned .+ Glass$/.test(mm)
    }

    function qm(mm) {
      const Hm = mm === Dm ? 0 : 2;
      return Array.from({
        length: 16
      }, ((mm, Um) => Um << Hm))
    }

    function cm(mm) {
      const Hm = xm.d.filter(((Hm, Um) => mm >> Um & 1));
      return 0 === Hm.length ? "none" : Hm.join("_")
    }

    function Xm(mm) {
      return mm === Dm ? "z" : "x"
    }

    function tm(mm, Hm, Um, dm) {
      if (Hm === Pm) {
        if (! function(mm) {
            return 0 === (-64 & mm) && hm.includes(mm & Lm)
          }(Um)) throw new Error(`Glass pane joins ${Um} are no corner`);
        return function(mm, Hm, Um) {
          const dm = `${mm}|meta|arms|${cm(Hm)}`;
          return void 0 !== Um && sm(Hm, Um) ? `${dm}|${Xm(Um)}` : dm
        }(mm, Um, dm)
      }
      const xm = Mm(Hm);
      if (0 !== (Um & ~xm)) throw new Error(`Glass pane joins ${Um} leave its plane`);
      return Hm === Dm && Um === xm ? mm : `${mm}|meta|${Xm(Hm)}|${cm(Um)}`
    }

    function jm(mm, Hm) {
      return Hm === Dm ? mm : `${mm}|meta|x`
    }
    const Zm = {
      [Dm]: [0, 0, 7 / 16, 1, 1, 9 / 16],
      [Am]: [7 / 16, 0, 0, 9 / 16, 1, 1]
    };

    function Cm(mm) {
      const Hm = (mm, Hm) => [mm ? 0 : 7 / 16, Hm ? 1 : 9 / 16],
        [Um, dm] = Hm(0 !== (1 & mm), 0 !== (2 & mm)),
        [xm, Am] = Hm(0 !== (16 & mm), 0 !== (32 & mm));
      return [Um, 0, 7 / 16, dm, 1, 9 / 16, 7 / 16, 0, xm, 9 / 16, 1, Am]
    }
    const nm = new Map(hm.map((mm => [mm, Cm(mm)]))),
      om = [0, 4, 8, 12];

    function zm(mm) {
      if ("string" !== typeof mm.textureInfo) throw new Error("A glass pane's glass needs one texture");
      return `${mm.textureInfo}_pane`
    }
    const Jm = new WeakMap;

    function um(mm, Hm) {
      const Um = Jm.get(Hm);
      if (void 0 !== Um) return Um;
      const xm = {
        displayName: {
          translationKey: `item:${(0,dm.fd)(mm)}`
        },
        ttb: Hm.ttb,
        textureInfo: Hm.textureInfo,
        itemTexture: zm(Hm),
        transTex: !0,
        harvestType: Hm.harvestType,
        soundType: Hm.soundType,
        twoDBlockItem: !0,
        heldItemScale: .5
      };
      return Jm.set(Hm, xm), xm
    }

    function Tm(mm) {
      const Hm = {};
      for (const [Um, dm] of Object.entries(mm)) {
        const mm = Km(Um),
          xm = um(mm, dm);
        Hm[mm] = {
          ...xm,
          jV: Zm[Dm]
        };
        for (const Um of [Dm, Am])
          for (const dm of qm(Um)) {
            const Am = tm(mm, Um, dm);
            Am !== mm && (Hm[Am] = {
              ...xm,
              jV: Zm[Um]
            })
          }
      }
      return Hm
    }

    function em(mm) {
      const Hm = {};
      for (const [Um, dm] of Object.entries(mm)) {
        const mm = Km(Um),
          xm = um(mm, dm);
        Hm[mm] = {
          ...xm,
          jV: Zm[Dm]
        }, Hm[jm(mm, Am)] = {
          ...xm,
          jV: Zm[Am]
        }
      }
      return Hm
    }

    function Sm(mm, Hm, Um) {
      const dm = {};
      for (const [xm, Am] of Object.entries(mm)) {
        const mm = Km(xm),
          Dm = um(mm, Am);
        for (const Am of Hm)
          for (const Hm of Qm(xm) ? [0] : om) {
            dm[tm(mm, Pm, Am | Hm, null === Um || void 0 === Um ? void 0 : Um(Am))] = {
              ...Dm,
              jV: nm.get(Am)
            }
          }
      }
      return dm
    }

    function rm(mm, Hm) {
      return {
        ...Sm(mm, hm),
        ...Sm(Hm, hm)
      }
    }

    function gm(mm, Hm) {
      const Um = mm => Bm(lm(mm));
      return {
        ...Sm(mm, Nm, Um),
        ...Sm(Hm, Nm, Um)
      }
    }
  },
  10587: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm,
      h: () => xm,
      j: () => Dm
    });
    const dm = 6e3,
      xm = [8, 5, 2],
      Am = "Furnace";
    const Dm = [1, 2, 3, 4].map((function(mm) {
      return `${Am}|meta|rot${mm}|Lit`
    }));
    new Set(Dm)
  },
  10583: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Mm,
      i: () => jm,
      l: () => sm,
      p: () => Im,
      t: () => pm,
      x: () => Qm,
      y: () => cm,
      C: () => hm,
      E: () => Xm
    });
    var dm = Um(10487),
      xm = Um(151);
    const Am = ["Green", "White", "Light Gray", "Gray", "Black", "Brown", "Red", "Orange", "Yellow", "Lime", "Cyan", "Light Blue", "Blue", "Purple", "Magenta", "Pink"];

    function Dm(mm) {
      return `${mm} One Way Glass`
    }
    var Bm = Um(10568);
    const Pm = [
        [1, 1, 1, 1, 0, 1],
        [0, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 0],
        [1, 0, 1, 1, 1, 1]
      ],
      Lm = [1, 1, 0, 1, 1, 1],
      Fm = [1, 1, 1, 0, 1, 1];
    Math.sin(Math.PI / 3);

    function hm(mm) {
      return `${bm(mm)}|single`
    }

    function bm(mm) {
      return mm.includes("|meta|") ? mm : `${mm}|meta|rot1`
    }

    function am(mm, Hm) {
      return `${mm}|meta|rot1|${Hm?"Up":"Down"}`
    }

    function km(mm, Hm, Um, dm) {
      return {
        displayName: {
          translationKey: `item:${Um}`
        },
        description: {
          translationKey: `item:${dm}`
        },
        ttb: 450,
        textureInfo: Hm,
        transTex: !0,
        connectedTexture: !0,
        unjoinedTextures: [1],
        rotationsShareMaterials: !0,
        harvestType: "wood",
        soundType: {
          break: "glass",
          place: "stone"
        },
        rootMetaDesc: `${mm}|meta|rot1`
      }
    }

    function Rm(mm, Hm) {
      const Um = {
        ...Hm
      };
      return delete Um.rootMetaDesc, {
        [am(mm, !0)]: {
          ...Um,
          texturePerSide: Lm
        },
        [am(mm, !1)]: {
          ...Um,
          texturePerSide: Fm
        }
      }
    }

    function lm(mm, Hm) {
      const Um = {};
      for (const [dm, xm] of Object.entries(Hm)) {
        const Hm = {
          ...xm,
          materialOwner: hm(mm)
        };
        delete Hm.connectedTexture, delete Hm.unjoinedTextures, delete Hm.rotationsShareMaterials, delete Hm.rootMetaDesc, Um[hm(dm)] = Hm
      }
      return Um
    }

    function Im() {
      const mm = lm("One Way Glass", {
        ...sm(),
        ...pm()
      });
      for (const Hm of Am) Object.assign(mm, lm(Dm(Hm), Km(Hm)));
      return mm
    }
    const Nm = km("One Way Glass", ["one_way_glass_clear", "one_way_glass"], "oneWayGlass", "oneWayGlassDescription");

    function sm() {
      return (0, dm.Cb)("One Way Glass", Nm, Pm)
    }

    function pm() {
      return Rm("One Way Glass", Nm)
    }

    function Mm() {
      const mm = {};
      for (const Hm of Am) Object.assign(mm, Km(Hm));
      return mm
    }

    function Km(mm) {
      const Hm = (0, xm.gd)(mm),
        Um = Dm(mm),
        Am = km(Um, [`glass_${Hm}`, `one_way_glass_${Hm}`], `${(0,xm.fd)(mm)}OneWayGlass`, "colouredOneWayGlassDescription");
      return {
        ...(0, dm.Cb)(Um, Am, Pm),
        ...Rm(Um, Am)
      }
    }

    function Qm(mm) {
      const Hm = mm.indexOf(0);
      if (Hm < 0) throw new Error("A one-way glass facing needs a clear face");
      return 3 << 2 * (Hm >> 1)
    }

    function qm(mm) {
      return Bm.d.map(((mm, Hm) => Hm)).filter((Hm => 0 === (mm >> Hm & 1)))
    }

    function cm(mm, Hm) {
      return qm(mm).reduce(((mm, Um, dm) => Hm >> dm & 1 ? mm | 1 << Um : mm), mm)
    }

    function Xm(mm, Hm, Um) {
      if ((Hm & Um) !== Um || Hm > 63 || Hm < 0) throw new Error(`One-way glass joins ${Hm} drop its fixed joins ${Um}`);
      if (63 === Hm) return mm;
      if (Hm === Um) return hm(mm);
      const dm = qm(Um).filter((mm => Hm >> mm & 1)).map((mm => Bm.d[mm]));
      return `${bm(mm)}|conn|${dm.join("_")}`
    }

    function tm(mm) {
      const Hm = {};
      for (const [Um, dm] of Object.entries(mm)) {
        const mm = Qm(dm.texturePerSide),
          xm = {
            ...dm
          };
        delete xm.rootMetaDesc;
        for (let dm = 1; dm < 15; dm++) Hm[Xm(Um, cm(mm, dm), mm)] = {
          ...xm
        }
      }
      return Hm
    }

    function jm() {
      const mm = tm({
        ...sm(),
        ...pm()
      });
      for (const Hm of Am) Object.assign(mm, tm(Km(Hm)));
      return mm
    }
  },
  10496: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      f: () => Tm,
      j: () => km,
      k: () => Nm,
      m: () => Dm
    });
    var dm = Um(10472),
      xm = Um(10508),
      Am = Um(10500);

    function Dm(mm, Hm) {
      let Um = [...mm];
      for (let dm = 0; dm < Hm; dm++) Um = Um.map((mm => {
        let [Hm, Um, dm, xm, Am, Dm] = mm;
        return [dm, Um, 8 - xm, Dm, Am, 8 - Hm]
      }));
      return Um
    }

    function Bm(mm) {
      return (0, dm.b)(mm.map((mm => {
        let [Hm, Um, dm, xm, Am, Dm] = mm;
        return [
          [Hm, Um, dm],
          [xm, Am, Dm]
        ]
      })))
    }

    function Pm() {
      for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
      return [0, 1, 2, 3].map((mm => Bm(Dm(Hm, mm))))
    }

    function Lm(mm) {
      return mm.map((mm => {
        let [Hm, Um, dm, xm, Am, Dm] = mm;
        return [Hm, 8 - Am, dm, xm, 8 - Um, Dm]
      }))
    }
    const Fm = [0, 0, 0, 8, 4, 8],
      hm = [0, 4, 0, 8, 8, 4],
      bm = [Fm, hm],
      am = Lm(bm),
      km = {
        bot: Pm(...bm),
        top: Pm(...am)
      };

    function Rm(mm) {
      return Object.fromEntries(xm.p.map((Hm => [Hm, mm(Hm)])))
    }
    const lm = {
        innerLeft: [Fm, hm, [4, 4, 4, 8, 8, 8]],
        innerRight: [Fm, hm, [0, 4, 4, 4, 8, 8]],
        outerLeft: [Fm, [4, 4, 0, 8, 8, 4]],
        outerRight: [Fm, [0, 4, 0, 4, 8, 4]]
      },
      Im = Rm((mm => Lm(lm[mm]))),
      Nm = {
        bot: Rm((mm => Pm(...lm[mm]))),
        top: Rm((mm => Pm(...Im[mm])))
      },
      sm = Pm([0, 0, 0, 8, 8, 1]),
      pm = Pm([0, 0, 0, 8, 1, 8]),
      Mm = Pm([0, 0, 0, 8, 6, 8]),
      Km = Pm([0, 0, 0, 8, 3, 8]),
      Qm = Pm([0, 0, 3, 8, 8, 6]),
      qm = Pm([0, 0, 0, 8, 8, 2]),
      cm = Pm([0, 0, 2, 8, 8, 3]),
      Xm = Pm([1, 0, 0, 7, 8, 6]),
      tm = Pm([0, 0, 0, 8, 8, 2]),
      jm = Pm([0, 0, 3, 8, 8, 5]),
      Zm = Pm([0, 0, 6, 8, 8, 8]),
      Cm = Pm([3, 0, 3, 5, 8, 5]),
      nm = [0, 0, 0, 8, 6, 8],
      om = Pm(nm),
      zm = Pm(nm, [0, 6, 7, 8, 7, 8]),
      Jm = Pm(nm, [0, 6, 0, 8, 8, 1]),
      um = {
        "Dangling Rope": Pm([3, 0, 3, 5, 8, 5]),
        "Dangling Vine": Pm([2, 0, 2, 6, 8, 6]),
        Vines: sm,
        Board: sm,
        "Slime Trail": pm,
        "Wood Spikes": Mm,
        "Stone Spikes": Mm,
        "Iron Spikes": Mm,
        "Gold Spikes": Mm,
        "Diamond Spikes": Mm,
        "Kill Spikes": Mm,
        "Landing Pad": Km,
        "Weak Jump Pad": Km,
        "Jump Pad": Km,
        "Strong Jump Pad": Km,
        "Super Jump Pad": Km,
        "Slicing Board": Pm([1, 0, 1, 7, 2, 7]),
        Football: Pm([2, 0, 2, 6, 4, 6]),
        "Coloured Wheel": Pm([0, 0, 3, 8, 8, 5]),
        Lantern: Pm([1, 0, 1, 7, 8, 7])
      };

    function Tm(mm, Hm) {
      var Um, dm, xm, Dm;
      let Bm = um[mm.meta.rootName];
      const Pm = null !== (Um = null !== (dm = mm.blockModel) && void 0 !== dm ? dm : Hm.blockModel) && void 0 !== Um ? Um : "";
      "noticeboard_standing_leg" === Pm ? Bm = Cm : Pm.startsWith("noticeboard_standing") ? Bm = jm : Pm.startsWith("noticeboard_wall") ? Bm = Zm : mm.meta.rootName.endsWith(" Directional Arrow") ? Bm = pm : mm.meta.rootName.endsWith(" Ladder") ? Bm = tm : mm.meta.rootName.endsWith(" Strongbed Head") ? Bm = Jm : mm.meta.rootName.endsWith(" Strongbed") ? Bm = zm : / Bed(?: Head)?$/.test(mm.meta.rootName) ? Bm = om : /^_(Sheep|Cow|Pig|Horse|Wolf|Deer|Wildcat|Camel) Painting /.test(Pm) ? Bm = sm : / Banner(?: Flag)?(?: Hanging)?$/.test(Pm) ? Bm = Pm.endsWith(" Flag Hanging") ? cm : Pm.endsWith(" Hanging") ? qm : Qm : "lantern_wall" === Pm && (Bm = Xm);
      const Lm = Am.j.includes(mm.meta.rootName) ? 2 : 0;
      return null === (xm = Bm) || void 0 === xm ? void 0 : xm[((null !== (Dm = mm.meta.rot) && void 0 !== Dm ? Dm : 1) - 1 + Lm) % 4]
    }
  },
  10508: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm,
      h: () => Am,
      k: () => Dm,
      n: () => Lm,
      p: () => xm,
      t: () => Pm
    });
    let dm = function(mm) {
      return mm[mm.bot = 0] = "bot", mm[mm.top = 1] = "top", mm[mm.side = 2] = "side", mm
    }({});
    const xm = ["innerLeft", "innerRight", "outerLeft", "outerRight"];
    class Am {
      constructor(mm, Hm, Um, dm) {
        this.rootName = mm, this.rootId = Hm, this.metaStr = Um, this.variant = void 0, this.variant = dm, Object.freeze(this)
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
      get dm() {
        return this.variant.dm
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

    function Dm(mm, Hm) {
      Hm.meta = Lm(Hm.name, Hm.id, (Hm => mm[Hm].id), Hm.rootMetaDesc)
    }
    const Bm = new Map;

    function Pm(mm) {
      var Hm;
      const Um = Bm.get(mm);
      if (void 0 !== Um) return Um;
      const Am = mm.includes("rot") ? parseInt(mm.split("rot")[1][0]) : null;
      let Dm = !!mm.includes("open") || null;
      mm.includes("closed") && (Dm = !1);
      let Pm = mm.includes("bot") ? dm.bot : null;
      mm.includes("top") ? Pm = dm.top : mm.includes("side") && (Pm = dm.side);
      const Lm = !!mm.includes("Growing") || null,
        Fm = !!mm.includes("TreeBase") || null,
        hm = !!mm.includes("TreeCanopy") || null,
        bm = mm.includes("books") ? parseInt(mm.split("books")[1][0]) : null,
        am = !!mm.includes("FreshlyGrown") || null,
        km = !(!mm.includes("Roots") || mm.includes("GrassRoots")) || null,
        Rm = !!mm.includes("Lava") || null,
        lm = !("Top" !== mm && !mm.includes("|Top") && !mm.startsWith("Top|")) || null,
        Im = !!mm.includes("GrassRoots") || null,
        Nm = !!mm.includes("Breaking") || null,
        sm = !!mm.includes("Flashing") || null,
        pm = null !== (Hm = xm.find((Hm => mm.endsWith(`|${Hm}`)))) && void 0 !== Hm ? Hm : null,
        Mm = mm.includes("charging") ? parseInt(mm.split("charging")[1][0]) : null,
        Km = mm.includes("dir") ? parseInt(mm.split("dir")[1][0]) : null,
        Qm = !!mm.includes("RequiresAmmo") || null,
        qm = Fm ? mm.split("|")[1] : null,
        cm = Object.freeze({
          rot: Am,
          open: Dm,
          halfblockPlacement: Pm,
          dm: Lm,
          treeBase: Fm,
          treeCanopy: hm,
          books: bm,
          freshlyGrown: am,
          roots: km,
          lava: Rm,
          top: lm,
          grassRoots: Im,
          breaking: Nm,
          flashing: sm,
          stairsCorner: pm,
          charging: Mm,
          direction: Km,
          requiresAmmo: Qm,
          woodType: qm,
          caughtMobType: null
        });
      return Bm.set(mm, cm), cm
    }
    Object.keys(Pm(""));

    function Lm(mm, Hm, Um, dm) {
      const xm = null !== dm && void 0 !== dm ? dm : mm,
        [Dm, ...Bm] = xm.split("|"),
        Lm = Bm.join("|");
      if (xm.startsWith("Caught Mob")) {
        const mm = xm.split(" ")[2].replaceAll("_", " ");
        return new Am(Dm, Um(Dm), Lm, Object.freeze({
          ...Pm(Lm),
          caughtMobType: mm
        }))
      }
      return Bm.length > 0 ? new Am(Dm, Um(Dm), Lm, Pm(Lm)) : new Am(mm, Hm, "", Pm(""))
    }
  },
  10554: (mm, Hm, Um) => {
    function dm(mm) {
      return "string" === typeof mm ? mm : mm.animTextures[0]
    }
    Um.d(Hm, {
      d: () => xm,
      e: () => Am,
      f: () => dm,
      g: () => Bm,
      k: () => Dm
    });
    class xm {
      constructor(mm) {
        Object.assign(this, mm)
      }
    }
    class Am {
      constructor(mm) {
        Object.assign(this, mm)
      }
    }
    const Dm = [{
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
      Bm = 56 == Um.j ? ["ttb", "displayName", "harvestLevel", "stoodOnSpeedMultiplier", "specialToolDrop", "specialToolBonusDrops", "drops", "onMinedAura", "description", "altActionable", "eatHealAmt", "eatShieldAmt", "afterEatenItem", "minChargeStateToUse", "damage", "attackRange", "attackCooldownMs", "abilityCooldownMs", "dashImpulse", "knockbackHorizontalScalar", "knockbackVerticalScalar", "comboInfo", "velocityMultiplier", "fishingRodInfo", "secondaryDamage", "absorbThrowable", "armourReduction", "knockbackReduction", "CrosshairText", "gunStats", "showInCreativeInven", "bridgeLength", "fireInterval"] : null
  },
  10472: (mm, Hm) => {
    Hm.b = function(mm) {
      for (var Hm = [], Um = 0; Um < mm.length; Um++) {
        var dm = mm[Um];
        if (2 !== dm.length || 3 !== dm[0].length || 3 !== dm[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
        for (var xm = 0; xm < 3; xm++) {
          var Am = dm[0][xm],
            Dm = dm[1][xm];
          if (!Number.isInteger(Am) || !Number.isInteger(Dm) || Am < 0 || Dm > 8 || Am >= Dm) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
          Hm[6 * Um + xm] = Am / 8, Hm[6 * Um + xm + 3] = Dm / 8
        }
      }
      return Hm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);