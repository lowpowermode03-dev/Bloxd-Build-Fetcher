export const id = 112;
export const ids = [112, 135];
export const modules = {
    8609: (CC, FC, zC) => {
        zC.r(FC), zC.d(FC, {
          default: () => jy
        });
        var IC = zC(81),
          wC = zC(1420),
          cC = zC.n(wC),
          gC = zC(2076),
          yC = zC(2081),
          kC = zC(29),
          GC = zC(98),
          vC = zC(8617),
          pC = zC(8629),
          nC = zC(8632),
          MC = zC(5159),
          NC = zC(1449);
        const iC = "/textures/docs/icons";

        function tC(CC) {
          let {
            name: FC,
            isTinted: zC,
            className: IC,
            style: wC
          } = CC;
          const gC = `${iC}/${FC}.png`;
          return zC ? (0, NC.jsxs)("span", {
            className: cC()("DocsPixelIcon", "Tinted", IC),
            "aria-hidden": "true",
            style: wC,
            children: [(0, NC.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${gC}")`,
                WebkitMaskImage: `url("${gC}")`
              }
            }), (0, NC.jsx)("img", {
              src: gC,
              alt: ""
            })]
          }) : (0, NC.jsx)("img", {
            className: cC()("DocsPixelIcon", IC),
            src: gC,
            alt: "",
            "aria-hidden": "true",
            style: wC
          })
        }
        const JC = 1500;

        function fC() {
          const [CC, FC] = (0, IC.useState)(null);
          (0, IC.useEffect)((() => {
            if (null === CC) return;
            const zC = setTimeout((() => {
              FC(null)
            }), JC);
            return () => {
              clearTimeout(zC)
            }
          }), [CC]);
          return [CC, CC => {
            (0, MC.k)(CC).then((() => {
              FC({
                text: CC,
                failed: !1
              })
            }), (zC => {
              console.error("Could not copy to the clipboard", zC), FC({
                text: CC,
                failed: !0
              })
            }))
          }]
        }

        function UC(CC) {
          let {
            text: FC,
            label: zC,
            className: IC
          } = CC;
          const [wC, gC] = fC(), yC = !1 === (null === wC || void 0 === wC ? void 0 : wC.failed);
          return (0, NC.jsxs)("button", {
            type: "button",
            className: cC()("DocsCopyButton", IC, {
              Copied: yC
            }),
            title: "Copy to clipboard",
            "aria-label": zC ? void 0 : `Copy ${FC}`,
            onClick: CC => {
              CC.stopPropagation(), gC(FC)
            },
            children: [(0, NC.jsx)(tC, {
              name: yC ? "check" : "copy"
            }), zC && (0, NC.jsx)("span", {
              children: yC ? "Copied" : null !== wC && void 0 !== wC && wC.failed ? "Copy failed" : zC
            })]
          })
        }
        const SC = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          PC = new RegExp(`(?:${SC}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function WC(CC, FC) {
          let zC = "",
            IC = 0;
          for (; IC < CC.length;) {
            var wC;
            const cC = null !== (wC = CC[IC - 1]) && void 0 !== wC ? wC : " ",
              gC = !/[\w`#.]/.test(cC) ? VC(CC, IC, FC) : 0;
            gC > 0 ? (zC += `\`${CC.slice(IC,IC+gC)}\``, IC += gC) : (zC += CC[IC], IC++)
          }
          return zC
        }

        function VC(CC, FC, zC) {
          var IC;
          const wC = CC.slice(FC),
            cC = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(wC);
          if (cC) return cC[0].length;
          const gC = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(wC);
          if (gC) return gC[0].length;
          PC.lastIndex = 0;
          const yC = PC.exec(wC);
          if (yC) return yC[0].length + RC(wC, yC[0].length);
          const kC = /^!?([A-Za-z_]\w*)/.exec(wC);
          if (!kC) return 0;
          const GC = kC[1],
            vC = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(GC);
          let pC = kC[0].length;
          if ((vC || /^[a-z]/.test(GC)) && "*" === wC[pC] && !/\w/.test(null !== (IC = wC[pC + 1]) && void 0 !== IC ? IC : "")) return pC + 1;
          const nC = /^<[\w<>, ]*>/.exec(wC.slice(pC)),
            MC = pC + (nC && zC.has(GC) ? nC[0].length : 0),
            NC = RC(wC, MC);
          if (NC > 0 && (vC || zC.has(GC))) pC = MC + NC;
          else if (!vC && !HC(GC, zC)) return 0;
          const iC = /^(?:\.[A-Za-z_]\w*)+/.exec(wC.slice(pC));
          return pC + (iC ? iC[0].length : 0)
        }
        const aC = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function HC(CC, FC) {
          return FC.has(CC) && !aC.has(CC) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(CC)
        }

        function RC(CC, FC) {
          if ("(" !== CC[FC]) return 0;
          let zC = 0;
          for (let IC = FC; IC < CC.length; IC++)
            if ("(" === CC[IC]) zC++;
            else if (")" === CC[IC] && (zC--, 0 === zC)) return IC - FC + 1;
          return 0
        }

        function OC(CC, FC) {
          const zC = [];
          let IC = [],
            wC = [],
            cC = !1;
          const gC = () => {
              IC.length > 0 && (zC.push(WC(IC.join(" "), FC)), IC = [])
            },
            yC = () => {
              wC.length > 0 && (zC.push(wC.map((CC => `- ${WC(CC,FC)}`)).join("\n")), wC = []), cC = !1
            };
          for (const kC of CC) {
            const CC = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(kC);
            "" === kC.trim() ? (gC(), yC()) : kC.startsWith("- ") ? (gC(), wC.push(kC.slice(2))) : CC ? (gC(), wC.push(`**${CC[1]}**: ${CC[2]}`)) : /^\s/.test(kC) && wC.length > 0 ? wC[wC.length - 1] += ` ${kC.trim()}` : cC ? wC.push(kC) : /^\w+:$/.test(kC) && 0 === IC.length ? (yC(), IC.push(kC), gC(), cC = !0) : (yC(), IC.push(kC))
          }
          return gC(), yC(), zC.join("\n\n")
        }
        vC.b.registerLanguage("javascript", pC.e), vC.b.registerLanguage("typescript", nC.c), vC.b.registerLanguage("wgsl", (function(CC) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [CC.C_LINE_COMMENT_MODE, CC.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${SC}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const bC = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          xC = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          ZC = 24;

        function EC(CC, FC) {
          const zC = bC[FC];
          return zC ? vC.b.highlight(CC, {
            language: zC
          }).value : CC.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        }

        function QC(CC) {
          let {
            code: FC,
            lang: zC,
            compact: wC = !1
          } = CC;
          const gC = (0, IC.useMemo)((() => EC(FC, zC)), [FC, zC]),
            yC = FC.split("\n").length,
            kC = !wC && yC > ZC + 6,
            [GC, vC] = (0, IC.useState)(!1),
            pC = bC[zC];
          return (0, NC.jsxs)("div", {
            className: cC()("DocsCodeBlock", {
              Compact: wC,
              Collapsed: kC && !GC
            }),
            children: [!wC && (0, NC.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, NC.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: pC ? xC[pC] : "Text"
              }), (0, NC.jsx)(UC, {
                text: FC,
                label: "Copy"
              })]
            }), (0, NC.jsx)("pre", {
              children: (0, NC.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: gC
                }
              })
            }), kC && (0, NC.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": GC,
              onClick: () => {
                vC(!GC)
              },
              children: [(0, NC.jsx)(tC, {
                name: GC ? "chevron-up" : "chevron-down"
              }), GC ? "Show less" : `Show all ${yC} lines`]
            })]
          })
        }
        var DC = zC(8669);
        var uC = zC(8634);
        const qC = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function dC(CC) {
          const FC = new Map;
          let zC, IC = [],
            wC = !1;
          const cC = () => {
            zC && FC.set(zC.name, zC.lines.join("\n").trimEnd())
          };
          for (const gC of CC.split("\n")) {
            const CC = gC.match(qC);
            wC || gC.startsWith("/*") ? (wC || (cC(), zC = void 0), IC.push(gC), wC = !gC.includes("*/")) : CC ? (cC(), zC = {
              name: CC[1],
              lines: [...IC, gC]
            }, IC = []) : zC && (gC.startsWith(" ") || gC.startsWith("\t") || /^[}\])|]/.test(gC)) ? zC.lines.push(gC) : zC && "" !== gC.trim() && (cC(), zC = void 0)
          }
          return cC(), FC
        }
        var hC = zC(8653),
          TC = zC(8658),
          BC = zC(8661);
        const XC = "# Block Textures\n\nThe 1034 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane, Black One Way Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane, Blue One Way Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane, Brown One Way Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane, Cyan One Way Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane, Gray One Way Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane, Green One Way Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane, Light Blue One Way Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane, Light Gray One Way Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane, Lime One Way Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane, Magenta One Way Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane, Orange One Way Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane, Pink One Way Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane, Purple One Way Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane, Red One Way Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane, White One Way Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane, Yellow One Way Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassBlack`               | `one_way_glass_black.png`                     | Black One Way Glass |\n| `bloxdTextureIdOneWayGlassBlue`                | `one_way_glass_blue.png`                      | Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassBrown`               | `one_way_glass_brown.png`                     | Brown One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOneWayGlassCyan`                | `one_way_glass_cyan.png`                      | Cyan One Way Glass |\n| `bloxdTextureIdOneWayGlassGray`                | `one_way_glass_gray.png`                      | Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassGreen`               | `one_way_glass_green.png`                     | Green One Way Glass |\n| `bloxdTextureIdOneWayGlassLightBlue`           | `one_way_glass_light_blue.png`                | Light Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassLightGray`           | `one_way_glass_light_gray.png`                | Light Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassLime`                | `one_way_glass_lime.png`                      | Lime One Way Glass |\n| `bloxdTextureIdOneWayGlassMagenta`             | `one_way_glass_magenta.png`                   | Magenta One Way Glass |\n| `bloxdTextureIdOneWayGlassOrange`              | `one_way_glass_orange.png`                    | Orange One Way Glass |\n| `bloxdTextureIdOneWayGlassPink`                | `one_way_glass_pink.png`                      | Pink One Way Glass |\n| `bloxdTextureIdOneWayGlassPurple`              | `one_way_glass_purple.png`                    | Purple One Way Glass |\n| `bloxdTextureIdOneWayGlassRed`                 | `one_way_glass_red.png`                       | Red One Way Glass |\n| `bloxdTextureIdOneWayGlassWhite`               | `one_way_glass_white.png`                     | White One Way Glass |\n| `bloxdTextureIdOneWayGlassYellow`              | `one_way_glass_yellow.png`                    | Yellow One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          mC = "bloxdTextureId",
          LC = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;

        function lC(CC) {
          var FC, zC;
          const IC = CC.replace(/\r\n/g, "\n").split("\n"),
            wC = IC.findIndex((CC => CC.startsWith("|")));
          if (-1 === wC) throw new Error("BLOCK_TEXTURES.md has no table");
          const cC = IC.slice(0, wC),
            gC = null === (FC = /^# (.+)$/.exec(null !== (zC = cC[0]) && void 0 !== zC ? zC : "")) || void 0 === FC ? void 0 : FC[1];
          if (!gC) throw new Error("BLOCK_TEXTURES.md has no title");
          const yC = IC.slice(wC + 2).filter((CC => CC.startsWith("|"))).map((CC => {
            var FC;
            const zC = LC.exec(CC);
            if (!zC) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${CC}`);
            return {
              name: zC[1],
              file: zC[2],
              frames: null !== (FC = zC[3]) && void 0 !== FC ? FC : zC[4] ? `to ${zC[4]}` : null,
              blocks: zC[5]
            }
          }));
          return {
            title: gC,
            intro: cC.slice(1).join("\n").trim(),
            textures: yC
          }
        }
        let eC = null;

        function sC() {
          return eC ??= lC(XC), eC
        }

        function jC() {
          return sC().textures
        }

        function KC(CC) {
          return `texture-${CC.slice(mC.length)}`
        }
        const YC = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function rC(CC) {
          return /^fn\b/.test(CC) ? "fn" : /^struct\b/.test(CC) ? "struct" : "const"
        }
        const AC = /^fn (bloxd\w+)\(/;

        function oC(CC) {
          return CC.replace(/^\/\/ ?/, "")
        }

        function CF(CC) {
          const FC = CC.replace(/\r\n/g, "\n").split("\n"),
            zC = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let IC = [],
            wC = null,
            cC = null,
            gC = -2,
            yC = 0;
          const kC = (CC, FC, yC, kC, GC) => {
            const vC = zC.declarations.at(-1);
            var pC;
            "fn" !== CC || null !== wC || 0 !== IC.length || "fn" !== (null === vC || void 0 === vC ? void 0 : vC.kind) || !vC.names.includes(FC) && gC !== kC - 1 || vC.condition !== cC ? (zC.declarations.push({
              kind: CC,
              names: [FC],
              doc: null !== (pC = wC) && void 0 !== pC ? pC : [],
              notes: IC,
              code: yC,
              condition: cC
            }), IC = []) : (vC.code.push(...gC === kC - 1 ? [] : [""], ...yC), vC.names.includes(FC) || vC.names.push(FC));
            wC = null, gC = GC
          };
          for (; yC < FC.length;) {
            const CC = FC[yC];
            if (CC.startsWith("//")) {
              var GC;
              const CC = yC,
                cC = [];
              for (; yC < FC.length && FC[yC].startsWith("//");) cC.push(oC(FC[yC])), yC++;
              if (cC.every((CC => AC.test(CC)))) {
                cC.forEach(((FC, zC) => {
                  kC("hook", AC.exec(FC)[1], [FC], CC + zC, CC + zC)
                }));
                continue
              }
              const gC = null !== (GC = FC[yC]) && void 0 !== GC ? GC : "";
              "" === gC.trim() || gC.startsWith("#") ? 0 === zC.declarations.length && 0 === IC.length && "" === gC.trim() ? zC.intro.push(cC) : IC.push(cC) : wC = cC;
              continue
            }
            if ("" === CC.trim()) {
              yC++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(CC)) {
              cC = CC.trim(), yC++;
              continue
            }
            if ("#endif" === CC.trim()) {
              cC = null, yC++;
              continue
            }
            const gC = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(CC);
            if (gC) {
              var vC;
              wC = gC[2] ? [gC[2]] : null !== (vC = wC) && void 0 !== vC ? vC : [], kC("define", gC[1], [`#define ${gC[1]}`], yC, yC), yC++;
              continue
            }
            const pC = YC.exec(CC);
            if (!pC) throw new Error(`Unexpected line ${yC+1} of a kit .wgsl file: ${CC}`);
            const nC = yC,
              MC = [CC],
              NC = !CC.endsWith("{");
            if (!NC)
              do {
                if (yC++, yC >= FC.length) throw new Error(`${pC[1]}, from line ${nC+1}, never closes`);
                MC.push(FC[yC])
              } while ("}" !== FC[yC]);
            const iC = NC ? [CC.replace(/\s*\{ \.\.\. \}$/, "")] : MC;
            kC(rC(CC), pC[1], iC, nC, yC), yC++
          }
          return zC.endNotes = IC, zC
        }

        function FF(CC) {
          const FC = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? CC.doc.map((CC => `// ${CC}`)) : [], ...CC.code];
          return (CC.condition ? [CC.condition, ...FC, "#endif"] : FC).join("\n")
        }

        function zF(CC) {
          var FC, zC, IC;
          const [wC, ...cC] = CC.split(/^(?=## )/m);
          return {
            title: null !== (FC = null === (zC = /^# (.+)$/m.exec(wC)) || void 0 === zC || null === (IC = zC[1]) || void 0 === IC ? void 0 : IC.trim()) && void 0 !== FC ? FC : "",
            intro: wC.replace(/^# .+\n/m, "").trim(),
            groups: cC.map((CC => {
              var FC;
              const zC = CC.indexOf("\n"),
                IC = CC.slice(3, -1 === zC ? void 0 : zC).trim();
              let wC = -1 === zC ? "" : CC.slice(zC + 1);
              const cC = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(wC);
              return cC && (wC = wC.slice(cC[0].length)), {
                heading: IC,
                from: cC ? null !== (FC = cC[1]) && void 0 !== FC ? FC : "end" : null,
                prose: wC.trim()
              }
            }))
          }
        }

        function IF(CC) {
          var FC;
          const {
            guide: zC,
            declarations: IC,
            functionNames: wC
          } = CC, cC = CC => CC.map((CC => OC(CC, wC))), gC = new Map;
          let yC = -1;
          for (const nC of zC.groups) {
            if (null === nC.from || "end" === nC.from) continue;
            const CC = IC.findIndex((CC => CC.names.includes(nC.from)));
            if (-1 === CC) throw new Error(`"${zC.title}" starts its group "${nC.heading}" at ${nC.from}, which it doesn't show`);
            if (CC <= yC) throw new Error(`"${zC.title}"'s group "${nC.heading}" starts before the group above it`);
            gC.set(nC.heading, CC), yC = CC
          }
          if (IC.length > 0 && (0 === gC.size || 0 !== Math.min(...gC.values()))) throw new Error(`"${zC.title}" has no group for ${IC[0].names[0]}`);
          const kC = [...gC.values()].sort(((CC, FC) => CC - FC)),
            GC = [];
          for (const nC of zC.groups) {
            const FC = [`## ${nC.heading}`];
            var vC;
            if ("end" === nC.from) FC.push(...cC(null !== (vC = CC.endNotes) && void 0 !== vC ? vC : []));
            const zC = gC.get(nC.heading),
              wC = [];
            if (void 0 !== zC) {
              const gC = kC.find((CC => CC > zC));
              IC.slice(zC, gC).forEach(((zC, IC) => {
                var gC, yC;
                0 === IC && FC.push(...cC(zC.notes), ...cC(null !== (gC = null === (yC = CC.groupNotes) || void 0 === yC ? void 0 : yC.call(CC, zC)) && void 0 !== gC ? gC : []));
                wC.push(wF(zC, 0 === IC ? [] : zC.notes, CC))
              }))
            }
            FC.push(nC.prose, ...wC), GC.push(FC.filter(Boolean).join("\n\n"))
          }
          const pC = [zC.intro, ...cC(null !== (FC = CC.intro) && void 0 !== FC ? FC : [])];
          return [`# ${zC.title}`, pC.filter(Boolean).join("\n\n"), ...GC].join("\n\n") + "\n"
        }

        function wF(CC, FC, zC) {
          var IC, wC;
          const cC = null !== (IC = null === (wC = zC.source) || void 0 === wC ? void 0 : wC.call(zC, CC)) && void 0 !== IC ? IC : FF(CC),
            gC = [CC.doc, ...FC].filter((CC => CC.length > 0)).map((CC => OC(CC, zC.functionNames)));
          return [`### ${CC.names.join(", ")}`, `\`\`\`wgsl\n${cC}\n\`\`\``, ...gC].join("\n\n")
        }
        const cF = new WeakMap;

        function gF(CC) {
          let FC = cF.get(CC);
          if (!FC) {
            FC = {
              intro: [],
              cards: []
            };
            for (const zC of CC.blocks) "heading" === zC.kind && 3 === zC.level ? FC.cards.push({
              heading: zC,
              blocks: []
            }) : FC.cards.length > 0 ? FC.cards[FC.cards.length - 1].blocks.push(zC) : FC.intro.push(zC);
            cF.set(CC, FC)
          }
          return FC
        }

        function yF(CC, FC, zC) {
          return CC.toLowerCase().includes(zC) || FC.some((CC => (0, DC.n)(CC).toLowerCase().includes(zC)))
        }

        function kF(CC, FC) {
          const {
            cards: zC
          } = gF(CC);
          return !FC || CC.heading.text.toLowerCase().includes(FC) ? zC : zC.filter((CC => yF(CC.heading.text, CC.blocks, FC)))
        }
        const GF = "shaders",
          vF = "shaders";
        let pF = null;

        function nF() {
          return pF ??= {
            api: CF(hC),
            wgsl: CF(TC),
            defaultPack: CF(BC)
          }, pF
        }

        function MF() {
          const {
            api: CC,
            wgsl: FC
          } = nF();
          return new Set([...CC.declarations, ...FC.declarations].filter((CC => "fn" === CC.kind || "hook" === CC.kind)).flatMap((CC => CC.names)))
        }
        const NF = {
            define: 0,
            const: 1,
            struct: 2
          },
          iF = [{
            id: GF,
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
            build: CC => {
              const {
                api: FC,
                defaultPack: zC
              } = nF(), [IC, ...wC] = FC.declarations.filter((CC => "hook" === CC.kind)), cC = new Map(zC.declarations.map((CC => [CC.names[0], CC])));
              return IF({
                guide: zF(CC),
                intro: IC.notes,
                declarations: [{
                  ...IC,
                  notes: []
                }, ...wC],
                functionNames: MF(),
                source: CC => {
                  const FC = cC.get(CC.names[0]);
                  return FC ? FF(FC, !0) : FF(CC)
                },
                groupNotes: CC => {
                  const FC = cC.get(CC.names[0]);
                  return FC && FC.notes.length > 0 ? [FC.notes[FC.notes.length - 1]] : []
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
            build: CC => {
              const {
                api: FC
              } = nF();
              return IF({
                guide: zF(CC),
                declarations: FC.declarations.filter((CC => "fn" === CC.kind)),
                intro: FC.intro,
                functionNames: MF()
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
            build: CC => {
              const {
                api: FC
              } = nF(), zC = FC.declarations.filter((CC => void 0 !== NF[CC.kind])).sort(((CC, FC) => NF[CC.kind] - NF[FC.kind]));
              return IF({
                guide: zF(CC),
                declarations: zC,
                functionNames: MF()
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
            build: CC => {
              const {
                wgsl: FC
              } = nF();
              return IF({
                guide: zF(CC),
                declarations: FC.declarations,
                intro: FC.intro,
                endNotes: FC.endNotes,
                functionNames: MF()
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
                title: CC,
                intro: FC,
                textures: zC
              } = sC(), IC = new Map;
              for (const cC of zC) {
                var wC;
                const CC = cC.name.charAt(mC.length).toUpperCase();
                IC.set(CC, [...null !== (wC = IC.get(CC)) && void 0 !== wC ? wC : [], cC])
              }
              return [`# ${CC}`, FC, ...[...IC].map((CC => {
                let [FC, zC] = CC;
                return [`## ${FC}`, "| Name | File | Blocks |\n|---|---|---|\n" + zC.map((CC => {
                  const FC = CC.frames ? ` (${CC.frames})` : "";
                  return `| \`${CC.name}\` | \`${CC.file}\`${FC} | ${CC.blocks} |`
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
          tF = Object.fromEntries(iF.flatMap((CC => CC.file ? [
            [CC.file, CC.id]
          ] : []))),
          JF = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function fF(CC) {
          return CC.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((CC, FC, zC) => {
            var IC;
            const wC = null !== (IC = tF[FC]) && void 0 !== IC ? IC : JF[FC];
            if (!wC) throw new Error(`A link to ${FC}, which isn't a docs page`);
            return `](#${wC}${zC?`-${zC}`:""})`
          }))
        }

        function UF(CC) {
          return CC.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${tF["BLOCK_TEXTURES.md"]})`)
        }

        function SF(CC) {
          return "methods" === CC || "callbacks" === CC || "settings" === CC
        }
        const PF = {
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
              setterSnippet: (CC, FC) => `api.setClientOption(playerId, "${CC}", ${FC})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (CC, FC) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${CC}", ${FC})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (CC, FC) => `api.setMobSetting(mobId, "${CC}", ${FC})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (CC, FC) => `api.setVehicleSetting(vehicleId, "${CC}", ${FC})`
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
          WF = {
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

        function VF(CC) {
          return CC.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function aF(CC) {
          let FC = !1;
          return CC.split("\n").map((CC => (CC.startsWith("```") && (FC = !FC), !FC && /^#{3,} /.test(CC) ? CC.slice(1) : CC))).join("\n")
        }

        function HF(CC, FC, zC) {
          const IC = zC.trimStart(),
            wC = IC.search(/\n\s*\n/);
          if (-1 === wC) throw new Error(`The "${CC}" How-To has a ${FC} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: FC,
            note: IC.slice(0, wC).replace(/\s*\n\s*/g, " ")
          }, IC.slice(wC).trimStart()]
        }

        function RF(CC) {
          const [FC, ...zC] = CC.markdown.split(/^(?=## )/m), IC = [FC], wC = [];
          for (const gC of zC) {
            var cC;
            const FC = gC.indexOf("\n"),
              zC = gC.slice(3, FC).trim(),
              yC = gC.slice(FC + 1);
            if (!yC.includes("```")) {
              IC.push(gC);
              continue
            }
            const {
              badge: kC,
              ...GC
            } = null !== (cC = WF[zC]) && void 0 !== cC ? cC : {
              icon: "lightbulb",
              summary: `How to use ${zC.toLowerCase()} in World Code.`
            }, [vC, pC] = kC ? HF(zC, kC, yC) : [void 0, yC];
            wC.push({
              section: CC.section,
              id: `${CC.id}${zC.split(/[^A-Za-z0-9]+/).map((CC=>CC.charAt(0).toUpperCase()+CC.slice(1))).join("")}`,
              slug: `${CC.slug}-${VF(zC)}`,
              title: zC,
              layout: "article",
              sourceAnchor: (0, DC.y)(zC),
              markdown: `# ${zC}\n\n${aF(pC)}`,
              badge: vC,
              ...GC
            })
          }
          return {
            parent: {
              ...CC,
              markdown: IC.join(""),
              childPageIds: wC.map((CC => CC.id))
            },
            guides: wC
          }
        }

        function OF(CC) {
          return "readme" === CC ? "getting-started" : VF(CC)
        }
        const bF = "## Glossary of Referenced Types";

        function xF(CC) {
          const FC = CC.markdown.indexOf(bF),
            zC = CC.markdown.indexOf("\n```", FC),
            IC = CC.markdown.indexOf("\n```", zC + 1);
          if (-1 === FC || -1 === zC || -1 === IC) throw new Error(`Getting started has no "${bF}" section with a code block`);
          const wC = CC.markdown.slice(FC + 31, zC).trim(),
            cC = [...dC(CC.markdown.slice(CC.markdown.indexOf("\n", zC + 1) + 1, IC))].map((CC => {
              let [FC, zC] = CC;
              return `## ${FC}\n\n\`\`\`ts\n${zC}\n\`\`\`\n`
            })),
            gC = CC.markdown.slice(CC.markdown.indexOf("\n", IC + 1) + 1);
          return [{
            ...CC,
            markdown: `${CC.markdown.slice(0,FC)}${gC}`
          }, {
            id: "types",
            slug: "types",
            section: "codeApi",
            title: "Types",
            icon: "tag",
            summary: "The types the API Reference's parameters and return values refer to.",
            layout: "article",
            markdown: `# Types\n\n${wC}\n\n${cC.join("\n")}`
          }]
        }
        const ZF = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...uC.e.flatMap((CC => {
            const FC = {
              id: CC.id,
              slug: OF(CC.id),
              section: "codeApi",
              title: CC.title,
              markdown: CC.content,
              ...PF[CC.id]
            };
            if ("readme" === CC.id) return xF(FC);
            if ("howTo" === CC.id) {
              const {
                parent: CC,
                guides: zC
              } = RF(FC);
              return [CC, ...zC]
            }
            return [FC]
          })), ... function() {
            const CC = iF.map((CC => {
              var FC, zC;
              let {
                id: IC,
                file: wC,
                path: cC,
                source: gC,
                build: yC,
                ...kC
              } = CC;
              const GC = fF(null !== gC && void 0 !== gC ? gC : ""),
                vC = UF(yC ? yC(GC) : GC),
                pC = null === (FC = /^# (.+)$/m.exec(vC)) || void 0 === FC || null === (zC = FC[1]) || void 0 === zC ? void 0 : zC.trim();
              if (!pC) throw new Error(`The shader docs page ${IC} has no # title`);
              return {
                id: IC,
                slug: cC ? `${vF}/${cC}` : vF,
                title: pC,
                markdown: vC,
                section: "shaders",
                ...kC
              }
            }));
            return CC[0].cardPageIds = CC.slice(1).map((CC => CC.id)), CC
          }()],
          EF = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...ZF.filter((CC => void 0 !== CC.sourceAnchor)).map((CC => CC.id))]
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
            pageIds: ZF.filter((CC => "shaders" === CC.section)).map((CC => CC.id))
          }];

        function QF(CC) {
          return ZF.find((FC => FC.id === CC))
        }
        const DF = new Map;

        function uF(CC) {
          let FC = DF.get(CC.id);
          return FC || (FC = (0, DC.F)(CC.markdown, "changelog" === CC.layout ? 3 : 2), DF.set(CC.id, FC)), FC
        }

        function qF(CC, FC) {
          return uF(CC).sections.some((CC => CC.heading.anchor === FC || CC.blocks.some((CC => "heading" === CC.kind && CC.anchor === FC))))
        }

        function dF(CC) {
          const [FC, ...zC] = CC.replace(/^#/, "").split("-"), IC = ZF.find((CC => CC.id === FC));
          if (!IC) return null;
          const wC = zC.length > 0 ? (0, DC.y)(zC.join("-")) : "";
          for (const gC of null !== (cC = IC.childPageIds) && void 0 !== cC ? cC : []) {
            var cC;
            const CC = QF(gC);
            if (CC.sourceAnchor === wC) return {
              page: CC,
              anchor: ""
            };
            if (qF(CC, wC)) return {
              page: CC,
              anchor: wC
            }
          }
          return {
            page: IC,
            anchor: wC
          }
        }
        const hF = {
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

        function TF(CC) {
          const FC = (0, DC.w)(CC);
          if (qF(QF("welcome"), FC)) return null;
          const zC = Object.hasOwn(hF, FC) ? hF[FC] : null;
          if (zC) return {
            page: QF(zC.pageId),
            anchor: zC.anchor
          };
          const IC = QF("readme");
          return qF(IC, FC) ? {
            page: IC,
            anchor: FC
          } : dF(`#${FC}`)
        }

        function BF(CC, FC) {
          let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const IC = FC.slug ? `${CC}/${FC.slug}` : CC;
          return zC ? `${IC}#${zC}` : IC
        }
        var XF = zC(8674);
        const mF = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          LF = new Set(["GameApi", "Console", "_TypeOf"]),
          lF = 4;

        function eF(CC) {
          let FC = CC.length;
          for (; FC > 0 && "" === CC[FC - 1].trim();) FC--;
          return CC.slice(0, FC)
        }

        function sF(CC) {
          var FC;
          const zC = eF(CC);
          if (null === (FC = zC.at(-1)) || void 0 === FC || !FC.trimEnd().endsWith("*/")) return {
            lines: zC,
            doc: ""
          };
          const IC = zC.findLastIndex((CC => CC.startsWith("/**")));
          return -1 === IC ? {
            lines: zC,
            doc: ""
          } : {
            lines: eF(zC.slice(0, IC)),
            doc: zC.slice(IC).join("\n")
          }
        }

        function jF(CC) {
          var FC;
          const zC = CC.split("\n"),
            IC = zC.flatMap(((CC, FC) => mF.test(CC) ? [FC] : []));
          let wC = sF(zC.slice(0, null !== (FC = IC[0]) && void 0 !== FC ? FC : zC.length)).doc;
          return IC.map(((CC, FC) => {
            var cC;
            const gC = sF(zC.slice(CC, null !== (cC = IC[FC + 1]) && void 0 !== cC ? cC : zC.length)),
              yC = {
                name: zC[CC].match(mF)[1],
                doc: wC,
                lines: gC.lines
              };
            return wC = gC.doc, yC
          }))
        }

        function KF(CC) {
          var FC;
          const zC = CC.match(/^readonly \[([\s\S]*)\]$/);
          return zC ? null !== (FC = zC[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== FC ? FC : [] : null
        }

        function YF(CC) {
          if (!CC.startsWith("{") || !CC.endsWith("}")) return null;
          const FC = {
              keys: [],
              values: []
            },
            zC = CC => {
              const zC = CC.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              zC && (FC.keys.push(zC[1].startsWith('"') ? zC[1] : `"${zC[1]}"`), FC.values.push(zC[2].trim()))
            };
          let IC = 0,
            wC = "";
          for (const cC of CC.slice(1, -1)) "{[(".includes(cC) ? IC++ : "}])".includes(cC) && IC--, ";" === cC && 0 === IC ? (zC(wC), wC = "") : wC += cC;
          return zC(wC), FC
        }

        function rF(CC) {
          const FC = new Map,
            zC = CC.find((CC => "_TypeOf" === CC.name));
          let IC = null;
          const wC = () => {
            if (IC) {
              const CC = IC.lines.join("\n");
              FC.set(IC.name, {
                text: CC,
                members: KF(CC),
                object: YF(CC)
              })
            }
          };
          for (const cC of zC.lines.slice(1, -1)) {
            const CC = cC.match(/^\t([\w$]+): (.+)$/);
            CC ? (wC(), IC = {
              name: CC[1],
              lines: [CC[2]]
            }) : IC && IC.lines.push(cC.replace(/^\t/, ""))
          }
          return wC(), FC
        }

        function AF(CC) {
          return CC.length > lF ? `\n\t| ${CC.join("\n\t| ")}` : CC.join(" | ")
        }

        function oF(CC, FC) {
          return CC.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((CC, zC) => {
            var IC;
            const wC = null === (IC = FC.get(zC)) || void 0 === IC ? void 0 : IC.object;
            return wC ? AF(wC.values) : CC
          })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((CC, zC) => {
            var IC, wC;
            const cC = null === (IC = FC.get(zC)) || void 0 === IC || null === (wC = IC.object) || void 0 === wC ? void 0 : wC.values.map(KF);
            return null !== cC && void 0 !== cC && cC.every((CC => null !== CC)) ? AF([...new Set(cC.flat())]) : CC
          })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((CC, zC) => {
            var IC;
            const wC = null === (IC = FC.get(zC)) || void 0 === IC ? void 0 : IC.members;
            return wC ? AF(wC) : CC
          })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((CC, zC) => {
            var IC;
            const wC = null === (IC = FC.get(zC)) || void 0 === IC ? void 0 : IC.object;
            return wC ? AF(wC.keys) : CC
          })).replace(/_TypeOf\["([\w$]+)"\]/g, ((CC, zC) => {
            var IC, wC;
            return null !== (IC = null === (wC = FC.get(zC)) || void 0 === wC ? void 0 : wC.text) && void 0 !== IC ? IC : CC
          }))
        }

        function Cz(CC, FC) {
          const zC = oF(CC.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), FC);
          return [CC.doc, zC].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function Fz(CC) {
          const FC = jF(CC),
            zC = rF(FC),
            IC = new Map;
          for (const wC of FC) LF.has(wC.name) || IC.has(wC.name) || IC.set(wC.name, Cz(wC, zC));
          return IC
        }
        let zz, Iz, wz;

        function cz(CC) {
          const FC = jF(CC).find((CC => "GameApi" === CC.name)),
            zC = new Map,
            IC = FC.lines;
          for (let cC = 0; cC < IC.length; cC++) {
            var wC;
            if (!IC[cC].trimStart().startsWith("/**")) continue;
            const CC = cC;
            for (; cC < IC.length && !IC[cC].includes("*/");) cC++;
            const FC = null === (wC = IC[cC + 1]) || void 0 === wC ? void 0 : wC.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
            if (!FC) continue;
            let gC = null;
            const yC = [];
            let kC = "description",
              GC = !1;
            for (const zC of IC.slice(CC, cC + 1).join("\n").split("\n").map((CC => CC.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
              const CC = zC.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
              CC ? (gC = CC[1].trim(), kC = "deprecation") : zC.startsWith("@") ? (kC = "otherTag", GC = !0) : "" === zC.trim() ? GC || (kC = "description", yC.push(zC)) : "deprecation" !== kC || /^[A-Z]/.test(zC.trim()) ? "otherTag" !== kC && (kC = "description", yC.push(zC)) : gC = `${gC} ${zC.trim()}`.trim()
            }
            zC.set(FC[1], {
              deprecation: gC,
              description: yC.join("\n").trim()
            })
          }
          return zC
        }

        function gz() {
          if (!wz) {
            wz = new Map;
            for (const CC of ZF) {
              const FC = (0, DC.C)(uF(CC)).flatMap((CC => CC.blocks));
              for (const CC of (0, DC.r)(FC))
                if ("ts" === CC.lang || "typescript" === CC.lang)
                  for (const [FC, zC] of dC(CC.code)) wz.set(FC, zC)
            }
            for (const [CC, FC] of(zz ??= Fz(XF.default), zz)) wz.has(CC) || wz.set(CC, FC)
          }
          return wz
        }
        const yz = {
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
          kz = new Map;

        function Gz() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            FC = kz.get(CC);
          if (!FC) {
            FC = new Map;
            const zC = (CC, zC) => {
              FC.has(CC) || FC.set(CC, zC)
            };
            for (const FC of ZF)
              if (FC.section === CC)
                for (const CC of uF(FC).sections)
                  if (SF(FC.layout)) zC(CC.heading.text, {
                    pageId: FC.id,
                    anchor: CC.heading.anchor
                  });
                  else if ("wgsl" === FC.layout)
              for (const IC of gF(CC).cards)
                for (const CC of IC.heading.text.split(", ")) zC(CC, {
                  pageId: FC.id,
                  anchor: IC.heading.anchor
                });
            kz.set(CC, FC)
          }
          return FC
        }

        function vz(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const zC = "shaders" === FC ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            IC = CC.trim().match(zC);
          return IC ? Gz(FC).get(IC[1]) : void 0
        }
        var pz = zC(1666),
          nz = zC(1985);
        const Mz = (0, IC.createContext)("/docs"),
          Nz = (0, IC.createContext)("codeApi"),
          iz = (0, IC.createContext)(null),
          tz = (0, IC.createContext)(!1),
          Jz = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function fz(CC) {
          const FC = CC.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return FC ? FC[1] : null
        }

        function Uz(CC) {
          let {
            colour: FC
          } = CC;
          return (0, NC.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: FC
            },
            "aria-hidden": "true"
          })
        }

        function Sz(CC) {
          const FC = [];
          let zC = 0;
          for (const IC of CC.matchAll(Jz)) FC.push(CC.slice(zC, IC.index), (0, NC.jsx)(Uz, {
            colour: IC[0]
          }), IC[0]), zC = IC.index + IC[0].length;
          return FC.push(CC.slice(zC)), FC
        }

        function Pz(CC) {
          let {
            href: FC,
            children: zC
          } = CC;
          const wC = (0, IC.useContext)(Mz);
          if (FC.startsWith("#")) {
            const CC = dF(FC);
            if (CC) return (0, NC.jsx)(gC.e, {
              to: BF(wC, CC.page, CC.anchor),
              children: (0, NC.jsx)(tz.Provider, {
                value: !0,
                children: zC
              })
            })
          }
          return (0, NC.jsx)("a", {
            href: FC,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, NC.jsx)(tz.Provider, {
              value: !0,
              children: zC
            })
          })
        }

        function Wz(CC) {
          let {
            code: FC
          } = CC;
          const zC = (0, IC.useContext)(Mz),
            wC = (0, IC.useContext)(Nz);
          if ((0, IC.useContext)(tz)) return (0, NC.jsx)("code", {
            className: "DocsInlineCode",
            children: FC
          });
          if ("codeApi" === wC && gz().has(FC)) return (0, NC.jsx)(Rz, {
            type: FC
          });
          const cC = vz(FC, wC);
          if (cC) return (0, NC.jsx)(gC.e, {
            className: "DocsInlineCode DocsSymbolLink",
            to: BF(zC, QF(cC.pageId), cC.anchor),
            children: FC
          });
          const yC = fz(FC);
          return (0, NC.jsxs)("code", {
            className: "DocsInlineCode",
            children: [yC && (0, NC.jsx)(Uz, {
              colour: yC
            }), FC]
          })
        }

        function Vz(CC) {
          let {
            text: FC
          } = CC;
          const zC = [];
          let wC = 0;
          for (const IC of FC.matchAll(DC.j)) {
            IC.index > wC && zC.push(...Sz(FC.slice(wC, IC.index)));
            const [, CC, cC, gC, yC, kC] = IC;
            CC ? zC.push((0, NC.jsx)(Wz, {
              code: (0, DC.u)(CC, cC)
            })) : gC ? zC.push((0, NC.jsx)("strong", {
              children: (0, NC.jsx)(Vz, {
                text: gC
              })
            })) : zC.push((0, NC.jsx)(Pz, {
              href: kC,
              children: (0, NC.jsx)(Vz, {
                text: yC
              })
            })), wC = IC.index + IC[0].length
          }
          return wC < FC.length && zC.push(...Sz(FC.slice(wC))), (0, NC.jsx)(NC.Fragment, {
            children: zC.map(((CC, FC) => (0, NC.jsx)(IC.Fragment, {
              children: CC
            }, FC)))
          })
        }
        const az = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Hz = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Rz(CC) {
          let {
            type: FC
          } = CC;
          const zC = gz(),
            wC = [];
          for (const IC of FC.trim().matchAll(az)) {
            const [CC, FC, cC, gC, yC] = IC;
            FC ? wC.push((0, NC.jsx)("span", {
              className: "DocsTypeString",
              children: CC
            })) : cC && zC.has(cC) ? wC.push((0, NC.jsx)(Ez, {
              name: cC,
              definition: zC.get(cC)
            })) : cC ? wC.push((0, NC.jsx)("span", {
              className: Hz.has(cC) ? "DocsTypeKeyword" : "DocsTypeName",
              children: CC
            })) : gC ? wC.push((0, NC.jsx)("span", {
              className: "DocsTypeNumber",
              children: CC
            })) : yC ? wC.push(" ") : wC.push((0, NC.jsx)("span", {
              className: "DocsTypePunctuation",
              children: CC
            }))
          }
          return (0, NC.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: wC.map(((CC, FC) => (0, NC.jsx)(IC.Fragment, {
              children: CC
            }, FC)))
          })
        }
        const Oz = 480,
          bz = 6;
        let xz = 0;

        function Zz(CC, FC) {
          const zC = [...document.querySelectorAll(pz.c)],
            IC = zC.slice(zC.indexOf(CC) + 1).find((CC => CC.getClientRects().length > 0 && !(null !== FC && void 0 !== FC && FC.contains(CC))));
          return null === IC || void 0 === IC || IC.focus(), void 0 !== IC
        }

        function Ez(CC) {
          let {
            name: FC,
            definition: zC
          } = CC;
          const wC = (0, IC.useContext)(Mz),
            cC = yz[FC],
            yC = (0, IC.useRef)(null),
            kC = (0, IC.useRef)(null),
            vC = (0, IC.useRef)(null),
            [pC, nC] = (0, IC.useState)(!1),
            [MC, iC] = (0, IC.useState)(null),
            JC = (0, IC.useRef)(),
            fC = (0, IC.useContext)(iz),
            [UC] = (0, IC.useState)((() => "DocsTypePopover-" + xz++)),
            SC = () => {
              clearTimeout(JC.current), nC(!0)
            },
            PC = () => {
              clearTimeout(JC.current), JC.current = setTimeout((() => {
                nC(!1)
              }), 120)
            };
          return (0, IC.useEffect)((() => {
            if (!pC) return;
            const CC = CC => {
              if ("Escape" === CC.key) {
                var FC, zC;
                if (null !== (FC = kC.current) && void 0 !== FC && FC.contains(document.activeElement)) null === (zC = yC.current) || void 0 === zC || zC.focus();
                nC(!1)
              }
            };
            return document.addEventListener("keydown", CC), () => {
              document.removeEventListener("keydown", CC)
            }
          }), [pC]), (0, IC.useEffect)((() => () => {
            clearTimeout(JC.current)
          }), []), (0, IC.useLayoutEffect)((() => {
            if (!pC || !yC.current || !kC.current) return void iC(null);
            const CC = yC.current.getBoundingClientRect(),
              FC = kC.current.offsetHeight,
              zC = Math.min(Oz, window.innerWidth - 32),
              IC = Math.min(Math.max(16, CC.left), window.innerWidth - zC - 16),
              wC = CC.bottom + bz + FC < window.innerHeight;
            iC({
              left: IC,
              top: wC ? CC.bottom + bz : Math.max(16, CC.top - bz - FC)
            })
          }), [pC]), (0, NC.jsxs)(NC.Fragment, {
            children: [(0, NC.jsx)("button", {
              type: "button",
              ref: yC,
              className: "DocsTypeLink",
              "aria-expanded": pC,
              "aria-describedby": pC ? UC : void 0,
              onMouseEnter: SC,
              onMouseLeave: PC,
              onFocus: SC,
              onBlur: PC,
              onKeyDown: CC => {
                "Tab" === CC.key && !CC.shiftKey && vC.current && (CC.preventDefault(), vC.current.focus())
              },
              onClick: SC,
              children: FC
            }), pC && (0, GC.createPortal)((0, NC.jsxs)("span", {
              ref: kC,
              id: UC,
              className: "DocsTypePopover",
              role: "tooltip",
              style: MC ? {
                left: MC.left,
                top: MC.top,
                maxWidth: Oz
              } : {
                visibility: "hidden"
              },
              onMouseEnter: SC,
              onMouseLeave: PC,
              onFocus: SC,
              onBlur: PC,
              children: [(0, NC.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, NC.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: FC
                }), cC && (0, NC.jsxs)(gC.e, {
                  ref: vC,
                  className: "DocsTypePopoverLink",
                  to: BF(wC, QF(cC)),
                  onClick: () => {
                    nC(!1)
                  },
                  onKeyDown: CC => {
                    if ("Tab" === CC.key) {
                      var FC;
                      if (CC.preventDefault(), CC.shiftKey || !yC.current || !Zz(yC.current, kC.current)) null === (FC = yC.current) || void 0 === FC || FC.focus();
                      CC.shiftKey || nC(!1)
                    }
                  },
                  children: [QF(cC).title, (0, NC.jsx)(tC, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, NC.jsx)(QC, {
                lang: "ts",
                code: zC,
                compact: !0
              })]
            }), null !== fC && void 0 !== fC ? fC : (0, nz.h)())]
          })
        }

        function Qz(CC) {
          let {
            label: FC,
            isTitle: zC = !1
          } = CC;
          return (0, NC.jsx)("span", {
            className: cC()("DocsBadge", {
              Title: zC
            }),
            children: FC
          })
        }
        var Dz = zC(990),
          uz = zC(8679),
          qz = zC(8683),
          dz = zC(8690);
        const hz = {
          progressBar: {
            bc: 30,
            xc: .075,
            Zc: 5,
            Ec: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Qc: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            uc: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            qc: !0,
            scale: 3,
            rotation: 15,
            dc: !1
          },
          gravityBar: {
            bc: 30,
            Tc: .25,
            Bc: 3,
            Xc: .8,
            gravity: 1,
            mc: 1.5,
            Lc: 8,
            lc: 4,
            Ec: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            jc: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Yc: 5,
            rc: 1200,
            Ac: .15,
            oc: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };

        function Tz(CC) {
          const FC = CC.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);
          return FC && Object.hasOwn(hz, FC[1]) ? FC[1] : null
        }
        var Bz = zC(481),
          Xz = zC(2726);

        function mz(CC) {
          return CC.startsWith("fa-")
        }
        const Lz = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          lz = {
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

        function ez(CC) {
          return "string" === typeof CC ? "text" : "entityName" in CC || "translationKey" in CC ? "other" : (0, Bz.Lb)(CC) ? "progressBar" : (0, Bz.Ib)(CC) ? "keyBinding" : "icon" in CC ? "icon" : "str" in CC && "string" === typeof CC.str ? "text" : "other"
        }
        const sz = [{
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
          jz = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...sz],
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
                options: Xz.i
              },
              isRequired: !0
            }, ...sz],
            other: []
          };

        function Kz(CC) {
          return "string" === typeof CC ? {
            str: CC
          } : CC
        }

        function Yz(CC, FC) {
          let zC = Kz(CC);
          for (const IC of FC) zC = zC && "object" === typeof zC ? zC[IC] : void 0;
          return zC
        }

        function rz(CC) {
          const FC = Object.keys(CC);
          return "string" === typeof CC.str && 1 === FC.length ? CC.str : CC
        }

        function Az(CC, FC, zC) {
          const IC = (CC, wC) => {
            var cC;
            const gC = FC[wC],
              yC = {
                ...CC
              };
            if (wC === FC.length - 1) return void 0 === zC ? delete yC[gC] : yC[gC] = zC, yC;
            const kC = IC(null !== (cC = CC[gC]) && void 0 !== cC ? cC : {}, wC + 1);
            return 0 === Object.keys(kC).length ? delete yC[gC] : yC[gC] = kC, yC
          };
          return rz(IC(Kz(CC), 0))
        }

        function oz(CC, FC) {
          const zC = ez(CC),
            IC = jz[zC].find((CC => CC.path.join(".") === FC.join("."))),
            wC = null !== IC && void 0 !== IC && IC.isRequired && "other" !== zC ? Yz(lz[zC], FC) : void 0;
          return Az(CC, FC, wC)
        }

        function CI(CC) {
          switch (ez(CC)) {
            case "text":
              return String(Yz(CC, ["str"]));
            case "icon":
              return String(Yz(CC, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(Yz(CC,["progress"])))}%`;
            case "keyBinding":
              return String(Yz(CC, ["action"]));
            case "other":
              return JSON.stringify(CC)
          }
        }
        const FI = /^[A-Za-z_$][\w$]*$/;

        function zI(CC) {
          if (Array.isArray(CC)) return `[${CC.map(zI).join(", ")}]`;
          if (CC && "object" === typeof CC) {
            const FC = Object.entries(CC).map((CC => {
              let [FC, zC] = CC;
              return `${FI.test(FC)?FC:JSON.stringify(FC)}: ${zI(zC)}`
            }));
            return 0 === FC.length ? "{}" : `{ ${FC.join(", ")} }`
          }
          return JSON.stringify(CC)
        }

        function II(CC) {
          const FC = CC.map(zI),
            zC = `[${FC.join(", ")}]`;
          return zC.length <= 60 ? zC : `[\n${FC.map((CC=>`    ${CC},`)).join("\n")}\n]`
        }
        const wI = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function cI(CC) {
          let FC = "";
          for (let wC = 0; wC < CC.length; wC++) {
            const cC = CC[wC];
            if ("\\" === cC) {
              var zC;
              const IC = null !== (zC = CC[wC + 1]) && void 0 !== zC ? zC : "";
              FC += "'" === IC ? "'" : cC + IC, wC++
            } else if ('"' === cC) FC += '\\"';
            else {
              var IC;
              FC += null !== (IC = wI[cC]) && void 0 !== IC ? IC : cC
            }
          }
          return `"${FC}"`
        }

        function gI(CC) {
          let FC = "",
            zC = "",
            IC = 0;
          const wC = () => {
            FC += zC.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), zC = ""
          };
          for (; IC < CC.length;) {
            const cC = CC.slice(IC).search(/["'`]|\/\//);
            if (-1 === cC) {
              zC += CC.slice(IC);
              break
            }
            zC += CC.slice(IC, IC + cC);
            const gC = IC + cC,
              yC = CC[gC];
            if ("/" === yC) {
              const FC = CC.indexOf("\n", gC);
              IC = -1 === FC ? CC.length : FC;
              continue
            }
            if (wC(), "`" === yC) throw new Error("Use quotes rather than template strings.");
            let kC = gC + 1;
            for (; kC < CC.length && CC[kC] !== yC;) kC += "\\" === CC[kC] ? 2 : 1;
            if (kC >= CC.length) throw new Error("A string is missing its closing quote.");
            const GC = CC.slice(gC + 1, kC);
            FC += cI(GC), IC = kC + 1
          }
          return wC(), JSON.parse(FC)
        }

        function yI(CC) {
          if ("string" === typeof CC) return !0;
          if (!CC || "object" !== typeof CC || Array.isArray(CC)) return !1;
          const FC = CC;
          return "ProgressBar" === FC.type ? "number" === typeof FC.progress : "StyledKeyBinding" === FC.type ? Xz.i.includes(FC.action) : "string" === typeof FC.icon || "string" === typeof FC.str || "string" === typeof FC.entityName || "string" === typeof FC.translationKey
        }

        function kI(CC) {
          let FC;
          try {
            FC = gI(CC.trim())
          } catch (IC) {
            return {
              parts: null,
              error: IC instanceof SyntaxError ? "This isn't a valid array yet." : IC.message
            }
          }
          if (!Array.isArray(FC)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const zC = FC.findIndex((CC => !yI(CC)));
          return -1 !== zC ? {
            parts: null,
            error: `Part ${zC+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: FC,
            error: null
          }
        }
        const GI = 1 / Dz.j.clientTicksPerSecond,
          vI = 700,
          pI = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          nI = {
            progressBar: hz.progressBar.Qc,
            timedClick: hz.timedClick.icon,
            gravityBar: hz.gravityBar.icon,
            precisionBar: hz.precisionBar.icon,
            rhythmClick: hz.rhythmClick.icon
          };

        function MI(CC) {
          let {
            type: FC
          } = CC;
          const [zC, wC] = (0, IC.useState)("ready"), [gC, yC] = (0, IC.useState)(1), [kC, GC] = (0, IC.useState)(!0), vC = (0, IC.useRef)(null), pC = (0, IC.useRef)(null), nC = (0, IC.useRef)(null), MC = (0, IC.useRef)(new Set), iC = (0, IC.useRef)(!1), JC = nI[FC], fC = (0, IC.useMemo)((() => ({
            getState: () => {
              var CC, FC;
              return null !== (CC = null === (FC = nC.current) || void 0 === FC ? void 0 : FC.getState()) && void 0 !== CC ? CC : pI
            },
            onFrame: CC => (MC.current.add(CC), () => {
              MC.current.delete(CC)
            })
          })), []);
          (0, IC.useEffect)((() => {
            const CC = vC.current,
              FC = pC.current;
            if (!CC || !FC) return;
            const zC = new ResizeObserver((() => {
              yC(CC.clientWidth / Math.max(1, FC.offsetWidth))
            }));
            return zC.observe(CC), () => {
              zC.disconnect()
            }
          }), []), (0, IC.useEffect)((() => {
            var CC;
            if ("playing" !== zC) return;
            let IC = !1;
            const cC = new dz.g[FC](hz[FC], (CC => {
              IC = !0, GC(!1), wC(CC ? "succeeded" : "failed")
            }), (() => {}));
            nC.current = cC;
            let gC = 0,
              yC = performance.now(),
              kC = requestAnimationFrame((function CC(FC) {
                for (gC += Math.min(.25, (FC - yC) / 1e3), yC = FC; gC >= GI && !IC;) gC -= GI, cC.handleTick(GI);
                for (const zC of MC.current) zC();
                IC || (kC = requestAnimationFrame(CC))
              }));
            return null === (CC = vC.current) || void 0 === CC || CC.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(kC), cC.tearDown(), nC.current = null, iC.current = !1
            }
          }), [zC, FC]), (0, IC.useEffect)((() => {
            if (kC) return;
            const CC = setTimeout((() => {
              GC(!0)
            }), vI);
            return () => {
              clearTimeout(CC)
            }
          }), [kC]);
          const UC = CC => {
            var FC;
            "playing" === zC && iC.current !== CC && (iC.current = CC, null === (FC = nC.current) || void 0 === FC || FC.handleMouseInput(CC))
          };
          return (0, NC.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, NC.jsxs)("div", {
              ref: vC,
              className: cC()("DocsQteStage", {
                Playing: "playing" === zC
              }),
              "data-click-sound": "off",
              tabIndex: "playing" === zC ? 0 : -1,
              role: "playing" === zC ? "button" : void 0,
              "aria-label": "playing" === zC ? `${FC} quick time event: click or press Space` : void 0,
              onPointerDown: CC => {
                0 === CC.button && UC(!0)
              },
              onPointerUp: () => {
                UC(!1)
              },
              onPointerLeave: () => {
                UC(!1)
              },
              onPointerCancel: () => {
                UC(!1)
              },
              onKeyDown: CC => {
                "playing" !== zC || " " !== CC.key && "Enter" !== CC.key || (CC.preventDefault(), UC(!0))
              },
              onKeyUp: CC => {
                "playing" !== zC || " " !== CC.key && "Enter" !== CC.key || UC(!1)
              },
              children: [(0, NC.jsx)("div", {
                ref: pC,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${gC})`
                },
                children: "playing" === zC && (0, NC.jsx)(qz.b.Provider, {
                  value: fC,
                  children: (0, NC.jsx)(uz.d, {
                    qte: {
                      type: FC,
                      parameters: hz[FC]
                    }
                  })
                })
              }), "playing" !== zC && (0, NC.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== zC && (0, NC.jsxs)("div", {
                  className: cC()("DocsQteResult", "succeeded" === zC ? "Succeeded" : "Failed"),
                  children: [(0, NC.jsx)(tC, {
                    name: "succeeded" === zC ? "check" : "cross",
                    isTinted: !0
                  }), (0, NC.jsx)("span", {
                    children: "succeeded" === zC ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, NC.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !kC,
                  onClick: () => {
                    wC("playing")
                  },
                  children: [(0, NC.jsx)(tC, {
                    name: "ready" === zC ? "play" : "replay"
                  }), (0, NC.jsx)("span", {
                    children: "ready" === zC ? `Try ${FC}` : "Play again"
                  })]
                })]
              })]
            }), JC && !mz(JC) && (0, NC.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, NC.jsx)("code", {
                children: JC
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function NI(CC) {
          let {
            level: FC,
            text: zC,
            anchor: IC,
            className: wC
          } = CC;
          const gC = `h${Math.min(FC,6)}`;
          return (0, NC.jsxs)(gC, {
                id: IC,
                className: cC()("DocsHeading", wC),
                children: [(0, NC.jsx)(Vz, {
                      text: zC
                    }), (0, NC.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${IC}`,
                        "aria-label": `Link to ${zC.replace(/`/g,"")}`,children:"#"})]})}function iI(CC){let{items:FC,ordered:zC}=CC;const IC=zC?"ol":"ul";return(0,NC.jsx)(IC,{className:"DocsList",children:FC.map(((CC,FC)=>(0,NC.jsxs)("li",{children:[(0,NC.jsx)(Vz,{text:CC.text}),CC.children.length>0&&(0,NC.jsx)(iI,{items:CC.children,ordered:zC})]},FC)))})}function tI(CC){const FC=CC[0],zC="paragraph"===(null===FC||void 0===FC?void 0:FC.kind)?FC.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(zC)?"warning":/^\*\*(tip|prefer)/.test(zC)?"tip":"note"}function JI(CC){let{block:FC}=CC;switch(FC.kind){case"heading":return(0,NC.jsx)(NI,{level:FC.level,text:FC.text,anchor:FC.anchor});case"paragraph":return(0,NC.jsx)("p",{children:(0,NC.jsx)(Vz,{text:FC.text})});case"code":{const CC="ts"===FC.lang?Tz(FC.code):null;return(0,NC.jsxs)(NC.Fragment,{children:[(0,NC.jsx)(QC,{code:FC.code,lang:FC.lang}),CC&&(0,NC.jsx)(MI,{type:CC})]})}case"table":return(0,NC.jsx)("div",{className:"DocsTableScroll",children:(0,NC.jsxs)("table",{className:"DocsTable",children:[(0,NC.jsx)("thead",{children:(0,NC.jsx)("tr",{children:FC.header.map(((CC,FC)=>(0,NC.jsx)("th",{children:(0,NC.jsx)(Vz,{text:CC})},FC)))})}),(0,NC.jsx)("tbody",{children:FC.rows.map(((CC,FC)=>(0,NC.jsx)("tr",{children:CC.map(((CC,FC)=>(0,NC.jsx)("td",{children:(0,NC.jsx)(Vz,{text:CC})},FC)))},FC)))})]})});case"list":return(0,NC.jsx)(iI,{items:FC.items,ordered:FC.ordered});case"quote":return(0,NC.jsx)("aside",{className:cC()("DocsCallout",tI(FC.blocks)),children:(0,NC.jsx)(fI,{blocks:FC.blocks})});case"image":return(0,NC.jsx)("img",{className:"DocsImage",src:FC.src,alt:FC.alt,loading:"lazy"});case"rule":return(0,NC.jsx)("hr",{className:"DocsRule"})}}function fI(CC){let{blocks:FC}=CC;return(0,NC.jsx)(NC.Fragment,{children:FC.map(((CC,FC)=>(0,NC.jsx)(JI,{block:CC},FC)))})}var UI=zC(8641),SI=zC(8644);function PI(CC){const FC={entries:[],legend:[],notes:[],examples:[]};let zC=!1;for(const cC of CC.split(/\r?\n/).slice(1)){if(cC.startsWith("#")){const CC=cC.replace(/^# ?/,""),IC=CC.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);IC?FC.legend.push({code:IC[1],meaning:IC[2],usage:IC[3].trim()}):/^Examples:/.test(CC.trim())?zC=!0:zC&&CC.trim()?FC.examples.push(CC.trim()):CC.trim()&&!/^\s/.test(CC)&&FC.notes.push(CC.trim());continue}const CC=cC.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var IC,wC;if(CC)FC.entries.push({name:CC[1],variants:null!==(IC=null===(wC=CC[2])||void 0===wC?void 0:wC.split(","))&&void 0!==IC?IC:[]})}return FC}function WI(CC){return"blocks"===CC||"items"===CC}const VI=new Map;function aI(CC){let FC=VI.get(CC);return FC||(FC=PI("blocks"===CC?UI:SI),VI.set(CC,FC)),FC}function HI(CC){return aI(CC).entries.map((CC=>CC.name))}function RI(CC){let{className:FC,value:zC,placeholder:IC,label:wC,onChange:cC,count:gC,children:yC}=CC;return(0,NC.jsxs)("div",{className:FC,children:[(0,NC.jsx)(tC,{name:"magnifying-glass"}),(0,NC.jsx)("input",{type:"search",value:zC,placeholder:IC,"aria-label":wC,onChange:CC=>{cC(CC.target.value)}}),yC,gC&&(0,NC.jsxs)("span",{className:"DocsFilterCount",children:[gC.visible," of ",gC.total]})]})}var OI=zC(1918);function bI(CC){const FC=CC.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return FC?FC[2]:null}function xI(CC){return"paragraph"===CC.kind&&""===CC.text.trim()}function ZI(CC){const FC={name:CC.heading.text,description:[],params:[],returns:null};let zC="description";for(const wC of CC.blocks)if(!xI(wC))if("heading"===wC.kind&&/^Parameters:?$/.test(wC.text))zC="params";else if("heading"===wC.kind&&/^Returns:?$/.test(wC.text))zC="returns",FC.returns={type:"",description:[]};else if("params"!==zC||"table"!==wC.kind){if("returns"===zC&&"paragraph"===wC.kind&&""===FC.returns.type){const CC=bI(wC.text);if(null!==CC){FC.returns.type=CC.replaceAll("\\|","|");continue}}"returns"===zC?FC.returns.description.push(wC):FC.description.push(wC)}else for(const[CC,zC,cC]of wC.rows){var IC;FC.params.push({name:CC,type:null!==(IC=bI(zC))&&void 0!==IC?IC:zC,description:null!==cC&&void 0!==cC?cC:""})}return FC}const EI=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function QI(CC){const FC={name:CC.heading.text,type:"",defaultValue:null,example:null,description:[]};for(const IC of CC.blocks){var zC;if(xI(IC))continue;const CC="paragraph"===IC.kind?IC.text.match(EI):null;if(!CC){FC.description.push(IC);continue}const wC=null!==(zC=bI(CC[2]))&&void 0!==zC?zC:CC[2];"Type"===CC[1]?FC.type=wC:"Default"===CC[1]?FC.defaultValue=wC:""!==wC&&(FC.example=wC)}return FC.type?FC:null}function DI(CC){return CC.filter((CC=>!xI(CC)))}const uI=/^[\w][\w .'&!:()-]*$/,qI=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function dI(CC){var FC;if("code"===CC.kind&&"text"===CC.lang){const FC=CC.code.split("\n").map((CC=>CC.trim())).filter(Boolean);return FC.length>0&&FC.every((CC=>uI.test(CC)))?FC.map((CC=>({name:CC}))):null}return"paragraph"===CC.kind&&qI.test(CC.text.trim())?[...CC.text.matchAll(/`([ ^ `]+)` / g)].flatMap((CC => CC[1].split(/,\s*/).map((CC => ({
                              name: CC.trim()
                            }))))): "table" === CC.kind && null !== (FC = CC.header[0]) && void 0 !== FC && FC.startsWith("Song") ? CC.rows.map((CC => {
                              let [FC, zC] = CC;
                              return {
                                name: FC.replace(/`/g, ""),
                                caption: zC
                              }
                            })) : null
                          }

                          function hI(CC) {
                            const FC = [];
                            for (const zC of CC) {
                              const CC = dI(zC),
                                IC = FC.at(-1),
                                wC = "table" === zC.kind;
                              CC ? "names" === (null === IC || void 0 === IC ? void 0 : IC.kind) && IC.isSongs === wC ? IC.names.push(...CC) : FC.push({
                                kind: "names",
                                names: CC,
                                isSongs: wC
                              }) : FC.push({
                                kind: "block",
                                block: zC
                              })
                            }
                            return FC
                          }
                          const TI = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function BI(CC, FC) {
                            return `${TI[CC]}-${(0,DC.y)(FC)}`
                          }
                          const XI = new WeakMap;

                          function mI(CC, FC, zC) {
                            let IC = XI.get(FC);
                            if (!IC) {
                              IC = new Map;
                              const zC = new Set;
                              for (const wC of (0, DC.C)(FC)) {
                                const FC = hI(DI(wC.blocks)).map((FC => {
                                  if ("block" === FC.kind) return FC;
                                  return {
                                    kind: "names",
                                    names: FC.names.map((FC => {
                                      var IC, cC;
                                      const gC = BI(CC, FC.name);
                                      let yC = gC;
                                      for (let CC = 2; zC.has(yC); CC++) yC = `${gC}-${CC}`;
                                      return zC.add(yC), {
                                        ...FC,
                                        anchor: yC,
                                        heading: null !== (IC = null === (cC = wC.heading) || void 0 === cC ? void 0 : cC.text) && void 0 !== IC ? IC : ""
                                      }
                                    })),
                                    isSongs: FC.isSongs
                                  }
                                }));
                                IC.set(wC.blocks, FC)
                              }
                              XI.set(FC, IC)
                            }
                            const wC = IC.get(zC);
                            if (!wC) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return wC
                          }
                          const LI = "/textures/docs/skinPreviews",
                            lI = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];

                          function eI(CC, FC) {
                            return `${CC}-${FC}`
                          }

                          function sI(CC, FC) {
                            const zC = lI.find((FC => CC.startsWith(FC.heading)));
                            return zC ? eI(zC.prefix, FC) : null
                          }
                          var jI = zC(4809),
                            KI = zC(4830);

                          function YI(CC) {
                            return Object.hasOwn(jI.f, CC) ? jI.f[CC] : null
                          }
                          const rI = {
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
                            blendMode: KI.e.Standard
                          };

                          function AI(CC, FC, zC) {
                            return FC + (zC - FC) * CC()
                          }

                          function oI(CC, FC, zC) {
                            return CC + (FC - CC) * zC
                          }

                          function Cw(CC) {
                            return CC.length > 0 && "timeFraction" in CC[0]
                          }

                          function Fw(CC, FC) {
                            if (0 === CC.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Cw(CC.colorGradients)) {
                              const zC = CC.colorGradients,
                                {
                                  color: IC
                                } = zC[Math.floor(FC() * zC.length) % zC.length];
                              return [{
                                at: 0,
                                colour: [IC[0] / 255, IC[1] / 255, IC[2] / 255, 1]
                              }]
                            }
                            return [...CC.colorGradients].sort(((CC, FC) => CC.timeFraction - FC.timeFraction)).map((CC => {
                              var zC, IC, wC;
                              const cC = CC.minColor,
                                gC = null !== (zC = CC.maxColor) && void 0 !== zC ? zC : cC,
                                yC = FC(),
                                kC = [oI(cC[0], gC[0], yC) / 255, oI(cC[1], gC[1], yC) / 255, oI(cC[2], gC[2], yC) / 255, oI(null !== (IC = cC[3]) && void 0 !== IC ? IC : 1, null !== (wC = gC[3]) && void 0 !== wC ? wC : 1, yC)];
                              return {
                                at: CC.timeFraction,
                                colour: kC
                              }
                            }))
                          }

                          function zw(CC, FC, zC, IC) {
                            const wC = AI(IC, CC.minEmitPower, CC.maxEmitPower),
                              cC = FC => AI(IC, Math.min(CC.dir1[FC], CC.dir2[FC]), Math.max(CC.dir1[FC], CC.dir2[FC])) * wC,
                              gC = [...CC.velocityGradients].sort(((CC, FC) => CC.timeFraction - FC.timeFraction)).map((CC => ({
                                at: CC.timeFraction,
                                factor: AI(IC, CC.factor, CC.factor2)
                              })));
                            return {
                              pos: [AI(IC, FC[0], zC[0]), AI(IC, FC[1], zC[1]), AI(IC, FC[2], zC[2])],
                              dir: [cC(0), cC(1), cC(2)],
                              age: 0,
                              life: AI(IC, CC.minLifeTime, CC.maxLifeTime),
                              size: AI(IC, CC.minSize, CC.maxSize),
                              colours: Fw(CC, IC),
                              velocityFactors: gC
                            }
                          }

                          function Iw(CC, FC, zC, IC) {
                            if (FC < CC[0].at) return zC(Math.min(1, CC.length - 1));
                            for (let wC = 0; wC < CC.length - 1; wC++)
                              if (FC <= CC[wC + 1].at) {
                                const cC = CC[wC + 1].at - CC[wC].at;
                                return IC(zC(wC), zC(wC + 1), cC > 0 ? (FC - CC[wC].at) / cC : 1)
                              } return zC(CC.length - 1)
                          }

                          function ww(CC) {
                            return Iw(CC.colours, CC.age / CC.life, (FC => CC.colours[FC].colour), ((CC, FC, zC) => [oI(CC[0], FC[0], zC), oI(CC[1], FC[1], zC), oI(CC[2], FC[2], zC), oI(CC[3], FC[3], zC)]))
                          }

                          function gw(CC) {
                            return 0 === CC.velocityFactors.length ? 1 : Iw(CC.velocityFactors, CC.age / CC.life, (FC => CC.velocityFactors[FC].factor), oI)
                          }

                          function yw(CC, FC, zC) {
                            if (CC.age += zC, CC.age >= CC.life) return !1;
                            const IC = gw(CC) * zC;
                            for (let cC = 0; cC < 3; cC++) {
                              var wC;
                              CC.pos[cC] += CC.dir[cC] * IC, CC.dir[cC] += (null !== (wC = FC[cC]) && void 0 !== wC ? wC : 0) * zC
                            }
                            return !0
                          }

                          function kw(CC) {
                            let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                            const zC = [-.5, -.5, -.5],
                              IC = [.5, .5, .5];
                            let wC = .5;
                            for (let cC = 0; cC < 40; cC++) {
                              const cC = zw(CC, zC, IC, FC),
                                gC = Math.max(cC.life / 30, .001);
                              for (; yw(cC, CC.gravity, gC);) wC = Math.max(wC, Math.hypot(cC.pos[0], cC.pos[1], cC.pos[2]) + cC.size / 2)
                            }
                            return wC
                          }

                          function Gw(CC) {
                            switch (CC) {
                              case KI.e.OneOne:
                                return [{
                                  operation: "lighter",
                                  usesAlpha: !1
                                }];
                              case KI.e.Add:
                                return [{
                                  operation: "lighter",
                                  usesAlpha: !0
                                }];
                              case KI.e.Multiply:
                                return [{
                                  operation: "multiply",
                                  usesAlpha: !0
                                }];
                              case KI.e.MultiplyAdd:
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
                          }

                          function vw(CC) {
                            return String(Math.round(1e6 * CC) / 1e6)
                          }

                          function pw(CC) {
                            return `[${CC.map(vw).join(", ")}]`
                          }

                          function nw(CC, FC) {
                            const zC = `${FC}    `;
                            return `[\n${(Cw(CC)?CC.map((CC=>{const FC=[`${zC}    timeFraction: ${vw(CC.timeFraction)},`,`${zC}    minColor: ${pw(CC.minColor)},`];return CC.maxColor&&FC.push(`${zC}    maxColor: ${pw(CC.maxColor)},`),`${zC}{\n${FC.join("\n")}\n${zC}},`})):CC.map((CC=>`
                            $ {
                              zC
                            } {
                              color: $ {
                                pw(CC.color)
                              }
                            }, `))).join("\n")}\n${FC}]`
                          }
                          const Mw = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Nw = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";

                          function iw(CC, FC) {
                            if (null !== FC) return `${Mw}    presetId: "${FC}",\n${Nw}\n})`;
                            const zC = CC.velocityGradients.map((CC => `        {\n            timeFraction: ${vw(CC.timeFraction)},\n            factor: ${vw(CC.factor)},\n            factor2: ${vw(CC.factor2)},\n        },`)),
                              IC = [`    dir1: ${pw(CC.dir1)},`, `    dir2: ${pw(CC.dir2)},`, Nw, `    texture: "${CC.texture}",`, `    minLifeTime: ${vw(CC.minLifeTime)},`, `    maxLifeTime: ${vw(CC.maxLifeTime)},`, `    minEmitPower: ${vw(CC.minEmitPower)},`, `    maxEmitPower: ${vw(CC.maxEmitPower)},`, `    minSize: ${vw(CC.minSize)},`, `    maxSize: ${vw(CC.maxSize)},`, `    manualEmitCount: ${vw(CC.manualEmitCount)},`, `    gravity: ${pw(CC.gravity)},`, `    colorGradients: ${nw(CC.colorGradients,"    ")},`, `    velocityGradients: ${zC.length>0?`[\n${zC.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${vw(CC.blendMode)},`];
                            return void 0 !== CC.hideDist && IC.push(`    hideDist: ${vw(CC.hideDist)},`), `${Mw}${IC.join("\n")}\n})`
                          }
                          const tw = .6;

                          function Jw(CC, FC) {
                            return `${FC?"song":"sound"}:${CC}`
                          }
                          let fw = {
                              track: null,
                              volume: tw
                            },
                            Uw = null,
                            Sw = 0,
                            Pw = 0;
                          const Ww = new Set;

                          function Vw(CC) {
                            fw = {
                              ...fw,
                              ...CC
                            }, Ww.forEach((CC => {
                              CC()
                            }))
                          }

                          function aw(CC) {
                            fw.track && Vw({
                              track: {
                                ...fw.track,
                                ...CC
                              }
                            })
                          }

                          function Hw(CC) {
                            const [FC, zC] = (0, IC.useState)((() => CC(fw))), wC = (0, IC.useRef)(CC);
                            return wC.current = CC, (0, IC.useEffect)((() => {
                              const CC = () => {
                                zC((() => wC.current(fw)))
                              };
                              return Ww.add(CC), CC(), () => {
                                Ww.delete(CC)
                              }
                            }), []), FC
                          }

                          function Rw() {
                            Sw++;
                            const CC = Uw;
                            Uw = null, null === CC || void 0 === CC || CC.stop()
                          }

                          function Ow(CC, FC) {
                            let IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Rw();
                            const wC = Sw,
                              {
                                track: cC
                              } = fw,
                              gC = cC && cC.name === CC && cC.isSong === FC ? cC.duration : 0;
                            Pw = IC, Vw({
                              track: {
                                name: CC,
                                isSong: FC,
                                status: "loading",
                                duration: gC
                              }
                            }), Promise.all([zC.e(268), zC.e(341)]).then((() => zC(43771))).then((zC => {
                              let {
                                playDocsSound: cC
                              } = zC;
                              wC === Sw && (Uw = cC(CC, FC, fw.volume, IC, {
                                onPlay: CC => {
                                  wC === Sw && aw({
                                    status: "playing",
                                    duration: CC
                                  })
                                },
                                onEnd: CC => {
                                  var FC, zC;
                                  wC === Sw && (Uw = null, CC ? Vw({
                                    track: null
                                  }) : (Pw = null !== (FC = null === (zC = fw.track) || void 0 === zC ? void 0 : zC.duration) && void 0 !== FC ? FC : 0, aw({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((FC => {
                              console.error(`Could not play docs sound ${CC}`, FC), wC === Sw && Vw({
                                track: null
                              })
                            }))
                          }

                          function bw() {
                            const {
                              track: CC
                            } = fw;
                            if (!CC) return;
                            if ("playing" === CC.status && Uw) return Pw = Uw.wW(), Uw.pause(), void aw({
                              status: "paused"
                            });
                            if ("loading" === CC.status) return Rw(), void aw({
                              status: "paused"
                            });
                            if (Uw) return void Uw.resume();
                            const FC = CC.duration > 0 && Pw >= CC.duration - .05;
                            Ow(CC.name, CC.isSong, FC ? 0 : Pw)
                          }

                          function xw(CC) {
                            var FC;
                            Pw = CC, null === (FC = Uw) || void 0 === FC || FC.seek(CC)
                          }

                          function Zw() {
                            var CC;
                            return Uw && "playing" === (null === (CC = fw.track) || void 0 === CC ? void 0 : CC.status) ? Uw.wW() : Pw
                          }

                          function Ew(CC) {
                            var FC;
                            null === (FC = Uw) || void 0 === FC || FC.setVolume(CC), Vw({
                              volume: CC
                            })
                          }

                          function Qw() {
                            Rw(), Pw = 0, Vw({
                              track: null
                            })
                          }
                          var Dw = zC(8731);
                          const uw = (0, IC.createContext)(null),
                            qw = 24,
                            dw = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function hw(CC, FC) {
                            const zC = "skins" === CC ? sI(FC.heading, FC.name) : null;
                            return null === zC ? null : `${LI}/${zC}.webp`
                          }

                          function Tw(CC) {
                            let {
                              kind: FC,
                              entry: zC,
                              assets: wC,
                              renderedUrl: gC
                            } = CC;
                            const {
                              name: yC
                            } = zC, [kC, GC] = (0, IC.useState)(!1);
                            if ("icons" === FC && mz(yC)) return (0, NC.jsx)(OI.d, {
                              className: "DocsTileIcon",
                              name: yC
                            });
                            let vC = null;
                            var pC;
                            if ("icons" === FC) vC = null !== (pC = null === wC || void 0 === wC ? void 0 : wC.getIngameIconUrl(yC)) && void 0 !== pC ? pC : null;
                            else if ("particles" === FC) {
                              var nC, MC, iC;
                              vC = null !== (nC = null === wC || void 0 === wC ? void 0 : wC.getParticleTextureUrl(null !== (MC = null === (iC = YI(yC)) || void 0 === iC ? void 0 : iC.texture) && void 0 !== MC ? MC : yC)) && void 0 !== nC ? nC : null
                            } else "skins" === FC && (vC = null !== gC && void 0 !== gC ? gC : dw.test(yC) ? `/textures/charSkins/previews/${yC}_preview.png` : null);
                            return !vC || kC ? (0, NC.jsx)(tC, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === FC ? "person" : "image"
                            }) : (0, NC.jsx)("img", {
                              className: cC()("DocsTileImage", {
                                Pixelated: "skins" !== FC
                              }),
                              src: vC,
                              srcSet: vC === gC ? `${vC} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${vC}`), GC(!0)
                              }
                            })
                          }

                          function Bw(CC) {
                            let {
                              entry: FC,
                              isSong: zC
                            } = CC;
                            const IC = Hw((CC => {
                                let {
                                  track: IC
                                } = CC;
                                return (null === IC || void 0 === IC ? void 0 : IC.name) === FC.name && IC.isSong === zC ? IC.status : null
                              })),
                              wC = null !== IC && "paused" !== IC;
                            return (0, NC.jsxs)("button", {
                              type: "button",
                              id: FC.anchor,
                              className: cC()("DocsSoundTile", {
                                Playing: wC
                              }),
                              "data-docs-track": Jw(FC.name, zC),
                              "aria-label": wC ? `Pause ${FC.name}` : `Play ${FC.name}`,
                              onClick: () => {
                                null !== IC ? bw() : Ow(FC.name, zC)
                              },
                              children: [(0, NC.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, NC.jsx)(tC, {
                                  name: wC ? "pause" : "play"
                                })
                              }), (0, NC.jsx)("code", {
                                className: "DocsSoundName",
                                children: FC.name
                              }), FC.caption && (0, NC.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: FC.caption
                              })]
                            })
                          }

                          function Xw(CC) {
                            let {
                              kind: FC,
                              names: zC,
                              isSongs: wC
                            } = CC;
                            const gC = (0, Dw.d)(),
                              [yC, kC] = fC(),
                              GC = !1 === (null === yC || void 0 === yC ? void 0 : yC.failed) ? yC.text : null,
                              vC = (0, IC.useContext)(uw),
                              [pC, nC] = (0, IC.useState)(""),
                              MC = pC.trim().toLowerCase(),
                              iC = MC ? zC.filter((CC => CC.name.toLowerCase().includes(MC))) : zC;
                            return (0, NC.jsxs)("div", {
                              className: "DocsGallery",
                              children: [zC.length > qw && (0, NC.jsx)(RI, {
                                className: "DocsGalleryFilter",
                                value: pC,
                                placeholder: `Filter ${zC.length} names\u2026`,
                                label: "Filter names",
                                onChange: nC,
                                count: MC ? {
                                  visible: iC.length,
                                  total: zC.length
                                } : null
                              }), (0, NC.jsx)("div", {
                                className: cC()("DocsGalleryGrid", `Kind-${FC}`, {
                                  Songs: wC
                                }),
                                children: iC.map((CC => {
                                  if ("sounds" === FC) return (0, NC.jsx)(Bw, {
                                    entry: CC,
                                    isSong: wC
                                  }, CC.anchor);
                                  if (vC && "particles" === FC && YI(CC.name)) return (0, NC.jsxs)("button", {
                                    type: "button",
                                    id: CC.anchor,
                                    className: cC()("DocsTile Previewable", {
                                      Copied: GC === CC.name
                                    }),
                                    title: `Play "${CC.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      vC(CC.name), kC(CC.name)
                                    },
                                    children: [(0, NC.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, NC.jsx)(Tw, {
                                        kind: FC,
                                        entry: CC,
                                        assets: gC,
                                        renderedUrl: null
                                      }), (0, NC.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, NC.jsx)(tC, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, NC.jsx)("span", {
                                      className: "DocsTileName",
                                      children: GC === CC.name ? "Copied!" : CC.name
                                    })]
                                  }, CC.anchor);
                                  const zC = hw(FC, CC);
                                  return (0, NC.jsxs)("button", {
                                    type: "button",
                                    id: CC.anchor,
                                    className: cC()("DocsTile", {
                                      Copied: GC === CC.name
                                    }),
                                    title: `Copy "${CC.name}"`,
                                    onClick: () => {
                                      kC(CC.name)
                                    },
                                    children: [(0, NC.jsx)("span", {
                                      className: cC()("DocsTilePreview", {
                                        Rendered: null !== zC
                                      }),
                                      children: (0, NC.jsx)(Tw, {
                                        kind: FC,
                                        entry: CC,
                                        assets: gC,
                                        renderedUrl: zC
                                      })
                                    }), (0, NC.jsx)("span", {
                                      className: "DocsTileName",
                                      children: GC === CC.name ? "Copied!" : CC.name
                                    })]
                                  }, CC.anchor)
                                }))
                              })]
                            })
                          }

                          function mw(CC) {
                            let {
                              kind: FC,
                              content: zC,
                              blocks: IC
                            } = CC;
                            return (0, NC.jsx)(NC.Fragment, {
                              children: mI(FC, zC, IC).map(((CC, zC) => "block" === CC.kind ? (0, NC.jsx)(JI, {
                                block: CC.block
                              }, zC) : (0, NC.jsx)(Xw, {
                                kind: FC,
                                names: CC.names,
                                isSongs: CC.isSongs
                              }, zC)))
                            })
                          }
                          const Lw = [{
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

                          function lw(CC) {
                            let {
                              cards: FC = Lw,
                              label: zC = "Start here"
                            } = CC;
                            const wC = (0, IC.useContext)(Mz);
                            return (0, NC.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": zC,
                              children: FC.map((CC => {
                                let {
                                  pageId: FC,
                                  countNoun: zC
                                } = CC;
                                const IC = QF(FC);
                                return (0, NC.jsxs)(gC.e, {
                                  to: BF(wC, IC),
                                  className: "DocsLandingCard",
                                  children: [(0, NC.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, NC.jsx)(tC, {
                                      name: IC.icon
                                    })
                                  }), (0, NC.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [IC.title, IC.badge && (0, NC.jsx)(Qz, {
                                      label: IC.badge.label
                                    })]
                                  }), (0, NC.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: IC.summary
                                  }), zC && (0, NC.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [uF(IC).sections.length, " ", zC]
                                  })]
                                }, FC)
                              }))
                            })
                          }

                          function ew(CC, FC, zC) {
                            const wC = (0, yC.t)(),
                              [cC, gC] = (0, IC.useState)(""),
                              [kC, GC] = (0, IC.useState)(null),
                              vC = (0, IC.useRef)(null);
                            return (0, IC.useEffect)((() => {
                              const IC = (0, DC.w)(wC.hash),
                                cC = CC.find((CC => FC(CC) === IC));
                              if (void 0 !== cC) vC.current = cC, gC(cC), null === zC || void 0 === zC || zC(), GC(cC);
                              else if (null !== vC.current) {
                                const CC = vC.current;
                                vC.current = null, gC((FC => FC === CC ? "" : FC)), GC(null)
                              }
                            }), [CC, FC, zC, wC.hash, wC.key]), (0, IC.useEffect)((() => {
                              var CC;
                              null !== kC && (null === (CC = document.getElementById(FC(kC))) || void 0 === CC || CC.scrollIntoView({
                                block: "center"
                              }))
                            }), [FC, kC]), {
                              filter: cC,
                              setFilter: gC,
                              targetName: kC
                            }
                          }
                          const sw = 240;

                          function jw(CC) {
                            let {
                              faces: FC
                            } = CC;
                            return (0, NC.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, NC.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${FC.top}")`
                                }
                              }), (0, NC.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${FC.left}")`
                                }
                              }), (0, NC.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${FC.right}")`
                                }
                              })]
                            })
                          }

                          function Kw(CC) {
                            let {
                              src: FC
                            } = CC;
                            const [zC, wC] = (0, IC.useState)(!1);
                            return zC ? null : (0, NC.jsx)("img", {
                              src: FC,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${FC}`), wC(!0)
                              }
                            })
                          }

                          function Yw(CC) {
                            let {
                              kind: FC
                            } = CC;
                            const zC = aI(FC),
                              wC = (0, Dw.d)(),
                              [gC, yC] = (0, IC.useState)(null),
                              [kC, GC] = (0, IC.useState)(sw),
                              vC = (0, IC.useMemo)((() => zC.entries.map((CC => CC.name))), [zC]),
                              pC = (0, IC.useCallback)((CC => BI(FC, CC)), [FC]),
                              nC = (0, IC.useCallback)((() => {
                                yC(null)
                              }), []),
                              {
                                filter: MC,
                                setFilter: iC,
                                targetName: JC
                              } = ew(vC, pC, nC),
                              fC = MC.trim().toLowerCase(),
                              SC = zC.entries.filter((CC => (!fC || CC.name.toLowerCase().includes(fC)) && (!gC || CC.variants.includes(gC))));
                            return (0, NC.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [zC.notes.length > 0 && (0, NC.jsx)("div", {
                                className: "DocsProse",
                                children: zC.notes.map((CC => (0, NC.jsx)("p", {
                                  children: CC
                                }, CC)))
                              }), zC.legend.length > 0 && (0, NC.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, NC.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, NC.jsx)("thead", {
                                    children: (0, NC.jsxs)("tr", {
                                      children: [(0, NC.jsx)("th", {
                                        children: "Code"
                                      }), (0, NC.jsx)("th", {
                                        children: "Variant"
                                      }), (0, NC.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, NC.jsx)("tbody", {
                                    children: zC.legend.map((CC => (0, NC.jsxs)("tr", {
                                      children: [(0, NC.jsx)("td", {
                                        children: (0, NC.jsx)("button", {
                                          type: "button",
                                          className: cC()("DocsVariantChip", {
                                            Active: gC === CC.code
                                          }),
                                          "aria-pressed": gC === CC.code,
                                          title: `Show only ${FC} with ${CC.meaning} variants`,
                                          onClick: () => {
                                            yC(gC === CC.code ? null : CC.code)
                                          },
                                          children: CC.code
                                        })
                                      }), (0, NC.jsx)("td", {
                                        children: CC.meaning
                                      }), (0, NC.jsx)("td", {
                                        children: (0, NC.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: CC.usage
                                        })
                                      })]
                                    }, CC.code)))
                                  })]
                                })
                              }), zC.examples.length > 0 && (0, NC.jsx)(QC, {
                                lang: "text",
                                code: zC.examples.join("\n")
                              }), (0, NC.jsx)(RI, {
                                className: "DocsFilterBar",
                                value: MC,
                                placeholder: `Search ${zC.entries.length} ${FC}\u2026`,
                                label: `Search ${FC}`,
                                onChange: CC => {
                                  iC(CC), GC(sw)
                                },
                                count: fC || gC ? {
                                  visible: SC.length,
                                  total: zC.entries.length
                                } : null,
                                children: gC && (0, NC.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    yC(null)
                                  },
                                  children: [gC, " ", (0, NC.jsx)(tC, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, NC.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: SC.slice(0, kC).map((CC => {
                                  const zC = "blocks" === FC ? null === wC || void 0 === wC ? void 0 : wC.getBlockFaces(CC.name) : null,
                                    IC = wC && !zC ? wC.getItemTextureUrl(CC.name) : null;
                                  return (0, NC.jsxs)("div", {
                                    id: BI(FC, CC.name),
                                    className: cC()("DocsCatalogueTile", {
                                      Linked: CC.name === JC
                                    }),
                                    children: [(0, NC.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [zC && (0, NC.jsx)(jw, {
                                        faces: zC
                                      }), IC && (0, NC.jsx)(Kw, {
                                        src: IC
                                      })]
                                    }), (0, NC.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: CC.name
                                    }), CC.variants.length > 0 && (0, NC.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: CC.variants.map((CC => (0, NC.jsx)("span", {
                                        children: CC
                                      }, CC)))
                                    }), (0, NC.jsx)(UC, {
                                      text: CC.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, CC.name)
                                }))
                              }), SC.length > kC && (0, NC.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  GC(SC.length)
                                },
                                children: ["Show all ", SC.length]
                              }), 0 === SC.length && (0, NC.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", FC, " match."]
                              })]
                            })
                          }
                          var rw = zC(2159),
                            Aw = zC(834);
                          const ow = .95 * rw.e;

                          function Cc(CC) {
                            return /^\s*```/.test(CC)
                          }

                          function Fc(CC, FC) {
                            const zC = [
                              []
                            ];
                            let IC = !1;
                            for (const wC of CC.split("\n")) !IC && FC(wC) && zC.at(-1).length > 0 && zC.push([]), Cc(wC) && (IC = !IC), zC.at(-1).push(wC);
                            return zC.map((CC => CC.join("\n").trim())).filter(Boolean)
                          }

                          function zc(CC, FC) {
                            return Fc(CC, (CC => CC.startsWith("## "))).flatMap((CC => {
                              var zC;
                              const IC = null !== (zC = wc(CC, 2)[0]) && void 0 !== zC ? zC : "";
                              if (FC(CC) <= ow) return [{
                                markdown: CC,
                                section: IC
                              }];
                              let wC = !1,
                                cC = "";
                              return Fc(CC, (CC => {
                                const FC = wC && "" !== CC.trim();
                                return wC = "" === CC.trim(), FC
                              })).map((CC => {
                                var FC;
                                const zC = wc(CC, 3),
                                  wC = CC.startsWith("### ") ? zC[0] : cC;
                                return cC = null !== (FC = zC.at(-1)) && void 0 !== FC ? FC : cC, {
                                  markdown: CC,
                                  section: IC || wC
                                }
                              }))
                            }))
                          }

                          function Ic(CC, FC) {
                            const zC = CC.map((CC => FC(CC.markdown) + 2)),
                              IC = zC.reduce(((CC, FC) => CC + FC), 0),
                              wC = IC / Math.ceil(IC / ow),
                              cC = [];
                            let gC = 0;
                            return CC.forEach(((CC, FC) => {
                              const IC = zC[FC];
                              (0 === cC.length || gC + IC > ow || gC + IC / 2 > wC) && (cC.push([]), gC = 0), cC.at(-1).push(CC), gC += IC
                            })), cC
                          }

                          function wc(CC, FC) {
                            const zC = `${"#".repeat(FC)} `,
                              IC = [];
                            let wC = !1;
                            for (const cC of CC.split("\n")) Cc(cC) ? wC = !wC : !wC && cC.startsWith(zC) && IC.push(cC.slice(zC.length).trim());
                            return IC
                          }

                          function cc(CC) {
                            const FC = CC.map((CC => CC.section)).filter(Boolean);
                            if (0 === FC.length) return "";
                            const zC = FC[0],
                              IC = FC.at(-1);
                            return zC === IC ? zC : `${zC} to ${IC}`
                          }

                          function gc(CC) {
                            const FC = CC.markdown.replace(/^\s*# .*\n/, "").trim();
                            return CC.badge ? `${CC.badge.note}\n\n${FC}` : FC
                          }

                          function yc(CC) {
                            return CC.badge ? `${CC.title} (${CC.badge.label})` : CC.title
                          }
                          class kc {
                            constructor(CC, FC) {
                              this.origin = FC, this.pages = void 0, this.partPaths = new Map;
                              const zC = CC.map((CC => {
                                const FC = FC => this.resolveLinks(CC, FC).length,
                                  zC = Ic(zc(gc(CC), FC), FC);
                                return {
                                  page: CC,
                                  groups: zC.length > 1 ? zC : []
                                }
                              }));
                              for (const {
                                  page: IC,
                                  groups: wC
                                }
                                of zC) wC.forEach(((CC, FC) => {
                                const zC = (0, rw.s)(IC.slug, FC);
                                for (const wC of CC.flatMap((CC => [...wc(CC.markdown, 2), ...wc(CC.markdown, 3)]))) {
                                  const CC = `${IC.id}#${(0,DC.y)(wC)}`;
                                  this.partPaths.has(CC) || this.partPaths.set(CC, zC)
                                }
                              }));
                              this.pages = zC.map((CC => {
                                let {
                                  page: FC,
                                  groups: zC
                                } = CC;
                                return {
                                  page: FC,
                                  path: (0, rw.r)(FC.slug),
                                  markdown: `# ${yc(FC)}\n\n${this.resolveLinks(FC,gc(FC))}\n`,
                                  parts: zC.map(((CC, IC) => this.renderPart(FC, CC, IC, zC.length)))
                                }
                              }))
                            }
                            url(CC) {
                              return `${this.origin}${CC}`
                            }
                            getPage(CC) {
                              return this.pages.find((FC => FC.page.id === CC))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((CC => (CC.parts.length > 0 ? CC.parts : [{
                                path: CC.path,
                                label: "",
                                markdown: CC.markdown
                              }]).filter((CC => CC.markdown.length > rw.e))))
                            }
                            markdownUrl(CC, FC) {
                              const zC = FC && this.partPaths.get(`${CC.id}#${FC}`) || (0, rw.r)(CC.slug);
                              return this.url(FC ? `${zC}#${FC}` : zC)
                            }
                            resolveLinks(CC, FC) {
                              return FC.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((FC, zC) => {
                                var IC;
                                if (zC.startsWith("/")) return `](${this.url(zC)})`;
                                const wC = null !== (IC = dF(zC)) && void 0 !== IC ? IC : this.samePageTarget(CC, zC);
                                return wC ? `](${this.markdownUrl(wC.page,wC.anchor)})` : FC
                              }))
                            }
                            samePageTarget(CC, FC) {
                              const zC = (0, DC.y)(FC.slice(1));
                              return qF(CC, zC) ? {
                                page: CC,
                                anchor: zC
                              } : null
                            }
                            renderPart(CC, FC, zC, IC) {
                              const wC = cc(FC),
                                cC = FC.map((CC => CC.markdown)).join("\n\n"),
                                gC = wC ? `It covers ${wC}. ` : "",
                                yC = `Part ${zC+1} of ${IC} of [${yc(CC)}](${this.url((0,rw.r)(CC.slug))}). ${gC}[llms.txt](${this.url(rw.i)}) lists every part.`;
                              return {
                                path: (0, rw.s)(CC.slug, zC),
                                label: wC,
                                markdown: `# ${yc(CC)}, part ${zC+1} of ${IC}\n\n${yC}\n\n${this.resolveLinks(CC,cC)}\n`
                              }
                            }
                            llmsTxt(CC) {
                              const FC = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Gc(rw.e)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const zC of EF) {
                                FC.push("", `## ${zC.title}`, "");
                                for (const CC of zC.pageIds) {
                                  const zC = this.getPage(CC),
                                    {
                                      page: IC,
                                      parts: wC
                                    } = zC,
                                    cC = `About ${Gc(zC.markdown.length)} tokens${wC.length>0?`, in ${wC.length} parts:`:"."}`;
                                  FC.push(`- [${yc(IC)}](${this.url(zC.path)}): ${IC.summary} ${cC}`), wC.forEach(((CC, zC) => {
                                    FC.push(`  - [Part ${zC+1}${CC.label?`: ${CC.label}`:""}](${this.url(CC.path)})`)
                                  }))
                                }
                              }
                              return FC.push("", "## Optional", "", `- [Every page in one file](${this.url(rw.g)}): About ${Gc(CC.length)} tokens, for a model with a large context window.`, ""), FC.join("\n")
                            }
                            llmsFullTxt() {
                              return EF.flatMap((CC => CC.pageIds.map((CC => this.getPage(CC).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const CC = this.llmsFullTxt(),
                                FC = this.llmsTxt(CC),
                                zC = new Map([
                                  [rw.o, FC],
                                  [rw.i, FC],
                                  [rw.g, CC]
                                ]);
                              for (const IC of this.pages) {
                                zC.set(IC.path, IC.markdown);
                                for (const CC of IC.parts) zC.set(CC.path, CC.markdown)
                              }
                              return zC
                            }
                          }

                          function Gc(CC) {
                            return `${Math.max(1,Math.round(CC/4e3))}K`
                          }
                          let vc = null;

                          function pc() {
                            return vc ??= new kc(ZF, Aw.c), vc
                          }
                          var nc = zC(8737);
                          const Mc = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: nc.k
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: GF,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${rw.l} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function Nc(CC, FC) {
                            const zC = new Set;
                            return EF.flatMap((IC => {
                              if (IC.section === CC) return [{
                                key: IC.title,
                                title: IC.title,
                                links: IC.pageIds.map((CC => ({
                                  pageId: CC
                                })))
                              }];
                              const wC = Mc[IC.section];
                              return zC.has(IC.section) || FC && !wC.inStudio ? [] : (zC.add(IC.section), [{
                                key: IC.section,
                                title: wC.groupTitle,
                                links: [{
                                  pageId: wC.landingPageId,
                                  label: wC.linkTitle
                                }]
                              }])
                            }))
                          }
                          const ic = [nc.i, nc.m];

                          function tc(CC) {
                            return pc().getPage(CC.id).parts.length > 0 ? `Read ${rw.l}, then the parts of ${Mc[CC.section].promptOwner} ${CC.title} page it lists, so I can ask questions about it.` : `Read ${Aw.c}${(0,rw.r)(CC.slug)} so I can ask questions about it. ${Mc[CC.section].promptIndex}`
                          }

                          function Jc(CC) {
                            let {
                              page: FC
                            } = CC;
                            const [zC, IC] = fC();
                            return (0, NC.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, NC.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  IC(pc().getPage(FC.id).markdown)
                                },
                                children: [(0, NC.jsx)(tC, {
                                  name: !1 === (null === zC || void 0 === zC ? void 0 : zC.failed) ? "check" : "copy"
                                }), (0, NC.jsx)("span", {
                                  children: zC ? zC.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), ic.map((CC => (0, NC.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, nc.e)(CC, tc(FC)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, NC.jsx)(tC, {
                                  name: "external-link"
                                }), (0, NC.jsxs)("span", {
                                  children: ["Open in ", CC.name]
                                })]
                              }, CC.name)))]
                            })
                          }
                          var fc = zC(8744);

                          function Uc(CC) {
                            let {
                              label: FC,
                              min: zC,
                              max: IC,
                              step: wC,
                              low: cC,
                              high: gC,
                              onChange: yC
                            } = CC;
                            return (0, NC.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, NC.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, NC.jsx)("span", {
                                  children: FC
                                }), (0, NC.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: cC === gC ? cC : `${cC}\u2013${gC}`
                                })]
                              }), (0, NC.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, NC.jsx)("input", {
                                  type: "range",
                                  min: zC,
                                  max: IC,
                                  step: wC,
                                  value: Math.min(IC, cC),
                                  "aria-label": `Minimum ${FC.toLowerCase()}`,
                                  onChange: CC => {
                                    const FC = Number(CC.target.value);
                                    yC(FC, Math.max(FC, gC))
                                  }
                                }), (0, NC.jsx)("input", {
                                  type: "range",
                                  min: zC,
                                  max: IC,
                                  step: wC,
                                  value: Math.min(IC, gC),
                                  "aria-label": `Maximum ${FC.toLowerCase()}`,
                                  onChange: CC => {
                                    const FC = Number(CC.target.value);
                                    yC(Math.min(FC, cC), FC)
                                  }
                                })]
                              })]
                            })
                          }

                          function Sc(CC) {
                            let {
                              label: FC,
                              min: zC,
                              max: IC,
                              step: wC,
                              value: cC,
                              onChange: gC,
                              format: yC = String
                            } = CC;
                            return (0, NC.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, NC.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, NC.jsx)("span", {
                                  children: FC
                                }), (0, NC.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: yC(cC)
                                })]
                              }), (0, NC.jsx)("input", {
                                type: "range",
                                min: zC,
                                max: IC,
                                step: wC,
                                value: Math.min(IC, Math.max(zC, cC)),
                                "aria-label": FC,
                                onChange: CC => {
                                  gC(Number(CC.target.value))
                                }
                              })]
                            })
                          }

                          function Pc(CC) {
                            let {
                              opts: FC,
                              onChange: zC
                            } = CC;
                            const IC = FC.colorGradients;
                            if (!Cw(IC)) return (0, NC.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, NC.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, NC.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, NC.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: IC.map(((CC, FC) => (0, NC.jsx)("input", {
                                  type: "color",
                                  value: (0, fc.d)(CC.color),
                                  "aria-label": `Colour ${FC+1}`,
                                  onChange: CC => {
                                    const wC = [...IC];
                                    wC[FC] = {
                                      color: (0, fc.c)(CC.target.value)
                                    }, zC(wC)
                                  }
                                }, FC)))
                              })]
                            });
                            const wC = (CC, FC) => {
                              const wC = [...IC];
                              wC[CC] = FC, zC(wC)
                            };
                            return (0, NC.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, NC.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, NC.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, NC.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), IC.map(((CC, FC) => {
                                var zC;
                                const IC = null !== (zC = CC.maxColor) && void 0 !== zC ? zC : CC.minColor;
                                return (0, NC.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, NC.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * CC.timeFraction), "%"]
                                  }), (0, NC.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,fc.d)(CC.minColor)}, ${(0,fc.d)(IC)})`
                                    }
                                  }), (0, NC.jsx)("input", {
                                    type: "color",
                                    value: (0, fc.d)(CC.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*CC.timeFraction)}%`,
                                    onChange: zC => {
                                      wC(FC, {
                                        ...CC,
                                        minColor: [...(0, fc.c)(zC.target.value), CC.minColor[3]]
                                      })
                                    }
                                  }), (0, NC.jsx)("input", {
                                    type: "color",
                                    value: (0, fc.d)(IC),
                                    "aria-label": `Maximum colour at ${Math.round(100*CC.timeFraction)}%`,
                                    onChange: zC => {
                                      wC(FC, {
                                        ...CC,
                                        maxColor: [...(0, fc.c)(zC.target.value), IC[3]]
                                      })
                                    }
                                  })]
                                }, FC)
                              }))]
                            })
                          }
                          const Wc = [-.5, -.5, -.5],
                            Vc = [.5, .5, .5],
                            ac = [0, 1, 2, 3, 4, 5, 6, 7].map((CC => [1 & CC ? Vc[0] : Wc[0], 2 & CC ? Vc[1] : Wc[1], 4 & CC ? Vc[2] : Wc[2]]));class Hc {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(CC, FC, zC, IC) {
                              const wC = Math.round(31 * FC),
                                cC = Math.round(31 * zC),
                                gC = Math.round(31 * IC),
                                yC = `${wC}|${cC}|${gC}`;
                              let kC = this.tints.get(CC);
                              (!kC || kC.size > 2e3) && (kC = new Map, this.tints.set(CC, kC));
                              let GC = kC.get(yC);
                              if (GC) return GC;
                              GC = document.createElement("canvas"), GC.width = CC.naturalWidth || 16, GC.height = CC.naturalHeight || 16;
                              const vC = GC.getContext("2d");
                              return vC ? (vC.imageSmoothingEnabled = !1, vC.drawImage(CC, 0, 0, GC.width, GC.height), vC.globalCompositeOperation = "multiply", vC.fillStyle = `rgb(${wC/31*255}, ${cC/31*255}, ${gC/31*255})`, vC.fillRect(0, 0, GC.width, GC.height), vC.globalCompositeOperation = "destination-in", vC.drawImage(CC, 0, 0, GC.width, GC.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), kC.set(yC, GC), GC
                            }
                          }

                          function Rc(CC, FC, zC, IC) {
                            const wC = 3.2 * IC,
                              cC = .44 * Math.min(CC, FC) * wC / IC,
                              gC = Math.cos(zC),
                              yC = Math.sin(zC),
                              kC = Math.cos(.42),
                              GC = Math.sin(.42);
                            return (zC, IC, vC) => {
                              const pC = zC * yC + vC * gC,
                                nC = wC - (IC * GC + pC * kC);
                              if (nC < .05) return null;
                              const MC = cC / nC;
                              return {
                                x: CC / 2 + (zC * gC - vC * yC) * MC,
                                y: FC / 2 - (IC * kC - pC * GC) * MC,
                                scale: MC,
                                depth: nC
                              }
                            }
                          }

                          function Oc(CC, FC, zC, IC, wC) {
                            const cC = CC.createLinearGradient(0, 0, 0, zC);
                            cC.addColorStop(0, "#23262d"), cC.addColorStop(1, "#16181c"), CC.globalCompositeOperation = "source-over", CC.globalAlpha = 1, CC.fillStyle = cC, CC.fillRect(0, 0, FC, zC);
                            const gC = (FC, zC) => {
                                const wC = IC(FC[0], FC[1], FC[2]),
                                  cC = IC(zC[0], zC[1], zC[2]);
                                wC && cC && (CC.beginPath(), CC.moveTo(wC.x, wC.y), CC.lineTo(cC.x, cC.y), CC.stroke())
                              },
                              yC = Math.ceil(wC) + 1,
                              kC = Wc[1];
                            CC.lineWidth = 1, CC.strokeStyle = "rgba(255, 255, 255, 0.07)";
                            for (let GC = -yC; GC <= yC; GC++) gC([GC + .5, kC, .5 - yC], [GC + .5, kC, yC + .5]), gC([.5 - yC, kC, GC + .5], [yC + .5, kC, GC + .5]);
                            CC.strokeStyle = "rgba(255, 255, 255, 0.28)", CC.setLineDash([4, 4]);
                            for (const GC of ac)
                              for (const CC of ac) {
                                const FC = [0, 1, 2].filter((FC => GC[FC] !== CC[FC]));
                                1 === FC.length && GC[FC[0]] < CC[FC[0]] && gC(GC, CC)
                              }
                            CC.setLineDash([])
                          }

                          function bc(CC) {
                            let {
                              opts: FC,
                              textureUrl: zC,
                              burst: wC,
                              paused: cC
                            } = CC;
                            const gC = (0, IC.useRef)(null),
                              yC = (0, IC.useRef)(FC);
                            yC.current = FC;
                            const kC = (0, IC.useRef)(cC);
                            kC.current = cC;
                            const GC = (0, IC.useRef)(null),
                              vC = (0, IC.useRef)(null),
                              pC = (0, IC.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * kw(FC)))), [FC]),
                              nC = (0, IC.useRef)(pC);
                            return nC.current = pC, (0, IC.useEffect)((() => {
                              if (GC.current = null, !zC) return;
                              const CC = new Image;
                              let FC = !1;
                              return CC.onload = () => {
                                FC || (GC.current = CC)
                              }, CC.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${zC}`)
                              }, CC.src = zC, () => {
                                FC = !0
                              }
                            }), [zC]), (0, IC.useEffect)((() => {
                              var CC;
                              null === (CC = vC.current) || void 0 === CC || CC.call(vC)
                            }), [FC, wC]), (0, IC.useEffect)((() => {
                              const CC = gC.current,
                                FC = null === CC || void 0 === CC ? void 0 : CC.getContext("2d");
                              if (!CC || !FC) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const zC = new Hc;
                              let IC = [],
                                wC = 0,
                                cC = -.7,
                                pC = nC.current,
                                MC = performance.now(),
                                NC = 0,
                                iC = !0,
                                tC = null;
                              const JC = () => {
                                const CC = yC.current,
                                  FC = Math.min(400, Math.max(0, Math.ceil(CC.manualEmitCount)));
                                IC = [];
                                for (let zC = 0; zC < FC; zC++) IC.push(zw(CC, Wc, Vc, Math.random));
                                wC = 0
                              };
                              vC.current = JC, JC();
                              const fC = gC => {
                                NC = requestAnimationFrame(fC);
                                const vC = Math.min(.05, (gC - MC) / 1e3);
                                if (MC = gC, !iC) return;
                                const UC = window.devicePixelRatio || 1,
                                  SC = Math.round(CC.clientWidth * UC),
                                  PC = Math.round(CC.clientHeight * UC);
                                if (0 === SC || 0 === PC) return;
                                CC.width === SC && CC.height === PC || (CC.width = SC, CC.height = PC);
                                const WC = yC.current;
                                null === tC && (cC += .18 * vC), pC += (nC.current - pC) * Math.min(1, 4 * vC);
                                const VC = .6 * vC;
                                IC = IC.filter((CC => yw(CC, WC.gravity, VC))), 0 !== IC.length || kC.current || (wC += vC, wC > .6 && JC());
                                const aC = Rc(SC, PC, cC, pC);
                                Oc(FC, SC, PC, aC, pC);
                                const HC = GC.current,
                                  RC = IC.map((CC => ({
                                    particle: CC,
                                    at: aC(CC.pos[0], CC.pos[1], CC.pos[2])
                                  }))).filter((CC => null !== CC.at)).sort(((CC, FC) => FC.at.depth - CC.at.depth));
                                FC.imageSmoothingEnabled = !1;
                                for (const CC of Gw(WC.blendMode)) {
                                  FC.globalCompositeOperation = CC.operation;
                                  for (const {
                                      particle: IC,
                                      at: wC
                                    }
                                    of RC) {
                                    const [cC, gC, yC, kC] = ww(IC), GC = Math.max(1, IC.size * wC.scale);
                                    FC.globalAlpha = CC.usesAlpha ? Math.min(1, Math.max(0, kC)) : 1, HC ? FC.drawImage(zC.get(HC, cC, gC, yC), wC.x - GC / 2, wC.y - GC / 2, GC, GC) : (FC.fillStyle = `rgb(${255*cC}, ${255*gC}, ${255*yC})`, FC.fillRect(wC.x - GC / 2, wC.y - GC / 2, GC, GC))
                                  }
                                }
                                FC.globalCompositeOperation = "source-over", FC.globalAlpha = 1
                              };
                              NC = requestAnimationFrame(fC);
                              const UC = new IntersectionObserver((CC => {
                                let [FC] = CC;
                                iC = FC.isIntersecting
                              }));
                              UC.observe(CC);
                              const SC = FC => {
                                  tC = FC.clientX, CC.setPointerCapture(FC.pointerId)
                                },
                                PC = CC => {
                                  null !== tC && (cC += .01 * (CC.clientX - tC), tC = CC.clientX)
                                },
                                WC = () => {
                                  tC = null
                                };
                              return CC.addEventListener("pointerdown", SC), CC.addEventListener("pointermove", PC), CC.addEventListener("pointerup", WC), CC.addEventListener("pointercancel", WC), () => {
                                cancelAnimationFrame(NC), UC.disconnect(), vC.current = null, CC.removeEventListener("pointerdown", SC), CC.removeEventListener("pointermove", PC), CC.removeEventListener("pointerup", WC), CC.removeEventListener("pointercancel", WC)
                              }
                            }), []), (0, NC.jsx)("canvas", {
                              ref: gC,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${FC.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const xc = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Zc = [{
                              mode: KI.e.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: KI.e.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: KI.e.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: KI.e.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: KI.e.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Ec = (0, IC.forwardRef)((function(CC, FC) {
                              var zC, wC;
                              let {
                                textures: gC
                              } = CC;
                              const yC = (0, Dw.d)(),
                                kC = (0, IC.useRef)(null),
                                [GC, vC] = (0, IC.useState)(rI),
                                [pC, nC] = (0, IC.useState)("example"),
                                [MC, iC] = (0, IC.useState)(0),
                                [JC, fC] = (0, IC.useState)(!1),
                                SC = CC => {
                                  const FC = "example" === CC ? rI : YI(CC);
                                  FC && (vC(FC), nC(CC))
                                };
                              (0, IC.useImperativeHandle)(FC, (() => ({
                                preview: CC => {
                                  var FC;
                                  SC(CC), null === (FC = kC.current) || void 0 === FC || FC.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const PC = CC => {
                                  vC({
                                    ...GC,
                                    ...CC
                                  }), nC(null)
                                },
                                WC = iw(GC, null === pC || "example" === pC ? null : pC),
                                VC = gC.includes(GC.texture) ? gC : [...gC, GC.texture];
                              return (0, NC.jsxs)("section", {
                                ref: kC,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, NC.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, NC.jsxs)("div", {
                                    children: [(0, NC.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, NC.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, NC.jsx)(UC, {
                                    text: WC,
                                    label: "Copy code"
                                  })]
                                }), (0, NC.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, NC.jsx)("button", {
                                    type: "button",
                                    className: cC()("DocsVariantChip", {
                                      Active: "example" === pC
                                    }),
                                    onClick: () => {
                                      SC("example")
                                    },
                                    children: "Example"
                                  }), xc.filter((CC => null !== YI(CC))).map((CC => (0, NC.jsx)("button", {
                                    type: "button",
                                    className: cC()("DocsVariantChip", {
                                      Active: pC === CC
                                    }),
                                    onClick: () => {
                                      SC(CC)
                                    },
                                    children: CC
                                  }, CC))), (0, NC.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== pC && void 0 !== pC ? pC : "custom",
                                    "aria-label": "Preset",
                                    onChange: CC => {
                                      SC(CC.target.value)
                                    },
                                    children: [(0, NC.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === pC && (0, NC.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), jI.e.map((CC => (0, NC.jsx)("option", {
                                      value: CC,
                                      children: CC
                                    }, CC)))]
                                  })]
                                }), (0, NC.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, NC.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, NC.jsx)(bc, {
                                      opts: GC,
                                      textureUrl: null !== (zC = null === yC || void 0 === yC ? void 0 : yC.getParticleTextureUrl(GC.texture)) && void 0 !== zC ? zC : null,
                                      burst: MC,
                                      paused: JC
                                    }), (0, NC.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, NC.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          iC(MC + 1)
                                        },
                                        children: [(0, NC.jsx)(tC, {
                                          name: "replay"
                                        }), (0, NC.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, NC.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": JC,
                                        onClick: () => {
                                          fC(!JC)
                                        },
                                        children: [(0, NC.jsx)(tC, {
                                          name: JC ? "play" : "pause"
                                        }), (0, NC.jsx)("span", {
                                          children: JC ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, NC.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, NC.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, NC.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, NC.jsx)("span", {
                                          children: "Texture"
                                        }), (0, NC.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: GC.texture
                                        })]
                                      }), (0, NC.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: VC.map((CC => {
                                          var FC;
                                          const zC = null !== (FC = null === yC || void 0 === yC ? void 0 : yC.getParticleTextureUrl(CC)) && void 0 !== FC ? FC : null;
                                          return (0, NC.jsx)("button", {
                                            type: "button",
                                            className: cC()("DocsParticleTexture", {
                                              Active: GC.texture === CC
                                            }),
                                            title: CC,
                                            "aria-label": CC,
                                            "aria-pressed": GC.texture === CC,
                                            onClick: () => {
                                              PC({
                                                texture: CC
                                              })
                                            },
                                            children: zC ? (0, NC.jsx)("img", {
                                              src: zC,
                                              alt: ""
                                            }) : (0, NC.jsx)(tC, {
                                              name: "image"
                                            })
                                          }, CC)
                                        }))
                                      })]
                                    }), (0, NC.jsx)(Sc, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: GC.manualEmitCount,
                                      onChange: CC => {
                                        PC({
                                          manualEmitCount: CC
                                        })
                                      }
                                    }), (0, NC.jsx)(Uc, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: GC.minLifeTime,
                                      high: GC.maxLifeTime,
                                      onChange: (CC, FC) => {
                                        PC({
                                          minLifeTime: CC,
                                          maxLifeTime: FC
                                        })
                                      }
                                    }), (0, NC.jsx)(Uc, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: GC.minEmitPower,
                                      high: GC.maxEmitPower,
                                      onChange: (CC, FC) => {
                                        PC({
                                          minEmitPower: CC,
                                          maxEmitPower: FC
                                        })
                                      }
                                    }), (0, NC.jsx)(Uc, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: GC.minSize,
                                      high: GC.maxSize,
                                      onChange: (CC, FC) => {
                                        PC({
                                          minSize: CC,
                                          maxSize: FC
                                        })
                                      }
                                    }), (0, NC.jsx)(Sc, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (wC = GC.gravity[1]) && void 0 !== wC ? wC : 0,
                                      onChange: CC => {
                                        var FC, zC;
                                        PC({
                                          gravity: [null !== (FC = GC.gravity[0]) && void 0 !== FC ? FC : 0, CC, null !== (zC = GC.gravity[2]) && void 0 !== zC ? zC : 0]
                                        })
                                      }
                                    }), (0, NC.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, NC.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, NC.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, NC.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: GC.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: CC => {
                                          PC({
                                            blendMode: Number(CC.target.value)
                                          })
                                        },
                                        children: Zc.map((CC => {
                                          let {
                                            mode: FC,
                                            label: zC
                                          } = CC;
                                          return (0, NC.jsx)("option", {
                                            value: FC,
                                            children: zC
                                          }, FC)
                                        }))
                                      })]
                                    }), (0, NC.jsx)(Pc, {
                                      opts: GC,
                                      onChange: CC => {
                                        PC({
                                          colorGradients: CC
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, NC.jsx)(QC, {
                                  code: WC,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Qc = zC(8752),
                            Dc = zC(2715);

                          function uc(CC, FC) {
                            return CC ? Qc.b.includes(FC) ? CC.getIngameIconUrl(FC) : CC.getItemIconUrl(FC) : null
                          }

                          function qc(CC) {
                            var FC, zC, IC;
                            let {
                              part: wC,
                              assets: gC
                            } = CC;
                            const yC = uc(gC, wC.icon),
                              kC = null !== (FC = null === (zC = wC.style) || void 0 === zC ? void 0 : zC.fontSize) && void 0 !== FC ? FC : "1.8em",
                              GC = (0, Bz.xc)(wC.style);
                            return (0, NC.jsxs)("span", {
                              className: cC()("DocsBloxdTextIcon", {
                                Missing: !yC
                              }),
                              style: {
                                width: kC,
                                height: kC,
                                opacity: null === (IC = wC.style) || void 0 === IC ? void 0 : IC.opacity
                              },
                              title: yC ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [yC && GC && (0, NC.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: GC,
                                  maskImage: `url("${yC}")`,
                                  WebkitMaskImage: `url("${yC}")`
                                }
                              }), yC ? (0, NC.jsx)("img", {
                                src: yC,
                                alt: "",
                                className: cC()({
                                  Tinted: GC
                                })
                              }) : (0, NC.jsx)(tC, {
                                name: "image"
                              })]
                            })
                          }

                          function dc(CC) {
                            let {
                              parts: FC,
                              className: zC
                            } = CC;
                            const IC = (0, Dw.d)(),
                              wC = [];
                            let gC = [];
                            const yC = CC => {
                              gC.length > 0 && (wC.push((0, NC.jsx)(Dc.d, {
                                text: gC
                              }, `run-${CC}`)), gC = [])
                            };
                            return FC.forEach(((CC, FC) => {
                              "icon" !== ez(CC) || mz(CC.icon) ? gC.push(CC) : (yC(FC), wC.push((0, NC.jsx)(qc, {
                                part: CC,
                                assets: IC
                              }, `icon-${FC}`)))
                            })), yC(FC.length), (0, NC.jsx)("div", {
                              className: cC()("DocsStyledTextPreview", zC),
                              children: wC
                            })
                          }
                          var hc = zC(1670);
                          const Tc = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Bc = null;

                          function Xc(CC) {
                            if (Bc ??= document.createElement("canvas").getContext("2d"), !Bc) return "#000000";
                            Bc.fillStyle = "#000000", Bc.fillStyle = CC;
                            const FC = Bc.fillStyle;
                            return FC.startsWith("#") ? FC : "#000000"
                          }

                          function mc(CC) {
                            let {
                              value: FC,
                              label: zC,
                              onChange: IC
                            } = CC;
                            return (0, NC.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, NC.jsx)("input", {
                                type: "color",
                                value: Xc(FC),
                                "aria-label": `${zC} picker`,
                                onChange: CC => {
                                  IC(CC.target.value)
                                }
                              }), (0, NC.jsx)("input", {
                                type: "text",
                                value: FC,
                                placeholder: "#ffb914 or gold",
                                "aria-label": zC,
                                spellCheck: !1,
                                onChange: CC => {
                                  IC(CC.target.value)
                                }
                              })]
                            })
                          }

                          function Lc(CC) {
                            let {
                              value: FC,
                              fontAwesomeIcons: zC,
                              onChange: wC
                            } = CC;
                            const gC = (0, Dw.d)(),
                              [yC, kC] = (0, IC.useState)(mz(FC) ? "fontAwesome" : "bloxd"),
                              [GC, vC] = (0, IC.useState)(""),
                              pC = GC.trim().toLowerCase(),
                              nC = "bloxd" === yC ? Qc.b : zC,
                              MC = pC ? nC.filter((CC => CC.toLowerCase().includes(pC))) : nC;
                            return (0, NC.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, NC.jsx)("input", {
                                type: "text",
                                value: FC,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: CC => {
                                  wC(CC.target.value)
                                }
                              }), (0, NC.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, NC.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((CC => (0, NC.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": yC === CC,
                                    className: cC()("DocsVariantChip", {
                                      Active: yC === CC
                                    }),
                                    onClick: () => {
                                      kC(CC)
                                    },
                                    children: "bloxd" === CC ? `Bloxd icons (${Qc.b.length})` : `Font Awesome (${zC.length})`
                                  }, CC))), (0, NC.jsx)("input", {
                                    type: "search",
                                    value: GC,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: CC => {
                                      vC(CC.target.value)
                                    }
                                  })
                                ]
                              }), (0, NC.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [MC.map((CC => {
                                  const zC = "bloxd" === yC ? uc(gC, CC) : null;
                                  return (0, NC.jsx)("button", {
                                    type: "button",
                                    title: CC,
                                    "aria-label": CC,
                                    "aria-pressed": CC === FC,
                                    className: cC()("DocsIconPickerOption", {
                                      Active: CC === FC
                                    }),
                                    onClick: () => {
                                      wC(CC)
                                    },
                                    children: "fontAwesome" === yC ? (0, NC.jsx)(OI.d, {
                                      name: CC
                                    }) : zC ? (0, NC.jsx)("img", {
                                      src: zC,
                                      alt: ""
                                    }) : (0, NC.jsx)(tC, {
                                      name: "image"
                                    })
                                  }, CC)
                                })), 0 === MC.length && (0, NC.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", GC, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function lc(CC) {
                            let {
                              property: FC,
                              value: zC,
                              fontAwesomeIcons: IC,
                              onChange: wC
                            } = CC;
                            const {
                              field: cC,
                              label: gC
                            } = FC, yC = CC => "" !== CC || FC.isRequired ? CC : void 0;
                            switch (cC.kind) {
                              case "text":
                                return cC.multiline ? (0, NC.jsx)("textarea", {
                                  value: String(null !== zC && void 0 !== zC ? zC : ""),
                                  rows: 2,
                                  "aria-label": gC,
                                  onChange: CC => {
                                    wC(CC.target.value)
                                  }
                                }) : (0, NC.jsx)("input", {
                                  type: "text",
                                  value: String(null !== zC && void 0 !== zC ? zC : ""),
                                  "aria-label": gC,
                                  onChange: CC => {
                                    wC(yC(CC.target.value))
                                  }
                                });
                              case "size":
                                return (0, NC.jsx)("input", {
                                  type: "text",
                                  value: String(null !== zC && void 0 !== zC ? zC : ""),
                                  placeholder: FC.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": gC,
                                  spellCheck: !1,
                                  onChange: CC => {
                                    wC(yC(CC.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, NC.jsx)(mc, {
                                  value: String(null !== zC && void 0 !== zC ? zC : ""),
                                  label: gC,
                                  onChange: CC => {
                                    wC(yC(CC))
                                  }
                                });
                              case "colours": {
                                const CC = Array.isArray(zC) ? zC : [],
                                  FC = CC => {
                                    wC(CC.length > 0 ? CC : void 0)
                                  };
                                return (0, NC.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [CC.map(((zC, IC) => (0, NC.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, NC.jsx)(mc, {
                                      value: zC,
                                      label: `${gC} ${IC+1}`,
                                      onChange: zC => {
                                        FC(CC.map(((CC, FC) => FC === IC ? zC : CC)))
                                      }
                                    }), (0, NC.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${IC+1}`,
                                      onClick: () => {
                                        FC(CC.filter(((CC, FC) => FC !== IC)))
                                      },
                                      children: (0, NC.jsx)(tC, {
                                        name: "cross"
                                      })
                                    })]
                                  }, IC))), (0, NC.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var zC;
                                      FC([...CC, null !== (zC = CC.at(-1)) && void 0 !== zC ? zC : "#ffffff"])
                                    },
                                    children: [(0, NC.jsx)(tC, {
                                      name: "plus"
                                    }), 0 === CC.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var kC;
                                const CC = "number" === typeof zC ? zC : Number(null !== (kC = FC.defaultText) && void 0 !== kC ? kC : 0);
                                return (0, NC.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, NC.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: CC,
                                    "aria-label": gC,
                                    onChange: CC => {
                                      wC(Number(CC.target.value))
                                    }
                                  }), (0, NC.jsx)("output", {
                                    children: CC.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, NC.jsxs)("select", {
                                  value: String(null !== zC && void 0 !== zC ? zC : ""),
                                  "aria-label": gC,
                                  onChange: CC => {
                                    wC(yC(CC.target.value))
                                  },
                                  children: [!FC.isRequired && (0, NC.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", FC.defaultText, ")"]
                                  }), cC.options.map((CC => (0, NC.jsx)("option", {
                                    value: CC,
                                    children: CC
                                  }, CC)))]
                                });
                              case "icon":
                                return (0, NC.jsx)(Lc, {
                                  value: String(null !== zC && void 0 !== zC ? zC : ""),
                                  fontAwesomeIcons: IC,
                                  onChange: wC
                                })
                            }
                          }

                          function ec(CC, FC) {
                            const zC = Array.from(CC.querySelectorAll(pz.c)),
                              IC = zC[0],
                              wC = zC.at(-1);
                            if (!IC || !wC) return;
                            const cC = document.activeElement;
                            !FC.shiftKey || cC !== IC && cC !== CC ? FC.shiftKey || cC !== wC || (FC.preventDefault(), IC.focus()) : (FC.preventDefault(), wC.focus())
                          }

                          function sc(CC) {
                            let FC;
                            try {
                              FC = JSON.parse(CC)
                            } catch (zC) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${zC.message}`
                              }
                            }
                            return yI(FC) ? {
                              part: FC,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function jc(CC) {
                            let {
                              parts: FC,
                              index: zC,
                              fontAwesomeIcons: wC,
                              onChange: cC,
                              kE: gC,
                              onClose: yC
                            } = CC;
                            const kC = (0, IC.useContext)(iz),
                              vC = (0, IC.useRef)(null),
                              pC = FC[zC],
                              nC = ez(pC),
                              [MC, iC] = (0, IC.useState)((() => JSON.stringify(pC, null, 2))),
                              JC = (0, IC.useMemo)((() => "other" === nC ? sc(MC).error : null), [nC, MC]);
                            (0, IC.useEffect)((() => {
                              var CC;
                              null === (CC = vC.current) || void 0 === CC || CC.focus()
                            }), []);
                            const fC = (0, NC.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: CC => {
                                CC.target === CC.currentTarget && yC()
                              },
                              children: (0, NC.jsxs)("div", {
                                ref: vC,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${zC+1}: ${Lz[nC]}`,
                                tabIndex: -1,
                                onKeyDown: CC => {
                                  (0, hc.g)(CC.nativeEvent) || ("Escape" === CC.key ? (CC.stopPropagation(), yC()) : "Tab" === CC.key && vC.current && ec(vC.current, CC))
                                },
                                children: [(0, NC.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, NC.jsxs)("div", {
                                    children: [(0, NC.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", zC + 1]
                                    }), (0, NC.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Lz[nC]
                                    })]
                                  }), (0, NC.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: yC,
                                    children: (0, NC.jsx)(tC, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, NC.jsx)(dc, {
                                  parts: FC,
                                  className: "DocsTextDialogPreview"
                                }), (0, NC.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === nC ? (0, NC.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, NC.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, NC.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: MC,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: CC => {
                                        iC(CC.target.value);
                                        const FC = sc(CC.target.value);
                                        null !== FC.part && cC(FC.part)
                                      }
                                    }), JC && (0, NC.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: JC
                                    })]
                                  }) : jz[nC].map((CC => {
                                    const FC = Yz(pC, CC.path),
                                      zC = CC.isRequired ? JSON.stringify(oz(pC, CC.path)) === JSON.stringify(pC) : void 0 === FC;
                                    return (0, NC.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, NC.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, NC.jsx)("span", {
                                          children: CC.label
                                        }), (0, NC.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: zC,
                                          "aria-label": `Reset ${CC.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            cC(oz(pC, CC.path))
                                          },
                                          children: [(0, NC.jsx)(tC, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, NC.jsx)(lc, {
                                        property: CC,
                                        value: FC,
                                        fontAwesomeIcons: wC,
                                        onChange: FC => {
                                          cC(Az(pC, CC.path, FC))
                                        }
                                      }), !CC.isRequired && (0, NC.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", CC.defaultText]
                                      })]
                                    }, CC.path.join("."))
                                  }))
                                }), (0, NC.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, NC.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: gC,
                                    children: [(0, NC.jsx)(tC, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, NC.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: yC,
                                    children: "Done"
                                  })]
                                }), (0, NC.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Tc.map((CC => (0, NC.jsx)("option", {
                                    value: CC
                                  }, CC)))
                                })]
                              })
                            });
                            return kC ? (0, GC.createPortal)(fC, kC) : fC
                          }
                          const Kc = [{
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
                            Yc = Object.keys(lz);

                          function rc(CC) {
                            let {
                              fontAwesomeIcons: FC
                            } = CC;
                            const [zC, wC] = (0, IC.useState)(Kc[0].parts), [gC, yC] = (0, IC.useState)((() => II(Kc[0].parts))), [kC, GC] = (0, IC.useState)(null), [vC, pC] = (0, IC.useState)(!1), [nC, MC] = (0, IC.useState)(null), [iC, JC] = (0, IC.useState)(!1), [fC, UC] = (0, IC.useState)(null), SC = (0, IC.useRef)(null), PC = II(zC);
                            (0, IC.useLayoutEffect)((() => {
                              var CC;
                              if (!fC) return;
                              const FC = CC => {
                                  var FC;
                                  return null === (FC = SC.current) || void 0 === FC ? void 0 : FC.querySelector(`[data-focus-key="${CC}"]`)
                                },
                                zC = FC(fC.key);
                              null === (CC = zC && !zC.disabled ? zC : FC(fC.fallback)) || void 0 === CC || CC.focus(), UC(null)
                            }), [fC]);
                            const WC = CC => {
                                wC(CC), yC(II(CC)), GC(null)
                              },
                              VC = (CC, FC) => {
                                WC(zC.map(((zC, IC) => IC === CC ? FC : zC)))
                              },
                              aC = CC => {
                                WC(zC.filter(((FC, zC) => zC !== CC))), UC({
                                  key: `edit-${Math.min(CC,zC.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              HC = (CC, FC) => {
                                const IC = [...zC],
                                  [wC] = IC.splice(CC, 1);
                                IC.splice(CC + FC, 0, wC), WC(IC);
                                UC({
                                  key: `${FC<0?"up":"down"}-${CC+FC}`,
                                  fallback: `edit-${CC+FC}`
                                })
                              },
                              RC = CC => {
                                WC([...zC, lz[CC]]), JC(!1), MC(zC.length)
                              };
                            return (0, NC.jsxs)("section", {
                              ref: SC,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, NC.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, NC.jsxs)("div", {
                                  children: [(0, NC.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, NC.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, NC.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Kc.map((CC => (0, NC.jsx)("button", {
                                  type: "button",
                                  className: cC()("DocsVariantChip", {
                                    Active: PC === II(CC.parts)
                                  }),
                                  onClick: () => {
                                    WC(CC.parts)
                                  },
                                  children: CC.label
                                }, CC.label)))
                              }), (0, NC.jsx)(dc, {
                                parts: zC,
                                className: "DocsTextEditorPreview"
                              }), (0, NC.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, NC.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, NC.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, NC.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [zC.map(((CC, FC) => {
                                      const IC = ez(CC);
                                      return (0, NC.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, NC.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${FC}`,
                                          "aria-label": `Edit part ${FC+1}, ${Lz[IC]}`,
                                          onClick: () => {
                                            MC(FC)
                                          },
                                          children: [(0, NC.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Lz[IC]
                                          }), (0, NC.jsx)(dc, {
                                            parts: [CC],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== IC && (0, NC.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: CI(CC)
                                          })]
                                        }), (0, NC.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, NC.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${FC+1} up`,
                                            "data-focus-key": `up-${FC}`,
                                            disabled: 0 === FC,
                                            onClick: () => {
                                              HC(FC, -1)
                                            },
                                            children: (0, NC.jsx)(tC, {
                                              name: "chevron-up"
                                            })
                                          }), (0, NC.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${FC+1} down`,
                                            "data-focus-key": `down-${FC}`,
                                            disabled: FC === zC.length - 1,
                                            onClick: () => {
                                              HC(FC, 1)
                                            },
                                            children: (0, NC.jsx)(tC, {
                                              name: "chevron-down"
                                            })
                                          }), (0, NC.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${FC+1}`,
                                            onClick: () => {
                                              aC(FC)
                                            },
                                            children: (0, NC.jsx)(tC, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, FC)
                                    })), 0 === zC.length && (0, NC.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, NC.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: CC => {
                                      "Escape" === CC.key && iC && (CC.stopPropagation(), JC(!1), UC({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, NC.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": iC,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        JC(!iC)
                                      },
                                      children: [(0, NC.jsx)(tC, {
                                        name: "plus"
                                      }), "Add a part", (0, NC.jsx)(tC, {
                                        name: iC ? "chevron-up" : "chevron-down"
                                      })]
                                    }), iC && (0, NC.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Yc.map((CC => (0, NC.jsx)("li", {
                                        children: (0, NC.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            RC(CC)
                                          },
                                          children: Lz[CC]
                                        })
                                      }, CC)))
                                    })]
                                  })]
                                }), (0, NC.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, NC.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, NC.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": vC,
                                      onClick: () => {
                                        pC(!vC)
                                      },
                                      children: [(0, NC.jsx)(tC, {
                                        name: vC ? "check" : "pencil"
                                      }), vC ? "Done" : "Edit"]
                                    })]
                                  }), vC ? (0, NC.jsxs)(NC.Fragment, {
                                    children: [(0, NC.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: gC,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: CC => {
                                        yC(CC.target.value);
                                        const FC = kI(CC.target.value);
                                        GC(FC.error), FC.parts && wC(FC.parts)
                                      }
                                    }), kC && (0, NC.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: kC
                                    })]
                                  }) : (0, NC.jsx)(QC, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${PC})`
                                  })]
                                })]
                              }), null !== nC && nC < zC.length && (0, NC.jsx)(jc, {
                                parts: zC,
                                index: nC,
                                fontAwesomeIcons: FC,
                                onChange: CC => {
                                  VC(nC, CC)
                                },
                                kE: () => {
                                  aC(nC), MC(null)
                                },
                                onClose: () => {
                                  MC(null), UC({
                                    key: `edit-${nC}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Ac = zC(8778),
                            oc = zC(8761),
                            Cg = zC(8774),
                            Fg = zC(8783),
                            zg = zC(7639);
                          const Ig = 40,
                            wg = 800,
                            cg = 150,
                            gg = 8e3,
                            yg = 2e3;

                          function kg(CC, FC) {
                            return 12 * Math.log2(FC / CC)
                          }

                          function Gg(CC, FC) {
                            return Math.round(CC * 2 ** (FC / 12) * 10) / 10
                          }

                          function vg(CC) {
                            return `${CC} ms`
                          }

                          function pg(CC) {
                            return `${CC} st`
                          }
                          const ng = [{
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

                          function Mg(CC) {
                            let {
                              synth: FC,
                              onChange: zC
                            } = CC;
                            const IC = (0, Ac.m)(FC);
                            return (0, NC.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, NC.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, NC.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, NC.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, NC.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, NC.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, NC.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Ac.f.map((CC => (0, NC.jsx)("button", {
                                      type: "button",
                                      className: cC()("DocsVariantChip", {
                                        Active: FC.waveform === CC
                                      }),
                                      "aria-pressed": FC.waveform === CC,
                                      onClick: () => {
                                        zC({
                                          waveform: CC
                                        })
                                      },
                                      children: CC
                                    }, CC)))
                                  })]
                                }), (0, NC.jsx)(Sc, {
                                  label: "Pitch",
                                  min: 0,
                                  max: kg(Ig, wg),
                                  step: .1,
                                  value: kg(Ig, FC.pitchHz),
                                  format: () => `${FC.pitchHz} Hz`,
                                  onChange: CC => {
                                    zC({
                                      pitchHz: Gg(Ig, CC)
                                    })
                                  }
                                }), (0, NC.jsx)(Sc, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: FC.syllableMs,
                                  format: vg,
                                  onChange: CC => {
                                    zC({
                                      syllableMs: CC
                                    })
                                  }
                                }), (0, NC.jsx)(Sc, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: FC.volume,
                                  onChange: CC => {
                                    zC({
                                      volume: CC
                                    })
                                  }
                                })]
                              }), (0, NC.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, NC.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, NC.jsx)(Sc, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: FC.durationMs,
                                  format: vg,
                                  onChange: CC => {
                                    zC({
                                      durationMs: CC
                                    })
                                  }
                                }), (0, NC.jsx)(Sc, {
                                  label: "Fade in",
                                  min: 0,
                                  max: IC.durationMs,
                                  step: 1,
                                  value: IC.attackMs,
                                  format: vg,
                                  onChange: CC => {
                                    zC({
                                      attackMs: CC
                                    })
                                  }
                                }), (0, NC.jsx)(Sc, {
                                  label: "Fade out",
                                  min: 0,
                                  max: IC.durationMs - IC.attackMs,
                                  step: 1,
                                  value: IC.releaseMs,
                                  format: vg,
                                  onChange: CC => {
                                    zC({
                                      releaseMs: CC
                                    })
                                  }
                                }), (0, NC.jsx)(Sc, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: FC.glideSemitones,
                                  format: pg,
                                  onChange: CC => {
                                    zC({
                                      glideSemitones: CC
                                    })
                                  }
                                }), (0, NC.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, NC.jsx)(zg.c, {
                                    checked: null !== FC.lowpassHz,
                                    onChange: CC => {
                                      zC({
                                        lowpassHz: CC.target.checked ? yg : null
                                      })
                                    }
                                  }), (0, NC.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== FC.lowpassHz && (0, NC.jsx)(Sc, {
                                  label: "Filter",
                                  min: 0,
                                  max: kg(cg, gg),
                                  step: .1,
                                  value: kg(cg, FC.lowpassHz),
                                  format: () => `${FC.lowpassHz} Hz`,
                                  onChange: CC => {
                                    zC({
                                      lowpassHz: Gg(cg, CC)
                                    })
                                  }
                                })]
                              }), (0, NC.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, NC.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), ng.map((CC => {
                                  let {
                                    key: IC,
                                    label: wC,
                                    max: cC
                                  } = CC;
                                  return (0, NC.jsx)(Sc, {
                                    label: wC,
                                    min: 0,
                                    max: cC,
                                    step: .1,
                                    value: FC.intonation[IC],
                                    format: pg,
                                    onChange: CC => {
                                      zC({
                                        intonation: {
                                          ...FC.intonation,
                                          [IC]: CC
                                        }
                                      })
                                    }
                                  }, IC)
                                }))]
                              })]
                            })
                          }
                          const Ng = Object.keys(Ac.j),
                            ig = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function tg(CC) {
                            var FC;
                            const zC = JSON.stringify((0, Ac.m)(CC));
                            return null !== (FC = Ng.find((CC => JSON.stringify((0, Ac.m)(Ac.j[CC])) === zC))) && void 0 !== FC ? FC : null
                          }

                          function Jg(CC) {
                            let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof CC || null === CC) return JSON.stringify(CC);
                            return `{\n${Object.entries(CC).map((CC=>{let[zC,IC]=CC;return`${FC}    ${zC}: ${Jg(IC,`${FC}    `)},`})).join("\n")}\n${FC}}`
                          }

                          function fg(CC, FC, zC) {
                            const IC = tg(CC),
                              wC = [`    line: ${JSON.stringify(FC)},`];
                            return zC && wC.push(`    speakerName: ${JSON.stringify(zC)},`), wC.push("    voice,"), `const voice = ${IC?JSON.stringify(IC):Jg((0,Ac.m)(CC))}\n\napi.setClientOption(playerId, "dialogue", {\n${wC.join("\n")}\n})`
                          }
                          const Ug = 400,
                            Sg = 90;
                          let Pg = null;

                          function Wg(CC, FC, zC) {
                            return Pg ??= new AudioContext, Pg.resume(), (0, Fg.b)(Pg, Pg.destination, CC, FC, zC, (() => {}))
                          }

                          function Vg() {
                            const [CC, FC] = (0, IC.useState)(Ac.j.regular), [zC, wC] = (0, IC.useState)(ig[0]), [gC, yC] = (0, IC.useState)("Innkeeper"), [kC, GC] = (0, IC.useState)(0), vC = Hw((CC => CC.volume)), pC = (0, IC.useRef)(null), nC = (0, IC.useRef)(0), MC = (0, IC.useRef)(0), iC = () => {
                              var CC;
                              null === (CC = pC.current) || void 0 === CC || CC.call(pC), pC.current = null
                            };
                            (0, IC.useEffect)((() => () => {
                              var CC;
                              null === (CC = pC.current) || void 0 === CC || CC.call(pC), window.clearTimeout(nC.current)
                            }), []);
                            const JC = (0, IC.useMemo)((() => ({
                                line: zC,
                                speakerName: gC || void 0,
                                voice: CC
                              })), [zC, gC, CC]),
                              fC = (0, IC.useRef)(JC);
                            fC.current = JC;
                            const SC = tg(CC),
                              PC = CC => {
                                window.clearTimeout(nC.current), iC();
                                const {
                                  plan: FC,
                                  synth: zC
                                } = (0, Cg.d)(CC);
                                zC && (pC.current = Wg(zC, FC.blips, vC)), GC((CC => CC + 1))
                              },
                              WC = CC => {
                                const zC = Ac.j[CC];
                                FC(zC), PC({
                                  ...JC,
                                  voice: zC
                                })
                              },
                              VC = fg(CC, zC, gC);
                            return (0, NC.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, NC.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, NC.jsxs)("div", {
                                  children: [(0, NC.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, NC.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, NC.jsx)(UC, {
                                  text: VC,
                                  label: "Copy code"
                                })]
                              }), (0, NC.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Ng.map((CC => (0, NC.jsx)("button", {
                                  type: "button",
                                  className: cC()("DocsVariantChip", {
                                    Active: SC === CC
                                  }),
                                  "aria-pressed": SC === CC,
                                  onClick: () => {
                                    WC(CC)
                                  },
                                  children: CC
                                }, CC))), !SC && (0, NC.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, NC.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, NC.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, NC.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, NC.jsx)(oc.e, {
                                      display: JC
                                    }, kC)
                                  }), (0, NC.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: CC => {
                                      CC.preventDefault(), PC(JC)
                                    },
                                    children: [(0, NC.jsx)("input", {
                                      value: zC,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: CC => {
                                        wC(CC.target.value)
                                      }
                                    }), (0, NC.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, NC.jsx)(tC, {
                                        name: "play"
                                      }), (0, NC.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, NC.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: ig.map((CC => (0, NC.jsx)("button", {
                                      type: "button",
                                      className: cC()("DocsVariantChip", {
                                        Active: zC === CC
                                      }),
                                      onClick: () => {
                                        var FC;
                                        wC(FC = CC), PC({
                                          ...JC,
                                          line: FC
                                        })
                                      },
                                      children: CC
                                    }, CC)))
                                  }), (0, NC.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, NC.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, NC.jsx)("input", {
                                      value: gC,
                                      placeholder: "No name",
                                      onChange: CC => {
                                        yC(CC.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, NC.jsx)(Mg, {
                                  synth: CC,
                                  onChange: zC => {
                                    const IC = {
                                      ...CC,
                                      ...zC
                                    };
                                    FC(IC);
                                    const wC = {
                                        ...JC,
                                        voice: IC
                                      },
                                      cC = performance.now();
                                    if (cC - MC.current >= Sg) {
                                      MC.current = cC, iC();
                                      const CC = (0, Cg.d)(wC).plan.blips[0];
                                      CC && (pC.current = Wg((0, Ac.m)(IC), [{
                                        ...CC,
                                        atMs: 0
                                      }], vC))
                                    }
                                    window.clearTimeout(nC.current), nC.current = window.setTimeout((() => {
                                      PC(fC.current)
                                    }), Ug)
                                  }
                                })]
                              }), (0, NC.jsx)(QC, {
                                code: VC,
                                lang: "ts"
                              })]
                            })
                          }
                          var ag = zC(8795);
                          const Hg = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            Rg = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Og = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${Rg}`, "g"), ag.m],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, ag.m]
                            ];

                          function bg(CC) {
                            return `${CC.pageId}#${CC.anchor}`
                          }
                          let xg, Zg, Eg;

                          function Qg(CC) {
                            const FC = (0, DC.n)(CC),
                              zC = new Set;
                            for (const [, , IC] of FC.matchAll(DC.f)) {
                              const CC = IC.startsWith("#") ? dF(IC) : null,
                                FC = CC ? bg({
                                  pageId: CC.page.id,
                                  anchor: CC.anchor
                                }) : null;
                              null !== FC && (xg || (xg = new Set(ZF.flatMap((CC => SF(CC.layout) ? uF(CC).sections.map((FC => bg({
                                pageId: CC.id,
                                anchor: FC.heading.anchor
                              }))) : [])))), xg).has(FC) && zC.add(FC)
                            }
                            for (const [, , IC] of FC.matchAll(Hg)) {
                              const CC = vz(IC);
                              CC && zC.add(bg(CC))
                            }
                            return zC
                          }

                          function Dg(CC) {
                            return CC.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                          }

                          function ug(CC, FC) {
                            const zC = new Set,
                              IC = Dg(CC);
                            for (const [, wC] of IC.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) zC.add(wC);
                            for (const [wC, cC] of Og)
                              for (const [, CC] of(0, ag.g)(IC, wC, cC)) FC.has(CC) && zC.add(CC);
                            return zC
                          }

                          function qg(CC, FC, zC, IC) {
                            const wC = CC.get(FC);
                            wC ? !IC && wC.some((CC => CC.pageId === zC.pageId)) || wC.push(zC) : CC.set(FC, [zC])
                          }

                          function dg() {
                            if (!Zg) {
                              Zg = new Map;
                              const CC = QF("changelog");
                              for (const FC of uF(CC).sections) {
                                const zC = new Set(FC.blocks.flatMap((CC => [...Qg(CC)])));
                                for (const IC of zC) {
                                  const zC = {
                                    pageId: CC.id,
                                    anchor: FC.heading.anchor,
                                    label: FC.heading.text
                                  };
                                  qg(Zg, IC, zC, !0)
                                }
                              }
                            }
                            return Zg
                          }

                          function hg() {
                            if (!Eg) {
                              Eg = new Map;
                              const IC = new Set(ZF.filter((CC => "callbacks" === CC.layout)).flatMap((CC => uF(CC).sections.map((CC => CC.heading.text)))));
                              for (const wC of ZF)
                                if (("article" === wC.layout || "snippets" === wC.layout) && "codeApi" === wC.section)
                                  for (const cC of (0, DC.C)(uF(wC)))
                                    for (const {
                                        code: gC
                                      }
                                      of(0, DC.r)(cC.blocks))
                                      for (const yC of ug(gC, IC)) {
                                        const IC = Gz().get(yC);
                                        if (IC) {
                                          var CC, FC, zC;
                                          const gC = {
                                            pageId: wC.id,
                                            anchor: null !== (CC = null === (FC = cC.heading) || void 0 === FC ? void 0 : FC.anchor) && void 0 !== CC ? CC : "",
                                            label: null !== (zC = wC.navTitle) && void 0 !== zC ? zC : wC.title
                                          };
                                          qg(Eg, bg(IC), gC, !1)
                                        }
                                      }
                            }
                            return Eg
                          }
                          const Tg = /^[A-Za-z_$][\w$]*$/;

                          function Bg(CC) {
                            return Tg.test(CC.name) ? CC.name : "options"
                          }

                          function Xg(CC, FC) {
                            const zC = CC.params.map(Bg).join(", ");
                            return FC ? `${CC.name} = (${zC}) => {\n\t\n}` : `api.${CC.name}(${zC})`
                          }

                          function mg(CC) {
                            let {
                              method: FC,
                              isCallback: zC
                            } = CC;
                            return (0, NC.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, NC.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [zC ? (0, NC.jsxs)(NC.Fragment, {
                                  children: [(0, NC.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: FC.name
                                  }), (0, NC.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, NC.jsxs)(NC.Fragment, {
                                  children: [(0, NC.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, NC.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: FC.name
                                  }), (0, NC.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), FC.params.map(((CC, zC) => (0, NC.jsxs)(IC.Fragment, {
                                  children: [zC > 0 && (0, NC.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, NC.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${FC.name}-${Bg(CC)}`,
                                    children: CC.name
                                  })]
                                }, CC.name))), (0, NC.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: zC ? ") => " : ")"
                                }), zC && !FC.returns && (0, NC.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), FC.returns && FC.returns.type && (0, NC.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!zC && (0, NC.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, NC.jsx)(Rz, {
                                  type: FC.returns.type
                                })]
                              })]
                            })
                          }

                          function Lg(CC) {
                            let {
                              title: FC,
                              references: zC
                            } = CC;
                            const wC = (0, IC.useContext)(Mz);
                            return (0, NC.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, NC.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: FC
                              }), zC.map((CC => (0, NC.jsx)(gC.e, {
                                to: BF(wC, QF(CC.pageId), CC.anchor),
                                children: CC.label
                              }, `${CC.pageId}#${CC.anchor}`)))]
                            })
                          }

                          function lg(CC) {
                            var FC, zC;
                            let {
                              pageId: IC,
                              anchor: wC
                            } = CC;
                            const cC = bg({
                                pageId: IC,
                                anchor: wC
                              }),
                              gC = null !== (FC = hg().get(cC)) && void 0 !== FC ? FC : [],
                              yC = null !== (zC = dg().get(cC)) && void 0 !== zC ? zC : [];
                            return 0 === gC.length && 0 === yC.length ? null : (0, NC.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [gC.length > 0 && (0, NC.jsx)(Lg, {
                                title: "Used in",
                                references: gC
                              }), yC.length > 0 && (0, NC.jsx)(Lg, {
                                title: "Changelog",
                                references: yC
                              })]
                            })
                          }

                          function eg(CC) {
                            let {
                              method: FC,
                              pageId: zC,
                              anchor: IC,
                              isCallback: wC
                            } = CC;
                            const cC = wC ? void 0 : (Iz ??= cz(XF.default), Iz).get(FC.name),
                              gC = FC.description.length > 0 || null === cC || void 0 === cC || !cC.description ? FC.description : (0, DC.I)(cC.description);
                            return (0, NC.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, NC.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, NC.jsx)(NI, {
                                  level: 2,
                                  text: FC.name,
                                  anchor: IC,
                                  className: "DocsCardTitle"
                                }), (0, NC.jsx)(UC, {
                                  text: Xg(FC, wC),
                                  label: wC ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, NC.jsx)(mg, {
                                method: FC,
                                isCallback: wC
                              }), cC && null !== cC.deprecation && (0, NC.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, NC.jsx)("strong", {
                                  children: "Deprecated"
                                }), cC.deprecation && (0, NC.jsxs)(NC.Fragment, {
                                  children: [": ", (0, NC.jsx)(Vz, {
                                    text: (yC = cC.deprecation, (0, ag.w)(yC, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, ag.l)("`\\w"), (CC => {
                                      let [FC] = CC;
                                      return Gz().has(FC) ? `\`${FC}\`` : FC
                                    })))
                                  })]
                                })]
                              }), gC.length > 0 && (0, NC.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, NC.jsx)(fI, {
                                  blocks: gC
                                })
                              }), FC.params.length > 0 && (0, NC.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, NC.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, NC.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: FC.params.map((CC => (0, NC.jsxs)("div", {
                                    id: `${FC.name}-${Bg(CC)}`,
                                    className: "DocsParam",
                                    children: [(0, NC.jsxs)("dt", {
                                      children: [(0, NC.jsx)("code", {
                                        className: "DocsParamName",
                                        children: CC.name
                                      }), (0, NC.jsx)(Rz, {
                                        type: CC.type
                                      })]
                                    }), CC.description && (0, NC.jsx)("dd", {
                                      children: (0, NC.jsx)(Vz, {
                                        text: CC.description
                                      })
                                    })]
                                  }, CC.name)))
                                })]
                              }), FC.returns && (FC.returns.type || FC.returns.description.length > 0) && (0, NC.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, NC.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, NC.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [FC.returns.type && (0, NC.jsx)(Rz, {
                                    type: FC.returns.type
                                  }), FC.returns.description.length > 0 && (0, NC.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, NC.jsx)(fI, {
                                      blocks: FC.returns.description
                                    })
                                  })]
                                })]
                              }), (0, NC.jsx)(lg, {
                                pageId: zC,
                                anchor: IC
                              })]
                            });
                            var yC
                          }

                          function sg(CC) {
                            var FC;
                            return null !== CC.defaultValue && "undefined" !== CC.defaultValue ? CC.defaultValue : null !== (FC = CC.example) && void 0 !== FC ? FC : "value"
                          }

                          function jg(CC) {
                            let {
                              setting: FC,
                              pageId: zC,
                              anchor: IC,
                              setterSnippet: wC
                            } = CC;
                            const cC = null === FC.defaultValue ? null : fz(FC.defaultValue);
                            return (0, NC.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, NC.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, NC.jsx)(NI, {
                                  level: 2,
                                  text: FC.name,
                                  anchor: IC,
                                  className: "DocsCardTitle"
                                }), (0, NC.jsx)(UC, {
                                  text: wC(FC.name, sg(FC)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, NC.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, NC.jsxs)("div", {
                                  children: [(0, NC.jsx)("dt", {
                                    children: "Type"
                                  }), (0, NC.jsx)("dd", {
                                    children: (0, NC.jsx)(Rz, {
                                      type: FC.type
                                    })
                                  })]
                                }), null !== FC.defaultValue && (0, NC.jsxs)("div", {
                                  children: [(0, NC.jsx)("dt", {
                                    children: "Default"
                                  }), (0, NC.jsx)("dd", {
                                    children: (0, NC.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [cC && (0, NC.jsx)(Uz, {
                                        colour: cC
                                      }), FC.defaultValue]
                                    })
                                  })]
                                }), null !== FC.example && (0, NC.jsxs)("div", {
                                  children: [(0, NC.jsx)("dt", {
                                    children: "Example"
                                  }), (0, NC.jsx)("dd", {
                                    children: (0, NC.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: FC.example
                                    })
                                  })]
                                })]
                              }), FC.description.length > 0 && (0, NC.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, NC.jsx)(fI, {
                                  blocks: FC.description
                                })
                              }), (0, NC.jsx)(lg, {
                                pageId: zC,
                                anchor: IC
                              })]
                            })
                          }

                          function Kg(CC) {
                            let {
                              section: FC
                            } = CC;
                            return (0, NC.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, NC.jsx)(NI, {
                                level: 2,
                                text: FC.heading.text,
                                anchor: FC.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, NC.jsx)("div", {
                                className: "DocsProse",
                                children: (0, NC.jsx)(fI, {
                                  blocks: FC.blocks
                                })
                              })]
                            })
                          }

                          function Yg(CC) {
                            let {
                              section: FC
                            } = CC;
                            return (0, NC.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, NC.jsx)(NI, {
                                level: FC.heading.level,
                                text: FC.heading.text,
                                anchor: FC.heading.anchor
                              }), (0, NC.jsx)(fI, {
                                blocks: FC.blocks
                              })]
                            })
                          }
                          var rg = zC(2477);

                          function Ag(CC) {
                            let {
                              action: FC,
                              detail: zC
                            } = CC;
                            return (0, NC.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [FC, (0, NC.jsx)("span", {
                                className: "DocsActionDetail",
                                children: zC
                              })]
                            })
                          }

                          function og(CC) {
                            let {
                              label: FC,
                              fileName: zC,
                              detail: IC,
                              blob: wC
                            } = CC;
                            return (0, NC.jsx)(Ag, {
                              action: (0, NC.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, rg.e)(wC(), zC)
                                },
                                "aria-label": `Download ${zC}`,
                                children: [(0, NC.jsx)(tC, {
                                  name: "layers"
                                }), (0, NC.jsx)("span", {
                                  children: FC
                                })]
                              }),
                              detail: (0, NC.jsxs)(NC.Fragment, {
                                children: [(0, NC.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: zC
                                }), IC && (0, NC.jsx)("span", {
                                  children: IC
                                })]
                              })
                            })
                          }

                          function Cy(CC) {
                            let {
                              title: FC,
                              downloads: zC
                            } = CC;
                            return (0, NC.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, NC.jsx)(NI, {
                                level: 2,
                                text: FC,
                                anchor: (0, DC.y)(FC)
                              }), zC.map((CC => (0, NC.jsx)(og, {
                                label: CC.name,
                                fileName: CC.fileName,
                                detail: CC.detail,
                                blob: CC.blob
                              }, CC.fileName)))]
                            })
                          }

                          function Fy() {
                            const [CC, FC] = (0, IC.useState)(null), [wC, cC] = (0, IC.useState)(!1);
                            return (0, IC.useEffect)((() => {
                              let CC = !1;
                              return zC.e(174).then((() => zC(43781))).then((zC => {
                                const IC = zC.getShaderKitDownloads();
                                CC || FC(IC)
                              })).catch((FC => {
                                console.error("Could not load the shader pack downloads", FC), CC || cC(!0)
                              })), () => {
                                CC = !0
                              }
                            }), []), wC ? (0, NC.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : CC ? (0, NC.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, NC.jsx)(Cy, {
                                title: "Packs",
                                downloads: CC.packs
                              }), (0, NC.jsx)(Cy, {
                                title: "Presets",
                                downloads: CC.presets
                              }), (0, NC.jsx)(Cy, {
                                title: "API files",
                                downloads: CC.apiFiles
                              })]
                            }) : (0, NC.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var zy = zC(8124);

                          function Iy() {
                            return (0, NC.jsx)(Ag, {
                              action: (0, NC.jsxs)(gC.e, {
                                className: "DocsActionButton",
                                to: zy.h,
                                children: [(0, NC.jsx)(tC, {
                                  name: "sparkle"
                                }), (0, NC.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function wy() {
                            const CC = jC(),
                              FC = (0, Dw.d)(),
                              [zC, wC] = (0, IC.useState)(sw),
                              gC = (0, IC.useMemo)((() => CC.map((CC => CC.name))), [CC]),
                              {
                                filter: yC,
                                setFilter: kC,
                                targetName: GC
                              } = ew(gC, KC),
                              vC = yC.trim().toLowerCase(),
                              pC = (0, IC.useMemo)((() => vC ? CC.filter((CC => [CC.name, CC.file, CC.blocks].some((CC => CC.toLowerCase().includes(vC))))) : CC), [CC, vC]);
                            return (0, NC.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, NC.jsx)(og, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([XC], {
                                  type: "text/markdown"
                                })
                              }), (0, NC.jsx)(RI, {
                                className: "DocsFilterBar",
                                value: yC,
                                placeholder: `Search ${CC.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: CC => {
                                  kC(CC), wC(sw)
                                },
                                count: vC ? {
                                  visible: pC.length,
                                  total: CC.length
                                } : null
                              }), (0, NC.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: pC.slice(0, zC).map((CC => {
                                  var zC;
                                  const IC = null !== (zC = null === FC || void 0 === FC ? void 0 : FC.getBlockTextureUrl(CC.file)) && void 0 !== zC ? zC : null;
                                  return (0, NC.jsxs)("div", {
                                    id: KC(CC.name),
                                    className: cC()("DocsCatalogueTile", {
                                      Linked: CC.name === GC
                                    }),
                                    children: [(0, NC.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: IC && (0, NC.jsx)(Kw, {
                                        src: IC
                                      })
                                    }), (0, NC.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: CC.name,
                                      children: [(0, NC.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: mC
                                      }), CC.name.slice(mC.length)]
                                    }), (0, NC.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [CC.file, CC.frames && ` (${CC.frames})`]
                                    }), CC.blocks && (0, NC.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: CC.blocks
                                    }), (0, NC.jsx)(UC, {
                                      text: CC.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, CC.name)
                                }))
                              }), pC.length > zC && (0, NC.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  wC(pC.length)
                                },
                                children: ["Show all ", pC.length]
                              }), 0 === pC.length && (0, NC.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function cy(CC) {
                            let {
                              section: FC,
                              query: zC
                            } = CC;
                            const {
                              intro: IC
                            } = gF(FC);
                            return (0, NC.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, NC.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, NC.jsx)(NI, {
                                  level: FC.heading.level,
                                  text: FC.heading.text,
                                  anchor: FC.heading.anchor
                                }), (!zC || yF("", IC, zC)) && (0, NC.jsx)(fI, {
                                  blocks: IC
                                })]
                              }), kF(FC, zC).map((CC => (0, NC.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, NC.jsx)(NI, {
                                  level: 3,
                                  text: CC.heading.text,
                                  anchor: CC.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, NC.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, NC.jsx)(fI, {
                                    blocks: CC.blocks
                                  })
                                })]
                              }, CC.heading.anchor)))]
                            })
                          }
                          const gy = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function yy(CC) {
                            var FC, zC;
                            return null !== (FC = null === (zC = CC.cardKind) || void 0 === zC ? void 0 : zC.many) && void 0 !== FC ? FC : gy[CC.layout]
                          }

                          function ky(CC, FC, zC) {
                            return "wgsl" !== CC.layout ? FC.length : FC.reduce(((CC, FC) => CC + kF(FC, zC).length), 0)
                          }

                          function Gy(CC, FC) {
                            let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                            return CC.hasTextureCatalogue ? [] : "wgsl" === CC.layout ? FC.flatMap((CC => {
                              const FC = kF(CC, zC).map((CC => ({
                                anchor: CC.heading.anchor,
                                text: CC.heading.text,
                                level: 3
                              })));
                              return [{
                                anchor: CC.heading.anchor,
                                text: CC.heading.text,
                                level: 2
                              }, ...FC]
                            })) : "article" !== CC.layout ? FC.map((CC => ({
                              anchor: CC.heading.anchor,
                              text: CC.heading.text,
                              level: 2
                            }))) : FC.flatMap((CC => {
                              const FC = CC.blocks.flatMap((CC => "heading" === CC.kind && 3 === CC.level ? [{
                                anchor: CC.anchor,
                                text: CC.text,
                                level: 3
                              }] : []));
                              return [{
                                anchor: CC.heading.anchor,
                                text: CC.heading.text,
                                level: 2
                              }, ...FC]
                            }))
                          }

                          function vy(CC) {
                            let {
                              page: FC,
                              section: zC,
                              query: IC
                            } = CC;
                            if ("wgsl" === FC.layout) return (0, NC.jsx)(cy, {
                              section: zC,
                              query: IC
                            });
                            if ("methods" === FC.layout || "callbacks" === FC.layout) return (0, NC.jsx)(eg, {
                              method: ZI(zC),
                              pageId: FC.id,
                              anchor: zC.heading.anchor,
                              isCallback: "callbacks" === FC.layout
                            });
                            if ("settings" === FC.layout) {
                              const CC = QI(zC);
                              if (CC) return (0, NC.jsx)(jg, {
                                setting: CC,
                                pageId: FC.id,
                                anchor: zC.heading.anchor,
                                setterSnippet: FC.setterSnippet
                              })
                            }
                            return "snippets" === FC.layout ? (0, NC.jsx)(Kg, {
                              section: zC
                            }) : "changelog" === FC.layout ? (0, NC.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, NC.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, NC.jsx)(NI, {
                                  level: 2,
                                  text: zC.heading.text,
                                  anchor: zC.heading.anchor
                                })
                              }), (0, NC.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, NC.jsx)(fI, {
                                  blocks: DI(zC.blocks)
                                })
                              })]
                            }) : FC.gallery ? (0, NC.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, NC.jsx)(NI, {
                                level: zC.heading.level,
                                text: zC.heading.text,
                                anchor: zC.heading.anchor
                              }), (0, NC.jsx)(mw, {
                                kind: FC.gallery,
                                content: uF(FC),
                                blocks: zC.blocks
                              })]
                            }) : (0, NC.jsx)(Yg, {
                              section: zC
                            })
                          }

                          function py(CC) {
                            var FC, zC, wC;
                            let {
                              page: cC,
                              onTocChange: gC
                            } = CC;
                            const yC = uF(cC),
                              [kC, GC] = (0, IC.useState)(""),
                              vC = "article" !== cC.layout,
                              pC = WI(cC.gallery) ? cC.gallery : null,
                              nC = null !== pC,
                              MC = kC.trim().toLowerCase(),
                              iC = (0, IC.useRef)(null),
                              tC = (0, IC.useCallback)((CC => {
                                var FC;
                                null === (FC = iC.current) || void 0 === FC || FC.preview(CC)
                              }), []),
                              JC = (0, IC.useMemo)((() => {
                                if (!cC.hasParticlePlayground) return [];
                                const CC = hI(yC.intro).find((CC => "names" === CC.kind && !CC.names.some((CC => null !== YI(CC.name)))));
                                return "names" === (null === CC || void 0 === CC ? void 0 : CC.kind) ? CC.names.map((CC => CC.name)) : []
                              }), [cC, yC]),
                              fC = (0, IC.useMemo)((() => {
                                if (!cC.hasTextPlayground) return [];
                                const CC = yC.sections.flatMap((CC => CC.blocks.flatMap((CC => {
                                  var FC;
                                  return (null !== (FC = dI(CC)) && void 0 !== FC ? FC : []).flatMap((CC => mz(CC.name) ? [CC.name] : []))
                                }))));
                                return [...new Set(CC)]
                              }), [cC, yC]),
                              UC = (0, IC.useMemo)((() => MC ? yC.sections.filter((CC => yF(CC.heading.text, CC.blocks, MC))) : yC.sections), [yC, MC]),
                              SC = (0, IC.useMemo)((() => Gy(cC, UC, MC)), [cC, UC, MC]),
                              PC = ky(cC, yC.sections, ""),
                              WC = null !== (FC = cC.childPageIds) && void 0 !== FC ? FC : cC.cardPageIds;
                            return (0, IC.useEffect)((() => {
                              gC(SC)
                            }), [SC, gC]), (0, NC.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, NC.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, NC.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [yC.title || cC.title, cC.badge && (0, NC.jsx)(Qz, {
                                    label: cC.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, NC.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (zC = null === (wC = cC.badge) || void 0 === wC ? void 0 : wC.note) && void 0 !== zC ? zC : cC.summary
                                }), (0, NC.jsx)(Jc, {
                                  page: cC
                                }), vC && (0, NC.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, NC.jsxs)("span", {
                                    children: [(0, NC.jsx)("strong", {
                                      children: PC
                                    }), " ", yy(cC)]
                                  })
                                })]
                              }), "" === cC.slug && (0, NC.jsx)(lw, {}), pC && (0, NC.jsx)(Yw, {
                                kind: pC
                              }, pC), cC.hasParticlePlayground && (0, NC.jsx)(Ec, {
                                ref: iC,
                                textures: JC
                              }), !nC && yC.intro.length > 0 && (0, NC.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: cC.gallery ? (0, NC.jsx)(uw.Provider, {
                                  value: cC.hasParticlePlayground ? tC : null,
                                  children: (0, NC.jsx)(mw, {
                                    kind: cC.gallery,
                                    content: yC,
                                    blocks: yC.intro
                                  })
                                }) : (0, NC.jsx)(fI, {
                                  blocks: DI(yC.intro)
                                })
                              }), cC.hasShaderPackBrowse && (0, NC.jsx)(Iy, {}), cC.hasTextPlayground && (0, NC.jsx)(rc, {
                                fontAwesomeIcons: fC
                              }), cC.hasVoicePlayground && (0, NC.jsx)(Vg, {}), WC && (0, NC.jsx)(lw, {
                                cards: WC.map((CC => ({
                                  pageId: CC
                                }))),
                                label: cC.title
                              }), cC.hasTextureCatalogue && (0, NC.jsx)(wy, {}), cC.hasShaderDownloads && (0, NC.jsx)(Fy, {}), vC && (0, NC.jsx)(RI, {
                                className: "DocsFilterBar",
                                value: kC,
                                placeholder: `Filter ${PC} ${yy(cC)}\u2026`,
                                label: `Filter ${yy(cC)}`,
                                onChange: GC,
                                count: MC ? {
                                  visible: ky(cC, UC, MC),
                                  total: PC
                                } : null
                              }), !nC && !cC.hasTextureCatalogue && (0, NC.jsxs)("div", {
                                className: `DocsSections Layout-${cC.layout}`,
                                children: [UC.map((CC => (0, NC.jsx)(vy, {
                                  page: cC,
                                  section: CC,
                                  query: MC
                                }, CC.heading.anchor))), MC && 0 === UC.length && (0, NC.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", yy(cC), " match \u201c", kC, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const ny = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function My(CC) {
                            const FC = CC.trim().match(ny);
                            return FC ? {
                              day: FC[1],
                              month: `${FC[2]} ${FC[3]}`
                            } : null
                          }

                          function Ny(CC) {
                            let {
                              entry: FC,
                              isActive: zC,
                              onNavigate: IC,
                              label: wC,
                              children: gC
                            } = CC;
                            return (0, NC.jsx)("a", {
                              href: `#${FC.anchor}`,
                              "aria-label": wC,
                              className: cC()(`Level${FC.level}`, {
                                Active: zC
                              }),
                              "aria-current": zC ? "location" : void 0,
                              onClick: CC => {
                                CC.preventDefault(), IC(FC.anchor)
                              },
                              children: gC
                            })
                          }

                          function iy(CC) {
                            let {
                              toc: FC,
                              activeAnchor: zC,
                              onNavigate: wC
                            } = CC;
                            const gC = Math.max(0, FC.findIndex((CC => CC.anchor === zC))),
                              yC = (0, IC.useRef)(null),
                              kC = (0, IC.useRef)(!1);
                            (0, IC.useEffect)((() => {
                              var CC, zC;
                              const IC = null === (CC = yC.current) || void 0 === CC ? void 0 : CC.closest(".DocsToc"),
                                wC = null === (zC = yC.current) || void 0 === zC ? void 0 : zC.querySelector(".DocsTimelineNotch.Active");
                              if (!IC || !wC) return;
                              let cC = 0;
                              if (gC === FC.length - 1) cC = IC.scrollHeight;
                              else if (gC > 0) {
                                const CC = IC.getBoundingClientRect(),
                                  FC = wC.getBoundingClientRect();
                                cC = IC.scrollTop + FC.top + FC.height / 2 - (CC.top + IC.clientHeight / 2)
                              }
                              IC.scrollTo({
                                top: cC,
                                behavior: kC.current ? "smooth" : "auto"
                              }), kC.current = !0
                            }), [gC, FC.length]);
                            const GC = [];
                            return FC.forEach(((CC, FC) => {
                              var zC, IC, wC;
                              const cC = My(CC.text),
                                gC = null !== (zC = null === cC || void 0 === cC ? void 0 : cC.month) && void 0 !== zC ? zC : null;
                              null !== gC && (null === (IC = GC.at(-1)) || void 0 === IC ? void 0 : IC.month) === gC || GC.push({
                                month: gC,
                                entries: []
                              }), GC.at(-1).entries.push({
                                entry: CC,
                                day: null !== (wC = null === cC || void 0 === cC ? void 0 : cC.day) && void 0 !== wC ? wC : null,
                                index: FC
                              })
                            })), (0, NC.jsx)("ol", {
                              ref: yC,
                              className: "DocsTimeline",
                              children: GC.map((CC => {
                                let {
                                  month: FC,
                                  entries: zC
                                } = CC;
                                return (0, NC.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [FC && (0, NC.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: FC
                                  }), (0, NC.jsx)("ol", {
                                    children: zC.map((CC => {
                                      let {
                                        entry: FC,
                                        day: zC,
                                        index: IC
                                      } = CC;
                                      return (0, NC.jsx)("li", {
                                        className: cC()("DocsTimelineNotch", {
                                          Passed: IC < gC,
                                          Active: IC === gC
                                        }),
                                        children: (0, NC.jsx)(Ny, {
                                          entry: FC,
                                          isActive: IC === gC,
                                          onNavigate: wC,
                                          label: FC.text,
                                          children: (0, NC.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== zC && void 0 !== zC ? zC : FC.text
                                          })
                                        })
                                      }, FC.anchor)
                                    }))
                                  })]
                                }, zC[0].entry.anchor)
                              }))
                            })
                          }

                          function ty(CC) {
                            let {
                              isChangelog: FC,
                              toc: zC,
                              activeAnchor: IC,
                              onNavigate: wC
                            } = CC;
                            return 0 === zC.length ? null : (0, NC.jsxs)(NC.Fragment, {
                              children: [(0, NC.jsx)("div", {
                                className: "DocsTocTitle",
                                children: FC ? "Updates" : "On this page"
                              }), FC ? (0, NC.jsx)(iy, {
                                toc: zC,
                                activeAnchor: IC,
                                onNavigate: wC
                              }) : (0, NC.jsx)("ul", {
                                children: zC.map((CC => (0, NC.jsx)("li", {
                                  children: (0, NC.jsx)(Ny, {
                                    entry: CC,
                                    isActive: CC.anchor === IC,
                                    onNavigate: wC,
                                    children: CC.text.replace(/`/g, "")
                                  })
                                }, CC.anchor)))
                              })]
                            })
                          }
                          const Jy = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            fy = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Uy = 20,
                            Sy = 10,
                            Py = 40,
                            Wy = 120,
                            Vy = new Map;

                          function ay(CC) {
                            if (CC.hasTextureCatalogue) return jC().map((FC => ({
                              page: CC,
                              anchor: KC(FC.name),
                              title: FC.name,
                              kind: "Texture",
                              text: FC.blocks,
                              listedUnder: CC.title
                            })));
                            const FC = CC.gallery;
                            if (!FC) return [];
                            if (WI(FC)) return HI(FC).map((zC => ({
                              page: CC,
                              anchor: BI(FC, zC),
                              title: zC,
                              kind: fy[FC],
                              text: "",
                              listedUnder: CC.title
                            })));
                            const zC = uF(CC);
                            return (0, DC.C)(zC).flatMap((IC => {
                              const wC = IC.heading ? `${CC.title} \u203a ${IC.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : CC.title;
                              return mI(FC, zC, IC.blocks).flatMap((zC => "names" !== zC.kind ? [] : zC.names.map((IC => {
                                const cC = zC.isSongs ? "Song" : fy[FC];
                                return {
                                  page: CC,
                                  anchor: IC.anchor,
                                  title: IC.name,
                                  kind: cC,
                                  text: "",
                                  listedUnder: wC
                                }
                              }))))
                            }))
                          }

                          function Hy(CC) {
                            return CC.filter((CC => "paragraph" === CC.kind)).map(DC.n).join(" ").replace(/[`*]/g, "")
                          }

                          function Ry(CC) {
                            return uF(CC).sections.flatMap((FC => gF(FC).cards.map((FC => {
                              var zC, IC;
                              return {
                                page: CC,
                                anchor: FC.heading.anchor,
                                title: FC.heading.text,
                                kind: null !== (zC = null === (IC = CC.cardKind) || void 0 === IC ? void 0 : IC.one) && void 0 !== zC ? zC : "Section",
                                text: Hy(FC.blocks)
                              }
                            }))))
                          }

                          function Oy(CC) {
                            let FC = Vy.get(CC);
                            if (!FC) {
                              FC = ZF.filter((FC => FC.section === CC)).flatMap((CC => {
                                const FC = uF(CC),
                                  zC = {
                                    page: CC,
                                    anchor: "",
                                    title: CC.title,
                                    kind: "Page",
                                    text: CC.summary
                                  };
                                if (CC.hasTextureCatalogue) return [zC, ...ay(CC)];
                                if ("wgsl" === CC.layout) {
                                  return [zC, ...FC.sections.map((FC => ({
                                    page: CC,
                                    anchor: FC.heading.anchor,
                                    title: FC.heading.text,
                                    kind: "Section",
                                    text: ""
                                  }))), ...Ry(CC)]
                                }
                                const IC = FC.sections.flatMap((FC => {
                                  const zC = {
                                      page: CC,
                                      anchor: FC.heading.anchor,
                                      title: FC.heading.text.replace(/`/g, ""),
                                      kind: Jy[CC.layout],
                                      text: Hy(FC.blocks)
                                    },
                                    IC = FC.blocks.flatMap((FC => "article" === CC.layout && "heading" === FC.kind && 3 === FC.level ? [{
                                      page: CC,
                                      anchor: FC.anchor,
                                      title: FC.text.replace(/`/g, ""),
                                      kind: "Section",
                                      text: zC.title
                                    }] : []));
                                  return [zC, ...IC]
                                }));
                                return [zC, ...IC, ...ay(CC)]
                              })), Vy.set(CC, FC)
                            }
                            return FC
                          }

                          function by(CC, FC, zC) {
                            const IC = CC.title.toLowerCase();
                            let wC = 0;
                            if (IC === FC) wC = 100;
                            else if (IC.startsWith(FC)) wC = 80;
                            else if (IC.includes(FC)) wC = 60;
                            else if (zC.every((CC => IC.includes(CC)))) wC = 45;
                            else {
                              if (!CC.text.toLowerCase().includes(FC)) return 0;
                              wC = 20
                            }
                            return wC - Math.min(IC.length / 10, 9) + ("Page" === CC.kind ? 8 : "Method" === CC.kind ? 3 : 0) - (CC.listedUnder ? Uy : 0)
                          }

                          function xy(CC, FC) {
                            const zC = CC.toLowerCase().indexOf(FC),
                              IC = Math.max(0, zC - Wy / 3);
                            return `${IC>0?"\u2026":""}${CC.slice(IC,IC+Wy)}${IC+Wy<CC.length?"\u2026":""}`
                          }

                          function Zy(CC) {
                            let {
                              text: FC,
                              query: zC
                            } = CC;
                            const IC = zC ? FC.toLowerCase().indexOf(zC) : -1;
                            return -1 === IC ? (0, NC.jsx)(NC.Fragment, {
                              children: FC
                            }) : (0, NC.jsxs)(NC.Fragment, {
                              children: [FC.slice(0, IC), (0, NC.jsx)("mark", {
                                children: FC.slice(IC, IC + zC.length)
                              }), FC.slice(IC + zC.length)]
                            })
                          }

                          function Ey(CC) {
                            let {
                              basePath: FC,
                              section: zC,
                              onClose: wC
                            } = CC;
                            const gC = (0, yC.u)(),
                              [kC, GC] = (0, IC.useState)(""),
                              [vC, pC] = (0, IC.useState)(0),
                              nC = (0, IC.useRef)(null),
                              MC = (0, IC.useRef)(null),
                              iC = kC.trim().toLowerCase(),
                              JC = (0, IC.useMemo)((() => {
                                const CC = Oy(zC);
                                if (!iC) return CC.filter((CC => "Page" === CC.kind));
                                const FC = iC.split(/\s+/);
                                let IC = 0;
                                return CC.map((CC => ({
                                  entry: CC,
                                  score: by(CC, iC, FC)
                                }))).filter((CC => CC.score > 0)).sort(((CC, FC) => FC.score - CC.score)).filter((CC => !CC.entry.listedUnder || (IC++, IC <= Sy))).slice(0, Py).map((CC => CC.entry))
                              }), [iC, zC]);
                            (0, IC.useEffect)((() => {
                              pC(0)
                            }), [iC]), (0, IC.useEffect)((() => {
                              const CC = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === CC || void 0 === CC || CC.focus()
                              }
                            }), []), (0, IC.useEffect)((() => {
                              var CC, FC;
                              null === (CC = nC.current) || void 0 === CC || null === (FC = CC.querySelector(".Active")) || void 0 === FC || FC.scrollIntoView({
                                block: "nearest"
                              })
                            }), [vC]);
                            const fC = CC => {
                              gC(BF(FC, CC.page, CC.anchor)), wC()
                            };
                            return (0, NC.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: CC => {
                                CC.target === CC.currentTarget && wC()
                              },
                              children: (0, NC.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: CC => {
                                  CC.target !== MC.current && CC.preventDefault()
                                },
                                onKeyDown: CC => {
                                  if ("Escape" === CC.key) wC();
                                  else if ("Tab" === CC.key) {
                                    var FC;
                                    CC.preventDefault(), null === (FC = MC.current) || void 0 === FC || FC.focus()
                                  }
                                },
                                children: [(0, NC.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, NC.jsx)(tC, {
                                    name: "magnifying-glass"
                                  }), (0, NC.jsx)("input", {
                                    ref: MC,
                                    autoFocus: !0,
                                    value: kC,
                                    placeholder: Mc[zC].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": JC.length > 0 ? `DocsSearchResult-${vC}` : void 0,
                                    onChange: CC => {
                                      GC(CC.target.value)
                                    },
                                    onKeyDown: CC => {
                                      if ((0, hc.g)(CC.nativeEvent)) CC.stopPropagation();
                                      else if ("ArrowDown" === CC.key || "ArrowUp" === CC.key) {
                                        CC.preventDefault();
                                        const FC = "ArrowDown" === CC.key ? 1 : -1;
                                        pC((vC + FC + JC.length) % Math.max(JC.length, 1))
                                      } else "Enter" === CC.key && JC[vC] && fC(JC[vC])
                                    }
                                  }), (0, NC.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, NC.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: nC,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!iC && (0, NC.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), JC.map(((CC, FC) => {
                                    var zC;
                                    return (0, NC.jsxs)("li", {
                                      id: `DocsSearchResult-${FC}`,
                                      role: "option",
                                      "aria-selected": FC === vC,
                                      className: cC()("DocsSearchResult", {
                                        Active: FC === vC
                                      }),
                                      onMouseMove: () => {
                                        pC(FC)
                                      },
                                      onClick: () => {
                                        fC(CC)
                                      },
                                      children: [(0, NC.jsx)(tC, {
                                        name: CC.page.icon
                                      }), (0, NC.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, NC.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, NC.jsx)(Zy, {
                                            text: CC.title,
                                            query: iC
                                          }), "Page" === CC.kind && CC.page.badge && (0, NC.jsx)(Qz, {
                                            label: CC.page.badge.label
                                          })]
                                        }), CC.text && (0, NC.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, NC.jsx)(Zy, {
                                            text: xy(CC.text, iC),
                                            query: iC
                                          })
                                        })]
                                      }), (0, NC.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === CC.kind ? "Page" : null !== (zC = CC.listedUnder) && void 0 !== zC ? zC : `${CC.kind} \xb7 ${CC.page.title}`
                                      })]
                                    }, `${CC.page.id}#${CC.anchor}`)
                                  })), iC && 0 === JC.length && (0, NC.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", kC, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Qy(CC, FC) {
                            if (FC < 10) return `${CC.toFixed(1)}s`;
                            const zC = Math.floor(CC);
                            return `${Math.floor(zC/60)}:${String(zC%60).padStart(2,"0")}`
                          }

                          function Dy() {
                            const CC = Hw((CC => CC.track)),
                              FC = Hw((CC => CC.volume)),
                              [zC, wC] = (0, IC.useState)(0),
                              gC = (0, IC.useRef)(tw);
                            if ((0, IC.useEffect)((() => {
                                if (!CC) return;
                                if (wC(Zw()), "playing" !== CC.status) return;
                                let FC = 0;
                                const zC = () => {
                                  wC(Zw()), FC = requestAnimationFrame(zC)
                                };
                                return FC = requestAnimationFrame(zC), () => {
                                  cancelAnimationFrame(FC)
                                }
                              }), [CC]), !CC) return null;
                            const yC = "paused" !== CC.status,
                              kC = Math.min(zC, CC.duration);
                            return (0, NC.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, NC.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, NC.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": yC ? `Pause ${CC.name}` : `Play ${CC.name}`,
                                  onClick: bw,
                                  children: (0, NC.jsx)(tC, {
                                    name: yC ? "pause" : "play"
                                  })
                                }), (0, NC.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, NC.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, NC.jsx)("code", {
                                      children: CC.name
                                    }), (0, NC.jsx)("span", {
                                      children: CC.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, NC.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, NC.jsx)("span", {
                                      children: Qy(kC, CC.duration)
                                    }), (0, NC.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: CC.duration || 1,
                                      step: .01,
                                      value: kC,
                                      disabled: 0 === CC.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Qy(kC,CC.duration)} of ${Qy(CC.duration,CC.duration)}`,
                                      onChange: CC => {
                                        const FC = Number(CC.target.value);
                                        xw(FC), wC(FC)
                                      }
                                    }), (0, NC.jsx)("span", {
                                      children: CC.duration > 0 ? Qy(CC.duration, CC.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, NC.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, NC.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === FC ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === FC ? Ew(gC.current) : (gC.current = FC, Ew(0))
                                    },
                                    children: (0, NC.jsx)(tC, {
                                      name: "volume",
                                      className: cC()({
                                        Muted: 0 === FC
                                      })
                                    })
                                  }), (0, NC.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: FC,
                                    "aria-label": "Volume",
                                    onChange: CC => {
                                      Ew(Number(CC.target.value))
                                    }
                                  })]
                                }), (0, NC.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var FC;
                                    null === (FC = document.querySelector(`[data-docs-track="${CSS.escape(Jw(CC.name,CC.isSong))}"]`)) || void 0 === FC || FC.focus(), Qw()
                                  },
                                  children: (0, NC.jsx)(tC, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var uy = zC(53);
                          const qy = "docsTheme",
                            dy = window.matchMedia("(prefers-color-scheme: light)");

                          function hy() {
                            const [CC, FC] = (0, IC.useState)((() => {
                              const CC = uy.k.getItem(qy);
                              return "dark" === CC || "light" === CC ? CC : null
                            })), [zC, wC] = (0, IC.useState)(dy.matches ? "light" : "dark");
                            (0, IC.useEffect)((() => {
                              const CC = () => {
                                wC(dy.matches ? "light" : "dark")
                              };
                              return dy.addEventListener("change", CC), () => {
                                dy.removeEventListener("change", CC)
                              }
                            }), []);
                            return [null !== CC && void 0 !== CC ? CC : zC, CC => {
                              uy.k.setItem(qy, CC), FC(CC)
                            }]
                          }

                          function Ty(CC) {
                            let {
                              theme: FC,
                              onChange: zC
                            } = CC;
                            const IC = "dark" === FC ? "light" : "dark";
                            return (0, NC.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${IC} theme`,
                              title: `Switch to ${IC} theme`,
                              onClick: () => {
                                zC(IC)
                              },
                              children: (0, NC.jsx)(tC, {
                                name: "dark" === FC ? "moon" : "sun"
                              })
                            })
                          }
                          const By = "https://github.com/Bloxdy/code-api",
                            Xy = "https://discord.gg/playbloxd",
                            my = 180,
                            Ly = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function ly(CC, FC) {
                            const [zC, wC] = (0, IC.useState)("");
                            return (0, IC.useEffect)((() => {
                              if (!FC) return;
                              let zC = 0;
                              const IC = () => {
                                  var IC, cC;
                                  zC = 0;
                                  const gC = FC.getBoundingClientRect().top + my;
                                  let yC = null !== (IC = null === (cC = CC[0]) || void 0 === cC ? void 0 : cC.anchor) && void 0 !== IC ? IC : "";
                                  for (const FC of CC) {
                                    const CC = document.getElementById(FC.anchor);
                                    CC && CC.getBoundingClientRect().top <= gC && (yC = FC.anchor)
                                  }
                                  FC.scrollTop + FC.clientHeight >= FC.scrollHeight - 2 && FC.scrollTop > 0 && CC.length > 0 && (yC = CC[CC.length - 1].anchor), wC(yC)
                                },
                                cC = () => {
                                  zC || (zC = requestAnimationFrame(IC))
                                };
                              return IC(), FC.addEventListener("scroll", cC, {
                                passive: !0
                              }), () => {
                                cancelAnimationFrame(zC), FC.removeEventListener("scroll", cC)
                              }
                            }), [CC, FC]), zC
                          }

                          function ey(CC) {
                            let {
                              basePath: FC,
                              activePage: zC,
                              embedded: IC,
                              onNavigate: wC
                            } = CC;
                            return (0, NC.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: Nc(zC.section, IC).map((CC => (0, NC.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, NC.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: CC.title
                                }), CC.links.map((CC => {
                                  var IC;
                                  let {
                                    pageId: yC,
                                    label: kC
                                  } = CC;
                                  const GC = QF(yC);
                                  return (0, NC.jsxs)(gC.e, {
                                    to: BF(FC, GC),
                                    className: cC()("DocsNavLink", {
                                      Active: GC.id === zC.id
                                    }),
                                    "aria-current": GC.id === zC.id ? "page" : void 0,
                                    onClick: wC,
                                    children: [(0, NC.jsx)(tC, {
                                      name: GC.icon
                                    }), (0, NC.jsxs)("span", {
                                      children: [null !== (IC = null !== kC && void 0 !== kC ? kC : GC.navTitle) && void 0 !== IC ? IC : GC.title, GC.badge && (0, NC.jsx)(Qz, {
                                        label: GC.badge.label
                                      })]
                                    })]
                                  }, GC.id)
                                }))]
                              }, CC.key)))
                            })
                          }

                          function sy(CC) {
                            let {
                              basePath: FC,
                              page: zC
                            } = CC;
                            const IC = (wC = zC.section, EF.filter((CC => CC.section === wC)).flatMap((CC => CC.pageIds)));
                            var wC;
                            const cC = IC.indexOf(zC.id),
                              yC = cC > 0 ? QF(IC[cC - 1]) : null,
                              kC = cC < IC.length - 1 ? QF(IC[cC + 1]) : null;
                            return (0, NC.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [yC ? (0, NC.jsxs)(gC.e, {
                                className: "DocsPagerLink Previous",
                                to: BF(FC, yC),
                                children: [(0, NC.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, NC.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: yC.title
                                })]
                              }) : (0, NC.jsx)("span", {}), kC && (0, NC.jsxs)(gC.e, {
                                className: "DocsPagerLink Next",
                                to: BF(FC, kC),
                                children: [(0, NC.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, NC.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: kC.title
                                })]
                              })]
                            })
                          }

                          function jy(CC) {
                            let {
                              basePath: FC,
                              embedded: zC = !1
                            } = CC;
                            const {
                              pageSlug: wC = "",
                              subPageSlug: GC
                            } = (0, yC.C)(), vC = (0, yC.t)(), pC = (0, yC.u)(), nC = (MC = GC ? `${wC}/${GC}` : wC, ZF.find((CC => CC.slug === MC)));
                            var MC;
                            const [iC, JC] = hy(), [fC, UC] = (0, IC.useState)(null), [SC, PC] = (0, IC.useState)(!1), [WC, VC] = (0, IC.useState)(!1), [aC, HC] = (0, IC.useState)([]), RC = ly(aC, fC), OC = "" === wC && vC.hash ? TF(vC.hash) : null;
                            (0, IC.useEffect)((() => (kC.b.set({
                              musicOnFromPage: !1
                            }), () => {
                              kC.b.set({
                                musicOnFromPage: !0
                              }), Qw()
                            })), []), (0, IC.useEffect)((() => {
                              const CC = CC => {
                                const FC = CC.target;
                                if (FC.closest(".DocsTextDialog")) return;
                                const zC = FC.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(FC.tagName);
                                "k" === CC.key && (CC.metaKey || CC.ctrlKey) || "/" === CC.key && !zC ? (CC.preventDefault(), VC(!0)) : "Escape" === CC.key && PC(!1)
                              };
                              return window.addEventListener("keydown", CC), () => {
                                window.removeEventListener("keydown", CC)
                              }
                            }), []);
                            const bC = (0, IC.useRef)(null);
                            (0, IC.useLayoutEffect)((() => {
                              var CC, FC;
                              if (!fC) return;
                              const zC = bC.current === vC.pathname;
                              bC.current = vC.pathname;
                              const IC = (0, DC.w)(vC.hash),
                                wC = IC ? document.getElementById(IC) : null;
                              if (null === (CC = fC.querySelector(".DocsTargeted")) || void 0 === CC || CC.classList.remove("DocsTargeted"), null === wC || void 0 === wC || null === (FC = wC.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === FC || FC.classList.add("DocsTargeted"), wC) {
                                var cC;
                                const CC = wC.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (cC = wC.closest(".DocsChangelogEntry")) && void 0 !== cC ? cC : wC).scrollIntoView({
                                  block: CC ? "center" : "start",
                                  behavior: zC ? "smooth" : "auto"
                                })
                              } else zC || fC.scrollTo({
                                top: 0
                              })
                            }), [fC, vC.pathname, vC.hash, vC.key]);
                            const xC = (0, IC.useCallback)((() => {
                                PC(!1)
                              }), []),
                              ZC = (0, IC.useCallback)((CC => {
                                pC({
                                  hash: CC
                                })
                              }), [pC]);
                            if (OC) return (0, NC.jsx)(yC.c, {
                              replace: !0,
                              to: BF(FC, OC.page, OC.anchor)
                            });
                            if (!nC) return (0, NC.jsx)(yC.c, {
                              replace: !0,
                              to: FC
                            });
                            const EC = zC ? "div" : "main",
                              QC = Mc[nC.section];
                            return (0, NC.jsx)(Mz.Provider, {
                              value: FC,
                              children: (0, NC.jsx)(iz.Provider, {
                                value: fC,
                                children: (0, NC.jsxs)("div", {
                                  ref: UC,
                                  className: cC()("DocsSite", {
                                    Embedded: zC,
                                    NavOpen: SC
                                  }),
                                  "data-theme": iC,
                                  children: [(0, NC.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, NC.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": SC ? "Close menu" : "Open menu",
                                      "aria-expanded": SC,
                                      onClick: () => {
                                        PC(!SC)
                                      },
                                      children: (0, NC.jsx)(tC, {
                                        name: SC ? "cross" : "menu"
                                      })
                                    }), (0, NC.jsxs)(gC.e, {
                                      to: BF(FC, QF(QC.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, NC.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, NC.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, NC.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: QC.name
                                      })]
                                    }), (0, NC.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        VC(!0)
                                      },
                                      children: [(0, NC.jsx)(tC, {
                                        name: "magnifying-glass"
                                      }), (0, NC.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, NC.jsxs)("kbd", {
                                        children: [Ly ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, NC.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, NC.jsxs)("a", {
                                        href: Xy,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, NC.jsx)(tC, {
                                          name: "discord"
                                        }), (0, NC.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === nC.section && (0, NC.jsxs)("a", {
                                        href: By,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, NC.jsx)(tC, {
                                          name: "external-link"
                                        }), (0, NC.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !zC && (0, NC.jsxs)(gC.e, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, NC.jsx)(tC, {
                                          name: "play"
                                        }), (0, NC.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, NC.jsx)(Ty, {
                                        theme: iC,
                                        onChange: JC
                                      })]
                                    })]
                                  }), (0, NC.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, NC.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, NC.jsx)(ey, {
                                        basePath: FC,
                                        activePage: nC,
                                        embedded: zC,
                                        onNavigate: xC
                                      })
                                    }), (0, NC.jsx)("div", {
                                      className: "DocsNavScrim",
                                      "data-click-sound": "off",
                                      onClick: xC
                                    }), (0, NC.jsxs)(EC, {
                                      className: "DocsMain",
                                      children: [(0, NC.jsx)(Nz.Provider, {
                                        value: nC.section,
                                        children: (0, NC.jsx)(py, {
                                          page: nC,
                                          onTocChange: HC
                                        }, nC.id)
                                      }), (0, NC.jsx)(sy, {
                                        basePath: FC,
                                        page: nC
                                      })]
                                    }), (0, NC.jsx)("aside", {
                                      className: cC()("DocsToc", {
                                        Timeline: "changelog" === nC.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, NC.jsx)(ty, {
                                        isChangelog: "changelog" === nC.layout,
                                        toc: aC,
                                        activeAnchor: RC,
                                        onNavigate: ZC
                                      })
                                    })]
                                  }), (0, NC.jsx)(Dy, {}), WC && (0, NC.jsx)(Ey, {
                                    basePath: FC,
                                    section: nC.section,
                                    onClose: () => {
                                      VC(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 8731: (CC, FC, zC) => {
                          zC.d(FC, {
                            d: () => cC
                          });
                          var IC = zC(81);
                          let wC = null;

                          function cC() {
                            const [CC, FC] = (0, IC.useState)(null);
                            return (0, IC.useEffect)((() => {
                              let CC = !1;
                              return wC ??= Promise.all([zC.e(103), zC.e(102), zC.e(105), zC.e(104), zC.e(106), zC.e(101), zC.e(39), zC.e(180)]).then((() => zC(43774))), wC.then((zC => {
                                CC || FC(zC)
                              }), (CC => {
                                console.error("Could not load the default textures", CC), wC = null
                              })), () => {
                                CC = !0
                              }
                            }), []), CC
                          }
                        }, 8783: (CC, FC, zC) => {
                          zC.d(FC, {
                            b: () => vC,
                            f: () => pC
                          });
                          var IC = zC(8789),
                            wC = zC(29);
                          const cC = .25,
                            gC = .85,
                            yC = .02,
                            kC = .01;

                          function GC(CC, FC, zC, IC, wC, cC, yC) {
                            const {
                              waveform: kC,
                              pitchHz: GC,
                              attackMs: vC,
                              releaseMs: pC,
                              lowpassHz: nC
                            } = zC, MC = wC + IC.durationMs / 1e3, NC = GC * 2 ** (IC.semitones / 12), iC = CC.createOscillator();
                            iC.type = kC, iC.frequency.setValueAtTime(NC, wC), iC.frequency.exponentialRampToValueAtTime(NC * 2 ** (IC.glideSemitones / 12), MC);
                            const tC = wC + Math.min(vC, IC.durationMs) / 1e3,
                              JC = CC.createGain();
                            JC.gain.setValueAtTime(0, wC), JC.gain.linearRampToValueAtTime(cC, tC), JC.gain.linearRampToValueAtTime(cC * gC, Math.max(tC, MC - pC / 1e3)), JC.gain.linearRampToValueAtTime(0, MC);
                            const fC = [iC];
                            if (null !== nC) {
                              const FC = CC.createBiquadFilter();
                              FC.type = "lowpass", FC.frequency.value = nC, fC.push(FC)
                            }
                            fC.push(JC, FC);
                            for (let gC = 1; gC < fC.length; gC++) fC[gC - 1].connect(fC[gC]);
                            return iC.onended = () => {
                              for (const CC of fC.slice(0, -1)) CC.disconnect();
                              yC()
                            }, iC.start(wC), iC.stop(MC), iC
                          }

                          function vC(CC, FC, zC, IC, wC, gC) {
                            if (0 === IC.length) return gC(), () => {};
                            const vC = cC * zC.volume * wC,
                              pC = CC.createGain();
                            pC.connect(FC);
                            const nC = CC.currentTime + yC,
                              MC = new Set;
                            for (const cC of IC) {
                              const FC = GC(CC, pC, zC, cC, nC + cC.atMs / 1e3, vC * cC.level, (() => {
                                MC.delete(FC), 0 === MC.size && (pC.disconnect(), gC())
                              }));
                              MC.add(FC)
                            }
                            return () => {
                              const FC = CC.currentTime;
                              pC.gain.setTargetAtTime(0, FC, kC);
                              for (const CC of MC) try {
                                CC.stop(FC + 5 * kC)
                              } catch {}
                            }
                          }

                          function pC(CC, FC) {
                            var zC;
                            const cC = IC.Howler.ctx,
                              gC = IC.Howler.masterGain;
                            if (!cC || !gC || !wC.b.get("soundOnFromAd")) return () => {};
                            const yC = IC.Howler;
                            return null === (zC = yC._autoResume) || void 0 === zC || zC.call(yC), vC(cC, gC, CC, FC, wC.b.get("soundVolume"), (() => {
                              var CC;
                              null === (CC = yC._autoSuspend) || void 0 === CC || CC.call(yC)
                            }))
                          }
                        }, 8737: (CC, FC, zC) => {
                          zC.d(FC, {
                            e: () => yC,
                            i: () => wC,
                            j: () => kC,
                            k: () => gC,
                            m: () => cC
                          });
                          var IC = zC(2159);
                          const wC = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            cC = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            gC = `${IC.l} lists every page of the Bloxd Code API docs.`;

                          function yC(CC, FC) {
                            return `${CC.url}${encodeURIComponent(FC.toWellFormed())}`
                          }

                          function kC(CC) {
                            const FC = yC(wC, CC);
                            return FC.length <= 3e4 ? {
                              url: FC,
                              sendsPrompt: !0
                            } : {
                              url: new URL(wC.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 8744: (CC, FC, zC) => {
                          function IC(CC) {
                            return `#${[0,1,2].map((FC=>Math.round(Math.min(255,Math.max(0,CC[FC]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function wC(CC) {
                            return [parseInt(CC.slice(1, 3), 16), parseInt(CC.slice(3, 5), 16), parseInt(CC.slice(5, 7), 16)]
                          }
                          zC.d(FC, {
                            c: () => wC,
                            d: () => IC
                          })
                        }, 8789: (CC, FC, zC) => {
                          zC.r(FC), zC.d(FC, {
                            Howl: () => IC.Howl,
                            Howler: () => IC.Howler,
                            howlerOutput: () => pC,
                            howlerResumed: () => OC,
                            musicOutput: () => aC,
                            readyAudioContext: () => xC,
                            resumeHowler: () => RC,
                            whenAudioOutput: () => SC
                          });
                          var IC = zC(8792),
                            wC = zC(1252),
                            cC = zC(1612);
                          const gC = new WeakSet;

                          function yC(CC, FC) {
                            if (gC.has(CC)) return void(CC._state = "loading");
                            const zC = "string" === typeof CC._src ? [CC._src] : CC._src,
                              IC = () => {
                                CC._src = zC.map(cC.k), FC()
                              },
                              wC = CC._webAudio && zC.length > 0 ? (0, cC.p)(zC[0]) : null;
                            if (null === wC) return void IC();
                            const yC = CC._state;
                            CC._state = "loading", gC.add(CC);
                            const kC = performance.now();
                            wC.then((() => {
                              if (gC.delete(CC), "loading" === CC._state) {
                                if (CC._state = yC, performance.now() - kC > 1e3)
                                  for (const FC of CC._sounds) FC._muted ||= !FC._loop;
                                IC()
                              }
                            }))
                          }
                          var kC, GC = zC(8014);
                          const vC = IC.Howler,
                            pC = vC;

                          function nC() {
                            var CC, FC;
                            if (vC.ctx || !vC.usingWebAudio || "undefined" === typeof AudioContext || !(0, GC.m)()) return;
                            const zC = navigator.audioSession;
                            let IC;
                            "auto" === (null === zC || void 0 === zC ? void 0 : zC.type) && (zC.type = "ambient");
                            try {
                              IC = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const wC = IC.createGain();
                            wC.gain.setValueAtTime(vC._muted ? 0 : null !== (CC = vC._volume) && void 0 !== CC ? CC : 1, IC.currentTime), wC.connect(IC.destination), vC.ctx = IC, vC.masterGain = wC, null === (FC = vC._setup) || void 0 === FC || FC.call(vC)
                          }
                          vC._mobileUnloaded = !0;
                          const MC = vC.volume.bind(IC.Howler);
                          vC.volume = function() {
                            return nC(), MC(...arguments)
                          };
                          const NC = vC.mute.bind(IC.Howler);
                          vC.mute = CC => (nC(), NC(CC));
                          const iC = IC.Howl.prototype,
                            tC = iC.init;
                          iC.init = function(CC) {
                            return nC(), tC.call(this, CC)
                          };
                          const JC = iC.load;
                          iC.load = function() {
                            return yC(this, (() => {
                              JC.call(this)
                            })), this
                          };
                          let fC = [];
                          const UC = vC._setup;

                          function SC(CC) {
                            vC.ctx && vC.masterGain ? CC() : fC.push(CC)
                          }

                          function PC() {
                            for (; vC._html5AudioPool.length < vC.html5PoolSize;) {
                              const CC = new Audio;
                              CC._unlocked = !0, vC._releaseHtml5Audio(CC)
                            }
                            for (const FC of vC._howls)
                              if (!FC._webAudio)
                                for (const zC of FC._getSoundIds()) {
                                  var CC;
                                  const IC = null === (CC = FC._soundById(zC)) || void 0 === CC ? void 0 : CC._node;
                                  IC && !IC._unlocked && (IC._unlocked = !0, IC.load())
                                }
                          }
                          vC._setup = function() {
                            if (null === UC || void 0 === UC || UC.call(this), vC.ctx && vC.masterGain && fC.length > 0) {
                              const FC = fC;
                              fC = [];
                              for (const zC of FC) try {
                                zC()
                              } catch (CC) {
                                console.error("Audio output waiter failed", CC)
                              }
                            }
                          }, (0, GC.m)() && (vC._unlockAudio = () => {
                            const CC = vC.ctx;
                            if (vC._audioUnlocked || !CC) return;
                            vC.autoUnlock = !1;
                            const FC = CC.createBuffer(1, 1, 22050);
                            vC._scratchBuffer = FC;
                            const zC = new AbortController;
                            let IC = "afterPaint";
                            const cC = () => {
                                var IC;
                                if (vC._audioUnlocked) return;
                                null === (IC = vC._autoResume) || void 0 === IC || IC.call(vC);
                                const wC = CC.createBufferSource();
                                wC.buffer = FC, wC.connect(CC.destination), wC.start(0), CC.resume().catch((() => {})), wC.onended = () => {
                                  wC.disconnect(0), vC._audioUnlocked = !0, zC.abort();
                                  for (const CC of vC._howls) CC._emit("unlock")
                                }
                              },
                              gC = () => {
                                PC(), cC()
                              },
                              yC = FC => {
                                if (PC(), "inTap" === IC) {
                                  if ("running" === CC.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), cC()
                                } else "afterPaint" === IC && (IC = "queued", (0, wC.c)(FC.timeStamp, (() => {
                                  IC = "inTap", cC()
                                })))
                              };
                            for (const wC of ["touchstart", "touchend"]) document.addEventListener(wC, gC, {
                              capture: !0,
                              signal: zC.signal
                            });
                            for (const wC of GC.e) document.addEventListener(wC, yC, {
                              capture: !0,
                              signal: zC.signal
                            })
                          });
                          let WC = 0;
                          const VC = null === (kC = vC._autoSuspend) || void 0 === kC ? void 0 : kC.bind(IC.Howler);

                          function aC() {
                            xC();
                            const {
                              ctx: CC,
                              masterGain: FC
                            } = vC;
                            return CC && FC ? {
                              ctx: CC,
                              destination: FC,
                              holdAwake: CC => {
                                var FC, zC;
                                (WC += CC ? 1 : -1, CC) ? null === (FC = vC._autoResume) || void 0 === FC || FC.call(vC): null === (zC = vC._autoSuspend) || void 0 === zC || zC.call(vC)
                              },
                              sleep: () => {
                                var FC;
                                if (WC > 0 || "suspending" === vC.state || "running" !== CC.state) return;
                                HC(), null === (FC = vC._autoSuspend) || void 0 === FC || FC.call(vC);
                                const zC = vC._suspendTimer;
                                if (null === zC || void 0 === zC) return;
                                clearTimeout(zC), vC._suspendTimer = null, vC.state = "suspending";
                                const IC = () => {
                                  var CC, FC;
                                  (vC.state = "suspended", vC._resumeAfterSuspend) && (delete vC._resumeAfterSuspend, null === (CC = vC._autoResume) || void 0 === CC || CC.call(vC), null === (FC = vC._autoSuspend) || void 0 === FC || FC.call(vC))
                                };
                                CC.suspend().then(IC, IC)
                              },
                              wake: RC
                            } : null
                          }

                          function HC() {
                            vC._suspendTimer && (clearTimeout(vC._suspendTimer), vC._suspendTimer = null)
                          }

                          function RC() {
                            const CC = vC.ctx;
                            if (CC && "running" !== CC.state) {
                              if ("suspending" === vC.state) return vC._resumeAfterSuspend = !0, void CC.resume().catch((() => {}));
                              HC(), CC.resume().then(bC, (() => {}))
                            }
                          }

                          function OC() {
                            "suspending" !== vC.state ? bC() : vC._resumeAfterSuspend = !0
                          }

                          function bC() {
                            var CC;
                            vC.state = "running";
                            for (const FC of vC._howls) FC._emit("resume");
                            null === (CC = vC._autoSuspend) || void 0 === CC || CC.call(vC)
                          }

                          function xC() {
                            var CC;
                            (vC.volume(), vC.ctx && vC.autoUnlock) && (null === (CC = vC._unlockAudio) || void 0 === CC || CC.call(vC))
                          }
                          VC && (vC._autoSuspend = () => WC > 0 ? IC.Howler : VC()), Promise.all([zC.e(268), zC.e(267)]).then((() => zC(14443))).catch((CC => {
                            console.error("Button click sound failed to load", CC)
                          }))
                        }, 8710: (CC, FC, zC) => {
                          zC.d(FC, {
                            A: () => kF,
                            Ab: () => mC,
                            B: () => fC,
                            Bb: () => lC,
                            Bc: () => FF,
                            C: () => JC,
                            Db: () => eC,
                            Dc: () => hC,
                            F: () => EC,
                            Fc: () => TC,
                            G: () => yF,
                            Gc: () => cF,
                            H: () => NC,
                            Hb: () => LC,
                            I: () => dC,
                            Ic: () => wC,
                            J: () => gF,
                            Jb: () => sC,
                            Kb: () => wF,
                            Lc: () => GF,
                            N: () => tC,
                            Ob: () => zF,
                            P: () => qC,
                            Pb: () => oC,
                            Sb: () => jC,
                            T: () => uC,
                            Wb: () => rC,
                            X: () => gC,
                            Xb: () => KC,
                            Y: () => yC,
                            Z: () => IC,
                            Zb: () => OC,
                            ac: () => bC,
                            bb: () => cC,
                            e: () => aC,
                            eb: () => QC,
                            ec: () => XC,
                            f: () => VC,
                            i: () => PC,
                            ib: () => vF,
                            ic: () => BC,
                            jb: () => nC,
                            l: () => WC,
                            lb: () => MC,
                            m: () => UC,
                            mc: () => YC,
                            nb: () => pC,
                            ob: () => vC,
                            pb: () => kC,
                            q: () => SC,
                            qb: () => DC,
                            qc: () => IF,
                            s: () => iC,
                            ub: () => GC,
                            uc: () => AC,
                            w: () => ZC,
                            wb: () => RC,
                            x: () => xC,
                            xb: () => HC,
                            xc: () => CF
                          });
                          const IC = 42,
                            wC = 33.333333333333336,
                            cC = {
                              AbiVersion: 0,
                              Status: 1,
                              LastError: 2,
                              ErrorCount: 3,
                              FrameIndex: 4,
                              TicksRun: 5,
                              TicksDropped: 6,
                              Alpha: 7,
                              NetOutPtr: 8,
                              NetOutLen: 9,
                              WorkerOutPtr: 10,
                              WorkerOutLen: 11,
                              EventsPtr: 12,
                              EventsLen: 13,
                              ScenePtr: 14,
                              SceneLen: 15,
                              TickIndex: 16,
                              LastErrorDetail: 17,
                              RenderPending: 18,
                              GpuSampled: 19,
                              GpuTimed: 20,
                              GpuFrameUs: 21,
                              TickUs: 22,
                              RenderUs: 23,
                              FirstView: 24,
                              ChunksCancelled: 25,
                              PingSent: 26,
                              NetInKept: 27,
                              FrameDraw: 28,
                              Pacing: 29,
                              PacingLagUs: 30,
                              LoadSteps: 31,
                              NetDrainUs: 32,
                              NetKeptStreak: 33,
                              RenderSendsUs: 34,
                              RenderPrepUs: 35,
                              RenderDrawUs: 36,
                              RenderEmitUs: 37,
                              UploadBytes: 38,
                              UploadImageBytes: 39,
                              UploadLargestImage: 40,
                              GrowthCopyBytes: 41
                            },
                            gC = {
                              NotYet: 0,
                              Drawn: 1,
                              Backstop: 2,
                              HeldBackstop: 3
                            },
                            yC = {
                              NotDrawn: 0,
                              Drawn: 1,
                              Paced: 2
                            },
                            kC = {
                              Refused: 0,
                              Drawn: 1,
                              Paced: 2,
                              NotDrawn: 3
                            },
                            GC = {
                              AheadMask: 15,
                              Defaulted: 128,
                              LagsShift: 8,
                              CountMask: 4095
                            },
                            vC = {
                              TerrainDrawn: 1,
                              ChunkRequested: 2,
                              ChunkStored: 4,
                              MeshLanded: 8,
                              PlayerChunk: 16,
                              WorldgenQueued: 128,
                              WorldgenGenerated: 256,
                              PlaceWaitOut: 512,
                              PlacedLateNear: 1024,
                              PlacedLateFar: 2048
                            },
                            pC = {
                              PlayerBound: 32,
                              JoinPreload: 64,
                              ProgramsAlone: 4096
                            },
                            nC = 22,
                            MC = {
                              ChunksReceived: 0,
                              ChunksStored: 1,
                              JobsSent: 2,
                              JobsDone: 3,
                              JobsInFlight: 4,
                              WorkersLive: 5,
                              WorkersRetired: 6,
                              ViewQueuedPrograms: 7,
                              FirstViewLinkMs: 8,
                              FirstViewTerrainMs: 9,
                              FirstViewHeldMs: 10,
                              FirstViewOtherMs: 11,
                              FirstViewGaps: 12,
                              FirstViewGapMs: 13,
                              WorldgenResults: 14,
                              WorldgenWorkerMs: 15,
                              WorldgenKept: 16,
                              WorldgenReplaced: 17,
                              RequestsWaiting: 18,
                              OldestRequestMs: 19,
                              ChunksWanted: 20,
                              JobsQueued: 21
                            },
                            NC = {
                              Look: 0,
                              Remesh: 1,
                              CameraSet: 2,
                              Break: 3
                            },
                            iC = {
                              Block: 0,
                              CanChange: 1,
                              Rule: 2,
                              Area: 3,
                              Refused: 6,
                              Capture: 12,
                              Undos: 13,
                              UndoAgeMs: 14,
                              AltHeld: 15,
                              BreakHeld: 16,
                              Words: 17
                            },
                            tC = {
                              Default: 0,
                              Cell: 1,
                              Area: 2,
                              Type: 3
                            },
                            JC = {
                              Length: 1,
                              NotFinite: 2,
                              ZeroDirection: 3,
                              OutOfRange: 4,
                              UnknownKind: 5
                            },
                            fC = {
                              SetCamDir: 1,
                              SetCameraZoom: 2,
                              PlayerZoom: 3,
                              ForcedDirection: 4,
                              ScriptedPose: 449
                            },
                            UC = {
                              Leaves: 1,
                              SnowDrop: 2,
                              SnowFlurry: 4,
                              Ice: 8,
                              Fireflies: 16,
                              Water: 32,
                              WaterDrip: 64,
                              CrystalGlint: 128,
                              OreGlint: 256
                            },
                            SC = {
                              LabLow: 0,
                              Default: 1,
                              High: 2,
                              LowPack: 3,
                              Phone: 4,
                              PhoneLowPack: 5
                            },
                            PC = {
                              LowPack: 0,
                              Phone: 0,
                              PhoneLowPack: 0
                            },
                            WC = 16,
                            VC = 524288,
                            aC = 1048576,
                            HC = 8,
                            RC = 1,
                            OC = {
                              Edit: 0,
                              Sent: 1,
                              Done: 2,
                              Failed: 3,
                              Shown: 4,
                              Replaced: 5,
                              Emptied: 6,
                              Stale: 7,
                              Audit: 8
                            },
                            bC = {
                              Empty: 1,
                              OldGeneration: 2,
                              Waiting: 4,
                              KeptLast: 8
                            },
                            xC = 6,
                            ZC = 1,
                            EC = {
                              SetCamDir: 0,
                              Forced: 1,
                              ScriptedTake: 2,
                              ScriptedPose: 3,
                              ScriptedRelease: 4
                            },
                            QC = {
                              KeyDown: 1,
                              KeyUp: 2,
                              MouseMove: 3,
                              MouseDown: 4,
                              MouseUp: 5,
                              Wheel: 6,
                              TouchStart: 7,
                              TouchMove: 8,
                              TouchEnd: 9,
                              TouchCancel: 10,
                              PointerLock: 11,
                              Resize: 12,
                              Focus: 13,
                              Blur: 14,
                              UiPrefs: 15,
                              Binding: 16,
                              UiCapture: 17,
                              Sensitivity: 18,
                              Joystick: 19,
                              TouchButton: 20,
                              TouchZone: 21,
                              Options: 22,
                              AntiCheat: 23,
                              PadAction: 24,
                              PadLook: 25,
                              EnvPrefs: 32
                            },
                            DC = {
                              Frame: 1,
                              Open: 2,
                              Close: 3
                            },
                            uC = {
                              RawMessage: 1,
                              CoreErrors: 2,
                              LocalHurt: 16,
                              AttackHit: 17,
                              HealthChanged: 18,
                              LocalPlayerBound: 19,
                              ConnectionState: 20,
                              ReconnectGrace: 5,
                              GameCalls: 96,
                              JoinPreloadEnded: 6,
                              LocalTeleported: 21,
                              PhysicsType: 22,
                              VehicleEffect: 23,
                              InputAction: 24,
                              ZoomChanged: 25,
                              ZoomDisabled: 26,
                              SendRefused: 27,
                              KeepAliveDue: 28,
                              GameCamera: 29,
                              BhopDisabled: 30,
                              TickEnd: 32,
                              EntitySpawned: 33,
                              EntityDespawned: 34,
                              ChangeBlockFail: 39,
                              ChangeBlockFailEnd: 46,
                              InventoryEvent: 48,
                              HeldItemChanged: 49,
                              ShotDamage: 50,
                              EnchantOffer: 51,
                              UiEvent: 52,
                              EntityInfoChanged: 53,
                              ChunkSlot: 55,
                              PlaySound: 40,
                              SoundPos: 41,
                              SoundSet: 42,
                              SoundFade: 43,
                              SoundStop: 44,
                              SoundReset: 45,
                              EnvLighting: 54,
                              SkyImages: 64,
                              ReplayFailed: 56,
                              ReplayOption: 57,
                              ReplayFilePart: 58,
                              ReplayFileReady: 59,
                              ReplayOpened: 60,
                              ReplayUiEvent: 61,
                              RecorderEvent: 62,
                              Images: 128,
                              ModelRequests: 129,
                              ModelTaken: 130,
                              RenderReload: 3,
                              TerrainTexturesWanted: 4
                            },
                            qC = {
                              EntityInfo: 1,
                              EntityTable: 2,
                              CoreErrors: 4,
                              Other: 8,
                              NetSession: 16,
                              ItemsUi: 32,
                              PlayerHud: 64,
                              GameCalls: 128
                            },
                            dC = 4,
                            hC = 4,
                            TC = 65535,
                            BC = {
                              Open: 1,
                              TooLarge: 2,
                              NothingStaged: 3,
                              NotPlayback: 4,
                              NotOpen: 5,
                              BadValue: 6,
                              Crop: 7,
                              NotLive: 8,
                              ModuleLoad: 9,
                              ModuleTrap: 10,
                              Port: 11
                            },
                            XC = {
                              Busy: 0,
                              Range: 1,
                              OtherBody: 2,
                              TooLarge: 3,
                              Corrupt: 4,
                              Ended: 5
                            },
                            mC = 88,
                            LC = 0,
                            lC = 24,
                            eC = 48,
                            sC = 80,
                            jC = {
                              FilePartDone: 526,
                              FileDone: 527,
                              Control: 528,
                              Prefs: 529,
                              Option: 530,
                              FlyingText: 531,
                              PlayerKilled: 532,
                              Killfeed: 533,
                              Session: 534
                            },
                            KC = {
                              ToggleRecording: 0,
                              SaveClip: 1,
                              ViewerOpened: 2,
                              ViewerClosed: 3
                            },
                            YC = {
                              Clip: 0,
                              Recording: 1,
                              Edited: 2
                            },
                            rC = {
                              RecordingStarted: 0,
                              RecordingStopped: 1,
                              RecordingDiscarded: 2,
                              ClipSaved: 3,
                              ClipEmpty: 4,
                              ClippingNotOn: 5,
                              Disallowed: 6,
                              ClippingOn: 7,
                              ClippingOff: 8,
                              LimitReached: 9,
                              ClipSettingsChanged: 10,
                              SaveBusy: 11,
                              CloseViewerFirst: 12,
                              FileDiscarded: 13,
                              SaveFailed: 14,
                              RecordingTurnedOff: 15
                            },
                            AC = {
                              Cleared: 0,
                              Text: 1,
                              Int: 2,
                              Double: 3
                            },
                            oC = 65535,
                            CF = {
                              FlyingText: 1,
                              PlayerKilled: 2,
                              Killfeed: 3
                            },
                            FF = {
                              None: 0,
                              Paused: 1,
                              Playing: 2,
                              Cropping: 3,
                              Loading: 4
                            },
                            zF = 2,
                            IF = {
                              UiText: 0,
                              Environment: 6,
                              Hud: 12,
                              Count: 19
                            },
                            wF = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
                            cF = {
                              SkyTable: 600,
                              SkyImagesReady: 601,
                              SkyTableHeaderBytes: 8,
                              SkyTableEntryBytes: 92,
                              SkyImagesReadyBytes: 32,
                              KindNone: 0,
                              KindCustom: 1,
                              KindEarth: 2,
                              AddedId: 65534,
                              MaxAdded: 32,
                              CubeFaces: 6,
                              Failed: 0
                            },
                            gF = {
                              Bytes: 88,
                              Inclination: 0,
                              Turbidity: 1,
                              Luminance: 2,
                              Rayleigh: 3,
                              MieCoefficient: 4,
                              MieDirectionalG: 5,
                              Distance: 6,
                              Azimuth: 7,
                              Params: 8,
                              SunPosition: 256,
                              CameraOffsetX: 512,
                              CameraOffsetY: 1024,
                              CameraOffsetZ: 2048,
                              Up: 4096,
                              VertexTint: 8192,
                              UseSunPosition: 16384,
                              Dithering: 32768,
                              InfiniteDistance: 65536,
                              SunPositionAt: 32,
                              CameraOffsetAt: 44,
                              UpAt: 56,
                              VertexTintAt: 68,
                              PresentAt: 80,
                              FlagsAt: 84
                            },
                            yF = {
                              None: 0,
                              InputOverCapacity: 1,
                              InputTruncated: 2,
                              InputUnknownKind: 3,
                              InputNonFinite: 4,
                              NetOverCapacity: 16,
                              NetTruncated: 17,
                              NetOversize: 18,
                              NetBadKind: 19,
                              NetConnUnknown: 20,
                              NetConnBackwards: 21,
                              WorkerOverCapacity: 32,
                              WorkerTruncated: 33,
                              WorkerUnknownKind: 34,
                              TimeNonFinite: 48,
                              TimeBackwards: 49,
                              GameCallThrew: 50,
                              ResumeUnconsumed: 51,
                              CallLogMismatch: 52,
                              TerrainTextureRefused: 53,
                              TerrainTextureMissing: 54,
                              ShaderPackRefused: 55,
                              ReserveTooLarge: 64,
                              ReserveFailed: 65,
                              GrowFailed: 66,
                              EventOversize: 80,
                              OutputFull: 81,
                              StateCorrupt: 128,
                              OriginRefused: 129,
                              CoreBusy: 138,
                              WorldWorldgenRefused: 88,
                              WorldWorldgenResultMalformed: 89,
                              WorldBlockDataInvalid: 90,
                              WorldNetDecode: 96,
                              WorldChunkId: 97,
                              WorldChunkVoxels: 98,
                              WorldChunkLight: 99,
                              WorldSendFailed: 100,
                              WorldEditInvalid: 101,
                              WorldPlayerInvalid: 102,
                              WorldNoVoxels: 103,
                              WorldStoreCorrupt: 224,
                              WorldWorldgenTrapped: 226,
                              WorldRegistryInvalid: 227,
                              WorldStreamStartInvalid: 228,
                              PresentationRigRefused: 160,
                              PresentationSceneRefused: 161,
                              PresentationModelMissing: 162,
                              PresentationAnimDecode: 163,
                              PresentationSettingDecode: 164,
                              PresentationParticleDecode: 165,
                              PresentationNodeUnknown: 166,
                              PresentationStateFull: 167,
                              PresentationBindingUnfit: 168,
                              PresentationClipUnplayable: 169,
                              PresentationObjectOpsDropped: 170,
                              PresentationImageFailed: 171,
                              PresentationDracoFailure: 144,
                              NetNotGameRoom: 184,
                              NetEnvelope: 185,
                              NetMessageDecode: 186,
                              NetNoHandshake: 187,
                              NetRejoin: 188,
                              NetHandshake: 189,
                              NetSchemaDesync: 136,
                              ReplicationUnknownType: 192,
                              ReplicationBadId: 193,
                              ReplicationFull: 194,
                              ReplicationNamesFull: 195,
                              ReplicationRosterFull: 196,
                              ReplicationEffectsFull: 197,
                              ReplicationNoDecoder: 198,
                              ReplicationResetFailed: 137,
                              OptionsMalformed: 56,
                              OptionsRecordBad: 57,
                              ItemsDeadlinesFull: 73,
                              ItemsThrowablesFull: 75,
                              ItemsSendLatchFull: 76,
                              ItemsBadSlotJson: 77,
                              ItemsUnknownItem: 78,
                              ItemsMessageDecode: 79,
                              ItemsRecipeBad: 82,
                              ItemsSendFailed: 83,
                              ItemsMarkerLost: 84,
                              ItemsCallStackFull: 85,
                              ItemsUiDropsFull: 272,
                              ItemsReplayRefused: 273,
                              ApiCmdUnknownKind: 67,
                              ApiCmdBadLength: 68,
                              ApiCmdTruncated: 69,
                              ApiQueryBadArgs: 70,
                              ApiScratchTooLarge: 71,
                              AudioUnknownSound: 86,
                              JobsRefused: 104,
                              JobsResultMalformed: 105,
                              JobsUnknownJob: 106,
                              JobsWorkerIndexInvalid: 107,
                              JobsWorkerOutFull: 108,
                              JobsTablesRefused: 109,
                              JobsVisInputRefused: 110,
                              JobsKeyInvalid: 111,
                              JobsTrapped: 288,
                              JobsTrapGaveUp: 289,
                              JobsTablesRetired: 290,
                              JobsHeapGaveUp: 291,
                              JobsTablesTrapped: 232,
                              JobsWorkerTablesRefused: 233,
                              EffectsUnknownPreset: 256,
                              EffectsParticleCmdBad: 257,
                              EffectsParticleKeysFull: 258,
                              EffectsUnknownAnchor: 259,
                              EffectsGrowingFull: 260,
                              EffectsMessageDecode: 261,
                              EnvUnknownSky: 264,
                              EnvSkyTableBad: 265,
                              EnvSkyRowsRefused: 266,
                              EnvSkyReleasesLost: 267,
                              EnvOverlayRowsRefused: 268,
                              SendsSendRefused: 58,
                              SendsSendMalformed: 59,
                              SendsSendQueueFull: 60,
                              SendsAntiCheatRecordBad: 61,
                              SendsSendFailed: 62,
                              RenderDeviceLost: 176,
                              RenderSceneRowNotDrawn: 177,
                              RenderChunkMeshNotDrawn: 178,
                              RenderShaderPackNotRun: 179,
                              RenderInternal: 180,
                              RenderCaveCullingOff: 181,
                              RenderGlErrorAfterRestore: 182,
                              RenderSerialLinks: 183,
                              RenderOutOfMemory: 200,
                              RenderValidation: 201,
                              RenderSurfaceUnusable: 202,
                              RenderPipelineFailed: 203,
                              RenderStateCorrupt: 204,
                              RenderDeviceUnrecoverable: 205,
                              PlayerMessageDecode: 112,
                              PlayerMovementFailed: 113,
                              PlayerPhysicsFailed: 114,
                              PlayerConfirmQueueFull: 115,
                              PlayerSendFailed: 116,
                              PlayerBadPhysicsState: 117,
                              PlayerBadOverride: 118,
                              PlayerNonFinitePosition: 119,
                              PlayerEventsFull: 120,
                              PlayerMultiplierSetDropped: 121,
                              CameraNonFinite: 126,
                              CameraCmdBad: 127,
                              CameraScriptedPoseRefused: 296,
                              InputBadKey: 122,
                              InputBadAction: 123,
                              InputBadTouch: 124,
                              InputEdgesFull: 125,
                              ReplayDrops: 87,
                              ReplayRecorderDrops: 304
                            },
                            kF = 8,
                            GF = {
                              GameCodeMessage: 4,
                              NewOtherEntitySettings: 23,
                              NewClientOptions: 37,
                              Chat: 64,
                              ChatRemoved: 108,
                              UiRequestPopup: 8,
                              TaskProgress: 9,
                              CustomKillfeed: 15,
                              TopRightHelper: 24,
                              NewUiRequest: 51,
                              PlayerKilled: 61,
                              OverShopInfo: 43,
                              ShowShopTutorial: 76,
                              SetCookie: 0,
                              LeaveValues: 85,
                              CustomAnalyticsEvent: 31,
                              ProgressionEvent: 19,
                              ResourceEvent: 22,
                              LeaderboardResponse: 30,
                              ResumeComplete: 105,
                              ProgressBarUpdate: 33,
                              RemoveMiddleScreenBar: 90,
                              WorldVariation: 5,
                              EditItemCraftingRecipes: 78
                            },
                            vF = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
                        }, 8695: (CC, FC, zC) => {
                          zC.d(FC, {
                            A: () => OC,
                            D: () => bC,
                            F: () => fC,
                            H: () => gC,
                            J: () => yC,
                            N: () => HC,
                            c: () => aC,
                            g: () => SC,
                            h: () => ZC,
                            l: () => xC,
                            m: () => JC,
                            o: () => WC,
                            q: () => UC,
                            t: () => PC,
                            w: () => RC
                          });
                          var IC = zC(8702);
                          const wC = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let cC = wC;

                          function gC(CC) {
                            cC = null !== CC && void 0 !== CC ? CC : wC
                          }

                          function yC() {
                            return cC
                          }
                          const kC = new Set,
                            GC = new Set;
                          let vC = -1;
                          const pC = new Set,
                            nC = new Set;
                          let MC = 0,
                            NC = 0;
                          const iC = new Set,
                            tC = new Set;

                          function JC(CC) {
                            return kC.add(CC), () => {
                              kC.delete(CC)
                            }
                          }

                          function fC(CC, FC) {
                            for (const IC of kC) try {
                              IC(CC)
                            } catch (zC) {
                              FC(zC)
                            }
                          }

                          function UC(CC) {
                            return GC.add(CC), () => {
                              GC.delete(CC)
                            }
                          }

                          function SC(CC, FC) {
                            const zC = vC < 0 ? 0 : CC - vC;
                            vC = CC;
                            for (const wC of GC) try {
                              wC(zC)
                            } catch (IC) {
                              FC(IC)
                            }
                          }

                          function PC(CC) {
                            return pC.add(CC), () => {
                              pC.delete(CC)
                            }
                          }

                          function WC(CC) {
                            return nC.add(CC), () => {
                              nC.delete(CC)
                            }
                          }
                          let VC = 0;

                          function aC(CC) {
                            VC += CC
                          }

                          function HC() {
                            const CC = VC;
                            return VC = 0, CC
                          }

                          function RC(CC) {
                            return iC.add(CC), () => {
                              iC.delete(CC)
                            }
                          }

                          function OC(CC) {
                            return tC.add(CC), () => {
                              tC.delete(CC)
                            }
                          }

                          function bC() {
                            MC = 0, NC = 0, vC = -1
                          }

                          function xC(CC, FC) {
                            if ("paced" === CC) return NC += FC, null;
                            if ("drawn" !== CC && "skipped" !== CC) return null;
                            const zC = FC + NC;
                            return NC = 0, zC
                          }

                          function ZC(CC, FC, zC, wC) {
                            const cC = (0, IC.e)(FC),
                              gC = CC > 0 ? performance.now() : 0;
                            for (let IC = 0; IC < CC; IC++)
                              for (const CC of iC) try {
                                CC()
                              } catch (yC) {
                                wC(yC)
                              }
                            if (CC > 0 && aC(performance.now() - gC), null !== zC) {
                              for (const CC of pC) try {
                                CC(zC)
                              } catch (yC) {
                                wC(yC)
                              }
                              MC += zC
                            }
                            if ("drawn" === FC) {
                              const CC = MC;
                              MC = 0;
                              for (const FC of nC) try {
                                FC(CC)
                              } catch (yC) {
                                wC(yC)
                              }
                            }
                            for (const IC of tC) try {
                              IC(CC, cC)
                            } catch (yC) {
                              wC(yC)
                            }
                          }
                        }, 8717: (CC, FC, zC) => {
                          zC.d(FC, {
                            c: () => kC,
                            d: () => cC,
                            h: () => yC
                          });
                          var IC = zC(5071),
                            wC = zC(8724);

                          function cC(CC) {
                            let {
                              action: FC,
                              flags: zC
                            } = CC;
                            return "mid-fire" === FC && 0 !== (zC & IC.e.AltLeftClick)
                          }
                          const gC = new Set;

                          function yC(CC) {
                            return gC.add(CC), () => {
                              gC.delete(CC)
                            }
                          }

                          function kC(CC) {
                            const FC = wC.c[255 & CC];
                            if (void 0 === FC) return;
                            const zC = CC >>> 8 & 255,
                              cC = {
                                action: FC,
                                down: 0 !== (zC & IC.e.Down),
                                flags: zC,
                                press: CC >>> 16
                              };
                            for (const IC of gC) IC(cC)
                          }
                        }, 8724: (CC, FC, zC) => {
                          zC.d(FC, {
                            c: () => wC,
                            d: () => cC,
                            g: () => gC,
                            k: () => IC,
                            m: () => yC
                          });
                          const IC = {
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
                            wC = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            cC = {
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
                            gC = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            yC = [16]
                        }, 8506: (CC, FC, zC) => {
                          zC.d(FC, {
                            b: () => yC,
                            e: () => gC,
                            g: () => GC
                          });
                          var IC = zC(5071),
                            wC = zC(5074);
                          const cC = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function gC(CC) {
                            return CC instanceof HTMLElement && (!!(CC.isContentEditable || CC instanceof HTMLTextAreaElement || CC instanceof HTMLSelectElement) || CC instanceof HTMLInputElement && !cC.has(CC.type))
                          }

                          function yC(CC) {
                            let FC = null;
                            const zC = zC => {
                                const wC = gC(zC);
                                wC !== FC && (FC = wC, CC(IC.m.UiCapture, IC.z.Keyboard, 0, 0, wC ? IC.z.Keyboard : 0))
                              },
                              wC = CC => {
                                zC(CC.target)
                              },
                              cC = CC => {
                                zC(CC.relatedTarget)
                              },
                              yC = () => {
                                zC(document.activeElement)
                              },
                              kC = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", wC, kC), document.addEventListener("focusout", cC, kC), document.addEventListener("keydown", yC, kC), zC(document.activeElement), () => {
                              document.removeEventListener("focusin", wC, kC), document.removeEventListener("focusout", cC, kC), document.removeEventListener("keydown", yC, kC)
                            }
                          }
                          const kC = new Map;

                          function GC(CC, FC) {
                            var zC;
                            let IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            kC.set(IC, (null !== (zC = kC.get(IC)) && void 0 !== zC ? zC : 0) & ~CC | FC & CC);
                            let cC = 0;
                            for (const wC of kC.values()) cC |= wC;
                            return (0, wC.x)(CC, cC & CC)
                          }
                        }, 8795: (CC, FC, zC) => {
                          function IC(CC) {
                            return {
                              notAfter: CC
                            }
                          }
                          zC.d(FC, {
                            A: () => nC,
                            c: () => kC,
                            g: () => vC,
                            i: () => yC,
                            l: () => IC,
                            m: () => wC,
                            q: () => cC,
                            s: () => gC,
                            w: () => pC
                          });
                          const wC = IC("\\w$."),
                            cC = IC("\\w.,");

                          function gC(CC) {
                            return FC => kC(FC, CC)
                          }

                          function yC(CC) {
                            return FC => !CC.test(FC.input.slice(0, FC.index))
                          }

                          function kC(CC, FC) {
                            return CC.index > 0 && new RegExp(`[${FC}]`).test(CC.input[CC.index - 1])
                          }

                          function GC(CC) {
                            return void 0 !== CC && "function" !== typeof CC
                          }

                          function vC(CC, FC, zC) {
                            return GC(zC) ? iC(CC, FC, zC.notAfter) : NC(CC, FC, zC)
                          }

                          function pC(CC, FC, zC, IC) {
                            let wC = "",
                              cC = 0;
                            for (const gC of vC(CC, FC, zC)) wC += CC.slice(cC, gC.index) + IC(gC), cC = gC.index + gC[0].length;
                            return wC + CC.slice(cC)
                          }

                          function nC(CC, FC, zC) {
                            const IC = [];
                            let wC = 0;
                            for (const cC of vC(CC, FC, zC)) IC.push(CC.slice(wC, cC.index)), wC = cC.index + cC[0].length;
                            return [...IC, CC.slice(wC)]
                          }

                          function MC(CC, FC, zC) {
                            var IC;
                            return zC + (FC.unicode && (null !== (IC = CC.codePointAt(zC)) && void 0 !== IC ? IC : 0) > 65535 ? 2 : 1)
                          }

                          function NC(CC, FC, zC) {
                            const IC = new RegExp(FC.source, `${FC.flags.replace(/[gy]/g,"")}g`),
                              wC = [];
                            for (let cC = IC.exec(CC); cC; cC = IC.exec(CC))
                              if (!zC || zC(cC)) {
                                if (wC.push(cC), !FC.global) break;
                                "" === cC[0] && (IC.lastIndex = MC(CC, FC, IC.lastIndex))
                              } else IC.lastIndex = MC(CC, FC, cC.index);
                            return wC
                          }

                          function iC(CC, FC, zC) {
                            const IC = FC.flags.replace(/[gy]/g, ""),
                              wC = new RegExp(`[^${zC}](?:${FC.source})`, `${IC}g`),
                              cC = [],
                              gC = zC => {
                                const IC = zC.index + zC[0].length;
                                return ("" === zC[0] ? MC(CC, FC, IC) : IC) - 1
                              },
                              yC = new RegExp(`(?:${FC.source})`, `${IC}y`).exec(CC);
                            if (yC) {
                              if (cC.push(yC), !FC.global) return cC;
                              wC.lastIndex = gC(yC)
                            }
                            for (let kC = wC.exec(CC); kC; kC = wC.exec(CC)) {
                              const zC = MC(CC, FC, kC.index) - kC.index;
                              if (kC[0] = kC[0].slice(zC), kC.index += zC, cC.push(kC), !FC.global) break;
                              wC.lastIndex = gC(kC)
                            }
                            return cC
                          }
                        }, 8752: (CC, FC, zC) => {
                          zC.d(FC, {
                            b: () => IC
                          });
                          const IC = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 8653: CC => {
                          CC.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 8661: CC => {
                          CC.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 8658: CC => {
                          CC.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const CC in modules) Object.freeze(modules[CC]);