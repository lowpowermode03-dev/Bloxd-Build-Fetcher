export const id = 112;
export const ids = [112, 135];
export const modules = {
    8597: (UU, pU, aU) => {
        aU.r(pU), aU.d(pU, {
          default: () => gH
        });
        var EU = aU(76),
          cU = aU(1423),
          XU = aU.n(cU),
          dU = aU(2078),
          HU = aU(2082),
          sU = aU(28),
          hU = aU(89),
          DU = aU(8601),
          vU = aU(8612),
          AU = aU(8620),
          nU = aU(5157),
          MU = aU(1455);
        const KU = "/textures/docs/icons";

        function VU(UU) {
          let {
            name: pU,
            isTinted: aU,
            className: EU,
            style: cU
          } = UU;
          const dU = `${KU}/${pU}.png`;
          return aU ? (0, MU.jsxs)("span", {
            className: XU()("DocsPixelIcon", "Tinted", EU),
            "aria-hidden": "true",
            style: cU,
            children: [(0, MU.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${dU}")`,
                WebkitMaskImage: `url("${dU}")`
              }
            }), (0, MU.jsx)("img", {
              src: dU,
              alt: ""
            })]
          }) : (0, MU.jsx)("img", {
            className: XU()("DocsPixelIcon", EU),
            src: dU,
            alt: "",
            "aria-hidden": "true",
            style: cU
          })
        }
        const bU = 1500;

        function CU() {
          const [UU, pU] = (0, EU.useState)(null);
          (0, EU.useEffect)((() => {
            if (null === UU) return;
            const aU = setTimeout((() => {
              pU(null)
            }), bU);
            return () => {
              clearTimeout(aU)
            }
          }), [UU]);
          return [UU, UU => {
            (0, nU.h)(UU).then((() => {
              pU({
                text: UU,
                failed: !1
              })
            }), (aU => {
              console.error("Could not copy to the clipboard", aU), pU({
                text: UU,
                failed: !0
              })
            }))
          }]
        }

        function rU(UU) {
          let {
            text: pU,
            label: aU,
            className: EU
          } = UU;
          const [cU, dU] = CU(), HU = !1 === (null === cU || void 0 === cU ? void 0 : cU.failed);
          return (0, MU.jsxs)("button", {
            type: "button",
            className: XU()("DocsCopyButton", EU, {
              Copied: HU
            }),
            title: "Copy to clipboard",
            "aria-label": aU ? void 0 : `Copy ${pU}`,
            onClick: UU => {
              UU.stopPropagation(), dU(pU)
            },
            children: [(0, MU.jsx)(VU, {
              name: HU ? "check" : "copy"
            }), aU && (0, MU.jsx)("span", {
              children: HU ? "Copied" : null !== cU && void 0 !== cU && cU.failed ? "Copy failed" : aU
            })]
          })
        }
        const TU = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          fU = new RegExp(`(?:${TU}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function WU(UU, pU) {
          let aU = "",
            EU = 0;
          for (; EU < UU.length;) {
            var cU;
            const XU = null !== (cU = UU[EU - 1]) && void 0 !== cU ? cU : " ",
              dU = !/[\w`#.]/.test(XU) ? qU(UU, EU, pU) : 0;
            dU > 0 ? (aU += `\`${UU.slice(EU,EU+dU)}\``, EU += dU) : (aU += UU[EU], EU++)
          }
          return aU
        }

        function qU(UU, pU, aU) {
          var EU;
          const cU = UU.slice(pU),
            XU = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(cU);
          if (XU) return XU[0].length;
          const dU = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(cU);
          if (dU) return dU[0].length;
          fU.lastIndex = 0;
          const HU = fU.exec(cU);
          if (HU) return HU[0].length + FU(cU, HU[0].length);
          const sU = /^!?([A-Za-z_]\w*)/.exec(cU);
          if (!sU) return 0;
          const hU = sU[1],
            DU = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(hU);
          let vU = sU[0].length;
          if ((DU || /^[a-z]/.test(hU)) && "*" === cU[vU] && !/\w/.test(null !== (EU = cU[vU + 1]) && void 0 !== EU ? EU : "")) return vU + 1;
          const AU = /^<[\w<>, ]*>/.exec(cU.slice(vU)),
            nU = vU + (AU && aU.has(hU) ? AU[0].length : 0),
            MU = FU(cU, nU);
          if (MU > 0 && (DU || aU.has(hU))) vU = nU + MU;
          else if (!DU && !RU(hU, aU)) return 0;
          const KU = /^(?:\.[A-Za-z_]\w*)+/.exec(cU.slice(vU));
          return vU + (KU ? KU[0].length : 0)
        }
        const lU = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function RU(UU, pU) {
          return pU.has(UU) && !lU.has(UU) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(UU)
        }

        function FU(UU, pU) {
          if ("(" !== UU[pU]) return 0;
          let aU = 0;
          for (let EU = pU; EU < UU.length; EU++)
            if ("(" === UU[EU]) aU++;
            else if (")" === UU[EU] && (aU--, 0 === aU)) return EU - pU + 1;
          return 0
        }

        function PU(UU, pU) {
          const aU = [];
          let EU = [],
            cU = [],
            XU = !1;
          const dU = () => {
              EU.length > 0 && (aU.push(WU(EU.join(" "), pU)), EU = [])
            },
            HU = () => {
              cU.length > 0 && (aU.push(cU.map((UU => `- ${WU(UU,pU)}`)).join("\n")), cU = []), XU = !1
            };
          for (const sU of UU) {
            const UU = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(sU);
            "" === sU.trim() ? (dU(), HU()) : sU.startsWith("- ") ? (dU(), cU.push(sU.slice(2))) : UU ? (dU(), cU.push(`**${UU[1]}**: ${UU[2]}`)) : /^\s/.test(sU) && cU.length > 0 ? cU[cU.length - 1] += ` ${sU.trim()}` : XU ? cU.push(sU) : /^\w+:$/.test(sU) && 0 === EU.length ? (HU(), EU.push(sU), dU(), XU = !0) : (HU(), EU.push(sU))
          }
          return dU(), HU(), aU.join("\n\n")
        }
        DU.b.registerLanguage("javascript", vU.b), DU.b.registerLanguage("typescript", AU.e), DU.b.registerLanguage("wgsl", (function(UU) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [UU.C_LINE_COMMENT_MODE, UU.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${TU}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const IU = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          ZU = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          xU = 24;

        function zU(UU, pU) {
          const aU = IU[pU];
          return aU ? DU.b.highlight(UU, {
            language: aU
          }).value : UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        }

        function BU(UU) {
          let {
            code: pU,
            lang: aU,
            compact: cU = !1
          } = UU;
          const dU = (0, EU.useMemo)((() => zU(pU, aU)), [pU, aU]),
            HU = pU.split("\n").length,
            sU = !cU && HU > xU + 6,
            [hU, DU] = (0, EU.useState)(!1),
            vU = IU[aU];
          return (0, MU.jsxs)("div", {
            className: XU()("DocsCodeBlock", {
              Compact: cU,
              Collapsed: sU && !hU
            }),
            children: [!cU && (0, MU.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, MU.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: vU ? ZU[vU] : "Text"
              }), (0, MU.jsx)(rU, {
                text: pU,
                label: "Copy"
              })]
            }), (0, MU.jsx)("pre", {
              children: (0, MU.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: dU
                }
              })
            }), sU && (0, MU.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": hU,
              onClick: () => {
                DU(!hU)
              },
              children: [(0, MU.jsx)(VU, {
                name: hU ? "chevron-up" : "chevron-down"
              }), hU ? "Show less" : `Show all ${HU} lines`]
            })]
          })
        }
        var uU = aU(8644);
        var YU = aU(8622);
        const NU = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function LU(UU) {
          const pU = new Map;
          let aU, EU = [],
            cU = !1;
          const XU = () => {
            aU && pU.set(aU.name, aU.lines.join("\n").trimEnd())
          };
          for (const dU of UU.split("\n")) {
            const UU = dU.match(NU);
            cU || dU.startsWith("/*") ? (cU || (XU(), aU = void 0), EU.push(dU), cU = !dU.includes("*/")) : UU ? (XU(), aU = {
              name: UU[1],
              lines: [...EU, dU]
            }, EU = []) : aU && (dU.startsWith(" ") || dU.startsWith("\t") || /^[}\])|]/.test(dU)) ? aU.lines.push(dU) : aU && "" !== dU.trim() && (XU(), aU = void 0)
          }
          return XU(), pU
        }
        var GU = aU(8635),
          SU = aU(8639),
          iU = aU(8641);
        const jU = "# Block Textures\n\nThe 1034 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane, Black One Way Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane, Blue One Way Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane, Brown One Way Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane, Cyan One Way Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane, Gray One Way Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane, Green One Way Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane, Light Blue One Way Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane, Light Gray One Way Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane, Lime One Way Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane, Magenta One Way Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane, Orange One Way Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane, Pink One Way Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane, Purple One Way Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane, Red One Way Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane, White One Way Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane, Yellow One Way Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassBlack`               | `one_way_glass_black.png`                     | Black One Way Glass |\n| `bloxdTextureIdOneWayGlassBlue`                | `one_way_glass_blue.png`                      | Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassBrown`               | `one_way_glass_brown.png`                     | Brown One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOneWayGlassCyan`                | `one_way_glass_cyan.png`                      | Cyan One Way Glass |\n| `bloxdTextureIdOneWayGlassGray`                | `one_way_glass_gray.png`                      | Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassGreen`               | `one_way_glass_green.png`                     | Green One Way Glass |\n| `bloxdTextureIdOneWayGlassLightBlue`           | `one_way_glass_light_blue.png`                | Light Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassLightGray`           | `one_way_glass_light_gray.png`                | Light Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassLime`                | `one_way_glass_lime.png`                      | Lime One Way Glass |\n| `bloxdTextureIdOneWayGlassMagenta`             | `one_way_glass_magenta.png`                   | Magenta One Way Glass |\n| `bloxdTextureIdOneWayGlassOrange`              | `one_way_glass_orange.png`                    | Orange One Way Glass |\n| `bloxdTextureIdOneWayGlassPink`                | `one_way_glass_pink.png`                      | Pink One Way Glass |\n| `bloxdTextureIdOneWayGlassPurple`              | `one_way_glass_purple.png`                    | Purple One Way Glass |\n| `bloxdTextureIdOneWayGlassRed`                 | `one_way_glass_red.png`                       | Red One Way Glass |\n| `bloxdTextureIdOneWayGlassWhite`               | `one_way_glass_white.png`                     | White One Way Glass |\n| `bloxdTextureIdOneWayGlassYellow`              | `one_way_glass_yellow.png`                    | Yellow One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          eU = "bloxdTextureId",
          QU = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;

        function tU(UU) {
          var pU, aU;
          const EU = UU.replace(/\r\n/g, "\n").split("\n"),
            cU = EU.findIndex((UU => UU.startsWith("|")));
          if (-1 === cU) throw new Error("BLOCK_TEXTURES.md has no table");
          const XU = EU.slice(0, cU),
            dU = null === (pU = /^# (.+)$/.exec(null !== (aU = XU[0]) && void 0 !== aU ? aU : "")) || void 0 === pU ? void 0 : pU[1];
          if (!dU) throw new Error("BLOCK_TEXTURES.md has no title");
          const HU = EU.slice(cU + 2).filter((UU => UU.startsWith("|"))).map((UU => {
            var pU;
            const aU = QU.exec(UU);
            if (!aU) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${UU}`);
            return {
              name: aU[1],
              file: aU[2],
              frames: null !== (pU = aU[3]) && void 0 !== pU ? pU : aU[4] ? `to ${aU[4]}` : null,
              blocks: aU[5]
            }
          }));
          return {
            title: dU,
            intro: XU.slice(1).join("\n").trim(),
            textures: HU
          }
        }
        let JU = null;

        function yU() {
          return JU ??= tU(jU), JU
        }

        function kU() {
          return yU().textures
        }

        function oU(UU) {
          return `texture-${UU.slice(eU.length)}`
        }
        const gU = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function mU(UU) {
          return /^fn\b/.test(UU) ? "fn" : /^struct\b/.test(UU) ? "struct" : "const"
        }
        const wU = /^fn (bloxd\w+)\(/;

        function OU(UU) {
          return UU.replace(/^\/\/ ?/, "")
        }

        function Up(UU) {
          const pU = UU.replace(/\r\n/g, "\n").split("\n"),
            aU = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let EU = [],
            cU = null,
            XU = null,
            dU = -2,
            HU = 0;
          const sU = (UU, pU, HU, sU, hU) => {
            const DU = aU.declarations.at(-1);
            var vU;
            "fn" !== UU || null !== cU || 0 !== EU.length || "fn" !== (null === DU || void 0 === DU ? void 0 : DU.kind) || !DU.names.includes(pU) && dU !== sU - 1 || DU.condition !== XU ? (aU.declarations.push({
              kind: UU,
              names: [pU],
              doc: null !== (vU = cU) && void 0 !== vU ? vU : [],
              notes: EU,
              code: HU,
              condition: XU
            }), EU = []) : (DU.code.push(...dU === sU - 1 ? [] : [""], ...HU), DU.names.includes(pU) || DU.names.push(pU));
            cU = null, dU = hU
          };
          for (; HU < pU.length;) {
            const UU = pU[HU];
            if (UU.startsWith("//")) {
              var hU;
              const UU = HU,
                XU = [];
              for (; HU < pU.length && pU[HU].startsWith("//");) XU.push(OU(pU[HU])), HU++;
              if (XU.every((UU => wU.test(UU)))) {
                XU.forEach(((pU, aU) => {
                  sU("hook", wU.exec(pU)[1], [pU], UU + aU, UU + aU)
                }));
                continue
              }
              const dU = null !== (hU = pU[HU]) && void 0 !== hU ? hU : "";
              "" === dU.trim() || dU.startsWith("#") ? 0 === aU.declarations.length && 0 === EU.length && "" === dU.trim() ? aU.intro.push(XU) : EU.push(XU) : cU = XU;
              continue
            }
            if ("" === UU.trim()) {
              HU++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(UU)) {
              XU = UU.trim(), HU++;
              continue
            }
            if ("#endif" === UU.trim()) {
              XU = null, HU++;
              continue
            }
            const dU = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(UU);
            if (dU) {
              var DU;
              cU = dU[2] ? [dU[2]] : null !== (DU = cU) && void 0 !== DU ? DU : [], sU("define", dU[1], [`#define ${dU[1]}`], HU, HU), HU++;
              continue
            }
            const vU = gU.exec(UU);
            if (!vU) throw new Error(`Unexpected line ${HU+1} of a kit .wgsl file: ${UU}`);
            const AU = HU,
              nU = [UU],
              MU = !UU.endsWith("{");
            if (!MU)
              do {
                if (HU++, HU >= pU.length) throw new Error(`${vU[1]}, from line ${AU+1}, never closes`);
                nU.push(pU[HU])
              } while ("}" !== pU[HU]);
            const KU = MU ? [UU.replace(/\s*\{ \.\.\. \}$/, "")] : nU;
            sU(mU(UU), vU[1], KU, AU, HU), HU++
          }
          return aU.endNotes = EU, aU
        }

        function pp(UU) {
          const pU = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? UU.doc.map((UU => `// ${UU}`)) : [], ...UU.code];
          return (UU.condition ? [UU.condition, ...pU, "#endif"] : pU).join("\n")
        }

        function ap(UU) {
          var pU, aU, EU;
          const [cU, ...XU] = UU.split(/^(?=## )/m);
          return {
            title: null !== (pU = null === (aU = /^# (.+)$/m.exec(cU)) || void 0 === aU || null === (EU = aU[1]) || void 0 === EU ? void 0 : EU.trim()) && void 0 !== pU ? pU : "",
            intro: cU.replace(/^# .+\n/m, "").trim(),
            groups: XU.map((UU => {
              var pU;
              const aU = UU.indexOf("\n"),
                EU = UU.slice(3, -1 === aU ? void 0 : aU).trim();
              let cU = -1 === aU ? "" : UU.slice(aU + 1);
              const XU = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(cU);
              return XU && (cU = cU.slice(XU[0].length)), {
                heading: EU,
                from: XU ? null !== (pU = XU[1]) && void 0 !== pU ? pU : "end" : null,
                prose: cU.trim()
              }
            }))
          }
        }

        function Ep(UU) {
          var pU;
          const {
            guide: aU,
            declarations: EU,
            functionNames: cU
          } = UU, XU = UU => UU.map((UU => PU(UU, cU))), dU = new Map;
          let HU = -1;
          for (const AU of aU.groups) {
            if (null === AU.from || "end" === AU.from) continue;
            const UU = EU.findIndex((UU => UU.names.includes(AU.from)));
            if (-1 === UU) throw new Error(`"${aU.title}" starts its group "${AU.heading}" at ${AU.from}, which it doesn't show`);
            if (UU <= HU) throw new Error(`"${aU.title}"'s group "${AU.heading}" starts before the group above it`);
            dU.set(AU.heading, UU), HU = UU
          }
          if (EU.length > 0 && (0 === dU.size || 0 !== Math.min(...dU.values()))) throw new Error(`"${aU.title}" has no group for ${EU[0].names[0]}`);
          const sU = [...dU.values()].sort(((UU, pU) => UU - pU)),
            hU = [];
          for (const AU of aU.groups) {
            const pU = [`## ${AU.heading}`];
            var DU;
            if ("end" === AU.from) pU.push(...XU(null !== (DU = UU.endNotes) && void 0 !== DU ? DU : []));
            const aU = dU.get(AU.heading),
              cU = [];
            if (void 0 !== aU) {
              const dU = sU.find((UU => UU > aU));
              EU.slice(aU, dU).forEach(((aU, EU) => {
                var dU, HU;
                0 === EU && pU.push(...XU(aU.notes), ...XU(null !== (dU = null === (HU = UU.groupNotes) || void 0 === HU ? void 0 : HU.call(UU, aU)) && void 0 !== dU ? dU : []));
                cU.push(cp(aU, 0 === EU ? [] : aU.notes, UU))
              }))
            }
            pU.push(AU.prose, ...cU), hU.push(pU.filter(Boolean).join("\n\n"))
          }
          const vU = [aU.intro, ...XU(null !== (pU = UU.intro) && void 0 !== pU ? pU : [])];
          return [`# ${aU.title}`, vU.filter(Boolean).join("\n\n"), ...hU].join("\n\n") + "\n"
        }

        function cp(UU, pU, aU) {
          var EU, cU;
          const XU = null !== (EU = null === (cU = aU.source) || void 0 === cU ? void 0 : cU.call(aU, UU)) && void 0 !== EU ? EU : pp(UU),
            dU = [UU.doc, ...pU].filter((UU => UU.length > 0)).map((UU => PU(UU, aU.functionNames)));
          return [`### ${UU.names.join(", ")}`, `\`\`\`wgsl\n${XU}\n\`\`\``, ...dU].join("\n\n")
        }
        const Xp = new WeakMap;

        function dp(UU) {
          let pU = Xp.get(UU);
          if (!pU) {
            pU = {
              intro: [],
              cards: []
            };
            for (const aU of UU.blocks) "heading" === aU.kind && 3 === aU.level ? pU.cards.push({
              heading: aU,
              blocks: []
            }) : pU.cards.length > 0 ? pU.cards[pU.cards.length - 1].blocks.push(aU) : pU.intro.push(aU);
            Xp.set(UU, pU)
          }
          return pU
        }

        function Hp(UU, pU, aU) {
          return UU.toLowerCase().includes(aU) || pU.some((UU => (0, uU.k)(UU).toLowerCase().includes(aU)))
        }

        function sp(UU, pU) {
          const {
            cards: aU
          } = dp(UU);
          return !pU || UU.heading.text.toLowerCase().includes(pU) ? aU : aU.filter((UU => Hp(UU.heading.text, UU.blocks, pU)))
        }
        const hp = "shaders",
          Dp = "shaders";
        let vp = null;

        function Ap() {
          return vp ??= {
            api: Up(GU),
            wgsl: Up(SU),
            defaultPack: Up(iU)
          }, vp
        }

        function np() {
          const {
            api: UU,
            wgsl: pU
          } = Ap();
          return new Set([...UU.declarations, ...pU.declarations].filter((UU => "fn" === UU.kind || "hook" === UU.kind)).flatMap((UU => UU.names)))
        }
        const Mp = {
            define: 0,
            const: 1,
            struct: 2
          },
          Kp = [{
            id: hp,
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
            build: UU => {
              const {
                api: pU,
                defaultPack: aU
              } = Ap(), [EU, ...cU] = pU.declarations.filter((UU => "hook" === UU.kind)), XU = new Map(aU.declarations.map((UU => [UU.names[0], UU])));
              return Ep({
                guide: ap(UU),
                intro: EU.notes,
                declarations: [{
                  ...EU,
                  notes: []
                }, ...cU],
                functionNames: np(),
                source: UU => {
                  const pU = XU.get(UU.names[0]);
                  return pU ? pp(pU, !0) : pp(UU)
                },
                groupNotes: UU => {
                  const pU = XU.get(UU.names[0]);
                  return pU && pU.notes.length > 0 ? [pU.notes[pU.notes.length - 1]] : []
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
            build: UU => {
              const {
                api: pU
              } = Ap();
              return Ep({
                guide: ap(UU),
                declarations: pU.declarations.filter((UU => "fn" === UU.kind)),
                intro: pU.intro,
                functionNames: np()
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
            build: UU => {
              const {
                api: pU
              } = Ap(), aU = pU.declarations.filter((UU => void 0 !== Mp[UU.kind])).sort(((UU, pU) => Mp[UU.kind] - Mp[pU.kind]));
              return Ep({
                guide: ap(UU),
                declarations: aU,
                functionNames: np()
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
            build: UU => {
              const {
                wgsl: pU
              } = Ap();
              return Ep({
                guide: ap(UU),
                declarations: pU.declarations,
                intro: pU.intro,
                endNotes: pU.endNotes,
                functionNames: np()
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
                title: UU,
                intro: pU,
                textures: aU
              } = yU(), EU = new Map;
              for (const XU of aU) {
                var cU;
                const UU = XU.name.charAt(eU.length).toUpperCase();
                EU.set(UU, [...null !== (cU = EU.get(UU)) && void 0 !== cU ? cU : [], XU])
              }
              return [`# ${UU}`, pU, ...[...EU].map((UU => {
                let [pU, aU] = UU;
                return [`## ${pU}`, "| Name | File | Blocks |\n|---|---|---|\n" + aU.map((UU => {
                  const pU = UU.frames ? ` (${UU.frames})` : "";
                  return `| \`${UU.name}\` | \`${UU.file}\`${pU} | ${UU.blocks} |`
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
          Vp = Object.fromEntries(Kp.flatMap((UU => UU.file ? [
            [UU.file, UU.id]
          ] : []))),
          bp = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function Cp(UU) {
          return UU.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((UU, pU, aU) => {
            var EU;
            const cU = null !== (EU = Vp[pU]) && void 0 !== EU ? EU : bp[pU];
            if (!cU) throw new Error(`A link to ${pU}, which isn't a docs page`);
            return `](#${cU}${aU?`-${aU}`:""})`
          }))
        }

        function rp(UU) {
          return UU.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${Vp["BLOCK_TEXTURES.md"]})`)
        }

        function Tp(UU) {
          return "methods" === UU || "callbacks" === UU || "settings" === UU
        }
        const fp = {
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
              setterSnippet: (UU, pU) => `api.setClientOption(playerId, "${UU}", ${pU})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (UU, pU) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${UU}", ${pU})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (UU, pU) => `api.setMobSetting(mobId, "${UU}", ${pU})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (UU, pU) => `api.setVehicleSetting(vehicleId, "${UU}", ${pU})`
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
          Wp = {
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

        function qp(UU) {
          return UU.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function lp(UU) {
          let pU = !1;
          return UU.split("\n").map((UU => (UU.startsWith("```") && (pU = !pU), !pU && /^#{3,} /.test(UU) ? UU.slice(1) : UU))).join("\n")
        }

        function Rp(UU, pU, aU) {
          const EU = aU.trimStart(),
            cU = EU.search(/\n\s*\n/);
          if (-1 === cU) throw new Error(`The "${UU}" How-To has a ${pU} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: pU,
            note: EU.slice(0, cU).replace(/\s*\n\s*/g, " ")
          }, EU.slice(cU).trimStart()]
        }

        function Fp(UU) {
          const [pU, ...aU] = UU.markdown.split(/^(?=## )/m), EU = [pU], cU = [];
          for (const dU of aU) {
            var XU;
            const pU = dU.indexOf("\n"),
              aU = dU.slice(3, pU).trim(),
              HU = dU.slice(pU + 1);
            if (!HU.includes("```")) {
              EU.push(dU);
              continue
            }
            const {
              badge: sU,
              ...hU
            } = null !== (XU = Wp[aU]) && void 0 !== XU ? XU : {
              icon: "lightbulb",
              summary: `How to use ${aU.toLowerCase()} in World Code.`
            }, [DU, vU] = sU ? Rp(aU, sU, HU) : [void 0, HU];
            cU.push({
              section: UU.section,
              id: `${UU.id}${aU.split(/[^A-Za-z0-9]+/).map((UU=>UU.charAt(0).toUpperCase()+UU.slice(1))).join("")}`,
              slug: `${UU.slug}-${qp(aU)}`,
              title: aU,
              layout: "article",
              sourceAnchor: (0, uU.v)(aU),
              markdown: `# ${aU}\n\n${lp(vU)}`,
              badge: DU,
              ...hU
            })
          }
          return {
            parent: {
              ...UU,
              markdown: EU.join(""),
              childPageIds: cU.map((UU => UU.id))
            },
            guides: cU
          }
        }

        function Pp(UU) {
          return "readme" === UU ? "getting-started" : qp(UU)
        }
        const Ip = "## Glossary of Referenced Types";

        function Zp(UU) {
          const pU = UU.markdown.indexOf(Ip),
            aU = UU.markdown.indexOf("\n```", pU),
            EU = UU.markdown.indexOf("\n```", aU + 1);
          if (-1 === pU || -1 === aU || -1 === EU) throw new Error(`Getting started has no "${Ip}" section with a code block`);
          const cU = UU.markdown.slice(pU + 31, aU).trim(),
            XU = [...LU(UU.markdown.slice(UU.markdown.indexOf("\n", aU + 1) + 1, EU))].map((UU => {
              let [pU, aU] = UU;
              return `## ${pU}\n\n\`\`\`ts\n${aU}\n\`\`\`\n`
            })),
            dU = UU.markdown.slice(UU.markdown.indexOf("\n", EU + 1) + 1);
          return [{
            ...UU,
            markdown: `${UU.markdown.slice(0,pU)}${dU}`
          }, {
            id: "types",
            slug: "types",
            section: "codeApi",
            title: "Types",
            icon: "tag",
            summary: "The types the API Reference's parameters and return values refer to.",
            layout: "article",
            markdown: `# Types\n\n${cU}\n\n${XU.join("\n")}`
          }]
        }
        const xp = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...YU.d.flatMap((UU => {
            const pU = {
              id: UU.id,
              slug: Pp(UU.id),
              section: "codeApi",
              title: UU.title,
              markdown: UU.content,
              ...fp[UU.id]
            };
            if ("readme" === UU.id) return Zp(pU);
            if ("howTo" === UU.id) {
              const {
                parent: UU,
                guides: aU
              } = Fp(pU);
              return [UU, ...aU]
            }
            return [pU]
          })), ... function() {
            const UU = Kp.map((UU => {
              var pU, aU;
              let {
                id: EU,
                file: cU,
                path: XU,
                source: dU,
                build: HU,
                ...sU
              } = UU;
              const hU = Cp(null !== dU && void 0 !== dU ? dU : ""),
                DU = rp(HU ? HU(hU) : hU),
                vU = null === (pU = /^# (.+)$/m.exec(DU)) || void 0 === pU || null === (aU = pU[1]) || void 0 === aU ? void 0 : aU.trim();
              if (!vU) throw new Error(`The shader docs page ${EU} has no # title`);
              return {
                id: EU,
                slug: XU ? `${Dp}/${XU}` : Dp,
                title: vU,
                markdown: DU,
                section: "shaders",
                ...sU
              }
            }));
            return UU[0].cardPageIds = UU.slice(1).map((UU => UU.id)), UU
          }()],
          zp = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...xp.filter((UU => void 0 !== UU.sourceAnchor)).map((UU => UU.id))]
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
            pageIds: xp.filter((UU => "shaders" === UU.section)).map((UU => UU.id))
          }];

        function Bp(UU) {
          return xp.find((pU => pU.id === UU))
        }
        const Yp = new Map;

        function Np(UU) {
          let pU = Yp.get(UU.id);
          return pU || (pU = (0, uU.A)(UU.markdown, "changelog" === UU.layout ? 3 : 2), Yp.set(UU.id, pU)), pU
        }

        function Lp(UU, pU) {
          return Np(UU).sections.some((UU => UU.heading.anchor === pU || UU.blocks.some((UU => "heading" === UU.kind && UU.anchor === pU))))
        }

        function Gp(UU) {
          const [pU, ...aU] = UU.replace(/^#/, "").split("-"), EU = xp.find((UU => UU.id === pU));
          if (!EU) return null;
          const cU = aU.length > 0 ? (0, uU.v)(aU.join("-")) : "";
          for (const dU of null !== (XU = EU.childPageIds) && void 0 !== XU ? XU : []) {
            var XU;
            const UU = Bp(dU);
            if (UU.sourceAnchor === cU) return {
              page: UU,
              anchor: ""
            };
            if (Lp(UU, cU)) return {
              page: UU,
              anchor: cU
            }
          }
          return {
            page: EU,
            anchor: cU
          }
        }
        const Sp = {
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

        function ip(UU) {
          const pU = (0, uU.s)(UU);
          if (Lp(Bp("welcome"), pU)) return null;
          const aU = Object.hasOwn(Sp, pU) ? Sp[pU] : null;
          if (aU) return {
            page: Bp(aU.pageId),
            anchor: aU.anchor
          };
          const EU = Bp("readme");
          return Lp(EU, pU) ? {
            page: EU,
            anchor: pU
          } : Gp(`#${pU}`)
        }

        function jp(UU, pU) {
          let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const EU = pU.slug ? `${UU}/${pU.slug}` : UU;
          return aU ? `${EU}#${aU}` : EU
        }
        var ep = aU(8649);
        const Qp = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          tp = new Set(["GameApi", "Console", "_TypeOf"]),
          Jp = 4;

        function yp(UU) {
          let pU = UU.length;
          for (; pU > 0 && "" === UU[pU - 1].trim();) pU--;
          return UU.slice(0, pU)
        }

        function kp(UU) {
          var pU;
          const aU = yp(UU);
          if (null === (pU = aU.at(-1)) || void 0 === pU || !pU.trimEnd().endsWith("*/")) return {
            lines: aU,
            doc: ""
          };
          const EU = aU.findLastIndex((UU => UU.startsWith("/**")));
          return -1 === EU ? {
            lines: aU,
            doc: ""
          } : {
            lines: yp(aU.slice(0, EU)),
            doc: aU.slice(EU).join("\n")
          }
        }

        function op(UU) {
          var pU;
          const aU = UU.split("\n"),
            EU = aU.flatMap(((UU, pU) => Qp.test(UU) ? [pU] : []));
          let cU = kp(aU.slice(0, null !== (pU = EU[0]) && void 0 !== pU ? pU : aU.length)).doc;
          return EU.map(((UU, pU) => {
            var XU;
            const dU = kp(aU.slice(UU, null !== (XU = EU[pU + 1]) && void 0 !== XU ? XU : aU.length)),
              HU = {
                name: aU[UU].match(Qp)[1],
                doc: cU,
                lines: dU.lines
              };
            return cU = dU.doc, HU
          }))
        }

        function gp(UU) {
          var pU;
          const aU = UU.match(/^readonly \[([\s\S]*)\]$/);
          return aU ? null !== (pU = aU[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== pU ? pU : [] : null
        }

        function mp(UU) {
          if (!UU.startsWith("{") || !UU.endsWith("}")) return null;
          const pU = {
              keys: [],
              values: []
            },
            aU = UU => {
              const aU = UU.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              aU && (pU.keys.push(aU[1].startsWith('"') ? aU[1] : `"${aU[1]}"`), pU.values.push(aU[2].trim()))
            };
          let EU = 0,
            cU = "";
          for (const XU of UU.slice(1, -1)) "{[(".includes(XU) ? EU++ : "}])".includes(XU) && EU--, ";" === XU && 0 === EU ? (aU(cU), cU = "") : cU += XU;
          return aU(cU), pU
        }

        function wp(UU) {
          const pU = new Map,
            aU = UU.find((UU => "_TypeOf" === UU.name));
          let EU = null;
          const cU = () => {
            if (EU) {
              const UU = EU.lines.join("\n");
              pU.set(EU.name, {
                text: UU,
                members: gp(UU),
                object: mp(UU)
              })
            }
          };
          for (const XU of aU.lines.slice(1, -1)) {
            const UU = XU.match(/^\t([\w$]+): (.+)$/);
            UU ? (cU(), EU = {
              name: UU[1],
              lines: [UU[2]]
            }) : EU && EU.lines.push(XU.replace(/^\t/, ""))
          }
          return cU(), pU
        }

        function Op(UU) {
          return UU.length > Jp ? `\n\t| ${UU.join("\n\t| ")}` : UU.join(" | ")
        }

        function Ua(UU, pU) {
          return UU.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((UU, aU) => {
            var EU;
            const cU = null === (EU = pU.get(aU)) || void 0 === EU ? void 0 : EU.object;
            return cU ? Op(cU.values) : UU
          })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((UU, aU) => {
            var EU, cU;
            const XU = null === (EU = pU.get(aU)) || void 0 === EU || null === (cU = EU.object) || void 0 === cU ? void 0 : cU.values.map(gp);
            return null !== XU && void 0 !== XU && XU.every((UU => null !== UU)) ? Op([...new Set(XU.flat())]) : UU
          })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((UU, aU) => {
            var EU;
            const cU = null === (EU = pU.get(aU)) || void 0 === EU ? void 0 : EU.members;
            return cU ? Op(cU) : UU
          })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((UU, aU) => {
            var EU;
            const cU = null === (EU = pU.get(aU)) || void 0 === EU ? void 0 : EU.object;
            return cU ? Op(cU.keys) : UU
          })).replace(/_TypeOf\["([\w$]+)"\]/g, ((UU, aU) => {
            var EU, cU;
            return null !== (EU = null === (cU = pU.get(aU)) || void 0 === cU ? void 0 : cU.text) && void 0 !== EU ? EU : UU
          }))
        }

        function pa(UU, pU) {
          const aU = Ua(UU.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), pU);
          return [UU.doc, aU].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function aa(UU) {
          const pU = op(UU),
            aU = wp(pU),
            EU = new Map;
          for (const cU of pU) tp.has(cU.name) || EU.has(cU.name) || EU.set(cU.name, pa(cU, aU));
          return EU
        }
        let Ea, ca, Xa;

        function da(UU) {
          const pU = op(UU).find((UU => "GameApi" === UU.name)),
            aU = new Map,
            EU = pU.lines;
          for (let XU = 0; XU < EU.length; XU++) {
            var cU;
            if (!EU[XU].trimStart().startsWith("/**")) continue;
            const UU = XU;
            for (; XU < EU.length && !EU[XU].includes("*/");) XU++;
            const pU = null === (cU = EU[XU + 1]) || void 0 === cU ? void 0 : cU.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
            if (!pU) continue;
            let dU = null;
            const HU = [];
            let sU = "description",
              hU = !1;
            for (const aU of EU.slice(UU, XU + 1).join("\n").split("\n").map((UU => UU.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
              const UU = aU.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
              UU ? (dU = UU[1].trim(), sU = "deprecation") : aU.startsWith("@") ? (sU = "otherTag", hU = !0) : "" === aU.trim() ? hU || (sU = "description", HU.push(aU)) : "deprecation" !== sU || /^[A-Z]/.test(aU.trim()) ? "otherTag" !== sU && (sU = "description", HU.push(aU)) : dU = `${dU} ${aU.trim()}`.trim()
            }
            aU.set(pU[1], {
              deprecation: dU,
              description: HU.join("\n").trim()
            })
          }
          return aU
        }

        function Ha() {
          if (!Xa) {
            Xa = new Map;
            for (const UU of xp) {
              const pU = (0, uU.z)(Np(UU)).flatMap((UU => UU.blocks));
              for (const UU of (0, uU.o)(pU))
                if ("ts" === UU.lang || "typescript" === UU.lang)
                  for (const [pU, aU] of LU(UU.code)) Xa.set(pU, aU)
            }
            for (const [UU, pU] of(Ea ??= aa(ep.default), Ea)) Xa.has(UU) || Xa.set(UU, pU)
          }
          return Xa
        }
        const sa = {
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
          ha = new Map;

        function Da() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            pU = ha.get(UU);
          if (!pU) {
            pU = new Map;
            const aU = (UU, aU) => {
              pU.has(UU) || pU.set(UU, aU)
            };
            for (const pU of xp)
              if (pU.section === UU)
                for (const UU of Np(pU).sections)
                  if (Tp(pU.layout)) aU(UU.heading.text, {
                    pageId: pU.id,
                    anchor: UU.heading.anchor
                  });
                  else if ("wgsl" === pU.layout)
              for (const EU of dp(UU).cards)
                for (const UU of EU.heading.text.split(", ")) aU(UU, {
                  pageId: pU.id,
                  anchor: EU.heading.anchor
                });
            ha.set(UU, pU)
          }
          return pU
        }

        function va(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const aU = "shaders" === pU ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            EU = UU.trim().match(aU);
          return EU ? Da(pU).get(EU[1]) : void 0
        }
        var Aa = aU(1683),
          na = aU(2016);
        const Ma = (0, EU.createContext)("/docs"),
          Ka = (0, EU.createContext)("codeApi"),
          Va = (0, EU.createContext)(null),
          ba = (0, EU.createContext)(!1),
          Ca = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function ra(UU) {
          const pU = UU.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return pU ? pU[1] : null
        }

        function Ta(UU) {
          let {
            colour: pU
          } = UU;
          return (0, MU.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: pU
            },
            "aria-hidden": "true"
          })
        }

        function fa(UU) {
          const pU = [];
          let aU = 0;
          for (const EU of UU.matchAll(Ca)) pU.push(UU.slice(aU, EU.index), (0, MU.jsx)(Ta, {
            colour: EU[0]
          }), EU[0]), aU = EU.index + EU[0].length;
          return pU.push(UU.slice(aU)), pU
        }

        function Wa(UU) {
          let {
            href: pU,
            children: aU
          } = UU;
          const cU = (0, EU.useContext)(Ma);
          if (pU.startsWith("#")) {
            const UU = Gp(pU);
            if (UU) return (0, MU.jsx)(dU.c, {
              to: jp(cU, UU.page, UU.anchor),
              children: (0, MU.jsx)(ba.Provider, {
                value: !0,
                children: aU
              })
            })
          }
          return (0, MU.jsx)("a", {
            href: pU,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, MU.jsx)(ba.Provider, {
              value: !0,
              children: aU
            })
          })
        }

        function qa(UU) {
          let {
            code: pU
          } = UU;
          const aU = (0, EU.useContext)(Ma),
            cU = (0, EU.useContext)(Ka);
          if ((0, EU.useContext)(ba)) return (0, MU.jsx)("code", {
            className: "DocsInlineCode",
            children: pU
          });
          if ("codeApi" === cU && Ha().has(pU)) return (0, MU.jsx)(Pa, {
            type: pU
          });
          const XU = va(pU, cU);
          if (XU) return (0, MU.jsx)(dU.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: jp(aU, Bp(XU.pageId), XU.anchor),
            children: pU
          });
          const HU = ra(pU);
          return (0, MU.jsxs)("code", {
            className: "DocsInlineCode",
            children: [HU && (0, MU.jsx)(Ta, {
              colour: HU
            }), pU]
          })
        }

        function la(UU) {
          let {
            text: pU
          } = UU;
          const aU = [];
          let cU = 0;
          for (const EU of pU.matchAll(uU.i)) {
            EU.index > cU && aU.push(...fa(pU.slice(cU, EU.index)));
            const [, UU, XU, dU, HU, sU] = EU;
            UU ? aU.push((0, MU.jsx)(qa, {
              code: (0, uU.p)(UU, XU)
            })) : dU ? aU.push((0, MU.jsx)("strong", {
              children: (0, MU.jsx)(la, {
                text: dU
              })
            })) : aU.push((0, MU.jsx)(Wa, {
              href: sU,
              children: (0, MU.jsx)(la, {
                text: HU
              })
            })), cU = EU.index + EU[0].length
          }
          return cU < pU.length && aU.push(...fa(pU.slice(cU))), (0, MU.jsx)(MU.Fragment, {
            children: aU.map(((UU, pU) => (0, MU.jsx)(EU.Fragment, {
              children: UU
            }, pU)))
          })
        }
        const Ra = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Fa = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Pa(UU) {
          let {
            type: pU
          } = UU;
          const aU = Ha(),
            cU = [];
          for (const EU of pU.trim().matchAll(Ra)) {
            const [UU, pU, XU, dU, HU] = EU;
            pU ? cU.push((0, MU.jsx)("span", {
              className: "DocsTypeString",
              children: UU
            })) : XU && aU.has(XU) ? cU.push((0, MU.jsx)(Ba, {
              name: XU,
              definition: aU.get(XU)
            })) : XU ? cU.push((0, MU.jsx)("span", {
              className: Fa.has(XU) ? "DocsTypeKeyword" : "DocsTypeName",
              children: UU
            })) : dU ? cU.push((0, MU.jsx)("span", {
              className: "DocsTypeNumber",
              children: UU
            })) : HU ? cU.push(" ") : cU.push((0, MU.jsx)("span", {
              className: "DocsTypePunctuation",
              children: UU
            }))
          }
          return (0, MU.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: cU.map(((UU, pU) => (0, MU.jsx)(EU.Fragment, {
              children: UU
            }, pU)))
          })
        }
        const Ia = 480,
          Za = 6;
        let xa = 0;

        function za(UU, pU) {
          const aU = [...document.querySelectorAll(Aa.c)],
            EU = aU.slice(aU.indexOf(UU) + 1).find((UU => UU.getClientRects().length > 0 && !(null !== pU && void 0 !== pU && pU.contains(UU))));
          return null === EU || void 0 === EU || EU.focus(), void 0 !== EU
        }

        function Ba(UU) {
          let {
            name: pU,
            definition: aU
          } = UU;
          const cU = (0, EU.useContext)(Ma),
            XU = sa[pU],
            HU = (0, EU.useRef)(null),
            sU = (0, EU.useRef)(null),
            DU = (0, EU.useRef)(null),
            [vU, AU] = (0, EU.useState)(!1),
            [nU, KU] = (0, EU.useState)(null),
            bU = (0, EU.useRef)(),
            CU = (0, EU.useContext)(Va),
            [rU] = (0, EU.useState)((() => "DocsTypePopover-" + xa++)),
            TU = () => {
              clearTimeout(bU.current), AU(!0)
            },
            fU = () => {
              clearTimeout(bU.current), bU.current = setTimeout((() => {
                AU(!1)
              }), 120)
            };
          return (0, EU.useEffect)((() => {
            if (!vU) return;
            const UU = UU => {
              if ("Escape" === UU.key) {
                var pU, aU;
                if (null !== (pU = sU.current) && void 0 !== pU && pU.contains(document.activeElement)) null === (aU = HU.current) || void 0 === aU || aU.focus();
                AU(!1)
              }
            };
            return document.addEventListener("keydown", UU), () => {
              document.removeEventListener("keydown", UU)
            }
          }), [vU]), (0, EU.useEffect)((() => () => {
            clearTimeout(bU.current)
          }), []), (0, EU.useLayoutEffect)((() => {
            if (!vU || !HU.current || !sU.current) return void KU(null);
            const UU = HU.current.getBoundingClientRect(),
              pU = sU.current.offsetHeight,
              aU = Math.min(Ia, window.innerWidth - 32),
              EU = Math.min(Math.max(16, UU.left), window.innerWidth - aU - 16),
              cU = UU.bottom + Za + pU < window.innerHeight;
            KU({
              left: EU,
              top: cU ? UU.bottom + Za : Math.max(16, UU.top - Za - pU)
            })
          }), [vU]), (0, MU.jsxs)(MU.Fragment, {
            children: [(0, MU.jsx)("button", {
              type: "button",
              ref: HU,
              className: "DocsTypeLink",
              "aria-expanded": vU,
              "aria-describedby": vU ? rU : void 0,
              onMouseEnter: TU,
              onMouseLeave: fU,
              onFocus: TU,
              onBlur: fU,
              onKeyDown: UU => {
                "Tab" === UU.key && !UU.shiftKey && DU.current && (UU.preventDefault(), DU.current.focus())
              },
              onClick: TU,
              children: pU
            }), vU && (0, hU.createPortal)((0, MU.jsxs)("span", {
              ref: sU,
              id: rU,
              className: "DocsTypePopover",
              role: "tooltip",
              style: nU ? {
                left: nU.left,
                top: nU.top,
                maxWidth: Ia
              } : {
                visibility: "hidden"
              },
              onMouseEnter: TU,
              onMouseLeave: fU,
              onFocus: TU,
              onBlur: fU,
              children: [(0, MU.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, MU.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: pU
                }), XU && (0, MU.jsxs)(dU.c, {
                  ref: DU,
                  className: "DocsTypePopoverLink",
                  to: jp(cU, Bp(XU)),
                  onClick: () => {
                    AU(!1)
                  },
                  onKeyDown: UU => {
                    if ("Tab" === UU.key) {
                      var pU;
                      if (UU.preventDefault(), UU.shiftKey || !HU.current || !za(HU.current, sU.current)) null === (pU = HU.current) || void 0 === pU || pU.focus();
                      UU.shiftKey || AU(!1)
                    }
                  },
                  children: [Bp(XU).title, (0, MU.jsx)(VU, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, MU.jsx)(BU, {
                lang: "ts",
                code: aU,
                compact: !0
              })]
            }), null !== CU && void 0 !== CU ? CU : (0, na.d)())]
          })
        }

        function ua(UU) {
          let {
            label: pU,
            isTitle: aU = !1
          } = UU;
          return (0, MU.jsx)("span", {
            className: XU()("DocsBadge", {
              Title: aU
            }),
            children: pU
          })
        }
        var Ya = aU(951),
          Na = aU(8652),
          La = aU(8655),
          Ga = aU(8658);
        const Sa = {
          progressBar: {
            RX: 30,
            FX: .075,
            PX: 5,
            IX: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            ZX: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            zX: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            BX: !0,
            scale: 3,
            rotation: 15,
            uX: !1
          },
          gravityBar: {
            RX: 30,
            NX: .25,
            LX: 3,
            GX: .8,
            gravity: 1,
            SX: 1.5,
            iX: 8,
            jX: 4,
            IX: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            QX: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            JX: 5,
            yX: 1200,
            kX: .15,
            oX: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };

        function ia(UU) {
          const pU = UU.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);
          return pU && Object.hasOwn(Sa, pU[1]) ? pU[1] : null
        }
        var ja = aU(467),
          ea = aU(2733);

        function Qa(UU) {
          return UU.startsWith("fa-")
        }
        const ta = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          Ja = {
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

        function ya(UU) {
          return "string" === typeof UU ? "text" : "entityName" in UU || "translationKey" in UU ? "other" : (0, ja.Yb)(UU) ? "progressBar" : (0, ja.Wb)(UU) ? "keyBinding" : "icon" in UU ? "icon" : "str" in UU && "string" === typeof UU.str ? "text" : "other"
        }
        const ka = [{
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
          oa = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...ka],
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
                options: ea.h
              },
              isRequired: !0
            }, ...ka],
            other: []
          };

        function ga(UU) {
          return "string" === typeof UU ? {
            str: UU
          } : UU
        }

        function ma(UU, pU) {
          let aU = ga(UU);
          for (const EU of pU) aU = aU && "object" === typeof aU ? aU[EU] : void 0;
          return aU
        }

        function wa(UU) {
          const pU = Object.keys(UU);
          return "string" === typeof UU.str && 1 === pU.length ? UU.str : UU
        }

        function Oa(UU, pU, aU) {
          const EU = (UU, cU) => {
            var XU;
            const dU = pU[cU],
              HU = {
                ...UU
              };
            if (cU === pU.length - 1) return void 0 === aU ? delete HU[dU] : HU[dU] = aU, HU;
            const sU = EU(null !== (XU = UU[dU]) && void 0 !== XU ? XU : {}, cU + 1);
            return 0 === Object.keys(sU).length ? delete HU[dU] : HU[dU] = sU, HU
          };
          return wa(EU(ga(UU), 0))
        }

        function UE(UU, pU) {
          const aU = ya(UU),
            EU = oa[aU].find((UU => UU.path.join(".") === pU.join("."))),
            cU = null !== EU && void 0 !== EU && EU.isRequired && "other" !== aU ? ma(Ja[aU], pU) : void 0;
          return Oa(UU, pU, cU)
        }

        function pE(UU) {
          switch (ya(UU)) {
            case "text":
              return String(ma(UU, ["str"]));
            case "icon":
              return String(ma(UU, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(ma(UU,["progress"])))}%`;
            case "keyBinding":
              return String(ma(UU, ["action"]));
            case "other":
              return JSON.stringify(UU)
          }
        }
        const aE = /^[A-Za-z_$][\w$]*$/;

        function EE(UU) {
          if (Array.isArray(UU)) return `[${UU.map(EE).join(", ")}]`;
          if (UU && "object" === typeof UU) {
            const pU = Object.entries(UU).map((UU => {
              let [pU, aU] = UU;
              return `${aE.test(pU)?pU:JSON.stringify(pU)}: ${EE(aU)}`
            }));
            return 0 === pU.length ? "{}" : `{ ${pU.join(", ")} }`
          }
          return JSON.stringify(UU)
        }

        function cE(UU) {
          const pU = UU.map(EE),
            aU = `[${pU.join(", ")}]`;
          return aU.length <= 60 ? aU : `[\n${pU.map((UU=>`    ${UU},`)).join("\n")}\n]`
        }
        const XE = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function dE(UU) {
          let pU = "";
          for (let cU = 0; cU < UU.length; cU++) {
            const XU = UU[cU];
            if ("\\" === XU) {
              var aU;
              const EU = null !== (aU = UU[cU + 1]) && void 0 !== aU ? aU : "";
              pU += "'" === EU ? "'" : XU + EU, cU++
            } else if ('"' === XU) pU += '\\"';
            else {
              var EU;
              pU += null !== (EU = XE[XU]) && void 0 !== EU ? EU : XU
            }
          }
          return `"${pU}"`
        }

        function HE(UU) {
          let pU = "",
            aU = "",
            EU = 0;
          const cU = () => {
            pU += aU.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), aU = ""
          };
          for (; EU < UU.length;) {
            const XU = UU.slice(EU).search(/["'`]|\/\//);
            if (-1 === XU) {
              aU += UU.slice(EU);
              break
            }
            aU += UU.slice(EU, EU + XU);
            const dU = EU + XU,
              HU = UU[dU];
            if ("/" === HU) {
              const pU = UU.indexOf("\n", dU);
              EU = -1 === pU ? UU.length : pU;
              continue
            }
            if (cU(), "`" === HU) throw new Error("Use quotes rather than template strings.");
            let sU = dU + 1;
            for (; sU < UU.length && UU[sU] !== HU;) sU += "\\" === UU[sU] ? 2 : 1;
            if (sU >= UU.length) throw new Error("A string is missing its closing quote.");
            const hU = UU.slice(dU + 1, sU);
            pU += dE(hU), EU = sU + 1
          }
          return cU(), JSON.parse(pU)
        }

        function sE(UU) {
          if ("string" === typeof UU) return !0;
          if (!UU || "object" !== typeof UU || Array.isArray(UU)) return !1;
          const pU = UU;
          return "ProgressBar" === pU.type ? "number" === typeof pU.progress : "StyledKeyBinding" === pU.type ? ea.h.includes(pU.action) : "string" === typeof pU.icon || "string" === typeof pU.str || "string" === typeof pU.entityName || "string" === typeof pU.translationKey
        }

        function hE(UU) {
          let pU;
          try {
            pU = HE(UU.trim())
          } catch (EU) {
            return {
              parts: null,
              error: EU instanceof SyntaxError ? "This isn't a valid array yet." : EU.message
            }
          }
          if (!Array.isArray(pU)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const aU = pU.findIndex((UU => !sE(UU)));
          return -1 !== aU ? {
            parts: null,
            error: `Part ${aU+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: pU,
            error: null
          }
        }
        const DE = 1 / Ya.f.clientTicksPerSecond,
          vE = 700,
          AE = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          nE = {
            progressBar: Sa.progressBar.ZX,
            timedClick: Sa.timedClick.icon,
            gravityBar: Sa.gravityBar.icon,
            precisionBar: Sa.precisionBar.icon,
            rhythmClick: Sa.rhythmClick.icon
          };

        function ME(UU) {
          let {
            type: pU
          } = UU;
          const [aU, cU] = (0, EU.useState)("ready"), [dU, HU] = (0, EU.useState)(1), [sU, hU] = (0, EU.useState)(!0), DU = (0, EU.useRef)(null), vU = (0, EU.useRef)(null), AU = (0, EU.useRef)(null), nU = (0, EU.useRef)(new Set), KU = (0, EU.useRef)(!1), bU = nE[pU], CU = (0, EU.useMemo)((() => ({
            getState: () => {
              var UU, pU;
              return null !== (UU = null === (pU = AU.current) || void 0 === pU ? void 0 : pU.getState()) && void 0 !== UU ? UU : AE
            },
            onFrame: UU => (nU.current.add(UU), () => {
              nU.current.delete(UU)
            })
          })), []);
          (0, EU.useEffect)((() => {
            const UU = DU.current,
              pU = vU.current;
            if (!UU || !pU) return;
            const aU = new ResizeObserver((() => {
              HU(UU.clientWidth / Math.max(1, pU.offsetWidth))
            }));
            return aU.observe(UU), () => {
              aU.disconnect()
            }
          }), []), (0, EU.useEffect)((() => {
            var UU;
            if ("playing" !== aU) return;
            let EU = !1;
            const XU = new Ga.i[pU](Sa[pU], (UU => {
              EU = !0, hU(!1), cU(UU ? "succeeded" : "failed")
            }), (() => {}));
            AU.current = XU;
            let dU = 0,
              HU = performance.now(),
              sU = requestAnimationFrame((function UU(pU) {
                for (dU += Math.min(.25, (pU - HU) / 1e3), HU = pU; dU >= DE && !EU;) dU -= DE, XU.handleTick(DE);
                for (const aU of nU.current) aU();
                EU || (sU = requestAnimationFrame(UU))
              }));
            return null === (UU = DU.current) || void 0 === UU || UU.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(sU), XU.tearDown(), AU.current = null, KU.current = !1
            }
          }), [aU, pU]), (0, EU.useEffect)((() => {
            if (sU) return;
            const UU = setTimeout((() => {
              hU(!0)
            }), vE);
            return () => {
              clearTimeout(UU)
            }
          }), [sU]);
          const rU = UU => {
            var pU;
            "playing" === aU && KU.current !== UU && (KU.current = UU, null === (pU = AU.current) || void 0 === pU || pU.handleMouseInput(UU))
          };
          return (0, MU.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, MU.jsxs)("div", {
              ref: DU,
              className: XU()("DocsQteStage", {
                Playing: "playing" === aU
              }),
              "data-click-sound": "off",
              tabIndex: "playing" === aU ? 0 : -1,
              role: "playing" === aU ? "button" : void 0,
              "aria-label": "playing" === aU ? `${pU} quick time event: click or press Space` : void 0,
              onPointerDown: UU => {
                0 === UU.button && rU(!0)
              },
              onPointerUp: () => {
                rU(!1)
              },
              onPointerLeave: () => {
                rU(!1)
              },
              onPointerCancel: () => {
                rU(!1)
              },
              onKeyDown: UU => {
                "playing" !== aU || " " !== UU.key && "Enter" !== UU.key || (UU.preventDefault(), rU(!0))
              },
              onKeyUp: UU => {
                "playing" !== aU || " " !== UU.key && "Enter" !== UU.key || rU(!1)
              },
              children: [(0, MU.jsx)("div", {
                ref: vU,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${dU})`
                },
                children: "playing" === aU && (0, MU.jsx)(La.b.Provider, {
                  value: CU,
                  children: (0, MU.jsx)(Na.d, {
                    qte: {
                      type: pU,
                      parameters: Sa[pU]
                    }
                  })
                })
              }), "playing" !== aU && (0, MU.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== aU && (0, MU.jsxs)("div", {
                  className: XU()("DocsQteResult", "succeeded" === aU ? "Succeeded" : "Failed"),
                  children: [(0, MU.jsx)(VU, {
                    name: "succeeded" === aU ? "check" : "cross",
                    isTinted: !0
                  }), (0, MU.jsx)("span", {
                    children: "succeeded" === aU ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, MU.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !sU,
                  onClick: () => {
                    cU("playing")
                  },
                  children: [(0, MU.jsx)(VU, {
                    name: "ready" === aU ? "play" : "replay"
                  }), (0, MU.jsx)("span", {
                    children: "ready" === aU ? `Try ${pU}` : "Play again"
                  })]
                })]
              })]
            }), bU && !Qa(bU) && (0, MU.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, MU.jsx)("code", {
                children: bU
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function KE(UU) {
          let {
            level: pU,
            text: aU,
            anchor: EU,
            className: cU
          } = UU;
          const dU = `h${Math.min(pU,6)}`;
          return (0, MU.jsxs)(dU, {
                id: EU,
                className: XU()("DocsHeading", cU),
                children: [(0, MU.jsx)(la, {
                      text: aU
                    }), (0, MU.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${EU}`,
                        "aria-label": `Link to ${aU.replace(/`/g,"")}`,children:"#"})]})}function VE(UU){let{items:pU,ordered:aU}=UU;const EU=aU?"ol":"ul";return(0,MU.jsx)(EU,{className:"DocsList",children:pU.map(((UU,pU)=>(0,MU.jsxs)("li",{children:[(0,MU.jsx)(la,{text:UU.text}),UU.children.length>0&&(0,MU.jsx)(VE,{items:UU.children,ordered:aU})]},pU)))})}function bE(UU){const pU=UU[0],aU="paragraph"===(null===pU||void 0===pU?void 0:pU.kind)?pU.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(aU)?"warning":/^\*\*(tip|prefer)/.test(aU)?"tip":"note"}function CE(UU){let{block:pU}=UU;switch(pU.kind){case"heading":return(0,MU.jsx)(KE,{level:pU.level,text:pU.text,anchor:pU.anchor});case"paragraph":return(0,MU.jsx)("p",{children:(0,MU.jsx)(la,{text:pU.text})});case"code":{const UU="ts"===pU.lang?ia(pU.code):null;return(0,MU.jsxs)(MU.Fragment,{children:[(0,MU.jsx)(BU,{code:pU.code,lang:pU.lang}),UU&&(0,MU.jsx)(ME,{type:UU})]})}case"table":return(0,MU.jsx)("div",{className:"DocsTableScroll",children:(0,MU.jsxs)("table",{className:"DocsTable",children:[(0,MU.jsx)("thead",{children:(0,MU.jsx)("tr",{children:pU.header.map(((UU,pU)=>(0,MU.jsx)("th",{children:(0,MU.jsx)(la,{text:UU})},pU)))})}),(0,MU.jsx)("tbody",{children:pU.rows.map(((UU,pU)=>(0,MU.jsx)("tr",{children:UU.map(((UU,pU)=>(0,MU.jsx)("td",{children:(0,MU.jsx)(la,{text:UU})},pU)))},pU)))})]})});case"list":return(0,MU.jsx)(VE,{items:pU.items,ordered:pU.ordered});case"quote":return(0,MU.jsx)("aside",{className:XU()("DocsCallout",bE(pU.blocks)),children:(0,MU.jsx)(rE,{blocks:pU.blocks})});case"image":return(0,MU.jsx)("img",{className:"DocsImage",src:pU.src,alt:pU.alt,loading:"lazy"});case"rule":return(0,MU.jsx)("hr",{className:"DocsRule"})}}function rE(UU){let{blocks:pU}=UU;return(0,MU.jsx)(MU.Fragment,{children:pU.map(((UU,pU)=>(0,MU.jsx)(CE,{block:UU},pU)))})}var TE=aU(8627),fE=aU(8633);function WE(UU){const pU={entries:[],legend:[],notes:[],examples:[]};let aU=!1;for(const XU of UU.split(/\r?\n/).slice(1)){if(XU.startsWith("#")){const UU=XU.replace(/^# ?/,""),EU=UU.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);EU?pU.legend.push({code:EU[1],meaning:EU[2],usage:EU[3].trim()}):/^Examples:/.test(UU.trim())?aU=!0:aU&&UU.trim()?pU.examples.push(UU.trim()):UU.trim()&&!/^\s/.test(UU)&&pU.notes.push(UU.trim());continue}const UU=XU.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var EU,cU;if(UU)pU.entries.push({name:UU[1],variants:null!==(EU=null===(cU=UU[2])||void 0===cU?void 0:cU.split(","))&&void 0!==EU?EU:[]})}return pU}function qE(UU){return"blocks"===UU||"items"===UU}const lE=new Map;function RE(UU){let pU=lE.get(UU);return pU||(pU=WE("blocks"===UU?TE:fE),lE.set(UU,pU)),pU}function FE(UU){return RE(UU).entries.map((UU=>UU.name))}function PE(UU){let{className:pU,value:aU,placeholder:EU,label:cU,onChange:XU,count:dU,children:HU}=UU;return(0,MU.jsxs)("div",{className:pU,children:[(0,MU.jsx)(VU,{name:"magnifying-glass"}),(0,MU.jsx)("input",{type:"search",value:aU,placeholder:EU,"aria-label":cU,onChange:UU=>{XU(UU.target.value)}}),HU,dU&&(0,MU.jsxs)("span",{className:"DocsFilterCount",children:[dU.visible," of ",dU.total]})]})}var IE=aU(1932);function ZE(UU){const pU=UU.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return pU?pU[2]:null}function xE(UU){return"paragraph"===UU.kind&&""===UU.text.trim()}function zE(UU){const pU={name:UU.heading.text,description:[],params:[],returns:null};let aU="description";for(const cU of UU.blocks)if(!xE(cU))if("heading"===cU.kind&&/^Parameters:?$/.test(cU.text))aU="params";else if("heading"===cU.kind&&/^Returns:?$/.test(cU.text))aU="returns",pU.returns={type:"",description:[]};else if("params"!==aU||"table"!==cU.kind){if("returns"===aU&&"paragraph"===cU.kind&&""===pU.returns.type){const UU=ZE(cU.text);if(null!==UU){pU.returns.type=UU.replaceAll("\\|","|");continue}}"returns"===aU?pU.returns.description.push(cU):pU.description.push(cU)}else for(const[UU,aU,XU]of cU.rows){var EU;pU.params.push({name:UU,type:null!==(EU=ZE(aU))&&void 0!==EU?EU:aU,description:null!==XU&&void 0!==XU?XU:""})}return pU}const BE=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function uE(UU){const pU={name:UU.heading.text,type:"",defaultValue:null,example:null,description:[]};for(const EU of UU.blocks){var aU;if(xE(EU))continue;const UU="paragraph"===EU.kind?EU.text.match(BE):null;if(!UU){pU.description.push(EU);continue}const cU=null!==(aU=ZE(UU[2]))&&void 0!==aU?aU:UU[2];"Type"===UU[1]?pU.type=cU:"Default"===UU[1]?pU.defaultValue=cU:""!==cU&&(pU.example=cU)}return pU.type?pU:null}function YE(UU){return UU.filter((UU=>!xE(UU)))}const NE=/^[\w][\w .'&!:()-]*$/,LE=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function GE(UU){var pU;if("code"===UU.kind&&"text"===UU.lang){const pU=UU.code.split("\n").map((UU=>UU.trim())).filter(Boolean);return pU.length>0&&pU.every((UU=>NE.test(UU)))?pU.map((UU=>({name:UU}))):null}return"paragraph"===UU.kind&&LE.test(UU.text.trim())?[...UU.text.matchAll(/`([ ^ `]+)` / g)].flatMap((UU => UU[1].split(/,\s*/).map((UU => ({
                              name: UU.trim()
                            }))))): "table" === UU.kind && null !== (pU = UU.header[0]) && void 0 !== pU && pU.startsWith("Song") ? UU.rows.map((UU => {
                              let [pU, aU] = UU;
                              return {
                                name: pU.replace(/`/g, ""),
                                caption: aU
                              }
                            })) : null
                          }

                          function SE(UU) {
                            const pU = [];
                            for (const aU of UU) {
                              const UU = GE(aU),
                                EU = pU.at(-1),
                                cU = "table" === aU.kind;
                              UU ? "names" === (null === EU || void 0 === EU ? void 0 : EU.kind) && EU.isSongs === cU ? EU.names.push(...UU) : pU.push({
                                kind: "names",
                                names: UU,
                                isSongs: cU
                              }) : pU.push({
                                kind: "block",
                                block: aU
                              })
                            }
                            return pU
                          }
                          const iE = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function jE(UU, pU) {
                            return `${iE[UU]}-${(0,uU.v)(pU)}`
                          }
                          const eE = new WeakMap;

                          function QE(UU, pU, aU) {
                            let EU = eE.get(pU);
                            if (!EU) {
                              EU = new Map;
                              const aU = new Set;
                              for (const cU of (0, uU.z)(pU)) {
                                const pU = SE(YE(cU.blocks)).map((pU => {
                                  if ("block" === pU.kind) return pU;
                                  return {
                                    kind: "names",
                                    names: pU.names.map((pU => {
                                      var EU, XU;
                                      const dU = jE(UU, pU.name);
                                      let HU = dU;
                                      for (let UU = 2; aU.has(HU); UU++) HU = `${dU}-${UU}`;
                                      return aU.add(HU), {
                                        ...pU,
                                        anchor: HU,
                                        heading: null !== (EU = null === (XU = cU.heading) || void 0 === XU ? void 0 : XU.text) && void 0 !== EU ? EU : ""
                                      }
                                    })),
                                    isSongs: pU.isSongs
                                  }
                                }));
                                EU.set(cU.blocks, pU)
                              }
                              eE.set(pU, EU)
                            }
                            const cU = EU.get(aU);
                            if (!cU) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return cU
                          }
                          const tE = "/textures/docs/skinPreviews",
                            JE = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];

                          function yE(UU, pU) {
                            return `${UU}-${pU}`
                          }

                          function kE(UU, pU) {
                            const aU = JE.find((pU => UU.startsWith(pU.heading)));
                            return aU ? yE(aU.prefix, pU) : null
                          }
                          var oE = aU(4802),
                            gE = aU(4816);

                          function mE(UU) {
                            return Object.hasOwn(oE.c, UU) ? oE.c[UU] : null
                          }
                          const wE = {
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
                            blendMode: gE.e.Standard
                          };

                          function OE(UU, pU, aU) {
                            return pU + (aU - pU) * UU()
                          }

                          function Uc(UU, pU, aU) {
                            return UU + (pU - UU) * aU
                          }

                          function pc(UU) {
                            return UU.length > 0 && "timeFraction" in UU[0]
                          }

                          function ac(UU, pU) {
                            if (0 === UU.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!pc(UU.colorGradients)) {
                              const aU = UU.colorGradients,
                                {
                                  color: EU
                                } = aU[Math.floor(pU() * aU.length) % aU.length];
                              return [{
                                at: 0,
                                colour: [EU[0] / 255, EU[1] / 255, EU[2] / 255, 1]
                              }]
                            }
                            return [...UU.colorGradients].sort(((UU, pU) => UU.timeFraction - pU.timeFraction)).map((UU => {
                              var aU, EU, cU;
                              const XU = UU.minColor,
                                dU = null !== (aU = UU.maxColor) && void 0 !== aU ? aU : XU,
                                HU = pU(),
                                sU = [Uc(XU[0], dU[0], HU) / 255, Uc(XU[1], dU[1], HU) / 255, Uc(XU[2], dU[2], HU) / 255, Uc(null !== (EU = XU[3]) && void 0 !== EU ? EU : 1, null !== (cU = dU[3]) && void 0 !== cU ? cU : 1, HU)];
                              return {
                                at: UU.timeFraction,
                                colour: sU
                              }
                            }))
                          }

                          function Ec(UU, pU, aU, EU) {
                            const cU = OE(EU, UU.minEmitPower, UU.maxEmitPower),
                              XU = pU => OE(EU, Math.min(UU.dir1[pU], UU.dir2[pU]), Math.max(UU.dir1[pU], UU.dir2[pU])) * cU,
                              dU = [...UU.velocityGradients].sort(((UU, pU) => UU.timeFraction - pU.timeFraction)).map((UU => ({
                                at: UU.timeFraction,
                                factor: OE(EU, UU.factor, UU.factor2)
                              })));
                            return {
                              pos: [OE(EU, pU[0], aU[0]), OE(EU, pU[1], aU[1]), OE(EU, pU[2], aU[2])],
                              dir: [XU(0), XU(1), XU(2)],
                              age: 0,
                              life: OE(EU, UU.minLifeTime, UU.maxLifeTime),
                              size: OE(EU, UU.minSize, UU.maxSize),
                              colours: ac(UU, EU),
                              velocityFactors: dU
                            }
                          }

                          function cc(UU, pU, aU, EU) {
                            if (pU < UU[0].at) return aU(Math.min(1, UU.length - 1));
                            for (let cU = 0; cU < UU.length - 1; cU++)
                              if (pU <= UU[cU + 1].at) {
                                const XU = UU[cU + 1].at - UU[cU].at;
                                return EU(aU(cU), aU(cU + 1), XU > 0 ? (pU - UU[cU].at) / XU : 1)
                              } return aU(UU.length - 1)
                          }

                          function Xc(UU) {
                            return cc(UU.colours, UU.age / UU.life, (pU => UU.colours[pU].colour), ((UU, pU, aU) => [Uc(UU[0], pU[0], aU), Uc(UU[1], pU[1], aU), Uc(UU[2], pU[2], aU), Uc(UU[3], pU[3], aU)]))
                          }

                          function dc(UU) {
                            return 0 === UU.velocityFactors.length ? 1 : cc(UU.velocityFactors, UU.age / UU.life, (pU => UU.velocityFactors[pU].factor), Uc)
                          }

                          function Hc(UU, pU, aU) {
                            if (UU.age += aU, UU.age >= UU.life) return !1;
                            const EU = dc(UU) * aU;
                            for (let XU = 0; XU < 3; XU++) {
                              var cU;
                              UU.pos[XU] += UU.dir[XU] * EU, UU.dir[XU] += (null !== (cU = pU[XU]) && void 0 !== cU ? cU : 0) * aU
                            }
                            return !0
                          }

                          function sc(UU) {
                            let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                            const aU = [-.5, -.5, -.5],
                              EU = [.5, .5, .5];
                            let cU = .5;
                            for (let XU = 0; XU < 40; XU++) {
                              const XU = Ec(UU, aU, EU, pU),
                                dU = Math.max(XU.life / 30, .001);
                              for (; Hc(XU, UU.gravity, dU);) cU = Math.max(cU, Math.hypot(XU.pos[0], XU.pos[1], XU.pos[2]) + XU.size / 2)
                            }
                            return cU
                          }

                          function hc(UU) {
                            switch (UU) {
                              case gE.e.OneOne:
                                return [{
                                  operation: "lighter",
                                  usesAlpha: !1
                                }];
                              case gE.e.Add:
                                return [{
                                  operation: "lighter",
                                  usesAlpha: !0
                                }];
                              case gE.e.Multiply:
                                return [{
                                  operation: "multiply",
                                  usesAlpha: !0
                                }];
                              case gE.e.MultiplyAdd:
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

                          function Dc(UU) {
                            return String(Math.round(1e6 * UU) / 1e6)
                          }

                          function vc(UU) {
                            return `[${UU.map(Dc).join(", ")}]`
                          }

                          function Ac(UU, pU) {
                            const aU = `${pU}    `;
                            return `[\n${(pc(UU)?UU.map((UU=>{const pU=[`${aU}    timeFraction: ${Dc(UU.timeFraction)},`,`${aU}    minColor: ${vc(UU.minColor)},`];return UU.maxColor&&pU.push(`${aU}    maxColor: ${vc(UU.maxColor)},`),`${aU}{\n${pU.join("\n")}\n${aU}},`})):UU.map((UU=>`
                            $ {
                              aU
                            } {
                              color: $ {
                                vc(UU.color)
                              }
                            }, `))).join("\n")}\n${pU}]`
                          }
                          const nc = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Mc = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";

                          function Kc(UU, pU) {
                            if (null !== pU) return `${nc}    presetId: "${pU}",\n${Mc}\n})`;
                            const aU = UU.velocityGradients.map((UU => `        {\n            timeFraction: ${Dc(UU.timeFraction)},\n            factor: ${Dc(UU.factor)},\n            factor2: ${Dc(UU.factor2)},\n        },`)),
                              EU = [`    dir1: ${vc(UU.dir1)},`, `    dir2: ${vc(UU.dir2)},`, Mc, `    texture: "${UU.texture}",`, `    minLifeTime: ${Dc(UU.minLifeTime)},`, `    maxLifeTime: ${Dc(UU.maxLifeTime)},`, `    minEmitPower: ${Dc(UU.minEmitPower)},`, `    maxEmitPower: ${Dc(UU.maxEmitPower)},`, `    minSize: ${Dc(UU.minSize)},`, `    maxSize: ${Dc(UU.maxSize)},`, `    manualEmitCount: ${Dc(UU.manualEmitCount)},`, `    gravity: ${vc(UU.gravity)},`, `    colorGradients: ${Ac(UU.colorGradients,"    ")},`, `    velocityGradients: ${aU.length>0?`[\n${aU.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Dc(UU.blendMode)},`];
                            return void 0 !== UU.hideDist && EU.push(`    hideDist: ${Dc(UU.hideDist)},`), `${nc}${EU.join("\n")}\n})`
                          }
                          const Vc = .6;

                          function bc(UU, pU) {
                            return `${pU?"song":"sound"}:${UU}`
                          }
                          let Cc = {
                              track: null,
                              volume: Vc
                            },
                            rc = null,
                            Tc = 0,
                            fc = 0;
                          const Wc = new Set;

                          function qc(UU) {
                            Cc = {
                              ...Cc,
                              ...UU
                            }, Wc.forEach((UU => {
                              UU()
                            }))
                          }

                          function lc(UU) {
                            Cc.track && qc({
                              track: {
                                ...Cc.track,
                                ...UU
                              }
                            })
                          }

                          function Rc(UU) {
                            const [pU, aU] = (0, EU.useState)((() => UU(Cc))), cU = (0, EU.useRef)(UU);
                            return cU.current = UU, (0, EU.useEffect)((() => {
                              const UU = () => {
                                aU((() => cU.current(Cc)))
                              };
                              return Wc.add(UU), UU(), () => {
                                Wc.delete(UU)
                              }
                            }), []), pU
                          }

                          function Fc() {
                            Tc++;
                            const UU = rc;
                            rc = null, null === UU || void 0 === UU || UU.stop()
                          }

                          function Pc(UU, pU) {
                            let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Fc();
                            const cU = Tc,
                              {
                                track: XU
                              } = Cc,
                              dU = XU && XU.name === UU && XU.isSong === pU ? XU.duration : 0;
                            fc = EU, qc({
                              track: {
                                name: UU,
                                isSong: pU,
                                status: "loading",
                                duration: dU
                              }
                            }), Promise.all([aU.e(268), aU.e(341)]).then((() => aU(43982))).then((aU => {
                              let {
                                playDocsSound: XU
                              } = aU;
                              cU === Tc && (rc = XU(UU, pU, Cc.volume, EU, {
                                onPlay: UU => {
                                  cU === Tc && lc({
                                    status: "playing",
                                    duration: UU
                                  })
                                },
                                onEnd: UU => {
                                  var pU, aU;
                                  cU === Tc && (rc = null, UU ? qc({
                                    track: null
                                  }) : (fc = null !== (pU = null === (aU = Cc.track) || void 0 === aU ? void 0 : aU.duration) && void 0 !== pU ? pU : 0, lc({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((pU => {
                              console.error(`Could not play docs sound ${UU}`, pU), cU === Tc && qc({
                                track: null
                              })
                            }))
                          }

                          function Ic() {
                            const {
                              track: UU
                            } = Cc;
                            if (!UU) return;
                            if ("playing" === UU.status && rc) return fc = rc.uC(), rc.pause(), void lc({
                              status: "paused"
                            });
                            if ("loading" === UU.status) return Fc(), void lc({
                              status: "paused"
                            });
                            if (rc) return void rc.resume();
                            const pU = UU.duration > 0 && fc >= UU.duration - .05;
                            Pc(UU.name, UU.isSong, pU ? 0 : fc)
                          }

                          function Zc(UU) {
                            var pU;
                            fc = UU, null === (pU = rc) || void 0 === pU || pU.seek(UU)
                          }

                          function xc() {
                            var UU;
                            return rc && "playing" === (null === (UU = Cc.track) || void 0 === UU ? void 0 : UU.status) ? rc.uC() : fc
                          }

                          function zc(UU) {
                            var pU;
                            null === (pU = rc) || void 0 === pU || pU.setVolume(UU), qc({
                              volume: UU
                            })
                          }

                          function Bc() {
                            Fc(), fc = 0, qc({
                              track: null
                            })
                          }
                          var uc = aU(8689);
                          const Yc = (0, EU.createContext)(null),
                            Nc = 24,
                            Lc = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Gc(UU, pU) {
                            const aU = "skins" === UU ? kE(pU.heading, pU.name) : null;
                            return null === aU ? null : `${tE}/${aU}.webp`
                          }

                          function Sc(UU) {
                            let {
                              kind: pU,
                              entry: aU,
                              assets: cU,
                              renderedUrl: dU
                            } = UU;
                            const {
                              name: HU
                            } = aU, [sU, hU] = (0, EU.useState)(!1);
                            if ("icons" === pU && Qa(HU)) return (0, MU.jsx)(IE.d, {
                              className: "DocsTileIcon",
                              name: HU
                            });
                            let DU = null;
                            var vU;
                            if ("icons" === pU) DU = null !== (vU = null === cU || void 0 === cU ? void 0 : cU.getIngameIconUrl(HU)) && void 0 !== vU ? vU : null;
                            else if ("particles" === pU) {
                              var AU, nU, KU;
                              DU = null !== (AU = null === cU || void 0 === cU ? void 0 : cU.getParticleTextureUrl(null !== (nU = null === (KU = mE(HU)) || void 0 === KU ? void 0 : KU.texture) && void 0 !== nU ? nU : HU)) && void 0 !== AU ? AU : null
                            } else "skins" === pU && (DU = null !== dU && void 0 !== dU ? dU : Lc.test(HU) ? `/textures/charSkins/previews/${HU}_preview.png` : null);
                            return !DU || sU ? (0, MU.jsx)(VU, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === pU ? "person" : "image"
                            }) : (0, MU.jsx)("img", {
                              className: XU()("DocsTileImage", {
                                Pixelated: "skins" !== pU
                              }),
                              src: DU,
                              srcSet: DU === dU ? `${DU} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${DU}`), hU(!0)
                              }
                            })
                          }

                          function ic(UU) {
                            let {
                              entry: pU,
                              isSong: aU
                            } = UU;
                            const EU = Rc((UU => {
                                let {
                                  track: EU
                                } = UU;
                                return (null === EU || void 0 === EU ? void 0 : EU.name) === pU.name && EU.isSong === aU ? EU.status : null
                              })),
                              cU = null !== EU && "paused" !== EU;
                            return (0, MU.jsxs)("button", {
                              type: "button",
                              id: pU.anchor,
                              className: XU()("DocsSoundTile", {
                                Playing: cU
                              }),
                              "data-docs-track": bc(pU.name, aU),
                              "aria-label": cU ? `Pause ${pU.name}` : `Play ${pU.name}`,
                              onClick: () => {
                                null !== EU ? Ic() : Pc(pU.name, aU)
                              },
                              children: [(0, MU.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, MU.jsx)(VU, {
                                  name: cU ? "pause" : "play"
                                })
                              }), (0, MU.jsx)("code", {
                                className: "DocsSoundName",
                                children: pU.name
                              }), pU.caption && (0, MU.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: pU.caption
                              })]
                            })
                          }

                          function jc(UU) {
                            let {
                              kind: pU,
                              names: aU,
                              isSongs: cU
                            } = UU;
                            const dU = (0, uc.c)(),
                              [HU, sU] = CU(),
                              hU = !1 === (null === HU || void 0 === HU ? void 0 : HU.failed) ? HU.text : null,
                              DU = (0, EU.useContext)(Yc),
                              [vU, AU] = (0, EU.useState)(""),
                              nU = vU.trim().toLowerCase(),
                              KU = nU ? aU.filter((UU => UU.name.toLowerCase().includes(nU))) : aU;
                            return (0, MU.jsxs)("div", {
                              className: "DocsGallery",
                              children: [aU.length > Nc && (0, MU.jsx)(PE, {
                                className: "DocsGalleryFilter",
                                value: vU,
                                placeholder: `Filter ${aU.length} names\u2026`,
                                label: "Filter names",
                                onChange: AU,
                                count: nU ? {
                                  visible: KU.length,
                                  total: aU.length
                                } : null
                              }), (0, MU.jsx)("div", {
                                className: XU()("DocsGalleryGrid", `Kind-${pU}`, {
                                  Songs: cU
                                }),
                                children: KU.map((UU => {
                                  if ("sounds" === pU) return (0, MU.jsx)(ic, {
                                    entry: UU,
                                    isSong: cU
                                  }, UU.anchor);
                                  if (DU && "particles" === pU && mE(UU.name)) return (0, MU.jsxs)("button", {
                                    type: "button",
                                    id: UU.anchor,
                                    className: XU()("DocsTile Previewable", {
                                      Copied: hU === UU.name
                                    }),
                                    title: `Play "${UU.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      DU(UU.name), sU(UU.name)
                                    },
                                    children: [(0, MU.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, MU.jsx)(Sc, {
                                        kind: pU,
                                        entry: UU,
                                        assets: dU,
                                        renderedUrl: null
                                      }), (0, MU.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, MU.jsx)(VU, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, MU.jsx)("span", {
                                      className: "DocsTileName",
                                      children: hU === UU.name ? "Copied!" : UU.name
                                    })]
                                  }, UU.anchor);
                                  const aU = Gc(pU, UU);
                                  return (0, MU.jsxs)("button", {
                                    type: "button",
                                    id: UU.anchor,
                                    className: XU()("DocsTile", {
                                      Copied: hU === UU.name
                                    }),
                                    title: `Copy "${UU.name}"`,
                                    onClick: () => {
                                      sU(UU.name)
                                    },
                                    children: [(0, MU.jsx)("span", {
                                      className: XU()("DocsTilePreview", {
                                        Rendered: null !== aU
                                      }),
                                      children: (0, MU.jsx)(Sc, {
                                        kind: pU,
                                        entry: UU,
                                        assets: dU,
                                        renderedUrl: aU
                                      })
                                    }), (0, MU.jsx)("span", {
                                      className: "DocsTileName",
                                      children: hU === UU.name ? "Copied!" : UU.name
                                    })]
                                  }, UU.anchor)
                                }))
                              })]
                            })
                          }

                          function ec(UU) {
                            let {
                              kind: pU,
                              content: aU,
                              blocks: EU
                            } = UU;
                            return (0, MU.jsx)(MU.Fragment, {
                              children: QE(pU, aU, EU).map(((UU, aU) => "block" === UU.kind ? (0, MU.jsx)(CE, {
                                block: UU.block
                              }, aU) : (0, MU.jsx)(jc, {
                                kind: pU,
                                names: UU.names,
                                isSongs: UU.isSongs
                              }, aU)))
                            })
                          }
                          const Qc = [{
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

                          function tc(UU) {
                            let {
                              cards: pU = Qc,
                              label: aU = "Start here"
                            } = UU;
                            const cU = (0, EU.useContext)(Ma);
                            return (0, MU.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": aU,
                              children: pU.map((UU => {
                                let {
                                  pageId: pU,
                                  countNoun: aU
                                } = UU;
                                const EU = Bp(pU);
                                return (0, MU.jsxs)(dU.c, {
                                  to: jp(cU, EU),
                                  className: "DocsLandingCard",
                                  children: [(0, MU.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, MU.jsx)(VU, {
                                      name: EU.icon
                                    })
                                  }), (0, MU.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [EU.title, EU.badge && (0, MU.jsx)(ua, {
                                      label: EU.badge.label
                                    })]
                                  }), (0, MU.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: EU.summary
                                  }), aU && (0, MU.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Np(EU).sections.length, " ", aU]
                                  })]
                                }, pU)
                              }))
                            })
                          }

                          function Jc(UU, pU, aU) {
                            const cU = (0, HU.u)(),
                              [XU, dU] = (0, EU.useState)(""),
                              [sU, hU] = (0, EU.useState)(null),
                              DU = (0, EU.useRef)(null);
                            return (0, EU.useEffect)((() => {
                              const EU = (0, uU.s)(cU.hash),
                                XU = UU.find((UU => pU(UU) === EU));
                              if (void 0 !== XU) DU.current = XU, dU(XU), null === aU || void 0 === aU || aU(), hU(XU);
                              else if (null !== DU.current) {
                                const UU = DU.current;
                                DU.current = null, dU((pU => pU === UU ? "" : pU)), hU(null)
                              }
                            }), [UU, pU, aU, cU.hash, cU.key]), (0, EU.useEffect)((() => {
                              var UU;
                              null !== sU && (null === (UU = document.getElementById(pU(sU))) || void 0 === UU || UU.scrollIntoView({
                                block: "center"
                              }))
                            }), [pU, sU]), {
                              filter: XU,
                              setFilter: dU,
                              targetName: sU
                            }
                          }
                          const yc = 240;

                          function kc(UU) {
                            let {
                              faces: pU
                            } = UU;
                            return (0, MU.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, MU.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${pU.top}")`
                                }
                              }), (0, MU.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${pU.left}")`
                                }
                              }), (0, MU.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${pU.right}")`
                                }
                              })]
                            })
                          }

                          function oc(UU) {
                            let {
                              src: pU
                            } = UU;
                            const [aU, cU] = (0, EU.useState)(!1);
                            return aU ? null : (0, MU.jsx)("img", {
                              src: pU,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${pU}`), cU(!0)
                              }
                            })
                          }

                          function gc(UU) {
                            let {
                              kind: pU
                            } = UU;
                            const aU = RE(pU),
                              cU = (0, uc.c)(),
                              [dU, HU] = (0, EU.useState)(null),
                              [sU, hU] = (0, EU.useState)(yc),
                              DU = (0, EU.useMemo)((() => aU.entries.map((UU => UU.name))), [aU]),
                              vU = (0, EU.useCallback)((UU => jE(pU, UU)), [pU]),
                              AU = (0, EU.useCallback)((() => {
                                HU(null)
                              }), []),
                              {
                                filter: nU,
                                setFilter: KU,
                                targetName: bU
                              } = Jc(DU, vU, AU),
                              CU = nU.trim().toLowerCase(),
                              TU = aU.entries.filter((UU => (!CU || UU.name.toLowerCase().includes(CU)) && (!dU || UU.variants.includes(dU))));
                            return (0, MU.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [aU.notes.length > 0 && (0, MU.jsx)("div", {
                                className: "DocsProse",
                                children: aU.notes.map((UU => (0, MU.jsx)("p", {
                                  children: UU
                                }, UU)))
                              }), aU.legend.length > 0 && (0, MU.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, MU.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, MU.jsx)("thead", {
                                    children: (0, MU.jsxs)("tr", {
                                      children: [(0, MU.jsx)("th", {
                                        children: "Code"
                                      }), (0, MU.jsx)("th", {
                                        children: "Variant"
                                      }), (0, MU.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, MU.jsx)("tbody", {
                                    children: aU.legend.map((UU => (0, MU.jsxs)("tr", {
                                      children: [(0, MU.jsx)("td", {
                                        children: (0, MU.jsx)("button", {
                                          type: "button",
                                          className: XU()("DocsVariantChip", {
                                            Active: dU === UU.code
                                          }),
                                          "aria-pressed": dU === UU.code,
                                          title: `Show only ${pU} with ${UU.meaning} variants`,
                                          onClick: () => {
                                            HU(dU === UU.code ? null : UU.code)
                                          },
                                          children: UU.code
                                        })
                                      }), (0, MU.jsx)("td", {
                                        children: UU.meaning
                                      }), (0, MU.jsx)("td", {
                                        children: (0, MU.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: UU.usage
                                        })
                                      })]
                                    }, UU.code)))
                                  })]
                                })
                              }), aU.examples.length > 0 && (0, MU.jsx)(BU, {
                                lang: "text",
                                code: aU.examples.join("\n")
                              }), (0, MU.jsx)(PE, {
                                className: "DocsFilterBar",
                                value: nU,
                                placeholder: `Search ${aU.entries.length} ${pU}\u2026`,
                                label: `Search ${pU}`,
                                onChange: UU => {
                                  KU(UU), hU(yc)
                                },
                                count: CU || dU ? {
                                  visible: TU.length,
                                  total: aU.entries.length
                                } : null,
                                children: dU && (0, MU.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    HU(null)
                                  },
                                  children: [dU, " ", (0, MU.jsx)(VU, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, MU.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: TU.slice(0, sU).map((UU => {
                                  const aU = "blocks" === pU ? null === cU || void 0 === cU ? void 0 : cU.getBlockFaces(UU.name) : null,
                                    EU = cU && !aU ? cU.getItemTextureUrl(UU.name) : null;
                                  return (0, MU.jsxs)("div", {
                                    id: jE(pU, UU.name),
                                    className: XU()("DocsCatalogueTile", {
                                      Linked: UU.name === bU
                                    }),
                                    children: [(0, MU.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [aU && (0, MU.jsx)(kc, {
                                        faces: aU
                                      }), EU && (0, MU.jsx)(oc, {
                                        src: EU
                                      })]
                                    }), (0, MU.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: UU.name
                                    }), UU.variants.length > 0 && (0, MU.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: UU.variants.map((UU => (0, MU.jsx)("span", {
                                        children: UU
                                      }, UU)))
                                    }), (0, MU.jsx)(rU, {
                                      text: UU.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, UU.name)
                                }))
                              }), TU.length > sU && (0, MU.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  hU(TU.length)
                                },
                                children: ["Show all ", TU.length]
                              }), 0 === TU.length && (0, MU.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", pU, " match."]
                              })]
                            })
                          }
                          var mc = aU(2166),
                            wc = aU(793);
                          const Oc = .95 * mc.d;

                          function UX(UU) {
                            return /^\s*```/.test(UU)
                          }

                          function pX(UU, pU) {
                            const aU = [
                              []
                            ];
                            let EU = !1;
                            for (const cU of UU.split("\n")) !EU && pU(cU) && aU.at(-1).length > 0 && aU.push([]), UX(cU) && (EU = !EU), aU.at(-1).push(cU);
                            return aU.map((UU => UU.join("\n").trim())).filter(Boolean)
                          }

                          function aX(UU, pU) {
                            return pX(UU, (UU => UU.startsWith("## "))).flatMap((UU => {
                              var aU;
                              const EU = null !== (aU = cX(UU, 2)[0]) && void 0 !== aU ? aU : "";
                              if (pU(UU) <= Oc) return [{
                                markdown: UU,
                                section: EU
                              }];
                              let cU = !1,
                                XU = "";
                              return pX(UU, (UU => {
                                const pU = cU && "" !== UU.trim();
                                return cU = "" === UU.trim(), pU
                              })).map((UU => {
                                var pU;
                                const aU = cX(UU, 3),
                                  cU = UU.startsWith("### ") ? aU[0] : XU;
                                return XU = null !== (pU = aU.at(-1)) && void 0 !== pU ? pU : XU, {
                                  markdown: UU,
                                  section: EU || cU
                                }
                              }))
                            }))
                          }

                          function EX(UU, pU) {
                            const aU = UU.map((UU => pU(UU.markdown) + 2)),
                              EU = aU.reduce(((UU, pU) => UU + pU), 0),
                              cU = EU / Math.ceil(EU / Oc),
                              XU = [];
                            let dU = 0;
                            return UU.forEach(((UU, pU) => {
                              const EU = aU[pU];
                              (0 === XU.length || dU + EU > Oc || dU + EU / 2 > cU) && (XU.push([]), dU = 0), XU.at(-1).push(UU), dU += EU
                            })), XU
                          }

                          function cX(UU, pU) {
                            const aU = `${"#".repeat(pU)} `,
                              EU = [];
                            let cU = !1;
                            for (const XU of UU.split("\n")) UX(XU) ? cU = !cU : !cU && XU.startsWith(aU) && EU.push(XU.slice(aU.length).trim());
                            return EU
                          }

                          function XX(UU) {
                            const pU = UU.map((UU => UU.section)).filter(Boolean);
                            if (0 === pU.length) return "";
                            const aU = pU[0],
                              EU = pU.at(-1);
                            return aU === EU ? aU : `${aU} to ${EU}`
                          }

                          function dX(UU) {
                            const pU = UU.markdown.replace(/^\s*# .*\n/, "").trim();
                            return UU.badge ? `${UU.badge.note}\n\n${pU}` : pU
                          }

                          function HX(UU) {
                            return UU.badge ? `${UU.title} (${UU.badge.label})` : UU.title
                          }
                          class sX {
                            constructor(UU, pU) {
                              this.origin = pU, this.pages = void 0, this.partPaths = new Map;
                              const aU = UU.map((UU => {
                                const pU = pU => this.resolveLinks(UU, pU).length,
                                  aU = EX(aX(dX(UU), pU), pU);
                                return {
                                  page: UU,
                                  groups: aU.length > 1 ? aU : []
                                }
                              }));
                              for (const {
                                  page: EU,
                                  groups: cU
                                }
                                of aU) cU.forEach(((UU, pU) => {
                                const aU = (0, mc.z)(EU.slug, pU);
                                for (const cU of UU.flatMap((UU => [...cX(UU.markdown, 2), ...cX(UU.markdown, 3)]))) {
                                  const UU = `${EU.id}#${(0,uU.v)(cU)}`;
                                  this.partPaths.has(UU) || this.partPaths.set(UU, aU)
                                }
                              }));
                              this.pages = aU.map((UU => {
                                let {
                                  page: pU,
                                  groups: aU
                                } = UU;
                                return {
                                  page: pU,
                                  path: (0, mc.v)(pU.slug),
                                  markdown: `# ${HX(pU)}\n\n${this.resolveLinks(pU,dX(pU))}\n`,
                                  parts: aU.map(((UU, EU) => this.renderPart(pU, UU, EU, aU.length)))
                                }
                              }))
                            }
                            url(UU) {
                              return `${this.origin}${UU}`
                            }
                            getPage(UU) {
                              return this.pages.find((pU => pU.page.id === UU))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((UU => (UU.parts.length > 0 ? UU.parts : [{
                                path: UU.path,
                                label: "",
                                markdown: UU.markdown
                              }]).filter((UU => UU.markdown.length > mc.d))))
                            }
                            markdownUrl(UU, pU) {
                              const aU = pU && this.partPaths.get(`${UU.id}#${pU}`) || (0, mc.v)(UU.slug);
                              return this.url(pU ? `${aU}#${pU}` : aU)
                            }
                            resolveLinks(UU, pU) {
                              return pU.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((pU, aU) => {
                                var EU;
                                if (aU.startsWith("/")) return `](${this.url(aU)})`;
                                const cU = null !== (EU = Gp(aU)) && void 0 !== EU ? EU : this.samePageTarget(UU, aU);
                                return cU ? `](${this.markdownUrl(cU.page,cU.anchor)})` : pU
                              }))
                            }
                            samePageTarget(UU, pU) {
                              const aU = (0, uU.v)(pU.slice(1));
                              return Lp(UU, aU) ? {
                                page: UU,
                                anchor: aU
                              } : null
                            }
                            renderPart(UU, pU, aU, EU) {
                              const cU = XX(pU),
                                XU = pU.map((UU => UU.markdown)).join("\n\n"),
                                dU = cU ? `It covers ${cU}. ` : "",
                                HU = `Part ${aU+1} of ${EU} of [${HX(UU)}](${this.url((0,mc.v)(UU.slug))}). ${dU}[llms.txt](${this.url(mc.j)}) lists every part.`;
                              return {
                                path: (0, mc.z)(UU.slug, aU),
                                label: cU,
                                markdown: `# ${HX(UU)}, part ${aU+1} of ${EU}\n\n${HU}\n\n${this.resolveLinks(UU,XU)}\n`
                              }
                            }
                            llmsTxt(UU) {
                              const pU = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${hX(mc.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const aU of zp) {
                                pU.push("", `## ${aU.title}`, "");
                                for (const UU of aU.pageIds) {
                                  const aU = this.getPage(UU),
                                    {
                                      page: EU,
                                      parts: cU
                                    } = aU,
                                    XU = `About ${hX(aU.markdown.length)} tokens${cU.length>0?`, in ${cU.length} parts:`:"."}`;
                                  pU.push(`- [${HX(EU)}](${this.url(aU.path)}): ${EU.summary} ${XU}`), cU.forEach(((UU, aU) => {
                                    pU.push(`  - [Part ${aU+1}${UU.label?`: ${UU.label}`:""}](${this.url(UU.path)})`)
                                  }))
                                }
                              }
                              return pU.push("", "## Optional", "", `- [Every page in one file](${this.url(mc.f)}): About ${hX(UU.length)} tokens, for a model with a large context window.`, ""), pU.join("\n")
                            }
                            llmsFullTxt() {
                              return zp.flatMap((UU => UU.pageIds.map((UU => this.getPage(UU).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const UU = this.llmsFullTxt(),
                                pU = this.llmsTxt(UU),
                                aU = new Map([
                                  [mc.t, pU],
                                  [mc.j, pU],
                                  [mc.f, UU]
                                ]);
                              for (const EU of this.pages) {
                                aU.set(EU.path, EU.markdown);
                                for (const UU of EU.parts) aU.set(UU.path, UU.markdown)
                              }
                              return aU
                            }
                          }

                          function hX(UU) {
                            return `${Math.max(1,Math.round(UU/4e3))}K`
                          }
                          let DX = null;

                          function vX() {
                            return DX ??= new sX(xp, wc.c), DX
                          }
                          var AX = aU(8691);
                          const nX = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: AX.m
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: hp,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${mc.l} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function MX(UU, pU) {
                            const aU = new Set;
                            return zp.flatMap((EU => {
                              if (EU.section === UU) return [{
                                key: EU.title,
                                title: EU.title,
                                links: EU.pageIds.map((UU => ({
                                  pageId: UU
                                })))
                              }];
                              const cU = nX[EU.section];
                              return aU.has(EU.section) || pU && !cU.inStudio ? [] : (aU.add(EU.section), [{
                                key: EU.section,
                                title: cU.groupTitle,
                                links: [{
                                  pageId: cU.landingPageId,
                                  label: cU.linkTitle
                                }]
                              }])
                            }))
                          }
                          const KX = [AX.e, AX.n];

                          function VX(UU) {
                            return vX().getPage(UU.id).parts.length > 0 ? `Read ${mc.l}, then the parts of ${nX[UU.section].promptOwner} ${UU.title} page it lists, so I can ask questions about it.` : `Read ${wc.c}${(0,mc.v)(UU.slug)} so I can ask questions about it. ${nX[UU.section].promptIndex}`
                          }

                          function bX(UU) {
                            let {
                              page: pU
                            } = UU;
                            const [aU, EU] = CU();
                            return (0, MU.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, MU.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  EU(vX().getPage(pU.id).markdown)
                                },
                                children: [(0, MU.jsx)(VU, {
                                  name: !1 === (null === aU || void 0 === aU ? void 0 : aU.failed) ? "check" : "copy"
                                }), (0, MU.jsx)("span", {
                                  children: aU ? aU.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), KX.map((UU => (0, MU.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, AX.b)(UU, VX(pU)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, MU.jsx)(VU, {
                                  name: "external-link"
                                }), (0, MU.jsxs)("span", {
                                  children: ["Open in ", UU.name]
                                })]
                              }, UU.name)))]
                            })
                          }
                          var CX = aU(8700);

                          function rX(UU) {
                            let {
                              label: pU,
                              min: aU,
                              max: EU,
                              step: cU,
                              low: XU,
                              high: dU,
                              onChange: HU
                            } = UU;
                            return (0, MU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, MU.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, MU.jsx)("span", {
                                  children: pU
                                }), (0, MU.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: XU === dU ? XU : `${XU}\u2013${dU}`
                                })]
                              }), (0, MU.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, MU.jsx)("input", {
                                  type: "range",
                                  min: aU,
                                  max: EU,
                                  step: cU,
                                  value: Math.min(EU, XU),
                                  "aria-label": `Minimum ${pU.toLowerCase()}`,
                                  onChange: UU => {
                                    const pU = Number(UU.target.value);
                                    HU(pU, Math.max(pU, dU))
                                  }
                                }), (0, MU.jsx)("input", {
                                  type: "range",
                                  min: aU,
                                  max: EU,
                                  step: cU,
                                  value: Math.min(EU, dU),
                                  "aria-label": `Maximum ${pU.toLowerCase()}`,
                                  onChange: UU => {
                                    const pU = Number(UU.target.value);
                                    HU(Math.min(pU, XU), pU)
                                  }
                                })]
                              })]
                            })
                          }

                          function TX(UU) {
                            let {
                              label: pU,
                              min: aU,
                              max: EU,
                              step: cU,
                              value: XU,
                              onChange: dU,
                              format: HU = String
                            } = UU;
                            return (0, MU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, MU.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, MU.jsx)("span", {
                                  children: pU
                                }), (0, MU.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: HU(XU)
                                })]
                              }), (0, MU.jsx)("input", {
                                type: "range",
                                min: aU,
                                max: EU,
                                step: cU,
                                value: Math.min(EU, Math.max(aU, XU)),
                                "aria-label": pU,
                                onChange: UU => {
                                  dU(Number(UU.target.value))
                                }
                              })]
                            })
                          }

                          function fX(UU) {
                            let {
                              opts: pU,
                              onChange: aU
                            } = UU;
                            const EU = pU.colorGradients;
                            if (!pc(EU)) return (0, MU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, MU.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, MU.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, MU.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: EU.map(((UU, pU) => (0, MU.jsx)("input", {
                                  type: "color",
                                  value: (0, CX.i)(UU.color),
                                  "aria-label": `Colour ${pU+1}`,
                                  onChange: UU => {
                                    const cU = [...EU];
                                    cU[pU] = {
                                      color: (0, CX.e)(UU.target.value)
                                    }, aU(cU)
                                  }
                                }, pU)))
                              })]
                            });
                            const cU = (UU, pU) => {
                              const cU = [...EU];
                              cU[UU] = pU, aU(cU)
                            };
                            return (0, MU.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, MU.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, MU.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, MU.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), EU.map(((UU, pU) => {
                                var aU;
                                const EU = null !== (aU = UU.maxColor) && void 0 !== aU ? aU : UU.minColor;
                                return (0, MU.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, MU.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * UU.timeFraction), "%"]
                                  }), (0, MU.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,CX.i)(UU.minColor)}, ${(0,CX.i)(EU)})`
                                    }
                                  }), (0, MU.jsx)("input", {
                                    type: "color",
                                    value: (0, CX.i)(UU.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*UU.timeFraction)}%`,
                                    onChange: aU => {
                                      cU(pU, {
                                        ...UU,
                                        minColor: [...(0, CX.e)(aU.target.value), UU.minColor[3]]
                                      })
                                    }
                                  }), (0, MU.jsx)("input", {
                                    type: "color",
                                    value: (0, CX.i)(EU),
                                    "aria-label": `Maximum colour at ${Math.round(100*UU.timeFraction)}%`,
                                    onChange: aU => {
                                      cU(pU, {
                                        ...UU,
                                        maxColor: [...(0, CX.e)(aU.target.value), EU[3]]
                                      })
                                    }
                                  })]
                                }, pU)
                              }))]
                            })
                          }
                          const WX = [-.5, -.5, -.5],
                            qX = [.5, .5, .5],
                            lX = [0, 1, 2, 3, 4, 5, 6, 7].map((UU => [1 & UU ? qX[0] : WX[0], 2 & UU ? qX[1] : WX[1], 4 & UU ? qX[2] : WX[2]]));class RX {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(UU, pU, aU, EU) {
                              const cU = Math.round(31 * pU),
                                XU = Math.round(31 * aU),
                                dU = Math.round(31 * EU),
                                HU = `${cU}|${XU}|${dU}`;
                              let sU = this.tints.get(UU);
                              (!sU || sU.size > 2e3) && (sU = new Map, this.tints.set(UU, sU));
                              let hU = sU.get(HU);
                              if (hU) return hU;
                              hU = document.createElement("canvas"), hU.width = UU.naturalWidth || 16, hU.height = UU.naturalHeight || 16;
                              const DU = hU.getContext("2d");
                              return DU ? (DU.imageSmoothingEnabled = !1, DU.drawImage(UU, 0, 0, hU.width, hU.height), DU.globalCompositeOperation = "multiply", DU.fillStyle = `rgb(${cU/31*255}, ${XU/31*255}, ${dU/31*255})`, DU.fillRect(0, 0, hU.width, hU.height), DU.globalCompositeOperation = "destination-in", DU.drawImage(UU, 0, 0, hU.width, hU.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), sU.set(HU, hU), hU
                            }
                          }

                          function FX(UU, pU, aU, EU) {
                            const cU = 3.2 * EU,
                              XU = .44 * Math.min(UU, pU) * cU / EU,
                              dU = Math.cos(aU),
                              HU = Math.sin(aU),
                              sU = Math.cos(.42),
                              hU = Math.sin(.42);
                            return (aU, EU, DU) => {
                              const vU = aU * HU + DU * dU,
                                AU = cU - (EU * hU + vU * sU);
                              if (AU < .05) return null;
                              const nU = XU / AU;
                              return {
                                x: UU / 2 + (aU * dU - DU * HU) * nU,
                                y: pU / 2 - (EU * sU - vU * hU) * nU,
                                scale: nU,
                                depth: AU
                              }
                            }
                          }

                          function PX(UU, pU, aU, EU, cU) {
                            const XU = UU.createLinearGradient(0, 0, 0, aU);
                            XU.addColorStop(0, "#23262d"), XU.addColorStop(1, "#16181c"), UU.globalCompositeOperation = "source-over", UU.globalAlpha = 1, UU.fillStyle = XU, UU.fillRect(0, 0, pU, aU);
                            const dU = (pU, aU) => {
                                const cU = EU(pU[0], pU[1], pU[2]),
                                  XU = EU(aU[0], aU[1], aU[2]);
                                cU && XU && (UU.beginPath(), UU.moveTo(cU.x, cU.y), UU.lineTo(XU.x, XU.y), UU.stroke())
                              },
                              HU = Math.ceil(cU) + 1,
                              sU = WX[1];
                            UU.lineWidth = 1, UU.strokeStyle = "rgba(255, 255, 255, 0.07)";
                            for (let hU = -HU; hU <= HU; hU++) dU([hU + .5, sU, .5 - HU], [hU + .5, sU, HU + .5]), dU([.5 - HU, sU, hU + .5], [HU + .5, sU, hU + .5]);
                            UU.strokeStyle = "rgba(255, 255, 255, 0.28)", UU.setLineDash([4, 4]);
                            for (const hU of lX)
                              for (const UU of lX) {
                                const pU = [0, 1, 2].filter((pU => hU[pU] !== UU[pU]));
                                1 === pU.length && hU[pU[0]] < UU[pU[0]] && dU(hU, UU)
                              }
                            UU.setLineDash([])
                          }

                          function IX(UU) {
                            let {
                              opts: pU,
                              textureUrl: aU,
                              burst: cU,
                              paused: XU
                            } = UU;
                            const dU = (0, EU.useRef)(null),
                              HU = (0, EU.useRef)(pU);
                            HU.current = pU;
                            const sU = (0, EU.useRef)(XU);
                            sU.current = XU;
                            const hU = (0, EU.useRef)(null),
                              DU = (0, EU.useRef)(null),
                              vU = (0, EU.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * sc(pU)))), [pU]),
                              AU = (0, EU.useRef)(vU);
                            return AU.current = vU, (0, EU.useEffect)((() => {
                              if (hU.current = null, !aU) return;
                              const UU = new Image;
                              let pU = !1;
                              return UU.onload = () => {
                                pU || (hU.current = UU)
                              }, UU.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${aU}`)
                              }, UU.src = aU, () => {
                                pU = !0
                              }
                            }), [aU]), (0, EU.useEffect)((() => {
                              var UU;
                              null === (UU = DU.current) || void 0 === UU || UU.call(DU)
                            }), [pU, cU]), (0, EU.useEffect)((() => {
                              const UU = dU.current,
                                pU = null === UU || void 0 === UU ? void 0 : UU.getContext("2d");
                              if (!UU || !pU) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const aU = new RX;
                              let EU = [],
                                cU = 0,
                                XU = -.7,
                                vU = AU.current,
                                nU = performance.now(),
                                MU = 0,
                                KU = !0,
                                VU = null;
                              const bU = () => {
                                const UU = HU.current,
                                  pU = Math.min(400, Math.max(0, Math.ceil(UU.manualEmitCount)));
                                EU = [];
                                for (let aU = 0; aU < pU; aU++) EU.push(Ec(UU, WX, qX, Math.random));
                                cU = 0
                              };
                              DU.current = bU, bU();
                              const CU = dU => {
                                MU = requestAnimationFrame(CU);
                                const DU = Math.min(.05, (dU - nU) / 1e3);
                                if (nU = dU, !KU) return;
                                const rU = window.devicePixelRatio || 1,
                                  TU = Math.round(UU.clientWidth * rU),
                                  fU = Math.round(UU.clientHeight * rU);
                                if (0 === TU || 0 === fU) return;
                                UU.width === TU && UU.height === fU || (UU.width = TU, UU.height = fU);
                                const WU = HU.current;
                                null === VU && (XU += .18 * DU), vU += (AU.current - vU) * Math.min(1, 4 * DU);
                                const qU = .6 * DU;
                                EU = EU.filter((UU => Hc(UU, WU.gravity, qU))), 0 !== EU.length || sU.current || (cU += DU, cU > .6 && bU());
                                const lU = FX(TU, fU, XU, vU);
                                PX(pU, TU, fU, lU, vU);
                                const RU = hU.current,
                                  FU = EU.map((UU => ({
                                    particle: UU,
                                    at: lU(UU.pos[0], UU.pos[1], UU.pos[2])
                                  }))).filter((UU => null !== UU.at)).sort(((UU, pU) => pU.at.depth - UU.at.depth));
                                pU.imageSmoothingEnabled = !1;
                                for (const UU of hc(WU.blendMode)) {
                                  pU.globalCompositeOperation = UU.operation;
                                  for (const {
                                      particle: EU,
                                      at: cU
                                    }
                                    of FU) {
                                    const [XU, dU, HU, sU] = Xc(EU), hU = Math.max(1, EU.size * cU.scale);
                                    pU.globalAlpha = UU.usesAlpha ? Math.min(1, Math.max(0, sU)) : 1, RU ? pU.drawImage(aU.get(RU, XU, dU, HU), cU.x - hU / 2, cU.y - hU / 2, hU, hU) : (pU.fillStyle = `rgb(${255*XU}, ${255*dU}, ${255*HU})`, pU.fillRect(cU.x - hU / 2, cU.y - hU / 2, hU, hU))
                                  }
                                }
                                pU.globalCompositeOperation = "source-over", pU.globalAlpha = 1
                              };
                              MU = requestAnimationFrame(CU);
                              const rU = new IntersectionObserver((UU => {
                                let [pU] = UU;
                                KU = pU.isIntersecting
                              }));
                              rU.observe(UU);
                              const TU = pU => {
                                  VU = pU.clientX, UU.setPointerCapture(pU.pointerId)
                                },
                                fU = UU => {
                                  null !== VU && (XU += .01 * (UU.clientX - VU), VU = UU.clientX)
                                },
                                WU = () => {
                                  VU = null
                                };
                              return UU.addEventListener("pointerdown", TU), UU.addEventListener("pointermove", fU), UU.addEventListener("pointerup", WU), UU.addEventListener("pointercancel", WU), () => {
                                cancelAnimationFrame(MU), rU.disconnect(), DU.current = null, UU.removeEventListener("pointerdown", TU), UU.removeEventListener("pointermove", fU), UU.removeEventListener("pointerup", WU), UU.removeEventListener("pointercancel", WU)
                              }
                            }), []), (0, MU.jsx)("canvas", {
                              ref: dU,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${pU.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const ZX = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            xX = [{
                              mode: gE.e.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: gE.e.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: gE.e.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: gE.e.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: gE.e.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            zX = (0, EU.forwardRef)((function(UU, pU) {
                              var aU, cU;
                              let {
                                textures: dU
                              } = UU;
                              const HU = (0, uc.c)(),
                                sU = (0, EU.useRef)(null),
                                [hU, DU] = (0, EU.useState)(wE),
                                [vU, AU] = (0, EU.useState)("example"),
                                [nU, KU] = (0, EU.useState)(0),
                                [bU, CU] = (0, EU.useState)(!1),
                                TU = UU => {
                                  const pU = "example" === UU ? wE : mE(UU);
                                  pU && (DU(pU), AU(UU))
                                };
                              (0, EU.useImperativeHandle)(pU, (() => ({
                                preview: UU => {
                                  var pU;
                                  TU(UU), null === (pU = sU.current) || void 0 === pU || pU.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const fU = UU => {
                                  DU({
                                    ...hU,
                                    ...UU
                                  }), AU(null)
                                },
                                WU = Kc(hU, null === vU || "example" === vU ? null : vU),
                                qU = dU.includes(hU.texture) ? dU : [...dU, hU.texture];
                              return (0, MU.jsxs)("section", {
                                ref: sU,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, MU.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, MU.jsxs)("div", {
                                    children: [(0, MU.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, MU.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, MU.jsx)(rU, {
                                    text: WU,
                                    label: "Copy code"
                                  })]
                                }), (0, MU.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, MU.jsx)("button", {
                                    type: "button",
                                    className: XU()("DocsVariantChip", {
                                      Active: "example" === vU
                                    }),
                                    onClick: () => {
                                      TU("example")
                                    },
                                    children: "Example"
                                  }), ZX.filter((UU => null !== mE(UU))).map((UU => (0, MU.jsx)("button", {
                                    type: "button",
                                    className: XU()("DocsVariantChip", {
                                      Active: vU === UU
                                    }),
                                    onClick: () => {
                                      TU(UU)
                                    },
                                    children: UU
                                  }, UU))), (0, MU.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== vU && void 0 !== vU ? vU : "custom",
                                    "aria-label": "Preset",
                                    onChange: UU => {
                                      TU(UU.target.value)
                                    },
                                    children: [(0, MU.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === vU && (0, MU.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), oE.b.map((UU => (0, MU.jsx)("option", {
                                      value: UU,
                                      children: UU
                                    }, UU)))]
                                  })]
                                }), (0, MU.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, MU.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, MU.jsx)(IX, {
                                      opts: hU,
                                      textureUrl: null !== (aU = null === HU || void 0 === HU ? void 0 : HU.getParticleTextureUrl(hU.texture)) && void 0 !== aU ? aU : null,
                                      burst: nU,
                                      paused: bU
                                    }), (0, MU.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, MU.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          KU(nU + 1)
                                        },
                                        children: [(0, MU.jsx)(VU, {
                                          name: "replay"
                                        }), (0, MU.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, MU.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": bU,
                                        onClick: () => {
                                          CU(!bU)
                                        },
                                        children: [(0, MU.jsx)(VU, {
                                          name: bU ? "play" : "pause"
                                        }), (0, MU.jsx)("span", {
                                          children: bU ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, MU.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, MU.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, MU.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, MU.jsx)("span", {
                                          children: "Texture"
                                        }), (0, MU.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: hU.texture
                                        })]
                                      }), (0, MU.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: qU.map((UU => {
                                          var pU;
                                          const aU = null !== (pU = null === HU || void 0 === HU ? void 0 : HU.getParticleTextureUrl(UU)) && void 0 !== pU ? pU : null;
                                          return (0, MU.jsx)("button", {
                                            type: "button",
                                            className: XU()("DocsParticleTexture", {
                                              Active: hU.texture === UU
                                            }),
                                            title: UU,
                                            "aria-label": UU,
                                            "aria-pressed": hU.texture === UU,
                                            onClick: () => {
                                              fU({
                                                texture: UU
                                              })
                                            },
                                            children: aU ? (0, MU.jsx)("img", {
                                              src: aU,
                                              alt: ""
                                            }) : (0, MU.jsx)(VU, {
                                              name: "image"
                                            })
                                          }, UU)
                                        }))
                                      })]
                                    }), (0, MU.jsx)(TX, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: hU.manualEmitCount,
                                      onChange: UU => {
                                        fU({
                                          manualEmitCount: UU
                                        })
                                      }
                                    }), (0, MU.jsx)(rX, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: hU.minLifeTime,
                                      high: hU.maxLifeTime,
                                      onChange: (UU, pU) => {
                                        fU({
                                          minLifeTime: UU,
                                          maxLifeTime: pU
                                        })
                                      }
                                    }), (0, MU.jsx)(rX, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: hU.minEmitPower,
                                      high: hU.maxEmitPower,
                                      onChange: (UU, pU) => {
                                        fU({
                                          minEmitPower: UU,
                                          maxEmitPower: pU
                                        })
                                      }
                                    }), (0, MU.jsx)(rX, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: hU.minSize,
                                      high: hU.maxSize,
                                      onChange: (UU, pU) => {
                                        fU({
                                          minSize: UU,
                                          maxSize: pU
                                        })
                                      }
                                    }), (0, MU.jsx)(TX, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (cU = hU.gravity[1]) && void 0 !== cU ? cU : 0,
                                      onChange: UU => {
                                        var pU, aU;
                                        fU({
                                          gravity: [null !== (pU = hU.gravity[0]) && void 0 !== pU ? pU : 0, UU, null !== (aU = hU.gravity[2]) && void 0 !== aU ? aU : 0]
                                        })
                                      }
                                    }), (0, MU.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, MU.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, MU.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, MU.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: hU.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: UU => {
                                          fU({
                                            blendMode: Number(UU.target.value)
                                          })
                                        },
                                        children: xX.map((UU => {
                                          let {
                                            mode: pU,
                                            label: aU
                                          } = UU;
                                          return (0, MU.jsx)("option", {
                                            value: pU,
                                            children: aU
                                          }, pU)
                                        }))
                                      })]
                                    }), (0, MU.jsx)(fX, {
                                      opts: hU,
                                      onChange: UU => {
                                        fU({
                                          colorGradients: UU
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, MU.jsx)(BU, {
                                  code: WU,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var BX = aU(8705),
                            uX = aU(2716);

                          function YX(UU, pU) {
                            return UU ? BX.c.includes(pU) ? UU.getIngameIconUrl(pU) : UU.getItemIconUrl(pU) : null
                          }

                          function NX(UU) {
                            var pU, aU, EU;
                            let {
                              part: cU,
                              assets: dU
                            } = UU;
                            const HU = YX(dU, cU.icon),
                              sU = null !== (pU = null === (aU = cU.style) || void 0 === aU ? void 0 : aU.fontSize) && void 0 !== pU ? pU : "1.8em",
                              hU = (0, ja.zc)(cU.style);
                            return (0, MU.jsxs)("span", {
                              className: XU()("DocsBloxdTextIcon", {
                                Missing: !HU
                              }),
                              style: {
                                width: sU,
                                height: sU,
                                opacity: null === (EU = cU.style) || void 0 === EU ? void 0 : EU.opacity
                              },
                              title: HU ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [HU && hU && (0, MU.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: hU,
                                  maskImage: `url("${HU}")`,
                                  WebkitMaskImage: `url("${HU}")`
                                }
                              }), HU ? (0, MU.jsx)("img", {
                                src: HU,
                                alt: "",
                                className: XU()({
                                  Tinted: hU
                                })
                              }) : (0, MU.jsx)(VU, {
                                name: "image"
                              })]
                            })
                          }

                          function LX(UU) {
                            let {
                              parts: pU,
                              className: aU
                            } = UU;
                            const EU = (0, uc.c)(),
                              cU = [];
                            let dU = [];
                            const HU = UU => {
                              dU.length > 0 && (cU.push((0, MU.jsx)(uX.c, {
                                text: dU
                              }, `run-${UU}`)), dU = [])
                            };
                            return pU.forEach(((UU, pU) => {
                              "icon" !== ya(UU) || Qa(UU.icon) ? dU.push(UU) : (HU(pU), cU.push((0, MU.jsx)(NX, {
                                part: UU,
                                assets: EU
                              }, `icon-${pU}`)))
                            })), HU(pU.length), (0, MU.jsx)("div", {
                              className: XU()("DocsStyledTextPreview", aU),
                              children: cU
                            })
                          }
                          var GX = aU(1685);
                          const SX = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let iX = null;

                          function jX(UU) {
                            if (iX ??= document.createElement("canvas").getContext("2d"), !iX) return "#000000";
                            iX.fillStyle = "#000000", iX.fillStyle = UU;
                            const pU = iX.fillStyle;
                            return pU.startsWith("#") ? pU : "#000000"
                          }

                          function eX(UU) {
                            let {
                              value: pU,
                              label: aU,
                              onChange: EU
                            } = UU;
                            return (0, MU.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, MU.jsx)("input", {
                                type: "color",
                                value: jX(pU),
                                "aria-label": `${aU} picker`,
                                onChange: UU => {
                                  EU(UU.target.value)
                                }
                              }), (0, MU.jsx)("input", {
                                type: "text",
                                value: pU,
                                placeholder: "#ffb914 or gold",
                                "aria-label": aU,
                                spellCheck: !1,
                                onChange: UU => {
                                  EU(UU.target.value)
                                }
                              })]
                            })
                          }

                          function QX(UU) {
                            let {
                              value: pU,
                              fontAwesomeIcons: aU,
                              onChange: cU
                            } = UU;
                            const dU = (0, uc.c)(),
                              [HU, sU] = (0, EU.useState)(Qa(pU) ? "fontAwesome" : "bloxd"),
                              [hU, DU] = (0, EU.useState)(""),
                              vU = hU.trim().toLowerCase(),
                              AU = "bloxd" === HU ? BX.c : aU,
                              nU = vU ? AU.filter((UU => UU.toLowerCase().includes(vU))) : AU;
                            return (0, MU.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, MU.jsx)("input", {
                                type: "text",
                                value: pU,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: UU => {
                                  cU(UU.target.value)
                                }
                              }), (0, MU.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, MU.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((UU => (0, MU.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": HU === UU,
                                    className: XU()("DocsVariantChip", {
                                      Active: HU === UU
                                    }),
                                    onClick: () => {
                                      sU(UU)
                                    },
                                    children: "bloxd" === UU ? `Bloxd icons (${BX.c.length})` : `Font Awesome (${aU.length})`
                                  }, UU))), (0, MU.jsx)("input", {
                                    type: "search",
                                    value: hU,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: UU => {
                                      DU(UU.target.value)
                                    }
                                  })
                                ]
                              }), (0, MU.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [nU.map((UU => {
                                  const aU = "bloxd" === HU ? YX(dU, UU) : null;
                                  return (0, MU.jsx)("button", {
                                    type: "button",
                                    title: UU,
                                    "aria-label": UU,
                                    "aria-pressed": UU === pU,
                                    className: XU()("DocsIconPickerOption", {
                                      Active: UU === pU
                                    }),
                                    onClick: () => {
                                      cU(UU)
                                    },
                                    children: "fontAwesome" === HU ? (0, MU.jsx)(IE.d, {
                                      name: UU
                                    }) : aU ? (0, MU.jsx)("img", {
                                      src: aU,
                                      alt: ""
                                    }) : (0, MU.jsx)(VU, {
                                      name: "image"
                                    })
                                  }, UU)
                                })), 0 === nU.length && (0, MU.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", hU, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function tX(UU) {
                            let {
                              property: pU,
                              value: aU,
                              fontAwesomeIcons: EU,
                              onChange: cU
                            } = UU;
                            const {
                              field: XU,
                              label: dU
                            } = pU, HU = UU => "" !== UU || pU.isRequired ? UU : void 0;
                            switch (XU.kind) {
                              case "text":
                                return XU.multiline ? (0, MU.jsx)("textarea", {
                                  value: String(null !== aU && void 0 !== aU ? aU : ""),
                                  rows: 2,
                                  "aria-label": dU,
                                  onChange: UU => {
                                    cU(UU.target.value)
                                  }
                                }) : (0, MU.jsx)("input", {
                                  type: "text",
                                  value: String(null !== aU && void 0 !== aU ? aU : ""),
                                  "aria-label": dU,
                                  onChange: UU => {
                                    cU(HU(UU.target.value))
                                  }
                                });
                              case "size":
                                return (0, MU.jsx)("input", {
                                  type: "text",
                                  value: String(null !== aU && void 0 !== aU ? aU : ""),
                                  placeholder: pU.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": dU,
                                  spellCheck: !1,
                                  onChange: UU => {
                                    cU(HU(UU.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, MU.jsx)(eX, {
                                  value: String(null !== aU && void 0 !== aU ? aU : ""),
                                  label: dU,
                                  onChange: UU => {
                                    cU(HU(UU))
                                  }
                                });
                              case "colours": {
                                const UU = Array.isArray(aU) ? aU : [],
                                  pU = UU => {
                                    cU(UU.length > 0 ? UU : void 0)
                                  };
                                return (0, MU.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [UU.map(((aU, EU) => (0, MU.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, MU.jsx)(eX, {
                                      value: aU,
                                      label: `${dU} ${EU+1}`,
                                      onChange: aU => {
                                        pU(UU.map(((UU, pU) => pU === EU ? aU : UU)))
                                      }
                                    }), (0, MU.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${EU+1}`,
                                      onClick: () => {
                                        pU(UU.filter(((UU, pU) => pU !== EU)))
                                      },
                                      children: (0, MU.jsx)(VU, {
                                        name: "cross"
                                      })
                                    })]
                                  }, EU))), (0, MU.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var aU;
                                      pU([...UU, null !== (aU = UU.at(-1)) && void 0 !== aU ? aU : "#ffffff"])
                                    },
                                    children: [(0, MU.jsx)(VU, {
                                      name: "plus"
                                    }), 0 === UU.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var sU;
                                const UU = "number" === typeof aU ? aU : Number(null !== (sU = pU.defaultText) && void 0 !== sU ? sU : 0);
                                return (0, MU.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, MU.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: UU,
                                    "aria-label": dU,
                                    onChange: UU => {
                                      cU(Number(UU.target.value))
                                    }
                                  }), (0, MU.jsx)("output", {
                                    children: UU.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, MU.jsxs)("select", {
                                  value: String(null !== aU && void 0 !== aU ? aU : ""),
                                  "aria-label": dU,
                                  onChange: UU => {
                                    cU(HU(UU.target.value))
                                  },
                                  children: [!pU.isRequired && (0, MU.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", pU.defaultText, ")"]
                                  }), XU.options.map((UU => (0, MU.jsx)("option", {
                                    value: UU,
                                    children: UU
                                  }, UU)))]
                                });
                              case "icon":
                                return (0, MU.jsx)(QX, {
                                  value: String(null !== aU && void 0 !== aU ? aU : ""),
                                  fontAwesomeIcons: EU,
                                  onChange: cU
                                })
                            }
                          }

                          function JX(UU, pU) {
                            const aU = Array.from(UU.querySelectorAll(Aa.c)),
                              EU = aU[0],
                              cU = aU.at(-1);
                            if (!EU || !cU) return;
                            const XU = document.activeElement;
                            !pU.shiftKey || XU !== EU && XU !== UU ? pU.shiftKey || XU !== cU || (pU.preventDefault(), EU.focus()) : (pU.preventDefault(), cU.focus())
                          }

                          function yX(UU) {
                            let pU;
                            try {
                              pU = JSON.parse(UU)
                            } catch (aU) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${aU.message}`
                              }
                            }
                            return sE(pU) ? {
                              part: pU,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function kX(UU) {
                            let {
                              parts: pU,
                              index: aU,
                              fontAwesomeIcons: cU,
                              onChange: XU,
                              zI: dU,
                              onClose: HU
                            } = UU;
                            const sU = (0, EU.useContext)(Va),
                              DU = (0, EU.useRef)(null),
                              vU = pU[aU],
                              AU = ya(vU),
                              [nU, KU] = (0, EU.useState)((() => JSON.stringify(vU, null, 2))),
                              bU = (0, EU.useMemo)((() => "other" === AU ? yX(nU).error : null), [AU, nU]);
                            (0, EU.useEffect)((() => {
                              var UU;
                              null === (UU = DU.current) || void 0 === UU || UU.focus()
                            }), []);
                            const CU = (0, MU.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: UU => {
                                UU.target === UU.currentTarget && HU()
                              },
                              children: (0, MU.jsxs)("div", {
                                ref: DU,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${aU+1}: ${ta[AU]}`,
                                tabIndex: -1,
                                onKeyDown: UU => {
                                  (0, GX.f)(UU.nativeEvent) || ("Escape" === UU.key ? (UU.stopPropagation(), HU()) : "Tab" === UU.key && DU.current && JX(DU.current, UU))
                                },
                                children: [(0, MU.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, MU.jsxs)("div", {
                                    children: [(0, MU.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", aU + 1]
                                    }), (0, MU.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: ta[AU]
                                    })]
                                  }), (0, MU.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: HU,
                                    children: (0, MU.jsx)(VU, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, MU.jsx)(LX, {
                                  parts: pU,
                                  className: "DocsTextDialogPreview"
                                }), (0, MU.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === AU ? (0, MU.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, MU.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, MU.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: nU,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: UU => {
                                        KU(UU.target.value);
                                        const pU = yX(UU.target.value);
                                        null !== pU.part && XU(pU.part)
                                      }
                                    }), bU && (0, MU.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: bU
                                    })]
                                  }) : oa[AU].map((UU => {
                                    const pU = ma(vU, UU.path),
                                      aU = UU.isRequired ? JSON.stringify(UE(vU, UU.path)) === JSON.stringify(vU) : void 0 === pU;
                                    return (0, MU.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, MU.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, MU.jsx)("span", {
                                          children: UU.label
                                        }), (0, MU.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: aU,
                                          "aria-label": `Reset ${UU.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            XU(UE(vU, UU.path))
                                          },
                                          children: [(0, MU.jsx)(VU, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, MU.jsx)(tX, {
                                        property: UU,
                                        value: pU,
                                        fontAwesomeIcons: cU,
                                        onChange: pU => {
                                          XU(Oa(vU, UU.path, pU))
                                        }
                                      }), !UU.isRequired && (0, MU.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", UU.defaultText]
                                      })]
                                    }, UU.path.join("."))
                                  }))
                                }), (0, MU.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, MU.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: dU,
                                    children: [(0, MU.jsx)(VU, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, MU.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: HU,
                                    children: "Done"
                                  })]
                                }), (0, MU.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: SX.map((UU => (0, MU.jsx)("option", {
                                    value: UU
                                  }, UU)))
                                })]
                              })
                            });
                            return sU ? (0, hU.createPortal)(CU, sU) : CU
                          }
                          const oX = [{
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
                            gX = Object.keys(Ja);

                          function mX(UU) {
                            let {
                              fontAwesomeIcons: pU
                            } = UU;
                            const [aU, cU] = (0, EU.useState)(oX[0].parts), [dU, HU] = (0, EU.useState)((() => cE(oX[0].parts))), [sU, hU] = (0, EU.useState)(null), [DU, vU] = (0, EU.useState)(!1), [AU, nU] = (0, EU.useState)(null), [KU, bU] = (0, EU.useState)(!1), [CU, rU] = (0, EU.useState)(null), TU = (0, EU.useRef)(null), fU = cE(aU);
                            (0, EU.useLayoutEffect)((() => {
                              var UU;
                              if (!CU) return;
                              const pU = UU => {
                                  var pU;
                                  return null === (pU = TU.current) || void 0 === pU ? void 0 : pU.querySelector(`[data-focus-key="${UU}"]`)
                                },
                                aU = pU(CU.key);
                              null === (UU = aU && !aU.disabled ? aU : pU(CU.fallback)) || void 0 === UU || UU.focus(), rU(null)
                            }), [CU]);
                            const WU = UU => {
                                cU(UU), HU(cE(UU)), hU(null)
                              },
                              qU = (UU, pU) => {
                                WU(aU.map(((aU, EU) => EU === UU ? pU : aU)))
                              },
                              lU = UU => {
                                WU(aU.filter(((pU, aU) => aU !== UU))), rU({
                                  key: `edit-${Math.min(UU,aU.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              RU = (UU, pU) => {
                                const EU = [...aU],
                                  [cU] = EU.splice(UU, 1);
                                EU.splice(UU + pU, 0, cU), WU(EU);
                                rU({
                                  key: `${pU<0?"up":"down"}-${UU+pU}`,
                                  fallback: `edit-${UU+pU}`
                                })
                              },
                              FU = UU => {
                                WU([...aU, Ja[UU]]), bU(!1), nU(aU.length)
                              };
                            return (0, MU.jsxs)("section", {
                              ref: TU,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, MU.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, MU.jsxs)("div", {
                                  children: [(0, MU.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, MU.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, MU.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: oX.map((UU => (0, MU.jsx)("button", {
                                  type: "button",
                                  className: XU()("DocsVariantChip", {
                                    Active: fU === cE(UU.parts)
                                  }),
                                  onClick: () => {
                                    WU(UU.parts)
                                  },
                                  children: UU.label
                                }, UU.label)))
                              }), (0, MU.jsx)(LX, {
                                parts: aU,
                                className: "DocsTextEditorPreview"
                              }), (0, MU.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, MU.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, MU.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, MU.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [aU.map(((UU, pU) => {
                                      const EU = ya(UU);
                                      return (0, MU.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, MU.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${pU}`,
                                          "aria-label": `Edit part ${pU+1}, ${ta[EU]}`,
                                          onClick: () => {
                                            nU(pU)
                                          },
                                          children: [(0, MU.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: ta[EU]
                                          }), (0, MU.jsx)(LX, {
                                            parts: [UU],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== EU && (0, MU.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: pE(UU)
                                          })]
                                        }), (0, MU.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, MU.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${pU+1} up`,
                                            "data-focus-key": `up-${pU}`,
                                            disabled: 0 === pU,
                                            onClick: () => {
                                              RU(pU, -1)
                                            },
                                            children: (0, MU.jsx)(VU, {
                                              name: "chevron-up"
                                            })
                                          }), (0, MU.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${pU+1} down`,
                                            "data-focus-key": `down-${pU}`,
                                            disabled: pU === aU.length - 1,
                                            onClick: () => {
                                              RU(pU, 1)
                                            },
                                            children: (0, MU.jsx)(VU, {
                                              name: "chevron-down"
                                            })
                                          }), (0, MU.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${pU+1}`,
                                            onClick: () => {
                                              lU(pU)
                                            },
                                            children: (0, MU.jsx)(VU, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, pU)
                                    })), 0 === aU.length && (0, MU.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, MU.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: UU => {
                                      "Escape" === UU.key && KU && (UU.stopPropagation(), bU(!1), rU({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, MU.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": KU,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        bU(!KU)
                                      },
                                      children: [(0, MU.jsx)(VU, {
                                        name: "plus"
                                      }), "Add a part", (0, MU.jsx)(VU, {
                                        name: KU ? "chevron-up" : "chevron-down"
                                      })]
                                    }), KU && (0, MU.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: gX.map((UU => (0, MU.jsx)("li", {
                                        children: (0, MU.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            FU(UU)
                                          },
                                          children: ta[UU]
                                        })
                                      }, UU)))
                                    })]
                                  })]
                                }), (0, MU.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, MU.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, MU.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": DU,
                                      onClick: () => {
                                        vU(!DU)
                                      },
                                      children: [(0, MU.jsx)(VU, {
                                        name: DU ? "check" : "pencil"
                                      }), DU ? "Done" : "Edit"]
                                    })]
                                  }), DU ? (0, MU.jsxs)(MU.Fragment, {
                                    children: [(0, MU.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: dU,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: UU => {
                                        HU(UU.target.value);
                                        const pU = hE(UU.target.value);
                                        hU(pU.error), pU.parts && cU(pU.parts)
                                      }
                                    }), sU && (0, MU.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: sU
                                    })]
                                  }) : (0, MU.jsx)(BU, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${fU})`
                                  })]
                                })]
                              }), null !== AU && AU < aU.length && (0, MU.jsx)(kX, {
                                parts: aU,
                                index: AU,
                                fontAwesomeIcons: pU,
                                onChange: UU => {
                                  qU(AU, UU)
                                },
                                zI: () => {
                                  lU(AU), nU(null)
                                },
                                onClose: () => {
                                  nU(null), rU({
                                    key: `edit-${AU}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var wX = aU(8728),
                            OX = aU(8711),
                            Ud = aU(8721),
                            pd = aU(8730),
                            Ed = aU(7609);
                          const cd = 40,
                            Xd = 800,
                            dd = 150,
                            Hd = 8e3,
                            sd = 2e3;

                          function hd(UU, pU) {
                            return 12 * Math.log2(pU / UU)
                          }

                          function Dd(UU, pU) {
                            return Math.round(UU * 2 ** (pU / 12) * 10) / 10
                          }

                          function vd(UU) {
                            return `${UU} ms`
                          }

                          function Ad(UU) {
                            return `${UU} st`
                          }
                          const nd = [{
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

                          function Md(UU) {
                            let {
                              synth: pU,
                              onChange: aU
                            } = UU;
                            const EU = (0, wX.k)(pU);
                            return (0, MU.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, MU.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, MU.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, MU.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, MU.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, MU.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, MU.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: wX.i.map((UU => (0, MU.jsx)("button", {
                                      type: "button",
                                      className: XU()("DocsVariantChip", {
                                        Active: pU.waveform === UU
                                      }),
                                      "aria-pressed": pU.waveform === UU,
                                      onClick: () => {
                                        aU({
                                          waveform: UU
                                        })
                                      },
                                      children: UU
                                    }, UU)))
                                  })]
                                }), (0, MU.jsx)(TX, {
                                  label: "Pitch",
                                  min: 0,
                                  max: hd(cd, Xd),
                                  step: .1,
                                  value: hd(cd, pU.pitchHz),
                                  format: () => `${pU.pitchHz} Hz`,
                                  onChange: UU => {
                                    aU({
                                      pitchHz: Dd(cd, UU)
                                    })
                                  }
                                }), (0, MU.jsx)(TX, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: pU.syllableMs,
                                  format: vd,
                                  onChange: UU => {
                                    aU({
                                      syllableMs: UU
                                    })
                                  }
                                }), (0, MU.jsx)(TX, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: pU.volume,
                                  onChange: UU => {
                                    aU({
                                      volume: UU
                                    })
                                  }
                                })]
                              }), (0, MU.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, MU.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, MU.jsx)(TX, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: pU.durationMs,
                                  format: vd,
                                  onChange: UU => {
                                    aU({
                                      durationMs: UU
                                    })
                                  }
                                }), (0, MU.jsx)(TX, {
                                  label: "Fade in",
                                  min: 0,
                                  max: EU.durationMs,
                                  step: 1,
                                  value: EU.attackMs,
                                  format: vd,
                                  onChange: UU => {
                                    aU({
                                      attackMs: UU
                                    })
                                  }
                                }), (0, MU.jsx)(TX, {
                                  label: "Fade out",
                                  min: 0,
                                  max: EU.durationMs - EU.attackMs,
                                  step: 1,
                                  value: EU.releaseMs,
                                  format: vd,
                                  onChange: UU => {
                                    aU({
                                      releaseMs: UU
                                    })
                                  }
                                }), (0, MU.jsx)(TX, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: pU.glideSemitones,
                                  format: Ad,
                                  onChange: UU => {
                                    aU({
                                      glideSemitones: UU
                                    })
                                  }
                                }), (0, MU.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, MU.jsx)(Ed.b, {
                                    checked: null !== pU.lowpassHz,
                                    onChange: UU => {
                                      aU({
                                        lowpassHz: UU.target.checked ? sd : null
                                      })
                                    }
                                  }), (0, MU.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== pU.lowpassHz && (0, MU.jsx)(TX, {
                                  label: "Filter",
                                  min: 0,
                                  max: hd(dd, Hd),
                                  step: .1,
                                  value: hd(dd, pU.lowpassHz),
                                  format: () => `${pU.lowpassHz} Hz`,
                                  onChange: UU => {
                                    aU({
                                      lowpassHz: Dd(dd, UU)
                                    })
                                  }
                                })]
                              }), (0, MU.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, MU.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), nd.map((UU => {
                                  let {
                                    key: EU,
                                    label: cU,
                                    max: XU
                                  } = UU;
                                  return (0, MU.jsx)(TX, {
                                    label: cU,
                                    min: 0,
                                    max: XU,
                                    step: .1,
                                    value: pU.intonation[EU],
                                    format: Ad,
                                    onChange: UU => {
                                      aU({
                                        intonation: {
                                          ...pU.intonation,
                                          [EU]: UU
                                        }
                                      })
                                    }
                                  }, EU)
                                }))]
                              })]
                            })
                          }
                          const Kd = Object.keys(wX.j),
                            Vd = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function bd(UU) {
                            var pU;
                            const aU = JSON.stringify((0, wX.k)(UU));
                            return null !== (pU = Kd.find((UU => JSON.stringify((0, wX.k)(wX.j[UU])) === aU))) && void 0 !== pU ? pU : null
                          }

                          function Cd(UU) {
                            let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof UU || null === UU) return JSON.stringify(UU);
                            return `{\n${Object.entries(UU).map((UU=>{let[aU,EU]=UU;return`${pU}    ${aU}: ${Cd(EU,`${pU}    `)},`})).join("\n")}\n${pU}}`
                          }

                          function rd(UU, pU, aU) {
                            const EU = bd(UU),
                              cU = [`    line: ${JSON.stringify(pU)},`];
                            return aU && cU.push(`    speakerName: ${JSON.stringify(aU)},`), cU.push("    voice,"), `const voice = ${EU?JSON.stringify(EU):Cd((0,wX.k)(UU))}\n\napi.setClientOption(playerId, "dialogue", {\n${cU.join("\n")}\n})`
                          }
                          const Td = 400,
                            fd = 90;
                          let Wd = null;

                          function qd(UU, pU, aU) {
                            return Wd ??= new AudioContext, Wd.resume(), (0, pd.d)(Wd, Wd.destination, UU, pU, aU, (() => {}))
                          }

                          function ld() {
                            const [UU, pU] = (0, EU.useState)(wX.j.regular), [aU, cU] = (0, EU.useState)(Vd[0]), [dU, HU] = (0, EU.useState)("Innkeeper"), [sU, hU] = (0, EU.useState)(0), DU = Rc((UU => UU.volume)), vU = (0, EU.useRef)(null), AU = (0, EU.useRef)(0), nU = (0, EU.useRef)(0), KU = () => {
                              var UU;
                              null === (UU = vU.current) || void 0 === UU || UU.call(vU), vU.current = null
                            };
                            (0, EU.useEffect)((() => () => {
                              var UU;
                              null === (UU = vU.current) || void 0 === UU || UU.call(vU), window.clearTimeout(AU.current)
                            }), []);
                            const bU = (0, EU.useMemo)((() => ({
                                line: aU,
                                speakerName: dU || void 0,
                                voice: UU
                              })), [aU, dU, UU]),
                              CU = (0, EU.useRef)(bU);
                            CU.current = bU;
                            const TU = bd(UU),
                              fU = UU => {
                                window.clearTimeout(AU.current), KU();
                                const {
                                  plan: pU,
                                  synth: aU
                                } = (0, Ud.d)(UU);
                                aU && (vU.current = qd(aU, pU.blips, DU)), hU((UU => UU + 1))
                              },
                              WU = UU => {
                                const aU = wX.j[UU];
                                pU(aU), fU({
                                  ...bU,
                                  voice: aU
                                })
                              },
                              qU = rd(UU, aU, dU);
                            return (0, MU.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, MU.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, MU.jsxs)("div", {
                                  children: [(0, MU.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, MU.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, MU.jsx)(rU, {
                                  text: qU,
                                  label: "Copy code"
                                })]
                              }), (0, MU.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Kd.map((UU => (0, MU.jsx)("button", {
                                  type: "button",
                                  className: XU()("DocsVariantChip", {
                                    Active: TU === UU
                                  }),
                                  "aria-pressed": TU === UU,
                                  onClick: () => {
                                    WU(UU)
                                  },
                                  children: UU
                                }, UU))), !TU && (0, MU.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, MU.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, MU.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, MU.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, MU.jsx)(OX.b, {
                                      display: bU
                                    }, sU)
                                  }), (0, MU.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: UU => {
                                      UU.preventDefault(), fU(bU)
                                    },
                                    children: [(0, MU.jsx)("input", {
                                      value: aU,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: UU => {
                                        cU(UU.target.value)
                                      }
                                    }), (0, MU.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, MU.jsx)(VU, {
                                        name: "play"
                                      }), (0, MU.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, MU.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Vd.map((UU => (0, MU.jsx)("button", {
                                      type: "button",
                                      className: XU()("DocsVariantChip", {
                                        Active: aU === UU
                                      }),
                                      onClick: () => {
                                        var pU;
                                        cU(pU = UU), fU({
                                          ...bU,
                                          line: pU
                                        })
                                      },
                                      children: UU
                                    }, UU)))
                                  }), (0, MU.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, MU.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, MU.jsx)("input", {
                                      value: dU,
                                      placeholder: "No name",
                                      onChange: UU => {
                                        HU(UU.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, MU.jsx)(Md, {
                                  synth: UU,
                                  onChange: aU => {
                                    const EU = {
                                      ...UU,
                                      ...aU
                                    };
                                    pU(EU);
                                    const cU = {
                                        ...bU,
                                        voice: EU
                                      },
                                      XU = performance.now();
                                    if (XU - nU.current >= fd) {
                                      nU.current = XU, KU();
                                      const UU = (0, Ud.d)(cU).plan.blips[0];
                                      UU && (vU.current = qd((0, wX.k)(EU), [{
                                        ...UU,
                                        atMs: 0
                                      }], DU))
                                    }
                                    window.clearTimeout(AU.current), AU.current = window.setTimeout((() => {
                                      fU(CU.current)
                                    }), Td)
                                  }
                                })]
                              }), (0, MU.jsx)(BU, {
                                code: qU,
                                lang: "ts"
                              })]
                            })
                          }
                          var Rd = aU(8745);
                          const Fd = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            Pd = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Id = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${Pd}`, "g"), Rd.n],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, Rd.n]
                            ];

                          function Zd(UU) {
                            return `${UU.pageId}#${UU.anchor}`
                          }
                          let xd, zd, Bd;

                          function ud(UU) {
                            const pU = (0, uU.k)(UU),
                              aU = new Set;
                            for (const [, , EU] of pU.matchAll(uU.e)) {
                              const UU = EU.startsWith("#") ? Gp(EU) : null,
                                pU = UU ? Zd({
                                  pageId: UU.page.id,
                                  anchor: UU.anchor
                                }) : null;
                              null !== pU && (xd || (xd = new Set(xp.flatMap((UU => Tp(UU.layout) ? Np(UU).sections.map((pU => Zd({
                                pageId: UU.id,
                                anchor: pU.heading.anchor
                              }))) : [])))), xd).has(pU) && aU.add(pU)
                            }
                            for (const [, , EU] of pU.matchAll(Fd)) {
                              const UU = va(EU);
                              UU && aU.add(Zd(UU))
                            }
                            return aU
                          }

                          function Yd(UU) {
                            return UU.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                          }

                          function Nd(UU, pU) {
                            const aU = new Set,
                              EU = Yd(UU);
                            for (const [, cU] of EU.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) aU.add(cU);
                            for (const [cU, XU] of Id)
                              for (const [, UU] of(0, Rd.e)(EU, cU, XU)) pU.has(UU) && aU.add(UU);
                            return aU
                          }

                          function Ld(UU, pU, aU, EU) {
                            const cU = UU.get(pU);
                            cU ? !EU && cU.some((UU => UU.pageId === aU.pageId)) || cU.push(aU) : UU.set(pU, [aU])
                          }

                          function Gd() {
                            if (!zd) {
                              zd = new Map;
                              const UU = Bp("changelog");
                              for (const pU of Np(UU).sections) {
                                const aU = new Set(pU.blocks.flatMap((UU => [...ud(UU)])));
                                for (const EU of aU) {
                                  const aU = {
                                    pageId: UU.id,
                                    anchor: pU.heading.anchor,
                                    label: pU.heading.text
                                  };
                                  Ld(zd, EU, aU, !0)
                                }
                              }
                            }
                            return zd
                          }

                          function Sd() {
                            if (!Bd) {
                              Bd = new Map;
                              const EU = new Set(xp.filter((UU => "callbacks" === UU.layout)).flatMap((UU => Np(UU).sections.map((UU => UU.heading.text)))));
                              for (const cU of xp)
                                if (("article" === cU.layout || "snippets" === cU.layout) && "codeApi" === cU.section)
                                  for (const XU of (0, uU.z)(Np(cU)))
                                    for (const {
                                        code: dU
                                      }
                                      of(0, uU.o)(XU.blocks))
                                      for (const HU of Nd(dU, EU)) {
                                        const EU = Da().get(HU);
                                        if (EU) {
                                          var UU, pU, aU;
                                          const dU = {
                                            pageId: cU.id,
                                            anchor: null !== (UU = null === (pU = XU.heading) || void 0 === pU ? void 0 : pU.anchor) && void 0 !== UU ? UU : "",
                                            label: null !== (aU = cU.navTitle) && void 0 !== aU ? aU : cU.title
                                          };
                                          Ld(Bd, Zd(EU), dU, !1)
                                        }
                                      }
                            }
                            return Bd
                          }
                          const jd = /^[A-Za-z_$][\w$]*$/;

                          function ed(UU) {
                            return jd.test(UU.name) ? UU.name : "options"
                          }

                          function Qd(UU, pU) {
                            const aU = UU.params.map(ed).join(", ");
                            return pU ? `${UU.name} = (${aU}) => {\n\t\n}` : `api.${UU.name}(${aU})`
                          }

                          function td(UU) {
                            let {
                              method: pU,
                              isCallback: aU
                            } = UU;
                            return (0, MU.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, MU.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [aU ? (0, MU.jsxs)(MU.Fragment, {
                                  children: [(0, MU.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: pU.name
                                  }), (0, MU.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, MU.jsxs)(MU.Fragment, {
                                  children: [(0, MU.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, MU.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: pU.name
                                  }), (0, MU.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), pU.params.map(((UU, aU) => (0, MU.jsxs)(EU.Fragment, {
                                  children: [aU > 0 && (0, MU.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, MU.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${pU.name}-${ed(UU)}`,
                                    children: UU.name
                                  })]
                                }, UU.name))), (0, MU.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: aU ? ") => " : ")"
                                }), aU && !pU.returns && (0, MU.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), pU.returns && pU.returns.type && (0, MU.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!aU && (0, MU.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, MU.jsx)(Pa, {
                                  type: pU.returns.type
                                })]
                              })]
                            })
                          }

                          function Jd(UU) {
                            let {
                              title: pU,
                              references: aU
                            } = UU;
                            const cU = (0, EU.useContext)(Ma);
                            return (0, MU.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, MU.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: pU
                              }), aU.map((UU => (0, MU.jsx)(dU.c, {
                                to: jp(cU, Bp(UU.pageId), UU.anchor),
                                children: UU.label
                              }, `${UU.pageId}#${UU.anchor}`)))]
                            })
                          }

                          function yd(UU) {
                            var pU, aU;
                            let {
                              pageId: EU,
                              anchor: cU
                            } = UU;
                            const XU = Zd({
                                pageId: EU,
                                anchor: cU
                              }),
                              dU = null !== (pU = Sd().get(XU)) && void 0 !== pU ? pU : [],
                              HU = null !== (aU = Gd().get(XU)) && void 0 !== aU ? aU : [];
                            return 0 === dU.length && 0 === HU.length ? null : (0, MU.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [dU.length > 0 && (0, MU.jsx)(Jd, {
                                title: "Used in",
                                references: dU
                              }), HU.length > 0 && (0, MU.jsx)(Jd, {
                                title: "Changelog",
                                references: HU
                              })]
                            })
                          }

                          function kd(UU) {
                            let {
                              method: pU,
                              pageId: aU,
                              anchor: EU,
                              isCallback: cU
                            } = UU;
                            const XU = cU ? void 0 : (ca ??= da(ep.default), ca).get(pU.name),
                              dU = pU.description.length > 0 || null === XU || void 0 === XU || !XU.description ? pU.description : (0, uU.D)(XU.description);
                            return (0, MU.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, MU.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, MU.jsx)(KE, {
                                  level: 2,
                                  text: pU.name,
                                  anchor: EU,
                                  className: "DocsCardTitle"
                                }), (0, MU.jsx)(rU, {
                                  text: Qd(pU, cU),
                                  label: cU ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, MU.jsx)(td, {
                                method: pU,
                                isCallback: cU
                              }), XU && null !== XU.deprecation && (0, MU.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, MU.jsx)("strong", {
                                  children: "Deprecated"
                                }), XU.deprecation && (0, MU.jsxs)(MU.Fragment, {
                                  children: [": ", (0, MU.jsx)(la, {
                                    text: (HU = XU.deprecation, (0, Rd.x)(HU, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, Rd.l)("`\\w"), (UU => {
                                      let [pU] = UU;
                                      return Da().has(pU) ? `\`${pU}\`` : pU
                                    })))
                                  })]
                                })]
                              }), dU.length > 0 && (0, MU.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, MU.jsx)(rE, {
                                  blocks: dU
                                })
                              }), pU.params.length > 0 && (0, MU.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, MU.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, MU.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: pU.params.map((UU => (0, MU.jsxs)("div", {
                                    id: `${pU.name}-${ed(UU)}`,
                                    className: "DocsParam",
                                    children: [(0, MU.jsxs)("dt", {
                                      children: [(0, MU.jsx)("code", {
                                        className: "DocsParamName",
                                        children: UU.name
                                      }), (0, MU.jsx)(Pa, {
                                        type: UU.type
                                      })]
                                    }), UU.description && (0, MU.jsx)("dd", {
                                      children: (0, MU.jsx)(la, {
                                        text: UU.description
                                      })
                                    })]
                                  }, UU.name)))
                                })]
                              }), pU.returns && (pU.returns.type || pU.returns.description.length > 0) && (0, MU.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, MU.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, MU.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [pU.returns.type && (0, MU.jsx)(Pa, {
                                    type: pU.returns.type
                                  }), pU.returns.description.length > 0 && (0, MU.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, MU.jsx)(rE, {
                                      blocks: pU.returns.description
                                    })
                                  })]
                                })]
                              }), (0, MU.jsx)(yd, {
                                pageId: aU,
                                anchor: EU
                              })]
                            });
                            var HU
                          }

                          function od(UU) {
                            var pU;
                            return null !== UU.defaultValue && "undefined" !== UU.defaultValue ? UU.defaultValue : null !== (pU = UU.example) && void 0 !== pU ? pU : "value"
                          }

                          function gd(UU) {
                            let {
                              setting: pU,
                              pageId: aU,
                              anchor: EU,
                              setterSnippet: cU
                            } = UU;
                            const XU = null === pU.defaultValue ? null : ra(pU.defaultValue);
                            return (0, MU.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, MU.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, MU.jsx)(KE, {
                                  level: 2,
                                  text: pU.name,
                                  anchor: EU,
                                  className: "DocsCardTitle"
                                }), (0, MU.jsx)(rU, {
                                  text: cU(pU.name, od(pU)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, MU.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, MU.jsxs)("div", {
                                  children: [(0, MU.jsx)("dt", {
                                    children: "Type"
                                  }), (0, MU.jsx)("dd", {
                                    children: (0, MU.jsx)(Pa, {
                                      type: pU.type
                                    })
                                  })]
                                }), null !== pU.defaultValue && (0, MU.jsxs)("div", {
                                  children: [(0, MU.jsx)("dt", {
                                    children: "Default"
                                  }), (0, MU.jsx)("dd", {
                                    children: (0, MU.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [XU && (0, MU.jsx)(Ta, {
                                        colour: XU
                                      }), pU.defaultValue]
                                    })
                                  })]
                                }), null !== pU.example && (0, MU.jsxs)("div", {
                                  children: [(0, MU.jsx)("dt", {
                                    children: "Example"
                                  }), (0, MU.jsx)("dd", {
                                    children: (0, MU.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: pU.example
                                    })
                                  })]
                                })]
                              }), pU.description.length > 0 && (0, MU.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, MU.jsx)(rE, {
                                  blocks: pU.description
                                })
                              }), (0, MU.jsx)(yd, {
                                pageId: aU,
                                anchor: EU
                              })]
                            })
                          }

                          function md(UU) {
                            let {
                              section: pU
                            } = UU;
                            return (0, MU.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, MU.jsx)(KE, {
                                level: 2,
                                text: pU.heading.text,
                                anchor: pU.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, MU.jsx)("div", {
                                className: "DocsProse",
                                children: (0, MU.jsx)(rE, {
                                  blocks: pU.blocks
                                })
                              })]
                            })
                          }

                          function wd(UU) {
                            let {
                              section: pU
                            } = UU;
                            return (0, MU.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, MU.jsx)(KE, {
                                level: pU.heading.level,
                                text: pU.heading.text,
                                anchor: pU.heading.anchor
                              }), (0, MU.jsx)(rE, {
                                blocks: pU.blocks
                              })]
                            })
                          }
                          var Od = aU(2489);

                          function UH(UU) {
                            let {
                              action: pU,
                              detail: aU
                            } = UU;
                            return (0, MU.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [pU, (0, MU.jsx)("span", {
                                className: "DocsActionDetail",
                                children: aU
                              })]
                            })
                          }

                          function pH(UU) {
                            let {
                              label: pU,
                              fileName: aU,
                              detail: EU,
                              blob: cU
                            } = UU;
                            return (0, MU.jsx)(UH, {
                              action: (0, MU.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, Od.e)(cU(), aU)
                                },
                                "aria-label": `Download ${aU}`,
                                children: [(0, MU.jsx)(VU, {
                                  name: "layers"
                                }), (0, MU.jsx)("span", {
                                  children: pU
                                })]
                              }),
                              detail: (0, MU.jsxs)(MU.Fragment, {
                                children: [(0, MU.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: aU
                                }), EU && (0, MU.jsx)("span", {
                                  children: EU
                                })]
                              })
                            })
                          }

                          function aH(UU) {
                            let {
                              title: pU,
                              downloads: aU
                            } = UU;
                            return (0, MU.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, MU.jsx)(KE, {
                                level: 2,
                                text: pU,
                                anchor: (0, uU.v)(pU)
                              }), aU.map((UU => (0, MU.jsx)(pH, {
                                label: UU.name,
                                fileName: UU.fileName,
                                detail: UU.detail,
                                blob: UU.blob
                              }, UU.fileName)))]
                            })
                          }

                          function EH() {
                            const [UU, pU] = (0, EU.useState)(null), [cU, XU] = (0, EU.useState)(!1);
                            return (0, EU.useEffect)((() => {
                              let UU = !1;
                              return aU.e(174).then((() => aU(43995))).then((aU => {
                                const EU = aU.getShaderKitDownloads();
                                UU || pU(EU)
                              })).catch((pU => {
                                console.error("Could not load the shader pack downloads", pU), UU || XU(!0)
                              })), () => {
                                UU = !0
                              }
                            }), []), cU ? (0, MU.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : UU ? (0, MU.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, MU.jsx)(aH, {
                                title: "Packs",
                                downloads: UU.packs
                              }), (0, MU.jsx)(aH, {
                                title: "Presets",
                                downloads: UU.presets
                              }), (0, MU.jsx)(aH, {
                                title: "API files",
                                downloads: UU.apiFiles
                              })]
                            }) : (0, MU.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var cH = aU(8115);

                          function XH() {
                            return (0, MU.jsx)(UH, {
                              action: (0, MU.jsxs)(dU.c, {
                                className: "DocsActionButton",
                                to: cH.e,
                                children: [(0, MU.jsx)(VU, {
                                  name: "sparkle"
                                }), (0, MU.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function dH() {
                            const UU = kU(),
                              pU = (0, uc.c)(),
                              [aU, cU] = (0, EU.useState)(yc),
                              dU = (0, EU.useMemo)((() => UU.map((UU => UU.name))), [UU]),
                              {
                                filter: HU,
                                setFilter: sU,
                                targetName: hU
                              } = Jc(dU, oU),
                              DU = HU.trim().toLowerCase(),
                              vU = (0, EU.useMemo)((() => DU ? UU.filter((UU => [UU.name, UU.file, UU.blocks].some((UU => UU.toLowerCase().includes(DU))))) : UU), [UU, DU]);
                            return (0, MU.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, MU.jsx)(pH, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([jU], {
                                  type: "text/markdown"
                                })
                              }), (0, MU.jsx)(PE, {
                                className: "DocsFilterBar",
                                value: HU,
                                placeholder: `Search ${UU.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: UU => {
                                  sU(UU), cU(yc)
                                },
                                count: DU ? {
                                  visible: vU.length,
                                  total: UU.length
                                } : null
                              }), (0, MU.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: vU.slice(0, aU).map((UU => {
                                  var aU;
                                  const EU = null !== (aU = null === pU || void 0 === pU ? void 0 : pU.getBlockTextureUrl(UU.file)) && void 0 !== aU ? aU : null;
                                  return (0, MU.jsxs)("div", {
                                    id: oU(UU.name),
                                    className: XU()("DocsCatalogueTile", {
                                      Linked: UU.name === hU
                                    }),
                                    children: [(0, MU.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: EU && (0, MU.jsx)(oc, {
                                        src: EU
                                      })
                                    }), (0, MU.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: UU.name,
                                      children: [(0, MU.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: eU
                                      }), UU.name.slice(eU.length)]
                                    }), (0, MU.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [UU.file, UU.frames && ` (${UU.frames})`]
                                    }), UU.blocks && (0, MU.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: UU.blocks
                                    }), (0, MU.jsx)(rU, {
                                      text: UU.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, UU.name)
                                }))
                              }), vU.length > aU && (0, MU.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  cU(vU.length)
                                },
                                children: ["Show all ", vU.length]
                              }), 0 === vU.length && (0, MU.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function HH(UU) {
                            let {
                              section: pU,
                              query: aU
                            } = UU;
                            const {
                              intro: EU
                            } = dp(pU);
                            return (0, MU.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, MU.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, MU.jsx)(KE, {
                                  level: pU.heading.level,
                                  text: pU.heading.text,
                                  anchor: pU.heading.anchor
                                }), (!aU || Hp("", EU, aU)) && (0, MU.jsx)(rE, {
                                  blocks: EU
                                })]
                              }), sp(pU, aU).map((UU => (0, MU.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, MU.jsx)(KE, {
                                  level: 3,
                                  text: UU.heading.text,
                                  anchor: UU.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, MU.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, MU.jsx)(rE, {
                                    blocks: UU.blocks
                                  })
                                })]
                              }, UU.heading.anchor)))]
                            })
                          }
                          const sH = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function hH(UU) {
                            var pU, aU;
                            return null !== (pU = null === (aU = UU.cardKind) || void 0 === aU ? void 0 : aU.many) && void 0 !== pU ? pU : sH[UU.layout]
                          }

                          function DH(UU, pU, aU) {
                            return "wgsl" !== UU.layout ? pU.length : pU.reduce(((UU, pU) => UU + sp(pU, aU).length), 0)
                          }

                          function vH(UU, pU) {
                            let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                            return UU.hasTextureCatalogue ? [] : "wgsl" === UU.layout ? pU.flatMap((UU => {
                              const pU = sp(UU, aU).map((UU => ({
                                anchor: UU.heading.anchor,
                                text: UU.heading.text,
                                level: 3
                              })));
                              return [{
                                anchor: UU.heading.anchor,
                                text: UU.heading.text,
                                level: 2
                              }, ...pU]
                            })) : "article" !== UU.layout ? pU.map((UU => ({
                              anchor: UU.heading.anchor,
                              text: UU.heading.text,
                              level: 2
                            }))) : pU.flatMap((UU => {
                              const pU = UU.blocks.flatMap((UU => "heading" === UU.kind && 3 === UU.level ? [{
                                anchor: UU.anchor,
                                text: UU.text,
                                level: 3
                              }] : []));
                              return [{
                                anchor: UU.heading.anchor,
                                text: UU.heading.text,
                                level: 2
                              }, ...pU]
                            }))
                          }

                          function AH(UU) {
                            let {
                              page: pU,
                              section: aU,
                              query: EU
                            } = UU;
                            if ("wgsl" === pU.layout) return (0, MU.jsx)(HH, {
                              section: aU,
                              query: EU
                            });
                            if ("methods" === pU.layout || "callbacks" === pU.layout) return (0, MU.jsx)(kd, {
                              method: zE(aU),
                              pageId: pU.id,
                              anchor: aU.heading.anchor,
                              isCallback: "callbacks" === pU.layout
                            });
                            if ("settings" === pU.layout) {
                              const UU = uE(aU);
                              if (UU) return (0, MU.jsx)(gd, {
                                setting: UU,
                                pageId: pU.id,
                                anchor: aU.heading.anchor,
                                setterSnippet: pU.setterSnippet
                              })
                            }
                            return "snippets" === pU.layout ? (0, MU.jsx)(md, {
                              section: aU
                            }) : "changelog" === pU.layout ? (0, MU.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, MU.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, MU.jsx)(KE, {
                                  level: 2,
                                  text: aU.heading.text,
                                  anchor: aU.heading.anchor
                                })
                              }), (0, MU.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, MU.jsx)(rE, {
                                  blocks: YE(aU.blocks)
                                })
                              })]
                            }) : pU.gallery ? (0, MU.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, MU.jsx)(KE, {
                                level: aU.heading.level,
                                text: aU.heading.text,
                                anchor: aU.heading.anchor
                              }), (0, MU.jsx)(ec, {
                                kind: pU.gallery,
                                content: Np(pU),
                                blocks: aU.blocks
                              })]
                            }) : (0, MU.jsx)(wd, {
                              section: aU
                            })
                          }

                          function nH(UU) {
                            var pU, aU, cU;
                            let {
                              page: XU,
                              onTocChange: dU
                            } = UU;
                            const HU = Np(XU),
                              [sU, hU] = (0, EU.useState)(""),
                              DU = "article" !== XU.layout,
                              vU = qE(XU.gallery) ? XU.gallery : null,
                              AU = null !== vU,
                              nU = sU.trim().toLowerCase(),
                              KU = (0, EU.useRef)(null),
                              VU = (0, EU.useCallback)((UU => {
                                var pU;
                                null === (pU = KU.current) || void 0 === pU || pU.preview(UU)
                              }), []),
                              bU = (0, EU.useMemo)((() => {
                                if (!XU.hasParticlePlayground) return [];
                                const UU = SE(HU.intro).find((UU => "names" === UU.kind && !UU.names.some((UU => null !== mE(UU.name)))));
                                return "names" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.names.map((UU => UU.name)) : []
                              }), [XU, HU]),
                              CU = (0, EU.useMemo)((() => {
                                if (!XU.hasTextPlayground) return [];
                                const UU = HU.sections.flatMap((UU => UU.blocks.flatMap((UU => {
                                  var pU;
                                  return (null !== (pU = GE(UU)) && void 0 !== pU ? pU : []).flatMap((UU => Qa(UU.name) ? [UU.name] : []))
                                }))));
                                return [...new Set(UU)]
                              }), [XU, HU]),
                              rU = (0, EU.useMemo)((() => nU ? HU.sections.filter((UU => Hp(UU.heading.text, UU.blocks, nU))) : HU.sections), [HU, nU]),
                              TU = (0, EU.useMemo)((() => vH(XU, rU, nU)), [XU, rU, nU]),
                              fU = DH(XU, HU.sections, ""),
                              WU = null !== (pU = XU.childPageIds) && void 0 !== pU ? pU : XU.cardPageIds;
                            return (0, EU.useEffect)((() => {
                              dU(TU)
                            }), [TU, dU]), (0, MU.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, MU.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, MU.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [HU.title || XU.title, XU.badge && (0, MU.jsx)(ua, {
                                    label: XU.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, MU.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (aU = null === (cU = XU.badge) || void 0 === cU ? void 0 : cU.note) && void 0 !== aU ? aU : XU.summary
                                }), (0, MU.jsx)(bX, {
                                  page: XU
                                }), DU && (0, MU.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, MU.jsxs)("span", {
                                    children: [(0, MU.jsx)("strong", {
                                      children: fU
                                    }), " ", hH(XU)]
                                  })
                                })]
                              }), "" === XU.slug && (0, MU.jsx)(tc, {}), vU && (0, MU.jsx)(gc, {
                                kind: vU
                              }, vU), XU.hasParticlePlayground && (0, MU.jsx)(zX, {
                                ref: KU,
                                textures: bU
                              }), !AU && HU.intro.length > 0 && (0, MU.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: XU.gallery ? (0, MU.jsx)(Yc.Provider, {
                                  value: XU.hasParticlePlayground ? VU : null,
                                  children: (0, MU.jsx)(ec, {
                                    kind: XU.gallery,
                                    content: HU,
                                    blocks: HU.intro
                                  })
                                }) : (0, MU.jsx)(rE, {
                                  blocks: YE(HU.intro)
                                })
                              }), XU.hasShaderPackBrowse && (0, MU.jsx)(XH, {}), XU.hasTextPlayground && (0, MU.jsx)(mX, {
                                fontAwesomeIcons: CU
                              }), XU.hasVoicePlayground && (0, MU.jsx)(ld, {}), WU && (0, MU.jsx)(tc, {
                                cards: WU.map((UU => ({
                                  pageId: UU
                                }))),
                                label: XU.title
                              }), XU.hasTextureCatalogue && (0, MU.jsx)(dH, {}), XU.hasShaderDownloads && (0, MU.jsx)(EH, {}), DU && (0, MU.jsx)(PE, {
                                className: "DocsFilterBar",
                                value: sU,
                                placeholder: `Filter ${fU} ${hH(XU)}\u2026`,
                                label: `Filter ${hH(XU)}`,
                                onChange: hU,
                                count: nU ? {
                                  visible: DH(XU, rU, nU),
                                  total: fU
                                } : null
                              }), !AU && !XU.hasTextureCatalogue && (0, MU.jsxs)("div", {
                                className: `DocsSections Layout-${XU.layout}`,
                                children: [rU.map((UU => (0, MU.jsx)(AH, {
                                  page: XU,
                                  section: UU,
                                  query: nU
                                }, UU.heading.anchor))), nU && 0 === rU.length && (0, MU.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", hH(XU), " match \u201c", sU, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const MH = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function KH(UU) {
                            const pU = UU.trim().match(MH);
                            return pU ? {
                              day: pU[1],
                              month: `${pU[2]} ${pU[3]}`
                            } : null
                          }

                          function VH(UU) {
                            let {
                              entry: pU,
                              isActive: aU,
                              onNavigate: EU,
                              label: cU,
                              children: dU
                            } = UU;
                            return (0, MU.jsx)("a", {
                              href: `#${pU.anchor}`,
                              "aria-label": cU,
                              className: XU()(`Level${pU.level}`, {
                                Active: aU
                              }),
                              "aria-current": aU ? "location" : void 0,
                              onClick: UU => {
                                UU.preventDefault(), EU(pU.anchor)
                              },
                              children: dU
                            })
                          }

                          function bH(UU) {
                            let {
                              toc: pU,
                              activeAnchor: aU,
                              onNavigate: cU
                            } = UU;
                            const dU = Math.max(0, pU.findIndex((UU => UU.anchor === aU))),
                              HU = (0, EU.useRef)(null),
                              sU = (0, EU.useRef)(!1);
                            (0, EU.useEffect)((() => {
                              var UU, aU;
                              const EU = null === (UU = HU.current) || void 0 === UU ? void 0 : UU.closest(".DocsToc"),
                                cU = null === (aU = HU.current) || void 0 === aU ? void 0 : aU.querySelector(".DocsTimelineNotch.Active");
                              if (!EU || !cU) return;
                              let XU = 0;
                              if (dU === pU.length - 1) XU = EU.scrollHeight;
                              else if (dU > 0) {
                                const UU = EU.getBoundingClientRect(),
                                  pU = cU.getBoundingClientRect();
                                XU = EU.scrollTop + pU.top + pU.height / 2 - (UU.top + EU.clientHeight / 2)
                              }
                              EU.scrollTo({
                                top: XU,
                                behavior: sU.current ? "smooth" : "auto"
                              }), sU.current = !0
                            }), [dU, pU.length]);
                            const hU = [];
                            return pU.forEach(((UU, pU) => {
                              var aU, EU, cU;
                              const XU = KH(UU.text),
                                dU = null !== (aU = null === XU || void 0 === XU ? void 0 : XU.month) && void 0 !== aU ? aU : null;
                              null !== dU && (null === (EU = hU.at(-1)) || void 0 === EU ? void 0 : EU.month) === dU || hU.push({
                                month: dU,
                                entries: []
                              }), hU.at(-1).entries.push({
                                entry: UU,
                                day: null !== (cU = null === XU || void 0 === XU ? void 0 : XU.day) && void 0 !== cU ? cU : null,
                                index: pU
                              })
                            })), (0, MU.jsx)("ol", {
                              ref: HU,
                              className: "DocsTimeline",
                              children: hU.map((UU => {
                                let {
                                  month: pU,
                                  entries: aU
                                } = UU;
                                return (0, MU.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [pU && (0, MU.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: pU
                                  }), (0, MU.jsx)("ol", {
                                    children: aU.map((UU => {
                                      let {
                                        entry: pU,
                                        day: aU,
                                        index: EU
                                      } = UU;
                                      return (0, MU.jsx)("li", {
                                        className: XU()("DocsTimelineNotch", {
                                          Passed: EU < dU,
                                          Active: EU === dU
                                        }),
                                        children: (0, MU.jsx)(VH, {
                                          entry: pU,
                                          isActive: EU === dU,
                                          onNavigate: cU,
                                          label: pU.text,
                                          children: (0, MU.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== aU && void 0 !== aU ? aU : pU.text
                                          })
                                        })
                                      }, pU.anchor)
                                    }))
                                  })]
                                }, aU[0].entry.anchor)
                              }))
                            })
                          }

                          function CH(UU) {
                            let {
                              isChangelog: pU,
                              toc: aU,
                              activeAnchor: EU,
                              onNavigate: cU
                            } = UU;
                            return 0 === aU.length ? null : (0, MU.jsxs)(MU.Fragment, {
                              children: [(0, MU.jsx)("div", {
                                className: "DocsTocTitle",
                                children: pU ? "Updates" : "On this page"
                              }), pU ? (0, MU.jsx)(bH, {
                                toc: aU,
                                activeAnchor: EU,
                                onNavigate: cU
                              }) : (0, MU.jsx)("ul", {
                                children: aU.map((UU => (0, MU.jsx)("li", {
                                  children: (0, MU.jsx)(VH, {
                                    entry: UU,
                                    isActive: UU.anchor === EU,
                                    onNavigate: cU,
                                    children: UU.text.replace(/`/g, "")
                                  })
                                }, UU.anchor)))
                              })]
                            })
                          }
                          const rH = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            TH = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            fH = 20,
                            WH = 10,
                            qH = 40,
                            lH = 120,
                            RH = new Map;

                          function FH(UU) {
                            if (UU.hasTextureCatalogue) return kU().map((pU => ({
                              page: UU,
                              anchor: oU(pU.name),
                              title: pU.name,
                              kind: "Texture",
                              text: pU.blocks,
                              listedUnder: UU.title
                            })));
                            const pU = UU.gallery;
                            if (!pU) return [];
                            if (qE(pU)) return FE(pU).map((aU => ({
                              page: UU,
                              anchor: jE(pU, aU),
                              title: aU,
                              kind: TH[pU],
                              text: "",
                              listedUnder: UU.title
                            })));
                            const aU = Np(UU);
                            return (0, uU.z)(aU).flatMap((EU => {
                              const cU = EU.heading ? `${UU.title} \u203a ${EU.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : UU.title;
                              return QE(pU, aU, EU.blocks).flatMap((aU => "names" !== aU.kind ? [] : aU.names.map((EU => {
                                const XU = aU.isSongs ? "Song" : TH[pU];
                                return {
                                  page: UU,
                                  anchor: EU.anchor,
                                  title: EU.name,
                                  kind: XU,
                                  text: "",
                                  listedUnder: cU
                                }
                              }))))
                            }))
                          }

                          function PH(UU) {
                            return UU.filter((UU => "paragraph" === UU.kind)).map(uU.k).join(" ").replace(/[`*]/g, "")
                          }

                          function IH(UU) {
                            return Np(UU).sections.flatMap((pU => dp(pU).cards.map((pU => {
                              var aU, EU;
                              return {
                                page: UU,
                                anchor: pU.heading.anchor,
                                title: pU.heading.text,
                                kind: null !== (aU = null === (EU = UU.cardKind) || void 0 === EU ? void 0 : EU.one) && void 0 !== aU ? aU : "Section",
                                text: PH(pU.blocks)
                              }
                            }))))
                          }

                          function ZH(UU) {
                            let pU = RH.get(UU);
                            if (!pU) {
                              pU = xp.filter((pU => pU.section === UU)).flatMap((UU => {
                                const pU = Np(UU),
                                  aU = {
                                    page: UU,
                                    anchor: "",
                                    title: UU.title,
                                    kind: "Page",
                                    text: UU.summary
                                  };
                                if (UU.hasTextureCatalogue) return [aU, ...FH(UU)];
                                if ("wgsl" === UU.layout) {
                                  return [aU, ...pU.sections.map((pU => ({
                                    page: UU,
                                    anchor: pU.heading.anchor,
                                    title: pU.heading.text,
                                    kind: "Section",
                                    text: ""
                                  }))), ...IH(UU)]
                                }
                                const EU = pU.sections.flatMap((pU => {
                                  const aU = {
                                      page: UU,
                                      anchor: pU.heading.anchor,
                                      title: pU.heading.text.replace(/`/g, ""),
                                      kind: rH[UU.layout],
                                      text: PH(pU.blocks)
                                    },
                                    EU = pU.blocks.flatMap((pU => "article" === UU.layout && "heading" === pU.kind && 3 === pU.level ? [{
                                      page: UU,
                                      anchor: pU.anchor,
                                      title: pU.text.replace(/`/g, ""),
                                      kind: "Section",
                                      text: aU.title
                                    }] : []));
                                  return [aU, ...EU]
                                }));
                                return [aU, ...EU, ...FH(UU)]
                              })), RH.set(UU, pU)
                            }
                            return pU
                          }

                          function xH(UU, pU, aU) {
                            const EU = UU.title.toLowerCase();
                            let cU = 0;
                            if (EU === pU) cU = 100;
                            else if (EU.startsWith(pU)) cU = 80;
                            else if (EU.includes(pU)) cU = 60;
                            else if (aU.every((UU => EU.includes(UU)))) cU = 45;
                            else {
                              if (!UU.text.toLowerCase().includes(pU)) return 0;
                              cU = 20
                            }
                            return cU - Math.min(EU.length / 10, 9) + ("Page" === UU.kind ? 8 : "Method" === UU.kind ? 3 : 0) - (UU.listedUnder ? fH : 0)
                          }

                          function zH(UU, pU) {
                            const aU = UU.toLowerCase().indexOf(pU),
                              EU = Math.max(0, aU - lH / 3);
                            return `${EU>0?"\u2026":""}${UU.slice(EU,EU+lH)}${EU+lH<UU.length?"\u2026":""}`
                          }

                          function BH(UU) {
                            let {
                              text: pU,
                              query: aU
                            } = UU;
                            const EU = aU ? pU.toLowerCase().indexOf(aU) : -1;
                            return -1 === EU ? (0, MU.jsx)(MU.Fragment, {
                              children: pU
                            }) : (0, MU.jsxs)(MU.Fragment, {
                              children: [pU.slice(0, EU), (0, MU.jsx)("mark", {
                                children: pU.slice(EU, EU + aU.length)
                              }), pU.slice(EU + aU.length)]
                            })
                          }

                          function uH(UU) {
                            let {
                              basePath: pU,
                              section: aU,
                              onClose: cU
                            } = UU;
                            const dU = (0, HU.v)(),
                              [sU, hU] = (0, EU.useState)(""),
                              [DU, vU] = (0, EU.useState)(0),
                              AU = (0, EU.useRef)(null),
                              nU = (0, EU.useRef)(null),
                              KU = sU.trim().toLowerCase(),
                              bU = (0, EU.useMemo)((() => {
                                const UU = ZH(aU);
                                if (!KU) return UU.filter((UU => "Page" === UU.kind));
                                const pU = KU.split(/\s+/);
                                let EU = 0;
                                return UU.map((UU => ({
                                  entry: UU,
                                  score: xH(UU, KU, pU)
                                }))).filter((UU => UU.score > 0)).sort(((UU, pU) => pU.score - UU.score)).filter((UU => !UU.entry.listedUnder || (EU++, EU <= WH))).slice(0, qH).map((UU => UU.entry))
                              }), [KU, aU]);
                            (0, EU.useEffect)((() => {
                              vU(0)
                            }), [KU]), (0, EU.useEffect)((() => {
                              const UU = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === UU || void 0 === UU || UU.focus()
                              }
                            }), []), (0, EU.useEffect)((() => {
                              var UU, pU;
                              null === (UU = AU.current) || void 0 === UU || null === (pU = UU.querySelector(".Active")) || void 0 === pU || pU.scrollIntoView({
                                block: "nearest"
                              })
                            }), [DU]);
                            const CU = UU => {
                              dU(jp(pU, UU.page, UU.anchor)), cU()
                            };
                            return (0, MU.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: UU => {
                                UU.target === UU.currentTarget && cU()
                              },
                              children: (0, MU.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: UU => {
                                  UU.target !== nU.current && UU.preventDefault()
                                },
                                onKeyDown: UU => {
                                  if ("Escape" === UU.key) cU();
                                  else if ("Tab" === UU.key) {
                                    var pU;
                                    UU.preventDefault(), null === (pU = nU.current) || void 0 === pU || pU.focus()
                                  }
                                },
                                children: [(0, MU.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, MU.jsx)(VU, {
                                    name: "magnifying-glass"
                                  }), (0, MU.jsx)("input", {
                                    ref: nU,
                                    autoFocus: !0,
                                    value: sU,
                                    placeholder: nX[aU].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": bU.length > 0 ? `DocsSearchResult-${DU}` : void 0,
                                    onChange: UU => {
                                      hU(UU.target.value)
                                    },
                                    onKeyDown: UU => {
                                      if ((0, GX.f)(UU.nativeEvent)) UU.stopPropagation();
                                      else if ("ArrowDown" === UU.key || "ArrowUp" === UU.key) {
                                        UU.preventDefault();
                                        const pU = "ArrowDown" === UU.key ? 1 : -1;
                                        vU((DU + pU + bU.length) % Math.max(bU.length, 1))
                                      } else "Enter" === UU.key && bU[DU] && CU(bU[DU])
                                    }
                                  }), (0, MU.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, MU.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: AU,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!KU && (0, MU.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), bU.map(((UU, pU) => {
                                    var aU;
                                    return (0, MU.jsxs)("li", {
                                      id: `DocsSearchResult-${pU}`,
                                      role: "option",
                                      "aria-selected": pU === DU,
                                      className: XU()("DocsSearchResult", {
                                        Active: pU === DU
                                      }),
                                      onMouseMove: () => {
                                        vU(pU)
                                      },
                                      onClick: () => {
                                        CU(UU)
                                      },
                                      children: [(0, MU.jsx)(VU, {
                                        name: UU.page.icon
                                      }), (0, MU.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, MU.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, MU.jsx)(BH, {
                                            text: UU.title,
                                            query: KU
                                          }), "Page" === UU.kind && UU.page.badge && (0, MU.jsx)(ua, {
                                            label: UU.page.badge.label
                                          })]
                                        }), UU.text && (0, MU.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, MU.jsx)(BH, {
                                            text: zH(UU.text, KU),
                                            query: KU
                                          })
                                        })]
                                      }), (0, MU.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === UU.kind ? "Page" : null !== (aU = UU.listedUnder) && void 0 !== aU ? aU : `${UU.kind} \xb7 ${UU.page.title}`
                                      })]
                                    }, `${UU.page.id}#${UU.anchor}`)
                                  })), KU && 0 === bU.length && (0, MU.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", sU, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function YH(UU, pU) {
                            if (pU < 10) return `${UU.toFixed(1)}s`;
                            const aU = Math.floor(UU);
                            return `${Math.floor(aU/60)}:${String(aU%60).padStart(2,"0")}`
                          }

                          function NH() {
                            const UU = Rc((UU => UU.track)),
                              pU = Rc((UU => UU.volume)),
                              [aU, cU] = (0, EU.useState)(0),
                              dU = (0, EU.useRef)(Vc);
                            if ((0, EU.useEffect)((() => {
                                if (!UU) return;
                                if (cU(xc()), "playing" !== UU.status) return;
                                let pU = 0;
                                const aU = () => {
                                  cU(xc()), pU = requestAnimationFrame(aU)
                                };
                                return pU = requestAnimationFrame(aU), () => {
                                  cancelAnimationFrame(pU)
                                }
                              }), [UU]), !UU) return null;
                            const HU = "paused" !== UU.status,
                              sU = Math.min(aU, UU.duration);
                            return (0, MU.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, MU.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, MU.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": HU ? `Pause ${UU.name}` : `Play ${UU.name}`,
                                  onClick: Ic,
                                  children: (0, MU.jsx)(VU, {
                                    name: HU ? "pause" : "play"
                                  })
                                }), (0, MU.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, MU.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, MU.jsx)("code", {
                                      children: UU.name
                                    }), (0, MU.jsx)("span", {
                                      children: UU.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, MU.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, MU.jsx)("span", {
                                      children: YH(sU, UU.duration)
                                    }), (0, MU.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: UU.duration || 1,
                                      step: .01,
                                      value: sU,
                                      disabled: 0 === UU.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${YH(sU,UU.duration)} of ${YH(UU.duration,UU.duration)}`,
                                      onChange: UU => {
                                        const pU = Number(UU.target.value);
                                        Zc(pU), cU(pU)
                                      }
                                    }), (0, MU.jsx)("span", {
                                      children: UU.duration > 0 ? YH(UU.duration, UU.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, MU.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, MU.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === pU ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === pU ? zc(dU.current) : (dU.current = pU, zc(0))
                                    },
                                    children: (0, MU.jsx)(VU, {
                                      name: "volume",
                                      className: XU()({
                                        Muted: 0 === pU
                                      })
                                    })
                                  }), (0, MU.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: pU,
                                    "aria-label": "Volume",
                                    onChange: UU => {
                                      zc(Number(UU.target.value))
                                    }
                                  })]
                                }), (0, MU.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var pU;
                                    null === (pU = document.querySelector(`[data-docs-track="${CSS.escape(bc(UU.name,UU.isSong))}"]`)) || void 0 === pU || pU.focus(), Bc()
                                  },
                                  children: (0, MU.jsx)(VU, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var LH = aU(43);
                          const GH = "docsTheme",
                            SH = window.matchMedia("(prefers-color-scheme: light)");

                          function iH() {
                            const [UU, pU] = (0, EU.useState)((() => {
                              const UU = LH.g.getItem(GH);
                              return "dark" === UU || "light" === UU ? UU : null
                            })), [aU, cU] = (0, EU.useState)(SH.matches ? "light" : "dark");
                            (0, EU.useEffect)((() => {
                              const UU = () => {
                                cU(SH.matches ? "light" : "dark")
                              };
                              return SH.addEventListener("change", UU), () => {
                                SH.removeEventListener("change", UU)
                              }
                            }), []);
                            return [null !== UU && void 0 !== UU ? UU : aU, UU => {
                              LH.g.setItem(GH, UU), pU(UU)
                            }]
                          }

                          function jH(UU) {
                            let {
                              theme: pU,
                              onChange: aU
                            } = UU;
                            const EU = "dark" === pU ? "light" : "dark";
                            return (0, MU.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${EU} theme`,
                              title: `Switch to ${EU} theme`,
                              onClick: () => {
                                aU(EU)
                              },
                              children: (0, MU.jsx)(VU, {
                                name: "dark" === pU ? "moon" : "sun"
                              })
                            })
                          }
                          const eH = "https://github.com/Bloxdy/code-api",
                            QH = "https://discord.gg/playbloxd",
                            tH = 180,
                            JH = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function yH(UU, pU) {
                            const [aU, cU] = (0, EU.useState)("");
                            return (0, EU.useEffect)((() => {
                              if (!pU) return;
                              let aU = 0;
                              const EU = () => {
                                  var EU, XU;
                                  aU = 0;
                                  const dU = pU.getBoundingClientRect().top + tH;
                                  let HU = null !== (EU = null === (XU = UU[0]) || void 0 === XU ? void 0 : XU.anchor) && void 0 !== EU ? EU : "";
                                  for (const pU of UU) {
                                    const UU = document.getElementById(pU.anchor);
                                    UU && UU.getBoundingClientRect().top <= dU && (HU = pU.anchor)
                                  }
                                  pU.scrollTop + pU.clientHeight >= pU.scrollHeight - 2 && pU.scrollTop > 0 && UU.length > 0 && (HU = UU[UU.length - 1].anchor), cU(HU)
                                },
                                XU = () => {
                                  aU || (aU = requestAnimationFrame(EU))
                                };
                              return EU(), pU.addEventListener("scroll", XU, {
                                passive: !0
                              }), () => {
                                cancelAnimationFrame(aU), pU.removeEventListener("scroll", XU)
                              }
                            }), [UU, pU]), aU
                          }

                          function kH(UU) {
                            let {
                              basePath: pU,
                              activePage: aU,
                              embedded: EU,
                              onNavigate: cU
                            } = UU;
                            return (0, MU.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: MX(aU.section, EU).map((UU => (0, MU.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, MU.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: UU.title
                                }), UU.links.map((UU => {
                                  var EU;
                                  let {
                                    pageId: HU,
                                    label: sU
                                  } = UU;
                                  const hU = Bp(HU);
                                  return (0, MU.jsxs)(dU.c, {
                                    to: jp(pU, hU),
                                    className: XU()("DocsNavLink", {
                                      Active: hU.id === aU.id
                                    }),
                                    "aria-current": hU.id === aU.id ? "page" : void 0,
                                    onClick: cU,
                                    children: [(0, MU.jsx)(VU, {
                                      name: hU.icon
                                    }), (0, MU.jsxs)("span", {
                                      children: [null !== (EU = null !== sU && void 0 !== sU ? sU : hU.navTitle) && void 0 !== EU ? EU : hU.title, hU.badge && (0, MU.jsx)(ua, {
                                        label: hU.badge.label
                                      })]
                                    })]
                                  }, hU.id)
                                }))]
                              }, UU.key)))
                            })
                          }

                          function oH(UU) {
                            let {
                              basePath: pU,
                              page: aU
                            } = UU;
                            const EU = (cU = aU.section, zp.filter((UU => UU.section === cU)).flatMap((UU => UU.pageIds)));
                            var cU;
                            const XU = EU.indexOf(aU.id),
                              HU = XU > 0 ? Bp(EU[XU - 1]) : null,
                              sU = XU < EU.length - 1 ? Bp(EU[XU + 1]) : null;
                            return (0, MU.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [HU ? (0, MU.jsxs)(dU.c, {
                                className: "DocsPagerLink Previous",
                                to: jp(pU, HU),
                                children: [(0, MU.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, MU.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: HU.title
                                })]
                              }) : (0, MU.jsx)("span", {}), sU && (0, MU.jsxs)(dU.c, {
                                className: "DocsPagerLink Next",
                                to: jp(pU, sU),
                                children: [(0, MU.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, MU.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: sU.title
                                })]
                              })]
                            })
                          }

                          function gH(UU) {
                            let {
                              basePath: pU,
                              embedded: aU = !1
                            } = UU;
                            const {
                              pageSlug: cU = "",
                              subPageSlug: hU
                            } = (0, HU.B)(), DU = (0, HU.u)(), vU = (0, HU.v)(), AU = (nU = hU ? `${cU}/${hU}` : cU, xp.find((UU => UU.slug === nU)));
                            var nU;
                            const [KU, bU] = iH(), [CU, rU] = (0, EU.useState)(null), [TU, fU] = (0, EU.useState)(!1), [WU, qU] = (0, EU.useState)(!1), [lU, RU] = (0, EU.useState)([]), FU = yH(lU, CU), PU = "" === cU && DU.hash ? ip(DU.hash) : null;
                            (0, EU.useEffect)((() => (sU.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              sU.e.set({
                                musicOnFromPage: !0
                              }), Bc()
                            })), []), (0, EU.useEffect)((() => {
                              const UU = UU => {
                                const pU = UU.target;
                                if (pU.closest(".DocsTextDialog")) return;
                                const aU = pU.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(pU.tagName);
                                "k" === UU.key && (UU.metaKey || UU.ctrlKey) || "/" === UU.key && !aU ? (UU.preventDefault(), qU(!0)) : "Escape" === UU.key && fU(!1)
                              };
                              return window.addEventListener("keydown", UU), () => {
                                window.removeEventListener("keydown", UU)
                              }
                            }), []);
                            const IU = (0, EU.useRef)(null);
                            (0, EU.useLayoutEffect)((() => {
                              var UU, pU;
                              if (!CU) return;
                              const aU = IU.current === DU.pathname;
                              IU.current = DU.pathname;
                              const EU = (0, uU.s)(DU.hash),
                                cU = EU ? document.getElementById(EU) : null;
                              if (null === (UU = CU.querySelector(".DocsTargeted")) || void 0 === UU || UU.classList.remove("DocsTargeted"), null === cU || void 0 === cU || null === (pU = cU.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === pU || pU.classList.add("DocsTargeted"), cU) {
                                var XU;
                                const UU = cU.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (XU = cU.closest(".DocsChangelogEntry")) && void 0 !== XU ? XU : cU).scrollIntoView({
                                  block: UU ? "center" : "start",
                                  behavior: aU ? "smooth" : "auto"
                                })
                              } else aU || CU.scrollTo({
                                top: 0
                              })
                            }), [CU, DU.pathname, DU.hash, DU.key]);
                            const ZU = (0, EU.useCallback)((() => {
                                fU(!1)
                              }), []),
                              xU = (0, EU.useCallback)((UU => {
                                vU({
                                  hash: UU
                                })
                              }), [vU]);
                            if (PU) return (0, MU.jsx)(HU.c, {
                              replace: !0,
                              to: jp(pU, PU.page, PU.anchor)
                            });
                            if (!AU) return (0, MU.jsx)(HU.c, {
                              replace: !0,
                              to: pU
                            });
                            const zU = aU ? "div" : "main",
                              BU = nX[AU.section];
                            return (0, MU.jsx)(Ma.Provider, {
                              value: pU,
                              children: (0, MU.jsx)(Va.Provider, {
                                value: CU,
                                children: (0, MU.jsxs)("div", {
                                  ref: rU,
                                  className: XU()("DocsSite", {
                                    Embedded: aU,
                                    NavOpen: TU
                                  }),
                                  "data-theme": KU,
                                  children: [(0, MU.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, MU.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": TU ? "Close menu" : "Open menu",
                                      "aria-expanded": TU,
                                      onClick: () => {
                                        fU(!TU)
                                      },
                                      children: (0, MU.jsx)(VU, {
                                        name: TU ? "cross" : "menu"
                                      })
                                    }), (0, MU.jsxs)(dU.c, {
                                      to: jp(pU, Bp(BU.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, MU.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, MU.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, MU.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: BU.name
                                      })]
                                    }), (0, MU.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        qU(!0)
                                      },
                                      children: [(0, MU.jsx)(VU, {
                                        name: "magnifying-glass"
                                      }), (0, MU.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, MU.jsxs)("kbd", {
                                        children: [JH ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, MU.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, MU.jsxs)("a", {
                                        href: QH,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, MU.jsx)(VU, {
                                          name: "discord"
                                        }), (0, MU.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === AU.section && (0, MU.jsxs)("a", {
                                        href: eH,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, MU.jsx)(VU, {
                                          name: "external-link"
                                        }), (0, MU.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !aU && (0, MU.jsxs)(dU.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, MU.jsx)(VU, {
                                          name: "play"
                                        }), (0, MU.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, MU.jsx)(jH, {
                                        theme: KU,
                                        onChange: bU
                                      })]
                                    })]
                                  }), (0, MU.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, MU.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, MU.jsx)(kH, {
                                        basePath: pU,
                                        activePage: AU,
                                        embedded: aU,
                                        onNavigate: ZU
                                      })
                                    }), (0, MU.jsx)("div", {
                                      className: "DocsNavScrim",
                                      "data-click-sound": "off",
                                      onClick: ZU
                                    }), (0, MU.jsxs)(zU, {
                                      className: "DocsMain",
                                      children: [(0, MU.jsx)(Ka.Provider, {
                                        value: AU.section,
                                        children: (0, MU.jsx)(nH, {
                                          page: AU,
                                          onTocChange: RU
                                        }, AU.id)
                                      }), (0, MU.jsx)(oH, {
                                        basePath: pU,
                                        page: AU
                                      })]
                                    }), (0, MU.jsx)("aside", {
                                      className: XU()("DocsToc", {
                                        Timeline: "changelog" === AU.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, MU.jsx)(CH, {
                                        isChangelog: "changelog" === AU.layout,
                                        toc: lU,
                                        activeAnchor: FU,
                                        onNavigate: xU
                                      })
                                    })]
                                  }), (0, MU.jsx)(NH, {}), WU && (0, MU.jsx)(uH, {
                                    basePath: pU,
                                    section: AU.section,
                                    onClose: () => {
                                      qU(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 8689: (UU, pU, aU) => {
                          aU.d(pU, {
                            c: () => XU
                          });
                          var EU = aU(76);
                          let cU = null;

                          function XU() {
                            const [UU, pU] = (0, EU.useState)(null);
                            return (0, EU.useEffect)((() => {
                              let UU = !1;
                              return cU ??= Promise.all([aU.e(103), aU.e(102), aU.e(105), aU.e(104), aU.e(106), aU.e(101), aU.e(39), aU.e(180)]).then((() => aU(43989))), cU.then((aU => {
                                UU || pU(aU)
                              }), (UU => {
                                console.error("Could not load the default textures", UU), cU = null
                              })), () => {
                                UU = !0
                              }
                            }), []), UU
                          }
                        }, 8730: (UU, pU, aU) => {
                          aU.d(pU, {
                            d: () => DU,
                            h: () => vU
                          });
                          var EU = aU(8734),
                            cU = aU(28);
                          const XU = .25,
                            dU = .85,
                            HU = .02,
                            sU = .01;

                          function hU(UU, pU, aU, EU, cU, XU, HU) {
                            const {
                              waveform: sU,
                              pitchHz: hU,
                              attackMs: DU,
                              releaseMs: vU,
                              lowpassHz: AU
                            } = aU, nU = cU + EU.durationMs / 1e3, MU = hU * 2 ** (EU.semitones / 12), KU = UU.createOscillator();
                            KU.type = sU, KU.frequency.setValueAtTime(MU, cU), KU.frequency.exponentialRampToValueAtTime(MU * 2 ** (EU.glideSemitones / 12), nU);
                            const VU = cU + Math.min(DU, EU.durationMs) / 1e3,
                              bU = UU.createGain();
                            bU.gain.setValueAtTime(0, cU), bU.gain.linearRampToValueAtTime(XU, VU), bU.gain.linearRampToValueAtTime(XU * dU, Math.max(VU, nU - vU / 1e3)), bU.gain.linearRampToValueAtTime(0, nU);
                            const CU = [KU];
                            if (null !== AU) {
                              const pU = UU.createBiquadFilter();
                              pU.type = "lowpass", pU.frequency.value = AU, CU.push(pU)
                            }
                            CU.push(bU, pU);
                            for (let dU = 1; dU < CU.length; dU++) CU[dU - 1].connect(CU[dU]);
                            return KU.onended = () => {
                              for (const UU of CU.slice(0, -1)) UU.disconnect();
                              HU()
                            }, KU.start(cU), KU.stop(nU), KU
                          }

                          function DU(UU, pU, aU, EU, cU, dU) {
                            if (0 === EU.length) return dU(), () => {};
                            const DU = XU * aU.volume * cU,
                              vU = UU.createGain();
                            vU.connect(pU);
                            const AU = UU.currentTime + HU,
                              nU = new Set;
                            for (const XU of EU) {
                              const pU = hU(UU, vU, aU, XU, AU + XU.atMs / 1e3, DU * XU.level, (() => {
                                nU.delete(pU), 0 === nU.size && (vU.disconnect(), dU())
                              }));
                              nU.add(pU)
                            }
                            return () => {
                              const pU = UU.currentTime;
                              vU.gain.setTargetAtTime(0, pU, sU);
                              for (const UU of nU) try {
                                UU.stop(pU + 5 * sU)
                              } catch {}
                            }
                          }

                          function vU(UU, pU) {
                            var aU;
                            const XU = EU.Howler.ctx,
                              dU = EU.Howler.masterGain;
                            if (!XU || !dU || !cU.e.get("soundOnFromAd")) return () => {};
                            const HU = EU.Howler;
                            return null === (aU = HU._autoResume) || void 0 === aU || aU.call(HU), DU(XU, dU, UU, pU, cU.e.get("soundVolume"), (() => {
                              var UU;
                              null === (UU = HU._autoSuspend) || void 0 === UU || UU.call(HU)
                            }))
                          }
                        }, 8691: (UU, pU, aU) => {
                          aU.d(pU, {
                            b: () => HU,
                            e: () => cU,
                            i: () => sU,
                            m: () => dU,
                            n: () => XU
                          });
                          var EU = aU(2166);
                          const cU = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            XU = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            dU = `${EU.l} lists every page of the Bloxd Code API docs.`;

                          function HU(UU, pU) {
                            return `${UU.url}${encodeURIComponent(pU.toWellFormed())}`
                          }

                          function sU(UU) {
                            const pU = HU(cU, UU);
                            return pU.length <= 3e4 ? {
                              url: pU,
                              sendsPrompt: !0
                            } : {
                              url: new URL(cU.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 8700: (UU, pU, aU) => {
                          function EU(UU) {
                            return `#${[0,1,2].map((pU=>Math.round(Math.min(255,Math.max(0,UU[pU]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function cU(UU) {
                            return [parseInt(UU.slice(1, 3), 16), parseInt(UU.slice(3, 5), 16), parseInt(UU.slice(5, 7), 16)]
                          }
                          aU.d(pU, {
                            e: () => cU,
                            i: () => EU
                          })
                        }, 8734: (UU, pU, aU) => {
                          aU.r(pU), aU.d(pU, {
                            Howl: () => EU.Howl,
                            Howler: () => EU.Howler,
                            howlerOutput: () => vU,
                            howlerResumed: () => PU,
                            musicOutput: () => lU,
                            readyAudioContext: () => ZU,
                            resumeHowler: () => FU,
                            whenAudioOutput: () => TU
                          });
                          var EU = aU(8739),
                            cU = aU(1203),
                            XU = aU(1618);
                          const dU = new WeakSet;

                          function HU(UU, pU) {
                            if (dU.has(UU)) return void(UU._state = "loading");
                            const aU = "string" === typeof UU._src ? [UU._src] : UU._src,
                              EU = () => {
                                UU._src = aU.map(XU.i), pU()
                              },
                              cU = UU._webAudio && aU.length > 0 ? (0, XU.l)(aU[0]) : null;
                            if (null === cU) return void EU();
                            const HU = UU._state;
                            UU._state = "loading", dU.add(UU);
                            const sU = performance.now();
                            cU.then((() => {
                              if (dU.delete(UU), "loading" === UU._state) {
                                if (UU._state = HU, performance.now() - sU > 1e3)
                                  for (const pU of UU._sounds) pU._muted ||= !pU._loop;
                                EU()
                              }
                            }))
                          }
                          var sU, hU = aU(8009);
                          const DU = EU.Howler,
                            vU = DU;

                          function AU() {
                            var UU, pU;
                            if (DU.ctx || !DU.usingWebAudio || "undefined" === typeof AudioContext || !(0, hU.m)()) return;
                            const aU = navigator.audioSession;
                            let EU;
                            "auto" === (null === aU || void 0 === aU ? void 0 : aU.type) && (aU.type = "ambient");
                            try {
                              EU = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const cU = EU.createGain();
                            cU.gain.setValueAtTime(DU._muted ? 0 : null !== (UU = DU._volume) && void 0 !== UU ? UU : 1, EU.currentTime), cU.connect(EU.destination), DU.ctx = EU, DU.masterGain = cU, null === (pU = DU._setup) || void 0 === pU || pU.call(DU)
                          }
                          DU._mobileUnloaded = !0;
                          const nU = DU.volume.bind(EU.Howler);
                          DU.volume = function() {
                            return AU(), nU(...arguments)
                          };
                          const MU = DU.mute.bind(EU.Howler);
                          DU.mute = UU => (AU(), MU(UU));
                          const KU = EU.Howl.prototype,
                            VU = KU.init;
                          KU.init = function(UU) {
                            return AU(), VU.call(this, UU)
                          };
                          const bU = KU.load;
                          KU.load = function() {
                            return HU(this, (() => {
                              bU.call(this)
                            })), this
                          };
                          let CU = [];
                          const rU = DU._setup;

                          function TU(UU) {
                            DU.ctx && DU.masterGain ? UU() : CU.push(UU)
                          }

                          function fU() {
                            for (; DU._html5AudioPool.length < DU.html5PoolSize;) {
                              const UU = new Audio;
                              UU._unlocked = !0, DU._releaseHtml5Audio(UU)
                            }
                            for (const pU of DU._howls)
                              if (!pU._webAudio)
                                for (const aU of pU._getSoundIds()) {
                                  var UU;
                                  const EU = null === (UU = pU._soundById(aU)) || void 0 === UU ? void 0 : UU._node;
                                  EU && !EU._unlocked && (EU._unlocked = !0, EU.load())
                                }
                          }
                          DU._setup = function() {
                            if (null === rU || void 0 === rU || rU.call(this), DU.ctx && DU.masterGain && CU.length > 0) {
                              const pU = CU;
                              CU = [];
                              for (const aU of pU) try {
                                aU()
                              } catch (UU) {
                                console.error("Audio output waiter failed", UU)
                              }
                            }
                          }, (0, hU.m)() && (DU._unlockAudio = () => {
                            const UU = DU.ctx;
                            if (DU._audioUnlocked || !UU) return;
                            DU.autoUnlock = !1;
                            const pU = UU.createBuffer(1, 1, 22050);
                            DU._scratchBuffer = pU;
                            const aU = new AbortController;
                            let EU = "afterPaint";
                            const XU = () => {
                                var EU;
                                if (DU._audioUnlocked) return;
                                null === (EU = DU._autoResume) || void 0 === EU || EU.call(DU);
                                const cU = UU.createBufferSource();
                                cU.buffer = pU, cU.connect(UU.destination), cU.start(0), UU.resume().catch((() => {})), cU.onended = () => {
                                  cU.disconnect(0), DU._audioUnlocked = !0, aU.abort();
                                  for (const UU of DU._howls) UU._emit("unlock")
                                }
                              },
                              dU = () => {
                                fU(), XU()
                              },
                              HU = pU => {
                                if (fU(), "inTap" === EU) {
                                  if ("running" === UU.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), XU()
                                } else "afterPaint" === EU && (EU = "queued", (0, cU.b)(pU.timeStamp, (() => {
                                  EU = "inTap", XU()
                                })))
                              };
                            for (const cU of ["touchstart", "touchend"]) document.addEventListener(cU, dU, {
                              capture: !0,
                              signal: aU.signal
                            });
                            for (const cU of hU.c) document.addEventListener(cU, HU, {
                              capture: !0,
                              signal: aU.signal
                            })
                          });
                          let WU = 0;
                          const qU = null === (sU = DU._autoSuspend) || void 0 === sU ? void 0 : sU.bind(EU.Howler);

                          function lU() {
                            ZU();
                            const {
                              ctx: UU,
                              masterGain: pU
                            } = DU;
                            return UU && pU ? {
                              ctx: UU,
                              destination: pU,
                              holdAwake: UU => {
                                var pU, aU;
                                (WU += UU ? 1 : -1, UU) ? null === (pU = DU._autoResume) || void 0 === pU || pU.call(DU): null === (aU = DU._autoSuspend) || void 0 === aU || aU.call(DU)
                              },
                              sleep: () => {
                                var pU;
                                if (WU > 0 || "suspending" === DU.state || "running" !== UU.state) return;
                                RU(), null === (pU = DU._autoSuspend) || void 0 === pU || pU.call(DU);
                                const aU = DU._suspendTimer;
                                if (null === aU || void 0 === aU) return;
                                clearTimeout(aU), DU._suspendTimer = null, DU.state = "suspending";
                                const EU = () => {
                                  var UU, pU;
                                  (DU.state = "suspended", DU._resumeAfterSuspend) && (delete DU._resumeAfterSuspend, null === (UU = DU._autoResume) || void 0 === UU || UU.call(DU), null === (pU = DU._autoSuspend) || void 0 === pU || pU.call(DU))
                                };
                                UU.suspend().then(EU, EU)
                              },
                              wake: FU
                            } : null
                          }

                          function RU() {
                            DU._suspendTimer && (clearTimeout(DU._suspendTimer), DU._suspendTimer = null)
                          }

                          function FU() {
                            const UU = DU.ctx;
                            if (UU && "running" !== UU.state) {
                              if ("suspending" === DU.state) return DU._resumeAfterSuspend = !0, void UU.resume().catch((() => {}));
                              RU(), UU.resume().then(IU, (() => {}))
                            }
                          }

                          function PU() {
                            "suspending" !== DU.state ? IU() : DU._resumeAfterSuspend = !0
                          }

                          function IU() {
                            var UU;
                            DU.state = "running";
                            for (const pU of DU._howls) pU._emit("resume");
                            null === (UU = DU._autoSuspend) || void 0 === UU || UU.call(DU)
                          }

                          function ZU() {
                            var UU;
                            (DU.volume(), DU.ctx && DU.autoUnlock) && (null === (UU = DU._unlockAudio) || void 0 === UU || UU.call(DU))
                          }
                          qU && (DU._autoSuspend = () => WU > 0 ? EU.Howler : qU()), Promise.all([aU.e(268), aU.e(267)]).then((() => aU(14377))).catch((UU => {
                            console.error("Button click sound failed to load", UU)
                          }))
                        }, 8673: (UU, pU, aU) => {
                          aU.d(pU, {
                            $b: () => JU,
                            B: () => ZU,
                            Bb: () => nU,
                            Dc: () => Ep,
                            Eb: () => vU,
                            F: () => sp,
                            Fc: () => wU,
                            G: () => CU,
                            Gb: () => DU,
                            H: () => bU,
                            Ic: () => Up,
                            Jb: () => sU,
                            Kc: () => pp,
                            L: () => zU,
                            Lc: () => GU,
                            M: () => Hp,
                            Nb: () => uU,
                            Oc: () => SU,
                            Q: () => MU,
                            Qb: () => hU,
                            Qc: () => Xp,
                            Sb: () => FU,
                            Sc: () => cU,
                            Tc: () => hp,
                            U: () => LU,
                            Vb: () => RU,
                            W: () => dp,
                            Wb: () => eU,
                            X: () => VU,
                            Yb: () => tU,
                            _: () => NU,
                            ac: () => QU,
                            cb: () => YU,
                            cc: () => yU,
                            e: () => lU,
                            fc: () => cp,
                            g: () => qU,
                            gb: () => dU,
                            gc: () => ap,
                            i: () => fU,
                            jc: () => OU,
                            kb: () => HU,
                            lb: () => EU,
                            lc: () => kU,
                            m: () => WU,
                            mb: () => XU,
                            mc: () => mU,
                            oc: () => oU,
                            pb: () => BU,
                            q: () => rU,
                            qc: () => PU,
                            rc: () => IU,
                            s: () => TU,
                            tb: () => Dp,
                            uc: () => jU,
                            v: () => KU,
                            vc: () => iU,
                            xb: () => AU,
                            z: () => xU,
                            zc: () => gU
                          });
                          const EU = 42,
                            cU = 33.333333333333336,
                            XU = {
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
                            dU = {
                              NotYet: 0,
                              Drawn: 1,
                              Backstop: 2,
                              HeldBackstop: 3
                            },
                            HU = {
                              NotDrawn: 0,
                              Drawn: 1,
                              Paced: 2
                            },
                            sU = {
                              Refused: 0,
                              Drawn: 1,
                              Paced: 2,
                              NotDrawn: 3
                            },
                            hU = {
                              AheadMask: 15,
                              Defaulted: 128,
                              LagsShift: 8,
                              CountMask: 4095
                            },
                            DU = {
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
                            vU = {
                              PlayerBound: 32,
                              JoinPreload: 64,
                              ProgramsAlone: 4096
                            },
                            AU = 22,
                            nU = {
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
                            MU = {
                              Look: 0,
                              Remesh: 1,
                              CameraSet: 2,
                              Break: 3
                            },
                            KU = {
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
                            VU = {
                              Default: 0,
                              Cell: 1,
                              Area: 2,
                              Type: 3
                            },
                            bU = {
                              Length: 1,
                              NotFinite: 2,
                              ZeroDirection: 3,
                              OutOfRange: 4,
                              UnknownKind: 5
                            },
                            CU = {
                              SetCamDir: 1,
                              SetCameraZoom: 2,
                              PlayerZoom: 3,
                              ForcedDirection: 4,
                              ScriptedPose: 449
                            },
                            rU = {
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
                            TU = {
                              LabLow: 0,
                              Default: 1,
                              High: 2,
                              LowPack: 3,
                              Phone: 4,
                              PhoneLowPack: 5
                            },
                            fU = {
                              LowPack: 0,
                              Phone: 0,
                              PhoneLowPack: 0
                            },
                            WU = 16,
                            qU = 524288,
                            lU = 1048576,
                            RU = 8,
                            FU = 1,
                            PU = {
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
                            IU = {
                              Empty: 1,
                              OldGeneration: 2,
                              Waiting: 4,
                              KeptLast: 8
                            },
                            ZU = 6,
                            xU = 1,
                            zU = {
                              SetCamDir: 0,
                              Forced: 1,
                              ScriptedTake: 2,
                              ScriptedPose: 3,
                              ScriptedRelease: 4
                            },
                            BU = {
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
                            uU = {
                              Frame: 1,
                              Open: 2,
                              Close: 3
                            },
                            YU = {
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
                            NU = {
                              EntityInfo: 1,
                              EntityTable: 2,
                              CoreErrors: 4,
                              Other: 8,
                              NetSession: 16,
                              ItemsUi: 32,
                              PlayerHud: 64,
                              GameCalls: 128
                            },
                            LU = 4,
                            GU = 4,
                            SU = 65535,
                            iU = {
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
                            jU = {
                              Busy: 0,
                              Range: 1,
                              OtherBody: 2,
                              TooLarge: 3,
                              Corrupt: 4,
                              Ended: 5
                            },
                            eU = 88,
                            QU = 0,
                            tU = 24,
                            JU = 48,
                            yU = 80,
                            kU = {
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
                            oU = {
                              ToggleRecording: 0,
                              SaveClip: 1,
                              ViewerOpened: 2,
                              ViewerClosed: 3
                            },
                            gU = {
                              Clip: 0,
                              Recording: 1,
                              Edited: 2
                            },
                            mU = {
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
                            wU = {
                              Cleared: 0,
                              Text: 1,
                              Int: 2,
                              Double: 3
                            },
                            OU = 65535,
                            Up = {
                              FlyingText: 1,
                              PlayerKilled: 2,
                              Killfeed: 3
                            },
                            pp = {
                              None: 0,
                              Paused: 1,
                              Playing: 2,
                              Cropping: 3,
                              Loading: 4
                            },
                            ap = 2,
                            Ep = {
                              UiText: 0,
                              Environment: 6,
                              Hud: 12,
                              Count: 19
                            },
                            cp = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
                            Xp = {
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
                            dp = {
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
                            Hp = {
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
                            sp = 8,
                            hp = {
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
                            Dp = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
                        }, 8660: (UU, pU, aU) => {
                          aU.d(pU, {
                            A: () => fU,
                            C: () => FU,
                            F: () => PU,
                            H: () => IU,
                            J: () => CU,
                            M: () => dU,
                            Q: () => HU,
                            U: () => RU,
                            e: () => lU,
                            g: () => TU,
                            k: () => xU,
                            m: () => ZU,
                            q: () => bU,
                            u: () => WU,
                            w: () => rU
                          });
                          var EU = aU(8662);
                          const cU = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let XU = cU;

                          function dU(UU) {
                            XU = null !== UU && void 0 !== UU ? UU : cU
                          }

                          function HU() {
                            return XU
                          }
                          const sU = new Set,
                            hU = new Set;
                          let DU = -1;
                          const vU = new Set,
                            AU = new Set;
                          let nU = 0,
                            MU = 0;
                          const KU = new Set,
                            VU = new Set;

                          function bU(UU) {
                            return sU.add(UU), () => {
                              sU.delete(UU)
                            }
                          }

                          function CU(UU, pU) {
                            for (const EU of sU) try {
                              EU(UU)
                            } catch (aU) {
                              pU(aU)
                            }
                          }

                          function rU(UU) {
                            return hU.add(UU), () => {
                              hU.delete(UU)
                            }
                          }

                          function TU(UU, pU) {
                            const aU = DU < 0 ? 0 : UU - DU;
                            DU = UU;
                            for (const cU of hU) try {
                              cU(aU)
                            } catch (EU) {
                              pU(EU)
                            }
                          }

                          function fU(UU) {
                            return vU.add(UU), () => {
                              vU.delete(UU)
                            }
                          }

                          function WU(UU) {
                            return AU.add(UU), () => {
                              AU.delete(UU)
                            }
                          }
                          let qU = 0;

                          function lU(UU) {
                            qU += UU
                          }

                          function RU() {
                            const UU = qU;
                            return qU = 0, UU
                          }

                          function FU(UU) {
                            return KU.add(UU), () => {
                              KU.delete(UU)
                            }
                          }

                          function PU(UU) {
                            return VU.add(UU), () => {
                              VU.delete(UU)
                            }
                          }

                          function IU() {
                            nU = 0, MU = 0, DU = -1
                          }

                          function ZU(UU, pU) {
                            if ("paced" === UU) return MU += pU, null;
                            if ("drawn" !== UU && "skipped" !== UU) return null;
                            const aU = pU + MU;
                            return MU = 0, aU
                          }

                          function xU(UU, pU, aU, cU) {
                            const XU = (0, EU.i)(pU),
                              dU = UU > 0 ? performance.now() : 0;
                            for (let EU = 0; EU < UU; EU++)
                              for (const UU of KU) try {
                                UU()
                              } catch (HU) {
                                cU(HU)
                              }
                            if (UU > 0 && lU(performance.now() - dU), null !== aU) {
                              for (const UU of vU) try {
                                UU(aU)
                              } catch (HU) {
                                cU(HU)
                              }
                              nU += aU
                            }
                            if ("drawn" === pU) {
                              const UU = nU;
                              nU = 0;
                              for (const pU of AU) try {
                                pU(UU)
                              } catch (HU) {
                                cU(HU)
                              }
                            }
                            for (const EU of VU) try {
                              EU(UU, XU)
                            } catch (HU) {
                              cU(HU)
                            }
                          }
                        }, 8678: (UU, pU, aU) => {
                          aU.d(pU, {
                            c: () => sU,
                            f: () => XU,
                            i: () => HU
                          });
                          var EU = aU(5061),
                            cU = aU(8684);

                          function XU(UU) {
                            let {
                              action: pU,
                              flags: aU
                            } = UU;
                            return "mid-fire" === pU && 0 !== (aU & EU.d.AltLeftClick)
                          }
                          const dU = new Set;

                          function HU(UU) {
                            return dU.add(UU), () => {
                              dU.delete(UU)
                            }
                          }

                          function sU(UU) {
                            const pU = cU.c[255 & UU];
                            if (void 0 === pU) return;
                            const aU = UU >>> 8 & 255,
                              XU = {
                                action: pU,
                                down: 0 !== (aU & EU.d.Down),
                                flags: aU,
                                press: UU >>> 16
                              };
                            for (const EU of dU) EU(XU)
                          }
                        }, 8684: (UU, pU, aU) => {
                          aU.d(pU, {
                            c: () => cU,
                            f: () => XU,
                            j: () => dU,
                            m: () => EU,
                            n: () => HU
                          });
                          const EU = {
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
                            cU = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            XU = {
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
                            dU = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            HU = [16]
                        }, 8477: (UU, pU, aU) => {
                          aU.d(pU, {
                            c: () => HU,
                            e: () => dU,
                            i: () => hU
                          });
                          var EU = aU(5061),
                            cU = aU(5065);
                          const XU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function dU(UU) {
                            return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !XU.has(UU.type))
                          }

                          function HU(UU) {
                            let pU = null;
                            const aU = aU => {
                                const cU = dU(aU);
                                cU !== pU && (pU = cU, UU(EU.f.UiCapture, EU.s.Keyboard, 0, 0, cU ? EU.s.Keyboard : 0))
                              },
                              cU = UU => {
                                aU(UU.target)
                              },
                              XU = UU => {
                                aU(UU.relatedTarget)
                              },
                              HU = () => {
                                aU(document.activeElement)
                              },
                              sU = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", cU, sU), document.addEventListener("focusout", XU, sU), document.addEventListener("keydown", HU, sU), aU(document.activeElement), () => {
                              document.removeEventListener("focusin", cU, sU), document.removeEventListener("focusout", XU, sU), document.removeEventListener("keydown", HU, sU)
                            }
                          }
                          const sU = new Map;

                          function hU(UU, pU) {
                            var aU;
                            let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            sU.set(EU, (null !== (aU = sU.get(EU)) && void 0 !== aU ? aU : 0) & ~UU | pU & UU);
                            let XU = 0;
                            for (const cU of sU.values()) XU |= cU;
                            return (0, cU.B)(UU, XU & UU)
                          }
                        }, 8745: (UU, pU, aU) => {
                          function EU(UU) {
                            return {
                              notAfter: UU
                            }
                          }
                          aU.d(pU, {
                            c: () => sU,
                            e: () => DU,
                            i: () => HU,
                            l: () => EU,
                            n: () => cU,
                            r: () => XU,
                            v: () => dU,
                            x: () => vU,
                            z: () => AU
                          });
                          const cU = EU("\\w$."),
                            XU = EU("\\w.,");

                          function dU(UU) {
                            return pU => sU(pU, UU)
                          }

                          function HU(UU) {
                            return pU => !UU.test(pU.input.slice(0, pU.index))
                          }

                          function sU(UU, pU) {
                            return UU.index > 0 && new RegExp(`[${pU}]`).test(UU.input[UU.index - 1])
                          }

                          function hU(UU) {
                            return void 0 !== UU && "function" !== typeof UU
                          }

                          function DU(UU, pU, aU) {
                            return hU(aU) ? KU(UU, pU, aU.notAfter) : MU(UU, pU, aU)
                          }

                          function vU(UU, pU, aU, EU) {
                            let cU = "",
                              XU = 0;
                            for (const dU of DU(UU, pU, aU)) cU += UU.slice(XU, dU.index) + EU(dU), XU = dU.index + dU[0].length;
                            return cU + UU.slice(XU)
                          }

                          function AU(UU, pU, aU) {
                            const EU = [];
                            let cU = 0;
                            for (const XU of DU(UU, pU, aU)) EU.push(UU.slice(cU, XU.index)), cU = XU.index + XU[0].length;
                            return [...EU, UU.slice(cU)]
                          }

                          function nU(UU, pU, aU) {
                            var EU;
                            return aU + (pU.unicode && (null !== (EU = UU.codePointAt(aU)) && void 0 !== EU ? EU : 0) > 65535 ? 2 : 1)
                          }

                          function MU(UU, pU, aU) {
                            const EU = new RegExp(pU.source, `${pU.flags.replace(/[gy]/g,"")}g`),
                              cU = [];
                            for (let XU = EU.exec(UU); XU; XU = EU.exec(UU))
                              if (!aU || aU(XU)) {
                                if (cU.push(XU), !pU.global) break;
                                "" === XU[0] && (EU.lastIndex = nU(UU, pU, EU.lastIndex))
                              } else EU.lastIndex = nU(UU, pU, XU.index);
                            return cU
                          }

                          function KU(UU, pU, aU) {
                            const EU = pU.flags.replace(/[gy]/g, ""),
                              cU = new RegExp(`[^${aU}](?:${pU.source})`, `${EU}g`),
                              XU = [],
                              dU = aU => {
                                const EU = aU.index + aU[0].length;
                                return ("" === aU[0] ? nU(UU, pU, EU) : EU) - 1
                              },
                              HU = new RegExp(`(?:${pU.source})`, `${EU}y`).exec(UU);
                            if (HU) {
                              if (XU.push(HU), !pU.global) return XU;
                              cU.lastIndex = dU(HU)
                            }
                            for (let sU = cU.exec(UU); sU; sU = cU.exec(UU)) {
                              const aU = nU(UU, pU, sU.index) - sU.index;
                              if (sU[0] = sU[0].slice(aU), sU.index += aU, XU.push(sU), !pU.global) break;
                              cU.lastIndex = dU(sU)
                            }
                            return XU
                          }
                        }, 8705: (UU, pU, aU) => {
                          aU.d(pU, {
                            c: () => EU
                          });
                          const EU = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 8635: UU => {
                          UU.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 8641: UU => {
                          UU.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 8639: UU => {
                          UU.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const UU in modules) Object.freeze(modules[UU]);