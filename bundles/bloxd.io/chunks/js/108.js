export const id = 108;
export const ids = [108, 129];
export const modules = {
    7758: (VV, GV, FV) => {
        FV.r(GV), FV.d(GV, {
          default: () => dK
        });
        var kV = FV(76),
          iV = FV(1414),
          lV = FV.n(iV),
          fV = FV(2051),
          KV = FV(2054),
          yV = FV(21),
          IV = FV(89),
          dV = FV(7763),
          XV = FV(7769),
          MV = FV(7775),
          LV = FV(5448),
          jV = FV(1444);
        const RV = "/textures/docs/icons";

        function eV(VV) {
          let {
            name: GV,
            isTinted: FV,
            className: kV,
            style: iV
          } = VV;
          const fV = `${RV}/${GV}.png`;
          return FV ? (0, jV.jsxs)("span", {
            className: lV()("DocsPixelIcon", "Tinted", kV),
            "aria-hidden": "true",
            style: iV,
            children: [(0, jV.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${fV}")`,
                WebkitMaskImage: `url("${fV}")`
              }
            }), (0, jV.jsx)("img", {
              src: fV,
              alt: ""
            })]
          }) : (0, jV.jsx)("img", {
            className: lV()("DocsPixelIcon", kV),
            src: fV,
            alt: "",
            "aria-hidden": "true",
            style: iV
          })
        }
        const gV = 1500;

        function YV() {
          const [VV, GV] = (0, kV.useState)(null);
          (0, kV.useEffect)((() => {
            if (null === VV) return;
            const FV = setTimeout((() => {
              GV(null)
            }), gV);
            return () => {
              clearTimeout(FV)
            }
          }), [VV]);
          return [VV, VV => {
            (0, LV.f)(VV).then((() => {
              GV({
                text: VV,
                failed: !1
              })
            }), (FV => {
              console.error("Could not copy to the clipboard", FV), GV({
                text: VV,
                failed: !0
              })
            }))
          }]
        }

        function wV(VV) {
          let {
            text: GV,
            label: FV,
            className: kV
          } = VV;
          const [iV, fV] = YV(), KV = !1 === (null === iV || void 0 === iV ? void 0 : iV.failed);
          return (0, jV.jsxs)("button", {
            type: "button",
            className: lV()("DocsCopyButton", kV, {
              Copied: KV
            }),
            title: "Copy to clipboard",
            "aria-label": FV ? void 0 : `Copy ${GV}`,
            onClick: VV => {
              VV.stopPropagation(), fV(GV)
            },
            children: [(0, jV.jsx)(eV, {
              name: KV ? "check" : "copy"
            }), FV && (0, jV.jsx)("span", {
              children: KV ? "Copied" : null !== iV && void 0 !== iV && iV.failed ? "Copy failed" : FV
            })]
          })
        }
        const oV = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          OV = new RegExp(`(?:${oV}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function tV(VV, GV) {
          let FV = "",
            kV = 0;
          for (; kV < VV.length;) {
            var iV;
            const lV = null !== (iV = VV[kV - 1]) && void 0 !== iV ? iV : " ",
              fV = !/[\w`#.]/.test(lV) ? qV(VV, kV, GV) : 0;
            fV > 0 ? (FV += `\`${VV.slice(kV,kV+fV)}\``, kV += fV) : (FV += VV[kV], kV++)
          }
          return FV
        }

        function qV(VV, GV, FV) {
          var kV;
          const iV = VV.slice(GV),
            lV = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(iV);
          if (lV) return lV[0].length;
          const fV = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(iV);
          if (fV) return fV[0].length;
          OV.lastIndex = 0;
          const KV = OV.exec(iV);
          if (KV) return KV[0].length + TV(iV, KV[0].length);
          const yV = /^!?([A-Za-z_]\w*)/.exec(iV);
          if (!yV) return 0;
          const IV = yV[1],
            dV = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(IV);
          let XV = yV[0].length;
          if ((dV || /^[a-z]/.test(IV)) && "*" === iV[XV] && !/\w/.test(null !== (kV = iV[XV + 1]) && void 0 !== kV ? kV : "")) return XV + 1;
          const MV = /^<[\w<>, ]*>/.exec(iV.slice(XV)),
            LV = XV + (MV && FV.has(IV) ? MV[0].length : 0),
            jV = TV(iV, LV);
          if (jV > 0 && (dV || FV.has(IV))) XV = LV + jV;
          else if (!dV && ! function(VV, GV) {
              return GV.has(VV) && !AV.has(VV) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(VV)
            }(IV, FV)) return 0;
          const RV = /^(?:\.[A-Za-z_]\w*)+/.exec(iV.slice(XV));
          return XV + (RV ? RV[0].length : 0)
        }
        const AV = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function TV(VV, GV) {
          if ("(" !== VV[GV]) return 0;
          let FV = 0;
          for (let kV = GV; kV < VV.length; kV++)
            if ("(" === VV[kV]) FV++;
            else if (")" === VV[kV] && (FV--, 0 === FV)) return kV - GV + 1;
          return 0
        }

        function cV(VV, GV) {
          const FV = [];
          let kV = [],
            iV = [],
            lV = !1;
          const fV = () => {
              kV.length > 0 && (FV.push(tV(kV.join(" "), GV)), kV = [])
            },
            KV = () => {
              iV.length > 0 && (FV.push(iV.map((VV => `- ${tV(VV,GV)}`)).join("\n")), iV = []), lV = !1
            };
          for (const yV of VV) {
            const VV = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(yV);
            "" === yV.trim() ? (fV(), KV()) : yV.startsWith("- ") ? (fV(), iV.push(yV.slice(2))) : VV ? (fV(), iV.push(`**${VV[1]}**: ${VV[2]}`)) : /^\s/.test(yV) && iV.length > 0 ? iV[iV.length - 1] += ` ${yV.trim()}` : lV ? iV.push(yV) : /^\w+:$/.test(yV) && 0 === kV.length ? (KV(), kV.push(yV), fV(), lV = !0) : (KV(), kV.push(yV))
          }
          return fV(), KV(), FV.join("\n\n")
        }
        dV.c.registerLanguage("javascript", XV.d), dV.c.registerLanguage("typescript", MV.c), dV.c.registerLanguage("wgsl", (function(VV) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [VV.C_LINE_COMMENT_MODE, VV.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${oV}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const pV = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          aV = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          BV = 24;

        function mV(VV) {
          let {
            code: GV,
            lang: FV,
            compact: iV = !1
          } = VV;
          const fV = (0, kV.useMemo)((() => function(VV, GV) {
              const FV = pV[GV];
              return FV ? dV.c.highlight(VV, {
                language: FV
              }).value : VV.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(GV, FV)), [GV, FV]),
            KV = GV.split("\n").length,
            yV = !iV && KV > BV + 6,
            [IV, XV] = (0, kV.useState)(!1),
            MV = pV[FV];
          return (0, jV.jsxs)("div", {
            className: lV()("DocsCodeBlock", {
              Compact: iV,
              Collapsed: yV && !IV
            }),
            children: [!iV && (0, jV.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, jV.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: MV ? aV[MV] : "Text"
              }), (0, jV.jsx)(wV, {
                text: GV,
                label: "Copy"
              })]
            }), (0, jV.jsx)("pre", {
              children: (0, jV.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: fV
                }
              })
            }), yV && (0, jV.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": IV,
              onClick: () => {
                XV(!IV)
              },
              children: [(0, jV.jsx)(eV, {
                name: IV ? "chevron-up" : "chevron-down"
              }), IV ? "Show less" : `Show all ${KV} lines`]
            })]
          })
        }
        var DV = FV(7809);
        var CV = FV(7779);
        const UV = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function JV(VV) {
          const GV = new Map;
          let FV, kV = [],
            iV = !1;
          const lV = () => {
            FV && GV.set(FV.name, FV.lines.join("\n").trimEnd())
          };
          for (const fV of VV.split("\n")) {
            const VV = fV.match(UV);
            iV || fV.startsWith("/*") ? (iV || (lV(), FV = void 0), kV.push(fV), iV = !fV.includes("*/")) : VV ? (lV(), FV = {
              name: VV[1],
              lines: [...kV, fV]
            }, kV = []) : FV && (fV.startsWith(" ") || fV.startsWith("\t") || /^[}\])|]/.test(fV)) ? FV.lines.push(fV) : FV && "" !== fV.trim() && (lV(), FV = void 0)
          }
          return lV(), GV
        }
        var EV = FV(7798),
          uV = FV(7802),
          rV = FV(7807);
        const ZV = "# Block Textures\n\nThe 1034 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane, Black One Way Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane, Blue One Way Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane, Brown One Way Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane, Cyan One Way Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane, Gray One Way Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane, Green One Way Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane, Light Blue One Way Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane, Light Gray One Way Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane, Lime One Way Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane, Magenta One Way Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane, Orange One Way Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane, Pink One Way Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane, Purple One Way Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane, Red One Way Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane, White One Way Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane, Yellow One Way Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassBlack`               | `one_way_glass_black.png`                     | Black One Way Glass |\n| `bloxdTextureIdOneWayGlassBlue`                | `one_way_glass_blue.png`                      | Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassBrown`               | `one_way_glass_brown.png`                     | Brown One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOneWayGlassCyan`                | `one_way_glass_cyan.png`                      | Cyan One Way Glass |\n| `bloxdTextureIdOneWayGlassGray`                | `one_way_glass_gray.png`                      | Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassGreen`               | `one_way_glass_green.png`                     | Green One Way Glass |\n| `bloxdTextureIdOneWayGlassLightBlue`           | `one_way_glass_light_blue.png`                | Light Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassLightGray`           | `one_way_glass_light_gray.png`                | Light Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassLime`                | `one_way_glass_lime.png`                      | Lime One Way Glass |\n| `bloxdTextureIdOneWayGlassMagenta`             | `one_way_glass_magenta.png`                   | Magenta One Way Glass |\n| `bloxdTextureIdOneWayGlassOrange`              | `one_way_glass_orange.png`                    | Orange One Way Glass |\n| `bloxdTextureIdOneWayGlassPink`                | `one_way_glass_pink.png`                      | Pink One Way Glass |\n| `bloxdTextureIdOneWayGlassPurple`              | `one_way_glass_purple.png`                    | Purple One Way Glass |\n| `bloxdTextureIdOneWayGlassRed`                 | `one_way_glass_red.png`                       | Red One Way Glass |\n| `bloxdTextureIdOneWayGlassWhite`               | `one_way_glass_white.png`                     | White One Way Glass |\n| `bloxdTextureIdOneWayGlassYellow`              | `one_way_glass_yellow.png`                    | Yellow One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          WV = "bloxdTextureId",
          vV = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let SV = null;

        function PV() {
          return SV ??= function(VV) {
            var GV, FV;
            const kV = VV.replace(/\r\n/g, "\n").split("\n"),
              iV = kV.findIndex((VV => VV.startsWith("|")));
            if (-1 === iV) throw new Error("BLOCK_TEXTURES.md has no table");
            const lV = kV.slice(0, iV),
              fV = null === (GV = /^# (.+)$/.exec(null !== (FV = lV[0]) && void 0 !== FV ? FV : "")) || void 0 === GV ? void 0 : GV[1];
            if (!fV) throw new Error("BLOCK_TEXTURES.md has no title");
            const KV = kV.slice(iV + 2).filter((VV => VV.startsWith("|"))).map((VV => {
              var GV;
              const FV = vV.exec(VV);
              if (!FV) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${VV}`);
              return {
                name: FV[1],
                file: FV[2],
                frames: null !== (GV = FV[3]) && void 0 !== GV ? GV : FV[4] ? `to ${FV[4]}` : null,
                blocks: FV[5]
              }
            }));
            return {
              title: fV,
              intro: lV.slice(1).join("\n").trim(),
              textures: KV
            }
          }(ZV), SV
        }

        function HV() {
          return PV().textures
        }

        function nV(VV) {
          return `texture-${VV.slice(WV.length)}`
        }
        const xV = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function sV(VV) {
          return /^fn\b/.test(VV) ? "cX" : /^struct\b/.test(VV) ? "struct" : "const"
        }
        const NV = /^fn (bloxd\w+)\(/;

        function zV(VV) {
          return VV.replace(/^\/\/ ?/, "")
        }

        function bV(VV) {
          const GV = VV.replace(/\r\n/g, "\n").split("\n"),
            FV = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let kV = [],
            iV = null,
            lV = null,
            fV = -2,
            KV = 0;
          const yV = (VV, GV, KV, yV, IV) => {
            const dV = FV.declarations.at(-1);
            var XV;
            "cX" !== VV || null !== iV || 0 !== kV.length || "cX" !== (null === dV || void 0 === dV ? void 0 : dV.kind) || !dV.names.includes(GV) && fV !== yV - 1 || dV.condition !== lV ? (FV.declarations.push({
              kind: VV,
              names: [GV],
              doc: null !== (XV = iV) && void 0 !== XV ? XV : [],
              notes: kV,
              code: KV,
              condition: lV
            }), kV = []) : (dV.code.push(...fV === yV - 1 ? [] : [""], ...KV), dV.names.includes(GV) || dV.names.push(GV));
            iV = null, fV = IV
          };
          for (; KV < GV.length;) {
            const VV = GV[KV];
            if (VV.startsWith("//")) {
              var IV;
              const VV = KV,
                lV = [];
              for (; KV < GV.length && GV[KV].startsWith("//");) lV.push(zV(GV[KV])), KV++;
              if (lV.every((VV => NV.test(VV)))) {
                lV.forEach(((GV, FV) => {
                  yV("hook", NV.exec(GV)[1], [GV], VV + FV, VV + FV)
                }));
                continue
              }
              const fV = null !== (IV = GV[KV]) && void 0 !== IV ? IV : "";
              "" === fV.trim() || fV.startsWith("#") ? 0 === FV.declarations.length && 0 === kV.length && "" === fV.trim() ? FV.intro.push(lV) : kV.push(lV) : iV = lV;
              continue
            }
            if ("" === VV.trim()) {
              KV++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(VV)) {
              lV = VV.trim(), KV++;
              continue
            }
            if ("#endif" === VV.trim()) {
              lV = null, KV++;
              continue
            }
            const fV = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(VV);
            if (fV) {
              var dV;
              iV = fV[2] ? [fV[2]] : null !== (dV = iV) && void 0 !== dV ? dV : [], yV("define", fV[1], [`#define ${fV[1]}`], KV, KV), KV++;
              continue
            }
            const XV = xV.exec(VV);
            if (!XV) throw new Error(`Unexpected line ${KV+1} of a kit .wgsl file: ${VV}`);
            const MV = KV,
              LV = [VV],
              jV = !VV.endsWith("{");
            if (!jV)
              do {
                if (KV++, KV >= GV.length) throw new Error(`${XV[1]}, from line ${MV+1}, never closes`);
                LV.push(GV[KV])
              } while ("}" !== GV[KV]);
            const RV = jV ? [VV.replace(/\s*\{ \.\.\. \}$/, "")] : LV;
            yV(sV(VV), XV[1], RV, MV, KV), KV++
          }
          return FV.endNotes = kV, FV
        }

        function hV(VV) {
          const GV = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? VV.doc.map((VV => `// ${VV}`)) : [], ...VV.code];
          return (VV.condition ? [VV.condition, ...GV, "#endif"] : GV).join("\n")
        }

        function QV(VV) {
          var GV, FV, kV;
          const [iV, ...lV] = VV.split(/^(?=## )/m);
          return {
            title: null !== (GV = null === (FV = /^# (.+)$/m.exec(iV)) || void 0 === FV || null === (kV = FV[1]) || void 0 === kV ? void 0 : kV.trim()) && void 0 !== GV ? GV : "",
            intro: iV.replace(/^# .+\n/m, "").trim(),
            groups: lV.map((VV => {
              var GV;
              const FV = VV.indexOf("\n"),
                kV = VV.slice(3, -1 === FV ? void 0 : FV).trim();
              let iV = -1 === FV ? "" : VV.slice(FV + 1);
              const lV = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(iV);
              return lV && (iV = iV.slice(lV[0].length)), {
                heading: kV,
                from: lV ? null !== (GV = lV[1]) && void 0 !== GV ? GV : "end" : null,
                prose: iV.trim()
              }
            }))
          }
        }

        function VG(VV) {
          var GV;
          const {
            guide: FV,
            declarations: kV,
            functionNames: iV
          } = VV, lV = VV => VV.map((VV => cV(VV, iV))), fV = new Map;
          let KV = -1;
          for (const MV of FV.groups) {
            if (null === MV.from || "end" === MV.from) continue;
            const VV = kV.findIndex((VV => VV.names.includes(MV.from)));
            if (-1 === VV) throw new Error(`"${FV.title}" starts its group "${MV.heading}" at ${MV.from}, which it doesn't show`);
            if (VV <= KV) throw new Error(`"${FV.title}"'s group "${MV.heading}" starts before the group above it`);
            fV.set(MV.heading, VV), KV = VV
          }
          if (kV.length > 0 && (0 === fV.size || 0 !== Math.min(...fV.values()))) throw new Error(`"${FV.title}" has no group for ${kV[0].names[0]}`);
          const yV = [...fV.values()].sort(((VV, GV) => VV - GV)),
            IV = [];
          for (const MV of FV.groups) {
            const GV = [`## ${MV.heading}`];
            var dV;
            if ("end" === MV.from) GV.push(...lV(null !== (dV = VV.endNotes) && void 0 !== dV ? dV : []));
            const FV = fV.get(MV.heading),
              iV = [];
            if (void 0 !== FV) {
              const fV = yV.find((VV => VV > FV));
              kV.slice(FV, fV).forEach(((FV, kV) => {
                var fV, KV;
                0 === kV && GV.push(...lV(FV.notes), ...lV(null !== (fV = null === (KV = VV.groupNotes) || void 0 === KV ? void 0 : KV.call(VV, FV)) && void 0 !== fV ? fV : []));
                iV.push(GG(FV, 0 === kV ? [] : FV.notes, VV))
              }))
            }
            GV.push(MV.prose, ...iV), IV.push(GV.filter(Boolean).join("\n\n"))
          }
          const XV = [FV.intro, ...lV(null !== (GV = VV.intro) && void 0 !== GV ? GV : [])];
          return [`# ${FV.title}`, XV.filter(Boolean).join("\n\n"), ...IV].join("\n\n") + "\n"
        }

        function GG(VV, GV, FV) {
          var kV, iV;
          const lV = null !== (kV = null === (iV = FV.source) || void 0 === iV ? void 0 : iV.call(FV, VV)) && void 0 !== kV ? kV : hV(VV),
            fV = [VV.doc, ...GV].filter((VV => VV.length > 0)).map((VV => cV(VV, FV.functionNames)));
          return [`### ${VV.names.join(", ")}`, `\`\`\`wgsl\n${lV}\n\`\`\``, ...fV].join("\n\n")
        }
        const FG = new WeakMap;

        function kG(VV) {
          let GV = FG.get(VV);
          if (!GV) {
            GV = {
              intro: [],
              cards: []
            };
            for (const FV of VV.blocks) "heading" === FV.kind && 3 === FV.level ? GV.cards.push({
              heading: FV,
              blocks: []
            }) : GV.cards.length > 0 ? GV.cards[GV.cards.length - 1].blocks.push(FV) : GV.intro.push(FV);
            FG.set(VV, GV)
          }
          return GV
        }

        function iG(VV, GV, FV) {
          return VV.toLowerCase().includes(FV) || GV.some((VV => (0, DV.k)(VV).toLowerCase().includes(FV)))
        }

        function lG(VV, GV) {
          const {
            cards: FV
          } = kG(VV);
          return !GV || VV.heading.text.toLowerCase().includes(GV) ? FV : FV.filter((VV => iG(VV.heading.text, VV.blocks, GV)))
        }
        const fG = "shaders",
          KG = "shaders";
        let yG = null;

        function IG() {
          return yG ??= {
            api: bV(EV),
            wgsl: bV(uV),
            defaultPack: bV(rV)
          }, yG
        }

        function dG() {
          const {
            api: VV,
            wgsl: GV
          } = IG();
          return new Set([...VV.declarations, ...GV.declarations].filter((VV => "cX" === VV.kind || "hook" === VV.kind)).flatMap((VV => VV.names)))
        }
        const XG = {
            define: 0,
            const: 1,
            struct: 2
          },
          MG = [{
            id: fG,
            file: "README.md",
            source: '# Shader Packs\n\nShader packs change how the game looks, beyond what texture packs are capable of. They are programs that run on the graphics chip, and are written in a language named WGSL.\n\n## Files\n\n```\nmy-pack/\n  pack.json        { "apiVersion": 5, "name": "My Pack", "author": "me" }\n  pack.wgsl\n  lib/noise.wgsl\n```\n\n- `pack.json` needs `apiVersion` and `name`. `author` and `description` are optional; Settings shows both, and publishing a pack fills in its description.\n- Load a folder or a `.zip` in **Settings -> Shader Pack**, which turns Custom on. The page reloads to apply it. Remove it in the same place.\n- Every `.wgsl` file is joined in sorted path order into one module, so any file can call a function from another. There are no includes.\n- Limits: 256 KB of source, 256 `.wgsl` files, and a 32 MB zip.\n- Errors are listed in settings with their file and line. A pack with any error stays inactive.\n- A pack that calls `bloxdShadow` hides the circle shadows under players, mobs and items. To keep them, add `"keepCircleShadows": true` to `pack.json`.\n\n## Samples\n\n| Sample | Hooks | Shows |\n|---|---|---|\n| `vivid` | light | Contrast, saturation and tone after lighting, before fog |\n| `sway` | vertex | Moving leaves and plants, picked by `flags` and anchored by `localPosition` |\n| `dissolve` | surface | Emission, and a `discard` kept out of strict games |\n| `crack` | surface | Reading the texels around a point with `bloxdTexelNeighbourhood` |\n| `scramble` | surface | Reading other texels of the same texture, picked by a hash |\n| `invert` | light | 3D noise from `bloxdValueNoise3d`, drifting over time, in world or local coordinates |\n| `water` | liquid surface + light | Ripples from `bloxdValueNoise2dSlope`, reflections and depth with `bloxdOpaqueBehind()`, and passing values from the surface hook to the light hook |\n| `shadow` | light | Sun and moon shadows, and light shafts |\n| `clouds` | sky, + liquid light with `WATER_CLOUDS` | Pixelated clouds in the Earth sky from periodic noise (`bloxdGradientNoise2dPeriodic`), kept per cloud texel with `bloxdCloudTexture`, clear sky skipped with `bloxdCloudSignedDistanceAhead`, flat, in two layers or as blocks, with smooth edges or not, covering the stars, sun and moon (`bloxdSetCloudCover`), and water reflecting them with `bloxdSky`, picked by switches |\n| `preset_ultra` | light, liquid surface + light, sky | Graded light, faces shaded in even steps, plants lit like the terrain behind them, real sun and moon shadows, glinting water and ice, shore foam, and clouds as blocks: the fullest look, and the costliest preset |\n| `preset_high` | light, liquid surface + light, sky | Ultra\'s files with shade under cover instead of real shadows: cheaper |\n| `preset_low` | light, liquid surface + light | Ultra\'s light with shade under cover, plain ice and no clouds, and water of its own: one deep colour with bright crests on swells and chop from one noise read, and no reflections, glints or foam: the cheapest preset |\n\n## Testing a pack\n\n- While a pack is active, it forces the New WebGPU Renderer on: Graphics shows "New WebGPU Renderer (Forced On by Shader Pack)", and your saved settings are untouched. If the renderer stops with a Reload Page prompt, the pack stops forcing it: turn it back on in Graphics to run the pack. Until then, games that would run the pack don\'t start.\n- Try the pack in a strict and a non-strict game, with lighting on and off. Each builds its own programs.\n- Settings reports nearly every error at your file and line. The rest show when your GPU builds the pack. Terrain, models and the sky are built as they first appear. If terrain fails, the game ends and says "Your shader pack couldn\'t run", with a button to remove it. If a model or the sky fails, it\'s drawn without the pack, and chat says so. Either way, the console has the GPU\'s message, whose line counts from the start of the whole program, not your file.\n- Where the New WebGPU Renderer can\'t run, such as on a device without WebGPU, games that would run the pack don\'t start, and say why.\n',
            path: "",
            icon: "sun",
            summary: "What shader packs are, how they load, what the samples show, and testing a pack.",
            layout: "article",
            hasShaderPackBrowse: !0
          }, {
            id: "shaderDownloads",
            source: "# Downloads\n\nEach pack is a `.zip` that **Settings -> Shader Pack** loads as it is, or that you can unzip to change. Start from Default, which looks the same as no pack.\n",
            path: "downloads",
            icon: "layers",
            summary: "The default pack, the samples, the presets and the API files, each to download.",
            layout: "article",
            hasShaderDownloads: !0
          }, {
            id: "shaderStrictGames",
            file: "STRICT_GAMES.md",
            source: "# Strict Games\n\nMost games are strict: to stop packs showing what's behind walls, they don't let packs move blocks or change which blocks are see-through. A few games, such as Creative, Plots and Parkour, aren't strict.\n\nIn a strict game, a vertex hook, or a `discard` that a surface or light hook reaches, turns the whole pack off, and settings lists each one. To keep the rest of the pack on, put each one inside `#ifndef BLOXD_STRICT`, as the default pack and `dissolve` do:\n\n```wgsl\n#ifndef BLOXD_STRICT\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n```\n\nWater is the exception: a pack can set its alpha in any game. Its `bloxdLiquid*` hooks run on still water. Where water has a texture, `surface.colour` there is its texture's colour, as `water` allows for.\n\nA pack that runs nothing in a game, such as one with only vertex hooks in a strict game, says so in chat.\n",
            path: "strict-games",
            icon: "eye",
            summary: "What games that stop packs showing what's behind walls allow, and keeping a pack on in them.",
            layout: "article"
          }, {
            id: "shaderHooks",
            file: "HOOKS.md",
            source: "# Hooks\n\nTerrain, liquids and models each run up to three hooks, in order:\n- a vertex hook moves each corner of a face, from `BloxdVertexIn` to `BloxdVertex`;\n- a surface hook colours each pixel before lighting, from `BloxdSurfaceIn` to `BloxdSurface`;\n- a light hook lights that surface, from it and `BloxdLightIn` to `BloxdLight`, the pixel's final colour.\n\nEach hook the default pack defines is shown as it has it, returning the engine's default; the cloud texture hook, which has none, by its signature.\n\n## Terrain\n\x3c!-- from bloxdTerrainVertex --\x3e\n\n## Liquids\n\x3c!-- from bloxdLiquidVertex --\x3e\n\n## Models\n\x3c!-- from bloxdModelVertex --\x3e\n\n## Sky\n\x3c!-- from bloxdSkyLight --\x3e\n\n## Cloud texture\n\x3c!-- from bloxdCloudTexture --\x3e\n\n## Moving vertices\n\nKeep movement small, within a block or so:\n- Terrain is drawn as quads that can span many blocks, and only their corners move, so movement that varies across a quad is lost between its corners and can open cracks where quads meet. Moving some blocks and not others, as `sway` moves leaves, opens holes where they meet still blocks, such as a tree's logs: no face is drawn between two opaque blocks.\n- The renderer skips chunks that are off screen or hidden behind terrain, judged as if nothing moved. Terrain moved outside its chunk, or models moved more than a block, can pop in and out. Terrain moved far, or made see-through, can show gaps where hidden chunks are.\n",
            build: VV => {
              const {
                api: GV,
                defaultPack: FV
              } = IG(), [kV, ...iV] = GV.declarations.filter((VV => "hook" === VV.kind)), lV = new Map(FV.declarations.map((VV => [VV.names[0], VV])));
              return VG({
                guide: QV(VV),
                intro: kV.notes,
                declarations: [{
                  ...kV,
                  notes: []
                }, ...iV],
                functionNames: dG(),
                source: VV => {
                  const GV = lV.get(VV.names[0]);
                  return GV ? hV(GV, !0) : hV(VV)
                },
                groupNotes: VV => {
                  const GV = lV.get(VV.names[0]);
                  return GV && GV.notes.length > 0 ? [GV.notes[GV.notes.length - 1]] : []
                }
              })
            },
            path: "hooks",
            icon: "bolt",
            summary: "The functions a pack defines, which the engine runs as it draws terrain, water, models and the sky.",
            layout: "wgsl",
            cardKind: {
              one: "Hook",
              many: "hooks"
            }
          }, {
            id: "shaderApi",
            file: "API.md",
            source: "# Functions\n\nThe functions of the Bloxd shader pack API, `bloxd-api.wgsl`. Hooks call them; [Types](TYPES.md) has the structs and constants they take and return.\n\n## Camera, sun and time\n\x3c!-- from bloxdEyePosition --\x3e\n\n## Noise\n\x3c!-- from bloxdValueNoise2d --\x3e\n\nFor finer detail, sum a noise in octaves, each at twice the frequency and half the weight of the one before, shifted so their grids don't line up. Each octave costs a call, and more of them lower the contrast. The same loop works in 3D and 4D, with a `vec3f` or `vec4f` shift.\n\n```wgsl\nfn layered(p: vec2f) -> f32 {\n    var q = p;\n    var weight = 1.0;\n    var sum = 0.0;\n    var total = 0.0;\n    for (var i = 0; i < 4; i++) {\n        sum += weight * bloxdGradientNoise2d(q);\n        total += weight;\n        q = q * 2.0 + vec2f(0.19, 0.71);\n        weight *= 0.5;\n    }\n    return sum / total;\n}\n\nfn bloxdTerrainSurface(s: BloxdSurfaceIn) -> BloxdSurface {\n    var o = bloxdDefaultSurface(s);\n    o.colour *= 0.6 + 0.8 * layered(bloxdWorldPosition(s.position).xz / 8.0);\n    return o;\n}\n```\n\n## Cloud texture\n\x3c!-- from bloxdCloudTexel --\x3e\n\n`bloxdCloudTexel(texel)` reads the value a pack's `bloxdCloudTexture(texel)` hook gives each texel of a 512x512 texture that repeats across the world, with one texture read wherever it's called, rather than working it out on every pixel: e.g. cloud cover, as `clouds` does, where rain or snow falls, or patches of fog or aurora across the sky. `clouds` moves its clouds with the wind by offsetting the texels it reads, and its noise repeats every 512 texels, with no seam, through `bloxdGradientNoise2dPeriodic`.\n\nWith `bloxdCloudSignedDistanceAhead`, `clouds` skips clear sky in its march when its clouds are blocks without smooth edges or water clouds.\n\n## Blocks and textures\n\x3c!-- from bloxdFragmentBlockPosition --\x3e\n\n## Sun shadows\n\x3c!-- from bloxdShadow --\x3e\n\nThe engine's own lighting doesn't use `bloxdShadow`: a pack applies it, as `shadow` does. Its limits:\n- Players, mobs and items only cast shadows within 32 blocks of the camera, and while on screen: a mob just behind you casts none in front of you. Your own body casts one in first person, and with the camera pushed into it, and can shade what you hold (`flags.held`), which casts none. The see-through parts of their textures cast shadows as if solid, except hair, which casts none.\n- Torches, water and glass cast no shadows. Plants and leaves cast the shape their texture draws.\n- Blocks cast shadows as far as the world loads, up to the highest view distance setting. More than 64 blocks from the camera, or 32 above or below it, a long shadow cast across busy ground, such as a forest, can be missing, mostly at sunrise and sunset. `bloxdAirShadow` and `bloxdAirShadowSteps` only see blocks within that range, and are 1 beyond it.\n- The sun moves when the game moves the sky, every half a second in most games, so shadows move in small steps.\n\n## Behind water\n\x3c!-- from bloxdOpaqueBehind --\x3e\n\n## Sky\n\x3c!-- from bloxdSky --\x3e\n\n## Defaults and lighting\n\x3c!-- from bloxdDefaultVertex --\x3e\n",
            build: VV => {
              const {
                api: GV
              } = IG();
              return VG({
                guide: QV(VV),
                declarations: GV.declarations.filter((VV => "cX" === VV.kind)),
                intro: GV.intro,
                functionNames: dG()
              })
            },
            path: "api",
            icon: "prompt",
            summary: "The functions a pack can call: noise, textures, shadows, the sky and the engine's own lighting.",
            layout: "wgsl",
            cardKind: {
              one: "Function",
              many: "functions"
            }
          }, {
            id: "shaderTypes",
            file: "TYPES.md",
            source: "# Types\n\nThe `#define`s, constants and structs of the Bloxd shader pack API, `bloxd-api.wgsl`.\n\n## Defines\n\x3c!-- from BLOXD_STRICT --\x3e\n\n## Constants\n\x3c!-- from bloxdPi --\x3e\n\n## Structs\n\x3c!-- from BloxdFlags --\x3e\n",
            build: VV => {
              const {
                api: GV
              } = IG(), FV = GV.declarations.filter((VV => void 0 !== XG[VV.kind])).sort(((VV, GV) => XG[VV.kind] - XG[GV.kind]));
              return VG({
                guide: QV(VV),
                declarations: FV,
                functionNames: dG()
              })
            },
            path: "types",
            icon: "tag",
            summary: "The structs hooks take and return, and the shader pack API's constants and #defines.",
            layout: "wgsl",
            cardKind: {
              one: "Type",
              many: "types"
            }
          }, {
            id: "shaderWgsl",
            file: "WGSL.md",
            source: "# WGSL Functions\n\nThe WGSL functions and types a pack can use, from `wgsl-api.wgsl`.\n\n## Numbers\n\x3c!-- from abs --\x3e\n\n## Vectors\n\x3c!-- from cross --\x3e\n\n## Matrices\n\x3c!-- from determinant --\x3e\n\n## Bits\n\x3c!-- from countLeadingZeros --\x3e\n\n## Choosing and converting\n\x3c!-- from all --\x3e\n\n## Packing\n\x3c!-- from pack4x8snorm --\x3e\n\n## 8-bit integers\n\x3c!-- from pack4xI8 --\x3e\n\n## Derivatives\n\x3c!-- from dpdx --\x3e\n\n## Not available\n\x3c!-- end --\x3e\n",
            build: VV => {
              const {
                wgsl: GV
              } = IG();
              return VG({
                guide: QV(VV),
                declarations: GV.declarations,
                intro: GV.intro,
                endNotes: GV.endNotes,
                functionNames: dG()
              })
            },
            path: "wgsl",
            icon: "code-block",
            summary: "The WGSL functions and types a pack can use, and what to use for what it can't.",
            layout: "wgsl",
            cardKind: {
              one: "WGSL function",
              many: "functions"
            }
          }, {
            id: "shaderBlockTextures",
            file: "BLOCK_TEXTURES.md",
            build: function() {
              const {
                title: VV,
                intro: GV,
                textures: FV
              } = PV(), kV = new Map;
              for (const lV of FV) {
                var iV;
                const VV = lV.name.charAt(WV.length).toUpperCase();
                kV.set(VV, [...null !== (iV = kV.get(VV)) && void 0 !== iV ? iV : [], lV])
              }
              return [`# ${VV}`, GV, ...[...kV].map((VV => {
                let [GV, FV] = VV;
                return [`## ${GV}`, "| Name | File | Blocks |\n|---|---|---|\n" + FV.map((VV => {
                  const GV = VV.frames ? ` (${VV.frames})` : "";
                  return `| \`${VV.name}\` | \`${VV.file}\`${GV} | ${VV.blocks} |`
                })).join("\n")].join("\n\n")
              }))].join("\n\n") + "\n"
            },
            path: "block-textures",
            icon: "grass-block",
            summary: "Every block texture a pack can name, with the blocks that use it.",
            layout: "article",
            hasTextureCatalogue: !0
          }, {
            id: "shaderPerformance",
            file: "PERFORMANCE.md",
            source: "# Performance\n\nEach of these costs nothing unless a pack uses it.\n\n## Hooks and inputs\n\n- A terrain vertex hook stops the renderer skipping faces that point away from the camera, on every block, even those it leaves still. One that only returns `bloxdDefaultVertex(vertex)`, as in the default pack, costs nothing.\n- Reading `localPosition` in a surface or light hook costs one value passed from vertex to fragment.\n\n## Textures\n\n- Each `bloxdTexel` call, and each `bloxdTexelNeighbourhood` entry read, is a texture read on every pixel the hook runs on, or one per layer on a player's skin. Integrated GPUs feel extra reads most, so `crack` skips its reads where they wouldn't show.\n- On every block in an animated atlas (practically all terrain), `bloxdTexel` and `bloxdTexelNeighbourhood` of the face's own `textureId` reuse the frame the face is drawn with; other IDs, and turned faces of rotated textures, look their frame up on every call. Effects reading the face's own texture cost least that way, as `crack`, `scramble`, outlines, embossing and normals from the texture do.\n- `bloxdTexelNeighbourhood` reads the 3x3 texels around a point, finding the texture's frame, turn and atlas once for all nine. Read with constant indices, as `crack` reads it, entries a pack never reads cost nothing; a runtime index, as in a loop, may read all nine. On blocks and block items, effects reading a texel's neighbours, such as `crack`, outlines and edge detection, embossing, a 3x3 blur or pixel-art upscaling, cost less with it than with a `bloxdTexel` call each; on skins, other items and textured Boxes it is the same nine reads.\n\n## Noise\n\n- `bloxdValueNoise2d`, `bloxdValueNoise2dLattice` and `bloxdValueNoise2dSlope` are one texture read each, and `bloxdValueNoise3d` two, which Mali's offline compiler costs below hashing integers in WGSL. Between integer coordinates `bloxdValueNoise2d` can differ slightly between GPUs, whose filtering precision differs, but stays the same on each.\n- `bloxdGradientNoise2d`, `3d` and `4d` read 3, 4 and 5 texels each, with more maths: Mali's offline compiler costs the 2D one at about 3 `bloxdValueNoise2d` calls. `bloxdGradientNoise2dPeriodic` reads 3 too, and wraps its corners with integer remainders. They read texels unfiltered, so they're the same on every GPU, up to float precision.\n\n## Cloud texture\n\n- `bloxdCloudTexel` is one texture read. The cloud texture takes 1 MB, and the engine fills it by running `bloxdCloudTexture` 262,144 times when the pack loads or its code changes, and never again. Games with a skybox still fill it, even when only the Earth sky, which they don't draw, reads it. Until then the sky and models draw as while compiling, and terrain and water read 0s.\n- `bloxdCloudSignedDistance` and `bloxdCloudSignedDistanceAhead` are one texture read too. A pack reading either makes the engine keep a second, 2 MB texture, filled after the cloud texture in one more pass over it, the same for every pack. The sky and models also wait for that pass's first compile, and terrain and water read 0s until it fills.\n\n## Textures a program reads\n\n- The cloud texture is one more of the 16 textures a program can read on most phones, counting the engine's, and so is the sky's table, which `bloxdSky` reads. Where the device takes the block atlas in one texture array, as most do, programs read fewer and stay well under that. Where it splits the atlas over several arrays, a model hook calling `bloxdShadow`, `bloxdSky` and noise reads up to 16, as can water's with `bloxdOpaqueBehind` too, and draws without the pack on a device allowing fewer. Reaching `bloxdCloudTexel` too, itself or through a sky hook reading it, adds one, and either signed distance one more again.\n\n## Water\n\n- `bloxdOpaqueBehind()` makes the engine split its main pass before water and copy the depth buffer, on frames with water in view.\n\n## Sky\n\n- In `bloxdSkyLight`, `bloxdDefaultSkyLight` costs what the sky costs without a pack while the game's settings for the Earth sky reach it as they are, `tint` aside: it reads the sky's colour from a table the engine fills when the sky changes. Changing another makes it work out the sky's scattering on every sky pixel: by Mali's offline compiler's estimate, 3.2 times the work on a Mali-G52 and 4 times on a G57.\n- A `bloxdSkyLight` drawing a sky of its own (space, a solid colour, a gradient or an image) starts from `bloxdDefaultSkyLight` and overwrites its colour: the GPU's compiler drops the Earth sky's work the new colour replaces, leaving the sky's table, which the engine redraws as the sun moves.\n- Each `bloxdSky` call under the Earth sky runs `bloxdSkyLight` on every pixel the hook runs on. Its `bloxdDefaultSkyLight` reads the sky's table there too, under the same rule as in the sky, so water, glass and metal reflecting the sky, or terrain fogged by it, cost one texture read for the Earth sky; changing its settings works out the scattering per pixel. In games with a skybox, it's one texture read.\n- `bloxdSetCloudCover` reads no stars in the hook: at night the engine adds them after the sky in a pass of its own, by the share the cover leaves clear, in place of the stars it draws anyway. By day (or at night under a game's opacity below 1), while the sun or moon is on screen, it draws once more, to show it by that share. Sky hooks that don't call it cost nothing more.\n\n## Sun shadows\n\n- Calling `bloxdShadow`, `bloxdAirShadow` or `bloxdAirShadowSteps` keeps a copy of the blocks around the player on the GPU, about 33 MB, and `bloxdShadow` adds up to 17 MB of player, mob and item shapes. Each `bloxdShadow` call walks from the fragment towards the sun, so long shadows at sunrise and sunset cost the most. A `bloxdAirShadow` call is one texture read. `bloxdAirShadowSteps(offset, count)` makes up to `count` of them, one per tap inside that range, and sets up once for all of them. Its `offset` is clamped to 0-1 and moves every tap that fraction of a step: pass a different value in 0-1 per pixel, such as a hash, to turn the bands a few taps leave into fine noise.\n",
            path: "performance",
            icon: "stopwatch",
            summary: "What each part of the API costs, and what costs nothing until a pack uses it.",
            layout: "article"
          }, {
            id: "shaderRules",
            file: "RULES.md",
            source: "# Rules\n\nThe compiler reports each of these at its file and line:\n- No bindings or entry points: no `@` attributes, `override`, `enable`, `requires` or `diagnostic`, and no `var<...>` but `var<private>` and `var<function>`. [The end of wgsl-api.wgsl](wgsl-api.wgsl#Not-available) lists what to use instead of textures, buffers and the rest.\n- Only `#define NAME`, `#ifdef`, `#ifndef`, `#else` and `#endif`, inside functions too. A `#define` takes no value (use a `const`), can't be inside a conditional, and applies to every file.\n- Names starting with `bloxd`, in any case, are the engine's: a pack can only declare one as a hook or a struct member. Names starting with `__`, WGSL's reserved words and WGSL's own names, such as `max`, are off limits too.\n- A `Bloxd*` struct can only be a parameter or return type, the type of an initialised `let` or `var`, or what a `ptr` points to. A pack can't construct one, as the API adds fields over time: start from a `bloxdDefault*` function or copy an input.\n- Hooks must have the signatures [Hooks](HOOKS.md) shows, though their parameter names are your own.\n- Calling `mix`, `smoothstep` or the other functions the start of `wgsl-api.wgsl` lists in a `const`, the starting value of a `var` outside a function, or a `switch` case gets a warning rather than an error: see [the top of wgsl-api.wgsl](wgsl-api.wgsl).\n\nAnything else goes: the compiler renames every name a pack declares, so none can collide with the engine's.\n",
            path: "rules",
            icon: "check",
            summary: "What the compiler rejects, which it reports at its file and line.",
            layout: "article"
          }],
          LG = Object.fromEntries(MG.flatMap((VV => VV.file ? [
            [VV.file, VV.id]
          ] : []))),
          jG = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function RG(VV) {
          return "methods" === VV || "callbacks" === VV || "settings" === VV
        }
        const eG = {
            readme: {
              icon: "code-block",
              summary: "Code blocks, boards and World Code, and the globals your code can use.",
              layout: "article"
            },
            snippets: {
              icon: "scroll",
              summary: "Ready-made code for common jobs, from moving players to running code every second.",
              layout: "snippets"
            },
            howTo: {
              icon: "book",
              summary: "Step-by-step guides for variations, plugins and full games.",
              layout: "article",
              navTitle: "All how-tos"
            },
            changelog: {
              icon: "calendar",
              summary: "What changed in the Code API, newest first.",
              layout: "changelog"
            },
            apiReference: {
              icon: "prompt",
              summary: "Every method on the api object, with parameters and return types.",
              layout: "methods"
            },
            callbacks: {
              icon: "bolt",
              summary: "Functions your world code defines to react to game events.",
              layout: "callbacks"
            },
            clientOptions: {
              icon: "player",
              summary: "Per-player options such as speed, health and camera.",
              layout: "settings",
              setterSnippet: (VV, GV) => `api.setClientOption(playerId, "${VV}", ${GV})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (VV, GV) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${VV}", ${GV})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (VV, GV) => `api.setMobSetting(mobId, "${VV}", ${GV})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (VV, GV) => `api.setVehicleSetting(vehicleId, "${VV}", ${GV})`
            },
            meshEntities: {
              icon: "mesh",
              summary: "Spawn mesh entities and throwables, and attach meshes to nodes.",
              layout: "article"
            },
            qte: {
              icon: "stopwatch",
              summary: "Quick time events: progress bars, timed clicks and rhythm games.",
              layout: "article"
            },
            dialogueVoices: {
              icon: "speech-bubble",
              summary: "The voices dialogue is read out in, with a playground for making voices of your own.",
              layout: "article",
              hasVoicePlayground: !0
            },
            particles: {
              icon: "sparkle",
              summary: "Particle textures and presets, with a live effect playground.",
              layout: "article",
              gallery: "particles",
              hasParticlePlayground: !0
            },
            sounds: {
              icon: "music",
              summary: "Every sound effect and song you can play.",
              layout: "article",
              gallery: "sounds"
            },
            icons: {
              icon: "heart",
              summary: "Icons for styled text, from Bloxd icons to Font Awesome.",
              layout: "article",
              gallery: "icons",
              hasTextPlayground: !0
            },
            skins: {
              icon: "shirt",
              summary: "Skin parts, NPC skins and poses for players.",
              layout: "article",
              gallery: "skins"
            },
            blockNames: {
              icon: "grass-block",
              summary: "Every block name, with its texture and variants.",
              layout: "article",
              gallery: "blocks"
            },
            itemNames: {
              icon: "pickaxe",
              summary: "Every item name, with its texture.",
              layout: "article",
              gallery: "items"
            }
          },
          gG = {
            Variations: {
              icon: "layers",
              summary: "Alternate versions of a custom game, and matchmaking players between them."
            },
            Plugins: {
              icon: "puzzle",
              summary: "Reusable first-party World Code features, imported from @plugins."
            },
            "Building a SessionBasedGame": {
              icon: "trophy",
              summary: "A full team game: lobby, teams, map voting, rounds and a winner."
            },
            "Interactable NPCs": {
              icon: "speech-bubble",
              summary: "Entities players talk to or use, such as shopkeepers and guards."
            },
            Dialogue: {
              icon: "volume",
              summary: "Lines of dialogue below the crosshair, read out a syllable at a time in a voice."
            },
            "Project schematics": {
              icon: "blueprint",
              summary: "Build whole chunks from schematics stored with your project."
            },
            "Monetise your game": {
              icon: "tag",
              summary: "Earn money from your game with products for SuperGems and memberships for MemberCores.",
              badge: "Beta"
            }
          };

        function YG(VV) {
          return VV.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function wG(VV) {
          let GV = !1;
          return VV.split("\n").map((VV => (VV.startsWith("```") && (GV = !GV), !GV && /^#{3,} /.test(VV) ? VV.slice(1) : VV))).join("\n")
        }

        function oG(VV, GV, FV) {
          const kV = FV.trimStart(),
            iV = kV.search(/\n\s*\n/);
          if (-1 === iV) throw new Error(`The "${VV}" How-To has a ${GV} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: GV,
            note: kV.slice(0, iV).replace(/\s*\n\s*/g, " ")
          }, kV.slice(iV).trimStart()]
        }

        function OG(VV) {
          return "readme" === VV ? "getting-started" : YG(VV)
        }
        const tG = "## Glossary of Referenced Types";
        const qG = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...CV.b.flatMap((VV => {
            const GV = {
              id: VV.id,
              slug: OG(VV.id),
              section: "codeApi",
              title: VV.title,
              markdown: VV.content,
              ...eG[VV.id]
            };
            if ("readme" === VV.id) return function(VV) {
              const GV = VV.markdown.indexOf(tG),
                FV = VV.markdown.indexOf("\n```", GV),
                kV = VV.markdown.indexOf("\n```", FV + 1);
              if (-1 === GV || -1 === FV || -1 === kV) throw new Error(`Getting started has no "${tG}" section with a code block`);
              const iV = VV.markdown.slice(GV + 31, FV).trim(),
                lV = [...JV(VV.markdown.slice(VV.markdown.indexOf("\n", FV + 1) + 1, kV))].map((VV => {
                  let [GV, FV] = VV;
                  return `## ${GV}\n\n\`\`\`ts\n${FV}\n\`\`\`\n`
                })),
                fV = VV.markdown.slice(VV.markdown.indexOf("\n", kV + 1) + 1);
              return [{
                ...VV,
                markdown: `${VV.markdown.slice(0,GV)}${fV}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${iV}\n\n${lV.join("\n")}`
              }]
            }(GV);
            if ("howTo" === VV.id) {
              const {
                parent: VV,
                guides: FV
              } = function(VV) {
                const [GV, ...FV] = VV.markdown.split(/^(?=## )/m), kV = [GV], iV = [];
                for (const fV of FV) {
                  var lV;
                  const GV = fV.indexOf("\n"),
                    FV = fV.slice(3, GV).trim(),
                    KV = fV.slice(GV + 1);
                  if (!KV.includes("```")) {
                    kV.push(fV);
                    continue
                  }
                  const {
                    badge: yV,
                    ...IV
                  } = null !== (lV = gG[FV]) && void 0 !== lV ? lV : {
                    icon: "lightbulb",
                    summary: `How to use ${FV.toLowerCase()} in World Code.`
                  }, [dV, XV] = yV ? oG(FV, yV, KV) : [void 0, KV];
                  iV.push({
                    section: VV.section,
                    id: `${VV.id}${FV.split(/[^A-Za-z0-9]+/).map((VV=>VV.charAt(0).toUpperCase()+VV.slice(1))).join("")}`,
                    slug: `${VV.slug}-${YG(FV)}`,
                    title: FV,
                    layout: "article",
                    sourceAnchor: (0, DV.t)(FV),
                    markdown: `# ${FV}\n\n${wG(XV)}`,
                    badge: dV,
                    ...IV
                  })
                }
                return {
                  parent: {
                    ...VV,
                    markdown: kV.join(""),
                    childPageIds: iV.map((VV => VV.id))
                  },
                  guides: iV
                }
              }(GV);
              return [VV, ...FV]
            }
            return [GV]
          })), ... function() {
            const VV = MG.map((VV => {
              var GV, FV;
              let {
                id: kV,
                file: iV,
                path: lV,
                source: fV,
                build: KV,
                ...yV
              } = VV;
              const IV = function(VV) {
                  return VV.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((VV, GV, FV) => {
                    var kV;
                    const iV = null !== (kV = LG[GV]) && void 0 !== kV ? kV : jG[GV];
                    if (!iV) throw new Error(`A link to ${GV}, which isn't a docs page`);
                    return `](#${iV}${FV?`-${FV}`:""})`
                  }))
                }(null !== fV && void 0 !== fV ? fV : ""),
                dV = function(VV) {
                  return VV.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${LG["BLOCK_TEXTURES.md"]})`)
                }(KV ? KV(IV) : IV),
                XV = null === (GV = /^# (.+)$/m.exec(dV)) || void 0 === GV || null === (FV = GV[1]) || void 0 === FV ? void 0 : FV.trim();
              if (!XV) throw new Error(`The shader docs page ${kV} has no # title`);
              return {
                id: kV,
                slug: lV ? `${KG}/${lV}` : KG,
                title: XV,
                markdown: dV,
                section: "shaders",
                ...yV
              }
            }));
            return VV[0].cardPageIds = VV.slice(1).map((VV => VV.id)), VV
          }()],
          AG = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...qG.filter((VV => void 0 !== VV.sourceAnchor)).map((VV => VV.id))]
          }, {
            title: "Reference",
            section: "codeApi",
            pageIds: ["apiReference", "callbacks", "clientOptions", "types"]
          }, {
            title: "Settings",
            section: "codeApi",
            pageIds: ["entitySettings", "mobSettings", "vehicleSettings"]
          }, {
            title: "Systems",
            section: "codeApi",
            pageIds: ["meshEntities", "qte", "dialogueVoices"]
          }, {
            title: "Assets",
            section: "codeApi",
            pageIds: ["particles", "sounds", "icons", "skins", "blockNames", "itemNames"]
          }, {
            title: "Shaders",
            section: "shaders",
            pageIds: qG.filter((VV => "shaders" === VV.section)).map((VV => VV.id))
          }];

        function TG(VV) {
          return qG.find((GV => GV.id === VV))
        }
        const cG = new Map;

        function pG(VV) {
          let GV = cG.get(VV.id);
          return GV || (GV = (0, DV.z)(VV.markdown, "changelog" === VV.layout ? 3 : 2), cG.set(VV.id, GV)), GV
        }

        function aG(VV, GV) {
          return pG(VV).sections.some((VV => VV.heading.anchor === GV || VV.blocks.some((VV => "heading" === VV.kind && VV.anchor === GV))))
        }

        function BG(VV) {
          const [GV, ...FV] = VV.replace(/^#/, "").split("-"), kV = qG.find((VV => VV.id === GV));
          if (!kV) return null;
          const iV = FV.length > 0 ? (0, DV.t)(FV.join("-")) : "";
          for (const fV of null !== (lV = kV.childPageIds) && void 0 !== lV ? lV : []) {
            var lV;
            const VV = TG(fV);
            if (VV.sourceAnchor === iV) return {
              page: VV,
              anchor: ""
            };
            if (aG(VV, iV)) return {
              page: VV,
              anchor: iV
            }
          }
          return {
            page: kV,
            anchor: iV
          }
        }
        const mG = {
          Examples: {
            pageId: "snippets",
            anchor: ""
          },
          Notes: {
            pageId: "readme",
            anchor: "Globals"
          },
          "Glossary-of-Referenced-Types": {
            pageId: "types",
            anchor: ""
          }
        };

        function DG(VV, GV) {
          let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const kV = GV.slug ? `${VV}/${GV.slug}` : VV;
          return FV ? `${kV}#${FV}` : kV
        }
        var CG = FV(7818);
        const UG = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          JG = new Set(["GameApi", "Console", "_TypeOf"]),
          EG = 4;

        function uG(VV) {
          let GV = VV.length;
          for (; GV > 0 && "" === VV[GV - 1].trim();) GV--;
          return VV.slice(0, GV)
        }

        function rG(VV) {
          var GV;
          const FV = uG(VV);
          if (null === (GV = FV.at(-1)) || void 0 === GV || !GV.trimEnd().endsWith("*/")) return {
            lines: FV,
            doc: ""
          };
          const kV = FV.findLastIndex((VV => VV.startsWith("/**")));
          return -1 === kV ? {
            lines: FV,
            doc: ""
          } : {
            lines: uG(FV.slice(0, kV)),
            doc: FV.slice(kV).join("\n")
          }
        }

        function ZG(VV) {
          var GV;
          const FV = VV.split("\n"),
            kV = FV.flatMap(((VV, GV) => UG.test(VV) ? [GV] : []));
          let iV = rG(FV.slice(0, null !== (GV = kV[0]) && void 0 !== GV ? GV : FV.length)).doc;
          return kV.map(((VV, GV) => {
            var lV;
            const fV = rG(FV.slice(VV, null !== (lV = kV[GV + 1]) && void 0 !== lV ? lV : FV.length)),
              KV = {
                name: FV[VV].match(UG)[1],
                doc: iV,
                lines: fV.lines
              };
            return iV = fV.doc, KV
          }))
        }

        function WG(VV) {
          var GV;
          const FV = VV.match(/^readonly \[([\s\S]*)\]$/);
          return FV ? null !== (GV = FV[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== GV ? GV : [] : null
        }

        function vG(VV) {
          if (!VV.startsWith("{") || !VV.endsWith("}")) return null;
          const GV = {
              keys: [],
              values: []
            },
            FV = VV => {
              const FV = VV.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              FV && (GV.keys.push(FV[1].startsWith('"') ? FV[1] : `"${FV[1]}"`), GV.values.push(FV[2].trim()))
            };
          let kV = 0,
            iV = "";
          for (const lV of VV.slice(1, -1)) "{[(".includes(lV) ? kV++ : "}])".includes(lV) && kV--, ";" === lV && 0 === kV ? (FV(iV), iV = "") : iV += lV;
          return FV(iV), GV
        }

        function SG(VV) {
          return VV.length > EG ? `\n\t| ${VV.join("\n\t| ")}` : VV.join(" | ")
        }

        function PG(VV, GV) {
          const FV = function(VV, GV) {
            return VV.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((VV, FV) => {
              var kV;
              const iV = null === (kV = GV.get(FV)) || void 0 === kV ? void 0 : kV.object;
              return iV ? SG(iV.values) : VV
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((VV, FV) => {
              var kV, iV;
              const lV = null === (kV = GV.get(FV)) || void 0 === kV || null === (iV = kV.object) || void 0 === iV ? void 0 : iV.values.map(WG);
              return null !== lV && void 0 !== lV && lV.every((VV => null !== VV)) ? SG([...new Set(lV.flat())]) : VV
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((VV, FV) => {
              var kV;
              const iV = null === (kV = GV.get(FV)) || void 0 === kV ? void 0 : kV.members;
              return iV ? SG(iV) : VV
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((VV, FV) => {
              var kV;
              const iV = null === (kV = GV.get(FV)) || void 0 === kV ? void 0 : kV.object;
              return iV ? SG(iV.keys) : VV
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((VV, FV) => {
              var kV, iV;
              return null !== (kV = null === (iV = GV.get(FV)) || void 0 === iV ? void 0 : iV.text) && void 0 !== kV ? kV : VV
            }))
          }(VV.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), GV);
          return [VV.doc, FV].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function HG(VV) {
          const GV = ZG(VV),
            FV = function(VV) {
              const GV = new Map,
                FV = VV.find((VV => "_TypeOf" === VV.name));
              let kV = null;
              const iV = () => {
                if (kV) {
                  const VV = kV.lines.join("\n");
                  GV.set(kV.name, {
                    text: VV,
                    members: WG(VV),
                    object: vG(VV)
                  })
                }
              };
              for (const lV of FV.lines.slice(1, -1)) {
                const VV = lV.match(/^\t([\w$]+): (.+)$/);
                VV ? (iV(), kV = {
                  name: VV[1],
                  lines: [VV[2]]
                }) : kV && kV.lines.push(lV.replace(/^\t/, ""))
              }
              return iV(), GV
            }(GV),
            kV = new Map;
          for (const iV of GV) JG.has(iV.name) || kV.has(iV.name) || kV.set(iV.name, PG(iV, FV));
          return kV
        }
        let nG, xG, sG;

        function NG() {
          return xG ??= function(VV) {
            const GV = ZG(VV).find((VV => "GameApi" === VV.name)),
              FV = new Map,
              kV = GV.lines;
            for (let lV = 0; lV < kV.length; lV++) {
              var iV;
              if (!kV[lV].trimStart().startsWith("/**")) continue;
              const VV = lV;
              for (; lV < kV.length && !kV[lV].includes("*/");) lV++;
              const GV = null === (iV = kV[lV + 1]) || void 0 === iV ? void 0 : iV.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!GV) continue;
              let fV = null;
              const KV = [];
              let yV = "description",
                IV = !1;
              for (const FV of kV.slice(VV, lV + 1).join("\n").split("\n").map((VV => VV.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const VV = FV.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                VV ? (fV = VV[1].trim(), yV = "deprecation") : FV.startsWith("@") ? (yV = "otherTag", IV = !0) : "" === FV.trim() ? IV || (yV = "description", KV.push(FV)) : "deprecation" !== yV || /^[A-Z]/.test(FV.trim()) ? "otherTag" !== yV && (yV = "description", KV.push(FV)) : fV = `${fV} ${FV.trim()}`.trim()
              }
              FV.set(GV[1], {
                deprecation: fV,
                description: KV.join("\n").trim()
              })
            }
            return FV
          }(CG.default), xG
        }

        function zG() {
          if (!sG) {
            sG = new Map;
            for (const VV of qG) {
              const GV = (0, DV.v)(pG(VV)).flatMap((VV => VV.blocks));
              for (const VV of (0, DV.l)(GV))
                if ("ts" === VV.lang || "typescript" === VV.lang)
                  for (const [GV, FV] of JV(VV.code)) sG.set(GV, FV)
            }
            for (const [VV, GV] of(nG ??= HG(CG.default), nG)) sG.has(VV) || sG.set(VV, GV)
          }
          return sG
        }
        const bG = {
            BlockName: "blockNames",
            BlockNameOrId: "blockNames",
            ItemName: "itemNames",
            Song: "sounds",
            ParticlePresetId: "particles",
            PlayerPose: "skins",
            IngameIconName: "icons",
            ClientOptions: "clientOptions",
            ClientOption: "clientOptions",
            OtherEntitySettings: "entitySettings",
            OtherEntitySetting: "entitySettings",
            MobSettings: "mobSettings",
            MobSetting: "mobSettings",
            VehicleSetting: "vehicleSettings",
            SettableVehicleSetting: "vehicleSettings"
          },
          hG = new Map;

        function QG() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            GV = hG.get(VV);
          if (!GV) {
            GV = new Map;
            const FV = (VV, FV) => {
              GV.has(VV) || GV.set(VV, FV)
            };
            for (const GV of qG)
              if (GV.section === VV)
                for (const VV of pG(GV).sections)
                  if (RG(GV.layout)) FV(VV.heading.text, {
                    pageId: GV.id,
                    anchor: VV.heading.anchor
                  });
                  else if ("wgsl" === GV.layout)
              for (const kV of kG(VV).cards)
                for (const VV of kV.heading.text.split(", ")) FV(VV, {
                  pageId: GV.id,
                  anchor: kV.heading.anchor
                });
            hG.set(VV, GV)
          }
          return GV
        }

        function VF(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const FV = "shaders" === GV ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            kV = VV.trim().match(FV);
          return kV ? QG(GV).get(kV[1]) : void 0
        }
        var GF = FV(1672);
        const FF = (0, kV.createContext)("/docs"),
          kF = (0, kV.createContext)("codeApi"),
          iF = (0, kV.createContext)(null),
          lF = (0, kV.createContext)(!1),
          fF = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function KF(VV) {
          const GV = VV.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return GV ? GV[1] : null
        }

        function yF(VV) {
          let {
            colour: GV
          } = VV;
          return (0, jV.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: GV
            },
            "aria-hidden": "true"
          })
        }

        function IF(VV) {
          const GV = [];
          let FV = 0;
          for (const kV of VV.matchAll(fF)) GV.push(VV.slice(FV, kV.index), (0, jV.jsx)(yF, {
            colour: kV[0]
          }), kV[0]), FV = kV.index + kV[0].length;
          return GV.push(VV.slice(FV)), GV
        }

        function dF(VV) {
          let {
            href: GV,
            children: FV
          } = VV;
          const iV = (0, kV.useContext)(FF);
          if (GV.startsWith("#")) {
            const VV = BG(GV);
            if (VV) return (0, jV.jsx)(fV.d, {
              to: DG(iV, VV.page, VV.anchor),
              children: (0, jV.jsx)(lF.Provider, {
                value: !0,
                children: FV
              })
            })
          }
          return (0, jV.jsx)("a", {
            href: GV,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, jV.jsx)(lF.Provider, {
              value: !0,
              children: FV
            })
          })
        }

        function XF(VV) {
          let {
            code: GV
          } = VV;
          const FV = (0, kV.useContext)(FF),
            iV = (0, kV.useContext)(kF);
          if ((0, kV.useContext)(lF)) return (0, jV.jsx)("code", {
            className: "DocsInlineCode",
            children: GV
          });
          if ("codeApi" === iV && zG().has(GV)) return (0, jV.jsx)(RF, {
            type: GV
          });
          const lV = VF(GV, iV);
          if (lV) return (0, jV.jsx)(fV.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: DG(FV, TG(lV.pageId), lV.anchor),
            children: GV
          });
          const KV = KF(GV);
          return (0, jV.jsxs)("code", {
            className: "DocsInlineCode",
            children: [KV && (0, jV.jsx)(yF, {
              colour: KV
            }), GV]
          })
        }

        function MF(VV) {
          let {
            text: GV
          } = VV;
          const FV = [];
          let iV = 0;
          for (const kV of GV.matchAll(DV.h)) {
            kV.index > iV && FV.push(...IF(GV.slice(iV, kV.index)));
            const [, VV, lV, fV, KV, yV] = kV;
            VV ? FV.push((0, jV.jsx)(XF, {
              code: (0, DV.n)(VV, lV)
            })) : fV ? FV.push((0, jV.jsx)("strong", {
              children: (0, jV.jsx)(MF, {
                text: fV
              })
            })) : FV.push((0, jV.jsx)(dF, {
              href: yV,
              children: (0, jV.jsx)(MF, {
                text: KV
              })
            })), iV = kV.index + kV[0].length
          }
          return iV < GV.length && FV.push(...IF(GV.slice(iV))), (0, jV.jsx)(jV.Fragment, {
            children: FV.map(((VV, GV) => (0, jV.jsx)(kV.Fragment, {
              children: VV
            }, GV)))
          })
        }
        const LF = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          jF = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function RF(VV) {
          let {
            type: GV
          } = VV;
          const FV = zG(),
            iV = [];
          for (const kV of GV.trim().matchAll(LF)) {
            const [VV, GV, lV, fV, KV] = kV;
            GV ? iV.push((0, jV.jsx)("span", {
              className: "DocsTypeString",
              children: VV
            })) : lV && FV.has(lV) ? iV.push((0, jV.jsx)(wF, {
              name: lV,
              definition: FV.get(lV)
            })) : lV ? iV.push((0, jV.jsx)("span", {
              className: jF.has(lV) ? "DocsTypeKeyword" : "DocsTypeName",
              children: VV
            })) : fV ? iV.push((0, jV.jsx)("span", {
              className: "DocsTypeNumber",
              children: VV
            })) : KV ? iV.push(" ") : iV.push((0, jV.jsx)("span", {
              className: "DocsTypePunctuation",
              children: VV
            }))
          }
          return (0, jV.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: iV.map(((VV, GV) => (0, jV.jsx)(kV.Fragment, {
              children: VV
            }, GV)))
          })
        }
        const eF = 480,
          gF = 6;
        let YF = 0;

        function wF(VV) {
          let {
            name: GV,
            definition: FV
          } = VV;
          const iV = (0, kV.useContext)(FF),
            lV = bG[GV],
            KV = (0, kV.useRef)(null),
            yV = (0, kV.useRef)(null),
            dV = (0, kV.useRef)(null),
            [XV, MV] = (0, kV.useState)(!1),
            [LV, RV] = (0, kV.useState)(null),
            gV = (0, kV.useRef)(),
            YV = (0, kV.useContext)(iF),
            [wV] = (0, kV.useState)((() => "DocsTypePopover-" + YF++)),
            oV = () => {
              clearTimeout(gV.current), MV(!0)
            },
            OV = () => {
              clearTimeout(gV.current), gV.current = setTimeout((() => {
                MV(!1)
              }), 120)
            };
          return (0, kV.useEffect)((() => {
            if (!XV) return;
            const VV = VV => {
              if ("Escape" === VV.key) {
                var GV, FV;
                if (null !== (GV = yV.current) && void 0 !== GV && GV.contains(document.activeElement)) null === (FV = KV.current) || void 0 === FV || FV.focus();
                MV(!1)
              }
            };
            return document.addEventListener("keydown", VV), () => {
              document.removeEventListener("keydown", VV)
            }
          }), [XV]), (0, kV.useEffect)((() => () => {
            clearTimeout(gV.current)
          }), []), (0, kV.useLayoutEffect)((() => {
            if (!XV || !KV.current || !yV.current) return void RV(null);
            const VV = KV.current.getBoundingClientRect(),
              GV = yV.current.offsetHeight,
              FV = Math.min(eF, window.innerWidth - 32),
              kV = Math.min(Math.max(16, VV.left), window.innerWidth - FV - 16),
              iV = VV.bottom + gF + GV < window.innerHeight;
            RV({
              left: kV,
              top: iV ? VV.bottom + gF : Math.max(16, VV.top - gF - GV)
            })
          }), [XV]), (0, jV.jsxs)(jV.Fragment, {
            children: [(0, jV.jsx)("button", {
              type: "button",
              ref: KV,
              className: "DocsTypeLink",
              "aria-expanded": XV,
              "aria-describedby": XV ? wV : void 0,
              onMouseEnter: oV,
              onMouseLeave: OV,
              onFocus: oV,
              onBlur: OV,
              onKeyDown: VV => {
                "Tab" === VV.key && !VV.shiftKey && dV.current && (VV.preventDefault(), dV.current.focus())
              },
              onClick: oV,
              children: GV
            }), XV && (0, IV.createPortal)((0, jV.jsxs)("span", {
              ref: yV,
              id: wV,
              className: "DocsTypePopover",
              role: "tooltip",
              style: LV ? {
                left: LV.left,
                top: LV.top,
                maxWidth: eF
              } : {
                visibility: "hidden"
              },
              onMouseEnter: oV,
              onMouseLeave: OV,
              onFocus: oV,
              onBlur: OV,
              children: [(0, jV.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, jV.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: GV
                }), lV && (0, jV.jsxs)(fV.d, {
                  ref: dV,
                  className: "DocsTypePopoverLink",
                  to: DG(iV, TG(lV)),
                  onClick: () => {
                    MV(!1)
                  },
                  onKeyDown: VV => {
                    if ("Tab" === VV.key) {
                      var GV;
                      if (VV.preventDefault(), VV.shiftKey || !KV.current || ! function(VV, GV) {
                          const FV = [...document.querySelectorAll(GF.b)],
                            kV = FV.slice(FV.indexOf(VV) + 1).find((VV => VV.getClientRects().length > 0 && !(null !== GV && void 0 !== GV && GV.contains(VV))));
                          return null === kV || void 0 === kV || kV.focus(), void 0 !== kV
                        }(KV.current, yV.current)) null === (GV = KV.current) || void 0 === GV || GV.focus();
                      VV.shiftKey || MV(!1)
                    }
                  },
                  children: [TG(lV).title, (0, jV.jsx)(eV, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, jV.jsx)(mV, {
                lang: "ts",
                code: FV,
                compact: !0
              })]
            }), null !== YV && void 0 !== YV ? YV : document.body)]
          })
        }

        function oF(VV) {
          let {
            label: GV,
            isTitle: FV = !1
          } = VV;
          return (0, jV.jsx)("span", {
            className: lV()("DocsBadge", {
              Title: FV
            }),
            children: GV
          })
        }
        var OF = FV(948),
          tF = FV(7827),
          qF = FV(7832),
          AF = FV(7840);
        const TF = {
          progressBar: {
            bi: 30,
            Qi: .075,
            Vl: 5,
            Gl: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Fl: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            il: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            fl: !0,
            scale: 3,
            rotation: 15,
            Kl: !1
          },
          gravityBar: {
            bi: 30,
            Il: .25,
            dl: 3,
            Xl: .8,
            gravity: 1,
            Ml: 1.5,
            Ll: 8,
            jl: 4,
            Gl: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            el: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Yl: 5,
            wl: 1200,
            ol: .15,
            Ol: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var cF = FV(481),
          pF = FV(2626);

        function aF(VV) {
          return VV.startsWith("fa-")
        }
        const BF = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          mF = {
            text: "Text",
            icon: {
              icon: "Pixelated Heart"
            },
            progressBar: {
              type: "ProgressBar",
              progress: .5
            },
            keyBinding: {
              type: "StyledKeyBinding",
              action: "jump"
            }
          };

        function DF(VV) {
          return "string" === typeof VV ? "text" : "entityName" in VV || "translationKey" in VV ? "other" : (0, cF.ac)(VV) ? "progressBar" : (0, cF.Zb)(VV) ? "keyBinding" : "icon" in VV ? "icon" : "str" in VV && "string" === typeof VV.str ? "text" : "other"
        }
        const CF = [{
            path: ["style", "color"],
            label: "Colour",
            field: {
              kind: "colour"
            },
            defaultText: "The surrounding text's"
          }, {
            path: ["style", "fontSize"],
            label: "Font size",
            field: {
              kind: "size"
            },
            defaultText: "1em"
          }, {
            path: ["style", "fontWeight"],
            label: "Font weight",
            field: {
              kind: "choice",
              options: ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]
            },
            defaultText: "normal"
          }, {
            path: ["style", "fontStyle"],
            label: "Font style",
            field: {
              kind: "choice",
              options: ["normal", "italic"]
            },
            defaultText: "normal"
          }, {
            path: ["style", "opacity"],
            label: "Opacity",
            field: {
              kind: "fraction"
            },
            defaultText: "1"
          }],
          UF = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...CF],
            icon: [{
              path: ["icon"],
              label: "Icon",
              field: {
                kind: "icon"
              },
              isRequired: !0
            }, {
              path: ["style", "color"],
              label: "Colour",
              field: {
                kind: "colour"
              },
              defaultText: "None, or the text's for Font Awesome"
            }, {
              path: ["style", "fontSize"],
              label: "Size",
              field: {
                kind: "size"
              },
              defaultText: "1.8em"
            }, {
              path: ["style", "opacity"],
              label: "Opacity",
              field: {
                kind: "fraction"
              },
              defaultText: "1"
            }],
            progressBar: [{
              path: ["progress"],
              label: "Progress",
              field: {
                kind: "fraction"
              },
              isRequired: !0
            }, {
              path: ["width"],
              label: "Width",
              field: {
                kind: "size"
              },
              defaultText: "4em"
            }, {
              path: ["height"],
              label: "Height",
              field: {
                kind: "size"
              },
              defaultText: "0.7em"
            }, {
              path: ["colours"],
              label: "Fill colours",
              field: {
                kind: "colours"
              },
              defaultText: "#ffffff"
            }, {
              path: ["backgroundColour"],
              label: "Track colour",
              field: {
                kind: "colour"
              },
              defaultText: "rgba(0, 0, 0, 0.45)"
            }],
            keyBinding: [{
              path: ["action"],
              label: "Action",
              field: {
                kind: "choice",
                options: pF.i
              },
              isRequired: !0
            }, ...CF],
            other: []
          };

        function JF(VV) {
          return "string" === typeof VV ? {
            str: VV
          } : VV
        }

        function EF(VV, GV) {
          let FV = JF(VV);
          for (const kV of GV) FV = FV && "object" === typeof FV ? FV[kV] : void 0;
          return FV
        }

        function uF(VV, GV, FV) {
          const kV = (VV, iV) => {
            var lV;
            const fV = GV[iV],
              KV = {
                ...VV
              };
            if (iV === GV.length - 1) return void 0 === FV ? delete KV[fV] : KV[fV] = FV, KV;
            const yV = kV(null !== (lV = VV[fV]) && void 0 !== lV ? lV : {}, iV + 1);
            return 0 === Object.keys(yV).length ? delete KV[fV] : KV[fV] = yV, KV
          };
          return function(VV) {
            const GV = Object.keys(VV);
            return "string" === typeof VV.str && 1 === GV.length ? VV.str : VV
          }(kV(JF(VV), 0))
        }

        function rF(VV, GV) {
          const FV = DF(VV),
            kV = UF[FV].find((VV => VV.path.join(".") === GV.join("."))),
            iV = null !== kV && void 0 !== kV && kV.isRequired && "other" !== FV ? EF(mF[FV], GV) : void 0;
          return uF(VV, GV, iV)
        }

        function ZF(VV) {
          switch (DF(VV)) {
            case "text":
              return String(EF(VV, ["str"]));
            case "icon":
              return String(EF(VV, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(EF(VV,["progress"])))}%`;
            case "keyBinding":
              return String(EF(VV, ["action"]));
            case "other":
              return JSON.stringify(VV)
          }
        }
        const WF = /^[A-Za-z_$][\w$]*$/;

        function vF(VV) {
          if (Array.isArray(VV)) return `[${VV.map(vF).join(", ")}]`;
          if (VV && "object" === typeof VV) {
            const GV = Object.entries(VV).map((VV => {
              let [GV, FV] = VV;
              return `${WF.test(GV)?GV:JSON.stringify(GV)}: ${vF(FV)}`
            }));
            return 0 === GV.length ? "{}" : `{ ${GV.join(", ")} }`
          }
          return JSON.stringify(VV)
        }

        function SF(VV) {
          const GV = VV.map(vF),
            FV = `[${GV.join(", ")}]`;
          return FV.length <= 60 ? FV : `[\n${GV.map((VV=>`    ${VV},`)).join("\n")}\n]`
        }
        const PF = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function HF(VV) {
          let GV = "";
          for (let iV = 0; iV < VV.length; iV++) {
            const lV = VV[iV];
            if ("\\" === lV) {
              var FV;
              const kV = null !== (FV = VV[iV + 1]) && void 0 !== FV ? FV : "";
              GV += "'" === kV ? "'" : lV + kV, iV++
            } else if ('"' === lV) GV += '\\"';
            else {
              var kV;
              GV += null !== (kV = PF[lV]) && void 0 !== kV ? kV : lV
            }
          }
          return `"${GV}"`
        }

        function nF(VV) {
          if ("string" === typeof VV) return !0;
          if (!VV || "object" !== typeof VV || Array.isArray(VV)) return !1;
          const GV = VV;
          return "ProgressBar" === GV.type ? "number" === typeof GV.progress : "StyledKeyBinding" === GV.type ? pF.i.includes(GV.action) : "string" === typeof GV.icon || "string" === typeof GV.str || "string" === typeof GV.entityName || "string" === typeof GV.translationKey
        }

        function xF(VV) {
          let GV;
          try {
            GV = function(VV) {
              let GV = "",
                FV = "",
                kV = 0;
              const iV = () => {
                GV += FV.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), FV = ""
              };
              for (; kV < VV.length;) {
                const lV = VV.slice(kV).search(/["'`]|\/\//);
                if (-1 === lV) {
                  FV += VV.slice(kV);
                  break
                }
                FV += VV.slice(kV, kV + lV);
                const fV = kV + lV,
                  KV = VV[fV];
                if ("/" === KV) {
                  const GV = VV.indexOf("\n", fV);
                  kV = -1 === GV ? VV.length : GV;
                  continue
                }
                if (iV(), "`" === KV) throw new Error("Use quotes rather than template strings.");
                let yV = fV + 1;
                for (; yV < VV.length && VV[yV] !== KV;) yV += "\\" === VV[yV] ? 2 : 1;
                if (yV >= VV.length) throw new Error("A string is missing its closing quote.");
                const IV = VV.slice(fV + 1, yV);
                GV += HF(IV), kV = yV + 1
              }
              return iV(), JSON.parse(GV)
            }(VV.trim())
          } catch (kV) {
            return {
              parts: null,
              error: kV instanceof SyntaxError ? "This isn't a valid array yet." : kV.message
            }
          }
          if (!Array.isArray(GV)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const FV = GV.findIndex((VV => !nF(VV)));
          return -1 !== FV ? {
            parts: null,
            error: `Part ${FV+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: GV,
            error: null
          }
        }
        const sF = 1 / OF.h.clientTicksPerSecond,
          NF = 700,
          zF = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          bF = {
            progressBar: TF.progressBar.Fl,
            timedClick: TF.timedClick.icon,
            gravityBar: TF.gravityBar.icon,
            precisionBar: TF.precisionBar.icon,
            rhythmClick: TF.rhythmClick.icon
          };

        function hF(VV) {
          let {
            type: GV
          } = VV;
          const [FV, iV] = (0, kV.useState)("ready"), [fV, KV] = (0, kV.useState)(1), [yV, IV] = (0, kV.useState)(!0), dV = (0, kV.useRef)(null), XV = (0, kV.useRef)(null), MV = (0, kV.useRef)(null), LV = (0, kV.useRef)(new Set), RV = (0, kV.useRef)(!1), gV = bF[GV], YV = (0, kV.useMemo)((() => ({
            getState: () => {
              var VV, GV;
              return null !== (VV = null === (GV = MV.current) || void 0 === GV ? void 0 : GV.getState()) && void 0 !== VV ? VV : zF
            },
            onFrame: VV => (LV.current.add(VV), () => {
              LV.current.delete(VV)
            })
          })), []);
          (0, kV.useEffect)((() => {
            const VV = dV.current,
              GV = XV.current;
            if (!VV || !GV) return;
            const FV = new ResizeObserver((() => {
              KV(VV.clientWidth / Math.max(1, GV.offsetWidth))
            }));
            return FV.observe(VV), () => {
              FV.disconnect()
            }
          }), []), (0, kV.useEffect)((() => {
            var VV;
            if ("playing" !== FV) return;
            let kV = !1;
            const lV = new AF.d[GV](TF[GV], (VV => {
              kV = !0, IV(!1), iV(VV ? "succeeded" : "failed")
            }), (() => {}));
            MV.current = lV;
            let fV = 0,
              KV = performance.now(),
              yV = requestAnimationFrame((function VV(GV) {
                for (fV += Math.min(.25, (GV - KV) / 1e3), KV = GV; fV >= sF && !kV;) fV -= sF, lV.handleTick(sF);
                for (const FV of LV.current) FV();
                kV || (yV = requestAnimationFrame(VV))
              }));
            return null === (VV = dV.current) || void 0 === VV || VV.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(yV), lV.tearDown(), MV.current = null, RV.current = !1
            }
          }), [FV, GV]), (0, kV.useEffect)((() => {
            if (yV) return;
            const VV = setTimeout((() => {
              IV(!0)
            }), NF);
            return () => {
              clearTimeout(VV)
            }
          }), [yV]);
          const wV = VV => {
            var GV;
            "playing" === FV && RV.current !== VV && (RV.current = VV, null === (GV = MV.current) || void 0 === GV || GV.handleMouseInput(VV))
          };
          return (0, jV.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, jV.jsxs)("div", {
              ref: dV,
              className: lV()("DocsQteStage", {
                Playing: "playing" === FV
              }),
              tabIndex: "playing" === FV ? 0 : -1,
              role: "playing" === FV ? "button" : void 0,
              "aria-label": "playing" === FV ? `${GV} quick time event: click or press Space` : void 0,
              onPointerDown: VV => {
                0 === VV.button && wV(!0)
              },
              onPointerUp: () => {
                wV(!1)
              },
              onPointerLeave: () => {
                wV(!1)
              },
              onPointerCancel: () => {
                wV(!1)
              },
              onKeyDown: VV => {
                "playing" !== FV || " " !== VV.key && "Enter" !== VV.key || (VV.preventDefault(), wV(!0))
              },
              onKeyUp: VV => {
                "playing" !== FV || " " !== VV.key && "Enter" !== VV.key || wV(!1)
              },
              children: [(0, jV.jsx)("div", {
                ref: XV,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${fV})`
                },
                children: "playing" === FV && (0, jV.jsx)(qF.c.Provider, {
                  value: YV,
                  children: (0, jV.jsx)(tF.d, {
                    qte: {
                      type: GV,
                      parameters: TF[GV]
                    }
                  })
                })
              }), "playing" !== FV && (0, jV.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== FV && (0, jV.jsxs)("div", {
                  className: lV()("DocsQteResult", "succeeded" === FV ? "Succeeded" : "Failed"),
                  children: [(0, jV.jsx)(eV, {
                    name: "succeeded" === FV ? "check" : "cross",
                    isTinted: !0
                  }), (0, jV.jsx)("span", {
                    children: "succeeded" === FV ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, jV.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !yV,
                  onClick: () => {
                    iV("playing")
                  },
                  children: [(0, jV.jsx)(eV, {
                    name: "ready" === FV ? "play" : "replay"
                  }), (0, jV.jsx)("span", {
                    children: "ready" === FV ? `Try ${GV}` : "Play again"
                  })]
                })]
              })]
            }), gV && !aF(gV) && (0, jV.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, jV.jsx)("code", {
                children: gV
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function QF(VV) {
          let {
            level: GV,
            text: FV,
            anchor: kV,
            className: iV
          } = VV;
          const fV = `h${Math.min(GV,6)}`;
          return (0, jV.jsxs)(fV, {
                id: kV,
                className: lV()("DocsHeading", iV),
                children: [(0, jV.jsx)(MF, {
                      text: FV
                    }), (0, jV.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${kV}`,
                        "aria-label": `Link to ${FV.replace(/`/g,"")}`,children:"#"})]})}function Vk(VV){let{items:GV,ordered:FV}=VV;const kV=FV?"ol":"ul";return(0,jV.jsx)(kV,{className:"DocsList",children:GV.map(((VV,GV)=>(0,jV.jsxs)("li",{children:[(0,jV.jsx)(MF,{text:VV.text}),VV.children.length>0&&(0,jV.jsx)(Vk,{items:VV.children,ordered:FV})]},GV)))})}function Gk(VV){const GV=VV[0],FV="paragraph"===(null===GV||void 0===GV?void 0:GV.kind)?GV.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(FV)?"warning":/^\*\*(tip|prefer)/.test(FV)?"tip":"note"}function Fk(VV){let{block:GV}=VV;switch(GV.kind){case"heading":return(0,jV.jsx)(QF,{level:GV.level,text:GV.text,anchor:GV.anchor});case"paragraph":return(0,jV.jsx)("p",{children:(0,jV.jsx)(MF,{text:GV.text})});case"code":{const VV="ts"===GV.lang?function(VV){const GV=VV.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return GV&&Object.hasOwn(TF,GV[1])?GV[1]:null}(GV.code):null;return(0,jV.jsxs)(jV.Fragment,{children:[(0,jV.jsx)(mV,{code:GV.code,lang:GV.lang}),VV&&(0,jV.jsx)(hF,{type:VV})]})}case"table":return(0,jV.jsx)("div",{className:"DocsTableScroll",children:(0,jV.jsxs)("table",{className:"DocsTable",children:[(0,jV.jsx)("thead",{children:(0,jV.jsx)("tr",{children:GV.header.map(((VV,GV)=>(0,jV.jsx)("th",{children:(0,jV.jsx)(MF,{text:VV})},GV)))})}),(0,jV.jsx)("tbody",{children:GV.rows.map(((VV,GV)=>(0,jV.jsx)("tr",{children:VV.map(((VV,GV)=>(0,jV.jsx)("td",{children:(0,jV.jsx)(MF,{text:VV})},GV)))},GV)))})]})});case"list":return(0,jV.jsx)(Vk,{items:GV.items,ordered:GV.ordered});case"quote":return(0,jV.jsx)("aside",{className:lV()("DocsCallout",Gk(GV.blocks)),children:(0,jV.jsx)(kk,{blocks:GV.blocks})});case"image":return(0,jV.jsx)("img",{className:"DocsImage",src:GV.src,alt:GV.alt,loading:"lazy"});case"rule":return(0,jV.jsx)("hr",{className:"DocsRule"})}}function kk(VV){let{blocks:GV}=VV;return(0,jV.jsx)(jV.Fragment,{children:GV.map(((VV,GV)=>(0,jV.jsx)(Fk,{block:VV},GV)))})}var ik=FV(7783),lk=FV(7792);function fk(VV){return"blocks"===VV||"items"===VV}const Kk=new Map;function yk(VV){let GV=Kk.get(VV);return GV||(GV=function(VV){const GV={entries:[],legend:[],notes:[],examples:[]};let FV=!1;for(const lV of VV.split(/\r?\n/).slice(1)){if(lV.startsWith("#")){const VV=lV.replace(/^# ?/,""),kV=VV.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);kV?GV.legend.push({code:kV[1],meaning:kV[2],usage:kV[3].trim()}):/^Examples:/.test(VV.trim())?FV=!0:FV&&VV.trim()?GV.examples.push(VV.trim()):VV.trim()&&!/^\s/.test(VV)&&GV.notes.push(VV.trim());continue}const VV=lV.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var kV,iV;VV&&GV.entries.push({name:VV[1],variants:null!==(kV=null===(iV=VV[2])||void 0===iV?void 0:iV.split(","))&&void 0!==kV?kV:[]})}return GV}("blocks"===VV?ik:lk),Kk.set(VV,GV)),GV}function Ik(VV){let{className:GV,value:FV,placeholder:kV,label:iV,onChange:lV,count:fV,children:KV}=VV;return(0,jV.jsxs)("div",{className:GV,children:[(0,jV.jsx)(eV,{name:"magnifying-glass"}),(0,jV.jsx)("input",{type:"search",value:FV,placeholder:kV,"aria-label":iV,onChange:VV=>{lV(VV.target.value)}}),KV,fV&&(0,jV.jsxs)("span",{className:"DocsFilterCount",children:[fV.visible," of ",fV.total]})]})}var dk=FV(1897);function Xk(VV){const GV=VV.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return GV?GV[2]:null}function Mk(VV){return"paragraph"===VV.kind&&""===VV.text.trim()}function Lk(VV){const GV={name:VV.heading.text,description:[],params:[],returns:null};let FV="description";for(const iV of VV.blocks)if(!Mk(iV))if("heading"===iV.kind&&/^Parameters:?$/.test(iV.text))FV="params";else if("heading"===iV.kind&&/^Returns:?$/.test(iV.text))FV="returns",GV.returns={type:"",description:[]};else if("params"!==FV||"table"!==iV.kind){if("returns"===FV&&"paragraph"===iV.kind&&""===GV.returns.type){const VV=Xk(iV.text);if(null!==VV){GV.returns.type=VV.replaceAll("\\|","|");continue}}"returns"===FV?GV.returns.description.push(iV):GV.description.push(iV)}else for(const[VV,FV,lV]of iV.rows){var kV;GV.params.push({name:VV,type:null!==(kV=Xk(FV))&&void 0!==kV?kV:FV,description:null!==lV&&void 0!==lV?lV:""})}return GV}const jk=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Rk(VV){return VV.filter((VV=>!Mk(VV)))}const ek=/^[\w][\w .'&!:()-]*$/,gk=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Yk(VV){var GV;if("code"===VV.kind&&"text"===VV.lang){const GV=VV.code.split("\n").map((VV=>VV.trim())).filter(Boolean);return GV.length>0&&GV.every((VV=>ek.test(VV)))?GV.map((VV=>({name:VV}))):null}return"paragraph"===VV.kind&&gk.test(VV.text.trim())?[...VV.text.matchAll(/`([ ^ `]+)` / g)].flatMap((VV => VV[1].split(/,\s*/).map((VV => ({
                              name: VV.trim()
                            }))))): "table" === VV.kind && null !== (GV = VV.header[0]) && void 0 !== GV && GV.startsWith("Song") ? VV.rows.map((VV => {
                              let [GV, FV] = VV;
                              return {
                                name: GV.replace(/`/g, ""),
                                caption: FV
                              }
                            })) : null
                          }

                          function wk(VV) {
                            const GV = [];
                            for (const FV of VV) {
                              const VV = Yk(FV),
                                kV = GV.at(-1),
                                iV = "table" === FV.kind;
                              VV ? "names" === (null === kV || void 0 === kV ? void 0 : kV.kind) && kV.isSongs === iV ? kV.names.push(...VV) : GV.push({
                                kind: "names",
                                names: VV,
                                isSongs: iV
                              }) : GV.push({
                                kind: "block",
                                block: FV
                              })
                            }
                            return GV
                          }
                          const Ok = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function tk(VV, GV) {
                            return `${Ok[VV]}-${(0,DV.t)(GV)}`
                          }
                          const qk = new WeakMap;

                          function Ak(VV, GV, FV) {
                            let kV = qk.get(GV);
                            if (!kV) {
                              kV = new Map;
                              const FV = new Set;
                              for (const iV of (0, DV.v)(GV)) {
                                const GV = wk(Rk(iV.blocks)).map((GV => {
                                  if ("block" === GV.kind) return GV;
                                  return {
                                    kind: "names",
                                    names: GV.names.map((GV => {
                                      var kV, lV;
                                      const fV = tk(VV, GV.name);
                                      let KV = fV;
                                      for (let VV = 2; FV.has(KV); VV++) KV = `${fV}-${VV}`;
                                      return FV.add(KV), {
                                        ...GV,
                                        anchor: KV,
                                        heading: null !== (kV = null === (lV = iV.heading) || void 0 === lV ? void 0 : lV.text) && void 0 !== kV ? kV : ""
                                      }
                                    })),
                                    isSongs: GV.isSongs
                                  }
                                }));
                                kV.set(iV.blocks, GV)
                              }
                              qk.set(GV, kV)
                            }
                            const iV = kV.get(FV);
                            if (!iV) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return iV
                          }
                          const Tk = "/textures/docs/skinPreviews",
                            ck = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var pk = FV(3958),
                            ak = FV(3972);

                          function Bk(VV) {
                            return Object.hasOwn(pk.e, VV) ? pk.e[VV] : null
                          }
                          const mk = {
                            dir1: [-1, -1, -1],
                            dir2: [1, 1, 1],
                            texture: "bubble",
                            minLifeTime: .2,
                            maxLifeTime: .6,
                            minEmitPower: 2,
                            maxEmitPower: 2,
                            minSize: .25,
                            maxSize: .35,
                            manualEmitCount: 20,
                            gravity: [0, -10, 0],
                            colorGradients: [{
                              timeFraction: 0,
                              minColor: [60, 60, 150, 1],
                              maxColor: [200, 200, 255, 1]
                            }],
                            velocityGradients: [{
                              timeFraction: 0,
                              factor: 1,
                              factor2: 1
                            }],
                            blendMode: ak.b.Standard
                          };

                          function Dk(VV, GV, FV) {
                            return GV + (FV - GV) * VV()
                          }

                          function Ck(VV, GV, FV) {
                            return VV + (GV - VV) * FV
                          }

                          function Uk(VV) {
                            return VV.length > 0 && "timeFraction" in VV[0]
                          }

                          function Jk(VV, GV) {
                            if (0 === VV.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Uk(VV.colorGradients)) {
                              const FV = VV.colorGradients,
                                {
                                  color: kV
                                } = FV[Math.floor(GV() * FV.length) % FV.length];
                              return [{
                                at: 0,
                                colour: [kV[0] / 255, kV[1] / 255, kV[2] / 255, 1]
                              }]
                            }
                            return [...VV.colorGradients].sort(((VV, GV) => VV.timeFraction - GV.timeFraction)).map((VV => {
                              var FV, kV, iV;
                              const lV = VV.minColor,
                                fV = null !== (FV = VV.maxColor) && void 0 !== FV ? FV : lV,
                                KV = GV(),
                                yV = [Ck(lV[0], fV[0], KV) / 255, Ck(lV[1], fV[1], KV) / 255, Ck(lV[2], fV[2], KV) / 255, Ck(null !== (kV = lV[3]) && void 0 !== kV ? kV : 1, null !== (iV = fV[3]) && void 0 !== iV ? iV : 1, KV)];
                              return {
                                at: VV.timeFraction,
                                colour: yV
                              }
                            }))
                          }

                          function Ek(VV, GV, FV, kV) {
                            const iV = Dk(kV, VV.minEmitPower, VV.maxEmitPower),
                              lV = GV => Dk(kV, Math.min(VV.dir1[GV], VV.dir2[GV]), Math.max(VV.dir1[GV], VV.dir2[GV])) * iV,
                              fV = [...VV.velocityGradients].sort(((VV, GV) => VV.timeFraction - GV.timeFraction)).map((VV => ({
                                at: VV.timeFraction,
                                factor: Dk(kV, VV.factor, VV.factor2)
                              })));
                            return {
                              pos: [Dk(kV, GV[0], FV[0]), Dk(kV, GV[1], FV[1]), Dk(kV, GV[2], FV[2])],
                              dir: [lV(0), lV(1), lV(2)],
                              age: 0,
                              life: Dk(kV, VV.minLifeTime, VV.maxLifeTime),
                              size: Dk(kV, VV.minSize, VV.maxSize),
                              colours: Jk(VV, kV),
                              velocityFactors: fV
                            }
                          }

                          function uk(VV, GV, FV, kV) {
                            if (GV < VV[0].at) return FV(Math.min(1, VV.length - 1));
                            for (let iV = 0; iV < VV.length - 1; iV++)
                              if (GV <= VV[iV + 1].at) {
                                const lV = VV[iV + 1].at - VV[iV].at;
                                return kV(FV(iV), FV(iV + 1), lV > 0 ? (GV - VV[iV].at) / lV : 1)
                              } return FV(VV.length - 1)
                          }

                          function rk(VV) {
                            return uk(VV.colours, VV.age / VV.life, (GV => VV.colours[GV].colour), ((VV, GV, FV) => [Ck(VV[0], GV[0], FV), Ck(VV[1], GV[1], FV), Ck(VV[2], GV[2], FV), Ck(VV[3], GV[3], FV)]))
                          }

                          function Zk(VV, GV, FV) {
                            if (VV.age += FV, VV.age >= VV.life) return !1;
                            const kV = function(VV) {
                              return 0 === VV.velocityFactors.length ? 1 : uk(VV.velocityFactors, VV.age / VV.life, (GV => VV.velocityFactors[GV].factor), Ck)
                            }(VV) * FV;
                            for (let lV = 0; lV < 3; lV++) {
                              var iV;
                              VV.pos[lV] += VV.dir[lV] * kV, VV.dir[lV] += (null !== (iV = GV[lV]) && void 0 !== iV ? iV : 0) * FV
                            }
                            return !0
                          }

                          function Wk(VV) {
                            return String(Math.round(1e6 * VV) / 1e6)
                          }

                          function vk(VV) {
                            return `[${VV.map(Wk).join(", ")}]`
                          }

                          function Sk(VV, GV) {
                            const FV = `${GV}    `;
                            return `[\n${(Uk(VV)?VV.map((VV=>{const GV=[`${FV}    timeFraction: ${Wk(VV.timeFraction)},`,`${FV}    minColor: ${vk(VV.minColor)},`];return VV.maxColor&&GV.push(`${FV}    maxColor: ${vk(VV.maxColor)},`),`${FV}{\n${GV.join("\n")}\n${FV}},`})):VV.map((VV=>`
                            $ {
                              FV
                            } {
                              color: $ {
                                vk(VV.color)
                              }
                            }, `))).join("\n")}\n${GV}]`
                          }
                          const Pk = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Hk = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const nk = .6;

                          function xk(VV, GV) {
                            return `${GV?"song":"sound"}:${VV}`
                          }
                          let sk = {
                              track: null,
                              volume: nk
                            },
                            Nk = null,
                            zk = 0,
                            bk = 0;
                          const hk = new Set;

                          function Qk(VV) {
                            sk = {
                              ...sk,
                              ...VV
                            }, hk.forEach((VV => {
                              VV()
                            }))
                          }

                          function Vi(VV) {
                            sk.track && Qk({
                              track: {
                                ...sk.track,
                                ...VV
                              }
                            })
                          }

                          function Gi(VV) {
                            const [GV, FV] = (0, kV.useState)((() => VV(sk))), iV = (0, kV.useRef)(VV);
                            return iV.current = VV, (0, kV.useEffect)((() => {
                              const VV = () => {
                                FV((() => iV.current(sk)))
                              };
                              return hk.add(VV), VV(), () => {
                                hk.delete(VV)
                              }
                            }), []), GV
                          }

                          function Fi() {
                            zk++;
                            const VV = Nk;
                            Nk = null, null === VV || void 0 === VV || VV.stop()
                          }

                          function ki(VV, GV) {
                            let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Fi();
                            const iV = zk,
                              {
                                track: lV
                              } = sk,
                              fV = lV && lV.name === VV && lV.isSong === GV ? lV.duration : 0;
                            bk = kV, Qk({
                              track: {
                                name: VV,
                                isSong: GV,
                                status: "loading",
                                duration: fV
                              }
                            }), Promise.all([FV.e(260), FV.e(332)]).then((() => FV(42984))).then((FV => {
                              let {
                                playDocsSound: lV
                              } = FV;
                              iV === zk && (Nk = lV(VV, GV, sk.volume, kV, {
                                onPlay: VV => {
                                  iV === zk && Vi({
                                    status: "playing",
                                    duration: VV
                                  })
                                },
                                onEnd: VV => {
                                  var GV, FV;
                                  iV === zk && (Nk = null, VV ? Qk({
                                    track: null
                                  }) : (bk = null !== (GV = null === (FV = sk.track) || void 0 === FV ? void 0 : FV.duration) && void 0 !== GV ? GV : 0, Vi({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((GV => {
                              console.error(`Could not play docs sound ${VV}`, GV), iV === zk && Qk({
                                track: null
                              })
                            }))
                          }

                          function ii() {
                            const {
                              track: VV
                            } = sk;
                            if (!VV) return;
                            if ("playing" === VV.status && Nk) return bk = Nk.Yq(), Nk.pause(), void Vi({
                              status: "paused"
                            });
                            if ("loading" === VV.status) return Fi(), void Vi({
                              status: "paused"
                            });
                            if (Nk) return void Nk.resume();
                            const GV = VV.duration > 0 && bk >= VV.duration - .05;
                            ki(VV.name, VV.isSong, GV ? 0 : bk)
                          }

                          function li() {
                            var VV;
                            return Nk && "playing" === (null === (VV = sk.track) || void 0 === VV ? void 0 : VV.status) ? Nk.Yq() : bk
                          }

                          function fi(VV) {
                            var GV;
                            null === (GV = Nk) || void 0 === GV || GV.setVolume(VV), Qk({
                              volume: VV
                            })
                          }

                          function Ki() {
                            Fi(), bk = 0, Qk({
                              track: null
                            })
                          }
                          var yi = FV(7890);
                          const Ii = (0, kV.createContext)(null),
                            di = 24,
                            Xi = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Mi(VV, GV) {
                            const FV = "skins" === VV ? function(VV, GV) {
                              const FV = ck.find((GV => VV.startsWith(GV.heading)));
                              return FV ? function(VV, GV) {
                                return `${VV}-${GV}`
                              }(FV.prefix, GV) : null
                            }(GV.heading, GV.name) : null;
                            return null === FV ? null : `${Tk}/${FV}.webp`
                          }

                          function Li(VV) {
                            let {
                              kind: GV,
                              entry: FV,
                              assets: iV,
                              renderedUrl: fV
                            } = VV;
                            const {
                              name: KV
                            } = FV, [yV, IV] = (0, kV.useState)(!1);
                            if ("icons" === GV && aF(KV)) return (0, jV.jsx)(dk.e, {
                              className: "DocsTileIcon",
                              name: KV
                            });
                            let dV = null;
                            var XV;
                            if ("icons" === GV) dV = null !== (XV = null === iV || void 0 === iV ? void 0 : iV.getIngameIconUrl(KV)) && void 0 !== XV ? XV : null;
                            else if ("particles" === GV) {
                              var MV, LV, RV;
                              dV = null !== (MV = null === iV || void 0 === iV ? void 0 : iV.getParticleTextureUrl(null !== (LV = null === (RV = Bk(KV)) || void 0 === RV ? void 0 : RV.texture) && void 0 !== LV ? LV : KV)) && void 0 !== MV ? MV : null
                            } else "skins" === GV && (dV = null !== fV && void 0 !== fV ? fV : Xi.test(KV) ? `/textures/charSkins/previews/${KV}_preview.png` : null);
                            return !dV || yV ? (0, jV.jsx)(eV, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === GV ? "person" : "image"
                            }) : (0, jV.jsx)("img", {
                              className: lV()("DocsTileImage", {
                                Pixelated: "skins" !== GV
                              }),
                              src: dV,
                              srcSet: dV === fV ? `${dV} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${dV}`), IV(!0)
                              }
                            })
                          }

                          function ji(VV) {
                            let {
                              entry: GV,
                              isSong: FV
                            } = VV;
                            const kV = Gi((VV => {
                                let {
                                  track: kV
                                } = VV;
                                return (null === kV || void 0 === kV ? void 0 : kV.name) === GV.name && kV.isSong === FV ? kV.status : null
                              })),
                              iV = null !== kV && "paused" !== kV;
                            return (0, jV.jsxs)("button", {
                              type: "button",
                              id: GV.anchor,
                              className: lV()("DocsSoundTile", {
                                Playing: iV
                              }),
                              "data-docs-track": xk(GV.name, FV),
                              "aria-label": iV ? `Pause ${GV.name}` : `Play ${GV.name}`,
                              onClick: () => {
                                null !== kV ? ii() : ki(GV.name, FV)
                              },
                              children: [(0, jV.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, jV.jsx)(eV, {
                                  name: iV ? "pause" : "play"
                                })
                              }), (0, jV.jsx)("code", {
                                className: "DocsSoundName",
                                children: GV.name
                              }), GV.caption && (0, jV.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: GV.caption
                              })]
                            })
                          }

                          function Ri(VV) {
                            let {
                              kind: GV,
                              names: FV,
                              isSongs: iV
                            } = VV;
                            const fV = (0, yi.c)(),
                              [KV, yV] = YV(),
                              IV = !1 === (null === KV || void 0 === KV ? void 0 : KV.failed) ? KV.text : null,
                              dV = (0, kV.useContext)(Ii),
                              [XV, MV] = (0, kV.useState)(""),
                              LV = XV.trim().toLowerCase(),
                              RV = LV ? FV.filter((VV => VV.name.toLowerCase().includes(LV))) : FV;
                            return (0, jV.jsxs)("div", {
                              className: "DocsGallery",
                              children: [FV.length > di && (0, jV.jsx)(Ik, {
                                className: "DocsGalleryFilter",
                                value: XV,
                                placeholder: `Filter ${FV.length} names\u2026`,
                                label: "Filter names",
                                onChange: MV,
                                count: LV ? {
                                  visible: RV.length,
                                  total: FV.length
                                } : null
                              }), (0, jV.jsx)("div", {
                                className: lV()("DocsGalleryGrid", `Kind-${GV}`, {
                                  Songs: iV
                                }),
                                children: RV.map((VV => {
                                  if ("sounds" === GV) return (0, jV.jsx)(ji, {
                                    entry: VV,
                                    isSong: iV
                                  }, VV.anchor);
                                  if (dV && "particles" === GV && Bk(VV.name)) return (0, jV.jsxs)("button", {
                                    type: "button",
                                    id: VV.anchor,
                                    className: lV()("DocsTile Previewable", {
                                      Copied: IV === VV.name
                                    }),
                                    title: `Play "${VV.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      dV(VV.name), yV(VV.name)
                                    },
                                    children: [(0, jV.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, jV.jsx)(Li, {
                                        kind: GV,
                                        entry: VV,
                                        assets: fV,
                                        renderedUrl: null
                                      }), (0, jV.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, jV.jsx)(eV, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, jV.jsx)("span", {
                                      className: "DocsTileName",
                                      children: IV === VV.name ? "Copied!" : VV.name
                                    })]
                                  }, VV.anchor);
                                  const FV = Mi(GV, VV);
                                  return (0, jV.jsxs)("button", {
                                    type: "button",
                                    id: VV.anchor,
                                    className: lV()("DocsTile", {
                                      Copied: IV === VV.name
                                    }),
                                    title: `Copy "${VV.name}"`,
                                    onClick: () => {
                                      yV(VV.name)
                                    },
                                    children: [(0, jV.jsx)("span", {
                                      className: lV()("DocsTilePreview", {
                                        Rendered: null !== FV
                                      }),
                                      children: (0, jV.jsx)(Li, {
                                        kind: GV,
                                        entry: VV,
                                        assets: fV,
                                        renderedUrl: FV
                                      })
                                    }), (0, jV.jsx)("span", {
                                      className: "DocsTileName",
                                      children: IV === VV.name ? "Copied!" : VV.name
                                    })]
                                  }, VV.anchor)
                                }))
                              })]
                            })
                          }

                          function ei(VV) {
                            let {
                              kind: GV,
                              content: FV,
                              blocks: kV
                            } = VV;
                            return (0, jV.jsx)(jV.Fragment, {
                              children: Ak(GV, FV, kV).map(((VV, FV) => "block" === VV.kind ? (0, jV.jsx)(Fk, {
                                block: VV.block
                              }, FV) : (0, jV.jsx)(Ri, {
                                kind: GV,
                                names: VV.names,
                                isSongs: VV.isSongs
                              }, FV)))
                            })
                          }
                          const gi = [{
                            pageId: "readme"
                          }, {
                            pageId: "snippets",
                            countNoun: "snippets"
                          }, {
                            pageId: "apiReference",
                            countNoun: "methods"
                          }, {
                            pageId: "callbacks",
                            countNoun: "callbacks"
                          }, {
                            pageId: "howTo"
                          }, {
                            pageId: "clientOptions",
                            countNoun: "options"
                          }];

                          function Yi(VV) {
                            let {
                              cards: GV = gi,
                              label: FV = "Start here"
                            } = VV;
                            const iV = (0, kV.useContext)(FF);
                            return (0, jV.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": FV,
                              children: GV.map((VV => {
                                let {
                                  pageId: GV,
                                  countNoun: FV
                                } = VV;
                                const kV = TG(GV);
                                return (0, jV.jsxs)(fV.d, {
                                  to: DG(iV, kV),
                                  className: "DocsLandingCard",
                                  children: [(0, jV.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, jV.jsx)(eV, {
                                      name: kV.icon
                                    })
                                  }), (0, jV.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [kV.title, kV.badge && (0, jV.jsx)(oF, {
                                      label: kV.badge.label
                                    })]
                                  }), (0, jV.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: kV.summary
                                  }), FV && (0, jV.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [pG(kV).sections.length, " ", FV]
                                  })]
                                }, GV)
                              }))
                            })
                          }

                          function wi(VV, GV, FV) {
                            const iV = (0, KV.o)(),
                              [lV, fV] = (0, kV.useState)(""),
                              [yV, IV] = (0, kV.useState)(null),
                              dV = (0, kV.useRef)(null);
                            return (0, kV.useEffect)((() => {
                              const kV = (0, DV.p)(iV.hash),
                                lV = VV.find((VV => GV(VV) === kV));
                              if (void 0 !== lV) dV.current = lV, fV(lV), null === FV || void 0 === FV || FV(), IV(lV);
                              else if (null !== dV.current) {
                                const VV = dV.current;
                                dV.current = null, fV((GV => GV === VV ? "" : GV)), IV(null)
                              }
                            }), [VV, GV, FV, iV.hash, iV.key]), (0, kV.useEffect)((() => {
                              var VV;
                              null !== yV && (null === (VV = document.getElementById(GV(yV))) || void 0 === VV || VV.scrollIntoView({
                                block: "center"
                              }))
                            }), [GV, yV]), {
                              filter: lV,
                              setFilter: fV,
                              targetName: yV
                            }
                          }
                          const oi = 240;

                          function Oi(VV) {
                            let {
                              faces: GV
                            } = VV;
                            return (0, jV.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, jV.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${GV.top}")`
                                }
                              }), (0, jV.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${GV.left}")`
                                }
                              }), (0, jV.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${GV.right}")`
                                }
                              })]
                            })
                          }

                          function ti(VV) {
                            let {
                              src: GV
                            } = VV;
                            const [FV, iV] = (0, kV.useState)(!1);
                            return FV ? null : (0, jV.jsx)("img", {
                              src: GV,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${GV}`), iV(!0)
                              }
                            })
                          }

                          function qi(VV) {
                            let {
                              kind: GV
                            } = VV;
                            const FV = yk(GV),
                              iV = (0, yi.c)(),
                              [fV, KV] = (0, kV.useState)(null),
                              [yV, IV] = (0, kV.useState)(oi),
                              dV = (0, kV.useMemo)((() => FV.entries.map((VV => VV.name))), [FV]),
                              XV = (0, kV.useCallback)((VV => tk(GV, VV)), [GV]),
                              MV = (0, kV.useCallback)((() => {
                                KV(null)
                              }), []),
                              {
                                filter: LV,
                                setFilter: RV,
                                targetName: gV
                              } = wi(dV, XV, MV),
                              YV = LV.trim().toLowerCase(),
                              oV = FV.entries.filter((VV => (!YV || VV.name.toLowerCase().includes(YV)) && (!fV || VV.variants.includes(fV))));
                            return (0, jV.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [FV.notes.length > 0 && (0, jV.jsx)("div", {
                                className: "DocsProse",
                                children: FV.notes.map((VV => (0, jV.jsx)("p", {
                                  children: VV
                                }, VV)))
                              }), FV.legend.length > 0 && (0, jV.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, jV.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, jV.jsx)("thead", {
                                    children: (0, jV.jsxs)("tr", {
                                      children: [(0, jV.jsx)("th", {
                                        children: "Code"
                                      }), (0, jV.jsx)("th", {
                                        children: "Variant"
                                      }), (0, jV.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, jV.jsx)("tbody", {
                                    children: FV.legend.map((VV => (0, jV.jsxs)("tr", {
                                      children: [(0, jV.jsx)("td", {
                                        children: (0, jV.jsx)("button", {
                                          type: "button",
                                          className: lV()("DocsVariantChip", {
                                            Active: fV === VV.code
                                          }),
                                          "aria-pressed": fV === VV.code,
                                          title: `Show only ${GV} with ${VV.meaning} variants`,
                                          onClick: () => {
                                            KV(fV === VV.code ? null : VV.code)
                                          },
                                          children: VV.code
                                        })
                                      }), (0, jV.jsx)("td", {
                                        children: VV.meaning
                                      }), (0, jV.jsx)("td", {
                                        children: (0, jV.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: VV.usage
                                        })
                                      })]
                                    }, VV.code)))
                                  })]
                                })
                              }), FV.examples.length > 0 && (0, jV.jsx)(mV, {
                                lang: "text",
                                code: FV.examples.join("\n")
                              }), (0, jV.jsx)(Ik, {
                                className: "DocsFilterBar",
                                value: LV,
                                placeholder: `Search ${FV.entries.length} ${GV}\u2026`,
                                label: `Search ${GV}`,
                                onChange: VV => {
                                  RV(VV), IV(oi)
                                },
                                count: YV || fV ? {
                                  visible: oV.length,
                                  total: FV.entries.length
                                } : null,
                                children: fV && (0, jV.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    KV(null)
                                  },
                                  children: [fV, " ", (0, jV.jsx)(eV, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, jV.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: oV.slice(0, yV).map((VV => {
                                  const FV = "blocks" === GV ? null === iV || void 0 === iV ? void 0 : iV.getBlockFaces(VV.name) : null,
                                    kV = iV && !FV ? iV.getItemTextureUrl(VV.name) : null;
                                  return (0, jV.jsxs)("div", {
                                    id: tk(GV, VV.name),
                                    className: lV()("DocsCatalogueTile", {
                                      Linked: VV.name === gV
                                    }),
                                    children: [(0, jV.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [FV && (0, jV.jsx)(Oi, {
                                        faces: FV
                                      }), kV && (0, jV.jsx)(ti, {
                                        src: kV
                                      })]
                                    }), (0, jV.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: VV.name
                                    }), VV.variants.length > 0 && (0, jV.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: VV.variants.map((VV => (0, jV.jsx)("span", {
                                        children: VV
                                      }, VV)))
                                    }), (0, jV.jsx)(wV, {
                                      text: VV.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, VV.name)
                                }))
                              }), oV.length > yV && (0, jV.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  IV(oV.length)
                                },
                                children: ["Show all ", oV.length]
                              }), 0 === oV.length && (0, jV.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", GV, " match."]
                              })]
                            })
                          }
                          var Ai = FV(2128),
                            Ti = FV(806);
                          const ci = .95 * Ai.d;

                          function ai(VV) {
                            return /^\s*```/.test(VV)
                          }

                          function Bi(VV, GV) {
                            const FV = [
                              []
                            ];
                            let kV = !1;
                            for (const iV of VV.split("\n")) !kV && GV(iV) && FV.at(-1).length > 0 && FV.push([]), ai(iV) && (kV = !kV), FV.at(-1).push(iV);
                            return FV.map((VV => VV.join("\n").trim())).filter(Boolean)
                          }

                          function mi(VV, GV) {
                            const FV = `${"#".repeat(GV)} `,
                              kV = [];
                            let iV = !1;
                            for (const lV of VV.split("\n")) ai(lV) ? iV = !iV : !iV && lV.startsWith(FV) && kV.push(lV.slice(FV.length).trim());
                            return kV
                          }

                          function Di(VV) {
                            const GV = VV.markdown.replace(/^\s*# .*\n/, "").trim();
                            return VV.badge ? `${VV.badge.note}\n\n${GV}` : GV
                          }

                          function Ci(VV) {
                            return VV.badge ? `${VV.title} (${VV.badge.label})` : VV.title
                          }
                          class Ui {
                            constructor(VV, GV) {
                              this.origin = GV, this.pages = void 0, this.partPaths = new Map;
                              const FV = VV.map((VV => {
                                const GV = GV => this.resolveLinks(VV, GV).length,
                                  FV = function(VV, GV) {
                                    const FV = VV.map((VV => GV(VV.markdown) + 2)),
                                      kV = FV.reduce(((VV, GV) => VV + GV), 0),
                                      iV = kV / Math.ceil(kV / ci),
                                      lV = [];
                                    let fV = 0;
                                    return VV.forEach(((VV, GV) => {
                                      const kV = FV[GV];
                                      (0 === lV.length || fV + kV > ci || fV + kV / 2 > iV) && (lV.push([]), fV = 0), lV.at(-1).push(VV), fV += kV
                                    })), lV
                                  }(function(VV, GV) {
                                    return Bi(VV, (VV => VV.startsWith("## "))).flatMap((VV => {
                                      var FV;
                                      const kV = null !== (FV = mi(VV, 2)[0]) && void 0 !== FV ? FV : "";
                                      if (GV(VV) <= ci) return [{
                                        markdown: VV,
                                        section: kV
                                      }];
                                      let iV = !1,
                                        lV = "";
                                      return Bi(VV, (VV => {
                                        const GV = iV && "" !== VV.trim();
                                        return iV = "" === VV.trim(), GV
                                      })).map((VV => {
                                        var GV;
                                        const FV = mi(VV, 3),
                                          iV = VV.startsWith("### ") ? FV[0] : lV;
                                        return lV = null !== (GV = FV.at(-1)) && void 0 !== GV ? GV : lV, {
                                          markdown: VV,
                                          section: kV || iV
                                        }
                                      }))
                                    }))
                                  }(Di(VV), GV), GV);
                                return {
                                  page: VV,
                                  groups: FV.length > 1 ? FV : []
                                }
                              }));
                              for (const {
                                  page: kV,
                                  groups: iV
                                }
                                of FV) iV.forEach(((VV, GV) => {
                                const FV = (0, Ai.y)(kV.slug, GV);
                                for (const iV of VV.flatMap((VV => [...mi(VV.markdown, 2), ...mi(VV.markdown, 3)]))) {
                                  const VV = `${kV.id}#${(0,DV.t)(iV)}`;
                                  this.partPaths.has(VV) || this.partPaths.set(VV, FV)
                                }
                              }));
                              this.pages = FV.map((VV => {
                                let {
                                  page: GV,
                                  groups: FV
                                } = VV;
                                return {
                                  page: GV,
                                  path: (0, Ai.v)(GV.slug),
                                  markdown: `# ${Ci(GV)}\n\n${this.resolveLinks(GV,Di(GV))}\n`,
                                  parts: FV.map(((VV, kV) => this.renderPart(GV, VV, kV, FV.length)))
                                }
                              }))
                            }
                            url(VV) {
                              return `${this.origin}${VV}`
                            }
                            getPage(VV) {
                              return this.pages.find((GV => GV.page.id === VV))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((VV => (VV.parts.length > 0 ? VV.parts : [{
                                path: VV.path,
                                label: "",
                                markdown: VV.markdown
                              }]).filter((VV => VV.markdown.length > Ai.d))))
                            }
                            markdownUrl(VV, GV) {
                              const FV = GV && this.partPaths.get(`${VV.id}#${GV}`) || (0, Ai.v)(VV.slug);
                              return this.url(GV ? `${FV}#${GV}` : FV)
                            }
                            resolveLinks(VV, GV) {
                              return GV.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((GV, FV) => {
                                var kV;
                                if (FV.startsWith("/")) return `](${this.url(FV)})`;
                                const iV = null !== (kV = BG(FV)) && void 0 !== kV ? kV : this.samePageTarget(VV, FV);
                                return iV ? `](${this.markdownUrl(iV.page,iV.anchor)})` : GV
                              }))
                            }
                            samePageTarget(VV, GV) {
                              const FV = (0, DV.t)(GV.slice(1));
                              return aG(VV, FV) ? {
                                page: VV,
                                anchor: FV
                              } : null
                            }
                            renderPart(VV, GV, FV, kV) {
                              const iV = function(VV) {
                                  const GV = VV.map((VV => VV.section)).filter(Boolean);
                                  if (0 === GV.length) return "";
                                  const FV = GV[0],
                                    kV = GV.at(-1);
                                  return FV === kV ? FV : `${FV} to ${kV}`
                                }(GV),
                                lV = GV.map((VV => VV.markdown)).join("\n\n"),
                                fV = iV ? `It covers ${iV}. ` : "",
                                KV = `Part ${FV+1} of ${kV} of [${Ci(VV)}](${this.url((0,Ai.v)(VV.slug))}). ${fV}[llms.txt](${this.url(Ai.h)}) lists every part.`;
                              return {
                                path: (0, Ai.y)(VV.slug, FV),
                                label: iV,
                                markdown: `# ${Ci(VV)}, part ${FV+1} of ${kV}\n\n${KV}\n\n${this.resolveLinks(VV,lV)}\n`
                              }
                            }
                            llmsTxt(VV) {
                              const GV = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Ji(Ai.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const FV of AG) {
                                GV.push("", `## ${FV.title}`, "");
                                for (const VV of FV.pageIds) {
                                  const FV = this.getPage(VV),
                                    {
                                      page: kV,
                                      parts: iV
                                    } = FV,
                                    lV = `About ${Ji(FV.markdown.length)} tokens${iV.length>0?`, in ${iV.length} parts:`:"."}`;
                                  GV.push(`- [${Ci(kV)}](${this.url(FV.path)}): ${kV.summary} ${lV}`), iV.forEach(((VV, FV) => {
                                    GV.push(`  - [Part ${FV+1}${VV.label?`: ${VV.label}`:""}](${this.url(VV.path)})`)
                                  }))
                                }
                              }
                              return GV.push("", "## Optional", "", `- [Every page in one file](${this.url(Ai.g)}): About ${Ji(VV.length)} tokens, for a model with a large context window.`, ""), GV.join("\n")
                            }
                            llmsFullTxt() {
                              return AG.flatMap((VV => VV.pageIds.map((VV => this.getPage(VV).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const VV = this.llmsFullTxt(),
                                GV = this.llmsTxt(VV),
                                FV = new Map([
                                  [Ai.q, GV],
                                  [Ai.h, GV],
                                  [Ai.g, VV]
                                ]);
                              for (const kV of this.pages) {
                                FV.set(kV.path, kV.markdown);
                                for (const VV of kV.parts) FV.set(VV.path, VV.markdown)
                              }
                              return FV
                            }
                          }

                          function Ji(VV) {
                            return `${Math.max(1,Math.round(VV/4e3))}K`
                          }
                          let Ei = null;

                          function ui() {
                            return Ei ??= new Ui(qG, Ti.c), Ei
                          }
                          var ri = FV(7898);
                          const Zi = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: ri.j
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: fG,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${Ai.l} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function Wi(VV, GV) {
                            const FV = new Set;
                            return AG.flatMap((kV => {
                              if (kV.section === VV) return [{
                                key: kV.title,
                                title: kV.title,
                                links: kV.pageIds.map((VV => ({
                                  pageId: VV
                                })))
                              }];
                              const iV = Zi[kV.section];
                              return FV.has(kV.section) || GV && !iV.inStudio ? [] : (FV.add(kV.section), [{
                                key: kV.section,
                                title: iV.groupTitle,
                                links: [{
                                  pageId: iV.landingPageId,
                                  label: iV.linkTitle
                                }]
                              }])
                            }))
                          }
                          const vi = [ri.f, ri.l];

                          function Si(VV) {
                            return ui().getPage(VV.id).parts.length > 0 ? `Read ${Ai.l}, then the parts of ${Zi[VV.section].promptOwner} ${VV.title} page it lists, so I can ask questions about it.` : `Read ${Ti.c}${(0,Ai.v)(VV.slug)} so I can ask questions about it. ${Zi[VV.section].promptIndex}`
                          }

                          function Pi(VV) {
                            let {
                              page: GV
                            } = VV;
                            const [FV, kV] = YV();
                            return (0, jV.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, jV.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  kV(ui().getPage(GV.id).markdown)
                                },
                                children: [(0, jV.jsx)(eV, {
                                  name: !1 === (null === FV || void 0 === FV ? void 0 : FV.failed) ? "check" : "copy"
                                }), (0, jV.jsx)("span", {
                                  children: FV ? FV.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), vi.map((VV => (0, jV.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, ri.b)(VV, Si(GV)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, jV.jsx)(eV, {
                                  name: "external-link"
                                }), (0, jV.jsxs)("span", {
                                  children: ["Open in ", VV.name]
                                })]
                              }, VV.name)))]
                            })
                          }
                          var Hi = FV(7907);

                          function ni(VV) {
                            let {
                              label: GV,
                              min: FV,
                              max: kV,
                              step: iV,
                              low: lV,
                              high: fV,
                              onChange: KV
                            } = VV;
                            return (0, jV.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, jV.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, jV.jsx)("span", {
                                  children: GV
                                }), (0, jV.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: lV === fV ? lV : `${lV}\u2013${fV}`
                                })]
                              }), (0, jV.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, jV.jsx)("input", {
                                  type: "range",
                                  min: FV,
                                  max: kV,
                                  step: iV,
                                  value: Math.min(kV, lV),
                                  "aria-label": `Minimum ${GV.toLowerCase()}`,
                                  onChange: VV => {
                                    const GV = Number(VV.target.value);
                                    KV(GV, Math.max(GV, fV))
                                  }
                                }), (0, jV.jsx)("input", {
                                  type: "range",
                                  min: FV,
                                  max: kV,
                                  step: iV,
                                  value: Math.min(kV, fV),
                                  "aria-label": `Maximum ${GV.toLowerCase()}`,
                                  onChange: VV => {
                                    const GV = Number(VV.target.value);
                                    KV(Math.min(GV, lV), GV)
                                  }
                                })]
                              })]
                            })
                          }

                          function xi(VV) {
                            let {
                              label: GV,
                              min: FV,
                              max: kV,
                              step: iV,
                              value: lV,
                              onChange: fV,
                              format: KV = String
                            } = VV;
                            return (0, jV.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, jV.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, jV.jsx)("span", {
                                  children: GV
                                }), (0, jV.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: KV(lV)
                                })]
                              }), (0, jV.jsx)("input", {
                                type: "range",
                                min: FV,
                                max: kV,
                                step: iV,
                                value: Math.min(kV, Math.max(FV, lV)),
                                "aria-label": GV,
                                onChange: VV => {
                                  fV(Number(VV.target.value))
                                }
                              })]
                            })
                          }

                          function si(VV) {
                            let {
                              opts: GV,
                              onChange: FV
                            } = VV;
                            const kV = GV.colorGradients;
                            if (!Uk(kV)) return (0, jV.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, jV.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, jV.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, jV.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: kV.map(((VV, GV) => (0, jV.jsx)("input", {
                                  type: "color",
                                  value: (0, Hi.f)(VV.color),
                                  "aria-label": `Colour ${GV+1}`,
                                  onChange: VV => {
                                    const iV = [...kV];
                                    iV[GV] = {
                                      color: (0, Hi.d)(VV.target.value)
                                    }, FV(iV)
                                  }
                                }, GV)))
                              })]
                            });
                            const iV = (VV, GV) => {
                              const iV = [...kV];
                              iV[VV] = GV, FV(iV)
                            };
                            return (0, jV.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, jV.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, jV.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, jV.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), kV.map(((VV, GV) => {
                                var FV;
                                const kV = null !== (FV = VV.maxColor) && void 0 !== FV ? FV : VV.minColor;
                                return (0, jV.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, jV.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * VV.timeFraction), "%"]
                                  }), (0, jV.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,Hi.f)(VV.minColor)}, ${(0,Hi.f)(kV)})`
                                    }
                                  }), (0, jV.jsx)("input", {
                                    type: "color",
                                    value: (0, Hi.f)(VV.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*VV.timeFraction)}%`,
                                    onChange: FV => {
                                      iV(GV, {
                                        ...VV,
                                        minColor: [...(0, Hi.d)(FV.target.value), VV.minColor[3]]
                                      })
                                    }
                                  }), (0, jV.jsx)("input", {
                                    type: "color",
                                    value: (0, Hi.f)(kV),
                                    "aria-label": `Maximum colour at ${Math.round(100*VV.timeFraction)}%`,
                                    onChange: FV => {
                                      iV(GV, {
                                        ...VV,
                                        maxColor: [...(0, Hi.d)(FV.target.value), kV[3]]
                                      })
                                    }
                                  })]
                                }, GV)
                              }))]
                            })
                          }
                          const Ni = [-.5, -.5, -.5],
                            zi = [.5, .5, .5],
                            bi = [0, 1, 2, 3, 4, 5, 6, 7].map((VV => [1 & VV ? zi[0] : Ni[0], 2 & VV ? zi[1] : Ni[1], 4 & VV ? zi[2] : Ni[2]]));class Qi {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(VV, GV, FV, kV) {
                              const iV = Math.round(31 * GV),
                                lV = Math.round(31 * FV),
                                fV = Math.round(31 * kV),
                                KV = `${iV}|${lV}|${fV}`;
                              let yV = this.tints.get(VV);
                              (!yV || yV.size > 2e3) && (yV = new Map, this.tints.set(VV, yV));
                              let IV = yV.get(KV);
                              if (IV) return IV;
                              IV = document.createElement("canvas"), IV.width = VV.naturalWidth || 16, IV.height = VV.naturalHeight || 16;
                              const dV = IV.getContext("2d");
                              return dV ? (dV.imageSmoothingEnabled = !1, dV.drawImage(VV, 0, 0, IV.width, IV.height), dV.globalCompositeOperation = "multiply", dV.fillStyle = `rgb(${iV/31*255}, ${lV/31*255}, ${fV/31*255})`, dV.fillRect(0, 0, IV.width, IV.height), dV.globalCompositeOperation = "destination-in", dV.drawImage(VV, 0, 0, IV.width, IV.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), yV.set(KV, IV), IV
                            }
                          }

                          function Vl(VV) {
                            let {
                              opts: GV,
                              textureUrl: FV,
                              burst: iV,
                              paused: lV
                            } = VV;
                            const fV = (0, kV.useRef)(null),
                              KV = (0, kV.useRef)(GV);
                            KV.current = GV;
                            const yV = (0, kV.useRef)(lV);
                            yV.current = lV;
                            const IV = (0, kV.useRef)(null),
                              dV = (0, kV.useRef)(null),
                              XV = (0, kV.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(VV) {
                                let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const FV = [-.5, -.5, -.5],
                                  kV = [.5, .5, .5];
                                let iV = .5;
                                for (let lV = 0; lV < 40; lV++) {
                                  const lV = Ek(VV, FV, kV, GV),
                                    fV = Math.max(lV.life / 30, .001);
                                  for (; Zk(lV, VV.gravity, fV);) iV = Math.max(iV, Math.hypot(lV.pos[0], lV.pos[1], lV.pos[2]) + lV.size / 2)
                                }
                                return iV
                              }(GV)))), [GV]),
                              MV = (0, kV.useRef)(XV);
                            return MV.current = XV, (0, kV.useEffect)((() => {
                              if (IV.current = null, !FV) return;
                              const VV = new Image;
                              let GV = !1;
                              return VV.onload = () => {
                                GV || (IV.current = VV)
                              }, VV.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${FV}`)
                              }, VV.src = FV, () => {
                                GV = !0
                              }
                            }), [FV]), (0, kV.useEffect)((() => {
                              var VV;
                              null === (VV = dV.current) || void 0 === VV || VV.call(dV)
                            }), [GV, iV]), (0, kV.useEffect)((() => {
                              const VV = fV.current,
                                GV = null === VV || void 0 === VV ? void 0 : VV.getContext("2d");
                              if (!VV || !GV) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const FV = new Qi;
                              let kV = [],
                                iV = 0,
                                lV = -.7,
                                XV = MV.current,
                                LV = performance.now(),
                                jV = 0,
                                RV = !0,
                                eV = null;
                              const gV = () => {
                                const VV = KV.current,
                                  GV = Math.min(400, Math.max(0, Math.ceil(VV.manualEmitCount)));
                                kV = [];
                                for (let FV = 0; FV < GV; FV++) kV.push(Ek(VV, Ni, zi, Math.random));
                                iV = 0
                              };
                              dV.current = gV, gV();
                              const YV = fV => {
                                jV = requestAnimationFrame(YV);
                                const dV = Math.min(.05, (fV - LV) / 1e3);
                                if (LV = fV, !RV) return;
                                const wV = window.devicePixelRatio || 1,
                                  oV = Math.round(VV.clientWidth * wV),
                                  OV = Math.round(VV.clientHeight * wV);
                                if (0 === oV || 0 === OV) return;
                                VV.width === oV && VV.height === OV || (VV.width = oV, VV.height = OV);
                                const tV = KV.current;
                                null === eV && (lV += .18 * dV), XV += (MV.current - XV) * Math.min(1, 4 * dV);
                                const qV = .6 * dV;
                                kV = kV.filter((VV => Zk(VV, tV.gravity, qV))), 0 !== kV.length || yV.current || (iV += dV, iV > .6 && gV());
                                const AV = function(VV, GV, FV, kV) {
                                  const iV = 3.2 * kV,
                                    lV = .44 * Math.min(VV, GV) * iV / kV,
                                    fV = Math.cos(FV),
                                    KV = Math.sin(FV),
                                    yV = Math.cos(.42),
                                    IV = Math.sin(.42);
                                  return (FV, kV, dV) => {
                                    const XV = FV * KV + dV * fV,
                                      MV = iV - (kV * IV + XV * yV);
                                    if (MV < .05) return null;
                                    const LV = lV / MV;
                                    return {
                                      x: VV / 2 + (FV * fV - dV * KV) * LV,
                                      y: GV / 2 - (kV * yV - XV * IV) * LV,
                                      scale: LV,
                                      depth: MV
                                    }
                                  }
                                }(oV, OV, lV, XV);
                                ! function(VV, GV, FV, kV, iV) {
                                  const lV = VV.createLinearGradient(0, 0, 0, FV);
                                  lV.addColorStop(0, "#23262d"), lV.addColorStop(1, "#16181c"), VV.globalCompositeOperation = "source-over", VV.globalAlpha = 1, VV.fillStyle = lV, VV.fillRect(0, 0, GV, FV);
                                  const fV = (GV, FV) => {
                                      const iV = kV(GV[0], GV[1], GV[2]),
                                        lV = kV(FV[0], FV[1], FV[2]);
                                      iV && lV && (VV.beginPath(), VV.moveTo(iV.x, iV.y), VV.lineTo(lV.x, lV.y), VV.stroke())
                                    },
                                    KV = Math.ceil(iV) + 1,
                                    yV = Ni[1];
                                  VV.lineWidth = 1, VV.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let IV = -KV; IV <= KV; IV++) fV([IV + .5, yV, .5 - KV], [IV + .5, yV, KV + .5]), fV([.5 - KV, yV, IV + .5], [KV + .5, yV, IV + .5]);
                                  VV.strokeStyle = "rgba(255, 255, 255, 0.28)", VV.setLineDash([4, 4]);
                                  for (const IV of bi)
                                    for (const VV of bi) {
                                      const GV = [0, 1, 2].filter((GV => IV[GV] !== VV[GV]));
                                      1 === GV.length && IV[GV[0]] < VV[GV[0]] && fV(IV, VV)
                                    }
                                  VV.setLineDash([])
                                }(GV, oV, OV, AV, XV);
                                const TV = IV.current,
                                  cV = kV.map((VV => ({
                                    particle: VV,
                                    at: AV(VV.pos[0], VV.pos[1], VV.pos[2])
                                  }))).filter((VV => null !== VV.at)).sort(((VV, GV) => GV.at.depth - VV.at.depth));
                                GV.imageSmoothingEnabled = !1;
                                for (const VV of function(VV) {
                                    switch (VV) {
                                      case ak.b.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case ak.b.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case ak.b.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case ak.b.MultiplyAdd:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }, {
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      default:
                                        return [{
                                          operation: "source-over",
                                          usesAlpha: !0
                                        }]
                                    }
                                  }(tV.blendMode)) {
                                  GV.globalCompositeOperation = VV.operation;
                                  for (const {
                                      particle: kV,
                                      at: iV
                                    }
                                    of cV) {
                                    const [lV, fV, KV, yV] = rk(kV), IV = Math.max(1, kV.size * iV.scale);
                                    GV.globalAlpha = VV.usesAlpha ? Math.min(1, Math.max(0, yV)) : 1, TV ? GV.drawImage(FV.get(TV, lV, fV, KV), iV.x - IV / 2, iV.y - IV / 2, IV, IV) : (GV.fillStyle = `rgb(${255*lV}, ${255*fV}, ${255*KV})`, GV.fillRect(iV.x - IV / 2, iV.y - IV / 2, IV, IV))
                                  }
                                }
                                GV.globalCompositeOperation = "source-over", GV.globalAlpha = 1
                              };
                              jV = requestAnimationFrame(YV);
                              const wV = new IntersectionObserver((VV => {
                                let [GV] = VV;
                                RV = GV.isIntersecting
                              }));
                              wV.observe(VV);
                              const oV = GV => {
                                  eV = GV.clientX, VV.setPointerCapture(GV.pointerId)
                                },
                                OV = VV => {
                                  null !== eV && (lV += .01 * (VV.clientX - eV), eV = VV.clientX)
                                },
                                tV = () => {
                                  eV = null
                                };
                              return VV.addEventListener("pointerdown", oV), VV.addEventListener("pointermove", OV), VV.addEventListener("pointerup", tV), VV.addEventListener("pointercancel", tV), () => {
                                cancelAnimationFrame(jV), wV.disconnect(), dV.current = null, VV.removeEventListener("pointerdown", oV), VV.removeEventListener("pointermove", OV), VV.removeEventListener("pointerup", tV), VV.removeEventListener("pointercancel", tV)
                              }
                            }), []), (0, jV.jsx)("canvas", {
                              ref: fV,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${GV.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const Gl = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Fl = [{
                              mode: ak.b.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: ak.b.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: ak.b.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: ak.b.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: ak.b.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            kl = (0, kV.forwardRef)((function(VV, GV) {
                              var FV, iV;
                              let {
                                textures: fV
                              } = VV;
                              const KV = (0, yi.c)(),
                                yV = (0, kV.useRef)(null),
                                [IV, dV] = (0, kV.useState)(mk),
                                [XV, MV] = (0, kV.useState)("example"),
                                [LV, RV] = (0, kV.useState)(0),
                                [gV, YV] = (0, kV.useState)(!1),
                                oV = VV => {
                                  const GV = "example" === VV ? mk : Bk(VV);
                                  GV && (dV(GV), MV(VV))
                                };
                              (0, kV.useImperativeHandle)(GV, (() => ({
                                preview: VV => {
                                  var GV;
                                  oV(VV), null === (GV = yV.current) || void 0 === GV || GV.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const OV = VV => {
                                  dV({
                                    ...IV,
                                    ...VV
                                  }), MV(null)
                                },
                                tV = function(VV, GV) {
                                  if (null !== GV) return `${Pk}    presetId: "${GV}",\n${Hk}\n})`;
                                  const FV = VV.velocityGradients.map((VV => `        {\n            timeFraction: ${Wk(VV.timeFraction)},\n            factor: ${Wk(VV.factor)},\n            factor2: ${Wk(VV.factor2)},\n        },`)),
                                    kV = [`    dir1: ${vk(VV.dir1)},`, `    dir2: ${vk(VV.dir2)},`, Hk, `    texture: "${VV.texture}",`, `    minLifeTime: ${Wk(VV.minLifeTime)},`, `    maxLifeTime: ${Wk(VV.maxLifeTime)},`, `    minEmitPower: ${Wk(VV.minEmitPower)},`, `    maxEmitPower: ${Wk(VV.maxEmitPower)},`, `    minSize: ${Wk(VV.minSize)},`, `    maxSize: ${Wk(VV.maxSize)},`, `    manualEmitCount: ${Wk(VV.manualEmitCount)},`, `    gravity: ${vk(VV.gravity)},`, `    colorGradients: ${Sk(VV.colorGradients,"    ")},`, `    velocityGradients: ${FV.length>0?`[\n${FV.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Wk(VV.blendMode)},`];
                                  return void 0 !== VV.hideDist && kV.push(`    hideDist: ${Wk(VV.hideDist)},`), `${Pk}${kV.join("\n")}\n})`
                                }(IV, null === XV || "example" === XV ? null : XV),
                                qV = fV.includes(IV.texture) ? fV : [...fV, IV.texture];
                              return (0, jV.jsxs)("section", {
                                ref: yV,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, jV.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, jV.jsxs)("div", {
                                    children: [(0, jV.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, jV.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, jV.jsx)(wV, {
                                    text: tV,
                                    label: "Copy code"
                                  })]
                                }), (0, jV.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, jV.jsx)("button", {
                                    type: "button",
                                    className: lV()("DocsVariantChip", {
                                      Active: "example" === XV
                                    }),
                                    onClick: () => {
                                      oV("example")
                                    },
                                    children: "Example"
                                  }), Gl.filter((VV => null !== Bk(VV))).map((VV => (0, jV.jsx)("button", {
                                    type: "button",
                                    className: lV()("DocsVariantChip", {
                                      Active: XV === VV
                                    }),
                                    onClick: () => {
                                      oV(VV)
                                    },
                                    children: VV
                                  }, VV))), (0, jV.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== XV && void 0 !== XV ? XV : "custom",
                                    "aria-label": "Preset",
                                    onChange: VV => {
                                      oV(VV.target.value)
                                    },
                                    children: [(0, jV.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === XV && (0, jV.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), pk.d.map((VV => (0, jV.jsx)("option", {
                                      value: VV,
                                      children: VV
                                    }, VV)))]
                                  })]
                                }), (0, jV.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, jV.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, jV.jsx)(Vl, {
                                      opts: IV,
                                      textureUrl: null !== (FV = null === KV || void 0 === KV ? void 0 : KV.getParticleTextureUrl(IV.texture)) && void 0 !== FV ? FV : null,
                                      burst: LV,
                                      paused: gV
                                    }), (0, jV.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, jV.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          RV(LV + 1)
                                        },
                                        children: [(0, jV.jsx)(eV, {
                                          name: "replay"
                                        }), (0, jV.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, jV.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": gV,
                                        onClick: () => {
                                          YV(!gV)
                                        },
                                        children: [(0, jV.jsx)(eV, {
                                          name: gV ? "play" : "pause"
                                        }), (0, jV.jsx)("span", {
                                          children: gV ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, jV.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, jV.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, jV.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, jV.jsx)("span", {
                                          children: "Texture"
                                        }), (0, jV.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: IV.texture
                                        })]
                                      }), (0, jV.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: qV.map((VV => {
                                          var GV;
                                          const FV = null !== (GV = null === KV || void 0 === KV ? void 0 : KV.getParticleTextureUrl(VV)) && void 0 !== GV ? GV : null;
                                          return (0, jV.jsx)("button", {
                                            type: "button",
                                            className: lV()("DocsParticleTexture", {
                                              Active: IV.texture === VV
                                            }),
                                            title: VV,
                                            "aria-label": VV,
                                            "aria-pressed": IV.texture === VV,
                                            onClick: () => {
                                              OV({
                                                texture: VV
                                              })
                                            },
                                            children: FV ? (0, jV.jsx)("img", {
                                              src: FV,
                                              alt: ""
                                            }) : (0, jV.jsx)(eV, {
                                              name: "image"
                                            })
                                          }, VV)
                                        }))
                                      })]
                                    }), (0, jV.jsx)(xi, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: IV.manualEmitCount,
                                      onChange: VV => {
                                        OV({
                                          manualEmitCount: VV
                                        })
                                      }
                                    }), (0, jV.jsx)(ni, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: IV.minLifeTime,
                                      high: IV.maxLifeTime,
                                      onChange: (VV, GV) => {
                                        OV({
                                          minLifeTime: VV,
                                          maxLifeTime: GV
                                        })
                                      }
                                    }), (0, jV.jsx)(ni, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: IV.minEmitPower,
                                      high: IV.maxEmitPower,
                                      onChange: (VV, GV) => {
                                        OV({
                                          minEmitPower: VV,
                                          maxEmitPower: GV
                                        })
                                      }
                                    }), (0, jV.jsx)(ni, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: IV.minSize,
                                      high: IV.maxSize,
                                      onChange: (VV, GV) => {
                                        OV({
                                          minSize: VV,
                                          maxSize: GV
                                        })
                                      }
                                    }), (0, jV.jsx)(xi, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (iV = IV.gravity[1]) && void 0 !== iV ? iV : 0,
                                      onChange: VV => {
                                        var GV, FV;
                                        OV({
                                          gravity: [null !== (GV = IV.gravity[0]) && void 0 !== GV ? GV : 0, VV, null !== (FV = IV.gravity[2]) && void 0 !== FV ? FV : 0]
                                        })
                                      }
                                    }), (0, jV.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, jV.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, jV.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, jV.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: IV.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: VV => {
                                          OV({
                                            blendMode: Number(VV.target.value)
                                          })
                                        },
                                        children: Fl.map((VV => {
                                          let {
                                            mode: GV,
                                            label: FV
                                          } = VV;
                                          return (0, jV.jsx)("option", {
                                            value: GV,
                                            children: FV
                                          }, GV)
                                        }))
                                      })]
                                    }), (0, jV.jsx)(si, {
                                      opts: IV,
                                      onChange: VV => {
                                        OV({
                                          colorGradients: VV
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, jV.jsx)(mV, {
                                  code: tV,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var il = FV(7916),
                            ll = FV(2605);

                          function fl(VV, GV) {
                            return VV ? il.e.includes(GV) ? VV.getIngameIconUrl(GV) : VV.getItemIconUrl(GV) : null
                          }

                          function Kl(VV) {
                            var GV, FV, kV;
                            let {
                              part: iV,
                              assets: fV
                            } = VV;
                            const KV = fl(fV, iV.icon),
                              yV = null !== (GV = null === (FV = iV.style) || void 0 === FV ? void 0 : FV.fontSize) && void 0 !== GV ? GV : "1.8em",
                              IV = (0, cF.Oc)(iV.style);
                            return (0, jV.jsxs)("span", {
                              className: lV()("DocsBloxdTextIcon", {
                                Missing: !KV
                              }),
                              style: {
                                width: yV,
                                height: yV,
                                opacity: null === (kV = iV.style) || void 0 === kV ? void 0 : kV.opacity
                              },
                              title: KV ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [KV && IV && (0, jV.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: IV,
                                  maskImage: `url("${KV}")`,
                                  WebkitMaskImage: `url("${KV}")`
                                }
                              }), KV ? (0, jV.jsx)("img", {
                                src: KV,
                                alt: "",
                                className: lV()({
                                  Tinted: IV
                                })
                              }) : (0, jV.jsx)(eV, {
                                name: "image"
                              })]
                            })
                          }

                          function yl(VV) {
                            let {
                              parts: GV,
                              className: FV
                            } = VV;
                            const kV = (0, yi.c)(),
                              iV = [];
                            let fV = [];
                            const KV = VV => {
                              fV.length > 0 && (iV.push((0, jV.jsx)(ll.c, {
                                text: fV
                              }, `run-${VV}`)), fV = [])
                            };
                            return GV.forEach(((VV, GV) => {
                              "icon" !== DF(VV) || aF(VV.icon) ? fV.push(VV) : (KV(GV), iV.push((0, jV.jsx)(Kl, {
                                part: VV,
                                assets: kV
                              }, `icon-${GV}`)))
                            })), KV(GV.length), (0, jV.jsx)("div", {
                              className: lV()("DocsStyledTextPreview", FV),
                              children: iV
                            })
                          }
                          const Il = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let dl = null;

                          function Xl(VV) {
                            if (dl ??= document.createElement("canvas").getContext("2d"), !dl) return "#000000";
                            dl.fillStyle = "#000000", dl.fillStyle = VV;
                            const GV = dl.fillStyle;
                            return GV.startsWith("#") ? GV : "#000000"
                          }

                          function Ml(VV) {
                            let {
                              value: GV,
                              label: FV,
                              onChange: kV
                            } = VV;
                            return (0, jV.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, jV.jsx)("input", {
                                type: "color",
                                value: Xl(GV),
                                "aria-label": `${FV} picker`,
                                onChange: VV => {
                                  kV(VV.target.value)
                                }
                              }), (0, jV.jsx)("input", {
                                type: "text",
                                value: GV,
                                placeholder: "#ffb914 or gold",
                                "aria-label": FV,
                                spellCheck: !1,
                                onChange: VV => {
                                  kV(VV.target.value)
                                }
                              })]
                            })
                          }

                          function Ll(VV) {
                            let {
                              value: GV,
                              fontAwesomeIcons: FV,
                              onChange: iV
                            } = VV;
                            const fV = (0, yi.c)(),
                              [KV, yV] = (0, kV.useState)(aF(GV) ? "fontAwesome" : "bloxd"),
                              [IV, dV] = (0, kV.useState)(""),
                              XV = IV.trim().toLowerCase(),
                              MV = "bloxd" === KV ? il.e : FV,
                              LV = XV ? MV.filter((VV => VV.toLowerCase().includes(XV))) : MV;
                            return (0, jV.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, jV.jsx)("input", {
                                type: "text",
                                value: GV,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: VV => {
                                  iV(VV.target.value)
                                }
                              }), (0, jV.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, jV.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((VV => (0, jV.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": KV === VV,
                                    className: lV()("DocsVariantChip", {
                                      Active: KV === VV
                                    }),
                                    onClick: () => {
                                      yV(VV)
                                    },
                                    children: "bloxd" === VV ? `Bloxd icons (${il.e.length})` : `Font Awesome (${FV.length})`
                                  }, VV))), (0, jV.jsx)("input", {
                                    type: "search",
                                    value: IV,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: VV => {
                                      dV(VV.target.value)
                                    }
                                  })
                                ]
                              }), (0, jV.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [LV.map((VV => {
                                  const FV = "bloxd" === KV ? fl(fV, VV) : null;
                                  return (0, jV.jsx)("button", {
                                    type: "button",
                                    title: VV,
                                    "aria-label": VV,
                                    "aria-pressed": VV === GV,
                                    className: lV()("DocsIconPickerOption", {
                                      Active: VV === GV
                                    }),
                                    onClick: () => {
                                      iV(VV)
                                    },
                                    children: "fontAwesome" === KV ? (0, jV.jsx)(dk.e, {
                                      name: VV
                                    }) : FV ? (0, jV.jsx)("img", {
                                      src: FV,
                                      alt: ""
                                    }) : (0, jV.jsx)(eV, {
                                      name: "image"
                                    })
                                  }, VV)
                                })), 0 === LV.length && (0, jV.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", IV, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function jl(VV) {
                            let {
                              property: GV,
                              value: FV,
                              fontAwesomeIcons: kV,
                              onChange: iV
                            } = VV;
                            const {
                              field: lV,
                              label: fV
                            } = GV, KV = VV => "" !== VV || GV.isRequired ? VV : void 0;
                            switch (lV.kind) {
                              case "text":
                                return lV.multiline ? (0, jV.jsx)("textarea", {
                                  value: String(null !== FV && void 0 !== FV ? FV : ""),
                                  rows: 2,
                                  "aria-label": fV,
                                  onChange: VV => {
                                    iV(VV.target.value)
                                  }
                                }) : (0, jV.jsx)("input", {
                                  type: "text",
                                  value: String(null !== FV && void 0 !== FV ? FV : ""),
                                  "aria-label": fV,
                                  onChange: VV => {
                                    iV(KV(VV.target.value))
                                  }
                                });
                              case "size":
                                return (0, jV.jsx)("input", {
                                  type: "text",
                                  value: String(null !== FV && void 0 !== FV ? FV : ""),
                                  placeholder: GV.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": fV,
                                  spellCheck: !1,
                                  onChange: VV => {
                                    iV(KV(VV.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, jV.jsx)(Ml, {
                                  value: String(null !== FV && void 0 !== FV ? FV : ""),
                                  label: fV,
                                  onChange: VV => {
                                    iV(KV(VV))
                                  }
                                });
                              case "colours": {
                                const VV = Array.isArray(FV) ? FV : [],
                                  GV = VV => {
                                    iV(VV.length > 0 ? VV : void 0)
                                  };
                                return (0, jV.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [VV.map(((FV, kV) => (0, jV.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, jV.jsx)(Ml, {
                                      value: FV,
                                      label: `${fV} ${kV+1}`,
                                      onChange: FV => {
                                        GV(VV.map(((VV, GV) => GV === kV ? FV : VV)))
                                      }
                                    }), (0, jV.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${kV+1}`,
                                      onClick: () => {
                                        GV(VV.filter(((VV, GV) => GV !== kV)))
                                      },
                                      children: (0, jV.jsx)(eV, {
                                        name: "cross"
                                      })
                                    })]
                                  }, kV))), (0, jV.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var FV;
                                      GV([...VV, null !== (FV = VV.at(-1)) && void 0 !== FV ? FV : "#ffffff"])
                                    },
                                    children: [(0, jV.jsx)(eV, {
                                      name: "plus"
                                    }), 0 === VV.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var yV;
                                const VV = "number" === typeof FV ? FV : Number(null !== (yV = GV.defaultText) && void 0 !== yV ? yV : 0);
                                return (0, jV.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, jV.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: VV,
                                    "aria-label": fV,
                                    onChange: VV => {
                                      iV(Number(VV.target.value))
                                    }
                                  }), (0, jV.jsx)("output", {
                                    children: VV.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, jV.jsxs)("select", {
                                  value: String(null !== FV && void 0 !== FV ? FV : ""),
                                  "aria-label": fV,
                                  onChange: VV => {
                                    iV(KV(VV.target.value))
                                  },
                                  children: [!GV.isRequired && (0, jV.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", GV.defaultText, ")"]
                                  }), lV.options.map((VV => (0, jV.jsx)("option", {
                                    value: VV,
                                    children: VV
                                  }, VV)))]
                                });
                              case "icon":
                                return (0, jV.jsx)(Ll, {
                                  value: String(null !== FV && void 0 !== FV ? FV : ""),
                                  fontAwesomeIcons: kV,
                                  onChange: iV
                                })
                            }
                          }

                          function Rl(VV) {
                            let GV;
                            try {
                              GV = JSON.parse(VV)
                            } catch (FV) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${FV.message}`
                              }
                            }
                            return nF(GV) ? {
                              part: GV,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function el(VV) {
                            let {
                              parts: GV,
                              index: FV,
                              fontAwesomeIcons: iV,
                              onChange: lV,
                              IU: fV,
                              onClose: KV
                            } = VV;
                            const yV = (0, kV.useContext)(iF),
                              dV = (0, kV.useRef)(null),
                              XV = GV[FV],
                              MV = DF(XV),
                              [LV, RV] = (0, kV.useState)((() => JSON.stringify(XV, null, 2))),
                              gV = (0, kV.useMemo)((() => "other" === MV ? Rl(LV).error : null), [MV, LV]);
                            (0, kV.useEffect)((() => {
                              var VV;
                              null === (VV = dV.current) || void 0 === VV || VV.focus()
                            }), []);
                            const YV = (0, jV.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: VV => {
                                VV.target === VV.currentTarget && KV()
                              },
                              children: (0, jV.jsxs)("div", {
                                ref: dV,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${FV+1}: ${BF[MV]}`,
                                tabIndex: -1,
                                onKeyDown: VV => {
                                  "Escape" === VV.key ? (VV.stopPropagation(), KV()) : "Tab" === VV.key && dV.current && function(VV, GV) {
                                    const FV = Array.from(VV.querySelectorAll(GF.b)),
                                      kV = FV[0],
                                      iV = FV.at(-1);
                                    if (!kV || !iV) return;
                                    const lV = document.activeElement;
                                    !GV.shiftKey || lV !== kV && lV !== VV ? GV.shiftKey || lV !== iV || (GV.preventDefault(), kV.focus()) : (GV.preventDefault(), iV.focus())
                                  }(dV.current, VV)
                                },
                                children: [(0, jV.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, jV.jsxs)("div", {
                                    children: [(0, jV.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", FV + 1]
                                    }), (0, jV.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: BF[MV]
                                    })]
                                  }), (0, jV.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: KV,
                                    children: (0, jV.jsx)(eV, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, jV.jsx)(yl, {
                                  parts: GV,
                                  className: "DocsTextDialogPreview"
                                }), (0, jV.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === MV ? (0, jV.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, jV.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, jV.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: LV,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: VV => {
                                        RV(VV.target.value);
                                        const GV = Rl(VV.target.value);
                                        null !== GV.part && lV(GV.part)
                                      }
                                    }), gV && (0, jV.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: gV
                                    })]
                                  }) : UF[MV].map((VV => {
                                    const GV = EF(XV, VV.path),
                                      FV = VV.isRequired ? JSON.stringify(rF(XV, VV.path)) === JSON.stringify(XV) : void 0 === GV;
                                    return (0, jV.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, jV.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, jV.jsx)("span", {
                                          children: VV.label
                                        }), (0, jV.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: FV,
                                          "aria-label": `Reset ${VV.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            lV(rF(XV, VV.path))
                                          },
                                          children: [(0, jV.jsx)(eV, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, jV.jsx)(jl, {
                                        property: VV,
                                        value: GV,
                                        fontAwesomeIcons: iV,
                                        onChange: GV => {
                                          lV(uF(XV, VV.path, GV))
                                        }
                                      }), !VV.isRequired && (0, jV.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", VV.defaultText]
                                      })]
                                    }, VV.path.join("."))
                                  }))
                                }), (0, jV.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, jV.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: fV,
                                    children: [(0, jV.jsx)(eV, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, jV.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: KV,
                                    children: "Done"
                                  })]
                                }), (0, jV.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Il.map((VV => (0, jV.jsx)("option", {
                                    value: VV
                                  }, VV)))
                                })]
                              })
                            });
                            return yV ? (0, IV.createPortal)(YV, yV) : YV
                          }
                          const gl = [{
                              label: "Icon and text",
                              parts: [{
                                icon: "Pixelated Heart"
                              }, " You gained a life!"]
                            }, {
                              label: "Coloured words",
                              parts: ["Welcome to ", {
                                str: "Sky Castle",
                                style: {
                                  color: "#ffb914",
                                  fontWeight: "bold"
                                }
                              }, ", adventurer!"]
                            }, {
                              label: "Achievement",
                              parts: [{
                                icon: "fa-solid fa-trophy",
                                style: {
                                  color: "gold"
                                }
                              }, {
                                str: " Achievement unlocked: ",
                                style: {
                                  opacity: .8
                                }
                              }, {
                                str: "Master Builder",
                                style: {
                                  color: "#4f94f1",
                                  fontStyle: "italic"
                                }
                              }]
                            }, {
                              label: "Loading bar",
                              parts: ["Charging ", {
                                type: "ProgressBar",
                                progress: .65,
                                colours: ["#4f94f1", "#9be15d"]
                              }, " Press ", {
                                type: "StyledKeyBinding",
                                action: "jump"
                              }]
                            }],
                            Yl = Object.keys(mF);

                          function wl(VV) {
                            let {
                              fontAwesomeIcons: GV
                            } = VV;
                            const [FV, iV] = (0, kV.useState)(gl[0].parts), [fV, KV] = (0, kV.useState)((() => SF(gl[0].parts))), [yV, IV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)(!1), [MV, LV] = (0, kV.useState)(null), [RV, gV] = (0, kV.useState)(!1), [YV, wV] = (0, kV.useState)(null), oV = (0, kV.useRef)(null), OV = SF(FV);
                            (0, kV.useLayoutEffect)((() => {
                              var VV;
                              if (!YV) return;
                              const GV = VV => {
                                  var GV;
                                  return null === (GV = oV.current) || void 0 === GV ? void 0 : GV.querySelector(`[data-focus-key="${VV}"]`)
                                },
                                FV = GV(YV.key);
                              null === (VV = FV && !FV.disabled ? FV : GV(YV.fallback)) || void 0 === VV || VV.focus(), wV(null)
                            }), [YV]);
                            const tV = VV => {
                                iV(VV), KV(SF(VV)), IV(null)
                              },
                              qV = VV => {
                                tV(FV.filter(((GV, FV) => FV !== VV))), wV({
                                  key: `edit-${Math.min(VV,FV.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              AV = (VV, GV) => {
                                const kV = [...FV],
                                  [iV] = kV.splice(VV, 1);
                                kV.splice(VV + GV, 0, iV), tV(kV);
                                wV({
                                  key: `${GV<0?"up":"down"}-${VV+GV}`,
                                  fallback: `edit-${VV+GV}`
                                })
                              };
                            return (0, jV.jsxs)("section", {
                              ref: oV,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, jV.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, jV.jsxs)("div", {
                                  children: [(0, jV.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, jV.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, jV.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: gl.map((VV => (0, jV.jsx)("button", {
                                  type: "button",
                                  className: lV()("DocsVariantChip", {
                                    Active: OV === SF(VV.parts)
                                  }),
                                  onClick: () => {
                                    tV(VV.parts)
                                  },
                                  children: VV.label
                                }, VV.label)))
                              }), (0, jV.jsx)(yl, {
                                parts: FV,
                                className: "DocsTextEditorPreview"
                              }), (0, jV.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, jV.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, jV.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, jV.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [FV.map(((VV, GV) => {
                                      const kV = DF(VV);
                                      return (0, jV.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, jV.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${GV}`,
                                          "aria-label": `Edit part ${GV+1}, ${BF[kV]}`,
                                          onClick: () => {
                                            LV(GV)
                                          },
                                          children: [(0, jV.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: BF[kV]
                                          }), (0, jV.jsx)(yl, {
                                            parts: [VV],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== kV && (0, jV.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: ZF(VV)
                                          })]
                                        }), (0, jV.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, jV.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${GV+1} up`,
                                            "data-focus-key": `up-${GV}`,
                                            disabled: 0 === GV,
                                            onClick: () => {
                                              AV(GV, -1)
                                            },
                                            children: (0, jV.jsx)(eV, {
                                              name: "chevron-up"
                                            })
                                          }), (0, jV.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${GV+1} down`,
                                            "data-focus-key": `down-${GV}`,
                                            disabled: GV === FV.length - 1,
                                            onClick: () => {
                                              AV(GV, 1)
                                            },
                                            children: (0, jV.jsx)(eV, {
                                              name: "chevron-down"
                                            })
                                          }), (0, jV.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${GV+1}`,
                                            onClick: () => {
                                              qV(GV)
                                            },
                                            children: (0, jV.jsx)(eV, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, GV)
                                    })), 0 === FV.length && (0, jV.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, jV.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: VV => {
                                      "Escape" === VV.key && RV && (VV.stopPropagation(), gV(!1), wV({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, jV.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": RV,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        gV(!RV)
                                      },
                                      children: [(0, jV.jsx)(eV, {
                                        name: "plus"
                                      }), "Add a part", (0, jV.jsx)(eV, {
                                        name: RV ? "chevron-up" : "chevron-down"
                                      })]
                                    }), RV && (0, jV.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Yl.map((VV => (0, jV.jsx)("li", {
                                        children: (0, jV.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (VV => {
                                              tV([...FV, mF[VV]]), gV(!1), LV(FV.length)
                                            })(VV)
                                          },
                                          children: BF[VV]
                                        })
                                      }, VV)))
                                    })]
                                  })]
                                }), (0, jV.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, jV.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, jV.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": dV,
                                      onClick: () => {
                                        XV(!dV)
                                      },
                                      children: [(0, jV.jsx)(eV, {
                                        name: dV ? "check" : "pencil"
                                      }), dV ? "Done" : "Edit"]
                                    })]
                                  }), dV ? (0, jV.jsxs)(jV.Fragment, {
                                    children: [(0, jV.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: fV,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: VV => {
                                        KV(VV.target.value);
                                        const GV = xF(VV.target.value);
                                        IV(GV.error), GV.parts && iV(GV.parts)
                                      }
                                    }), yV && (0, jV.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: yV
                                    })]
                                  }) : (0, jV.jsx)(mV, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${OV})`
                                  })]
                                })]
                              }), null !== MV && MV < FV.length && (0, jV.jsx)(el, {
                                parts: FV,
                                index: MV,
                                fontAwesomeIcons: GV,
                                onChange: VV => {
                                  ((VV, GV) => {
                                    tV(FV.map(((FV, kV) => kV === VV ? GV : FV)))
                                  })(MV, VV)
                                },
                                IU: () => {
                                  qV(MV), LV(null)
                                },
                                onClose: () => {
                                  LV(null), wV({
                                    key: `edit-${MV}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var ol = FV(7934),
                            Ol = FV(7918),
                            tl = FV(7931),
                            ql = FV(7938),
                            Al = FV(6816);
                          const Tl = 40,
                            cl = 800,
                            pl = 150,
                            al = 8e3,
                            Bl = 2e3;

                          function ml(VV, GV) {
                            return 12 * Math.log2(GV / VV)
                          }

                          function Dl(VV, GV) {
                            return Math.round(VV * 2 ** (GV / 12) * 10) / 10
                          }

                          function Cl(VV) {
                            return `${VV} ms`
                          }

                          function Ul(VV) {
                            return `${VV} st`
                          }
                          const Jl = [{
                            key: "variationSemitones",
                            label: "Word variation",
                            max: 6
                          }, {
                            key: "declineSemitones",
                            label: "Fall over a sentence",
                            max: 12
                          }, {
                            key: "questionRiseSemitones",
                            label: "Question rise",
                            max: 12
                          }, {
                            key: "exclaimLiftSemitones",
                            label: "Exclamation lift",
                            max: 12
                          }];

                          function El(VV) {
                            let {
                              synth: GV,
                              onChange: FV
                            } = VV;
                            const kV = (0, ol.g)(GV);
                            return (0, jV.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, jV.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, jV.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, jV.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, jV.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, jV.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, jV.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: ol.d.map((VV => (0, jV.jsx)("button", {
                                      type: "button",
                                      className: lV()("DocsVariantChip", {
                                        Active: GV.waveform === VV
                                      }),
                                      "aria-pressed": GV.waveform === VV,
                                      onClick: () => {
                                        FV({
                                          waveform: VV
                                        })
                                      },
                                      children: VV
                                    }, VV)))
                                  })]
                                }), (0, jV.jsx)(xi, {
                                  label: "Pitch",
                                  min: 0,
                                  max: ml(Tl, cl),
                                  step: .1,
                                  value: ml(Tl, GV.pitchHz),
                                  format: () => `${GV.pitchHz} Hz`,
                                  onChange: VV => {
                                    FV({
                                      pitchHz: Dl(Tl, VV)
                                    })
                                  }
                                }), (0, jV.jsx)(xi, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: GV.syllableMs,
                                  format: Cl,
                                  onChange: VV => {
                                    FV({
                                      syllableMs: VV
                                    })
                                  }
                                }), (0, jV.jsx)(xi, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: GV.volume,
                                  onChange: VV => {
                                    FV({
                                      volume: VV
                                    })
                                  }
                                })]
                              }), (0, jV.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, jV.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, jV.jsx)(xi, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: GV.durationMs,
                                  format: Cl,
                                  onChange: VV => {
                                    FV({
                                      durationMs: VV
                                    })
                                  }
                                }), (0, jV.jsx)(xi, {
                                  label: "Fade in",
                                  min: 0,
                                  max: kV.durationMs,
                                  step: 1,
                                  value: kV.attackMs,
                                  format: Cl,
                                  onChange: VV => {
                                    FV({
                                      attackMs: VV
                                    })
                                  }
                                }), (0, jV.jsx)(xi, {
                                  label: "Fade out",
                                  min: 0,
                                  max: kV.durationMs - kV.attackMs,
                                  step: 1,
                                  value: kV.releaseMs,
                                  format: Cl,
                                  onChange: VV => {
                                    FV({
                                      releaseMs: VV
                                    })
                                  }
                                }), (0, jV.jsx)(xi, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: GV.glideSemitones,
                                  format: Ul,
                                  onChange: VV => {
                                    FV({
                                      glideSemitones: VV
                                    })
                                  }
                                }), (0, jV.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, jV.jsx)(Al.e, {
                                    checked: null !== GV.lowpassHz,
                                    onChange: VV => {
                                      FV({
                                        lowpassHz: VV.target.checked ? Bl : null
                                      })
                                    }
                                  }), (0, jV.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== GV.lowpassHz && (0, jV.jsx)(xi, {
                                  label: "Filter",
                                  min: 0,
                                  max: ml(pl, al),
                                  step: .1,
                                  value: ml(pl, GV.lowpassHz),
                                  format: () => `${GV.lowpassHz} Hz`,
                                  onChange: VV => {
                                    FV({
                                      lowpassHz: Dl(pl, VV)
                                    })
                                  }
                                })]
                              }), (0, jV.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, jV.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Jl.map((VV => {
                                  let {
                                    key: kV,
                                    label: iV,
                                    max: lV
                                  } = VV;
                                  return (0, jV.jsx)(xi, {
                                    label: iV,
                                    min: 0,
                                    max: lV,
                                    step: .1,
                                    value: GV.intonation[kV],
                                    format: Ul,
                                    onChange: VV => {
                                      FV({
                                        intonation: {
                                          ...GV.intonation,
                                          [kV]: VV
                                        }
                                      })
                                    }
                                  }, kV)
                                }))]
                              })]
                            })
                          }
                          const ul = Object.keys(ol.e),
                            rl = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function Zl(VV) {
                            var GV;
                            const FV = JSON.stringify((0, ol.g)(VV));
                            return null !== (GV = ul.find((VV => JSON.stringify((0, ol.g)(ol.e[VV])) === FV))) && void 0 !== GV ? GV : null
                          }

                          function Wl(VV) {
                            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof VV || null === VV) return JSON.stringify(VV);
                            return `{\n${Object.entries(VV).map((VV=>{let[FV,kV]=VV;return`${GV}    ${FV}: ${Wl(kV,`${GV}    `)},`})).join("\n")}\n${GV}}`
                          }

                          function vl(VV, GV, FV) {
                            const kV = Zl(VV),
                              iV = [`    line: ${JSON.stringify(GV)},`];
                            return FV && iV.push(`    speakerName: ${JSON.stringify(FV)},`), iV.push("    voice,"), `const voice = ${kV?JSON.stringify(kV):Wl((0,ol.g)(VV))}\n\napi.setClientOption(playerId, "dialogue", {\n${iV.join("\n")}\n})`
                          }
                          const Sl = 400,
                            Pl = 90;
                          let Hl = null;

                          function nl(VV, GV, FV) {
                            return Hl ??= new AudioContext, Hl.resume(), (0, ql.d)(Hl, Hl.destination, VV, GV, FV, (() => {}))
                          }

                          function xl() {
                            const [VV, GV] = (0, kV.useState)(ol.e.regular), [FV, iV] = (0, kV.useState)(rl[0]), [fV, KV] = (0, kV.useState)("Innkeeper"), [yV, IV] = (0, kV.useState)(0), dV = Gi((VV => VV.volume)), XV = (0, kV.useRef)(null), MV = (0, kV.useRef)(0), LV = (0, kV.useRef)(0), RV = () => {
                              var VV;
                              null === (VV = XV.current) || void 0 === VV || VV.call(XV), XV.current = null
                            };
                            (0, kV.useEffect)((() => () => {
                              var VV;
                              null === (VV = XV.current) || void 0 === VV || VV.call(XV), window.clearTimeout(MV.current)
                            }), []);
                            const gV = (0, kV.useMemo)((() => ({
                                line: FV,
                                speakerName: fV || void 0,
                                voice: VV
                              })), [FV, fV, VV]),
                              YV = (0, kV.useRef)(gV);
                            YV.current = gV;
                            const oV = Zl(VV),
                              OV = VV => {
                                window.clearTimeout(MV.current), RV();
                                const {
                                  plan: GV,
                                  synth: FV
                                } = (0, tl.e)(VV);
                                FV && (XV.current = nl(FV, GV.blips, dV)), IV((VV => VV + 1))
                              },
                              tV = vl(VV, FV, fV);
                            return (0, jV.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, jV.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, jV.jsxs)("div", {
                                  children: [(0, jV.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, jV.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, jV.jsx)(wV, {
                                  text: tV,
                                  label: "Copy code"
                                })]
                              }), (0, jV.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [ul.map((VV => (0, jV.jsx)("button", {
                                  type: "button",
                                  className: lV()("DocsVariantChip", {
                                    Active: oV === VV
                                  }),
                                  "aria-pressed": oV === VV,
                                  onClick: () => {
                                    (VV => {
                                      const FV = ol.e[VV];
                                      GV(FV), OV({
                                        ...gV,
                                        voice: FV
                                      })
                                    })(VV)
                                  },
                                  children: VV
                                }, VV))), !oV && (0, jV.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, jV.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, jV.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, jV.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, jV.jsx)(Ol.c, {
                                      display: gV
                                    }, yV)
                                  }), (0, jV.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: VV => {
                                      VV.preventDefault(), OV(gV)
                                    },
                                    children: [(0, jV.jsx)("input", {
                                      value: FV,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: VV => {
                                        iV(VV.target.value)
                                      }
                                    }), (0, jV.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, jV.jsx)(eV, {
                                        name: "play"
                                      }), (0, jV.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, jV.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: rl.map((VV => (0, jV.jsx)("button", {
                                      type: "button",
                                      className: lV()("DocsVariantChip", {
                                        Active: FV === VV
                                      }),
                                      onClick: () => {
                                        var GV;
                                        iV(GV = VV), OV({
                                          ...gV,
                                          line: GV
                                        })
                                      },
                                      children: VV
                                    }, VV)))
                                  }), (0, jV.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, jV.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, jV.jsx)("input", {
                                      value: fV,
                                      placeholder: "No name",
                                      onChange: VV => {
                                        KV(VV.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, jV.jsx)(El, {
                                  synth: VV,
                                  onChange: FV => {
                                    const kV = {
                                      ...VV,
                                      ...FV
                                    };
                                    GV(kV);
                                    const iV = {
                                        ...gV,
                                        voice: kV
                                      },
                                      lV = performance.now();
                                    if (lV - LV.current >= Pl) {
                                      LV.current = lV, RV();
                                      const VV = (0, tl.e)(iV).plan.blips[0];
                                      VV && (XV.current = nl((0, ol.g)(kV), [{
                                        ...VV,
                                        atMs: 0
                                      }], dV))
                                    }
                                    window.clearTimeout(MV.current), MV.current = window.setTimeout((() => {
                                      OV(YV.current)
                                    }), Sl)
                                  }
                                })]
                              }), (0, jV.jsx)(mV, {
                                code: tV,
                                lang: "ts"
                              })]
                            })
                          }
                          var sl = FV(7954);
                          const Nl = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            zl = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            bl = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${zl}`, "g"), sl.k],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, sl.k]
                            ];

                          function hl(VV) {
                            return `${VV.pageId}#${VV.anchor}`
                          }
                          let Ql, Vf, Gf;

                          function Ff(VV) {
                            const GV = (0, DV.k)(VV),
                              FV = new Set;
                            for (const [, , kV] of GV.matchAll(DV.e)) {
                              const VV = kV.startsWith("#") ? BG(kV) : null,
                                GV = VV ? hl({
                                  pageId: VV.page.id,
                                  anchor: VV.anchor
                                }) : null;
                              null !== GV && (Ql || (Ql = new Set(qG.flatMap((VV => RG(VV.layout) ? pG(VV).sections.map((GV => hl({
                                pageId: VV.id,
                                anchor: GV.heading.anchor
                              }))) : [])))), Ql).has(GV) && FV.add(GV)
                            }
                            for (const [, , kV] of GV.matchAll(Nl)) {
                              const VV = VF(kV);
                              VV && FV.add(hl(VV))
                            }
                            return FV
                          }

                          function kf(VV, GV) {
                            const FV = new Set,
                              kV = function(VV) {
                                return VV.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(VV);
                            for (const [, iV] of kV.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) FV.add(iV);
                            for (const [iV, lV] of bl)
                              for (const [, VV] of(0, sl.d)(kV, iV, lV)) GV.has(VV) && FV.add(VV);
                            return FV
                          }

                          function lf(VV, GV, FV, kV) {
                            const iV = VV.get(GV);
                            iV ? !kV && iV.some((VV => VV.pageId === FV.pageId)) || iV.push(FV) : VV.set(GV, [FV])
                          }
                          const ff = /^[A-Za-z_$][\w$]*$/;

                          function Kf(VV) {
                            return ff.test(VV.name) ? VV.name : "options"
                          }

                          function yf(VV, GV) {
                            const FV = VV.params.map(Kf).join(", ");
                            return GV ? `${VV.name} = (${FV}) => {\n\t\n}` : `api.${VV.name}(${FV})`
                          }

                          function If(VV) {
                            let {
                              method: GV,
                              isCallback: FV
                            } = VV;
                            return (0, jV.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, jV.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [FV ? (0, jV.jsxs)(jV.Fragment, {
                                  children: [(0, jV.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: GV.name
                                  }), (0, jV.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, jV.jsxs)(jV.Fragment, {
                                  children: [(0, jV.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, jV.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: GV.name
                                  }), (0, jV.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), GV.params.map(((VV, FV) => (0, jV.jsxs)(kV.Fragment, {
                                  children: [FV > 0 && (0, jV.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, jV.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${GV.name}-${Kf(VV)}`,
                                    children: VV.name
                                  })]
                                }, VV.name))), (0, jV.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: FV ? ") => " : ")"
                                }), FV && !GV.returns && (0, jV.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), GV.returns && GV.returns.type && (0, jV.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!FV && (0, jV.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, jV.jsx)(RF, {
                                  type: GV.returns.type
                                })]
                              })]
                            })
                          }

                          function df(VV) {
                            let {
                              title: GV,
                              references: FV
                            } = VV;
                            const iV = (0, kV.useContext)(FF);
                            return (0, jV.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, jV.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: GV
                              }), FV.map((VV => (0, jV.jsx)(fV.d, {
                                to: DG(iV, TG(VV.pageId), VV.anchor),
                                children: VV.label
                              }, `${VV.pageId}#${VV.anchor}`)))]
                            })
                          }

                          function Xf(VV) {
                            var GV, FV;
                            let {
                              pageId: kV,
                              anchor: iV
                            } = VV;
                            const lV = hl({
                                pageId: kV,
                                anchor: iV
                              }),
                              fV = null !== (GV = function() {
                                if (!Gf) {
                                  Gf = new Map;
                                  const kV = new Set(qG.filter((VV => "callbacks" === VV.layout)).flatMap((VV => pG(VV).sections.map((VV => VV.heading.text)))));
                                  for (const iV of qG)
                                    if (("article" === iV.layout || "snippets" === iV.layout) && "codeApi" === iV.section)
                                      for (const lV of (0, DV.v)(pG(iV)))
                                        for (const {
                                            code: fV
                                          }
                                          of(0, DV.l)(lV.blocks))
                                          for (const KV of kf(fV, kV)) {
                                            const kV = QG().get(KV);
                                            if (kV) {
                                              var VV, GV, FV;
                                              const fV = {
                                                pageId: iV.id,
                                                anchor: null !== (VV = null === (GV = lV.heading) || void 0 === GV ? void 0 : GV.anchor) && void 0 !== VV ? VV : "",
                                                label: null !== (FV = iV.navTitle) && void 0 !== FV ? FV : iV.title
                                              };
                                              lf(Gf, hl(kV), fV, !1)
                                            }
                                          }
                                }
                                return Gf
                              }().get(lV)) && void 0 !== GV ? GV : [],
                              KV = null !== (FV = function() {
                                if (!Vf) {
                                  Vf = new Map;
                                  const VV = TG("changelog");
                                  for (const GV of pG(VV).sections) {
                                    const FV = new Set(GV.blocks.flatMap((VV => [...Ff(VV)])));
                                    for (const kV of FV) {
                                      const FV = {
                                        pageId: VV.id,
                                        anchor: GV.heading.anchor,
                                        label: GV.heading.text
                                      };
                                      lf(Vf, kV, FV, !0)
                                    }
                                  }
                                }
                                return Vf
                              }().get(lV)) && void 0 !== FV ? FV : [];
                            return 0 === fV.length && 0 === KV.length ? null : (0, jV.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [fV.length > 0 && (0, jV.jsx)(df, {
                                title: "Used in",
                                references: fV
                              }), KV.length > 0 && (0, jV.jsx)(df, {
                                title: "Changelog",
                                references: KV
                              })]
                            })
                          }

                          function Mf(VV) {
                            let {
                              method: GV,
                              pageId: FV,
                              anchor: kV,
                              isCallback: iV
                            } = VV;
                            const lV = iV ? void 0 : NG().get(GV.name),
                              fV = GV.description.length > 0 || null === lV || void 0 === lV || !lV.description ? GV.description : (0, DV.D)(lV.description);
                            return (0, jV.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, jV.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, jV.jsx)(QF, {
                                  level: 2,
                                  text: GV.name,
                                  anchor: kV,
                                  className: "DocsCardTitle"
                                }), (0, jV.jsx)(wV, {
                                  text: yf(GV, iV),
                                  label: iV ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, jV.jsx)(If, {
                                method: GV,
                                isCallback: iV
                              }), lV && null !== lV.deprecation && (0, jV.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, jV.jsx)("strong", {
                                  children: "Deprecated"
                                }), lV.deprecation && (0, jV.jsxs)(jV.Fragment, {
                                  children: [": ", (0, jV.jsx)(MF, {
                                    text: (KV = lV.deprecation, (0, sl.r)(KV, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, sl.i)("`\\w"), (VV => {
                                      let [GV] = VV;
                                      return QG().has(GV) ? `\`${GV}\`` : GV
                                    })))
                                  })]
                                })]
                              }), fV.length > 0 && (0, jV.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, jV.jsx)(kk, {
                                  blocks: fV
                                })
                              }), GV.params.length > 0 && (0, jV.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, jV.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, jV.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: GV.params.map((VV => (0, jV.jsxs)("div", {
                                    id: `${GV.name}-${Kf(VV)}`,
                                    className: "DocsParam",
                                    children: [(0, jV.jsxs)("dt", {
                                      children: [(0, jV.jsx)("code", {
                                        className: "DocsParamName",
                                        children: VV.name
                                      }), (0, jV.jsx)(RF, {
                                        type: VV.type
                                      })]
                                    }), VV.description && (0, jV.jsx)("dd", {
                                      children: (0, jV.jsx)(MF, {
                                        text: VV.description
                                      })
                                    })]
                                  }, VV.name)))
                                })]
                              }), GV.returns && (GV.returns.type || GV.returns.description.length > 0) && (0, jV.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, jV.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, jV.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [GV.returns.type && (0, jV.jsx)(RF, {
                                    type: GV.returns.type
                                  }), GV.returns.description.length > 0 && (0, jV.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, jV.jsx)(kk, {
                                      blocks: GV.returns.description
                                    })
                                  })]
                                })]
                              }), (0, jV.jsx)(Xf, {
                                pageId: FV,
                                anchor: kV
                              })]
                            });
                            var KV
                          }

                          function Lf(VV) {
                            var GV;
                            return null !== VV.defaultValue && "undefined" !== VV.defaultValue ? VV.defaultValue : null !== (GV = VV.example) && void 0 !== GV ? GV : "value"
                          }

                          function jf(VV) {
                            let {
                              setting: GV,
                              pageId: FV,
                              anchor: kV,
                              setterSnippet: iV
                            } = VV;
                            const lV = null === GV.defaultValue ? null : KF(GV.defaultValue);
                            return (0, jV.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, jV.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, jV.jsx)(QF, {
                                  level: 2,
                                  text: GV.name,
                                  anchor: kV,
                                  className: "DocsCardTitle"
                                }), (0, jV.jsx)(wV, {
                                  text: iV(GV.name, Lf(GV)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, jV.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, jV.jsxs)("div", {
                                  children: [(0, jV.jsx)("dt", {
                                    children: "Type"
                                  }), (0, jV.jsx)("dd", {
                                    children: (0, jV.jsx)(RF, {
                                      type: GV.type
                                    })
                                  })]
                                }), null !== GV.defaultValue && (0, jV.jsxs)("div", {
                                  children: [(0, jV.jsx)("dt", {
                                    children: "Default"
                                  }), (0, jV.jsx)("dd", {
                                    children: (0, jV.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [lV && (0, jV.jsx)(yF, {
                                        colour: lV
                                      }), GV.defaultValue]
                                    })
                                  })]
                                }), null !== GV.example && (0, jV.jsxs)("div", {
                                  children: [(0, jV.jsx)("dt", {
                                    children: "Example"
                                  }), (0, jV.jsx)("dd", {
                                    children: (0, jV.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: GV.example
                                    })
                                  })]
                                })]
                              }), GV.description.length > 0 && (0, jV.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, jV.jsx)(kk, {
                                  blocks: GV.description
                                })
                              }), (0, jV.jsx)(Xf, {
                                pageId: FV,
                                anchor: kV
                              })]
                            })
                          }

                          function Rf(VV) {
                            let {
                              section: GV
                            } = VV;
                            return (0, jV.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, jV.jsx)(QF, {
                                level: 2,
                                text: GV.heading.text,
                                anchor: GV.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, jV.jsx)("div", {
                                className: "DocsProse",
                                children: (0, jV.jsx)(kk, {
                                  blocks: GV.blocks
                                })
                              })]
                            })
                          }

                          function ef(VV) {
                            let {
                              section: GV
                            } = VV;
                            return (0, jV.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, jV.jsx)(QF, {
                                level: GV.heading.level,
                                text: GV.heading.text,
                                anchor: GV.heading.anchor
                              }), (0, jV.jsx)(kk, {
                                blocks: GV.blocks
                              })]
                            })
                          }
                          var gf = FV(2435);

                          function Yf(VV) {
                            let {
                              action: GV,
                              detail: FV
                            } = VV;
                            return (0, jV.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [GV, (0, jV.jsx)("span", {
                                className: "DocsActionDetail",
                                children: FV
                              })]
                            })
                          }

                          function wf(VV) {
                            let {
                              label: GV,
                              fileName: FV,
                              detail: kV,
                              blob: iV
                            } = VV;
                            return (0, jV.jsx)(Yf, {
                              action: (0, jV.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, gf.c)(iV(), FV)
                                },
                                "aria-label": `Download ${FV}`,
                                children: [(0, jV.jsx)(eV, {
                                  name: "layers"
                                }), (0, jV.jsx)("span", {
                                  children: GV
                                })]
                              }),
                              detail: (0, jV.jsxs)(jV.Fragment, {
                                children: [(0, jV.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: FV
                                }), kV && (0, jV.jsx)("span", {
                                  children: kV
                                })]
                              })
                            })
                          }

                          function of(VV) {
                            let {
                              title: GV,
                              downloads: FV
                            } = VV;
                            return (0, jV.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, jV.jsx)(QF, {
                                level: 2,
                                text: GV,
                                anchor: (0, DV.t)(GV)
                              }), FV.map((VV => (0, jV.jsx)(wf, {
                                label: VV.name,
                                fileName: VV.fileName,
                                detail: VV.detail,
                                blob: VV.blob
                              }, VV.fileName)))]
                            })
                          }

                          function Of() {
                            const [VV, GV] = (0, kV.useState)(null), [iV, lV] = (0, kV.useState)(!1);
                            return (0, kV.useEffect)((() => {
                              let VV = !1;
                              return FV.e(171).then((() => FV(42996))).then((FV => {
                                const kV = FV.getShaderKitDownloads();
                                VV || GV(kV)
                              })).catch((GV => {
                                console.error("Could not load the shader pack downloads", GV), VV || lV(!0)
                              })), () => {
                                VV = !0
                              }
                            }), []), iV ? (0, jV.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : VV ? (0, jV.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, jV.jsx)(of, {
                                title: "Packs",
                                downloads: VV.packs
                              }), (0, jV.jsx)(of, {
                                title: "Presets",
                                downloads: VV.presets
                              }), (0, jV.jsx)(of, {
                                title: "API files",
                                downloads: VV.apiFiles
                              })]
                            }) : (0, jV.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var tf = FV(7957);

                          function qf() {
                            return (0, jV.jsx)(Yf, {
                              action: (0, jV.jsxs)(fV.d, {
                                className: "DocsActionButton",
                                to: tf.N,
                                children: [(0, jV.jsx)(eV, {
                                  name: "sparkle"
                                }), (0, jV.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function Af() {
                            const VV = HV(),
                              GV = (0, yi.c)(),
                              [FV, iV] = (0, kV.useState)(oi),
                              fV = (0, kV.useMemo)((() => VV.map((VV => VV.name))), [VV]),
                              {
                                filter: KV,
                                setFilter: yV,
                                targetName: IV
                              } = wi(fV, nV),
                              dV = KV.trim().toLowerCase(),
                              XV = (0, kV.useMemo)((() => dV ? VV.filter((VV => [VV.name, VV.file, VV.blocks].some((VV => VV.toLowerCase().includes(dV))))) : VV), [VV, dV]);
                            return (0, jV.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, jV.jsx)(wf, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([ZV], {
                                  type: "text/markdown"
                                })
                              }), (0, jV.jsx)(Ik, {
                                className: "DocsFilterBar",
                                value: KV,
                                placeholder: `Search ${VV.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: VV => {
                                  yV(VV), iV(oi)
                                },
                                count: dV ? {
                                  visible: XV.length,
                                  total: VV.length
                                } : null
                              }), (0, jV.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: XV.slice(0, FV).map((VV => {
                                  var FV;
                                  const kV = null !== (FV = null === GV || void 0 === GV ? void 0 : GV.getBlockTextureUrl(VV.file)) && void 0 !== FV ? FV : null;
                                  return (0, jV.jsxs)("div", {
                                    id: nV(VV.name),
                                    className: lV()("DocsCatalogueTile", {
                                      Linked: VV.name === IV
                                    }),
                                    children: [(0, jV.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: kV && (0, jV.jsx)(ti, {
                                        src: kV
                                      })
                                    }), (0, jV.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: VV.name,
                                      children: [(0, jV.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: WV
                                      }), VV.name.slice(WV.length)]
                                    }), (0, jV.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [VV.file, VV.frames && ` (${VV.frames})`]
                                    }), VV.blocks && (0, jV.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: VV.blocks
                                    }), (0, jV.jsx)(wV, {
                                      text: VV.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, VV.name)
                                }))
                              }), XV.length > FV && (0, jV.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  iV(XV.length)
                                },
                                children: ["Show all ", XV.length]
                              }), 0 === XV.length && (0, jV.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function Tf(VV) {
                            let {
                              section: GV,
                              query: FV
                            } = VV;
                            const {
                              intro: kV
                            } = kG(GV);
                            return (0, jV.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, jV.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, jV.jsx)(QF, {
                                  level: GV.heading.level,
                                  text: GV.heading.text,
                                  anchor: GV.heading.anchor
                                }), (!FV || iG("", kV, FV)) && (0, jV.jsx)(kk, {
                                  blocks: kV
                                })]
                              }), lG(GV, FV).map((VV => (0, jV.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, jV.jsx)(QF, {
                                  level: 3,
                                  text: VV.heading.text,
                                  anchor: VV.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, jV.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, jV.jsx)(kk, {
                                    blocks: VV.blocks
                                  })
                                })]
                              }, VV.heading.anchor)))]
                            })
                          }
                          const pf = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function af(VV) {
                            var GV, FV;
                            return null !== (GV = null === (FV = VV.cardKind) || void 0 === FV ? void 0 : FV.many) && void 0 !== GV ? GV : pf[VV.layout]
                          }

                          function Bf(VV, GV, FV) {
                            return "wgsl" !== VV.layout ? GV.length : GV.reduce(((VV, GV) => VV + lG(GV, FV).length), 0)
                          }

                          function mf(VV) {
                            let {
                              page: GV,
                              section: FV,
                              query: kV
                            } = VV;
                            if ("wgsl" === GV.layout) return (0, jV.jsx)(Tf, {
                              section: FV,
                              query: kV
                            });
                            if ("methods" === GV.layout || "callbacks" === GV.layout) return (0, jV.jsx)(Mf, {
                              method: Lk(FV),
                              pageId: GV.id,
                              anchor: FV.heading.anchor,
                              isCallback: "callbacks" === GV.layout
                            });
                            if ("settings" === GV.layout) {
                              const VV = function(VV) {
                                const GV = {
                                  name: VV.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const kV of VV.blocks) {
                                  var FV;
                                  if (Mk(kV)) continue;
                                  const VV = "paragraph" === kV.kind ? kV.text.match(jk) : null;
                                  if (!VV) {
                                    GV.description.push(kV);
                                    continue
                                  }
                                  const iV = null !== (FV = Xk(VV[2])) && void 0 !== FV ? FV : VV[2];
                                  "Type" === VV[1] ? GV.type = iV : "Default" === VV[1] ? GV.defaultValue = iV : "" !== iV && (GV.example = iV)
                                }
                                return GV.type ? GV : null
                              }(FV);
                              if (VV) return (0, jV.jsx)(jf, {
                                setting: VV,
                                pageId: GV.id,
                                anchor: FV.heading.anchor,
                                setterSnippet: GV.setterSnippet
                              })
                            }
                            return "snippets" === GV.layout ? (0, jV.jsx)(Rf, {
                              section: FV
                            }) : "changelog" === GV.layout ? (0, jV.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, jV.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, jV.jsx)(QF, {
                                  level: 2,
                                  text: FV.heading.text,
                                  anchor: FV.heading.anchor
                                })
                              }), (0, jV.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, jV.jsx)(kk, {
                                  blocks: Rk(FV.blocks)
                                })
                              })]
                            }) : GV.gallery ? (0, jV.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, jV.jsx)(QF, {
                                level: FV.heading.level,
                                text: FV.heading.text,
                                anchor: FV.heading.anchor
                              }), (0, jV.jsx)(ei, {
                                kind: GV.gallery,
                                content: pG(GV),
                                blocks: FV.blocks
                              })]
                            }) : (0, jV.jsx)(ef, {
                              section: FV
                            })
                          }

                          function Df(VV) {
                            var GV, FV, iV;
                            let {
                              page: lV,
                              onTocChange: fV
                            } = VV;
                            const KV = pG(lV),
                              [yV, IV] = (0, kV.useState)(""),
                              dV = "article" !== lV.layout,
                              XV = fk(lV.gallery) ? lV.gallery : null,
                              MV = null !== XV,
                              LV = yV.trim().toLowerCase(),
                              RV = (0, kV.useRef)(null),
                              eV = (0, kV.useCallback)((VV => {
                                var GV;
                                null === (GV = RV.current) || void 0 === GV || GV.preview(VV)
                              }), []),
                              gV = (0, kV.useMemo)((() => {
                                if (!lV.hasParticlePlayground) return [];
                                const VV = wk(KV.intro).find((VV => "names" === VV.kind && !VV.names.some((VV => null !== Bk(VV.name)))));
                                return "names" === (null === VV || void 0 === VV ? void 0 : VV.kind) ? VV.names.map((VV => VV.name)) : []
                              }), [lV, KV]),
                              YV = (0, kV.useMemo)((() => {
                                if (!lV.hasTextPlayground) return [];
                                const VV = KV.sections.flatMap((VV => VV.blocks.flatMap((VV => {
                                  var GV;
                                  return (null !== (GV = Yk(VV)) && void 0 !== GV ? GV : []).flatMap((VV => aF(VV.name) ? [VV.name] : []))
                                }))));
                                return [...new Set(VV)]
                              }), [lV, KV]),
                              wV = (0, kV.useMemo)((() => LV ? KV.sections.filter((VV => iG(VV.heading.text, VV.blocks, LV))) : KV.sections), [KV, LV]),
                              oV = (0, kV.useMemo)((() => function(VV, GV) {
                                let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return VV.hasTextureCatalogue ? [] : "wgsl" === VV.layout ? GV.flatMap((VV => {
                                  const GV = lG(VV, FV).map((VV => ({
                                    anchor: VV.heading.anchor,
                                    text: VV.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: VV.heading.anchor,
                                    text: VV.heading.text,
                                    level: 2
                                  }, ...GV]
                                })) : "article" !== VV.layout ? GV.map((VV => ({
                                  anchor: VV.heading.anchor,
                                  text: VV.heading.text,
                                  level: 2
                                }))) : GV.flatMap((VV => {
                                  const GV = VV.blocks.flatMap((VV => "heading" === VV.kind && 3 === VV.level ? [{
                                    anchor: VV.anchor,
                                    text: VV.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: VV.heading.anchor,
                                    text: VV.heading.text,
                                    level: 2
                                  }, ...GV]
                                }))
                              }(lV, wV, LV)), [lV, wV, LV]),
                              OV = Bf(lV, KV.sections, ""),
                              tV = null !== (GV = lV.childPageIds) && void 0 !== GV ? GV : lV.cardPageIds;
                            return (0, kV.useEffect)((() => {
                              fV(oV)
                            }), [oV, fV]), (0, jV.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, jV.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, jV.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [KV.title || lV.title, lV.badge && (0, jV.jsx)(oF, {
                                    label: lV.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, jV.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (FV = null === (iV = lV.badge) || void 0 === iV ? void 0 : iV.note) && void 0 !== FV ? FV : lV.summary
                                }), (0, jV.jsx)(Pi, {
                                  page: lV
                                }), dV && (0, jV.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, jV.jsxs)("span", {
                                    children: [(0, jV.jsx)("strong", {
                                      children: OV
                                    }), " ", af(lV)]
                                  })
                                })]
                              }), "" === lV.slug && (0, jV.jsx)(Yi, {}), XV && (0, jV.jsx)(qi, {
                                kind: XV
                              }, XV), lV.hasParticlePlayground && (0, jV.jsx)(kl, {
                                ref: RV,
                                textures: gV
                              }), !MV && KV.intro.length > 0 && (0, jV.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: lV.gallery ? (0, jV.jsx)(Ii.Provider, {
                                  value: lV.hasParticlePlayground ? eV : null,
                                  children: (0, jV.jsx)(ei, {
                                    kind: lV.gallery,
                                    content: KV,
                                    blocks: KV.intro
                                  })
                                }) : (0, jV.jsx)(kk, {
                                  blocks: Rk(KV.intro)
                                })
                              }), lV.hasShaderPackBrowse && (0, jV.jsx)(qf, {}), lV.hasTextPlayground && (0, jV.jsx)(wl, {
                                fontAwesomeIcons: YV
                              }), lV.hasVoicePlayground && (0, jV.jsx)(xl, {}), tV && (0, jV.jsx)(Yi, {
                                cards: tV.map((VV => ({
                                  pageId: VV
                                }))),
                                label: lV.title
                              }), lV.hasTextureCatalogue && (0, jV.jsx)(Af, {}), lV.hasShaderDownloads && (0, jV.jsx)(Of, {}), dV && (0, jV.jsx)(Ik, {
                                className: "DocsFilterBar",
                                value: yV,
                                placeholder: `Filter ${OV} ${af(lV)}\u2026`,
                                label: `Filter ${af(lV)}`,
                                onChange: IV,
                                count: LV ? {
                                  visible: Bf(lV, wV, LV),
                                  total: OV
                                } : null
                              }), !MV && !lV.hasTextureCatalogue && (0, jV.jsxs)("div", {
                                className: `DocsSections Layout-${lV.layout}`,
                                children: [wV.map((VV => (0, jV.jsx)(mf, {
                                  page: lV,
                                  section: VV,
                                  query: LV
                                }, VV.heading.anchor))), LV && 0 === wV.length && (0, jV.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", af(lV), " match \u201c", yV, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const Cf = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function Uf(VV) {
                            let {
                              entry: GV,
                              isActive: FV,
                              onNavigate: kV,
                              label: iV,
                              children: fV
                            } = VV;
                            return (0, jV.jsx)("a", {
                              href: `#${GV.anchor}`,
                              "aria-label": iV,
                              className: lV()(`Level${GV.level}`, {
                                Active: FV
                              }),
                              "aria-current": FV ? "location" : void 0,
                              onClick: VV => {
                                VV.preventDefault(), kV(GV.anchor)
                              },
                              children: fV
                            })
                          }

                          function Jf(VV) {
                            let {
                              toc: GV,
                              activeAnchor: FV,
                              onNavigate: iV
                            } = VV;
                            const fV = Math.max(0, GV.findIndex((VV => VV.anchor === FV))),
                              KV = (0, kV.useRef)(null),
                              yV = (0, kV.useRef)(!1);
                            (0, kV.useEffect)((() => {
                              var VV, FV;
                              const kV = null === (VV = KV.current) || void 0 === VV ? void 0 : VV.closest(".DocsToc"),
                                iV = null === (FV = KV.current) || void 0 === FV ? void 0 : FV.querySelector(".DocsTimelineNotch.Active");
                              if (!kV || !iV) return;
                              let lV = 0;
                              if (fV === GV.length - 1) lV = kV.scrollHeight;
                              else if (fV > 0) {
                                const VV = kV.getBoundingClientRect(),
                                  GV = iV.getBoundingClientRect();
                                lV = kV.scrollTop + GV.top + GV.height / 2 - (VV.top + kV.clientHeight / 2)
                              }
                              kV.scrollTo({
                                top: lV,
                                behavior: yV.current ? "smooth" : "auto"
                              }), yV.current = !0
                            }), [fV, GV.length]);
                            const IV = [];
                            return GV.forEach(((VV, GV) => {
                              var FV, kV, iV;
                              const lV = function(VV) {
                                  const GV = VV.trim().match(Cf);
                                  return GV ? {
                                    day: GV[1],
                                    month: `${GV[2]} ${GV[3]}`
                                  } : null
                                }(VV.text),
                                fV = null !== (FV = null === lV || void 0 === lV ? void 0 : lV.month) && void 0 !== FV ? FV : null;
                              null !== fV && (null === (kV = IV.at(-1)) || void 0 === kV ? void 0 : kV.month) === fV || IV.push({
                                month: fV,
                                entries: []
                              }), IV.at(-1).entries.push({
                                entry: VV,
                                day: null !== (iV = null === lV || void 0 === lV ? void 0 : lV.day) && void 0 !== iV ? iV : null,
                                index: GV
                              })
                            })), (0, jV.jsx)("ol", {
                              ref: KV,
                              className: "DocsTimeline",
                              children: IV.map((VV => {
                                let {
                                  month: GV,
                                  entries: FV
                                } = VV;
                                return (0, jV.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [GV && (0, jV.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: GV
                                  }), (0, jV.jsx)("ol", {
                                    children: FV.map((VV => {
                                      let {
                                        entry: GV,
                                        day: FV,
                                        index: kV
                                      } = VV;
                                      return (0, jV.jsx)("li", {
                                        className: lV()("DocsTimelineNotch", {
                                          Passed: kV < fV,
                                          Active: kV === fV
                                        }),
                                        children: (0, jV.jsx)(Uf, {
                                          entry: GV,
                                          isActive: kV === fV,
                                          onNavigate: iV,
                                          label: GV.text,
                                          children: (0, jV.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== FV && void 0 !== FV ? FV : GV.text
                                          })
                                        })
                                      }, GV.anchor)
                                    }))
                                  })]
                                }, FV[0].entry.anchor)
                              }))
                            })
                          }

                          function Ef(VV) {
                            let {
                              isChangelog: GV,
                              toc: FV,
                              activeAnchor: kV,
                              onNavigate: iV
                            } = VV;
                            return 0 === FV.length ? null : (0, jV.jsxs)(jV.Fragment, {
                              children: [(0, jV.jsx)("div", {
                                className: "DocsTocTitle",
                                children: GV ? "Updates" : "On this page"
                              }), GV ? (0, jV.jsx)(Jf, {
                                toc: FV,
                                activeAnchor: kV,
                                onNavigate: iV
                              }) : (0, jV.jsx)("ul", {
                                children: FV.map((VV => (0, jV.jsx)("li", {
                                  children: (0, jV.jsx)(Uf, {
                                    entry: VV,
                                    isActive: VV.anchor === kV,
                                    onNavigate: iV,
                                    children: VV.text.replace(/`/g, "")
                                  })
                                }, VV.anchor)))
                              })]
                            })
                          }
                          const uf = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            rf = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Zf = 20,
                            Wf = 10,
                            vf = 40,
                            Sf = 120,
                            Pf = new Map;

                          function Hf(VV) {
                            if (VV.hasTextureCatalogue) return HV().map((GV => ({
                              page: VV,
                              anchor: nV(GV.name),
                              title: GV.name,
                              kind: "Texture",
                              text: GV.blocks,
                              listedUnder: VV.title
                            })));
                            const GV = VV.gallery;
                            if (!GV) return [];
                            if (fk(GV)) return function(VV) {
                              return yk(VV).entries.map((VV => VV.name))
                            }(GV).map((FV => ({
                              page: VV,
                              anchor: tk(GV, FV),
                              title: FV,
                              kind: rf[GV],
                              text: "",
                              listedUnder: VV.title
                            })));
                            const FV = pG(VV);
                            return (0, DV.v)(FV).flatMap((kV => {
                              const iV = kV.heading ? `${VV.title} \u203a ${kV.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : VV.title;
                              return Ak(GV, FV, kV.blocks).flatMap((FV => "names" !== FV.kind ? [] : FV.names.map((kV => {
                                const lV = FV.isSongs ? "Song" : rf[GV];
                                return {
                                  page: VV,
                                  anchor: kV.anchor,
                                  title: kV.name,
                                  kind: lV,
                                  text: "",
                                  listedUnder: iV
                                }
                              }))))
                            }))
                          }

                          function nf(VV) {
                            return VV.filter((VV => "paragraph" === VV.kind)).map(DV.k).join(" ").replace(/[`*]/g, "")
                          }

                          function xf(VV) {
                            return pG(VV).sections.flatMap((GV => kG(GV).cards.map((GV => {
                              var FV, kV;
                              return {
                                page: VV,
                                anchor: GV.heading.anchor,
                                title: GV.heading.text,
                                kind: null !== (FV = null === (kV = VV.cardKind) || void 0 === kV ? void 0 : kV.one) && void 0 !== FV ? FV : "Section",
                                text: nf(GV.blocks)
                              }
                            }))))
                          }

                          function sf(VV, GV, FV) {
                            const kV = VV.title.toLowerCase();
                            let iV = 0;
                            if (kV === GV) iV = 100;
                            else if (kV.startsWith(GV)) iV = 80;
                            else if (kV.includes(GV)) iV = 60;
                            else if (FV.every((VV => kV.includes(VV)))) iV = 45;
                            else {
                              if (!VV.text.toLowerCase().includes(GV)) return 0;
                              iV = 20
                            }
                            return iV - Math.min(kV.length / 10, 9) + ("Page" === VV.kind ? 8 : "Method" === VV.kind ? 3 : 0) - (VV.listedUnder ? Zf : 0)
                          }

                          function Nf(VV, GV) {
                            const FV = VV.toLowerCase().indexOf(GV),
                              kV = Math.max(0, FV - Sf / 3);
                            return `${kV>0?"\u2026":""}${VV.slice(kV,kV+Sf)}${kV+Sf<VV.length?"\u2026":""}`
                          }

                          function zf(VV) {
                            let {
                              text: GV,
                              query: FV
                            } = VV;
                            const kV = FV ? GV.toLowerCase().indexOf(FV) : -1;
                            return -1 === kV ? (0, jV.jsx)(jV.Fragment, {
                              children: GV
                            }) : (0, jV.jsxs)(jV.Fragment, {
                              children: [GV.slice(0, kV), (0, jV.jsx)("mark", {
                                children: GV.slice(kV, kV + FV.length)
                              }), GV.slice(kV + FV.length)]
                            })
                          }

                          function bf(VV) {
                            let {
                              basePath: GV,
                              section: FV,
                              onClose: iV
                            } = VV;
                            const fV = (0, KV.p)(),
                              [yV, IV] = (0, kV.useState)(""),
                              [dV, XV] = (0, kV.useState)(0),
                              MV = (0, kV.useRef)(null),
                              LV = (0, kV.useRef)(null),
                              RV = yV.trim().toLowerCase(),
                              gV = (0, kV.useMemo)((() => {
                                const VV = function(VV) {
                                  let GV = Pf.get(VV);
                                  GV || (GV = qG.filter((GV => GV.section === VV)).flatMap((VV => {
                                    const GV = pG(VV),
                                      FV = {
                                        page: VV,
                                        anchor: "",
                                        title: VV.title,
                                        kind: "Page",
                                        text: VV.summary
                                      };
                                    if (VV.hasTextureCatalogue) return [FV, ...Hf(VV)];
                                    if ("wgsl" === VV.layout) return [FV, ...GV.sections.map((GV => ({
                                      page: VV,
                                      anchor: GV.heading.anchor,
                                      title: GV.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...xf(VV)];
                                    const kV = GV.sections.flatMap((GV => {
                                      const FV = {
                                          page: VV,
                                          anchor: GV.heading.anchor,
                                          title: GV.heading.text.replace(/`/g, ""),
                                          kind: uf[VV.layout],
                                          text: nf(GV.blocks)
                                        },
                                        kV = GV.blocks.flatMap((GV => "article" === VV.layout && "heading" === GV.kind && 3 === GV.level ? [{
                                          page: VV,
                                          anchor: GV.anchor,
                                          title: GV.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: FV.title
                                        }] : []));
                                      return [FV, ...kV]
                                    }));
                                    return [FV, ...kV, ...Hf(VV)]
                                  })), Pf.set(VV, GV));
                                  return GV
                                }(FV);
                                if (!RV) return VV.filter((VV => "Page" === VV.kind));
                                const GV = RV.split(/\s+/);
                                let kV = 0;
                                return VV.map((VV => ({
                                  entry: VV,
                                  score: sf(VV, RV, GV)
                                }))).filter((VV => VV.score > 0)).sort(((VV, GV) => GV.score - VV.score)).filter((VV => !VV.entry.listedUnder || (kV++, kV <= Wf))).slice(0, vf).map((VV => VV.entry))
                              }), [RV, FV]);
                            (0, kV.useEffect)((() => {
                              XV(0)
                            }), [RV]), (0, kV.useEffect)((() => {
                              const VV = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === VV || void 0 === VV || VV.focus()
                              }
                            }), []), (0, kV.useEffect)((() => {
                              var VV, GV;
                              null === (VV = MV.current) || void 0 === VV || null === (GV = VV.querySelector(".Active")) || void 0 === GV || GV.scrollIntoView({
                                block: "nearest"
                              })
                            }), [dV]);
                            const YV = VV => {
                              fV(DG(GV, VV.page, VV.anchor)), iV()
                            };
                            return (0, jV.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: VV => {
                                VV.target === VV.currentTarget && iV()
                              },
                              children: (0, jV.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: VV => {
                                  VV.target !== LV.current && VV.preventDefault()
                                },
                                onKeyDown: VV => {
                                  if ("Escape" === VV.key) iV();
                                  else if ("Tab" === VV.key) {
                                    var GV;
                                    VV.preventDefault(), null === (GV = LV.current) || void 0 === GV || GV.focus()
                                  }
                                },
                                children: [(0, jV.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, jV.jsx)(eV, {
                                    name: "magnifying-glass"
                                  }), (0, jV.jsx)("input", {
                                    ref: LV,
                                    autoFocus: !0,
                                    value: yV,
                                    placeholder: Zi[FV].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": gV.length > 0 ? `DocsSearchResult-${dV}` : void 0,
                                    onChange: VV => {
                                      IV(VV.target.value)
                                    },
                                    onKeyDown: VV => {
                                      if ("ArrowDown" === VV.key || "ArrowUp" === VV.key) {
                                        VV.preventDefault();
                                        const GV = "ArrowDown" === VV.key ? 1 : -1;
                                        XV((dV + GV + gV.length) % Math.max(gV.length, 1))
                                      } else "Enter" === VV.key && gV[dV] && YV(gV[dV])
                                    }
                                  }), (0, jV.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, jV.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: MV,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!RV && (0, jV.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), gV.map(((VV, GV) => {
                                    var FV;
                                    return (0, jV.jsxs)("li", {
                                      id: `DocsSearchResult-${GV}`,
                                      role: "option",
                                      "aria-selected": GV === dV,
                                      className: lV()("DocsSearchResult", {
                                        Active: GV === dV
                                      }),
                                      onMouseMove: () => {
                                        XV(GV)
                                      },
                                      onClick: () => {
                                        YV(VV)
                                      },
                                      children: [(0, jV.jsx)(eV, {
                                        name: VV.page.icon
                                      }), (0, jV.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, jV.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, jV.jsx)(zf, {
                                            text: VV.title,
                                            query: RV
                                          }), "Page" === VV.kind && VV.page.badge && (0, jV.jsx)(oF, {
                                            label: VV.page.badge.label
                                          })]
                                        }), VV.text && (0, jV.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, jV.jsx)(zf, {
                                            text: Nf(VV.text, RV),
                                            query: RV
                                          })
                                        })]
                                      }), (0, jV.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === VV.kind ? "Page" : null !== (FV = VV.listedUnder) && void 0 !== FV ? FV : `${VV.kind} \xb7 ${VV.page.title}`
                                      })]
                                    }, `${VV.page.id}#${VV.anchor}`)
                                  })), RV && 0 === gV.length && (0, jV.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", yV, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function hf(VV, GV) {
                            if (GV < 10) return `${VV.toFixed(1)}s`;
                            const FV = Math.floor(VV);
                            return `${Math.floor(FV/60)}:${String(FV%60).padStart(2,"0")}`
                          }

                          function Qf() {
                            const VV = Gi((VV => VV.track)),
                              GV = Gi((VV => VV.volume)),
                              [FV, iV] = (0, kV.useState)(0),
                              fV = (0, kV.useRef)(nk);
                            if ((0, kV.useEffect)((() => {
                                if (!VV) return;
                                if (iV(li()), "playing" !== VV.status) return;
                                let GV = 0;
                                const FV = () => {
                                  iV(li()), GV = requestAnimationFrame(FV)
                                };
                                return GV = requestAnimationFrame(FV), () => {
                                  cancelAnimationFrame(GV)
                                }
                              }), [VV]), !VV) return null;
                            const KV = "paused" !== VV.status,
                              yV = Math.min(FV, VV.duration);
                            return (0, jV.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, jV.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, jV.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": KV ? `Pause ${VV.name}` : `Play ${VV.name}`,
                                  onClick: ii,
                                  children: (0, jV.jsx)(eV, {
                                    name: KV ? "pause" : "play"
                                  })
                                }), (0, jV.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, jV.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, jV.jsx)("code", {
                                      children: VV.name
                                    }), (0, jV.jsx)("span", {
                                      children: VV.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, jV.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, jV.jsx)("span", {
                                      children: hf(yV, VV.duration)
                                    }), (0, jV.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: VV.duration || 1,
                                      step: .01,
                                      value: yV,
                                      disabled: 0 === VV.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${hf(yV,VV.duration)} of ${hf(VV.duration,VV.duration)}`,
                                      onChange: VV => {
                                        const GV = Number(VV.target.value);
                                        ! function(VV) {
                                          var GV;
                                          bk = VV, null === (GV = Nk) || void 0 === GV || GV.seek(VV)
                                        }(GV), iV(GV)
                                      }
                                    }), (0, jV.jsx)("span", {
                                      children: VV.duration > 0 ? hf(VV.duration, VV.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, jV.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, jV.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === GV ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === GV ? fi(fV.current) : (fV.current = GV, fi(0))
                                    },
                                    children: (0, jV.jsx)(eV, {
                                      name: "volume",
                                      className: lV()({
                                        Muted: 0 === GV
                                      })
                                    })
                                  }), (0, jV.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: GV,
                                    "aria-label": "Volume",
                                    onChange: VV => {
                                      fi(Number(VV.target.value))
                                    }
                                  })]
                                }), (0, jV.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var GV;
                                    null === (GV = document.querySelector(`[data-docs-track="${CSS.escape(xk(VV.name,VV.isSong))}"]`)) || void 0 === GV || GV.focus(), Ki()
                                  },
                                  children: (0, jV.jsx)(eV, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var VK = FV(36);
                          const GK = "docsTheme",
                            FK = window.matchMedia("(prefers-color-scheme: light)");

                          function kK(VV) {
                            let {
                              theme: GV,
                              onChange: FV
                            } = VV;
                            const kV = "dark" === GV ? "light" : "dark";
                            return (0, jV.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${kV} theme`,
                              title: `Switch to ${kV} theme`,
                              onClick: () => {
                                FV(kV)
                              },
                              children: (0, jV.jsx)(eV, {
                                name: "dark" === GV ? "moon" : "sun"
                              })
                            })
                          }
                          const iK = "https://github.com/Bloxdy/code-api",
                            lK = "https://discord.gg/playbloxd",
                            fK = 180,
                            KK = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function yK(VV) {
                            let {
                              basePath: GV,
                              activePage: FV,
                              embedded: kV,
                              onNavigate: iV
                            } = VV;
                            return (0, jV.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: Wi(FV.section, kV).map((VV => (0, jV.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, jV.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: VV.title
                                }), VV.links.map((VV => {
                                  var kV;
                                  let {
                                    pageId: KV,
                                    label: yV
                                  } = VV;
                                  const IV = TG(KV);
                                  return (0, jV.jsxs)(fV.d, {
                                    to: DG(GV, IV),
                                    className: lV()("DocsNavLink", {
                                      Active: IV.id === FV.id
                                    }),
                                    "aria-current": IV.id === FV.id ? "page" : void 0,
                                    onClick: iV,
                                    children: [(0, jV.jsx)(eV, {
                                      name: IV.icon
                                    }), (0, jV.jsxs)("span", {
                                      children: [null !== (kV = null !== yV && void 0 !== yV ? yV : IV.navTitle) && void 0 !== kV ? kV : IV.title, IV.badge && (0, jV.jsx)(oF, {
                                        label: IV.badge.label
                                      })]
                                    })]
                                  }, IV.id)
                                }))]
                              }, VV.key)))
                            })
                          }

                          function IK(VV) {
                            let {
                              basePath: GV,
                              page: FV
                            } = VV;
                            const kV = (iV = FV.section, AG.filter((VV => VV.section === iV)).flatMap((VV => VV.pageIds)));
                            var iV;
                            const lV = kV.indexOf(FV.id),
                              KV = lV > 0 ? TG(kV[lV - 1]) : null,
                              yV = lV < kV.length - 1 ? TG(kV[lV + 1]) : null;
                            return (0, jV.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [KV ? (0, jV.jsxs)(fV.d, {
                                className: "DocsPagerLink Previous",
                                to: DG(GV, KV),
                                children: [(0, jV.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, jV.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: KV.title
                                })]
                              }) : (0, jV.jsx)("span", {}), yV && (0, jV.jsxs)(fV.d, {
                                className: "DocsPagerLink Next",
                                to: DG(GV, yV),
                                children: [(0, jV.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, jV.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: yV.title
                                })]
                              })]
                            })
                          }

                          function dK(VV) {
                            let {
                              basePath: GV,
                              embedded: FV = !1
                            } = VV;
                            const {
                              pageSlug: iV = "",
                              subPageSlug: IV
                            } = (0, KV.r)(), dV = (0, KV.o)(), XV = (0, KV.p)(), MV = (LV = IV ? `${iV}/${IV}` : iV, qG.find((VV => VV.slug === LV)));
                            var LV;
                            const [RV, gV] = function() {
                              const [VV, GV] = (0, kV.useState)((() => {
                                const VV = VK.j.getItem(GK);
                                return "dark" === VV || "light" === VV ? VV : null
                              })), [FV, iV] = (0, kV.useState)(FK.matches ? "light" : "dark");
                              return (0, kV.useEffect)((() => {
                                const VV = () => {
                                  iV(FK.matches ? "light" : "dark")
                                };
                                return FK.addEventListener("change", VV), () => {
                                  FK.removeEventListener("change", VV)
                                }
                              }), []), [null !== VV && void 0 !== VV ? VV : FV, VV => {
                                VK.j.setItem(GK, VV), GV(VV)
                              }]
                            }(), [YV, wV] = (0, kV.useState)(null), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(!1), [AV, TV] = (0, kV.useState)([]), cV = function(VV, GV) {
                              const [FV, iV] = (0, kV.useState)("");
                              return (0, kV.useEffect)((() => {
                                if (!GV) return;
                                let FV = 0;
                                const kV = () => {
                                    var kV, lV;
                                    FV = 0;
                                    const fV = GV.getBoundingClientRect().top + fK;
                                    let KV = null !== (kV = null === (lV = VV[0]) || void 0 === lV ? void 0 : lV.anchor) && void 0 !== kV ? kV : "";
                                    for (const GV of VV) {
                                      const VV = document.getElementById(GV.anchor);
                                      VV && VV.getBoundingClientRect().top <= fV && (KV = GV.anchor)
                                    }
                                    GV.scrollTop + GV.clientHeight >= GV.scrollHeight - 2 && GV.scrollTop > 0 && VV.length > 0 && (KV = VV[VV.length - 1].anchor), iV(KV)
                                  },
                                  lV = () => {
                                    FV || (FV = requestAnimationFrame(kV))
                                  };
                                return kV(), GV.addEventListener("scroll", lV, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(FV), GV.removeEventListener("scroll", lV)
                                }
                              }), [VV, GV]), FV
                            }(AV, YV), pV = "" === iV && dV.hash ? function(VV) {
                              const GV = (0, DV.p)(VV);
                              if (aG(TG("welcome"), GV)) return null;
                              const FV = Object.hasOwn(mG, GV) ? mG[GV] : null;
                              if (FV) return {
                                page: TG(FV.pageId),
                                anchor: FV.anchor
                              };
                              const kV = TG("readme");
                              return aG(kV, GV) ? {
                                page: kV,
                                anchor: GV
                              } : BG(`#${GV}`)
                            }(dV.hash) : null;
                            (0, kV.useEffect)((() => (yV.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              yV.e.set({
                                musicOnFromPage: !0
                              }), Ki()
                            })), []), (0, kV.useEffect)((() => {
                              const VV = VV => {
                                const GV = VV.target;
                                if (GV.closest(".DocsTextDialog")) return;
                                const FV = GV.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(GV.tagName);
                                "k" === VV.key && (VV.metaKey || VV.ctrlKey) || "/" === VV.key && !FV ? (VV.preventDefault(), qV(!0)) : "Escape" === VV.key && OV(!1)
                              };
                              return window.addEventListener("keydown", VV), () => {
                                window.removeEventListener("keydown", VV)
                              }
                            }), []);
                            const aV = (0, kV.useRef)(null);
                            (0, kV.useLayoutEffect)((() => {
                              var VV, GV;
                              if (!YV) return;
                              const FV = aV.current === dV.pathname;
                              aV.current = dV.pathname;
                              const kV = (0, DV.p)(dV.hash),
                                iV = kV ? document.getElementById(kV) : null;
                              if (null === (VV = YV.querySelector(".DocsTargeted")) || void 0 === VV || VV.classList.remove("DocsTargeted"), null === iV || void 0 === iV || null === (GV = iV.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === GV || GV.classList.add("DocsTargeted"), iV) {
                                var lV;
                                const VV = iV.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (lV = iV.closest(".DocsChangelogEntry")) && void 0 !== lV ? lV : iV).scrollIntoView({
                                  block: VV ? "center" : "start",
                                  behavior: FV ? "smooth" : "auto"
                                })
                              } else FV || YV.scrollTo({
                                top: 0
                              })
                            }), [YV, dV.pathname, dV.hash, dV.key]);
                            const BV = (0, kV.useCallback)((() => {
                                OV(!1)
                              }), []),
                              mV = (0, kV.useCallback)((VV => {
                                XV({
                                  hash: VV
                                })
                              }), [XV]);
                            if (pV) return (0, jV.jsx)(KV.c, {
                              replace: !0,
                              to: DG(GV, pV.page, pV.anchor)
                            });
                            if (!MV) return (0, jV.jsx)(KV.c, {
                              replace: !0,
                              to: GV
                            });
                            const CV = FV ? "div" : "main",
                              UV = Zi[MV.section];
                            return (0, jV.jsx)(FF.Provider, {
                              value: GV,
                              children: (0, jV.jsx)(iF.Provider, {
                                value: YV,
                                children: (0, jV.jsxs)("div", {
                                  ref: wV,
                                  className: lV()("DocsSite", {
                                    Embedded: FV,
                                    NavOpen: oV
                                  }),
                                  "data-theme": RV,
                                  children: [(0, jV.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, jV.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": oV ? "Close menu" : "Open menu",
                                      "aria-expanded": oV,
                                      onClick: () => {
                                        OV(!oV)
                                      },
                                      children: (0, jV.jsx)(eV, {
                                        name: oV ? "cross" : "menu"
                                      })
                                    }), (0, jV.jsxs)(fV.d, {
                                      to: DG(GV, TG(UV.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, jV.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, jV.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, jV.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: UV.name
                                      })]
                                    }), (0, jV.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        qV(!0)
                                      },
                                      children: [(0, jV.jsx)(eV, {
                                        name: "magnifying-glass"
                                      }), (0, jV.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, jV.jsxs)("kbd", {
                                        children: [KK ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, jV.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, jV.jsxs)("a", {
                                        href: lK,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, jV.jsx)(eV, {
                                          name: "discord"
                                        }), (0, jV.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === MV.section && (0, jV.jsxs)("a", {
                                        href: iK,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, jV.jsx)(eV, {
                                          name: "external-link"
                                        }), (0, jV.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !FV && (0, jV.jsxs)(fV.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, jV.jsx)(eV, {
                                          name: "play"
                                        }), (0, jV.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, jV.jsx)(kK, {
                                        theme: RV,
                                        onChange: gV
                                      })]
                                    })]
                                  }), (0, jV.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, jV.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, jV.jsx)(yK, {
                                        basePath: GV,
                                        activePage: MV,
                                        embedded: FV,
                                        onNavigate: BV
                                      })
                                    }), (0, jV.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: BV
                                    }), (0, jV.jsxs)(CV, {
                                      className: "DocsMain",
                                      children: [(0, jV.jsx)(kF.Provider, {
                                        value: MV.section,
                                        children: (0, jV.jsx)(Df, {
                                          page: MV,
                                          onTocChange: TV
                                        }, MV.id)
                                      }), (0, jV.jsx)(IK, {
                                        basePath: GV,
                                        page: MV
                                      })]
                                    }), (0, jV.jsx)("aside", {
                                      className: lV()("DocsToc", {
                                        Timeline: "changelog" === MV.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, jV.jsx)(Ef, {
                                        isChangelog: "changelog" === MV.layout,
                                        toc: AV,
                                        activeAnchor: cV,
                                        onNavigate: mV
                                      })
                                    })]
                                  }), (0, jV.jsx)(Qf, {}), tV && (0, jV.jsx)(bf, {
                                    basePath: GV,
                                    section: MV.section,
                                    onClose: () => {
                                      qV(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7957: (VV, GV, FV) => {
                          FV.d(GV, {
                            $: () => BV,
                            D: () => XV,
                            E: () => mV,
                            H: () => eV,
                            I: () => ZV,
                            K: () => uV,
                            N: () => fV,
                            Q: () => rV,
                            T: () => IV,
                            U: () => KV,
                            V: () => JV,
                            W: () => EV,
                            Z: () => oV,
                            d: () => yV,
                            e: () => wV,
                            f: () => cV,
                            j: () => gV,
                            k: () => LV,
                            n: () => MV,
                            o: () => DV,
                            p: () => jV,
                            q: () => CV,
                            t: () => WV,
                            v: () => RV,
                            y: () => YV,
                            z: () => aV
                          });
                          var kV = FV(7961),
                            iV = FV(453),
                            lV = FV(7061);
                          const fV = "/shader-packs",
                            KV = `${fV}/publish`,
                            yV = "/docs/shaders";

                          function IV(VV) {
                            return `${fV}/${encodeURIComponent(VV)}`
                          }
                          let dV = null;

                          function XV(VV) {
                            dV = {
                              path: VV,
                              onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
                            }
                          }

                          function MV() {
                            return dV
                          }

                          function LV() {
                            dV = null
                          }

                          function jV(VV) {
                            return VV.playerHasRank("developer") || VV.playerHasRank("admin")
                          }
                          const RV = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            eV = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function gV(VV, GV) {
                            return VV.withFeatures.includes(GV) ? "with" : VV.withoutFeatures.includes(GV) ? "without" : null
                          }

                          function YV(VV) {
                            return null === VV ? "with" : "with" === VV ? "without" : null
                          }

                          function wV(VV) {
                            return "with" === VV ? "only" : null === VV ? "include" : void 0
                          }

                          function oV(VV, GV) {
                            const FV = gV(VV, GV),
                              kV = VV => VV.filter((VV => VV !== GV));
                            return {
                              withFeatures: null === FV ? [...VV.withFeatures, GV] : kV(VV.withFeatures),
                              withoutFeatures: "with" === FV ? [...VV.withoutFeatures, GV] : kV(VV.withoutFeatures)
                            }
                          }
                          const OV = "section",
                            tV = "sort",
                            qV = "filters",
                            AV = "q",
                            TV = "banned",
                            cV = "popular",
                            pV = "strict";

                          function aV(VV) {
                            var GV, FV, iV;
                            const fV = VV.get(OV),
                              KV = (null !== (GV = VV.get(qV)) && void 0 !== GV ? GV : pV).split(","),
                              yV = VV.get(TV);
                            return {
                              section: "favourites" === fV || "mine" === fV ? fV : "explore",
                              sort: null !== (FV = kV.H.find((GV => GV === VV.get(tV)))) && void 0 !== FV ? FV : cV,
                              withFeatures: RV.filter((VV => KV.includes(VV) && !KV.includes(`-${VV}`))),
                              withoutFeatures: RV.filter((VV => KV.includes(`-${VV}`))),
                              searchQuery: (null === (iV = VV.get(AV)) || void 0 === iV ? void 0 : iV.slice(0, kV.T)) || null,
                              pageNumber: (0, lV.e)(VV.get(lV.d)),
                              banned: "only" === yV ? "with" : "include" === yV ? null : "without"
                            }
                          }

                          function BV(VV, GV) {
                            var FV;
                            const kV = UV(GV);
                            (0, lV.h)(VV, OV, "explore" === GV.section ? null : GV.section), (0, lV.h)(VV, tV, GV.sort === cV ? null : GV.sort), (0, lV.h)(VV, qV, kV === pV ? null : kV), (0, lV.h)(VV, AV, GV.searchQuery), (0, lV.h)(VV, TV, null !== (FV = wV(GV.banned)) && void 0 !== FV ? FV : null), (0, lV.k)(VV, GV.pageNumber)
                          }

                          function mV(VV) {
                            const GV = new URLSearchParams;
                            return BV(GV, {
                              section: "explore",
                              sort: cV,
                              withFeatures: "strict" === VV ? [VV] : [VV, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${fV}?${GV.toString()}`
                          }

                          function DV(VV) {
                            return UV(VV) === pV
                          }

                          function CV(VV) {
                            return null !== VV.searchQuery || "with" === VV.banned || UV(VV) !== pV
                          }

                          function UV(VV) {
                            return RV.flatMap((GV => {
                              const FV = gV(VV, GV);
                              return "with" === FV ? [GV] : "without" === FV ? [`-${GV}`] : []
                            })).join(",")
                          }
                          const JV = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            EV = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function uV(VV) {
                            return Math.round(100 * Math.max(0, 1 - 1 / VV))
                          }

                          function rV(VV, GV, FV, iV) {
                            const lV = [];
                            VV.isBanned && lV.push({
                              tone: "warning",
                              text: iV("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: fV
                            } = VV;
                            if (null === VV.brokenError || fV && !fV.error || lV.push({
                                tone: "warning",
                                text: iV("shaderPackListing:ownerBroken"),
                                detail: VV.brokenError
                              }), null !== fV && void 0 !== fV && fV.error) lV.push({
                              tone: "warning",
                              text: iV(GV ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, kV.q)(fV.error) ? null : fV.error
                            });
                            else if (fV) {
                              const VV = null === fV.renderNotBefore ? 0 : fV.renderNotBefore - FV,
                                kV = String(Math.ceil(VV / 6e4)),
                                KV = iV(GV ? VV > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : VV > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: kV
                                });
                              lV.push({
                                tone: "info",
                                text: KV,
                                detail: null
                              })
                            }
                            return VV.listed || lV.push({
                              tone: "info",
                              text: iV("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), lV
                          }

                          function ZV(VV) {
                            return Math.max(1, Math.round(VV / 1024))
                          }

                          function WV(VV, GV, FV) {
                            return VV instanceof iV.e && VV.errorMessageForUser ? VV.errorMessageForUser : GV(FV)
                          }
                        }, 7890: (VV, GV, FV) => {
                          FV.d(GV, {
                            c: () => lV
                          });
                          var kV = FV(76);
                          let iV = null;

                          function lV() {
                            const [VV, GV] = (0, kV.useState)(null);
                            return (0, kV.useEffect)((() => {
                              let VV = !1;
                              return iV ??= Promise.all([FV.e(100), FV.e(102), FV.e(101), FV.e(103), FV.e(99), FV.e(39), FV.e(177)]).then((() => FV(42988))), iV.then((FV => {
                                VV || GV(FV)
                              }), (VV => {
                                console.error("Could not load the default textures", VV), iV = null
                              })), () => {
                                VV = !0
                              }
                            }), []), VV
                          }
                        }, 7938: (VV, GV, FV) => {
                          FV.d(GV, {
                            d: () => dV,
                            g: () => XV
                          });
                          var kV = FV(7941),
                            iV = FV(21);
                          const lV = .25,
                            fV = .85,
                            KV = .02,
                            yV = .01;

                          function IV(VV, GV, FV, kV, iV, lV, KV) {
                            const {
                              waveform: yV,
                              pitchHz: IV,
                              attackMs: dV,
                              releaseMs: XV,
                              lowpassHz: MV
                            } = FV, LV = iV + kV.durationMs / 1e3, jV = IV * 2 ** (kV.semitones / 12), RV = VV.createOscillator();
                            RV.type = yV, RV.frequency.setValueAtTime(jV, iV), RV.frequency.exponentialRampToValueAtTime(jV * 2 ** (kV.glideSemitones / 12), LV);
                            const eV = iV + Math.min(dV, kV.durationMs) / 1e3,
                              gV = VV.createGain();
                            gV.gain.setValueAtTime(0, iV), gV.gain.linearRampToValueAtTime(lV, eV), gV.gain.linearRampToValueAtTime(lV * fV, Math.max(eV, LV - XV / 1e3)), gV.gain.linearRampToValueAtTime(0, LV);
                            const YV = [RV];
                            if (null !== MV) {
                              const GV = VV.createBiquadFilter();
                              GV.type = "lowpass", GV.frequency.value = MV, YV.push(GV)
                            }
                            YV.push(gV, GV);
                            for (let fV = 1; fV < YV.length; fV++) YV[fV - 1].connect(YV[fV]);
                            return RV.onended = () => {
                              for (const VV of YV.slice(0, -1)) VV.disconnect();
                              KV()
                            }, RV.start(iV), RV.stop(LV), RV
                          }

                          function dV(VV, GV, FV, kV, iV, fV) {
                            if (0 === kV.length) return fV(), () => {};
                            const dV = lV * FV.volume * iV,
                              XV = VV.createGain();
                            XV.connect(GV);
                            const MV = VV.currentTime + KV,
                              LV = new Set;
                            for (const lV of kV) {
                              const GV = IV(VV, XV, FV, lV, MV + lV.atMs / 1e3, dV * lV.level, (() => {
                                LV.delete(GV), 0 === LV.size && (XV.disconnect(), fV())
                              }));
                              LV.add(GV)
                            }
                            return () => {
                              const GV = VV.currentTime;
                              XV.gain.setTargetAtTime(0, GV, yV);
                              for (const VV of LV) try {
                                VV.stop(GV + 5 * yV)
                              } catch {}
                            }
                          }

                          function XV(VV, GV) {
                            var FV;
                            const lV = kV.Howler.ctx,
                              fV = kV.Howler.masterGain;
                            if (!lV || !fV || !iV.e.get("soundOnFromAd")) return () => {};
                            const KV = kV.Howler;
                            return null === (FV = KV._autoResume) || void 0 === FV || FV.call(KV), dV(lV, fV, VV, GV, iV.e.get("soundVolume"), (() => {
                              var VV;
                              null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
                            }))
                          }
                        }, 7898: (VV, GV, FV) => {
                          FV.d(GV, {
                            b: () => KV,
                            f: () => iV,
                            g: () => yV,
                            j: () => fV,
                            l: () => lV
                          });
                          var kV = FV(2128);
                          const iV = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            lV = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            fV = `${kV.l} lists every page of the Bloxd Code API docs.`;

                          function KV(VV, GV) {
                            return `${VV.url}${encodeURIComponent(GV.toWellFormed())}`
                          }

                          function yV(VV) {
                            const GV = KV(iV, VV);
                            return GV.length <= 3e4 ? {
                              url: GV,
                              sendsPrompt: !0
                            } : {
                              url: new URL(iV.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7907: (VV, GV, FV) => {
                          function kV(VV) {
                            return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function iV(VV) {
                            return [parseInt(VV.slice(1, 3), 16), parseInt(VV.slice(3, 5), 16), parseInt(VV.slice(5, 7), 16)]
                          }
                          FV.d(GV, {
                            d: () => iV,
                            f: () => kV
                          })
                        }, 7941: (VV, GV, FV) => {
                          FV.r(GV), FV.d(GV, {
                            Howl: () => iV.Howl,
                            Howler: () => iV.Howler,
                            howlerOutput: () => yV,
                            howlerResumed: () => qV,
                            musicOutput: () => oV,
                            readyAudioContext: () => TV,
                            resumeHowler: () => tV,
                            whenAudioOutput: () => eV
                          });
                          var kV, iV = FV(7950),
                            lV = FV(1194),
                            fV = FV(7243);
                          const KV = iV.Howler,
                            yV = KV;

                          function IV() {
                            var VV, GV;
                            if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
                            const FV = navigator.audioSession;
                            let kV;
                            "auto" === (null === FV || void 0 === FV ? void 0 : FV.type) && (FV.type = "ambient");
                            try {
                              kV = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const iV = kV.createGain();
                            iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
                          }
                          KV._mobileUnloaded = !0;
                          const dV = KV.volume.bind(iV.Howler);
                          KV.volume = function() {
                            return IV(), dV(...arguments)
                          };
                          const XV = KV.mute.bind(iV.Howler);
                          KV.mute = VV => (IV(), XV(VV));
                          const MV = iV.Howl.prototype,
                            LV = MV.init;
                          MV.init = function(VV) {
                            return IV(), LV.call(this, VV)
                          };
                          let jV = [];
                          const RV = KV._setup;

                          function eV(VV) {
                            KV.ctx && KV.masterGain ? VV() : jV.push(VV)
                          }

                          function gV() {
                            for (; KV._html5AudioPool.length < KV.html5PoolSize;) {
                              const VV = new Audio;
                              VV._unlocked = !0, KV._releaseHtml5Audio(VV)
                            }
                            for (const GV of KV._howls)
                              if (!GV._webAudio)
                                for (const FV of GV._getSoundIds()) {
                                  var VV;
                                  const kV = null === (VV = GV._soundById(FV)) || void 0 === VV ? void 0 : VV._node;
                                  kV && !kV._unlocked && (kV._unlocked = !0, kV.load())
                                }
                          }
                          KV._setup = function() {
                            if (null === RV || void 0 === RV || RV.call(this), KV.ctx && KV.masterGain && jV.length > 0) {
                              const GV = jV;
                              jV = [];
                              for (const FV of GV) try {
                                FV()
                              } catch (VV) {
                                console.error("Audio output waiter failed", VV)
                              }
                            }
                          }, (0, fV.l)() && (KV._unlockAudio = () => {
                            const VV = KV.ctx;
                            if (KV._audioUnlocked || !VV) return;
                            KV.autoUnlock = !1;
                            const GV = VV.createBuffer(1, 1, 22050);
                            KV._scratchBuffer = GV;
                            const FV = new AbortController;
                            let kV = "afterPaint";
                            const iV = () => {
                                var kV;
                                if (KV._audioUnlocked) return;
                                null === (kV = KV._autoResume) || void 0 === kV || kV.call(KV);
                                const iV = VV.createBufferSource();
                                iV.buffer = GV, iV.connect(VV.destination), iV.start(0), VV.resume().catch((() => {})), iV.onended = () => {
                                  iV.disconnect(0), KV._audioUnlocked = !0, FV.abort();
                                  for (const VV of KV._howls) VV._emit("unlock")
                                }
                              },
                              yV = () => {
                                gV(), iV()
                              },
                              IV = GV => {
                                if (gV(), "inTap" === kV) {
                                  if ("running" === VV.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), iV()
                                } else "afterPaint" === kV && (kV = "queued", (0, lV.e)(GV.timeStamp, (() => {
                                  kV = "inTap", iV()
                                })))
                              };
                            for (const lV of ["touchstart", "touchend"]) document.addEventListener(lV, yV, {
                              capture: !0,
                              signal: FV.signal
                            });
                            for (const lV of fV.e) document.addEventListener(lV, IV, {
                              capture: !0,
                              signal: FV.signal
                            })
                          });
                          let YV = 0;
                          const wV = null === (kV = KV._autoSuspend) || void 0 === kV ? void 0 : kV.bind(iV.Howler);

                          function oV() {
                            TV();
                            const {
                              ctx: VV,
                              masterGain: GV
                            } = KV;
                            return VV && GV ? {
                              ctx: VV,
                              destination: GV,
                              holdAwake: VV => {
                                var GV, FV;
                                (YV += VV ? 1 : -1, VV) ? null === (GV = KV._autoResume) || void 0 === GV || GV.call(KV): null === (FV = KV._autoSuspend) || void 0 === FV || FV.call(KV)
                              },
                              sleep: () => {
                                var GV;
                                if (YV > 0 || "suspending" === KV.state || "running" !== VV.state) return;
                                OV(), null === (GV = KV._autoSuspend) || void 0 === GV || GV.call(KV);
                                const FV = KV._suspendTimer;
                                if (null === FV || void 0 === FV) return;
                                clearTimeout(FV), KV._suspendTimer = null, KV.state = "suspending";
                                const kV = () => {
                                  var VV, GV;
                                  (KV.state = "suspended", KV._resumeAfterSuspend) && (delete KV._resumeAfterSuspend, null === (VV = KV._autoResume) || void 0 === VV || VV.call(KV), null === (GV = KV._autoSuspend) || void 0 === GV || GV.call(KV))
                                };
                                VV.suspend().then(kV, kV)
                              },
                              wake: tV
                            } : null
                          }

                          function OV() {
                            KV._suspendTimer && (clearTimeout(KV._suspendTimer), KV._suspendTimer = null)
                          }

                          function tV() {
                            const VV = KV.ctx;
                            if (VV && "running" !== VV.state) {
                              if ("suspending" === KV.state) return KV._resumeAfterSuspend = !0, void VV.resume().catch((() => {}));
                              OV(), VV.resume().then(AV, (() => {}))
                            }
                          }

                          function qV() {
                            "suspending" !== KV.state ? AV() : KV._resumeAfterSuspend = !0
                          }

                          function AV() {
                            var VV;
                            KV.state = "running";
                            for (const GV of KV._howls) GV._emit("resume");
                            null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
                          }

                          function TV() {
                            var VV;
                            (KV.volume(), KV.ctx && KV.autoUnlock) && (null === (VV = KV._unlockAudio) || void 0 === VV || VV.call(KV))
                          }
                          wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
                            console.error("Button click sound failed to load", VV)
                          }))
                        }, 7847: (VV, GV, FV) => {
                          FV.d(GV, {
                            A: () => fV,
                            B: () => KV,
                            F: () => TV,
                            c: () => AV,
                            g: () => oV,
                            j: () => mV,
                            l: () => BV,
                            n: () => gV,
                            p: () => tV,
                            r: () => wV,
                            s: () => OV,
                            t: () => cV,
                            u: () => pV,
                            w: () => aV,
                            z: () => YV
                          });
                          var kV = FV(7854);
                          const iV = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let lV = iV;

                          function fV(VV) {
                            lV = null !== VV && void 0 !== VV ? VV : iV
                          }

                          function KV() {
                            return lV
                          }
                          const yV = new Set,
                            IV = new Set;
                          let dV = -1;
                          const XV = new Set,
                            MV = new Set;
                          let LV = 0,
                            jV = 0;
                          const RV = new Set,
                            eV = new Set;

                          function gV(VV) {
                            return yV.add(VV), () => {
                              yV.delete(VV)
                            }
                          }

                          function YV(VV, GV) {
                            for (const kV of yV) try {
                              kV(VV)
                            } catch (FV) {
                              GV(FV)
                            }
                          }

                          function wV(VV) {
                            return IV.add(VV), () => {
                              IV.delete(VV)
                            }
                          }

                          function oV(VV, GV) {
                            const FV = dV < 0 ? 0 : VV - dV;
                            dV = VV;
                            for (const iV of IV) try {
                              iV(FV)
                            } catch (kV) {
                              GV(kV)
                            }
                          }

                          function OV(VV) {
                            return XV.add(VV), () => {
                              XV.delete(VV)
                            }
                          }

                          function tV(VV) {
                            return MV.add(VV), () => {
                              MV.delete(VV)
                            }
                          }
                          let qV = 0;

                          function AV(VV) {
                            qV += VV
                          }

                          function TV() {
                            const VV = qV;
                            return qV = 0, VV
                          }

                          function cV(VV) {
                            return RV.add(VV), () => {
                              RV.delete(VV)
                            }
                          }

                          function pV(VV) {
                            return eV.add(VV), () => {
                              eV.delete(VV)
                            }
                          }

                          function aV() {
                            LV = 0, jV = 0, dV = -1
                          }

                          function BV(VV, GV) {
                            if ("paced" === VV) return jV += GV, null;
                            if ("drawn" !== VV && "skipped" !== VV) return null;
                            const FV = GV + jV;
                            return jV = 0, FV
                          }

                          function mV(VV, GV, FV, iV) {
                            const lV = (0, kV.j)(GV),
                              fV = VV > 0 ? performance.now() : 0;
                            for (let kV = 0; kV < VV; kV++)
                              for (const VV of RV) try {
                                VV()
                              } catch (KV) {
                                iV(KV)
                              }
                            if (VV > 0 && AV(performance.now() - fV), null !== FV) {
                              for (const VV of XV) try {
                                VV(FV)
                              } catch (KV) {
                                iV(KV)
                              }
                              LV += FV
                            }
                            if ("drawn" === GV) {
                              const VV = LV;
                              LV = 0;
                              for (const GV of MV) try {
                                GV(VV)
                              } catch (KV) {
                                iV(KV)
                              }
                            }
                            for (const kV of eV) try {
                              kV(VV, lV)
                            } catch (KV) {
                              iV(KV)
                            }
                          }
                        }, 7876: (VV, GV, FV) => {
                          FV.d(GV, {
                            c: () => yV,
                            f: () => lV,
                            h: () => KV
                          });
                          var kV = FV(4268),
                            iV = FV(7885);

                          function lV(VV) {
                            let {
                              action: GV,
                              flags: FV
                            } = VV;
                            return "mid-fire" === GV && 0 !== (FV & kV.b.AltLeftClick)
                          }
                          const fV = new Set;

                          function KV(VV) {
                            return fV.add(VV), () => {
                              fV.delete(VV)
                            }
                          }

                          function yV(VV) {
                            const GV = iV.e[255 & VV];
                            if (void 0 === GV) return;
                            const FV = VV >>> 8 & 255,
                              lV = {
                                action: GV,
                                down: 0 !== (FV & kV.b.Down),
                                flags: FV,
                                press: VV >>> 16
                              };
                            for (const kV of fV) kV(lV)
                          }
                        }, 7885: (VV, GV, FV) => {
                          FV.d(GV, {
                            e: () => iV,
                            i: () => lV,
                            l: () => fV,
                            n: () => kV,
                            p: () => KV
                          });
                          const kV = {
                              Mouse1: 1,
                              Mouse2: 2,
                              Mouse3: 3,
                              "Alt+Left Click": 4,
                              F2: 5,
                              F4: 6,
                              F5: 7,
                              F8: 8,
                              F9: 9,
                              Digit0: 10,
                              Digit1: 11,
                              Digit2: 12,
                              Digit3: 13,
                              Digit4: 14,
                              Digit5: 15,
                              Digit6: 16,
                              Digit7: 17,
                              Digit8: 18,
                              Digit9: 19,
                              KeyQ: 20,
                              KeyW: 21,
                              KeyE: 22,
                              KeyR: 23,
                              KeyT: 24,
                              KeyY: 25,
                              KeyU: 26,
                              KeyI: 27,
                              KeyO: 28,
                              KeyP: 29,
                              KeyA: 30,
                              KeyS: 31,
                              KeyD: 32,
                              KeyF: 33,
                              KeyG: 34,
                              KeyH: 35,
                              KeyJ: 36,
                              KeyK: 37,
                              KeyL: 38,
                              KeyZ: 39,
                              KeyX: 40,
                              KeyC: 41,
                              KeyV: 42,
                              KeyB: 43,
                              KeyN: 44,
                              KeyM: 45,
                              ArrowUp: 46,
                              ArrowLeft: 47,
                              ArrowRight: 48,
                              ArrowDown: 49,
                              ShiftLeft: 50,
                              ShiftRight: 51,
                              ControlLeft: 52,
                              ControlRight: 53,
                              Minus: 54,
                              Equal: 55,
                              BracketLeft: 56,
                              BracketRight: 57,
                              Tab: 58,
                              Space: 59,
                              CapsLock: 60,
                              Backslash: 61,
                              IntlBackslash: 62,
                              PageUp: 63,
                              PageDown: 64,
                              Backquote: 65,
                              Comma: 66,
                              IntlRo: 67,
                              IntlYen: 68,
                              Period: 69,
                              Quote: 70,
                              Semicolon: 71,
                              Slash: 72,
                              AltLeft: 73,
                              AltRight: 74,
                              Backspace: 75,
                              ContextMenu: 76,
                              Enter: 77,
                              MetaLeft: 78,
                              MetaRight: 79,
                              Convert: 80,
                              KanaMode: 81,
                              Lang1: 82,
                              Lang2: 83,
                              Lang3: 84,
                              Lang4: 85,
                              Lang5: 86,
                              NonConvert: 87,
                              Delete: 88,
                              End: 89,
                              Help: 90,
                              Home: 91,
                              Insert: 92,
                              NumLock: 93,
                              Numpad0: 94,
                              Numpad1: 95,
                              Numpad2: 96,
                              Numpad3: 97,
                              Numpad4: 98,
                              Numpad5: 99,
                              Numpad6: 100,
                              Numpad7: 101,
                              Numpad8: 102,
                              Numpad9: 103,
                              NumpadAdd: 104,
                              NumpadBackspace: 105,
                              NumpadClear: 106,
                              NumpadClearEntry: 107,
                              NumpadComma: 108,
                              NumpadDecimal: 109,
                              NumpadDivide: 110,
                              NumpadEnter: 111,
                              NumpadEqual: 112,
                              NumpadHash: 113,
                              NumpadMemoryAdd: 114,
                              NumpadMemoryClear: 115,
                              NumpadMemoryRecall: 116,
                              NumpadMemoryStore: 117,
                              NumpadMemorySubtract: 118,
                              NumpadMultiply: 119,
                              NumpadParenLeft: 120,
                              NumpadParenRight: 121,
                              NumpadStar: 122,
                              NumpadSubtract: 123,
                              Escape: 124,
                              F1: 125,
                              F3: 126,
                              F6: 127,
                              F7: 128,
                              F10: 129,
                              F11: 130,
                              F12: 131,
                              F13: 132,
                              F14: 133,
                              F15: 134,
                              F16: 135,
                              F17: 136,
                              F18: 137,
                              F19: 138,
                              F20: 139,
                              F21: 140,
                              F22: 141,
                              F23: 142,
                              F24: 143,
                              Fn: 144,
                              FnLock: 145,
                              PrintScreen: 146,
                              ScrollLock: 147,
                              Pause: 148,
                              BrowserBack: 149,
                              BrowserFavorites: 150,
                              BrowserForward: 151,
                              BrowserHome: 152,
                              BrowserRefresh: 153,
                              BrowserSearch: 154,
                              BrowserStop: 155,
                              Eject: 156,
                              LaunchApp1: 157,
                              LaunchApp2: 158,
                              LaunchMail: 159,
                              MediaPlayPause: 160,
                              MediaSelect: 161,
                              MediaStop: 162,
                              MediaTrackNext: 163,
                              MediaTrackPrevious: 164,
                              Power: 165,
                              Sleep: 166,
                              AudioVolumeDown: 167,
                              AudioVolumeMute: 168,
                              AudioVolumeUp: 169,
                              WakeUp: 170,
                              Hyper: 171,
                              Super: 172,
                              Turbo: 173,
                              Abort: 174,
                              Resume: 175,
                              Suspend: 176,
                              Again: 177,
                              Copy: 178,
                              Cut: 179,
                              Find: 180,
                              Open: 181,
                              Paste: 182,
                              Props: 183,
                              Select: 184,
                              Undo: 185,
                              Hiragana: 186,
                              Katakana: 187,
                              TouchJump: 188,
                              TouchCrouch: 189,
                              TouchPov: 190,
                              TouchZoom: 191,
                              TouchAction1: 192,
                              TouchAction2: 193,
                              TouchAction3: 194,
                              TouchAttack: 195,
                              TouchUse: 196
                            },
                            iV = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            lV = {
                              forward: [21, 46],
                              backward: [31, 49],
                              left: [30, 47],
                              right: [32, 48],
                              sprint: [50, 51],
                              jump: [59],
                              crouch: [52, 41, 60, 61, 62, 53],
                              "primary-fire": [1],
                              "alt-fire": [3, 22],
                              SpecialAction1: [23],
                              SpecialAction2: [33],
                              ReloadGun: [23],
                              DropItem: [20],
                              "mid-fire": [2, 4],
                              Zoom: [42],
                              SwapCameraZoom: [29, 7],
                              OpenInventory: [58],
                              OpenLobbyLeaderboard: [34],
                              OpenShop: [43],
                              OpenCharacterCustomization: [44],
                              OpenSettings: [28],
                              OpenSettingsPage: [],
                              OpenInviteLink: [27],
                              OpenTasksAndLeaderboard: [45],
                              OpenCodeEditor: [8],
                              OpenEmoteWheel: [39, 2],
                              HideUi: [6],
                              ShowDebugOverlay: [5],
                              HotBarSlot1: [11],
                              HotBarSlot2: [12],
                              HotBarSlot3: [13],
                              HotBarSlot4: [14],
                              HotBarSlot5: [15],
                              HotBarSlot6: [16],
                              HotBarSlot7: [17],
                              HotBarSlot8: [18],
                              HotBarSlot9: [19],
                              HotBarSlot10: [10],
                              toggleFreeCam: [9],
                              freeCamForward: [46],
                              freeCamBackward: [49],
                              freeCamLeft: [47],
                              freeCamRight: [48],
                              freeCamUp: [63],
                              freeCamDown: [64],
                              recordGame: [56],
                              recordClip: [35],
                              replayViewerOpen: [26],
                              replayPlayPause: [42, 58],
                              replaySkipBack: [20],
                              replaySkipForward: [22],
                              replayChangeCameraMode: [23],
                              replayLoad: [38],
                              replaySave: [37],
                              replaySaveAs: [36],
                              replayExit: [29],
                              replaySpeedUp: [55],
                              replaySpeedDown: [54],
                              replayTimelineZoomIn: [10],
                              replayTimelineZoomOut: [19],
                              replayRecordKeyframe: [24],
                              replayExportVideo: [40]
                            },
                            fV = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            KV = [16]
                        }, 7735: (VV, GV, FV) => {
                          FV.d(GV, {
                            e: () => KV,
                            i: () => fV,
                            l: () => IV
                          });
                          var kV = FV(4268),
                            iV = FV(4277);
                          const lV = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function fV(VV) {
                            return VV instanceof HTMLElement && (!!(VV.isContentEditable || VV instanceof HTMLTextAreaElement || VV instanceof HTMLSelectElement) || VV instanceof HTMLInputElement && !lV.has(VV.type))
                          }

                          function KV(VV) {
                            let GV = null;
                            const FV = FV => {
                                const iV = fV(FV);
                                iV !== GV && (GV = iV, VV(kV.f.UiCapture, kV.w.Keyboard, 0, 0, iV ? kV.w.Keyboard : 0))
                              },
                              iV = VV => {
                                FV(VV.target)
                              },
                              lV = VV => {
                                FV(VV.relatedTarget)
                              },
                              KV = () => {
                                FV(document.activeElement)
                              },
                              yV = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", iV, yV), document.addEventListener("focusout", lV, yV), document.addEventListener("keydown", KV, yV), FV(document.activeElement), () => {
                              document.removeEventListener("focusin", iV, yV), document.removeEventListener("focusout", lV, yV), document.removeEventListener("keydown", KV, yV)
                            }
                          }
                          const yV = new Map;

                          function IV(VV, GV) {
                            var FV;
                            let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            yV.set(kV, (null !== (FV = yV.get(kV)) && void 0 !== FV ? FV : 0) & ~VV | GV & VV);
                            let lV = 0;
                            for (const iV of yV.values()) lV |= iV;
                            return (0, iV.B)(VV, lV & VV)
                          }
                        }, 7954: (VV, GV, FV) => {
                          function kV(VV) {
                            return {
                              notAfter: VV
                            }
                          }
                          FV.d(GV, {
                            c: () => yV,
                            d: () => IV,
                            g: () => KV,
                            i: () => kV,
                            k: () => iV,
                            m: () => lV,
                            q: () => fV,
                            r: () => dV,
                            s: () => XV
                          });
                          const iV = kV("\\w$."),
                            lV = kV("\\w.,");

                          function fV(VV) {
                            return GV => yV(GV, VV)
                          }

                          function KV(VV) {
                            return GV => !VV.test(GV.input.slice(0, GV.index))
                          }

                          function yV(VV, GV) {
                            return VV.index > 0 && new RegExp(`[${GV}]`).test(VV.input[VV.index - 1])
                          }

                          function IV(VV, GV, FV) {
                            return function(VV) {
                              return void 0 !== VV && "function" !== typeof VV
                            }(FV) ? function(VV, GV, FV) {
                              const kV = GV.flags.replace(/[gy]/g, ""),
                                iV = new RegExp(`[^${FV}](?:${GV.source})`, `${kV}g`),
                                lV = [],
                                fV = FV => {
                                  const kV = FV.index + FV[0].length;
                                  return ("" === FV[0] ? MV(VV, GV, kV) : kV) - 1
                                },
                                KV = new RegExp(`(?:${GV.source})`, `${kV}y`).exec(VV);
                              if (KV) {
                                if (lV.push(KV), !GV.global) return lV;
                                iV.lastIndex = fV(KV)
                              }
                              for (let yV = iV.exec(VV); yV; yV = iV.exec(VV)) {
                                const FV = MV(VV, GV, yV.index) - yV.index;
                                if (yV[0] = yV[0].slice(FV), yV.index += FV, lV.push(yV), !GV.global) break;
                                iV.lastIndex = fV(yV)
                              }
                              return lV
                            }(VV, GV, FV.notAfter) : function(VV, GV, FV) {
                              const kV = new RegExp(GV.source, `${GV.flags.replace(/[gy]/g,"")}g`),
                                iV = [];
                              for (let lV = kV.exec(VV); lV; lV = kV.exec(VV))
                                if (!FV || FV(lV)) {
                                  if (iV.push(lV), !GV.global) break;
                                  "" === lV[0] && (kV.lastIndex = MV(VV, GV, kV.lastIndex))
                                } else kV.lastIndex = MV(VV, GV, lV.index);
                              return iV
                            }(VV, GV, FV)
                          }

                          function dV(VV, GV, FV, kV) {
                            let iV = "",
                              lV = 0;
                            for (const fV of IV(VV, GV, FV)) iV += VV.slice(lV, fV.index) + kV(fV), lV = fV.index + fV[0].length;
                            return iV + VV.slice(lV)
                          }

                          function XV(VV, GV, FV) {
                            const kV = [];
                            let iV = 0;
                            for (const lV of IV(VV, GV, FV)) kV.push(VV.slice(iV, lV.index)), iV = lV.index + lV[0].length;
                            return [...kV, VV.slice(iV)]
                          }

                          function MV(VV, GV, FV) {
                            var kV;
                            return FV + (GV.unicode && (null !== (kV = VV.codePointAt(FV)) && void 0 !== kV ? kV : 0) > 65535 ? 2 : 1)
                          }
                        }, 7961: (VV, GV, FV) => {
                          FV.d(GV, {
                            A: () => iV,
                            E: () => tV,
                            H: () => lV,
                            J: () => KV,
                            K: () => fV,
                            O: () => kV,
                            S: () => MV,
                            T: () => dV,
                            U: () => OV,
                            V: () => XV,
                            Y: () => IV,
                            e: () => RV,
                            i: () => gV,
                            l: () => eV,
                            n: () => LV,
                            q: () => oV,
                            r: () => jV,
                            v: () => qV,
                            y: () => yV
                          });
                          const kV = ["forest", "desert", "water", "night", "cave"];
                          const iV = {
                              full: {
                                width: 3840,
                                height: 2160
                              },
                              large: {
                                width: 1920,
                                height: 1080
                              },
                              thumb: {
                                width: 640,
                                height: 360
                              }
                            },
                            lV = ["popular", "updated", "newest"],
                            fV = 3,
                            KV = 32,
                            yV = 300;

                          function IV(VV, GV) {
                            return VV.slice(0, GV).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const dV = 64,
                            XV = 512,
                            MV = 18e5;

                          function LV(VV) {
                            const GV = VV,
                              FV = null === GV || void 0 === GV ? void 0 : GV.files;
                            return "number" === typeof(null === GV || void 0 === GV ? void 0 : GV.apiVersion) && "string" === typeof GV.name && (null === GV.author || "string" === typeof GV.author) && (void 0 === GV.keepCircleShadows || "boolean" === typeof GV.keepCircleShadows) && "object" === typeof FV && null !== FV && Object.values(FV).every((VV => "string" === typeof VV))
                          }

                          function jV(VV, GV) {
                            return {
                              apiVersion: GV.apiVersion,
                              name: VV.name,
                              author: VV.ownerName,
                              description: VV.description || null,
                              keepCircleShadows: !0 === GV.keepCircleShadows
                            }
                          }
                          const RV = "Bloxdhub",
                            eV = "https://bloxdhub.com/shaders";

                          function gV(VV) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
                          }
                          const YV = "Screenshot generation failed.",
                            wV = "Its screenshots couldn't be generated:";

                          function oV(VV) {
                            var GV;
                            return VV === YV || null !== (GV = null === VV || void 0 === VV ? void 0 : VV.startsWith(wV)) && void 0 !== GV && GV
                          }

                          function OV(VV, GV) {
                            return `shaderPacks/${VV}/${GV}.json`
                          }

                          function tV(VV, GV, FV, kV) {
                            return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
                          }

                          function qV(VV, GV, FV, kV) {
                            return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
                          }
                        }, 7916: (VV, GV, FV) => {
                          FV.d(GV, {
                            e: () => kV
                          });
                          const kV = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 7798: VV => {
                          VV.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 7807: VV => {
                          VV.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 7802: VV => {
                          VV.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const VV in modules) Object.freeze(modules[VV]);