export const id = 108;
export const ids = [108, 128];
export const modules = {
    7585: (II, LI, eI) => {
        eI.r(LI), eI.d(LI, {
          default: () => aS
        });
        var AI = eI(73),
          XI = eI(1309),
          aI = eI.n(XI),
          KI = eI(1926),
          SI = eI(1929),
          fI = eI(26),
          GI = eI(97),
          uI = eI(7589),
          yI = eI(7596),
          TI = eI(7601),
          HI = eI(5282),
          vI = eI(1336);
        const cI = "/textures/docs/icons";

        function JI(II) {
          let {
            name: LI,
            isTinted: eI,
            className: AI,
            style: XI
          } = II;
          const KI = `${cI}/${LI}.png`;
          return eI ? (0, vI.jsxs)("span", {
            className: aI()("DocsPixelIcon", "Tinted", AI),
            "aria-hidden": "true",
            style: XI,
            children: [(0, vI.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${KI}")`,
                WebkitMaskImage: `url("${KI}")`
              }
            }), (0, vI.jsx)("img", {
              src: KI,
              alt: ""
            })]
          }) : (0, vI.jsx)("img", {
            className: aI()("DocsPixelIcon", AI),
            src: KI,
            alt: "",
            "aria-hidden": "true",
            style: XI
          })
        }
        const BI = 1500;

        function hI() {
          const [II, LI] = (0, AI.useState)(null);
          (0, AI.useEffect)((() => {
            if (null === II) return;
            const eI = setTimeout((() => {
              LI(null)
            }), BI);
            return () => {
              clearTimeout(eI)
            }
          }), [II]);
          return [II, II => {
            (0, HI.f)(II).then((() => {
              LI({
                text: II,
                failed: !1
              })
            }), (eI => {
              console.error("Could not copy to the clipboard", eI), LI({
                text: II,
                failed: !0
              })
            }))
          }]
        }

        function pI(II) {
          let {
            text: LI,
            label: eI,
            className: AI
          } = II;
          const [XI, KI] = hI(), SI = !1 === (null === XI || void 0 === XI ? void 0 : XI.failed);
          return (0, vI.jsxs)("button", {
            type: "button",
            className: aI()("DocsCopyButton", AI, {
              Copied: SI
            }),
            title: "Copy to clipboard",
            "aria-label": eI ? void 0 : `Copy ${LI}`,
            onClick: II => {
              II.stopPropagation(), KI(LI)
            },
            children: [(0, vI.jsx)(JI, {
              name: SI ? "check" : "copy"
            }), eI && (0, vI.jsx)("span", {
              children: SI ? "Copied" : null !== XI && void 0 !== XI && XI.failed ? "Copy failed" : eI
            })]
          })
        }
        const zI = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          dI = new RegExp(`(?:${zI}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function CI(II, LI) {
          let eI = "",
            AI = 0;
          for (; AI < II.length;) {
            var XI;
            const aI = null !== (XI = II[AI - 1]) && void 0 !== XI ? XI : " ",
              KI = !/[\w`#.]/.test(aI) ? wI(II, AI, LI) : 0;
            KI > 0 ? (eI += `\`${II.slice(AI,AI+KI)}\``, AI += KI) : (eI += II[AI], AI++)
          }
          return eI
        }

        function wI(II, LI, eI) {
          var AI;
          const XI = II.slice(LI),
            aI = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(XI);
          if (aI) return aI[0].length;
          const KI = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(XI);
          if (KI) return KI[0].length;
          dI.lastIndex = 0;
          const SI = dI.exec(XI);
          if (SI) return SI[0].length + UI(XI, SI[0].length);
          const fI = /^!?([A-Za-z_]\w*)/.exec(XI);
          if (!fI) return 0;
          const GI = fI[1],
            uI = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(GI);
          let yI = fI[0].length;
          if ((uI || /^[a-z]/.test(GI)) && "*" === XI[yI] && !/\w/.test(null !== (AI = XI[yI + 1]) && void 0 !== AI ? AI : "")) return yI + 1;
          const TI = /^<[\w<>, ]*>/.exec(XI.slice(yI)),
            HI = yI + (TI && eI.has(GI) ? TI[0].length : 0),
            vI = UI(XI, HI);
          if (vI > 0 && (uI || eI.has(GI))) yI = HI + vI;
          else if (!uI && ! function(II, LI) {
              return LI.has(II) && !mI.has(II) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(II)
            }(GI, eI)) return 0;
          const cI = /^(?:\.[A-Za-z_]\w*)+/.exec(XI.slice(yI));
          return yI + (cI ? cI[0].length : 0)
        }
        const mI = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function UI(II, LI) {
          if ("(" !== II[LI]) return 0;
          let eI = 0;
          for (let AI = LI; AI < II.length; AI++)
            if ("(" === II[AI]) eI++;
            else if (")" === II[AI] && (eI--, 0 === eI)) return AI - LI + 1;
          return 0
        }

        function sI(II, LI) {
          const eI = [];
          let AI = [],
            XI = [],
            aI = !1;
          const KI = () => {
              AI.length > 0 && (eI.push(CI(AI.join(" "), LI)), AI = [])
            },
            SI = () => {
              XI.length > 0 && (eI.push(XI.map((II => `- ${CI(II,LI)}`)).join("\n")), XI = []), aI = !1
            };
          for (const fI of II) {
            const II = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(fI);
            "" === fI.trim() ? (KI(), SI()) : fI.startsWith("- ") ? (KI(), XI.push(fI.slice(2))) : II ? (KI(), XI.push(`**${II[1]}**: ${II[2]}`)) : /^\s/.test(fI) && XI.length > 0 ? XI[XI.length - 1] += ` ${fI.trim()}` : aI ? XI.push(fI) : /^\w+:$/.test(fI) && 0 === AI.length ? (SI(), AI.push(fI), KI(), aI = !0) : (SI(), AI.push(fI))
          }
          return KI(), SI(), eI.join("\n\n")
        }
        uI.b.registerLanguage("javascript", yI.c), uI.b.registerLanguage("typescript", TI.d), uI.b.registerLanguage("wgsl", (function(II) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [II.C_LINE_COMMENT_MODE, II.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${zI}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const WI = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          FI = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          lI = 24;

        function nI(II) {
          let {
            code: LI,
            lang: eI,
            compact: XI = !1
          } = II;
          const KI = (0, AI.useMemo)((() => function(II, LI) {
              const eI = WI[LI];
              return eI ? uI.b.highlight(II, {
                language: eI
              }).value : II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(LI, eI)), [LI, eI]),
            SI = LI.split("\n").length,
            fI = !XI && SI > lI + 6,
            [GI, yI] = (0, AI.useState)(!1),
            TI = WI[eI];
          return (0, vI.jsxs)("div", {
            className: aI()("DocsCodeBlock", {
              Compact: XI,
              Collapsed: fI && !GI
            }),
            children: [!XI && (0, vI.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, vI.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: TI ? FI[TI] : "Text"
              }), (0, vI.jsx)(pI, {
                text: LI,
                label: "Copy"
              })]
            }), (0, vI.jsx)("pre", {
              children: (0, vI.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: KI
                }
              })
            }), fI && (0, vI.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": GI,
              onClick: () => {
                yI(!GI)
              },
              children: [(0, vI.jsx)(JI, {
                name: GI ? "chevron-up" : "chevron-down"
              }), GI ? "Show less" : `Show all ${SI} lines`]
            })]
          })
        }
        var DI = eI(7639);
        var OI = eI(7608);
        const MI = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function NI(II) {
          const LI = new Map;
          let eI, AI = [],
            XI = !1;
          const aI = () => {
            eI && LI.set(eI.name, eI.lines.join("\n").trimEnd())
          };
          for (const KI of II.split("\n")) {
            const II = KI.match(MI);
            XI || KI.startsWith("/*") ? (XI || (aI(), eI = void 0), AI.push(KI), XI = !KI.includes("*/")) : II ? (aI(), eI = {
              name: II[1],
              lines: [...AI, KI]
            }, AI = []) : eI && (KI.startsWith(" ") || KI.startsWith("\t") || /^[}\])|]/.test(KI)) ? eI.lines.push(KI) : eI && "" !== KI.trim() && (aI(), eI = void 0)
          }
          return aI(), LI
        }
        var ZI = eI(7625),
          jI = eI(7630),
          QI = eI(7633);
        const iI = "# Block Textures\n\nThe 1018 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          VI = "bloxdTextureId",
          EI = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let xI = null;

        function YI() {
          return xI ??= function(II) {
            var LI, eI;
            const AI = II.replace(/\r\n/g, "\n").split("\n"),
              XI = AI.findIndex((II => II.startsWith("|")));
            if (-1 === XI) throw new Error("BLOCK_TEXTURES.md has no table");
            const aI = AI.slice(0, XI),
              KI = null === (LI = /^# (.+)$/.exec(null !== (eI = aI[0]) && void 0 !== eI ? eI : "")) || void 0 === LI ? void 0 : LI[1];
            if (!KI) throw new Error("BLOCK_TEXTURES.md has no title");
            const SI = AI.slice(XI + 2).filter((II => II.startsWith("|"))).map((II => {
              var LI;
              const eI = EI.exec(II);
              if (!eI) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${II}`);
              return {
                name: eI[1],
                file: eI[2],
                frames: null !== (LI = eI[3]) && void 0 !== LI ? LI : eI[4] ? `to ${eI[4]}` : null,
                blocks: eI[5]
              }
            }));
            return {
              title: KI,
              intro: aI.slice(1).join("\n").trim(),
              textures: SI
            }
          }(iI), xI
        }

        function rI() {
          return YI().textures
        }

        function RI(II) {
          return `texture-${II.slice(VI.length)}`
        }
        const qI = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function tI(II) {
          return /^fn\b/.test(II) ? "ly" : /^struct\b/.test(II) ? "struct" : "const"
        }
        const gI = /^fn (bloxd\w+)\(/;

        function PI(II) {
          return II.replace(/^\/\/ ?/, "")
        }

        function bI(II) {
          const LI = II.replace(/\r\n/g, "\n").split("\n"),
            eI = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let AI = [],
            XI = null,
            aI = null,
            KI = -2,
            SI = 0;
          const fI = (II, LI, SI, fI, GI) => {
            const uI = eI.declarations.at(-1);
            var yI;
            "ly" !== II || null !== XI || 0 !== AI.length || "ly" !== (null === uI || void 0 === uI ? void 0 : uI.kind) || !uI.names.includes(LI) && KI !== fI - 1 || uI.condition !== aI ? (eI.declarations.push({
              kind: II,
              names: [LI],
              doc: null !== (yI = XI) && void 0 !== yI ? yI : [],
              notes: AI,
              code: SI,
              condition: aI
            }), AI = []) : (uI.code.push(...KI === fI - 1 ? [] : [""], ...SI), uI.names.includes(LI) || uI.names.push(LI));
            XI = null, KI = GI
          };
          for (; SI < LI.length;) {
            const II = LI[SI];
            if (II.startsWith("//")) {
              var GI;
              const II = SI,
                aI = [];
              for (; SI < LI.length && LI[SI].startsWith("//");) aI.push(PI(LI[SI])), SI++;
              if (aI.every((II => gI.test(II)))) {
                aI.forEach(((LI, eI) => {
                  fI("hook", gI.exec(LI)[1], [LI], II + eI, II + eI)
                }));
                continue
              }
              const KI = null !== (GI = LI[SI]) && void 0 !== GI ? GI : "";
              "" === KI.trim() || KI.startsWith("#") ? 0 === eI.declarations.length && 0 === AI.length && "" === KI.trim() ? eI.intro.push(aI) : AI.push(aI) : XI = aI;
              continue
            }
            if ("" === II.trim()) {
              SI++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(II)) {
              aI = II.trim(), SI++;
              continue
            }
            if ("#endif" === II.trim()) {
              aI = null, SI++;
              continue
            }
            const KI = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(II);
            if (KI) {
              var uI;
              XI = KI[2] ? [KI[2]] : null !== (uI = XI) && void 0 !== uI ? uI : [], fI("define", KI[1], [`#define ${KI[1]}`], SI, SI), SI++;
              continue
            }
            const yI = qI.exec(II);
            if (!yI) throw new Error(`Unexpected line ${SI+1} of a kit .wgsl file: ${II}`);
            const TI = SI,
              HI = [II],
              vI = !II.endsWith("{");
            if (!vI)
              do {
                if (SI++, SI >= LI.length) throw new Error(`${yI[1]}, from line ${TI+1}, never closes`);
                HI.push(LI[SI])
              } while ("}" !== LI[SI]);
            const cI = vI ? [II.replace(/\s*\{ \.\.\. \}$/, "")] : HI;
            fI(tI(II), yI[1], cI, TI, SI), SI++
          }
          return eI.endNotes = AI, eI
        }

        function kI(II) {
          const LI = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? II.doc.map((II => `// ${II}`)) : [], ...II.code];
          return (II.condition ? [II.condition, ...LI, "#endif"] : LI).join("\n")
        }

        function oI(II) {
          var LI, eI, AI;
          const [XI, ...aI] = II.split(/^(?=## )/m);
          return {
            title: null !== (LI = null === (eI = /^# (.+)$/m.exec(XI)) || void 0 === eI || null === (AI = eI[1]) || void 0 === AI ? void 0 : AI.trim()) && void 0 !== LI ? LI : "",
            intro: XI.replace(/^# .+\n/m, "").trim(),
            groups: aI.map((II => {
              var LI;
              const eI = II.indexOf("\n"),
                AI = II.slice(3, -1 === eI ? void 0 : eI).trim();
              let XI = -1 === eI ? "" : II.slice(eI + 1);
              const aI = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(XI);
              return aI && (XI = XI.slice(aI[0].length)), {
                heading: AI,
                from: aI ? null !== (LI = aI[1]) && void 0 !== LI ? LI : "end" : null,
                prose: XI.trim()
              }
            }))
          }
        }

        function IL(II) {
          var LI;
          const {
            guide: eI,
            declarations: AI,
            functionNames: XI
          } = II, aI = II => II.map((II => sI(II, XI))), KI = new Map;
          let SI = -1;
          for (const TI of eI.groups) {
            if (null === TI.from || "end" === TI.from) continue;
            const II = AI.findIndex((II => II.names.includes(TI.from)));
            if (-1 === II) throw new Error(`"${eI.title}" starts its group "${TI.heading}" at ${TI.from}, which it doesn't show`);
            if (II <= SI) throw new Error(`"${eI.title}"'s group "${TI.heading}" starts before the group above it`);
            KI.set(TI.heading, II), SI = II
          }
          if (AI.length > 0 && (0 === KI.size || 0 !== Math.min(...KI.values()))) throw new Error(`"${eI.title}" has no group for ${AI[0].names[0]}`);
          const fI = [...KI.values()].sort(((II, LI) => II - LI)),
            GI = [];
          for (const TI of eI.groups) {
            const LI = [`## ${TI.heading}`];
            var uI;
            if ("end" === TI.from) LI.push(...aI(null !== (uI = II.endNotes) && void 0 !== uI ? uI : []));
            const eI = KI.get(TI.heading),
              XI = [];
            if (void 0 !== eI) {
              const KI = fI.find((II => II > eI));
              AI.slice(eI, KI).forEach(((eI, AI) => {
                var KI, SI;
                0 === AI && LI.push(...aI(eI.notes), ...aI(null !== (KI = null === (SI = II.groupNotes) || void 0 === SI ? void 0 : SI.call(II, eI)) && void 0 !== KI ? KI : []));
                XI.push(LL(eI, 0 === AI ? [] : eI.notes, II))
              }))
            }
            LI.push(TI.prose, ...XI), GI.push(LI.filter(Boolean).join("\n\n"))
          }
          const yI = [eI.intro, ...aI(null !== (LI = II.intro) && void 0 !== LI ? LI : [])];
          return [`# ${eI.title}`, yI.filter(Boolean).join("\n\n"), ...GI].join("\n\n") + "\n"
        }

        function LL(II, LI, eI) {
          var AI, XI;
          const aI = null !== (AI = null === (XI = eI.source) || void 0 === XI ? void 0 : XI.call(eI, II)) && void 0 !== AI ? AI : kI(II),
            KI = [II.doc, ...LI].filter((II => II.length > 0)).map((II => sI(II, eI.functionNames)));
          return [`### ${II.names.join(", ")}`, `\`\`\`wgsl\n${aI}\n\`\`\``, ...KI].join("\n\n")
        }
        const eL = new WeakMap;

        function AL(II) {
          let LI = eL.get(II);
          if (!LI) {
            LI = {
              intro: [],
              cards: []
            };
            for (const eI of II.blocks) "heading" === eI.kind && 3 === eI.level ? LI.cards.push({
              heading: eI,
              blocks: []
            }) : LI.cards.length > 0 ? LI.cards[LI.cards.length - 1].blocks.push(eI) : LI.intro.push(eI);
            eL.set(II, LI)
          }
          return LI
        }

        function XL(II, LI, eI) {
          return II.toLowerCase().includes(eI) || LI.some((II => (0, DI.n)(II).toLowerCase().includes(eI)))
        }

        function aL(II, LI) {
          const {
            cards: eI
          } = AL(II);
          return !LI || II.heading.text.toLowerCase().includes(LI) ? eI : eI.filter((II => XL(II.heading.text, II.blocks, LI)))
        }
        const KL = "shaders",
          SL = "shaders";
        let fL = null;

        function GL() {
          return fL ??= {
            api: bI(ZI),
            wgsl: bI(jI),
            defaultPack: bI(QI)
          }, fL
        }

        function uL() {
          const {
            api: II,
            wgsl: LI
          } = GL();
          return new Set([...II.declarations, ...LI.declarations].filter((II => "ly" === II.kind || "hook" === II.kind)).flatMap((II => II.names)))
        }
        const yL = {
            define: 0,
            const: 1,
            struct: 2
          },
          TL = [{
            id: KL,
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
            build: II => {
              const {
                api: LI,
                defaultPack: eI
              } = GL(), [AI, ...XI] = LI.declarations.filter((II => "hook" === II.kind)), aI = new Map(eI.declarations.map((II => [II.names[0], II])));
              return IL({
                guide: oI(II),
                intro: AI.notes,
                declarations: [{
                  ...AI,
                  notes: []
                }, ...XI],
                functionNames: uL(),
                source: II => {
                  const LI = aI.get(II.names[0]);
                  return LI ? kI(LI, !0) : kI(II)
                },
                groupNotes: II => {
                  const LI = aI.get(II.names[0]);
                  return LI && LI.notes.length > 0 ? [LI.notes[LI.notes.length - 1]] : []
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
            build: II => {
              const {
                api: LI
              } = GL();
              return IL({
                guide: oI(II),
                declarations: LI.declarations.filter((II => "ly" === II.kind)),
                intro: LI.intro,
                functionNames: uL()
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
            build: II => {
              const {
                api: LI
              } = GL(), eI = LI.declarations.filter((II => void 0 !== yL[II.kind])).sort(((II, LI) => yL[II.kind] - yL[LI.kind]));
              return IL({
                guide: oI(II),
                declarations: eI,
                functionNames: uL()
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
            build: II => {
              const {
                wgsl: LI
              } = GL();
              return IL({
                guide: oI(II),
                declarations: LI.declarations,
                intro: LI.intro,
                endNotes: LI.endNotes,
                functionNames: uL()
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
                title: II,
                intro: LI,
                textures: eI
              } = YI(), AI = new Map;
              for (const aI of eI) {
                var XI;
                const II = aI.name.charAt(VI.length).toUpperCase();
                AI.set(II, [...null !== (XI = AI.get(II)) && void 0 !== XI ? XI : [], aI])
              }
              return [`# ${II}`, LI, ...[...AI].map((II => {
                let [LI, eI] = II;
                return [`## ${LI}`, "| Name | File | Blocks |\n|---|---|---|\n" + eI.map((II => {
                  const LI = II.frames ? ` (${II.frames})` : "";
                  return `| \`${II.name}\` | \`${II.file}\`${LI} | ${II.blocks} |`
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
          HL = Object.fromEntries(TL.flatMap((II => II.file ? [
            [II.file, II.id]
          ] : []))),
          vL = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function cL(II) {
          return "methods" === II || "callbacks" === II || "settings" === II
        }
        const JL = {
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
              setterSnippet: (II, LI) => `api.setClientOption(playerId, "${II}", ${LI})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (II, LI) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${II}", ${LI})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (II, LI) => `api.setMobSetting(mobId, "${II}", ${LI})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (II, LI) => `api.setVehicleSetting(vehicleId, "${II}", ${LI})`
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
          BL = {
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

        function hL(II) {
          return II.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function pL(II) {
          let LI = !1;
          return II.split("\n").map((II => (II.startsWith("```") && (LI = !LI), !LI && /^#{3,} /.test(II) ? II.slice(1) : II))).join("\n")
        }

        function zL(II, LI, eI) {
          const AI = eI.trimStart(),
            XI = AI.search(/\n\s*\n/);
          if (-1 === XI) throw new Error(`The "${II}" How-To has a ${LI} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: LI,
            note: AI.slice(0, XI).replace(/\s*\n\s*/g, " ")
          }, AI.slice(XI).trimStart()]
        }

        function dL(II) {
          return "readme" === II ? "getting-started" : hL(II)
        }
        const CL = "## Glossary of Referenced Types";
        const wL = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...OI.c.flatMap((II => {
            const LI = {
              id: II.id,
              slug: dL(II.id),
              section: "codeApi",
              title: II.title,
              markdown: II.content,
              ...JL[II.id]
            };
            if ("readme" === II.id) return function(II) {
              const LI = II.markdown.indexOf(CL),
                eI = II.markdown.indexOf("\n```", LI),
                AI = II.markdown.indexOf("\n```", eI + 1);
              if (-1 === LI || -1 === eI || -1 === AI) throw new Error(`Getting started has no "${CL}" section with a code block`);
              const XI = II.markdown.slice(LI + 31, eI).trim(),
                aI = [...NI(II.markdown.slice(II.markdown.indexOf("\n", eI + 1) + 1, AI))].map((II => {
                  let [LI, eI] = II;
                  return `## ${LI}\n\n\`\`\`ts\n${eI}\n\`\`\`\n`
                })),
                KI = II.markdown.slice(II.markdown.indexOf("\n", AI + 1) + 1);
              return [{
                ...II,
                markdown: `${II.markdown.slice(0,LI)}${KI}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${XI}\n\n${aI.join("\n")}`
              }]
            }(LI);
            if ("howTo" === II.id) {
              const {
                parent: II,
                guides: eI
              } = function(II) {
                const [LI, ...eI] = II.markdown.split(/^(?=## )/m), AI = [LI], XI = [];
                for (const KI of eI) {
                  var aI;
                  const LI = KI.indexOf("\n"),
                    eI = KI.slice(3, LI).trim(),
                    SI = KI.slice(LI + 1);
                  if (!SI.includes("```")) {
                    AI.push(KI);
                    continue
                  }
                  const {
                    badge: fI,
                    ...GI
                  } = null !== (aI = BL[eI]) && void 0 !== aI ? aI : {
                    icon: "lightbulb",
                    summary: `How to use ${eI.toLowerCase()} in World Code.`
                  }, [uI, yI] = fI ? zL(eI, fI, SI) : [void 0, SI];
                  XI.push({
                    section: II.section,
                    id: `${II.id}${eI.split(/[^A-Za-z0-9]+/).map((II=>II.charAt(0).toUpperCase()+II.slice(1))).join("")}`,
                    slug: `${II.slug}-${hL(eI)}`,
                    title: eI,
                    layout: "article",
                    sourceAnchor: (0, DI.w)(eI),
                    markdown: `# ${eI}\n\n${pL(yI)}`,
                    badge: uI,
                    ...GI
                  })
                }
                return {
                  parent: {
                    ...II,
                    markdown: AI.join(""),
                    childPageIds: XI.map((II => II.id))
                  },
                  guides: XI
                }
              }(LI);
              return [II, ...eI]
            }
            return [LI]
          })), ... function() {
            const II = TL.map((II => {
              var LI, eI;
              let {
                id: AI,
                file: XI,
                path: aI,
                source: KI,
                build: SI,
                ...fI
              } = II;
              const GI = function(II) {
                  return II.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((II, LI, eI) => {
                    var AI;
                    const XI = null !== (AI = HL[LI]) && void 0 !== AI ? AI : vL[LI];
                    if (!XI) throw new Error(`A link to ${LI}, which isn't a docs page`);
                    return `](#${XI}${eI?`-${eI}`:""})`
                  }))
                }(null !== KI && void 0 !== KI ? KI : ""),
                uI = function(II) {
                  return II.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${HL["BLOCK_TEXTURES.md"]})`)
                }(SI ? SI(GI) : GI),
                yI = null === (LI = /^# (.+)$/m.exec(uI)) || void 0 === LI || null === (eI = LI[1]) || void 0 === eI ? void 0 : eI.trim();
              if (!yI) throw new Error(`The shader docs page ${AI} has no # title`);
              return {
                id: AI,
                slug: aI ? `${SL}/${aI}` : SL,
                title: yI,
                markdown: uI,
                section: "shaders",
                ...fI
              }
            }));
            return II[0].cardPageIds = II.slice(1).map((II => II.id)), II
          }()],
          mL = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...wL.filter((II => void 0 !== II.sourceAnchor)).map((II => II.id))]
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
            pageIds: wL.filter((II => "shaders" === II.section)).map((II => II.id))
          }];

        function UL(II) {
          return wL.find((LI => LI.id === II))
        }
        const sL = new Map;

        function WL(II) {
          let LI = sL.get(II.id);
          return LI || (LI = (0, DI.y)(II.markdown, "changelog" === II.layout ? 3 : 2), sL.set(II.id, LI)), LI
        }

        function FL(II, LI) {
          return WL(II).sections.some((II => II.heading.anchor === LI || II.blocks.some((II => "heading" === II.kind && II.anchor === LI))))
        }

        function lL(II) {
          const [LI, ...eI] = II.replace(/^#/, "").split("-"), AI = wL.find((II => II.id === LI));
          if (!AI) return null;
          const XI = eI.length > 0 ? (0, DI.w)(eI.join("-")) : "";
          for (const KI of null !== (aI = AI.childPageIds) && void 0 !== aI ? aI : []) {
            var aI;
            const II = UL(KI);
            if (II.sourceAnchor === XI) return {
              page: II,
              anchor: ""
            };
            if (FL(II, XI)) return {
              page: II,
              anchor: XI
            }
          }
          return {
            page: AI,
            anchor: XI
          }
        }
        const nL = {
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

        function DL(II, LI) {
          let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const AI = LI.slug ? `${II}/${LI.slug}` : II;
          return eI ? `${AI}#${eI}` : AI
        }
        var OL = eI(7643);
        const ML = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          NL = new Set(["GameApi", "Console", "_TypeOf"]),
          ZL = 4;

        function jL(II) {
          let LI = II.length;
          for (; LI > 0 && "" === II[LI - 1].trim();) LI--;
          return II.slice(0, LI)
        }

        function QL(II) {
          var LI;
          const eI = jL(II);
          if (null === (LI = eI.at(-1)) || void 0 === LI || !LI.trimEnd().endsWith("*/")) return {
            lines: eI,
            doc: ""
          };
          const AI = eI.findLastIndex((II => II.startsWith("/**")));
          return -1 === AI ? {
            lines: eI,
            doc: ""
          } : {
            lines: jL(eI.slice(0, AI)),
            doc: eI.slice(AI).join("\n")
          }
        }

        function iL(II) {
          var LI;
          const eI = II.split("\n"),
            AI = eI.flatMap(((II, LI) => ML.test(II) ? [LI] : []));
          let XI = QL(eI.slice(0, null !== (LI = AI[0]) && void 0 !== LI ? LI : eI.length)).doc;
          return AI.map(((II, LI) => {
            var aI;
            const KI = QL(eI.slice(II, null !== (aI = AI[LI + 1]) && void 0 !== aI ? aI : eI.length)),
              SI = {
                name: eI[II].match(ML)[1],
                doc: XI,
                lines: KI.lines
              };
            return XI = KI.doc, SI
          }))
        }

        function VL(II) {
          var LI;
          const eI = II.match(/^readonly \[([\s\S]*)\]$/);
          return eI ? null !== (LI = eI[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== LI ? LI : [] : null
        }

        function EL(II) {
          if (!II.startsWith("{") || !II.endsWith("}")) return null;
          const LI = {
              keys: [],
              values: []
            },
            eI = II => {
              const eI = II.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              eI && (LI.keys.push(eI[1].startsWith('"') ? eI[1] : `"${eI[1]}"`), LI.values.push(eI[2].trim()))
            };
          let AI = 0,
            XI = "";
          for (const aI of II.slice(1, -1)) "{[(".includes(aI) ? AI++ : "}])".includes(aI) && AI--, ";" === aI && 0 === AI ? (eI(XI), XI = "") : XI += aI;
          return eI(XI), LI
        }

        function xL(II) {
          return II.length > ZL ? `\n\t| ${II.join("\n\t| ")}` : II.join(" | ")
        }

        function YL(II, LI) {
          const eI = function(II, LI) {
            return II.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((II, eI) => {
              var AI;
              const XI = null === (AI = LI.get(eI)) || void 0 === AI ? void 0 : AI.object;
              return XI ? xL(XI.values) : II
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((II, eI) => {
              var AI, XI;
              const aI = null === (AI = LI.get(eI)) || void 0 === AI || null === (XI = AI.object) || void 0 === XI ? void 0 : XI.values.map(VL);
              return null !== aI && void 0 !== aI && aI.every((II => null !== II)) ? xL([...new Set(aI.flat())]) : II
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((II, eI) => {
              var AI;
              const XI = null === (AI = LI.get(eI)) || void 0 === AI ? void 0 : AI.members;
              return XI ? xL(XI) : II
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((II, eI) => {
              var AI;
              const XI = null === (AI = LI.get(eI)) || void 0 === AI ? void 0 : AI.object;
              return XI ? xL(XI.keys) : II
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((II, eI) => {
              var AI, XI;
              return null !== (AI = null === (XI = LI.get(eI)) || void 0 === XI ? void 0 : XI.text) && void 0 !== AI ? AI : II
            }))
          }(II.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), LI);
          return [II.doc, eI].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function rL(II) {
          const LI = iL(II),
            eI = function(II) {
              const LI = new Map,
                eI = II.find((II => "_TypeOf" === II.name));
              let AI = null;
              const XI = () => {
                if (AI) {
                  const II = AI.lines.join("\n");
                  LI.set(AI.name, {
                    text: II,
                    members: VL(II),
                    object: EL(II)
                  })
                }
              };
              for (const aI of eI.lines.slice(1, -1)) {
                const II = aI.match(/^\t([\w$]+): (.+)$/);
                II ? (XI(), AI = {
                  name: II[1],
                  lines: [II[2]]
                }) : AI && AI.lines.push(aI.replace(/^\t/, ""))
              }
              return XI(), LI
            }(LI),
            AI = new Map;
          for (const XI of LI) NL.has(XI.name) || AI.has(XI.name) || AI.set(XI.name, YL(XI, eI));
          return AI
        }
        let RL, qL, tL;

        function gL() {
          return qL ??= function(II) {
            const LI = iL(II).find((II => "GameApi" === II.name)),
              eI = new Map,
              AI = LI.lines;
            for (let aI = 0; aI < AI.length; aI++) {
              var XI;
              if (!AI[aI].trimStart().startsWith("/**")) continue;
              const II = aI;
              for (; aI < AI.length && !AI[aI].includes("*/");) aI++;
              const LI = null === (XI = AI[aI + 1]) || void 0 === XI ? void 0 : XI.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!LI) continue;
              let KI = null;
              const SI = [];
              let fI = "description",
                GI = !1;
              for (const eI of AI.slice(II, aI + 1).join("\n").split("\n").map((II => II.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const II = eI.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                II ? (KI = II[1].trim(), fI = "deprecation") : eI.startsWith("@") ? (fI = "otherTag", GI = !0) : "" === eI.trim() ? GI || (fI = "description", SI.push(eI)) : "deprecation" !== fI || /^[A-Z]/.test(eI.trim()) ? "otherTag" !== fI && (fI = "description", SI.push(eI)) : KI = `${KI} ${eI.trim()}`.trim()
              }
              eI.set(LI[1], {
                deprecation: KI,
                description: SI.join("\n").trim()
              })
            }
            return eI
          }(OL.default), qL
        }

        function PL() {
          if (!tL) {
            tL = new Map;
            for (const II of wL) {
              const LI = (0, DI.x)(WL(II)).flatMap((II => II.blocks));
              for (const II of (0, DI.p)(LI))
                if ("ts" === II.lang || "typescript" === II.lang)
                  for (const [LI, eI] of NI(II.code)) tL.set(LI, eI)
            }
            for (const [II, LI] of(RL ??= rL(OL.default), RL)) tL.has(II) || tL.set(II, LI)
          }
          return tL
        }
        const bL = {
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
          kL = new Map;

        function oL() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            LI = kL.get(II);
          if (!LI) {
            LI = new Map;
            const eI = (II, eI) => {
              LI.has(II) || LI.set(II, eI)
            };
            for (const LI of wL)
              if (LI.section === II)
                for (const II of WL(LI).sections)
                  if (cL(LI.layout)) eI(II.heading.text, {
                    pageId: LI.id,
                    anchor: II.heading.anchor
                  });
                  else if ("wgsl" === LI.layout)
              for (const AI of AL(II).cards)
                for (const II of AI.heading.text.split(", ")) eI(II, {
                  pageId: LI.id,
                  anchor: AI.heading.anchor
                });
            kL.set(II, LI)
          }
          return LI
        }

        function Ie(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const eI = "shaders" === LI ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            AI = II.trim().match(eI);
          return AI ? oL(LI).get(AI[1]) : void 0
        }
        var Le = eI(1549);
        const ee = (0, AI.createContext)("/docs"),
          Ae = (0, AI.createContext)("codeApi"),
          Xe = (0, AI.createContext)(null),
          ae = (0, AI.createContext)(!1),
          Ke = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function Se(II) {
          const LI = II.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return LI ? LI[1] : null
        }

        function fe(II) {
          let {
            colour: LI
          } = II;
          return (0, vI.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: LI
            },
            "aria-hidden": "true"
          })
        }

        function Ge(II) {
          const LI = [];
          let eI = 0;
          for (const AI of II.matchAll(Ke)) LI.push(II.slice(eI, AI.index), (0, vI.jsx)(fe, {
            colour: AI[0]
          }), AI[0]), eI = AI.index + AI[0].length;
          return LI.push(II.slice(eI)), LI
        }

        function ue(II) {
          let {
            href: LI,
            children: eI
          } = II;
          const XI = (0, AI.useContext)(ee);
          if (LI.startsWith("#")) {
            const II = lL(LI);
            if (II) return (0, vI.jsx)(KI.d, {
              to: DL(XI, II.page, II.anchor),
              children: (0, vI.jsx)(ae.Provider, {
                value: !0,
                children: eI
              })
            })
          }
          return (0, vI.jsx)("a", {
            href: LI,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, vI.jsx)(ae.Provider, {
              value: !0,
              children: eI
            })
          })
        }

        function ye(II) {
          let {
            code: LI
          } = II;
          const eI = (0, AI.useContext)(ee),
            XI = (0, AI.useContext)(Ae);
          if ((0, AI.useContext)(ae)) return (0, vI.jsx)("code", {
            className: "DocsInlineCode",
            children: LI
          });
          if ("codeApi" === XI && PL().has(LI)) return (0, vI.jsx)(ce, {
            type: LI
          });
          const aI = Ie(LI, XI);
          if (aI) return (0, vI.jsx)(KI.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: DL(eI, UL(aI.pageId), aI.anchor),
            children: LI
          });
          const SI = Se(LI);
          return (0, vI.jsxs)("code", {
            className: "DocsInlineCode",
            children: [SI && (0, vI.jsx)(fe, {
              colour: SI
            }), LI]
          })
        }

        function Te(II) {
          let {
            text: LI
          } = II;
          const eI = [];
          let XI = 0;
          for (const AI of LI.matchAll(DI.j)) {
            AI.index > XI && eI.push(...Ge(LI.slice(XI, AI.index)));
            const [, II, aI, KI, SI, fI] = AI;
            II ? eI.push((0, vI.jsx)(ye, {
              code: (0, DI.t)(II, aI)
            })) : KI ? eI.push((0, vI.jsx)("strong", {
              children: (0, vI.jsx)(Te, {
                text: KI
              })
            })) : eI.push((0, vI.jsx)(ue, {
              href: fI,
              children: (0, vI.jsx)(Te, {
                text: SI
              })
            })), XI = AI.index + AI[0].length
          }
          return XI < LI.length && eI.push(...Ge(LI.slice(XI))), (0, vI.jsx)(vI.Fragment, {
            children: eI.map(((II, LI) => (0, vI.jsx)(AI.Fragment, {
              children: II
            }, LI)))
          })
        }
        const He = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          ve = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function ce(II) {
          let {
            type: LI
          } = II;
          const eI = PL(),
            XI = [];
          for (const AI of LI.trim().matchAll(He)) {
            const [II, LI, aI, KI, SI] = AI;
            LI ? XI.push((0, vI.jsx)("span", {
              className: "DocsTypeString",
              children: II
            })) : aI && eI.has(aI) ? XI.push((0, vI.jsx)(pe, {
              name: aI,
              definition: eI.get(aI)
            })) : aI ? XI.push((0, vI.jsx)("span", {
              className: ve.has(aI) ? "DocsTypeKeyword" : "DocsTypeName",
              children: II
            })) : KI ? XI.push((0, vI.jsx)("span", {
              className: "DocsTypeNumber",
              children: II
            })) : SI ? XI.push(" ") : XI.push((0, vI.jsx)("span", {
              className: "DocsTypePunctuation",
              children: II
            }))
          }
          return (0, vI.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: XI.map(((II, LI) => (0, vI.jsx)(AI.Fragment, {
              children: II
            }, LI)))
          })
        }
        const Je = 480,
          Be = 6;
        let he = 0;

        function pe(II) {
          let {
            name: LI,
            definition: eI
          } = II;
          const XI = (0, AI.useContext)(ee),
            aI = bL[LI],
            SI = (0, AI.useRef)(null),
            fI = (0, AI.useRef)(null),
            uI = (0, AI.useRef)(null),
            [yI, TI] = (0, AI.useState)(!1),
            [HI, cI] = (0, AI.useState)(null),
            BI = (0, AI.useRef)(),
            hI = (0, AI.useContext)(Xe),
            [pI] = (0, AI.useState)((() => "DocsTypePopover-" + he++)),
            zI = () => {
              clearTimeout(BI.current), TI(!0)
            },
            dI = () => {
              clearTimeout(BI.current), BI.current = setTimeout((() => {
                TI(!1)
              }), 120)
            };
          return (0, AI.useEffect)((() => {
            if (!yI) return;
            const II = II => {
              if ("Escape" === II.key) {
                var LI, eI;
                if (null !== (LI = fI.current) && void 0 !== LI && LI.contains(document.activeElement)) null === (eI = SI.current) || void 0 === eI || eI.focus();
                TI(!1)
              }
            };
            return document.addEventListener("keydown", II), () => {
              document.removeEventListener("keydown", II)
            }
          }), [yI]), (0, AI.useEffect)((() => () => {
            clearTimeout(BI.current)
          }), []), (0, AI.useLayoutEffect)((() => {
            if (!yI || !SI.current || !fI.current) return void cI(null);
            const II = SI.current.getBoundingClientRect(),
              LI = fI.current.offsetHeight,
              eI = Math.min(Je, window.innerWidth - 32),
              AI = Math.min(Math.max(16, II.left), window.innerWidth - eI - 16),
              XI = II.bottom + Be + LI < window.innerHeight;
            cI({
              left: AI,
              top: XI ? II.bottom + Be : Math.max(16, II.top - Be - LI)
            })
          }), [yI]), (0, vI.jsxs)(vI.Fragment, {
            children: [(0, vI.jsx)("button", {
              type: "button",
              ref: SI,
              className: "DocsTypeLink",
              "aria-expanded": yI,
              "aria-describedby": yI ? pI : void 0,
              onMouseEnter: zI,
              onMouseLeave: dI,
              onFocus: zI,
              onBlur: dI,
              onKeyDown: II => {
                "Tab" === II.key && !II.shiftKey && uI.current && (II.preventDefault(), uI.current.focus())
              },
              onClick: zI,
              children: LI
            }), yI && (0, GI.createPortal)((0, vI.jsxs)("span", {
              ref: fI,
              id: pI,
              className: "DocsTypePopover",
              role: "tooltip",
              style: HI ? {
                left: HI.left,
                top: HI.top,
                maxWidth: Je
              } : {
                visibility: "hidden"
              },
              onMouseEnter: zI,
              onMouseLeave: dI,
              onFocus: zI,
              onBlur: dI,
              children: [(0, vI.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, vI.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: LI
                }), aI && (0, vI.jsxs)(KI.d, {
                  ref: uI,
                  className: "DocsTypePopoverLink",
                  to: DL(XI, UL(aI)),
                  onClick: () => {
                    TI(!1)
                  },
                  onKeyDown: II => {
                    if ("Tab" === II.key) {
                      var LI;
                      if (II.preventDefault(), II.shiftKey || !SI.current || ! function(II, LI) {
                          const eI = [...document.querySelectorAll(Le.b)],
                            AI = eI.slice(eI.indexOf(II) + 1).find((II => II.getClientRects().length > 0 && !(null !== LI && void 0 !== LI && LI.contains(II))));
                          return null === AI || void 0 === AI || AI.focus(), void 0 !== AI
                        }(SI.current, fI.current)) null === (LI = SI.current) || void 0 === LI || LI.focus();
                      II.shiftKey || TI(!1)
                    }
                  },
                  children: [UL(aI).title, (0, vI.jsx)(JI, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, vI.jsx)(nI, {
                lang: "ts",
                code: eI,
                compact: !0
              })]
            }), null !== hI && void 0 !== hI ? hI : document.body)]
          })
        }

        function ze(II) {
          let {
            label: LI,
            isTitle: eI = !1
          } = II;
          return (0, vI.jsx)("span", {
            className: aI()("DocsBadge", {
              Title: eI
            }),
            children: LI
          })
        }
        var de = eI(896),
          Ce = eI(7649),
          we = eI(7651),
          me = eI(7660);
        const Ue = {
          progressBar: {
            jX: 30,
            QX: .075,
            iX: 5,
            VX: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            EX: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            YX: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            rX: !0,
            scale: 3,
            rotation: 15,
            RX: !1
          },
          gravityBar: {
            jX: 30,
            tX: .25,
            gX: 3,
            PX: .8,
            gravity: 1,
            bX: 1.5,
            kX: 8,
            oX: 4,
            VX: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            La: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Aa: 5,
            Xa: 1200,
            aa: .15,
            Ka: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var se = eI(435),
          We = eI(2510);

        function Fe(II) {
          return II.startsWith("fa-")
        }
        const le = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          ne = {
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

        function De(II) {
          return "string" === typeof II ? "text" : "entityName" in II || "translationKey" in II ? "other" : (0, se.Vb)(II) ? "progressBar" : (0, se.Tb)(II) ? "keyBinding" : "icon" in II ? "icon" : "str" in II && "string" === typeof II.str ? "text" : "other"
        }
        const Oe = [{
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
          Me = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...Oe],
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
                options: We.o
              },
              isRequired: !0
            }, ...Oe],
            other: []
          };

        function Ne(II) {
          return "string" === typeof II ? {
            str: II
          } : II
        }

        function Ze(II, LI) {
          let eI = Ne(II);
          for (const AI of LI) eI = eI && "object" === typeof eI ? eI[AI] : void 0;
          return eI
        }

        function je(II, LI, eI) {
          const AI = (II, XI) => {
            var aI;
            const KI = LI[XI],
              SI = {
                ...II
              };
            if (XI === LI.length - 1) return void 0 === eI ? delete SI[KI] : SI[KI] = eI, SI;
            const fI = AI(null !== (aI = II[KI]) && void 0 !== aI ? aI : {}, XI + 1);
            return 0 === Object.keys(fI).length ? delete SI[KI] : SI[KI] = fI, SI
          };
          return function(II) {
            const LI = Object.keys(II);
            return "string" === typeof II.str && 1 === LI.length ? II.str : II
          }(AI(Ne(II), 0))
        }

        function Qe(II, LI) {
          const eI = De(II),
            AI = Me[eI].find((II => II.path.join(".") === LI.join("."))),
            XI = null !== AI && void 0 !== AI && AI.isRequired && "other" !== eI ? Ze(ne[eI], LI) : void 0;
          return je(II, LI, XI)
        }

        function ie(II) {
          switch (De(II)) {
            case "text":
              return String(Ze(II, ["str"]));
            case "icon":
              return String(Ze(II, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(Ze(II,["progress"])))}%`;
            case "keyBinding":
              return String(Ze(II, ["action"]));
            case "other":
              return JSON.stringify(II)
          }
        }
        const Ve = /^[A-Za-z_$][\w$]*$/;

        function Ee(II) {
          if (Array.isArray(II)) return `[${II.map(Ee).join(", ")}]`;
          if (II && "object" === typeof II) {
            const LI = Object.entries(II).map((II => {
              let [LI, eI] = II;
              return `${Ve.test(LI)?LI:JSON.stringify(LI)}: ${Ee(eI)}`
            }));
            return 0 === LI.length ? "{}" : `{ ${LI.join(", ")} }`
          }
          return JSON.stringify(II)
        }

        function xe(II) {
          const LI = II.map(Ee),
            eI = `[${LI.join(", ")}]`;
          return eI.length <= 60 ? eI : `[\n${LI.map((II=>`    ${II},`)).join("\n")}\n]`
        }
        const Ye = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function re(II) {
          let LI = "";
          for (let XI = 0; XI < II.length; XI++) {
            const aI = II[XI];
            if ("\\" === aI) {
              var eI;
              const AI = null !== (eI = II[XI + 1]) && void 0 !== eI ? eI : "";
              LI += "'" === AI ? "'" : aI + AI, XI++
            } else if ('"' === aI) LI += '\\"';
            else {
              var AI;
              LI += null !== (AI = Ye[aI]) && void 0 !== AI ? AI : aI
            }
          }
          return `"${LI}"`
        }

        function Re(II) {
          if ("string" === typeof II) return !0;
          if (!II || "object" !== typeof II || Array.isArray(II)) return !1;
          const LI = II;
          return "ProgressBar" === LI.type ? "number" === typeof LI.progress : "StyledKeyBinding" === LI.type ? We.o.includes(LI.action) : "string" === typeof LI.icon || "string" === typeof LI.str || "string" === typeof LI.entityName || "string" === typeof LI.translationKey
        }

        function qe(II) {
          let LI;
          try {
            LI = function(II) {
              let LI = "",
                eI = "",
                AI = 0;
              const XI = () => {
                LI += eI.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), eI = ""
              };
              for (; AI < II.length;) {
                const aI = II.slice(AI).search(/["'`]|\/\//);
                if (-1 === aI) {
                  eI += II.slice(AI);
                  break
                }
                eI += II.slice(AI, AI + aI);
                const KI = AI + aI,
                  SI = II[KI];
                if ("/" === SI) {
                  const LI = II.indexOf("\n", KI);
                  AI = -1 === LI ? II.length : LI;
                  continue
                }
                if (XI(), "`" === SI) throw new Error("Use quotes rather than template strings.");
                let fI = KI + 1;
                for (; fI < II.length && II[fI] !== SI;) fI += "\\" === II[fI] ? 2 : 1;
                if (fI >= II.length) throw new Error("A string is missing its closing quote.");
                const GI = II.slice(KI + 1, fI);
                LI += re(GI), AI = fI + 1
              }
              return XI(), JSON.parse(LI)
            }(II.trim())
          } catch (AI) {
            return {
              parts: null,
              error: AI instanceof SyntaxError ? "This isn't a valid array yet." : AI.message
            }
          }
          if (!Array.isArray(LI)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const eI = LI.findIndex((II => !Re(II)));
          return -1 !== eI ? {
            parts: null,
            error: `Part ${eI+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: LI,
            error: null
          }
        }
        const te = 1 / de.i.clientTicksPerSecond,
          ge = 700,
          Pe = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          be = {
            progressBar: Ue.progressBar.EX,
            timedClick: Ue.timedClick.icon,
            gravityBar: Ue.gravityBar.icon,
            precisionBar: Ue.precisionBar.icon,
            rhythmClick: Ue.rhythmClick.icon
          };

        function ke(II) {
          let {
            type: LI
          } = II;
          const [eI, XI] = (0, AI.useState)("ready"), [KI, SI] = (0, AI.useState)(1), [fI, GI] = (0, AI.useState)(!0), uI = (0, AI.useRef)(null), yI = (0, AI.useRef)(null), TI = (0, AI.useRef)(null), HI = (0, AI.useRef)(new Set), cI = (0, AI.useRef)(!1), BI = be[LI], hI = (0, AI.useMemo)((() => ({
            getState: () => {
              var II, LI;
              return null !== (II = null === (LI = TI.current) || void 0 === LI ? void 0 : LI.getState()) && void 0 !== II ? II : Pe
            },
            onFrame: II => (HI.current.add(II), () => {
              HI.current.delete(II)
            })
          })), []);
          (0, AI.useEffect)((() => {
            const II = uI.current,
              LI = yI.current;
            if (!II || !LI) return;
            const eI = new ResizeObserver((() => {
              SI(II.clientWidth / Math.max(1, LI.offsetWidth))
            }));
            return eI.observe(II), () => {
              eI.disconnect()
            }
          }), []), (0, AI.useEffect)((() => {
            var II;
            if ("playing" !== eI) return;
            let AI = !1;
            const aI = new me.d[LI](Ue[LI], (II => {
              AI = !0, GI(!1), XI(II ? "succeeded" : "failed")
            }), (() => {}));
            TI.current = aI;
            let KI = 0,
              SI = performance.now(),
              fI = requestAnimationFrame((function II(LI) {
                for (KI += Math.min(.25, (LI - SI) / 1e3), SI = LI; KI >= te && !AI;) KI -= te, aI.handleTick(te);
                for (const eI of HI.current) eI();
                AI || (fI = requestAnimationFrame(II))
              }));
            return null === (II = uI.current) || void 0 === II || II.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(fI), aI.tearDown(), TI.current = null, cI.current = !1
            }
          }), [eI, LI]), (0, AI.useEffect)((() => {
            if (fI) return;
            const II = setTimeout((() => {
              GI(!0)
            }), ge);
            return () => {
              clearTimeout(II)
            }
          }), [fI]);
          const pI = II => {
            var LI;
            "playing" === eI && cI.current !== II && (cI.current = II, null === (LI = TI.current) || void 0 === LI || LI.handleMouseInput(II))
          };
          return (0, vI.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, vI.jsxs)("div", {
              ref: uI,
              className: aI()("DocsQteStage", {
                Playing: "playing" === eI
              }),
              tabIndex: "playing" === eI ? 0 : -1,
              role: "playing" === eI ? "button" : void 0,
              "aria-label": "playing" === eI ? `${LI} quick time event: click or press Space` : void 0,
              onPointerDown: II => {
                0 === II.button && pI(!0)
              },
              onPointerUp: () => {
                pI(!1)
              },
              onPointerLeave: () => {
                pI(!1)
              },
              onPointerCancel: () => {
                pI(!1)
              },
              onKeyDown: II => {
                "playing" !== eI || " " !== II.key && "Enter" !== II.key || (II.preventDefault(), pI(!0))
              },
              onKeyUp: II => {
                "playing" !== eI || " " !== II.key && "Enter" !== II.key || pI(!1)
              },
              children: [(0, vI.jsx)("div", {
                ref: yI,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${KI})`
                },
                children: "playing" === eI && (0, vI.jsx)(we.b.Provider, {
                  value: hI,
                  children: (0, vI.jsx)(Ce.b, {
                    qte: {
                      type: LI,
                      parameters: Ue[LI]
                    }
                  })
                })
              }), "playing" !== eI && (0, vI.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== eI && (0, vI.jsxs)("div", {
                  className: aI()("DocsQteResult", "succeeded" === eI ? "Succeeded" : "Failed"),
                  children: [(0, vI.jsx)(JI, {
                    name: "succeeded" === eI ? "check" : "cross",
                    isTinted: !0
                  }), (0, vI.jsx)("span", {
                    children: "succeeded" === eI ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, vI.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !fI,
                  onClick: () => {
                    XI("playing")
                  },
                  children: [(0, vI.jsx)(JI, {
                    name: "ready" === eI ? "play" : "replay"
                  }), (0, vI.jsx)("span", {
                    children: "ready" === eI ? `Try ${LI}` : "Play again"
                  })]
                })]
              })]
            }), BI && !Fe(BI) && (0, vI.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, vI.jsx)("code", {
                children: BI
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function oe(II) {
          let {
            level: LI,
            text: eI,
            anchor: AI,
            className: XI
          } = II;
          const KI = `h${Math.min(LI,6)}`;
          return (0, vI.jsxs)(KI, {
                id: AI,
                className: aI()("DocsHeading", XI),
                children: [(0, vI.jsx)(Te, {
                      text: eI
                    }), (0, vI.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${AI}`,
                        "aria-label": `Link to ${eI.replace(/`/g,"")}`,children:"#"})]})}function IA(II){let{items:LI,ordered:eI}=II;const AI=eI?"ol":"ul";return(0,vI.jsx)(AI,{className:"DocsList",children:LI.map(((II,LI)=>(0,vI.jsxs)("li",{children:[(0,vI.jsx)(Te,{text:II.text}),II.children.length>0&&(0,vI.jsx)(IA,{items:II.children,ordered:eI})]},LI)))})}function LA(II){const LI=II[0],eI="paragraph"===(null===LI||void 0===LI?void 0:LI.kind)?LI.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(eI)?"warning":/^\*\*(tip|prefer)/.test(eI)?"tip":"note"}function eA(II){let{block:LI}=II;switch(LI.kind){case"heading":return(0,vI.jsx)(oe,{level:LI.level,text:LI.text,anchor:LI.anchor});case"paragraph":return(0,vI.jsx)("p",{children:(0,vI.jsx)(Te,{text:LI.text})});case"code":{const II="ts"===LI.lang?function(II){const LI=II.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return LI&&Object.hasOwn(Ue,LI[1])?LI[1]:null}(LI.code):null;return(0,vI.jsxs)(vI.Fragment,{children:[(0,vI.jsx)(nI,{code:LI.code,lang:LI.lang}),II&&(0,vI.jsx)(ke,{type:II})]})}case"table":return(0,vI.jsx)("div",{className:"DocsTableScroll",children:(0,vI.jsxs)("table",{className:"DocsTable",children:[(0,vI.jsx)("thead",{children:(0,vI.jsx)("tr",{children:LI.header.map(((II,LI)=>(0,vI.jsx)("th",{children:(0,vI.jsx)(Te,{text:II})},LI)))})}),(0,vI.jsx)("tbody",{children:LI.rows.map(((II,LI)=>(0,vI.jsx)("tr",{children:II.map(((II,LI)=>(0,vI.jsx)("td",{children:(0,vI.jsx)(Te,{text:II})},LI)))},LI)))})]})});case"list":return(0,vI.jsx)(IA,{items:LI.items,ordered:LI.ordered});case"quote":return(0,vI.jsx)("aside",{className:aI()("DocsCallout",LA(LI.blocks)),children:(0,vI.jsx)(AA,{blocks:LI.blocks})});case"image":return(0,vI.jsx)("img",{className:"DocsImage",src:LI.src,alt:LI.alt,loading:"lazy"});case"rule":return(0,vI.jsx)("hr",{className:"DocsRule"})}}function AA(II){let{blocks:LI}=II;return(0,vI.jsx)(vI.Fragment,{children:LI.map(((II,LI)=>(0,vI.jsx)(eA,{block:II},LI)))})}var XA=eI(7615),aA=eI(7617);function KA(II){return"blocks"===II||"items"===II}const SA=new Map;function fA(II){let LI=SA.get(II);return LI||(LI=function(II){const LI={entries:[],legend:[],notes:[],examples:[]};let eI=!1;for(const aI of II.split(/\r?\n/).slice(1)){if(aI.startsWith("#")){const II=aI.replace(/^# ?/,""),AI=II.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);AI?LI.legend.push({code:AI[1],meaning:AI[2],usage:AI[3].trim()}):/^Examples:/.test(II.trim())?eI=!0:eI&&II.trim()?LI.examples.push(II.trim()):II.trim()&&!/^\s/.test(II)&&LI.notes.push(II.trim());continue}const II=aI.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var AI,XI;II&&LI.entries.push({name:II[1],variants:null!==(AI=null===(XI=II[2])||void 0===XI?void 0:XI.split(","))&&void 0!==AI?AI:[]})}return LI}("blocks"===II?XA:aA),SA.set(II,LI)),LI}function GA(II){let{className:LI,value:eI,placeholder:AI,label:XI,onChange:aI,count:KI,children:SI}=II;return(0,vI.jsxs)("div",{className:LI,children:[(0,vI.jsx)(JI,{name:"magnifying-glass"}),(0,vI.jsx)("input",{type:"search",value:eI,placeholder:AI,"aria-label":XI,onChange:II=>{aI(II.target.value)}}),SI,KI&&(0,vI.jsxs)("span",{className:"DocsFilterCount",children:[KI.visible," of ",KI.total]})]})}var uA=eI(1771);function yA(II){const LI=II.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return LI?LI[2]:null}function TA(II){return"paragraph"===II.kind&&""===II.text.trim()}function HA(II){const LI={name:II.heading.text,description:[],params:[],returns:null};let eI="description";for(const XI of II.blocks)if(!TA(XI))if("heading"===XI.kind&&/^Parameters:?$/.test(XI.text))eI="params";else if("heading"===XI.kind&&/^Returns:?$/.test(XI.text))eI="returns",LI.returns={type:"",description:[]};else if("params"!==eI||"table"!==XI.kind){if("returns"===eI&&"paragraph"===XI.kind&&""===LI.returns.type){const II=yA(XI.text);if(null!==II){LI.returns.type=II.replaceAll("\\|","|");continue}}"returns"===eI?LI.returns.description.push(XI):LI.description.push(XI)}else for(const[II,eI,aI]of XI.rows){var AI;LI.params.push({name:II,type:null!==(AI=yA(eI))&&void 0!==AI?AI:eI,description:null!==aI&&void 0!==aI?aI:""})}return LI}const vA=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function cA(II){return II.filter((II=>!TA(II)))}const JA=/^[\w][\w .'&!:()-]*$/,BA=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function hA(II){var LI;if("code"===II.kind&&"text"===II.lang){const LI=II.code.split("\n").map((II=>II.trim())).filter(Boolean);return LI.length>0&&LI.every((II=>JA.test(II)))?LI.map((II=>({name:II}))):null}return"paragraph"===II.kind&&BA.test(II.text.trim())?[...II.text.matchAll(/`([ ^ `]+)` / g)].flatMap((II => II[1].split(/,\s*/).map((II => ({
                              name: II.trim()
                            }))))): "table" === II.kind && null !== (LI = II.header[0]) && void 0 !== LI && LI.startsWith("Song") ? II.rows.map((II => {
                              let [LI, eI] = II;
                              return {
                                name: LI.replace(/`/g, ""),
                                caption: eI
                              }
                            })) : null
                          }

                          function pA(II) {
                            const LI = [];
                            for (const eI of II) {
                              const II = hA(eI),
                                AI = LI.at(-1),
                                XI = "table" === eI.kind;
                              II ? "names" === (null === AI || void 0 === AI ? void 0 : AI.kind) && AI.isSongs === XI ? AI.names.push(...II) : LI.push({
                                kind: "names",
                                names: II,
                                isSongs: XI
                              }) : LI.push({
                                kind: "block",
                                block: eI
                              })
                            }
                            return LI
                          }
                          const zA = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function dA(II, LI) {
                            return `${zA[II]}-${(0,DI.w)(LI)}`
                          }
                          const CA = new WeakMap;

                          function wA(II, LI, eI) {
                            let AI = CA.get(LI);
                            if (!AI) {
                              AI = new Map;
                              const eI = new Set;
                              for (const XI of (0, DI.x)(LI)) {
                                const LI = pA(cA(XI.blocks)).map((LI => {
                                  if ("block" === LI.kind) return LI;
                                  return {
                                    kind: "names",
                                    names: LI.names.map((LI => {
                                      var AI, aI;
                                      const KI = dA(II, LI.name);
                                      let SI = KI;
                                      for (let II = 2; eI.has(SI); II++) SI = `${KI}-${II}`;
                                      return eI.add(SI), {
                                        ...LI,
                                        anchor: SI,
                                        heading: null !== (AI = null === (aI = XI.heading) || void 0 === aI ? void 0 : aI.text) && void 0 !== AI ? AI : ""
                                      }
                                    })),
                                    isSongs: LI.isSongs
                                  }
                                }));
                                AI.set(XI.blocks, LI)
                              }
                              CA.set(LI, AI)
                            }
                            const XI = AI.get(eI);
                            if (!XI) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return XI
                          }
                          const mA = "/textures/docs/skinPreviews",
                            UA = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var sA = eI(3815),
                            WA = eI(3831);

                          function FA(II) {
                            return Object.hasOwn(sA.d, II) ? sA.d[II] : null
                          }
                          const lA = {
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
                            blendMode: WA.d.Standard
                          };

                          function nA(II, LI, eI) {
                            return LI + (eI - LI) * II()
                          }

                          function DA(II, LI, eI) {
                            return II + (LI - II) * eI
                          }

                          function OA(II) {
                            return II.length > 0 && "timeFraction" in II[0]
                          }

                          function MA(II, LI) {
                            if (0 === II.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!OA(II.colorGradients)) {
                              const eI = II.colorGradients,
                                {
                                  color: AI
                                } = eI[Math.floor(LI() * eI.length) % eI.length];
                              return [{
                                at: 0,
                                colour: [AI[0] / 255, AI[1] / 255, AI[2] / 255, 1]
                              }]
                            }
                            return [...II.colorGradients].sort(((II, LI) => II.timeFraction - LI.timeFraction)).map((II => {
                              var eI, AI, XI;
                              const aI = II.minColor,
                                KI = null !== (eI = II.maxColor) && void 0 !== eI ? eI : aI,
                                SI = LI(),
                                fI = [DA(aI[0], KI[0], SI) / 255, DA(aI[1], KI[1], SI) / 255, DA(aI[2], KI[2], SI) / 255, DA(null !== (AI = aI[3]) && void 0 !== AI ? AI : 1, null !== (XI = KI[3]) && void 0 !== XI ? XI : 1, SI)];
                              return {
                                at: II.timeFraction,
                                colour: fI
                              }
                            }))
                          }

                          function NA(II, LI, eI, AI) {
                            const XI = nA(AI, II.minEmitPower, II.maxEmitPower),
                              aI = LI => nA(AI, Math.min(II.dir1[LI], II.dir2[LI]), Math.max(II.dir1[LI], II.dir2[LI])) * XI,
                              KI = [...II.velocityGradients].sort(((II, LI) => II.timeFraction - LI.timeFraction)).map((II => ({
                                at: II.timeFraction,
                                factor: nA(AI, II.factor, II.factor2)
                              })));
                            return {
                              pos: [nA(AI, LI[0], eI[0]), nA(AI, LI[1], eI[1]), nA(AI, LI[2], eI[2])],
                              dir: [aI(0), aI(1), aI(2)],
                              age: 0,
                              life: nA(AI, II.minLifeTime, II.maxLifeTime),
                              size: nA(AI, II.minSize, II.maxSize),
                              colours: MA(II, AI),
                              velocityFactors: KI
                            }
                          }

                          function ZA(II, LI, eI, AI) {
                            if (LI < II[0].at) return eI(Math.min(1, II.length - 1));
                            for (let XI = 0; XI < II.length - 1; XI++)
                              if (LI <= II[XI + 1].at) {
                                const aI = II[XI + 1].at - II[XI].at;
                                return AI(eI(XI), eI(XI + 1), aI > 0 ? (LI - II[XI].at) / aI : 1)
                              } return eI(II.length - 1)
                          }

                          function jA(II) {
                            return ZA(II.colours, II.age / II.life, (LI => II.colours[LI].colour), ((II, LI, eI) => [DA(II[0], LI[0], eI), DA(II[1], LI[1], eI), DA(II[2], LI[2], eI), DA(II[3], LI[3], eI)]))
                          }

                          function QA(II, LI, eI) {
                            if (II.age += eI, II.age >= II.life) return !1;
                            const AI = function(II) {
                              return 0 === II.velocityFactors.length ? 1 : ZA(II.velocityFactors, II.age / II.life, (LI => II.velocityFactors[LI].factor), DA)
                            }(II) * eI;
                            for (let aI = 0; aI < 3; aI++) {
                              var XI;
                              II.pos[aI] += II.dir[aI] * AI, II.dir[aI] += (null !== (XI = LI[aI]) && void 0 !== XI ? XI : 0) * eI
                            }
                            return !0
                          }

                          function iA(II) {
                            return String(Math.round(1e6 * II) / 1e6)
                          }

                          function VA(II) {
                            return `[${II.map(iA).join(", ")}]`
                          }

                          function EA(II, LI) {
                            const eI = `${LI}    `;
                            return `[\n${(OA(II)?II.map((II=>{const LI=[`${eI}    timeFraction: ${iA(II.timeFraction)},`,`${eI}    minColor: ${VA(II.minColor)},`];return II.maxColor&&LI.push(`${eI}    maxColor: ${VA(II.maxColor)},`),`${eI}{\n${LI.join("\n")}\n${eI}},`})):II.map((II=>`
                            $ {
                              eI
                            } {
                              color: $ {
                                VA(II.color)
                              }
                            }, `))).join("\n")}\n${LI}]`
                          }
                          const xA = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            YA = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const rA = .6;

                          function RA(II, LI) {
                            return `${LI?"song":"sound"}:${II}`
                          }
                          let qA = {
                              track: null,
                              volume: rA
                            },
                            tA = null,
                            gA = 0,
                            PA = 0;
                          const bA = new Set;

                          function kA(II) {
                            qA = {
                              ...qA,
                              ...II
                            }, bA.forEach((II => {
                              II()
                            }))
                          }

                          function oA(II) {
                            qA.track && kA({
                              track: {
                                ...qA.track,
                                ...II
                              }
                            })
                          }

                          function IX(II) {
                            const [LI, eI] = (0, AI.useState)((() => II(qA))), XI = (0, AI.useRef)(II);
                            return XI.current = II, (0, AI.useEffect)((() => {
                              const II = () => {
                                eI((() => XI.current(qA)))
                              };
                              return bA.add(II), II(), () => {
                                bA.delete(II)
                              }
                            }), []), LI
                          }

                          function LX() {
                            gA++;
                            const II = tA;
                            tA = null, null === II || void 0 === II || II.stop()
                          }

                          function eX(II, LI) {
                            let AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            LX();
                            const XI = gA,
                              {
                                track: aI
                              } = qA,
                              KI = aI && aI.name === II && aI.isSong === LI ? aI.duration : 0;
                            PA = AI, kA({
                              track: {
                                name: II,
                                isSong: LI,
                                status: "loading",
                                duration: KI
                              }
                            }), Promise.all([eI.e(259), eI.e(333)]).then((() => eI(42978))).then((eI => {
                              let {
                                playDocsSound: aI
                              } = eI;
                              XI === gA && (tA = aI(II, LI, qA.volume, AI, {
                                onPlay: II => {
                                  XI === gA && oA({
                                    status: "playing",
                                    duration: II
                                  })
                                },
                                onEnd: II => {
                                  var LI, eI;
                                  XI === gA && (tA = null, II ? kA({
                                    track: null
                                  }) : (PA = null !== (LI = null === (eI = qA.track) || void 0 === eI ? void 0 : eI.duration) && void 0 !== LI ? LI : 0, oA({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((LI => {
                              console.error(`Could not play docs sound ${II}`, LI), XI === gA && kA({
                                track: null
                              })
                            }))
                          }

                          function AX() {
                            const {
                              track: II
                            } = qA;
                            if (!II) return;
                            if ("playing" === II.status && tA) return PA = tA.uC(), tA.pause(), void oA({
                              status: "paused"
                            });
                            if ("loading" === II.status) return LX(), void oA({
                              status: "paused"
                            });
                            if (tA) return void tA.resume();
                            const LI = II.duration > 0 && PA >= II.duration - .05;
                            eX(II.name, II.isSong, LI ? 0 : PA)
                          }

                          function XX() {
                            var II;
                            return tA && "playing" === (null === (II = qA.track) || void 0 === II ? void 0 : II.status) ? tA.uC() : PA
                          }

                          function aX(II) {
                            var LI;
                            null === (LI = tA) || void 0 === LI || LI.setVolume(II), kA({
                              volume: II
                            })
                          }

                          function KX() {
                            LX(), PA = 0, kA({
                              track: null
                            })
                          }
                          var SX = eI(7695);
                          const fX = (0, AI.createContext)(null),
                            GX = 24,
                            uX = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function yX(II, LI) {
                            const eI = "skins" === II ? function(II, LI) {
                              const eI = UA.find((LI => II.startsWith(LI.heading)));
                              return eI ? function(II, LI) {
                                return `${II}-${LI}`
                              }(eI.prefix, LI) : null
                            }(LI.heading, LI.name) : null;
                            return null === eI ? null : `${mA}/${eI}.webp`
                          }

                          function TX(II) {
                            let {
                              kind: LI,
                              entry: eI,
                              assets: XI,
                              renderedUrl: KI
                            } = II;
                            const {
                              name: SI
                            } = eI, [fI, GI] = (0, AI.useState)(!1);
                            if ("icons" === LI && Fe(SI)) return (0, vI.jsx)(uA.d, {
                              className: "DocsTileIcon",
                              name: SI
                            });
                            let uI = null;
                            var yI;
                            if ("icons" === LI) uI = null !== (yI = null === XI || void 0 === XI ? void 0 : XI.getIngameIconUrl(SI)) && void 0 !== yI ? yI : null;
                            else if ("particles" === LI) {
                              var TI, HI, cI;
                              uI = null !== (TI = null === XI || void 0 === XI ? void 0 : XI.getParticleTextureUrl(null !== (HI = null === (cI = FA(SI)) || void 0 === cI ? void 0 : cI.texture) && void 0 !== HI ? HI : SI)) && void 0 !== TI ? TI : null
                            } else "skins" === LI && (uI = null !== KI && void 0 !== KI ? KI : uX.test(SI) ? `/textures/charSkins/previews/${SI}_preview.png` : null);
                            return !uI || fI ? (0, vI.jsx)(JI, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === LI ? "person" : "image"
                            }) : (0, vI.jsx)("img", {
                              className: aI()("DocsTileImage", {
                                Pixelated: "skins" !== LI
                              }),
                              src: uI,
                              srcSet: uI === KI ? `${uI} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${uI}`), GI(!0)
                              }
                            })
                          }

                          function HX(II) {
                            let {
                              entry: LI,
                              isSong: eI
                            } = II;
                            const AI = IX((II => {
                                let {
                                  track: AI
                                } = II;
                                return (null === AI || void 0 === AI ? void 0 : AI.name) === LI.name && AI.isSong === eI ? AI.status : null
                              })),
                              XI = null !== AI && "paused" !== AI;
                            return (0, vI.jsxs)("button", {
                              type: "button",
                              id: LI.anchor,
                              className: aI()("DocsSoundTile", {
                                Playing: XI
                              }),
                              "data-docs-track": RA(LI.name, eI),
                              "aria-label": XI ? `Pause ${LI.name}` : `Play ${LI.name}`,
                              onClick: () => {
                                null !== AI ? AX() : eX(LI.name, eI)
                              },
                              children: [(0, vI.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, vI.jsx)(JI, {
                                  name: XI ? "pause" : "play"
                                })
                              }), (0, vI.jsx)("code", {
                                className: "DocsSoundName",
                                children: LI.name
                              }), LI.caption && (0, vI.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: LI.caption
                              })]
                            })
                          }

                          function vX(II) {
                            let {
                              kind: LI,
                              names: eI,
                              isSongs: XI
                            } = II;
                            const KI = (0, SX.b)(),
                              [SI, fI] = hI(),
                              GI = !1 === (null === SI || void 0 === SI ? void 0 : SI.failed) ? SI.text : null,
                              uI = (0, AI.useContext)(fX),
                              [yI, TI] = (0, AI.useState)(""),
                              HI = yI.trim().toLowerCase(),
                              cI = HI ? eI.filter((II => II.name.toLowerCase().includes(HI))) : eI;
                            return (0, vI.jsxs)("div", {
                              className: "DocsGallery",
                              children: [eI.length > GX && (0, vI.jsx)(GA, {
                                className: "DocsGalleryFilter",
                                value: yI,
                                placeholder: `Filter ${eI.length} names\u2026`,
                                label: "Filter names",
                                onChange: TI,
                                count: HI ? {
                                  visible: cI.length,
                                  total: eI.length
                                } : null
                              }), (0, vI.jsx)("div", {
                                className: aI()("DocsGalleryGrid", `Kind-${LI}`, {
                                  Songs: XI
                                }),
                                children: cI.map((II => {
                                  if ("sounds" === LI) return (0, vI.jsx)(HX, {
                                    entry: II,
                                    isSong: XI
                                  }, II.anchor);
                                  if (uI && "particles" === LI && FA(II.name)) return (0, vI.jsxs)("button", {
                                    type: "button",
                                    id: II.anchor,
                                    className: aI()("DocsTile Previewable", {
                                      Copied: GI === II.name
                                    }),
                                    title: `Play "${II.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      uI(II.name), fI(II.name)
                                    },
                                    children: [(0, vI.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, vI.jsx)(TX, {
                                        kind: LI,
                                        entry: II,
                                        assets: KI,
                                        renderedUrl: null
                                      }), (0, vI.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, vI.jsx)(JI, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, vI.jsx)("span", {
                                      className: "DocsTileName",
                                      children: GI === II.name ? "Copied!" : II.name
                                    })]
                                  }, II.anchor);
                                  const eI = yX(LI, II);
                                  return (0, vI.jsxs)("button", {
                                    type: "button",
                                    id: II.anchor,
                                    className: aI()("DocsTile", {
                                      Copied: GI === II.name
                                    }),
                                    title: `Copy "${II.name}"`,
                                    onClick: () => {
                                      fI(II.name)
                                    },
                                    children: [(0, vI.jsx)("span", {
                                      className: aI()("DocsTilePreview", {
                                        Rendered: null !== eI
                                      }),
                                      children: (0, vI.jsx)(TX, {
                                        kind: LI,
                                        entry: II,
                                        assets: KI,
                                        renderedUrl: eI
                                      })
                                    }), (0, vI.jsx)("span", {
                                      className: "DocsTileName",
                                      children: GI === II.name ? "Copied!" : II.name
                                    })]
                                  }, II.anchor)
                                }))
                              })]
                            })
                          }

                          function cX(II) {
                            let {
                              kind: LI,
                              content: eI,
                              blocks: AI
                            } = II;
                            return (0, vI.jsx)(vI.Fragment, {
                              children: wA(LI, eI, AI).map(((II, eI) => "block" === II.kind ? (0, vI.jsx)(eA, {
                                block: II.block
                              }, eI) : (0, vI.jsx)(vX, {
                                kind: LI,
                                names: II.names,
                                isSongs: II.isSongs
                              }, eI)))
                            })
                          }
                          const JX = [{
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

                          function BX(II) {
                            let {
                              cards: LI = JX,
                              label: eI = "Start here"
                            } = II;
                            const XI = (0, AI.useContext)(ee);
                            return (0, vI.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": eI,
                              children: LI.map((II => {
                                let {
                                  pageId: LI,
                                  countNoun: eI
                                } = II;
                                const AI = UL(LI);
                                return (0, vI.jsxs)(KI.d, {
                                  to: DL(XI, AI),
                                  className: "DocsLandingCard",
                                  children: [(0, vI.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, vI.jsx)(JI, {
                                      name: AI.icon
                                    })
                                  }), (0, vI.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [AI.title, AI.badge && (0, vI.jsx)(ze, {
                                      label: AI.badge.label
                                    })]
                                  }), (0, vI.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: AI.summary
                                  }), eI && (0, vI.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [WL(AI).sections.length, " ", eI]
                                  })]
                                }, LI)
                              }))
                            })
                          }

                          function hX(II, LI, eI) {
                            const XI = (0, SI.r)(),
                              [aI, KI] = (0, AI.useState)(""),
                              [fI, GI] = (0, AI.useState)(null),
                              uI = (0, AI.useRef)(null);
                            return (0, AI.useEffect)((() => {
                              const AI = (0, DI.v)(XI.hash),
                                aI = II.find((II => LI(II) === AI));
                              if (void 0 !== aI) uI.current = aI, KI(aI), null === eI || void 0 === eI || eI(), GI(aI);
                              else if (null !== uI.current) {
                                const II = uI.current;
                                uI.current = null, KI((LI => LI === II ? "" : LI)), GI(null)
                              }
                            }), [II, LI, eI, XI.hash, XI.key]), (0, AI.useEffect)((() => {
                              var II;
                              null !== fI && (null === (II = document.getElementById(LI(fI))) || void 0 === II || II.scrollIntoView({
                                block: "center"
                              }))
                            }), [LI, fI]), {
                              filter: aI,
                              setFilter: KI,
                              targetName: fI
                            }
                          }
                          const pX = 240;

                          function zX(II) {
                            let {
                              faces: LI
                            } = II;
                            return (0, vI.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, vI.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${LI.top}")`
                                }
                              }), (0, vI.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${LI.left}")`
                                }
                              }), (0, vI.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${LI.right}")`
                                }
                              })]
                            })
                          }

                          function dX(II) {
                            let {
                              src: LI
                            } = II;
                            const [eI, XI] = (0, AI.useState)(!1);
                            return eI ? null : (0, vI.jsx)("img", {
                              src: LI,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${LI}`), XI(!0)
                              }
                            })
                          }

                          function CX(II) {
                            let {
                              kind: LI
                            } = II;
                            const eI = fA(LI),
                              XI = (0, SX.b)(),
                              [KI, SI] = (0, AI.useState)(null),
                              [fI, GI] = (0, AI.useState)(pX),
                              uI = (0, AI.useMemo)((() => eI.entries.map((II => II.name))), [eI]),
                              yI = (0, AI.useCallback)((II => dA(LI, II)), [LI]),
                              TI = (0, AI.useCallback)((() => {
                                SI(null)
                              }), []),
                              {
                                filter: HI,
                                setFilter: cI,
                                targetName: BI
                              } = hX(uI, yI, TI),
                              hI = HI.trim().toLowerCase(),
                              zI = eI.entries.filter((II => (!hI || II.name.toLowerCase().includes(hI)) && (!KI || II.variants.includes(KI))));
                            return (0, vI.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [eI.notes.length > 0 && (0, vI.jsx)("div", {
                                className: "DocsProse",
                                children: eI.notes.map((II => (0, vI.jsx)("p", {
                                  children: II
                                }, II)))
                              }), eI.legend.length > 0 && (0, vI.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, vI.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, vI.jsx)("thead", {
                                    children: (0, vI.jsxs)("tr", {
                                      children: [(0, vI.jsx)("th", {
                                        children: "Code"
                                      }), (0, vI.jsx)("th", {
                                        children: "Variant"
                                      }), (0, vI.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, vI.jsx)("tbody", {
                                    children: eI.legend.map((II => (0, vI.jsxs)("tr", {
                                      children: [(0, vI.jsx)("td", {
                                        children: (0, vI.jsx)("button", {
                                          type: "button",
                                          className: aI()("DocsVariantChip", {
                                            Active: KI === II.code
                                          }),
                                          "aria-pressed": KI === II.code,
                                          title: `Show only ${LI} with ${II.meaning} variants`,
                                          onClick: () => {
                                            SI(KI === II.code ? null : II.code)
                                          },
                                          children: II.code
                                        })
                                      }), (0, vI.jsx)("td", {
                                        children: II.meaning
                                      }), (0, vI.jsx)("td", {
                                        children: (0, vI.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: II.usage
                                        })
                                      })]
                                    }, II.code)))
                                  })]
                                })
                              }), eI.examples.length > 0 && (0, vI.jsx)(nI, {
                                lang: "text",
                                code: eI.examples.join("\n")
                              }), (0, vI.jsx)(GA, {
                                className: "DocsFilterBar",
                                value: HI,
                                placeholder: `Search ${eI.entries.length} ${LI}\u2026`,
                                label: `Search ${LI}`,
                                onChange: II => {
                                  cI(II), GI(pX)
                                },
                                count: hI || KI ? {
                                  visible: zI.length,
                                  total: eI.entries.length
                                } : null,
                                children: KI && (0, vI.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    SI(null)
                                  },
                                  children: [KI, " ", (0, vI.jsx)(JI, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, vI.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: zI.slice(0, fI).map((II => {
                                  const eI = "blocks" === LI ? null === XI || void 0 === XI ? void 0 : XI.getBlockFaces(II.name) : null,
                                    AI = XI && !eI ? XI.getItemTextureUrl(II.name) : null;
                                  return (0, vI.jsxs)("div", {
                                    id: dA(LI, II.name),
                                    className: aI()("DocsCatalogueTile", {
                                      Linked: II.name === BI
                                    }),
                                    children: [(0, vI.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [eI && (0, vI.jsx)(zX, {
                                        faces: eI
                                      }), AI && (0, vI.jsx)(dX, {
                                        src: AI
                                      })]
                                    }), (0, vI.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: II.name
                                    }), II.variants.length > 0 && (0, vI.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: II.variants.map((II => (0, vI.jsx)("span", {
                                        children: II
                                      }, II)))
                                    }), (0, vI.jsx)(pI, {
                                      text: II.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, II.name)
                                }))
                              }), zI.length > fI && (0, vI.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  GI(zI.length)
                                },
                                children: ["Show all ", zI.length]
                              }), 0 === zI.length && (0, vI.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", LI, " match."]
                              })]
                            })
                          }
                          var wX = eI(2017),
                            mX = eI(763);
                          const UX = .95 * wX.b;

                          function sX(II) {
                            return /^\s*```/.test(II)
                          }

                          function WX(II, LI) {
                            const eI = [
                              []
                            ];
                            let AI = !1;
                            for (const XI of II.split("\n")) !AI && LI(XI) && eI.at(-1).length > 0 && eI.push([]), sX(XI) && (AI = !AI), eI.at(-1).push(XI);
                            return eI.map((II => II.join("\n").trim())).filter(Boolean)
                          }

                          function FX(II, LI) {
                            const eI = `${"#".repeat(LI)} `,
                              AI = [];
                            let XI = !1;
                            for (const aI of II.split("\n")) sX(aI) ? XI = !XI : !XI && aI.startsWith(eI) && AI.push(aI.slice(eI.length).trim());
                            return AI
                          }

                          function lX(II) {
                            const LI = II.markdown.replace(/^\s*# .*\n/, "").trim();
                            return II.badge ? `${II.badge.note}\n\n${LI}` : LI
                          }

                          function nX(II) {
                            return II.badge ? `${II.title} (${II.badge.label})` : II.title
                          }
                          class DX {
                            constructor(II, LI) {
                              this.origin = LI, this.pages = void 0, this.partPaths = new Map;
                              const eI = II.map((II => {
                                const LI = LI => this.resolveLinks(II, LI).length,
                                  eI = function(II, LI) {
                                    const eI = II.map((II => LI(II.markdown) + 2)),
                                      AI = eI.reduce(((II, LI) => II + LI), 0),
                                      XI = AI / Math.ceil(AI / UX),
                                      aI = [];
                                    let KI = 0;
                                    return II.forEach(((II, LI) => {
                                      const AI = eI[LI];
                                      (0 === aI.length || KI + AI > UX || KI + AI / 2 > XI) && (aI.push([]), KI = 0), aI.at(-1).push(II), KI += AI
                                    })), aI
                                  }(function(II, LI) {
                                    return WX(II, (II => II.startsWith("## "))).flatMap((II => {
                                      var eI;
                                      const AI = null !== (eI = FX(II, 2)[0]) && void 0 !== eI ? eI : "";
                                      if (LI(II) <= UX) return [{
                                        markdown: II,
                                        section: AI
                                      }];
                                      let XI = !1,
                                        aI = "";
                                      return WX(II, (II => {
                                        const LI = XI && "" !== II.trim();
                                        return XI = "" === II.trim(), LI
                                      })).map((II => {
                                        var LI;
                                        const eI = FX(II, 3),
                                          XI = II.startsWith("### ") ? eI[0] : aI;
                                        return aI = null !== (LI = eI.at(-1)) && void 0 !== LI ? LI : aI, {
                                          markdown: II,
                                          section: AI || XI
                                        }
                                      }))
                                    }))
                                  }(lX(II), LI), LI);
                                return {
                                  page: II,
                                  groups: eI.length > 1 ? eI : []
                                }
                              }));
                              for (const {
                                  page: AI,
                                  groups: XI
                                }
                                of eI) XI.forEach(((II, LI) => {
                                const eI = (0, wX.u)(AI.slug, LI);
                                for (const XI of II.flatMap((II => [...FX(II.markdown, 2), ...FX(II.markdown, 3)]))) {
                                  const II = `${AI.id}#${(0,DI.w)(XI)}`;
                                  this.partPaths.has(II) || this.partPaths.set(II, eI)
                                }
                              }));
                              this.pages = eI.map((II => {
                                let {
                                  page: LI,
                                  groups: eI
                                } = II;
                                return {
                                  page: LI,
                                  path: (0, wX.s)(LI.slug),
                                  markdown: `# ${nX(LI)}\n\n${this.resolveLinks(LI,lX(LI))}\n`,
                                  parts: eI.map(((II, AI) => this.renderPart(LI, II, AI, eI.length)))
                                }
                              }))
                            }
                            url(II) {
                              return `${this.origin}${II}`
                            }
                            getPage(II) {
                              return this.pages.find((LI => LI.page.id === II))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((II => (II.parts.length > 0 ? II.parts : [{
                                path: II.path,
                                label: "",
                                markdown: II.markdown
                              }]).filter((II => II.markdown.length > wX.b))))
                            }
                            markdownUrl(II, LI) {
                              const eI = LI && this.partPaths.get(`${II.id}#${LI}`) || (0, wX.s)(II.slug);
                              return this.url(LI ? `${eI}#${LI}` : eI)
                            }
                            resolveLinks(II, LI) {
                              return LI.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((LI, eI) => {
                                var AI;
                                if (eI.startsWith("/")) return `](${this.url(eI)})`;
                                const XI = null !== (AI = lL(eI)) && void 0 !== AI ? AI : this.samePageTarget(II, eI);
                                return XI ? `](${this.markdownUrl(XI.page,XI.anchor)})` : LI
                              }))
                            }
                            samePageTarget(II, LI) {
                              const eI = (0, DI.w)(LI.slice(1));
                              return FL(II, eI) ? {
                                page: II,
                                anchor: eI
                              } : null
                            }
                            renderPart(II, LI, eI, AI) {
                              const XI = function(II) {
                                  const LI = II.map((II => II.section)).filter(Boolean);
                                  if (0 === LI.length) return "";
                                  const eI = LI[0],
                                    AI = LI.at(-1);
                                  return eI === AI ? eI : `${eI} to ${AI}`
                                }(LI),
                                aI = LI.map((II => II.markdown)).join("\n\n"),
                                KI = XI ? `It covers ${XI}. ` : "",
                                SI = `Part ${eI+1} of ${AI} of [${nX(II)}](${this.url((0,wX.s)(II.slug))}). ${KI}[llms.txt](${this.url(wX.i)}) lists every part.`;
                              return {
                                path: (0, wX.u)(II.slug, eI),
                                label: XI,
                                markdown: `# ${nX(II)}, part ${eI+1} of ${AI}\n\n${SI}\n\n${this.resolveLinks(II,aI)}\n`
                              }
                            }
                            llmsTxt(II) {
                              const LI = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${OX(wX.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const eI of mL) {
                                LI.push("", `## ${eI.title}`, "");
                                for (const II of eI.pageIds) {
                                  const eI = this.getPage(II),
                                    {
                                      page: AI,
                                      parts: XI
                                    } = eI,
                                    aI = `About ${OX(eI.markdown.length)} tokens${XI.length>0?`, in ${XI.length} parts:`:"."}`;
                                  LI.push(`- [${nX(AI)}](${this.url(eI.path)}): ${AI.summary} ${aI}`), XI.forEach(((II, eI) => {
                                    LI.push(`  - [Part ${eI+1}${II.label?`: ${II.label}`:""}](${this.url(II.path)})`)
                                  }))
                                }
                              }
                              return LI.push("", "## Optional", "", `- [Every page in one file](${this.url(wX.f)}): About ${OX(II.length)} tokens, for a model with a large context window.`, ""), LI.join("\n")
                            }
                            llmsFullTxt() {
                              return mL.flatMap((II => II.pageIds.map((II => this.getPage(II).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const II = this.llmsFullTxt(),
                                LI = this.llmsTxt(II),
                                eI = new Map([
                                  [wX.o, LI],
                                  [wX.i, LI],
                                  [wX.f, II]
                                ]);
                              for (const AI of this.pages) {
                                eI.set(AI.path, AI.markdown);
                                for (const II of AI.parts) eI.set(II.path, II.markdown)
                              }
                              return eI
                            }
                          }

                          function OX(II) {
                            return `${Math.max(1,Math.round(II/4e3))}K`
                          }
                          let MX = null;

                          function NX() {
                            return MX ??= new DX(wL, mX.e), MX
                          }
                          var ZX = eI(7701);
                          const jX = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: ZX.l
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: KL,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${wX.k} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function QX(II, LI) {
                            const eI = new Set;
                            return mL.flatMap((AI => {
                              if (AI.section === II) return [{
                                key: AI.title,
                                title: AI.title,
                                links: AI.pageIds.map((II => ({
                                  pageId: II
                                })))
                              }];
                              const XI = jX[AI.section];
                              return eI.has(AI.section) || LI && !XI.inStudio ? [] : (eI.add(AI.section), [{
                                key: AI.section,
                                title: XI.groupTitle,
                                links: [{
                                  pageId: XI.landingPageId,
                                  label: XI.linkTitle
                                }]
                              }])
                            }))
                          }
                          const iX = [ZX.h, ZX.o];

                          function VX(II) {
                            return NX().getPage(II.id).parts.length > 0 ? `Read ${wX.k}, then the parts of ${jX[II.section].promptOwner} ${II.title} page it lists, so I can ask questions about it.` : `Read ${mX.e}${(0,wX.s)(II.slug)} so I can ask questions about it. ${jX[II.section].promptIndex}`
                          }

                          function EX(II) {
                            let {
                              page: LI
                            } = II;
                            const [eI, AI] = hI();
                            return (0, vI.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, vI.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  AI(NX().getPage(LI.id).markdown)
                                },
                                children: [(0, vI.jsx)(JI, {
                                  name: !1 === (null === eI || void 0 === eI ? void 0 : eI.failed) ? "check" : "copy"
                                }), (0, vI.jsx)("span", {
                                  children: eI ? eI.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), iX.map((II => (0, vI.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, ZX.d)(II, VX(LI)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, vI.jsx)(JI, {
                                  name: "external-link"
                                }), (0, vI.jsxs)("span", {
                                  children: ["Open in ", II.name]
                                })]
                              }, II.name)))]
                            })
                          }
                          var xX = eI(7708);

                          function YX(II) {
                            let {
                              label: LI,
                              min: eI,
                              max: AI,
                              step: XI,
                              low: aI,
                              high: KI,
                              onChange: SI
                            } = II;
                            return (0, vI.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, vI.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, vI.jsx)("span", {
                                  children: LI
                                }), (0, vI.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: aI === KI ? aI : `${aI}\u2013${KI}`
                                })]
                              }), (0, vI.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, vI.jsx)("input", {
                                  type: "range",
                                  min: eI,
                                  max: AI,
                                  step: XI,
                                  value: Math.min(AI, aI),
                                  "aria-label": `Minimum ${LI.toLowerCase()}`,
                                  onChange: II => {
                                    const LI = Number(II.target.value);
                                    SI(LI, Math.max(LI, KI))
                                  }
                                }), (0, vI.jsx)("input", {
                                  type: "range",
                                  min: eI,
                                  max: AI,
                                  step: XI,
                                  value: Math.min(AI, KI),
                                  "aria-label": `Maximum ${LI.toLowerCase()}`,
                                  onChange: II => {
                                    const LI = Number(II.target.value);
                                    SI(Math.min(LI, aI), LI)
                                  }
                                })]
                              })]
                            })
                          }

                          function rX(II) {
                            let {
                              label: LI,
                              min: eI,
                              max: AI,
                              step: XI,
                              value: aI,
                              onChange: KI,
                              format: SI = String
                            } = II;
                            return (0, vI.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, vI.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, vI.jsx)("span", {
                                  children: LI
                                }), (0, vI.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: SI(aI)
                                })]
                              }), (0, vI.jsx)("input", {
                                type: "range",
                                min: eI,
                                max: AI,
                                step: XI,
                                value: Math.min(AI, Math.max(eI, aI)),
                                "aria-label": LI,
                                onChange: II => {
                                  KI(Number(II.target.value))
                                }
                              })]
                            })
                          }

                          function RX(II) {
                            let {
                              opts: LI,
                              onChange: eI
                            } = II;
                            const AI = LI.colorGradients;
                            if (!OA(AI)) return (0, vI.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, vI.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, vI.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, vI.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: AI.map(((II, LI) => (0, vI.jsx)("input", {
                                  type: "color",
                                  value: (0, xX.f)(II.color),
                                  "aria-label": `Colour ${LI+1}`,
                                  onChange: II => {
                                    const XI = [...AI];
                                    XI[LI] = {
                                      color: (0, xX.d)(II.target.value)
                                    }, eI(XI)
                                  }
                                }, LI)))
                              })]
                            });
                            const XI = (II, LI) => {
                              const XI = [...AI];
                              XI[II] = LI, eI(XI)
                            };
                            return (0, vI.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, vI.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, vI.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, vI.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), AI.map(((II, LI) => {
                                var eI;
                                const AI = null !== (eI = II.maxColor) && void 0 !== eI ? eI : II.minColor;
                                return (0, vI.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, vI.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * II.timeFraction), "%"]
                                  }), (0, vI.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,xX.f)(II.minColor)}, ${(0,xX.f)(AI)})`
                                    }
                                  }), (0, vI.jsx)("input", {
                                    type: "color",
                                    value: (0, xX.f)(II.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*II.timeFraction)}%`,
                                    onChange: eI => {
                                      XI(LI, {
                                        ...II,
                                        minColor: [...(0, xX.d)(eI.target.value), II.minColor[3]]
                                      })
                                    }
                                  }), (0, vI.jsx)("input", {
                                    type: "color",
                                    value: (0, xX.f)(AI),
                                    "aria-label": `Maximum colour at ${Math.round(100*II.timeFraction)}%`,
                                    onChange: eI => {
                                      XI(LI, {
                                        ...II,
                                        maxColor: [...(0, xX.d)(eI.target.value), AI[3]]
                                      })
                                    }
                                  })]
                                }, LI)
                              }))]
                            })
                          }
                          const qX = [-.5, -.5, -.5],
                            tX = [.5, .5, .5],
                            gX = [0, 1, 2, 3, 4, 5, 6, 7].map((II => [1 & II ? tX[0] : qX[0], 2 & II ? tX[1] : qX[1], 4 & II ? tX[2] : qX[2]]));class PX {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(II, LI, eI, AI) {
                              const XI = Math.round(31 * LI),
                                aI = Math.round(31 * eI),
                                KI = Math.round(31 * AI),
                                SI = `${XI}|${aI}|${KI}`;
                              let fI = this.tints.get(II);
                              (!fI || fI.size > 2e3) && (fI = new Map, this.tints.set(II, fI));
                              let GI = fI.get(SI);
                              if (GI) return GI;
                              GI = document.createElement("canvas"), GI.width = II.naturalWidth || 16, GI.height = II.naturalHeight || 16;
                              const uI = GI.getContext("2d");
                              return uI ? (uI.imageSmoothingEnabled = !1, uI.drawImage(II, 0, 0, GI.width, GI.height), uI.globalCompositeOperation = "multiply", uI.fillStyle = `rgb(${XI/31*255}, ${aI/31*255}, ${KI/31*255})`, uI.fillRect(0, 0, GI.width, GI.height), uI.globalCompositeOperation = "destination-in", uI.drawImage(II, 0, 0, GI.width, GI.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), fI.set(SI, GI), GI
                            }
                          }

                          function bX(II) {
                            let {
                              opts: LI,
                              textureUrl: eI,
                              burst: XI,
                              paused: aI
                            } = II;
                            const KI = (0, AI.useRef)(null),
                              SI = (0, AI.useRef)(LI);
                            SI.current = LI;
                            const fI = (0, AI.useRef)(aI);
                            fI.current = aI;
                            const GI = (0, AI.useRef)(null),
                              uI = (0, AI.useRef)(null),
                              yI = (0, AI.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(II) {
                                let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const eI = [-.5, -.5, -.5],
                                  AI = [.5, .5, .5];
                                let XI = .5;
                                for (let aI = 0; aI < 40; aI++) {
                                  const aI = NA(II, eI, AI, LI),
                                    KI = Math.max(aI.life / 30, .001);
                                  for (; QA(aI, II.gravity, KI);) XI = Math.max(XI, Math.hypot(aI.pos[0], aI.pos[1], aI.pos[2]) + aI.size / 2)
                                }
                                return XI
                              }(LI)))), [LI]),
                              TI = (0, AI.useRef)(yI);
                            return TI.current = yI, (0, AI.useEffect)((() => {
                              if (GI.current = null, !eI) return;
                              const II = new Image;
                              let LI = !1;
                              return II.onload = () => {
                                LI || (GI.current = II)
                              }, II.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${eI}`)
                              }, II.src = eI, () => {
                                LI = !0
                              }
                            }), [eI]), (0, AI.useEffect)((() => {
                              var II;
                              null === (II = uI.current) || void 0 === II || II.call(uI)
                            }), [LI, XI]), (0, AI.useEffect)((() => {
                              const II = KI.current,
                                LI = null === II || void 0 === II ? void 0 : II.getContext("2d");
                              if (!II || !LI) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const eI = new PX;
                              let AI = [],
                                XI = 0,
                                aI = -.7,
                                yI = TI.current,
                                HI = performance.now(),
                                vI = 0,
                                cI = !0,
                                JI = null;
                              const BI = () => {
                                const II = SI.current,
                                  LI = Math.min(400, Math.max(0, Math.ceil(II.manualEmitCount)));
                                AI = [];
                                for (let eI = 0; eI < LI; eI++) AI.push(NA(II, qX, tX, Math.random));
                                XI = 0
                              };
                              uI.current = BI, BI();
                              const hI = KI => {
                                vI = requestAnimationFrame(hI);
                                const uI = Math.min(.05, (KI - HI) / 1e3);
                                if (HI = KI, !cI) return;
                                const pI = window.devicePixelRatio || 1,
                                  zI = Math.round(II.clientWidth * pI),
                                  dI = Math.round(II.clientHeight * pI);
                                if (0 === zI || 0 === dI) return;
                                II.width === zI && II.height === dI || (II.width = zI, II.height = dI);
                                const CI = SI.current;
                                null === JI && (aI += .18 * uI), yI += (TI.current - yI) * Math.min(1, 4 * uI);
                                const wI = .6 * uI;
                                AI = AI.filter((II => QA(II, CI.gravity, wI))), 0 !== AI.length || fI.current || (XI += uI, XI > .6 && BI());
                                const mI = function(II, LI, eI, AI) {
                                  const XI = 3.2 * AI,
                                    aI = .44 * Math.min(II, LI) * XI / AI,
                                    KI = Math.cos(eI),
                                    SI = Math.sin(eI),
                                    fI = Math.cos(.42),
                                    GI = Math.sin(.42);
                                  return (eI, AI, uI) => {
                                    const yI = eI * SI + uI * KI,
                                      TI = XI - (AI * GI + yI * fI);
                                    if (TI < .05) return null;
                                    const HI = aI / TI;
                                    return {
                                      x: II / 2 + (eI * KI - uI * SI) * HI,
                                      y: LI / 2 - (AI * fI - yI * GI) * HI,
                                      scale: HI,
                                      depth: TI
                                    }
                                  }
                                }(zI, dI, aI, yI);
                                ! function(II, LI, eI, AI, XI) {
                                  const aI = II.createLinearGradient(0, 0, 0, eI);
                                  aI.addColorStop(0, "#23262d"), aI.addColorStop(1, "#16181c"), II.globalCompositeOperation = "source-over", II.globalAlpha = 1, II.fillStyle = aI, II.fillRect(0, 0, LI, eI);
                                  const KI = (LI, eI) => {
                                      const XI = AI(LI[0], LI[1], LI[2]),
                                        aI = AI(eI[0], eI[1], eI[2]);
                                      XI && aI && (II.beginPath(), II.moveTo(XI.x, XI.y), II.lineTo(aI.x, aI.y), II.stroke())
                                    },
                                    SI = Math.ceil(XI) + 1,
                                    fI = qX[1];
                                  II.lineWidth = 1, II.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let GI = -SI; GI <= SI; GI++) KI([GI + .5, fI, .5 - SI], [GI + .5, fI, SI + .5]), KI([.5 - SI, fI, GI + .5], [SI + .5, fI, GI + .5]);
                                  II.strokeStyle = "rgba(255, 255, 255, 0.28)", II.setLineDash([4, 4]);
                                  for (const GI of gX)
                                    for (const II of gX) {
                                      const LI = [0, 1, 2].filter((LI => GI[LI] !== II[LI]));
                                      1 === LI.length && GI[LI[0]] < II[LI[0]] && KI(GI, II)
                                    }
                                  II.setLineDash([])
                                }(LI, zI, dI, mI, yI);
                                const UI = GI.current,
                                  sI = AI.map((II => ({
                                    particle: II,
                                    at: mI(II.pos[0], II.pos[1], II.pos[2])
                                  }))).filter((II => null !== II.at)).sort(((II, LI) => LI.at.depth - II.at.depth));
                                LI.imageSmoothingEnabled = !1;
                                for (const II of function(II) {
                                    switch (II) {
                                      case WA.d.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case WA.d.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case WA.d.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case WA.d.MultiplyAdd:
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
                                  }(CI.blendMode)) {
                                  LI.globalCompositeOperation = II.operation;
                                  for (const {
                                      particle: AI,
                                      at: XI
                                    }
                                    of sI) {
                                    const [aI, KI, SI, fI] = jA(AI), GI = Math.max(1, AI.size * XI.scale);
                                    LI.globalAlpha = II.usesAlpha ? Math.min(1, Math.max(0, fI)) : 1, UI ? LI.drawImage(eI.get(UI, aI, KI, SI), XI.x - GI / 2, XI.y - GI / 2, GI, GI) : (LI.fillStyle = `rgb(${255*aI}, ${255*KI}, ${255*SI})`, LI.fillRect(XI.x - GI / 2, XI.y - GI / 2, GI, GI))
                                  }
                                }
                                LI.globalCompositeOperation = "source-over", LI.globalAlpha = 1
                              };
                              vI = requestAnimationFrame(hI);
                              const pI = new IntersectionObserver((II => {
                                let [LI] = II;
                                cI = LI.isIntersecting
                              }));
                              pI.observe(II);
                              const zI = LI => {
                                  JI = LI.clientX, II.setPointerCapture(LI.pointerId)
                                },
                                dI = II => {
                                  null !== JI && (aI += .01 * (II.clientX - JI), JI = II.clientX)
                                },
                                CI = () => {
                                  JI = null
                                };
                              return II.addEventListener("pointerdown", zI), II.addEventListener("pointermove", dI), II.addEventListener("pointerup", CI), II.addEventListener("pointercancel", CI), () => {
                                cancelAnimationFrame(vI), pI.disconnect(), uI.current = null, II.removeEventListener("pointerdown", zI), II.removeEventListener("pointermove", dI), II.removeEventListener("pointerup", CI), II.removeEventListener("pointercancel", CI)
                              }
                            }), []), (0, vI.jsx)("canvas", {
                              ref: KI,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${LI.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const kX = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            oX = [{
                              mode: WA.d.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: WA.d.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: WA.d.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: WA.d.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: WA.d.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Ia = (0, AI.forwardRef)((function(II, LI) {
                              var eI, XI;
                              let {
                                textures: KI
                              } = II;
                              const SI = (0, SX.b)(),
                                fI = (0, AI.useRef)(null),
                                [GI, uI] = (0, AI.useState)(lA),
                                [yI, TI] = (0, AI.useState)("example"),
                                [HI, cI] = (0, AI.useState)(0),
                                [BI, hI] = (0, AI.useState)(!1),
                                zI = II => {
                                  const LI = "example" === II ? lA : FA(II);
                                  LI && (uI(LI), TI(II))
                                };
                              (0, AI.useImperativeHandle)(LI, (() => ({
                                preview: II => {
                                  var LI;
                                  zI(II), null === (LI = fI.current) || void 0 === LI || LI.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const dI = II => {
                                  uI({
                                    ...GI,
                                    ...II
                                  }), TI(null)
                                },
                                CI = function(II, LI) {
                                  if (null !== LI) return `${xA}    presetId: "${LI}",\n${YA}\n})`;
                                  const eI = II.velocityGradients.map((II => `        {\n            timeFraction: ${iA(II.timeFraction)},\n            factor: ${iA(II.factor)},\n            factor2: ${iA(II.factor2)},\n        },`)),
                                    AI = [`    dir1: ${VA(II.dir1)},`, `    dir2: ${VA(II.dir2)},`, YA, `    texture: "${II.texture}",`, `    minLifeTime: ${iA(II.minLifeTime)},`, `    maxLifeTime: ${iA(II.maxLifeTime)},`, `    minEmitPower: ${iA(II.minEmitPower)},`, `    maxEmitPower: ${iA(II.maxEmitPower)},`, `    minSize: ${iA(II.minSize)},`, `    maxSize: ${iA(II.maxSize)},`, `    manualEmitCount: ${iA(II.manualEmitCount)},`, `    gravity: ${VA(II.gravity)},`, `    colorGradients: ${EA(II.colorGradients,"    ")},`, `    velocityGradients: ${eI.length>0?`[\n${eI.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${iA(II.blendMode)},`];
                                  return void 0 !== II.hideDist && AI.push(`    hideDist: ${iA(II.hideDist)},`), `${xA}${AI.join("\n")}\n})`
                                }(GI, null === yI || "example" === yI ? null : yI),
                                wI = KI.includes(GI.texture) ? KI : [...KI, GI.texture];
                              return (0, vI.jsxs)("section", {
                                ref: fI,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, vI.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, vI.jsxs)("div", {
                                    children: [(0, vI.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, vI.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, vI.jsx)(pI, {
                                    text: CI,
                                    label: "Copy code"
                                  })]
                                }), (0, vI.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, vI.jsx)("button", {
                                    type: "button",
                                    className: aI()("DocsVariantChip", {
                                      Active: "example" === yI
                                    }),
                                    onClick: () => {
                                      zI("example")
                                    },
                                    children: "Example"
                                  }), kX.filter((II => null !== FA(II))).map((II => (0, vI.jsx)("button", {
                                    type: "button",
                                    className: aI()("DocsVariantChip", {
                                      Active: yI === II
                                    }),
                                    onClick: () => {
                                      zI(II)
                                    },
                                    children: II
                                  }, II))), (0, vI.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== yI && void 0 !== yI ? yI : "custom",
                                    "aria-label": "Preset",
                                    onChange: II => {
                                      zI(II.target.value)
                                    },
                                    children: [(0, vI.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === yI && (0, vI.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), sA.b.map((II => (0, vI.jsx)("option", {
                                      value: II,
                                      children: II
                                    }, II)))]
                                  })]
                                }), (0, vI.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, vI.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, vI.jsx)(bX, {
                                      opts: GI,
                                      textureUrl: null !== (eI = null === SI || void 0 === SI ? void 0 : SI.getParticleTextureUrl(GI.texture)) && void 0 !== eI ? eI : null,
                                      burst: HI,
                                      paused: BI
                                    }), (0, vI.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, vI.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          cI(HI + 1)
                                        },
                                        children: [(0, vI.jsx)(JI, {
                                          name: "replay"
                                        }), (0, vI.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, vI.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": BI,
                                        onClick: () => {
                                          hI(!BI)
                                        },
                                        children: [(0, vI.jsx)(JI, {
                                          name: BI ? "play" : "pause"
                                        }), (0, vI.jsx)("span", {
                                          children: BI ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, vI.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, vI.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, vI.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, vI.jsx)("span", {
                                          children: "Texture"
                                        }), (0, vI.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: GI.texture
                                        })]
                                      }), (0, vI.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: wI.map((II => {
                                          var LI;
                                          const eI = null !== (LI = null === SI || void 0 === SI ? void 0 : SI.getParticleTextureUrl(II)) && void 0 !== LI ? LI : null;
                                          return (0, vI.jsx)("button", {
                                            type: "button",
                                            className: aI()("DocsParticleTexture", {
                                              Active: GI.texture === II
                                            }),
                                            title: II,
                                            "aria-label": II,
                                            "aria-pressed": GI.texture === II,
                                            onClick: () => {
                                              dI({
                                                texture: II
                                              })
                                            },
                                            children: eI ? (0, vI.jsx)("img", {
                                              src: eI,
                                              alt: ""
                                            }) : (0, vI.jsx)(JI, {
                                              name: "image"
                                            })
                                          }, II)
                                        }))
                                      })]
                                    }), (0, vI.jsx)(rX, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: GI.manualEmitCount,
                                      onChange: II => {
                                        dI({
                                          manualEmitCount: II
                                        })
                                      }
                                    }), (0, vI.jsx)(YX, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: GI.minLifeTime,
                                      high: GI.maxLifeTime,
                                      onChange: (II, LI) => {
                                        dI({
                                          minLifeTime: II,
                                          maxLifeTime: LI
                                        })
                                      }
                                    }), (0, vI.jsx)(YX, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: GI.minEmitPower,
                                      high: GI.maxEmitPower,
                                      onChange: (II, LI) => {
                                        dI({
                                          minEmitPower: II,
                                          maxEmitPower: LI
                                        })
                                      }
                                    }), (0, vI.jsx)(YX, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: GI.minSize,
                                      high: GI.maxSize,
                                      onChange: (II, LI) => {
                                        dI({
                                          minSize: II,
                                          maxSize: LI
                                        })
                                      }
                                    }), (0, vI.jsx)(rX, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (XI = GI.gravity[1]) && void 0 !== XI ? XI : 0,
                                      onChange: II => {
                                        var LI, eI;
                                        dI({
                                          gravity: [null !== (LI = GI.gravity[0]) && void 0 !== LI ? LI : 0, II, null !== (eI = GI.gravity[2]) && void 0 !== eI ? eI : 0]
                                        })
                                      }
                                    }), (0, vI.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, vI.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, vI.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, vI.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: GI.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: II => {
                                          dI({
                                            blendMode: Number(II.target.value)
                                          })
                                        },
                                        children: oX.map((II => {
                                          let {
                                            mode: LI,
                                            label: eI
                                          } = II;
                                          return (0, vI.jsx)("option", {
                                            value: LI,
                                            children: eI
                                          }, LI)
                                        }))
                                      })]
                                    }), (0, vI.jsx)(RX, {
                                      opts: GI,
                                      onChange: II => {
                                        dI({
                                          colorGradients: II
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, vI.jsx)(nI, {
                                  code: CI,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var La = eI(7716),
                            ea = eI(2492);

                          function Aa(II, LI) {
                            return II ? La.e.includes(LI) ? II.getIngameIconUrl(LI) : II.getItemIconUrl(LI) : null
                          }

                          function Xa(II) {
                            var LI, eI, AI;
                            let {
                              part: XI,
                              assets: KI
                            } = II;
                            const SI = Aa(KI, XI.icon),
                              fI = null !== (LI = null === (eI = XI.style) || void 0 === eI ? void 0 : eI.fontSize) && void 0 !== LI ? LI : "1.8em",
                              GI = (0, se.Hc)(XI.style);
                            return (0, vI.jsxs)("span", {
                              className: aI()("DocsBloxdTextIcon", {
                                Missing: !SI
                              }),
                              style: {
                                width: fI,
                                height: fI,
                                opacity: null === (AI = XI.style) || void 0 === AI ? void 0 : AI.opacity
                              },
                              title: SI ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [SI && GI && (0, vI.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: GI,
                                  maskImage: `url("${SI}")`,
                                  WebkitMaskImage: `url("${SI}")`
                                }
                              }), SI ? (0, vI.jsx)("img", {
                                src: SI,
                                alt: "",
                                className: aI()({
                                  Tinted: GI
                                })
                              }) : (0, vI.jsx)(JI, {
                                name: "image"
                              })]
                            })
                          }

                          function aa(II) {
                            let {
                              parts: LI,
                              className: eI
                            } = II;
                            const AI = (0, SX.b)(),
                              XI = [];
                            let KI = [];
                            const SI = II => {
                              KI.length > 0 && (XI.push((0, vI.jsx)(ea.b, {
                                text: KI
                              }, `run-${II}`)), KI = [])
                            };
                            return LI.forEach(((II, LI) => {
                              "icon" !== De(II) || Fe(II.icon) ? KI.push(II) : (SI(LI), XI.push((0, vI.jsx)(Xa, {
                                part: II,
                                assets: AI
                              }, `icon-${LI}`)))
                            })), SI(LI.length), (0, vI.jsx)("div", {
                              className: aI()("DocsStyledTextPreview", eI),
                              children: XI
                            })
                          }
                          const Ka = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Sa = null;

                          function fa(II) {
                            if (Sa ??= document.createElement("canvas").getContext("2d"), !Sa) return "#000000";
                            Sa.fillStyle = "#000000", Sa.fillStyle = II;
                            const LI = Sa.fillStyle;
                            return LI.startsWith("#") ? LI : "#000000"
                          }

                          function Ga(II) {
                            let {
                              value: LI,
                              label: eI,
                              onChange: AI
                            } = II;
                            return (0, vI.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, vI.jsx)("input", {
                                type: "color",
                                value: fa(LI),
                                "aria-label": `${eI} picker`,
                                onChange: II => {
                                  AI(II.target.value)
                                }
                              }), (0, vI.jsx)("input", {
                                type: "text",
                                value: LI,
                                placeholder: "#ffb914 or gold",
                                "aria-label": eI,
                                spellCheck: !1,
                                onChange: II => {
                                  AI(II.target.value)
                                }
                              })]
                            })
                          }

                          function ua(II) {
                            let {
                              value: LI,
                              fontAwesomeIcons: eI,
                              onChange: XI
                            } = II;
                            const KI = (0, SX.b)(),
                              [SI, fI] = (0, AI.useState)(Fe(LI) ? "fontAwesome" : "bloxd"),
                              [GI, uI] = (0, AI.useState)(""),
                              yI = GI.trim().toLowerCase(),
                              TI = "bloxd" === SI ? La.e : eI,
                              HI = yI ? TI.filter((II => II.toLowerCase().includes(yI))) : TI;
                            return (0, vI.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, vI.jsx)("input", {
                                type: "text",
                                value: LI,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: II => {
                                  XI(II.target.value)
                                }
                              }), (0, vI.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, vI.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((II => (0, vI.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": SI === II,
                                    className: aI()("DocsVariantChip", {
                                      Active: SI === II
                                    }),
                                    onClick: () => {
                                      fI(II)
                                    },
                                    children: "bloxd" === II ? `Bloxd icons (${La.e.length})` : `Font Awesome (${eI.length})`
                                  }, II))), (0, vI.jsx)("input", {
                                    type: "search",
                                    value: GI,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: II => {
                                      uI(II.target.value)
                                    }
                                  })
                                ]
                              }), (0, vI.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [HI.map((II => {
                                  const eI = "bloxd" === SI ? Aa(KI, II) : null;
                                  return (0, vI.jsx)("button", {
                                    type: "button",
                                    title: II,
                                    "aria-label": II,
                                    "aria-pressed": II === LI,
                                    className: aI()("DocsIconPickerOption", {
                                      Active: II === LI
                                    }),
                                    onClick: () => {
                                      XI(II)
                                    },
                                    children: "fontAwesome" === SI ? (0, vI.jsx)(uA.d, {
                                      name: II
                                    }) : eI ? (0, vI.jsx)("img", {
                                      src: eI,
                                      alt: ""
                                    }) : (0, vI.jsx)(JI, {
                                      name: "image"
                                    })
                                  }, II)
                                })), 0 === HI.length && (0, vI.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", GI, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function ya(II) {
                            let {
                              property: LI,
                              value: eI,
                              fontAwesomeIcons: AI,
                              onChange: XI
                            } = II;
                            const {
                              field: aI,
                              label: KI
                            } = LI, SI = II => "" !== II || LI.isRequired ? II : void 0;
                            switch (aI.kind) {
                              case "text":
                                return aI.multiline ? (0, vI.jsx)("textarea", {
                                  value: String(null !== eI && void 0 !== eI ? eI : ""),
                                  rows: 2,
                                  "aria-label": KI,
                                  onChange: II => {
                                    XI(II.target.value)
                                  }
                                }) : (0, vI.jsx)("input", {
                                  type: "text",
                                  value: String(null !== eI && void 0 !== eI ? eI : ""),
                                  "aria-label": KI,
                                  onChange: II => {
                                    XI(SI(II.target.value))
                                  }
                                });
                              case "size":
                                return (0, vI.jsx)("input", {
                                  type: "text",
                                  value: String(null !== eI && void 0 !== eI ? eI : ""),
                                  placeholder: LI.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": KI,
                                  spellCheck: !1,
                                  onChange: II => {
                                    XI(SI(II.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, vI.jsx)(Ga, {
                                  value: String(null !== eI && void 0 !== eI ? eI : ""),
                                  label: KI,
                                  onChange: II => {
                                    XI(SI(II))
                                  }
                                });
                              case "colours": {
                                const II = Array.isArray(eI) ? eI : [],
                                  LI = II => {
                                    XI(II.length > 0 ? II : void 0)
                                  };
                                return (0, vI.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [II.map(((eI, AI) => (0, vI.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, vI.jsx)(Ga, {
                                      value: eI,
                                      label: `${KI} ${AI+1}`,
                                      onChange: eI => {
                                        LI(II.map(((II, LI) => LI === AI ? eI : II)))
                                      }
                                    }), (0, vI.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${AI+1}`,
                                      onClick: () => {
                                        LI(II.filter(((II, LI) => LI !== AI)))
                                      },
                                      children: (0, vI.jsx)(JI, {
                                        name: "cross"
                                      })
                                    })]
                                  }, AI))), (0, vI.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var eI;
                                      LI([...II, null !== (eI = II.at(-1)) && void 0 !== eI ? eI : "#ffffff"])
                                    },
                                    children: [(0, vI.jsx)(JI, {
                                      name: "plus"
                                    }), 0 === II.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var fI;
                                const II = "number" === typeof eI ? eI : Number(null !== (fI = LI.defaultText) && void 0 !== fI ? fI : 0);
                                return (0, vI.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, vI.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: II,
                                    "aria-label": KI,
                                    onChange: II => {
                                      XI(Number(II.target.value))
                                    }
                                  }), (0, vI.jsx)("output", {
                                    children: II.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, vI.jsxs)("select", {
                                  value: String(null !== eI && void 0 !== eI ? eI : ""),
                                  "aria-label": KI,
                                  onChange: II => {
                                    XI(SI(II.target.value))
                                  },
                                  children: [!LI.isRequired && (0, vI.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", LI.defaultText, ")"]
                                  }), aI.options.map((II => (0, vI.jsx)("option", {
                                    value: II,
                                    children: II
                                  }, II)))]
                                });
                              case "icon":
                                return (0, vI.jsx)(ua, {
                                  value: String(null !== eI && void 0 !== eI ? eI : ""),
                                  fontAwesomeIcons: AI,
                                  onChange: XI
                                })
                            }
                          }

                          function Ta(II) {
                            let LI;
                            try {
                              LI = JSON.parse(II)
                            } catch (eI) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${eI.message}`
                              }
                            }
                            return Re(LI) ? {
                              part: LI,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Ha(II) {
                            let {
                              parts: LI,
                              index: eI,
                              fontAwesomeIcons: XI,
                              onChange: aI,
                              bD: KI,
                              onClose: SI
                            } = II;
                            const fI = (0, AI.useContext)(Xe),
                              uI = (0, AI.useRef)(null),
                              yI = LI[eI],
                              TI = De(yI),
                              [HI, cI] = (0, AI.useState)((() => JSON.stringify(yI, null, 2))),
                              BI = (0, AI.useMemo)((() => "other" === TI ? Ta(HI).error : null), [TI, HI]);
                            (0, AI.useEffect)((() => {
                              var II;
                              null === (II = uI.current) || void 0 === II || II.focus()
                            }), []);
                            const hI = (0, vI.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: II => {
                                II.target === II.currentTarget && SI()
                              },
                              children: (0, vI.jsxs)("div", {
                                ref: uI,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${eI+1}: ${le[TI]}`,
                                tabIndex: -1,
                                onKeyDown: II => {
                                  "Escape" === II.key ? (II.stopPropagation(), SI()) : "Tab" === II.key && uI.current && function(II, LI) {
                                    const eI = Array.from(II.querySelectorAll(Le.b)),
                                      AI = eI[0],
                                      XI = eI.at(-1);
                                    if (!AI || !XI) return;
                                    const aI = document.activeElement;
                                    !LI.shiftKey || aI !== AI && aI !== II ? LI.shiftKey || aI !== XI || (LI.preventDefault(), AI.focus()) : (LI.preventDefault(), XI.focus())
                                  }(uI.current, II)
                                },
                                children: [(0, vI.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, vI.jsxs)("div", {
                                    children: [(0, vI.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", eI + 1]
                                    }), (0, vI.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: le[TI]
                                    })]
                                  }), (0, vI.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: SI,
                                    children: (0, vI.jsx)(JI, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, vI.jsx)(aa, {
                                  parts: LI,
                                  className: "DocsTextDialogPreview"
                                }), (0, vI.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === TI ? (0, vI.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, vI.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, vI.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: HI,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: II => {
                                        cI(II.target.value);
                                        const LI = Ta(II.target.value);
                                        null !== LI.part && aI(LI.part)
                                      }
                                    }), BI && (0, vI.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: BI
                                    })]
                                  }) : Me[TI].map((II => {
                                    const LI = Ze(yI, II.path),
                                      eI = II.isRequired ? JSON.stringify(Qe(yI, II.path)) === JSON.stringify(yI) : void 0 === LI;
                                    return (0, vI.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, vI.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, vI.jsx)("span", {
                                          children: II.label
                                        }), (0, vI.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: eI,
                                          "aria-label": `Reset ${II.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            aI(Qe(yI, II.path))
                                          },
                                          children: [(0, vI.jsx)(JI, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, vI.jsx)(ya, {
                                        property: II,
                                        value: LI,
                                        fontAwesomeIcons: XI,
                                        onChange: LI => {
                                          aI(je(yI, II.path, LI))
                                        }
                                      }), !II.isRequired && (0, vI.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", II.defaultText]
                                      })]
                                    }, II.path.join("."))
                                  }))
                                }), (0, vI.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, vI.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: KI,
                                    children: [(0, vI.jsx)(JI, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, vI.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: SI,
                                    children: "Done"
                                  })]
                                }), (0, vI.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Ka.map((II => (0, vI.jsx)("option", {
                                    value: II
                                  }, II)))
                                })]
                              })
                            });
                            return fI ? (0, GI.createPortal)(hI, fI) : hI
                          }
                          const va = [{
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
                            ca = Object.keys(ne);

                          function Ja(II) {
                            let {
                              fontAwesomeIcons: LI
                            } = II;
                            const [eI, XI] = (0, AI.useState)(va[0].parts), [KI, SI] = (0, AI.useState)((() => xe(va[0].parts))), [fI, GI] = (0, AI.useState)(null), [uI, yI] = (0, AI.useState)(!1), [TI, HI] = (0, AI.useState)(null), [cI, BI] = (0, AI.useState)(!1), [hI, pI] = (0, AI.useState)(null), zI = (0, AI.useRef)(null), dI = xe(eI);
                            (0, AI.useLayoutEffect)((() => {
                              var II;
                              if (!hI) return;
                              const LI = II => {
                                  var LI;
                                  return null === (LI = zI.current) || void 0 === LI ? void 0 : LI.querySelector(`[data-focus-key="${II}"]`)
                                },
                                eI = LI(hI.key);
                              null === (II = eI && !eI.disabled ? eI : LI(hI.fallback)) || void 0 === II || II.focus(), pI(null)
                            }), [hI]);
                            const CI = II => {
                                XI(II), SI(xe(II)), GI(null)
                              },
                              wI = II => {
                                CI(eI.filter(((LI, eI) => eI !== II))), pI({
                                  key: `edit-${Math.min(II,eI.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              mI = (II, LI) => {
                                const AI = [...eI],
                                  [XI] = AI.splice(II, 1);
                                AI.splice(II + LI, 0, XI), CI(AI);
                                pI({
                                  key: `${LI<0?"up":"down"}-${II+LI}`,
                                  fallback: `edit-${II+LI}`
                                })
                              };
                            return (0, vI.jsxs)("section", {
                              ref: zI,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, vI.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, vI.jsxs)("div", {
                                  children: [(0, vI.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, vI.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, vI.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: va.map((II => (0, vI.jsx)("button", {
                                  type: "button",
                                  className: aI()("DocsVariantChip", {
                                    Active: dI === xe(II.parts)
                                  }),
                                  onClick: () => {
                                    CI(II.parts)
                                  },
                                  children: II.label
                                }, II.label)))
                              }), (0, vI.jsx)(aa, {
                                parts: eI,
                                className: "DocsTextEditorPreview"
                              }), (0, vI.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, vI.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, vI.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, vI.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [eI.map(((II, LI) => {
                                      const AI = De(II);
                                      return (0, vI.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, vI.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${LI}`,
                                          "aria-label": `Edit part ${LI+1}, ${le[AI]}`,
                                          onClick: () => {
                                            HI(LI)
                                          },
                                          children: [(0, vI.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: le[AI]
                                          }), (0, vI.jsx)(aa, {
                                            parts: [II],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== AI && (0, vI.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: ie(II)
                                          })]
                                        }), (0, vI.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, vI.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${LI+1} up`,
                                            "data-focus-key": `up-${LI}`,
                                            disabled: 0 === LI,
                                            onClick: () => {
                                              mI(LI, -1)
                                            },
                                            children: (0, vI.jsx)(JI, {
                                              name: "chevron-up"
                                            })
                                          }), (0, vI.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${LI+1} down`,
                                            "data-focus-key": `down-${LI}`,
                                            disabled: LI === eI.length - 1,
                                            onClick: () => {
                                              mI(LI, 1)
                                            },
                                            children: (0, vI.jsx)(JI, {
                                              name: "chevron-down"
                                            })
                                          }), (0, vI.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${LI+1}`,
                                            onClick: () => {
                                              wI(LI)
                                            },
                                            children: (0, vI.jsx)(JI, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, LI)
                                    })), 0 === eI.length && (0, vI.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, vI.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: II => {
                                      "Escape" === II.key && cI && (II.stopPropagation(), BI(!1), pI({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, vI.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": cI,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        BI(!cI)
                                      },
                                      children: [(0, vI.jsx)(JI, {
                                        name: "plus"
                                      }), "Add a part", (0, vI.jsx)(JI, {
                                        name: cI ? "chevron-up" : "chevron-down"
                                      })]
                                    }), cI && (0, vI.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: ca.map((II => (0, vI.jsx)("li", {
                                        children: (0, vI.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (II => {
                                              CI([...eI, ne[II]]), BI(!1), HI(eI.length)
                                            })(II)
                                          },
                                          children: le[II]
                                        })
                                      }, II)))
                                    })]
                                  })]
                                }), (0, vI.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, vI.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, vI.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": uI,
                                      onClick: () => {
                                        yI(!uI)
                                      },
                                      children: [(0, vI.jsx)(JI, {
                                        name: uI ? "check" : "pencil"
                                      }), uI ? "Done" : "Edit"]
                                    })]
                                  }), uI ? (0, vI.jsxs)(vI.Fragment, {
                                    children: [(0, vI.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: KI,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: II => {
                                        SI(II.target.value);
                                        const LI = qe(II.target.value);
                                        GI(LI.error), LI.parts && XI(LI.parts)
                                      }
                                    }), fI && (0, vI.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: fI
                                    })]
                                  }) : (0, vI.jsx)(nI, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${dI})`
                                  })]
                                })]
                              }), null !== TI && TI < eI.length && (0, vI.jsx)(Ha, {
                                parts: eI,
                                index: TI,
                                fontAwesomeIcons: LI,
                                onChange: II => {
                                  ((II, LI) => {
                                    CI(eI.map(((eI, AI) => AI === II ? LI : eI)))
                                  })(TI, II)
                                },
                                bD: () => {
                                  wI(TI), HI(null)
                                },
                                onClose: () => {
                                  HI(null), pI({
                                    key: `edit-${TI}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Ba = eI(7730),
                            ha = eI(7719),
                            pa = eI(7726),
                            za = eI(7732),
                            da = eI(6636);
                          const Ca = 40,
                            wa = 800,
                            ma = 150,
                            Ua = 8e3,
                            sa = 2e3;

                          function Wa(II, LI) {
                            return 12 * Math.log2(LI / II)
                          }

                          function Fa(II, LI) {
                            return Math.round(II * 2 ** (LI / 12) * 10) / 10
                          }

                          function la(II) {
                            return `${II} ms`
                          }

                          function na(II) {
                            return `${II} st`
                          }
                          const Da = [{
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

                          function Oa(II) {
                            let {
                              synth: LI,
                              onChange: eI
                            } = II;
                            const AI = (0, Ba.n)(LI);
                            return (0, vI.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, vI.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, vI.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, vI.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, vI.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, vI.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, vI.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Ba.h.map((II => (0, vI.jsx)("button", {
                                      type: "button",
                                      className: aI()("DocsVariantChip", {
                                        Active: LI.waveform === II
                                      }),
                                      "aria-pressed": LI.waveform === II,
                                      onClick: () => {
                                        eI({
                                          waveform: II
                                        })
                                      },
                                      children: II
                                    }, II)))
                                  })]
                                }), (0, vI.jsx)(rX, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Wa(Ca, wa),
                                  step: .1,
                                  value: Wa(Ca, LI.pitchHz),
                                  format: () => `${LI.pitchHz} Hz`,
                                  onChange: II => {
                                    eI({
                                      pitchHz: Fa(Ca, II)
                                    })
                                  }
                                }), (0, vI.jsx)(rX, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: LI.syllableMs,
                                  format: la,
                                  onChange: II => {
                                    eI({
                                      syllableMs: II
                                    })
                                  }
                                }), (0, vI.jsx)(rX, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: LI.volume,
                                  onChange: II => {
                                    eI({
                                      volume: II
                                    })
                                  }
                                })]
                              }), (0, vI.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, vI.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, vI.jsx)(rX, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: LI.durationMs,
                                  format: la,
                                  onChange: II => {
                                    eI({
                                      durationMs: II
                                    })
                                  }
                                }), (0, vI.jsx)(rX, {
                                  label: "Fade in",
                                  min: 0,
                                  max: AI.durationMs,
                                  step: 1,
                                  value: AI.attackMs,
                                  format: la,
                                  onChange: II => {
                                    eI({
                                      attackMs: II
                                    })
                                  }
                                }), (0, vI.jsx)(rX, {
                                  label: "Fade out",
                                  min: 0,
                                  max: AI.durationMs - AI.attackMs,
                                  step: 1,
                                  value: AI.releaseMs,
                                  format: la,
                                  onChange: II => {
                                    eI({
                                      releaseMs: II
                                    })
                                  }
                                }), (0, vI.jsx)(rX, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: LI.glideSemitones,
                                  format: na,
                                  onChange: II => {
                                    eI({
                                      glideSemitones: II
                                    })
                                  }
                                }), (0, vI.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, vI.jsx)(da.e, {
                                    checked: null !== LI.lowpassHz,
                                    onChange: II => {
                                      eI({
                                        lowpassHz: II.target.checked ? sa : null
                                      })
                                    }
                                  }), (0, vI.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== LI.lowpassHz && (0, vI.jsx)(rX, {
                                  label: "Filter",
                                  min: 0,
                                  max: Wa(ma, Ua),
                                  step: .1,
                                  value: Wa(ma, LI.lowpassHz),
                                  format: () => `${LI.lowpassHz} Hz`,
                                  onChange: II => {
                                    eI({
                                      lowpassHz: Fa(ma, II)
                                    })
                                  }
                                })]
                              }), (0, vI.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, vI.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Da.map((II => {
                                  let {
                                    key: AI,
                                    label: XI,
                                    max: aI
                                  } = II;
                                  return (0, vI.jsx)(rX, {
                                    label: XI,
                                    min: 0,
                                    max: aI,
                                    step: .1,
                                    value: LI.intonation[AI],
                                    format: na,
                                    onChange: II => {
                                      eI({
                                        intonation: {
                                          ...LI.intonation,
                                          [AI]: II
                                        }
                                      })
                                    }
                                  }, AI)
                                }))]
                              })]
                            })
                          }
                          const Ma = Object.keys(Ba.j),
                            Na = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function Za(II) {
                            var LI;
                            const eI = JSON.stringify((0, Ba.n)(II));
                            return null !== (LI = Ma.find((II => JSON.stringify((0, Ba.n)(Ba.j[II])) === eI))) && void 0 !== LI ? LI : null
                          }

                          function ja(II) {
                            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof II || null === II) return JSON.stringify(II);
                            return `{\n${Object.entries(II).map((II=>{let[eI,AI]=II;return`${LI}    ${eI}: ${ja(AI,`${LI}    `)},`})).join("\n")}\n${LI}}`
                          }

                          function Qa(II, LI, eI) {
                            const AI = Za(II),
                              XI = [`    line: ${JSON.stringify(LI)},`];
                            return eI && XI.push(`    speakerName: ${JSON.stringify(eI)},`), XI.push("    voice,"), `const voice = ${AI?JSON.stringify(AI):ja((0,Ba.n)(II))}\n\napi.setClientOption(playerId, "dialogue", {\n${XI.join("\n")}\n})`
                          }
                          const ia = 400,
                            Va = 90;
                          let Ea = null;

                          function xa(II, LI, eI) {
                            return Ea ??= new AudioContext, Ea.resume(), (0, za.d)(Ea, Ea.destination, II, LI, eI, (() => {}))
                          }

                          function Ya() {
                            const [II, LI] = (0, AI.useState)(Ba.j.regular), [eI, XI] = (0, AI.useState)(Na[0]), [KI, SI] = (0, AI.useState)("Innkeeper"), [fI, GI] = (0, AI.useState)(0), uI = IX((II => II.volume)), yI = (0, AI.useRef)(null), TI = (0, AI.useRef)(0), HI = (0, AI.useRef)(0), cI = () => {
                              var II;
                              null === (II = yI.current) || void 0 === II || II.call(yI), yI.current = null
                            };
                            (0, AI.useEffect)((() => () => {
                              var II;
                              null === (II = yI.current) || void 0 === II || II.call(yI), window.clearTimeout(TI.current)
                            }), []);
                            const BI = (0, AI.useMemo)((() => ({
                                line: eI,
                                speakerName: KI || void 0,
                                voice: II
                              })), [eI, KI, II]),
                              hI = (0, AI.useRef)(BI);
                            hI.current = BI;
                            const zI = Za(II),
                              dI = II => {
                                window.clearTimeout(TI.current), cI();
                                const {
                                  plan: LI,
                                  synth: eI
                                } = (0, pa.e)(II);
                                eI && (yI.current = xa(eI, LI.blips, uI)), GI((II => II + 1))
                              },
                              CI = Qa(II, eI, KI);
                            return (0, vI.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, vI.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, vI.jsxs)("div", {
                                  children: [(0, vI.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, vI.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, vI.jsx)(pI, {
                                  text: CI,
                                  label: "Copy code"
                                })]
                              }), (0, vI.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Ma.map((II => (0, vI.jsx)("button", {
                                  type: "button",
                                  className: aI()("DocsVariantChip", {
                                    Active: zI === II
                                  }),
                                  "aria-pressed": zI === II,
                                  onClick: () => {
                                    (II => {
                                      const eI = Ba.j[II];
                                      LI(eI), dI({
                                        ...BI,
                                        voice: eI
                                      })
                                    })(II)
                                  },
                                  children: II
                                }, II))), !zI && (0, vI.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, vI.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, vI.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, vI.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, vI.jsx)(ha.b, {
                                      display: BI
                                    }, fI)
                                  }), (0, vI.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: II => {
                                      II.preventDefault(), dI(BI)
                                    },
                                    children: [(0, vI.jsx)("input", {
                                      value: eI,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: II => {
                                        XI(II.target.value)
                                      }
                                    }), (0, vI.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, vI.jsx)(JI, {
                                        name: "play"
                                      }), (0, vI.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, vI.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Na.map((II => (0, vI.jsx)("button", {
                                      type: "button",
                                      className: aI()("DocsVariantChip", {
                                        Active: eI === II
                                      }),
                                      onClick: () => {
                                        var LI;
                                        XI(LI = II), dI({
                                          ...BI,
                                          line: LI
                                        })
                                      },
                                      children: II
                                    }, II)))
                                  }), (0, vI.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, vI.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, vI.jsx)("input", {
                                      value: KI,
                                      placeholder: "No name",
                                      onChange: II => {
                                        SI(II.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, vI.jsx)(Oa, {
                                  synth: II,
                                  onChange: eI => {
                                    const AI = {
                                      ...II,
                                      ...eI
                                    };
                                    LI(AI);
                                    const XI = {
                                        ...BI,
                                        voice: AI
                                      },
                                      aI = performance.now();
                                    if (aI - HI.current >= Va) {
                                      HI.current = aI, cI();
                                      const II = (0, pa.e)(XI).plan.blips[0];
                                      II && (yI.current = xa((0, Ba.n)(AI), [{
                                        ...II,
                                        atMs: 0
                                      }], uI))
                                    }
                                    window.clearTimeout(TI.current), TI.current = window.setTimeout((() => {
                                      dI(hI.current)
                                    }), ia)
                                  }
                                })]
                              }), (0, vI.jsx)(nI, {
                                code: CI,
                                lang: "ts"
                              })]
                            })
                          }
                          var ra = eI(7742);
                          const Ra = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            qa = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            ta = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${qa}`, "g"), ra.k],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, ra.k]
                            ];

                          function ga(II) {
                            return `${II.pageId}#${II.anchor}`
                          }
                          let Pa, ba, ka;

                          function oa(II) {
                            const LI = (0, DI.n)(II),
                              eI = new Set;
                            for (const [, , AI] of LI.matchAll(DI.g)) {
                              const II = AI.startsWith("#") ? lL(AI) : null,
                                LI = II ? ga({
                                  pageId: II.page.id,
                                  anchor: II.anchor
                                }) : null;
                              null !== LI && (Pa || (Pa = new Set(wL.flatMap((II => cL(II.layout) ? WL(II).sections.map((LI => ga({
                                pageId: II.id,
                                anchor: LI.heading.anchor
                              }))) : [])))), Pa).has(LI) && eI.add(LI)
                            }
                            for (const [, , AI] of LI.matchAll(Ra)) {
                              const II = Ie(AI);
                              II && eI.add(ga(II))
                            }
                            return eI
                          }

                          function IK(II, LI) {
                            const eI = new Set,
                              AI = function(II) {
                                return II.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(II);
                            for (const [, XI] of AI.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) eI.add(XI);
                            for (const [XI, aI] of ta)
                              for (const [, II] of(0, ra.e)(AI, XI, aI)) LI.has(II) && eI.add(II);
                            return eI
                          }

                          function LK(II, LI, eI, AI) {
                            const XI = II.get(LI);
                            XI ? !AI && XI.some((II => II.pageId === eI.pageId)) || XI.push(eI) : II.set(LI, [eI])
                          }
                          const eK = /^[A-Za-z_$][\w$]*$/;

                          function AK(II) {
                            return eK.test(II.name) ? II.name : "options"
                          }

                          function XK(II, LI) {
                            const eI = II.params.map(AK).join(", ");
                            return LI ? `${II.name} = (${eI}) => {\n\t\n}` : `api.${II.name}(${eI})`
                          }

                          function aK(II) {
                            let {
                              method: LI,
                              isCallback: eI
                            } = II;
                            return (0, vI.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, vI.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [eI ? (0, vI.jsxs)(vI.Fragment, {
                                  children: [(0, vI.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: LI.name
                                  }), (0, vI.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, vI.jsxs)(vI.Fragment, {
                                  children: [(0, vI.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, vI.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: LI.name
                                  }), (0, vI.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), LI.params.map(((II, eI) => (0, vI.jsxs)(AI.Fragment, {
                                  children: [eI > 0 && (0, vI.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, vI.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${LI.name}-${AK(II)}`,
                                    children: II.name
                                  })]
                                }, II.name))), (0, vI.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: eI ? ") => " : ")"
                                }), eI && !LI.returns && (0, vI.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), LI.returns && LI.returns.type && (0, vI.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!eI && (0, vI.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, vI.jsx)(ce, {
                                  type: LI.returns.type
                                })]
                              })]
                            })
                          }

                          function KK(II) {
                            let {
                              title: LI,
                              references: eI
                            } = II;
                            const XI = (0, AI.useContext)(ee);
                            return (0, vI.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, vI.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: LI
                              }), eI.map((II => (0, vI.jsx)(KI.d, {
                                to: DL(XI, UL(II.pageId), II.anchor),
                                children: II.label
                              }, `${II.pageId}#${II.anchor}`)))]
                            })
                          }

                          function SK(II) {
                            var LI, eI;
                            let {
                              pageId: AI,
                              anchor: XI
                            } = II;
                            const aI = ga({
                                pageId: AI,
                                anchor: XI
                              }),
                              KI = null !== (LI = function() {
                                if (!ka) {
                                  ka = new Map;
                                  const AI = new Set(wL.filter((II => "callbacks" === II.layout)).flatMap((II => WL(II).sections.map((II => II.heading.text)))));
                                  for (const XI of wL)
                                    if (("article" === XI.layout || "snippets" === XI.layout) && "codeApi" === XI.section)
                                      for (const aI of (0, DI.x)(WL(XI)))
                                        for (const {
                                            code: KI
                                          }
                                          of(0, DI.p)(aI.blocks))
                                          for (const SI of IK(KI, AI)) {
                                            const AI = oL().get(SI);
                                            if (AI) {
                                              var II, LI, eI;
                                              const KI = {
                                                pageId: XI.id,
                                                anchor: null !== (II = null === (LI = aI.heading) || void 0 === LI ? void 0 : LI.anchor) && void 0 !== II ? II : "",
                                                label: null !== (eI = XI.navTitle) && void 0 !== eI ? eI : XI.title
                                              };
                                              LK(ka, ga(AI), KI, !1)
                                            }
                                          }
                                }
                                return ka
                              }().get(aI)) && void 0 !== LI ? LI : [],
                              SI = null !== (eI = function() {
                                if (!ba) {
                                  ba = new Map;
                                  const II = UL("changelog");
                                  for (const LI of WL(II).sections) {
                                    const eI = new Set(LI.blocks.flatMap((II => [...oa(II)])));
                                    for (const AI of eI) {
                                      const eI = {
                                        pageId: II.id,
                                        anchor: LI.heading.anchor,
                                        label: LI.heading.text
                                      };
                                      LK(ba, AI, eI, !0)
                                    }
                                  }
                                }
                                return ba
                              }().get(aI)) && void 0 !== eI ? eI : [];
                            return 0 === KI.length && 0 === SI.length ? null : (0, vI.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [KI.length > 0 && (0, vI.jsx)(KK, {
                                title: "Used in",
                                references: KI
                              }), SI.length > 0 && (0, vI.jsx)(KK, {
                                title: "Changelog",
                                references: SI
                              })]
                            })
                          }

                          function fK(II) {
                            let {
                              method: LI,
                              pageId: eI,
                              anchor: AI,
                              isCallback: XI
                            } = II;
                            const aI = XI ? void 0 : gL().get(LI.name),
                              KI = LI.description.length > 0 || null === aI || void 0 === aI || !aI.description ? LI.description : (0, DI.z)(aI.description);
                            return (0, vI.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, vI.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, vI.jsx)(oe, {
                                  level: 2,
                                  text: LI.name,
                                  anchor: AI,
                                  className: "DocsCardTitle"
                                }), (0, vI.jsx)(pI, {
                                  text: XK(LI, XI),
                                  label: XI ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, vI.jsx)(aK, {
                                method: LI,
                                isCallback: XI
                              }), aI && null !== aI.deprecation && (0, vI.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, vI.jsx)("strong", {
                                  children: "Deprecated"
                                }), aI.deprecation && (0, vI.jsxs)(vI.Fragment, {
                                  children: [": ", (0, vI.jsx)(Te, {
                                    text: (SI = aI.deprecation, (0, ra.v)(SI, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, ra.i)("`\\w"), (II => {
                                      let [LI] = II;
                                      return oL().has(LI) ? `\`${LI}\`` : LI
                                    })))
                                  })]
                                })]
                              }), KI.length > 0 && (0, vI.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, vI.jsx)(AA, {
                                  blocks: KI
                                })
                              }), LI.params.length > 0 && (0, vI.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, vI.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, vI.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: LI.params.map((II => (0, vI.jsxs)("div", {
                                    id: `${LI.name}-${AK(II)}`,
                                    className: "DocsParam",
                                    children: [(0, vI.jsxs)("dt", {
                                      children: [(0, vI.jsx)("code", {
                                        className: "DocsParamName",
                                        children: II.name
                                      }), (0, vI.jsx)(ce, {
                                        type: II.type
                                      })]
                                    }), II.description && (0, vI.jsx)("dd", {
                                      children: (0, vI.jsx)(Te, {
                                        text: II.description
                                      })
                                    })]
                                  }, II.name)))
                                })]
                              }), LI.returns && (LI.returns.type || LI.returns.description.length > 0) && (0, vI.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, vI.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, vI.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [LI.returns.type && (0, vI.jsx)(ce, {
                                    type: LI.returns.type
                                  }), LI.returns.description.length > 0 && (0, vI.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, vI.jsx)(AA, {
                                      blocks: LI.returns.description
                                    })
                                  })]
                                })]
                              }), (0, vI.jsx)(SK, {
                                pageId: eI,
                                anchor: AI
                              })]
                            });
                            var SI
                          }

                          function GK(II) {
                            var LI;
                            return null !== II.defaultValue && "undefined" !== II.defaultValue ? II.defaultValue : null !== (LI = II.example) && void 0 !== LI ? LI : "value"
                          }

                          function uK(II) {
                            let {
                              setting: LI,
                              pageId: eI,
                              anchor: AI,
                              setterSnippet: XI
                            } = II;
                            const aI = null === LI.defaultValue ? null : Se(LI.defaultValue);
                            return (0, vI.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, vI.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, vI.jsx)(oe, {
                                  level: 2,
                                  text: LI.name,
                                  anchor: AI,
                                  className: "DocsCardTitle"
                                }), (0, vI.jsx)(pI, {
                                  text: XI(LI.name, GK(LI)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, vI.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, vI.jsxs)("div", {
                                  children: [(0, vI.jsx)("dt", {
                                    children: "Type"
                                  }), (0, vI.jsx)("dd", {
                                    children: (0, vI.jsx)(ce, {
                                      type: LI.type
                                    })
                                  })]
                                }), null !== LI.defaultValue && (0, vI.jsxs)("div", {
                                  children: [(0, vI.jsx)("dt", {
                                    children: "Default"
                                  }), (0, vI.jsx)("dd", {
                                    children: (0, vI.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [aI && (0, vI.jsx)(fe, {
                                        colour: aI
                                      }), LI.defaultValue]
                                    })
                                  })]
                                }), null !== LI.example && (0, vI.jsxs)("div", {
                                  children: [(0, vI.jsx)("dt", {
                                    children: "Example"
                                  }), (0, vI.jsx)("dd", {
                                    children: (0, vI.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: LI.example
                                    })
                                  })]
                                })]
                              }), LI.description.length > 0 && (0, vI.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, vI.jsx)(AA, {
                                  blocks: LI.description
                                })
                              }), (0, vI.jsx)(SK, {
                                pageId: eI,
                                anchor: AI
                              })]
                            })
                          }

                          function yK(II) {
                            let {
                              section: LI
                            } = II;
                            return (0, vI.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, vI.jsx)(oe, {
                                level: 2,
                                text: LI.heading.text,
                                anchor: LI.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, vI.jsx)("div", {
                                className: "DocsProse",
                                children: (0, vI.jsx)(AA, {
                                  blocks: LI.blocks
                                })
                              })]
                            })
                          }

                          function TK(II) {
                            let {
                              section: LI
                            } = II;
                            return (0, vI.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, vI.jsx)(oe, {
                                level: LI.heading.level,
                                text: LI.heading.text,
                                anchor: LI.heading.anchor
                              }), (0, vI.jsx)(AA, {
                                blocks: LI.blocks
                              })]
                            })
                          }
                          var HK = eI(2303);

                          function vK(II) {
                            let {
                              action: LI,
                              detail: eI
                            } = II;
                            return (0, vI.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [LI, (0, vI.jsx)("span", {
                                className: "DocsActionDetail",
                                children: eI
                              })]
                            })
                          }

                          function cK(II) {
                            let {
                              label: LI,
                              fileName: eI,
                              detail: AI,
                              blob: XI
                            } = II;
                            return (0, vI.jsx)(vK, {
                              action: (0, vI.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, HK.e)(XI(), eI)
                                },
                                "aria-label": `Download ${eI}`,
                                children: [(0, vI.jsx)(JI, {
                                  name: "layers"
                                }), (0, vI.jsx)("span", {
                                  children: LI
                                })]
                              }),
                              detail: (0, vI.jsxs)(vI.Fragment, {
                                children: [(0, vI.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: eI
                                }), AI && (0, vI.jsx)("span", {
                                  children: AI
                                })]
                              })
                            })
                          }

                          function JK(II) {
                            let {
                              title: LI,
                              downloads: eI
                            } = II;
                            return (0, vI.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, vI.jsx)(oe, {
                                level: 2,
                                text: LI,
                                anchor: (0, DI.w)(LI)
                              }), eI.map((II => (0, vI.jsx)(cK, {
                                label: II.name,
                                fileName: II.fileName,
                                detail: II.detail,
                                blob: II.blob
                              }, II.fileName)))]
                            })
                          }

                          function BK() {
                            const [II, LI] = (0, AI.useState)(null), [XI, aI] = (0, AI.useState)(!1);
                            return (0, AI.useEffect)((() => {
                              let II = !1;
                              return eI.e(169).then((() => eI(42990))).then((eI => {
                                const AI = eI.getShaderKitDownloads();
                                II || LI(AI)
                              })).catch((LI => {
                                console.error("Could not load the shader pack downloads", LI), II || aI(!0)
                              })), () => {
                                II = !0
                              }
                            }), []), XI ? (0, vI.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : II ? (0, vI.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, vI.jsx)(JK, {
                                title: "Packs",
                                downloads: II.packs
                              }), (0, vI.jsx)(JK, {
                                title: "Presets",
                                downloads: II.presets
                              }), (0, vI.jsx)(JK, {
                                title: "API files",
                                downloads: II.apiFiles
                              })]
                            }) : (0, vI.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var hK = eI(7748);

                          function pK() {
                            return (0, vI.jsx)(vK, {
                              action: (0, vI.jsxs)(KI.d, {
                                className: "DocsActionButton",
                                to: hK.V,
                                children: [(0, vI.jsx)(JI, {
                                  name: "sparkle"
                                }), (0, vI.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function zK() {
                            const II = rI(),
                              LI = (0, SX.b)(),
                              [eI, XI] = (0, AI.useState)(pX),
                              KI = (0, AI.useMemo)((() => II.map((II => II.name))), [II]),
                              {
                                filter: SI,
                                setFilter: fI,
                                targetName: GI
                              } = hX(KI, RI),
                              uI = SI.trim().toLowerCase(),
                              yI = (0, AI.useMemo)((() => uI ? II.filter((II => [II.name, II.file, II.blocks].some((II => II.toLowerCase().includes(uI))))) : II), [II, uI]);
                            return (0, vI.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, vI.jsx)(cK, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([iI], {
                                  type: "text/markdown"
                                })
                              }), (0, vI.jsx)(GA, {
                                className: "DocsFilterBar",
                                value: SI,
                                placeholder: `Search ${II.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: II => {
                                  fI(II), XI(pX)
                                },
                                count: uI ? {
                                  visible: yI.length,
                                  total: II.length
                                } : null
                              }), (0, vI.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: yI.slice(0, eI).map((II => {
                                  var eI;
                                  const AI = null !== (eI = null === LI || void 0 === LI ? void 0 : LI.getBlockTextureUrl(II.file)) && void 0 !== eI ? eI : null;
                                  return (0, vI.jsxs)("div", {
                                    id: RI(II.name),
                                    className: aI()("DocsCatalogueTile", {
                                      Linked: II.name === GI
                                    }),
                                    children: [(0, vI.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: AI && (0, vI.jsx)(dX, {
                                        src: AI
                                      })
                                    }), (0, vI.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: II.name,
                                      children: [(0, vI.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: VI
                                      }), II.name.slice(VI.length)]
                                    }), (0, vI.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [II.file, II.frames && ` (${II.frames})`]
                                    }), II.blocks && (0, vI.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: II.blocks
                                    }), (0, vI.jsx)(pI, {
                                      text: II.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, II.name)
                                }))
                              }), yI.length > eI && (0, vI.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  XI(yI.length)
                                },
                                children: ["Show all ", yI.length]
                              }), 0 === yI.length && (0, vI.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function dK(II) {
                            let {
                              section: LI,
                              query: eI
                            } = II;
                            const {
                              intro: AI
                            } = AL(LI);
                            return (0, vI.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, vI.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, vI.jsx)(oe, {
                                  level: LI.heading.level,
                                  text: LI.heading.text,
                                  anchor: LI.heading.anchor
                                }), (!eI || XL("", AI, eI)) && (0, vI.jsx)(AA, {
                                  blocks: AI
                                })]
                              }), aL(LI, eI).map((II => (0, vI.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, vI.jsx)(oe, {
                                  level: 3,
                                  text: II.heading.text,
                                  anchor: II.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, vI.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, vI.jsx)(AA, {
                                    blocks: II.blocks
                                  })
                                })]
                              }, II.heading.anchor)))]
                            })
                          }
                          const CK = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function wK(II) {
                            var LI, eI;
                            return null !== (LI = null === (eI = II.cardKind) || void 0 === eI ? void 0 : eI.many) && void 0 !== LI ? LI : CK[II.layout]
                          }

                          function mK(II, LI, eI) {
                            return "wgsl" !== II.layout ? LI.length : LI.reduce(((II, LI) => II + aL(LI, eI).length), 0)
                          }

                          function UK(II) {
                            let {
                              page: LI,
                              section: eI,
                              query: AI
                            } = II;
                            if ("wgsl" === LI.layout) return (0, vI.jsx)(dK, {
                              section: eI,
                              query: AI
                            });
                            if ("methods" === LI.layout || "callbacks" === LI.layout) return (0, vI.jsx)(fK, {
                              method: HA(eI),
                              pageId: LI.id,
                              anchor: eI.heading.anchor,
                              isCallback: "callbacks" === LI.layout
                            });
                            if ("settings" === LI.layout) {
                              const II = function(II) {
                                const LI = {
                                  name: II.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const AI of II.blocks) {
                                  var eI;
                                  if (TA(AI)) continue;
                                  const II = "paragraph" === AI.kind ? AI.text.match(vA) : null;
                                  if (!II) {
                                    LI.description.push(AI);
                                    continue
                                  }
                                  const XI = null !== (eI = yA(II[2])) && void 0 !== eI ? eI : II[2];
                                  "Type" === II[1] ? LI.type = XI : "Default" === II[1] ? LI.defaultValue = XI : "" !== XI && (LI.example = XI)
                                }
                                return LI.type ? LI : null
                              }(eI);
                              if (II) return (0, vI.jsx)(uK, {
                                setting: II,
                                pageId: LI.id,
                                anchor: eI.heading.anchor,
                                setterSnippet: LI.setterSnippet
                              })
                            }
                            return "snippets" === LI.layout ? (0, vI.jsx)(yK, {
                              section: eI
                            }) : "changelog" === LI.layout ? (0, vI.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, vI.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, vI.jsx)(oe, {
                                  level: 2,
                                  text: eI.heading.text,
                                  anchor: eI.heading.anchor
                                })
                              }), (0, vI.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, vI.jsx)(AA, {
                                  blocks: cA(eI.blocks)
                                })
                              })]
                            }) : LI.gallery ? (0, vI.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, vI.jsx)(oe, {
                                level: eI.heading.level,
                                text: eI.heading.text,
                                anchor: eI.heading.anchor
                              }), (0, vI.jsx)(cX, {
                                kind: LI.gallery,
                                content: WL(LI),
                                blocks: eI.blocks
                              })]
                            }) : (0, vI.jsx)(TK, {
                              section: eI
                            })
                          }

                          function sK(II) {
                            var LI, eI, XI;
                            let {
                              page: aI,
                              onTocChange: KI
                            } = II;
                            const SI = WL(aI),
                              [fI, GI] = (0, AI.useState)(""),
                              uI = "article" !== aI.layout,
                              yI = KA(aI.gallery) ? aI.gallery : null,
                              TI = null !== yI,
                              HI = fI.trim().toLowerCase(),
                              cI = (0, AI.useRef)(null),
                              JI = (0, AI.useCallback)((II => {
                                var LI;
                                null === (LI = cI.current) || void 0 === LI || LI.preview(II)
                              }), []),
                              BI = (0, AI.useMemo)((() => {
                                if (!aI.hasParticlePlayground) return [];
                                const II = pA(SI.intro).find((II => "names" === II.kind && !II.names.some((II => null !== FA(II.name)))));
                                return "names" === (null === II || void 0 === II ? void 0 : II.kind) ? II.names.map((II => II.name)) : []
                              }), [aI, SI]),
                              hI = (0, AI.useMemo)((() => {
                                if (!aI.hasTextPlayground) return [];
                                const II = SI.sections.flatMap((II => II.blocks.flatMap((II => {
                                  var LI;
                                  return (null !== (LI = hA(II)) && void 0 !== LI ? LI : []).flatMap((II => Fe(II.name) ? [II.name] : []))
                                }))));
                                return [...new Set(II)]
                              }), [aI, SI]),
                              pI = (0, AI.useMemo)((() => HI ? SI.sections.filter((II => XL(II.heading.text, II.blocks, HI))) : SI.sections), [SI, HI]),
                              zI = (0, AI.useMemo)((() => function(II, LI) {
                                let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return II.hasTextureCatalogue ? [] : "wgsl" === II.layout ? LI.flatMap((II => {
                                  const LI = aL(II, eI).map((II => ({
                                    anchor: II.heading.anchor,
                                    text: II.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: II.heading.anchor,
                                    text: II.heading.text,
                                    level: 2
                                  }, ...LI]
                                })) : "article" !== II.layout ? LI.map((II => ({
                                  anchor: II.heading.anchor,
                                  text: II.heading.text,
                                  level: 2
                                }))) : LI.flatMap((II => {
                                  const LI = II.blocks.flatMap((II => "heading" === II.kind && 3 === II.level ? [{
                                    anchor: II.anchor,
                                    text: II.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: II.heading.anchor,
                                    text: II.heading.text,
                                    level: 2
                                  }, ...LI]
                                }))
                              }(aI, pI, HI)), [aI, pI, HI]),
                              dI = mK(aI, SI.sections, ""),
                              CI = null !== (LI = aI.childPageIds) && void 0 !== LI ? LI : aI.cardPageIds;
                            return (0, AI.useEffect)((() => {
                              KI(zI)
                            }), [zI, KI]), (0, vI.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, vI.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, vI.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [SI.title || aI.title, aI.badge && (0, vI.jsx)(ze, {
                                    label: aI.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, vI.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (eI = null === (XI = aI.badge) || void 0 === XI ? void 0 : XI.note) && void 0 !== eI ? eI : aI.summary
                                }), (0, vI.jsx)(EX, {
                                  page: aI
                                }), uI && (0, vI.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, vI.jsxs)("span", {
                                    children: [(0, vI.jsx)("strong", {
                                      children: dI
                                    }), " ", wK(aI)]
                                  })
                                })]
                              }), "" === aI.slug && (0, vI.jsx)(BX, {}), yI && (0, vI.jsx)(CX, {
                                kind: yI
                              }, yI), aI.hasParticlePlayground && (0, vI.jsx)(Ia, {
                                ref: cI,
                                textures: BI
                              }), !TI && SI.intro.length > 0 && (0, vI.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: aI.gallery ? (0, vI.jsx)(fX.Provider, {
                                  value: aI.hasParticlePlayground ? JI : null,
                                  children: (0, vI.jsx)(cX, {
                                    kind: aI.gallery,
                                    content: SI,
                                    blocks: SI.intro
                                  })
                                }) : (0, vI.jsx)(AA, {
                                  blocks: cA(SI.intro)
                                })
                              }), aI.hasShaderPackBrowse && (0, vI.jsx)(pK, {}), aI.hasTextPlayground && (0, vI.jsx)(Ja, {
                                fontAwesomeIcons: hI
                              }), aI.hasVoicePlayground && (0, vI.jsx)(Ya, {}), CI && (0, vI.jsx)(BX, {
                                cards: CI.map((II => ({
                                  pageId: II
                                }))),
                                label: aI.title
                              }), aI.hasTextureCatalogue && (0, vI.jsx)(zK, {}), aI.hasShaderDownloads && (0, vI.jsx)(BK, {}), uI && (0, vI.jsx)(GA, {
                                className: "DocsFilterBar",
                                value: fI,
                                placeholder: `Filter ${dI} ${wK(aI)}\u2026`,
                                label: `Filter ${wK(aI)}`,
                                onChange: GI,
                                count: HI ? {
                                  visible: mK(aI, pI, HI),
                                  total: dI
                                } : null
                              }), !TI && !aI.hasTextureCatalogue && (0, vI.jsxs)("div", {
                                className: `DocsSections Layout-${aI.layout}`,
                                children: [pI.map((II => (0, vI.jsx)(UK, {
                                  page: aI,
                                  section: II,
                                  query: HI
                                }, II.heading.anchor))), HI && 0 === pI.length && (0, vI.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", wK(aI), " match \u201c", fI, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const WK = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function FK(II) {
                            let {
                              entry: LI,
                              isActive: eI,
                              onNavigate: AI,
                              label: XI,
                              children: KI
                            } = II;
                            return (0, vI.jsx)("a", {
                              href: `#${LI.anchor}`,
                              "aria-label": XI,
                              className: aI()(`Level${LI.level}`, {
                                Active: eI
                              }),
                              "aria-current": eI ? "location" : void 0,
                              onClick: II => {
                                II.preventDefault(), AI(LI.anchor)
                              },
                              children: KI
                            })
                          }

                          function lK(II) {
                            let {
                              toc: LI,
                              activeAnchor: eI,
                              onNavigate: XI
                            } = II;
                            const KI = Math.max(0, LI.findIndex((II => II.anchor === eI))),
                              SI = (0, AI.useRef)(null),
                              fI = (0, AI.useRef)(!1);
                            (0, AI.useEffect)((() => {
                              var II, eI;
                              const AI = null === (II = SI.current) || void 0 === II ? void 0 : II.closest(".DocsToc"),
                                XI = null === (eI = SI.current) || void 0 === eI ? void 0 : eI.querySelector(".DocsTimelineNotch.Active");
                              if (!AI || !XI) return;
                              let aI = 0;
                              if (KI === LI.length - 1) aI = AI.scrollHeight;
                              else if (KI > 0) {
                                const II = AI.getBoundingClientRect(),
                                  LI = XI.getBoundingClientRect();
                                aI = AI.scrollTop + LI.top + LI.height / 2 - (II.top + AI.clientHeight / 2)
                              }
                              AI.scrollTo({
                                top: aI,
                                behavior: fI.current ? "smooth" : "auto"
                              }), fI.current = !0
                            }), [KI, LI.length]);
                            const GI = [];
                            return LI.forEach(((II, LI) => {
                              var eI, AI, XI;
                              const aI = function(II) {
                                  const LI = II.trim().match(WK);
                                  return LI ? {
                                    day: LI[1],
                                    month: `${LI[2]} ${LI[3]}`
                                  } : null
                                }(II.text),
                                KI = null !== (eI = null === aI || void 0 === aI ? void 0 : aI.month) && void 0 !== eI ? eI : null;
                              null !== KI && (null === (AI = GI.at(-1)) || void 0 === AI ? void 0 : AI.month) === KI || GI.push({
                                month: KI,
                                entries: []
                              }), GI.at(-1).entries.push({
                                entry: II,
                                day: null !== (XI = null === aI || void 0 === aI ? void 0 : aI.day) && void 0 !== XI ? XI : null,
                                index: LI
                              })
                            })), (0, vI.jsx)("ol", {
                              ref: SI,
                              className: "DocsTimeline",
                              children: GI.map((II => {
                                let {
                                  month: LI,
                                  entries: eI
                                } = II;
                                return (0, vI.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [LI && (0, vI.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: LI
                                  }), (0, vI.jsx)("ol", {
                                    children: eI.map((II => {
                                      let {
                                        entry: LI,
                                        day: eI,
                                        index: AI
                                      } = II;
                                      return (0, vI.jsx)("li", {
                                        className: aI()("DocsTimelineNotch", {
                                          Passed: AI < KI,
                                          Active: AI === KI
                                        }),
                                        children: (0, vI.jsx)(FK, {
                                          entry: LI,
                                          isActive: AI === KI,
                                          onNavigate: XI,
                                          label: LI.text,
                                          children: (0, vI.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== eI && void 0 !== eI ? eI : LI.text
                                          })
                                        })
                                      }, LI.anchor)
                                    }))
                                  })]
                                }, eI[0].entry.anchor)
                              }))
                            })
                          }

                          function nK(II) {
                            let {
                              isChangelog: LI,
                              toc: eI,
                              activeAnchor: AI,
                              onNavigate: XI
                            } = II;
                            return 0 === eI.length ? null : (0, vI.jsxs)(vI.Fragment, {
                              children: [(0, vI.jsx)("div", {
                                className: "DocsTocTitle",
                                children: LI ? "Updates" : "On this page"
                              }), LI ? (0, vI.jsx)(lK, {
                                toc: eI,
                                activeAnchor: AI,
                                onNavigate: XI
                              }) : (0, vI.jsx)("ul", {
                                children: eI.map((II => (0, vI.jsx)("li", {
                                  children: (0, vI.jsx)(FK, {
                                    entry: II,
                                    isActive: II.anchor === AI,
                                    onNavigate: XI,
                                    children: II.text.replace(/`/g, "")
                                  })
                                }, II.anchor)))
                              })]
                            })
                          }
                          const DK = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            OK = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            MK = 20,
                            NK = 10,
                            ZK = 40,
                            jK = 120,
                            QK = new Map;

                          function iK(II) {
                            if (II.hasTextureCatalogue) return rI().map((LI => ({
                              page: II,
                              anchor: RI(LI.name),
                              title: LI.name,
                              kind: "Texture",
                              text: LI.blocks,
                              listedUnder: II.title
                            })));
                            const LI = II.gallery;
                            if (!LI) return [];
                            if (KA(LI)) return function(II) {
                              return fA(II).entries.map((II => II.name))
                            }(LI).map((eI => ({
                              page: II,
                              anchor: dA(LI, eI),
                              title: eI,
                              kind: OK[LI],
                              text: "",
                              listedUnder: II.title
                            })));
                            const eI = WL(II);
                            return (0, DI.x)(eI).flatMap((AI => {
                              const XI = AI.heading ? `${II.title} \u203a ${AI.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : II.title;
                              return wA(LI, eI, AI.blocks).flatMap((eI => "names" !== eI.kind ? [] : eI.names.map((AI => {
                                const aI = eI.isSongs ? "Song" : OK[LI];
                                return {
                                  page: II,
                                  anchor: AI.anchor,
                                  title: AI.name,
                                  kind: aI,
                                  text: "",
                                  listedUnder: XI
                                }
                              }))))
                            }))
                          }

                          function VK(II) {
                            return II.filter((II => "paragraph" === II.kind)).map(DI.n).join(" ").replace(/[`*]/g, "")
                          }

                          function EK(II) {
                            return WL(II).sections.flatMap((LI => AL(LI).cards.map((LI => {
                              var eI, AI;
                              return {
                                page: II,
                                anchor: LI.heading.anchor,
                                title: LI.heading.text,
                                kind: null !== (eI = null === (AI = II.cardKind) || void 0 === AI ? void 0 : AI.one) && void 0 !== eI ? eI : "Section",
                                text: VK(LI.blocks)
                              }
                            }))))
                          }

                          function xK(II, LI, eI) {
                            const AI = II.title.toLowerCase();
                            let XI = 0;
                            if (AI === LI) XI = 100;
                            else if (AI.startsWith(LI)) XI = 80;
                            else if (AI.includes(LI)) XI = 60;
                            else if (eI.every((II => AI.includes(II)))) XI = 45;
                            else {
                              if (!II.text.toLowerCase().includes(LI)) return 0;
                              XI = 20
                            }
                            return XI - Math.min(AI.length / 10, 9) + ("Page" === II.kind ? 8 : "Method" === II.kind ? 3 : 0) - (II.listedUnder ? MK : 0)
                          }

                          function YK(II, LI) {
                            const eI = II.toLowerCase().indexOf(LI),
                              AI = Math.max(0, eI - jK / 3);
                            return `${AI>0?"\u2026":""}${II.slice(AI,AI+jK)}${AI+jK<II.length?"\u2026":""}`
                          }

                          function rK(II) {
                            let {
                              text: LI,
                              query: eI
                            } = II;
                            const AI = eI ? LI.toLowerCase().indexOf(eI) : -1;
                            return -1 === AI ? (0, vI.jsx)(vI.Fragment, {
                              children: LI
                            }) : (0, vI.jsxs)(vI.Fragment, {
                              children: [LI.slice(0, AI), (0, vI.jsx)("mark", {
                                children: LI.slice(AI, AI + eI.length)
                              }), LI.slice(AI + eI.length)]
                            })
                          }

                          function RK(II) {
                            let {
                              basePath: LI,
                              section: eI,
                              onClose: XI
                            } = II;
                            const KI = (0, SI.t)(),
                              [fI, GI] = (0, AI.useState)(""),
                              [uI, yI] = (0, AI.useState)(0),
                              TI = (0, AI.useRef)(null),
                              HI = (0, AI.useRef)(null),
                              cI = fI.trim().toLowerCase(),
                              BI = (0, AI.useMemo)((() => {
                                const II = function(II) {
                                  let LI = QK.get(II);
                                  LI || (LI = wL.filter((LI => LI.section === II)).flatMap((II => {
                                    const LI = WL(II),
                                      eI = {
                                        page: II,
                                        anchor: "",
                                        title: II.title,
                                        kind: "Page",
                                        text: II.summary
                                      };
                                    if (II.hasTextureCatalogue) return [eI, ...iK(II)];
                                    if ("wgsl" === II.layout) return [eI, ...LI.sections.map((LI => ({
                                      page: II,
                                      anchor: LI.heading.anchor,
                                      title: LI.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...EK(II)];
                                    const AI = LI.sections.flatMap((LI => {
                                      const eI = {
                                          page: II,
                                          anchor: LI.heading.anchor,
                                          title: LI.heading.text.replace(/`/g, ""),
                                          kind: DK[II.layout],
                                          text: VK(LI.blocks)
                                        },
                                        AI = LI.blocks.flatMap((LI => "article" === II.layout && "heading" === LI.kind && 3 === LI.level ? [{
                                          page: II,
                                          anchor: LI.anchor,
                                          title: LI.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: eI.title
                                        }] : []));
                                      return [eI, ...AI]
                                    }));
                                    return [eI, ...AI, ...iK(II)]
                                  })), QK.set(II, LI));
                                  return LI
                                }(eI);
                                if (!cI) return II.filter((II => "Page" === II.kind));
                                const LI = cI.split(/\s+/);
                                let AI = 0;
                                return II.map((II => ({
                                  entry: II,
                                  score: xK(II, cI, LI)
                                }))).filter((II => II.score > 0)).sort(((II, LI) => LI.score - II.score)).filter((II => !II.entry.listedUnder || (AI++, AI <= NK))).slice(0, ZK).map((II => II.entry))
                              }), [cI, eI]);
                            (0, AI.useEffect)((() => {
                              yI(0)
                            }), [cI]), (0, AI.useEffect)((() => {
                              const II = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === II || void 0 === II || II.focus()
                              }
                            }), []), (0, AI.useEffect)((() => {
                              var II, LI;
                              null === (II = TI.current) || void 0 === II || null === (LI = II.querySelector(".Active")) || void 0 === LI || LI.scrollIntoView({
                                block: "nearest"
                              })
                            }), [uI]);
                            const hI = II => {
                              KI(DL(LI, II.page, II.anchor)), XI()
                            };
                            return (0, vI.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: II => {
                                II.target === II.currentTarget && XI()
                              },
                              children: (0, vI.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: II => {
                                  II.target !== HI.current && II.preventDefault()
                                },
                                onKeyDown: II => {
                                  if ("Escape" === II.key) XI();
                                  else if ("Tab" === II.key) {
                                    var LI;
                                    II.preventDefault(), null === (LI = HI.current) || void 0 === LI || LI.focus()
                                  }
                                },
                                children: [(0, vI.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, vI.jsx)(JI, {
                                    name: "magnifying-glass"
                                  }), (0, vI.jsx)("input", {
                                    ref: HI,
                                    autoFocus: !0,
                                    value: fI,
                                    placeholder: jX[eI].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": BI.length > 0 ? `DocsSearchResult-${uI}` : void 0,
                                    onChange: II => {
                                      GI(II.target.value)
                                    },
                                    onKeyDown: II => {
                                      if ("ArrowDown" === II.key || "ArrowUp" === II.key) {
                                        II.preventDefault();
                                        const LI = "ArrowDown" === II.key ? 1 : -1;
                                        yI((uI + LI + BI.length) % Math.max(BI.length, 1))
                                      } else "Enter" === II.key && BI[uI] && hI(BI[uI])
                                    }
                                  }), (0, vI.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, vI.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: TI,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!cI && (0, vI.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), BI.map(((II, LI) => {
                                    var eI;
                                    return (0, vI.jsxs)("li", {
                                      id: `DocsSearchResult-${LI}`,
                                      role: "option",
                                      "aria-selected": LI === uI,
                                      className: aI()("DocsSearchResult", {
                                        Active: LI === uI
                                      }),
                                      onMouseMove: () => {
                                        yI(LI)
                                      },
                                      onClick: () => {
                                        hI(II)
                                      },
                                      children: [(0, vI.jsx)(JI, {
                                        name: II.page.icon
                                      }), (0, vI.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, vI.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, vI.jsx)(rK, {
                                            text: II.title,
                                            query: cI
                                          }), "Page" === II.kind && II.page.badge && (0, vI.jsx)(ze, {
                                            label: II.page.badge.label
                                          })]
                                        }), II.text && (0, vI.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, vI.jsx)(rK, {
                                            text: YK(II.text, cI),
                                            query: cI
                                          })
                                        })]
                                      }), (0, vI.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === II.kind ? "Page" : null !== (eI = II.listedUnder) && void 0 !== eI ? eI : `${II.kind} \xb7 ${II.page.title}`
                                      })]
                                    }, `${II.page.id}#${II.anchor}`)
                                  })), cI && 0 === BI.length && (0, vI.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", fI, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function qK(II, LI) {
                            if (LI < 10) return `${II.toFixed(1)}s`;
                            const eI = Math.floor(II);
                            return `${Math.floor(eI/60)}:${String(eI%60).padStart(2,"0")}`
                          }

                          function tK() {
                            const II = IX((II => II.track)),
                              LI = IX((II => II.volume)),
                              [eI, XI] = (0, AI.useState)(0),
                              KI = (0, AI.useRef)(rA);
                            if ((0, AI.useEffect)((() => {
                                if (!II) return;
                                if (XI(XX()), "playing" !== II.status) return;
                                let LI = 0;
                                const eI = () => {
                                  XI(XX()), LI = requestAnimationFrame(eI)
                                };
                                return LI = requestAnimationFrame(eI), () => {
                                  cancelAnimationFrame(LI)
                                }
                              }), [II]), !II) return null;
                            const SI = "paused" !== II.status,
                              fI = Math.min(eI, II.duration);
                            return (0, vI.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, vI.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, vI.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": SI ? `Pause ${II.name}` : `Play ${II.name}`,
                                  onClick: AX,
                                  children: (0, vI.jsx)(JI, {
                                    name: SI ? "pause" : "play"
                                  })
                                }), (0, vI.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, vI.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, vI.jsx)("code", {
                                      children: II.name
                                    }), (0, vI.jsx)("span", {
                                      children: II.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, vI.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, vI.jsx)("span", {
                                      children: qK(fI, II.duration)
                                    }), (0, vI.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: II.duration || 1,
                                      step: .01,
                                      value: fI,
                                      disabled: 0 === II.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${qK(fI,II.duration)} of ${qK(II.duration,II.duration)}`,
                                      onChange: II => {
                                        const LI = Number(II.target.value);
                                        ! function(II) {
                                          var LI;
                                          PA = II, null === (LI = tA) || void 0 === LI || LI.seek(II)
                                        }(LI), XI(LI)
                                      }
                                    }), (0, vI.jsx)("span", {
                                      children: II.duration > 0 ? qK(II.duration, II.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, vI.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, vI.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === LI ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === LI ? aX(KI.current) : (KI.current = LI, aX(0))
                                    },
                                    children: (0, vI.jsx)(JI, {
                                      name: "volume",
                                      className: aI()({
                                        Muted: 0 === LI
                                      })
                                    })
                                  }), (0, vI.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: LI,
                                    "aria-label": "Volume",
                                    onChange: II => {
                                      aX(Number(II.target.value))
                                    }
                                  })]
                                }), (0, vI.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var LI;
                                    null === (LI = document.querySelector(`[data-docs-track="${CSS.escape(RA(II.name,II.isSong))}"]`)) || void 0 === LI || LI.focus(), KX()
                                  },
                                  children: (0, vI.jsx)(JI, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var gK = eI(42);
                          const PK = "docsTheme",
                            bK = window.matchMedia("(prefers-color-scheme: light)");

                          function kK(II) {
                            let {
                              theme: LI,
                              onChange: eI
                            } = II;
                            const AI = "dark" === LI ? "light" : "dark";
                            return (0, vI.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${AI} theme`,
                              title: `Switch to ${AI} theme`,
                              onClick: () => {
                                eI(AI)
                              },
                              children: (0, vI.jsx)(JI, {
                                name: "dark" === LI ? "moon" : "sun"
                              })
                            })
                          }
                          const oK = "https://github.com/Bloxdy/code-api",
                            IS = "https://discord.gg/playbloxd",
                            LS = 180,
                            eS = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function AS(II) {
                            let {
                              basePath: LI,
                              activePage: eI,
                              embedded: AI,
                              onNavigate: XI
                            } = II;
                            return (0, vI.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: QX(eI.section, AI).map((II => (0, vI.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, vI.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: II.title
                                }), II.links.map((II => {
                                  var AI;
                                  let {
                                    pageId: SI,
                                    label: fI
                                  } = II;
                                  const GI = UL(SI);
                                  return (0, vI.jsxs)(KI.d, {
                                    to: DL(LI, GI),
                                    className: aI()("DocsNavLink", {
                                      Active: GI.id === eI.id
                                    }),
                                    "aria-current": GI.id === eI.id ? "page" : void 0,
                                    onClick: XI,
                                    children: [(0, vI.jsx)(JI, {
                                      name: GI.icon
                                    }), (0, vI.jsxs)("span", {
                                      children: [null !== (AI = null !== fI && void 0 !== fI ? fI : GI.navTitle) && void 0 !== AI ? AI : GI.title, GI.badge && (0, vI.jsx)(ze, {
                                        label: GI.badge.label
                                      })]
                                    })]
                                  }, GI.id)
                                }))]
                              }, II.key)))
                            })
                          }

                          function XS(II) {
                            let {
                              basePath: LI,
                              page: eI
                            } = II;
                            const AI = (XI = eI.section, mL.filter((II => II.section === XI)).flatMap((II => II.pageIds)));
                            var XI;
                            const aI = AI.indexOf(eI.id),
                              SI = aI > 0 ? UL(AI[aI - 1]) : null,
                              fI = aI < AI.length - 1 ? UL(AI[aI + 1]) : null;
                            return (0, vI.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [SI ? (0, vI.jsxs)(KI.d, {
                                className: "DocsPagerLink Previous",
                                to: DL(LI, SI),
                                children: [(0, vI.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, vI.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: SI.title
                                })]
                              }) : (0, vI.jsx)("span", {}), fI && (0, vI.jsxs)(KI.d, {
                                className: "DocsPagerLink Next",
                                to: DL(LI, fI),
                                children: [(0, vI.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, vI.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: fI.title
                                })]
                              })]
                            })
                          }

                          function aS(II) {
                            let {
                              basePath: LI,
                              embedded: eI = !1
                            } = II;
                            const {
                              pageSlug: XI = "",
                              subPageSlug: GI
                            } = (0, SI.z)(), uI = (0, SI.r)(), yI = (0, SI.t)(), TI = (HI = GI ? `${XI}/${GI}` : XI, wL.find((II => II.slug === HI)));
                            var HI;
                            const [cI, BI] = function() {
                              const [II, LI] = (0, AI.useState)((() => {
                                const II = gK.g.getItem(PK);
                                return "dark" === II || "light" === II ? II : null
                              })), [eI, XI] = (0, AI.useState)(bK.matches ? "light" : "dark");
                              return (0, AI.useEffect)((() => {
                                const II = () => {
                                  XI(bK.matches ? "light" : "dark")
                                };
                                return bK.addEventListener("change", II), () => {
                                  bK.removeEventListener("change", II)
                                }
                              }), []), [null !== II && void 0 !== II ? II : eI, II => {
                                gK.g.setItem(PK, II), LI(II)
                              }]
                            }(), [hI, pI] = (0, AI.useState)(null), [zI, dI] = (0, AI.useState)(!1), [CI, wI] = (0, AI.useState)(!1), [mI, UI] = (0, AI.useState)([]), sI = function(II, LI) {
                              const [eI, XI] = (0, AI.useState)("");
                              return (0, AI.useEffect)((() => {
                                if (!LI) return;
                                let eI = 0;
                                const AI = () => {
                                    var AI, aI;
                                    eI = 0;
                                    const KI = LI.getBoundingClientRect().top + LS;
                                    let SI = null !== (AI = null === (aI = II[0]) || void 0 === aI ? void 0 : aI.anchor) && void 0 !== AI ? AI : "";
                                    for (const LI of II) {
                                      const II = document.getElementById(LI.anchor);
                                      II && II.getBoundingClientRect().top <= KI && (SI = LI.anchor)
                                    }
                                    LI.scrollTop + LI.clientHeight >= LI.scrollHeight - 2 && LI.scrollTop > 0 && II.length > 0 && (SI = II[II.length - 1].anchor), XI(SI)
                                  },
                                  aI = () => {
                                    eI || (eI = requestAnimationFrame(AI))
                                  };
                                return AI(), LI.addEventListener("scroll", aI, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(eI), LI.removeEventListener("scroll", aI)
                                }
                              }), [II, LI]), eI
                            }(mI, hI), WI = "" === XI && uI.hash ? function(II) {
                              const LI = (0, DI.v)(II);
                              if (FL(UL("welcome"), LI)) return null;
                              const eI = Object.hasOwn(nL, LI) ? nL[LI] : null;
                              if (eI) return {
                                page: UL(eI.pageId),
                                anchor: eI.anchor
                              };
                              const AI = UL("readme");
                              return FL(AI, LI) ? {
                                page: AI,
                                anchor: LI
                              } : lL(`#${LI}`)
                            }(uI.hash) : null;
                            (0, AI.useEffect)((() => (fI.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              fI.e.set({
                                musicOnFromPage: !0
                              }), KX()
                            })), []), (0, AI.useEffect)((() => {
                              const II = II => {
                                const LI = II.target;
                                if (LI.closest(".DocsTextDialog")) return;
                                const eI = LI.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(LI.tagName);
                                "k" === II.key && (II.metaKey || II.ctrlKey) || "/" === II.key && !eI ? (II.preventDefault(), wI(!0)) : "Escape" === II.key && dI(!1)
                              };
                              return window.addEventListener("keydown", II), () => {
                                window.removeEventListener("keydown", II)
                              }
                            }), []);
                            const FI = (0, AI.useRef)(null);
                            (0, AI.useLayoutEffect)((() => {
                              var II, LI;
                              if (!hI) return;
                              const eI = FI.current === uI.pathname;
                              FI.current = uI.pathname;
                              const AI = (0, DI.v)(uI.hash),
                                XI = AI ? document.getElementById(AI) : null;
                              if (null === (II = hI.querySelector(".DocsTargeted")) || void 0 === II || II.classList.remove("DocsTargeted"), null === XI || void 0 === XI || null === (LI = XI.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === LI || LI.classList.add("DocsTargeted"), XI) {
                                var aI;
                                const II = XI.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (aI = XI.closest(".DocsChangelogEntry")) && void 0 !== aI ? aI : XI).scrollIntoView({
                                  block: II ? "center" : "start",
                                  behavior: eI ? "smooth" : "auto"
                                })
                              } else eI || hI.scrollTo({
                                top: 0
                              })
                            }), [hI, uI.pathname, uI.hash, uI.key]);
                            const lI = (0, AI.useCallback)((() => {
                                dI(!1)
                              }), []),
                              nI = (0, AI.useCallback)((II => {
                                yI({
                                  hash: II
                                })
                              }), [yI]);
                            if (WI) return (0, vI.jsx)(SI.c, {
                              replace: !0,
                              to: DL(LI, WI.page, WI.anchor)
                            });
                            if (!TI) return (0, vI.jsx)(SI.c, {
                              replace: !0,
                              to: LI
                            });
                            const OI = eI ? "div" : "main",
                              MI = jX[TI.section];
                            return (0, vI.jsx)(ee.Provider, {
                              value: LI,
                              children: (0, vI.jsx)(Xe.Provider, {
                                value: hI,
                                children: (0, vI.jsxs)("div", {
                                  ref: pI,
                                  className: aI()("DocsSite", {
                                    Embedded: eI,
                                    NavOpen: zI
                                  }),
                                  "data-theme": cI,
                                  children: [(0, vI.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, vI.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": zI ? "Close menu" : "Open menu",
                                      "aria-expanded": zI,
                                      onClick: () => {
                                        dI(!zI)
                                      },
                                      children: (0, vI.jsx)(JI, {
                                        name: zI ? "cross" : "menu"
                                      })
                                    }), (0, vI.jsxs)(KI.d, {
                                      to: DL(LI, UL(MI.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, vI.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, vI.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, vI.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: MI.name
                                      })]
                                    }), (0, vI.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        wI(!0)
                                      },
                                      children: [(0, vI.jsx)(JI, {
                                        name: "magnifying-glass"
                                      }), (0, vI.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, vI.jsxs)("kbd", {
                                        children: [eS ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, vI.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, vI.jsxs)("a", {
                                        href: IS,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, vI.jsx)(JI, {
                                          name: "discord"
                                        }), (0, vI.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === TI.section && (0, vI.jsxs)("a", {
                                        href: oK,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, vI.jsx)(JI, {
                                          name: "external-link"
                                        }), (0, vI.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !eI && (0, vI.jsxs)(KI.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, vI.jsx)(JI, {
                                          name: "play"
                                        }), (0, vI.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, vI.jsx)(kK, {
                                        theme: cI,
                                        onChange: BI
                                      })]
                                    })]
                                  }), (0, vI.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, vI.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, vI.jsx)(AS, {
                                        basePath: LI,
                                        activePage: TI,
                                        embedded: eI,
                                        onNavigate: lI
                                      })
                                    }), (0, vI.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: lI
                                    }), (0, vI.jsxs)(OI, {
                                      className: "DocsMain",
                                      children: [(0, vI.jsx)(Ae.Provider, {
                                        value: TI.section,
                                        children: (0, vI.jsx)(sK, {
                                          page: TI,
                                          onTocChange: UI
                                        }, TI.id)
                                      }), (0, vI.jsx)(XS, {
                                        basePath: LI,
                                        page: TI
                                      })]
                                    }), (0, vI.jsx)("aside", {
                                      className: aI()("DocsToc", {
                                        Timeline: "changelog" === TI.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, vI.jsx)(nK, {
                                        isChangelog: "changelog" === TI.layout,
                                        toc: mI,
                                        activeAnchor: sI,
                                        onNavigate: nI
                                      })
                                    })]
                                  }), (0, vI.jsx)(tK, {}), CI && (0, vI.jsx)(RK, {
                                    basePath: LI,
                                    section: TI.section,
                                    onClose: () => {
                                      wI(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7748: (II, LI, eI) => {
                          eI.d(LI, {
                            $: () => SI,
                            B: () => hI,
                            E: () => FI,
                            G: () => yI,
                            K: () => nI,
                            N: () => JI,
                            P: () => iI,
                            T: () => jI,
                            V: () => KI,
                            Z: () => QI,
                            _: () => GI,
                            cb: () => NI,
                            e: () => fI,
                            f: () => pI,
                            fb: () => ZI,
                            h: () => sI,
                            ib: () => zI,
                            j: () => BI,
                            kb: () => lI,
                            l: () => HI,
                            n: () => TI,
                            r: () => DI,
                            s: () => vI,
                            t: () => OI,
                            x: () => VI,
                            y: () => cI
                          });
                          var AI = eI(7750),
                            XI = eI(707),
                            aI = eI(6863);
                          const KI = "/shader-packs",
                            SI = `${KI}/publish`,
                            fI = "/docs/shaders";

                          function GI(II) {
                            return `${KI}/${encodeURIComponent(II)}`
                          }
                          let uI = null;

                          function yI(II) {
                            uI = {
                              path: II,
                              onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
                            }
                          }

                          function TI() {
                            return uI
                          }

                          function HI() {
                            uI = null
                          }

                          function vI(II) {
                            return II.playerHasRank("developer") || II.playerHasRank("admin")
                          }
                          const cI = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            JI = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function BI(II, LI) {
                            return II.withFeatures.includes(LI) ? "with" : II.withoutFeatures.includes(LI) ? "without" : null
                          }

                          function hI(II) {
                            return null === II ? "with" : "with" === II ? "without" : null
                          }

                          function pI(II) {
                            return "with" === II ? "only" : null === II ? "include" : void 0
                          }

                          function zI(II, LI) {
                            const eI = BI(II, LI),
                              AI = II => II.filter((II => II !== LI));
                            return {
                              withFeatures: null === eI ? [...II.withFeatures, LI] : AI(II.withFeatures),
                              withoutFeatures: "with" === eI ? [...II.withoutFeatures, LI] : AI(II.withoutFeatures)
                            }
                          }
                          const dI = "section",
                            CI = "sort",
                            wI = "filters",
                            mI = "q",
                            UI = "banned",
                            sI = "popular",
                            WI = "strict";

                          function FI(II) {
                            var LI, eI, XI;
                            const KI = II.get(dI),
                              SI = (null !== (LI = II.get(wI)) && void 0 !== LI ? LI : WI).split(","),
                              fI = II.get(UI);
                            return {
                              section: "favourites" === KI || "mine" === KI ? KI : "explore",
                              sort: null !== (eI = AI.F.find((LI => LI === II.get(CI)))) && void 0 !== eI ? eI : sI,
                              withFeatures: cI.filter((II => SI.includes(II) && !SI.includes(`-${II}`))),
                              withoutFeatures: cI.filter((II => SI.includes(`-${II}`))),
                              searchQuery: (null === (XI = II.get(mI)) || void 0 === XI ? void 0 : XI.slice(0, AI.P)) || null,
                              pageNumber: (0, aI.i)(II.get(aI.e)),
                              banned: "only" === fI ? "with" : "include" === fI ? null : "without"
                            }
                          }

                          function lI(II, LI) {
                            var eI;
                            const AI = MI(LI);
                            (0, aI.j)(II, dI, "explore" === LI.section ? null : LI.section), (0, aI.j)(II, CI, LI.sort === sI ? null : LI.sort), (0, aI.j)(II, wI, AI === WI ? null : AI), (0, aI.j)(II, mI, LI.searchQuery), (0, aI.j)(II, UI, null !== (eI = pI(LI.banned)) && void 0 !== eI ? eI : null), (0, aI.n)(II, LI.pageNumber)
                          }

                          function nI(II) {
                            const LI = new URLSearchParams;
                            return lI(LI, {
                              section: "explore",
                              sort: sI,
                              withFeatures: "strict" === II ? [II] : [II, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${KI}?${LI.toString()}`
                          }

                          function DI(II) {
                            return MI(II) === WI
                          }

                          function OI(II) {
                            return null !== II.searchQuery || "with" === II.banned || MI(II) !== WI
                          }

                          function MI(II) {
                            return cI.flatMap((LI => {
                              const eI = BI(II, LI);
                              return "with" === eI ? [LI] : "without" === eI ? [`-${LI}`] : []
                            })).join(",")
                          }
                          const NI = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            ZI = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function jI(II) {
                            return Math.round(100 * Math.max(0, 1 - 1 / II))
                          }

                          function QI(II, LI, eI, XI) {
                            const aI = [];
                            II.isBanned && aI.push({
                              tone: "warning",
                              text: XI("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: KI
                            } = II;
                            if (null === II.brokenError || KI && !KI.error || aI.push({
                                tone: "warning",
                                text: XI("shaderPackListing:ownerBroken"),
                                detail: II.brokenError
                              }), null !== KI && void 0 !== KI && KI.error) aI.push({
                              tone: "warning",
                              text: XI(LI ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, AI.l)(KI.error) ? null : KI.error
                            });
                            else if (KI) {
                              const II = null === KI.renderNotBefore ? 0 : KI.renderNotBefore - eI,
                                AI = String(Math.ceil(II / 6e4)),
                                SI = XI(LI ? II > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : II > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: AI
                                });
                              aI.push({
                                tone: "info",
                                text: SI,
                                detail: null
                              })
                            }
                            return II.listed || aI.push({
                              tone: "info",
                              text: XI("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), aI
                          }

                          function iI(II) {
                            return Math.max(1, Math.round(II / 1024))
                          }

                          function VI(II, LI, eI) {
                            return II instanceof XI.d && II.errorMessageForUser ? II.errorMessageForUser : LI(eI)
                          }
                        }, 7695: (II, LI, eI) => {
                          eI.d(LI, {
                            b: () => aI
                          });
                          var AI = eI(73);
                          let XI = null;

                          function aI() {
                            const [II, LI] = (0, AI.useState)(null);
                            return (0, AI.useEffect)((() => {
                              let II = !1;
                              return XI ??= Promise.all([eI.e(100), eI.e(102), eI.e(101), eI.e(103), eI.e(99), eI.e(39), eI.e(176)]).then((() => eI(42986))), XI.then((eI => {
                                II || LI(eI)
                              }), (II => {
                                console.error("Could not load the default textures", II), XI = null
                              })), () => {
                                II = !0
                              }
                            }), []), II
                          }
                        }, 7732: (II, LI, eI) => {
                          eI.d(LI, {
                            d: () => uI,
                            h: () => yI
                          });
                          var AI = eI(7735),
                            XI = eI(26);
                          const aI = .25,
                            KI = .85,
                            SI = .02,
                            fI = .01;

                          function GI(II, LI, eI, AI, XI, aI, SI) {
                            const {
                              waveform: fI,
                              pitchHz: GI,
                              attackMs: uI,
                              releaseMs: yI,
                              lowpassHz: TI
                            } = eI, HI = XI + AI.durationMs / 1e3, vI = GI * 2 ** (AI.semitones / 12), cI = II.createOscillator();
                            cI.type = fI, cI.frequency.setValueAtTime(vI, XI), cI.frequency.exponentialRampToValueAtTime(vI * 2 ** (AI.glideSemitones / 12), HI);
                            const JI = XI + Math.min(uI, AI.durationMs) / 1e3,
                              BI = II.createGain();
                            BI.gain.setValueAtTime(0, XI), BI.gain.linearRampToValueAtTime(aI, JI), BI.gain.linearRampToValueAtTime(aI * KI, Math.max(JI, HI - yI / 1e3)), BI.gain.linearRampToValueAtTime(0, HI);
                            const hI = [cI];
                            if (null !== TI) {
                              const LI = II.createBiquadFilter();
                              LI.type = "lowpass", LI.frequency.value = TI, hI.push(LI)
                            }
                            hI.push(BI, LI);
                            for (let KI = 1; KI < hI.length; KI++) hI[KI - 1].connect(hI[KI]);
                            return cI.onended = () => {
                              for (const II of hI.slice(0, -1)) II.disconnect();
                              SI()
                            }, cI.start(XI), cI.stop(HI), cI
                          }

                          function uI(II, LI, eI, AI, XI, KI) {
                            if (0 === AI.length) return KI(), () => {};
                            const uI = aI * eI.volume * XI,
                              yI = II.createGain();
                            yI.connect(LI);
                            const TI = II.currentTime + SI,
                              HI = new Set;
                            for (const aI of AI) {
                              const LI = GI(II, yI, eI, aI, TI + aI.atMs / 1e3, uI * aI.level, (() => {
                                HI.delete(LI), 0 === HI.size && (yI.disconnect(), KI())
                              }));
                              HI.add(LI)
                            }
                            return () => {
                              const LI = II.currentTime;
                              yI.gain.setTargetAtTime(0, LI, fI);
                              for (const II of HI) try {
                                II.stop(LI + 5 * fI)
                              } catch {}
                            }
                          }

                          function yI(II, LI) {
                            var eI;
                            const aI = AI.Howler.ctx,
                              KI = AI.Howler.masterGain;
                            if (!aI || !KI || !XI.e.get("soundOnFromAd")) return () => {};
                            const SI = AI.Howler;
                            return null === (eI = SI._autoResume) || void 0 === eI || eI.call(SI), uI(aI, KI, II, LI, XI.e.get("soundVolume"), (() => {
                              var II;
                              null === (II = SI._autoSuspend) || void 0 === II || II.call(SI)
                            }))
                          }
                        }, 7701: (II, LI, eI) => {
                          eI.d(LI, {
                            d: () => SI,
                            h: () => XI,
                            i: () => fI,
                            l: () => KI,
                            o: () => aI
                          });
                          var AI = eI(2017);
                          const XI = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            aI = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            KI = `${AI.k} lists every page of the Bloxd Code API docs.`;

                          function SI(II, LI) {
                            return `${II.url}${encodeURIComponent(LI.toWellFormed())}`
                          }

                          function fI(II) {
                            const LI = SI(XI, II);
                            return LI.length <= 3e4 ? {
                              url: LI,
                              sendsPrompt: !0
                            } : {
                              url: new URL(XI.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7708: (II, LI, eI) => {
                          function AI(II) {
                            return `#${[0,1,2].map((LI=>Math.round(Math.min(255,Math.max(0,II[LI]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function XI(II) {
                            return [parseInt(II.slice(1, 3), 16), parseInt(II.slice(3, 5), 16), parseInt(II.slice(5, 7), 16)]
                          }
                          eI.d(LI, {
                            d: () => XI,
                            f: () => AI
                          })
                        }, 7735: (II, LI, eI) => {
                          eI.r(LI), eI.d(LI, {
                            Howl: () => XI.Howl,
                            Howler: () => XI.Howler,
                            howlerOutput: () => fI,
                            howlerResumed: () => wI,
                            musicOutput: () => zI,
                            readyAudioContext: () => UI,
                            resumeHowler: () => CI,
                            whenAudioOutput: () => JI
                          });
                          var AI, XI = eI(7740),
                            aI = eI(1119),
                            KI = eI(7046);
                          const SI = XI.Howler,
                            fI = SI;

                          function GI() {
                            var II, LI;
                            if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
                            const eI = navigator.audioSession;
                            let AI;
                            "auto" === (null === eI || void 0 === eI ? void 0 : eI.type) && (eI.type = "ambient");
                            try {
                              AI = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const XI = AI.createGain();
                            XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
                          }
                          SI._mobileUnloaded = !0;
                          const uI = SI.volume.bind(XI.Howler);
                          SI.volume = function() {
                            return GI(), uI(...arguments)
                          };
                          const yI = SI.mute.bind(XI.Howler);
                          SI.mute = II => (GI(), yI(II));
                          const TI = XI.Howl.prototype,
                            HI = TI.init;
                          TI.init = function(II) {
                            return GI(), HI.call(this, II)
                          };
                          let vI = [];
                          const cI = SI._setup;

                          function JI(II) {
                            SI.ctx && SI.masterGain ? II() : vI.push(II)
                          }

                          function BI() {
                            for (; SI._html5AudioPool.length < SI.html5PoolSize;) {
                              const II = new Audio;
                              II._unlocked = !0, SI._releaseHtml5Audio(II)
                            }
                            for (const LI of SI._howls)
                              if (!LI._webAudio)
                                for (const eI of LI._getSoundIds()) {
                                  var II;
                                  const AI = null === (II = LI._soundById(eI)) || void 0 === II ? void 0 : II._node;
                                  AI && !AI._unlocked && (AI._unlocked = !0, AI.load())
                                }
                          }
                          SI._setup = function() {
                            if (null === cI || void 0 === cI || cI.call(this), SI.ctx && SI.masterGain && vI.length > 0) {
                              const LI = vI;
                              vI = [];
                              for (const eI of LI) try {
                                eI()
                              } catch (II) {
                                console.error("Audio output waiter failed", II)
                              }
                            }
                          }, (0, KI.m)() && (SI._unlockAudio = () => {
                            const II = SI.ctx;
                            if (SI._audioUnlocked || !II) return;
                            SI.autoUnlock = !1;
                            const LI = II.createBuffer(1, 1, 22050);
                            SI._scratchBuffer = LI;
                            const eI = new AbortController;
                            let AI = "afterPaint";
                            const XI = () => {
                                var AI;
                                if (SI._audioUnlocked) return;
                                null === (AI = SI._autoResume) || void 0 === AI || AI.call(SI);
                                const XI = II.createBufferSource();
                                XI.buffer = LI, XI.connect(II.destination), XI.start(0), II.resume().catch((() => {})), XI.onended = () => {
                                  XI.disconnect(0), SI._audioUnlocked = !0, eI.abort();
                                  for (const II of SI._howls) II._emit("unlock")
                                }
                              },
                              fI = () => {
                                BI(), XI()
                              },
                              GI = LI => {
                                if (BI(), "inTap" === AI) {
                                  if ("running" === II.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), XI()
                                } else "afterPaint" === AI && (AI = "queued", (0, aI.e)(LI.timeStamp, (() => {
                                  AI = "inTap", XI()
                                })))
                              };
                            for (const aI of ["touchstart", "touchend"]) document.addEventListener(aI, fI, {
                              capture: !0,
                              signal: eI.signal
                            });
                            for (const aI of KI.e) document.addEventListener(aI, GI, {
                              capture: !0,
                              signal: eI.signal
                            })
                          });
                          let hI = 0;
                          const pI = null === (AI = SI._autoSuspend) || void 0 === AI ? void 0 : AI.bind(XI.Howler);

                          function zI() {
                            UI();
                            const {
                              ctx: II,
                              masterGain: LI
                            } = SI;
                            return II && LI ? {
                              ctx: II,
                              destination: LI,
                              holdAwake: II => {
                                var LI, eI;
                                (hI += II ? 1 : -1, II) ? null === (LI = SI._autoResume) || void 0 === LI || LI.call(SI): null === (eI = SI._autoSuspend) || void 0 === eI || eI.call(SI)
                              },
                              sleep: () => {
                                var LI;
                                if (hI > 0 || "suspending" === SI.state || "running" !== II.state) return;
                                dI(), null === (LI = SI._autoSuspend) || void 0 === LI || LI.call(SI);
                                const eI = SI._suspendTimer;
                                if (null === eI || void 0 === eI) return;
                                clearTimeout(eI), SI._suspendTimer = null, SI.state = "suspending";
                                const AI = () => {
                                  var II, LI;
                                  (SI.state = "suspended", SI._resumeAfterSuspend) && (delete SI._resumeAfterSuspend, null === (II = SI._autoResume) || void 0 === II || II.call(SI), null === (LI = SI._autoSuspend) || void 0 === LI || LI.call(SI))
                                };
                                II.suspend().then(AI, AI)
                              },
                              wake: CI
                            } : null
                          }

                          function dI() {
                            SI._suspendTimer && (clearTimeout(SI._suspendTimer), SI._suspendTimer = null)
                          }

                          function CI() {
                            const II = SI.ctx;
                            if (II && "running" !== II.state) {
                              if ("suspending" === SI.state) return SI._resumeAfterSuspend = !0, void II.resume().catch((() => {}));
                              dI(), II.resume().then(mI, (() => {}))
                            }
                          }

                          function wI() {
                            "suspending" !== SI.state ? mI() : SI._resumeAfterSuspend = !0
                          }

                          function mI() {
                            var II;
                            SI.state = "running";
                            for (const LI of SI._howls) LI._emit("resume");
                            null === (II = SI._autoSuspend) || void 0 === II || II.call(SI)
                          }

                          function UI() {
                            var II;
                            (SI.volume(), SI.ctx && SI.autoUnlock) && (null === (II = SI._unlockAudio) || void 0 === II || II.call(SI))
                          }
                          pI && (SI._autoSuspend = () => hI > 0 ? XI.Howler : pI()), Promise.all([eI.e(259), eI.e(258)]).then((() => eI(13265))).catch((II => {
                            console.error("Button click sound failed to load", II)
                          }))
                        }, 7662: (II, LI, eI) => {
                          eI.d(LI, {
                            B: () => sI,
                            E: () => WI,
                            H: () => FI,
                            I: () => hI,
                            J: () => KI,
                            L: () => SI,
                            N: () => UI,
                            e: () => mI,
                            g: () => zI,
                            k: () => nI,
                            n: () => lI,
                            r: () => BI,
                            t: () => CI,
                            v: () => pI,
                            x: () => dI
                          });
                          var AI = eI(7667);
                          const XI = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let aI = XI;

                          function KI(II) {
                            aI = null !== II && void 0 !== II ? II : XI
                          }

                          function SI() {
                            return aI
                          }
                          const fI = new Set,
                            GI = new Set;
                          let uI = -1;
                          const yI = new Set,
                            TI = new Set;
                          let HI = 0,
                            vI = 0;
                          const cI = new Set,
                            JI = new Set;

                          function BI(II) {
                            return fI.add(II), () => {
                              fI.delete(II)
                            }
                          }

                          function hI(II, LI) {
                            for (const AI of fI) try {
                              AI(II)
                            } catch (eI) {
                              LI(eI)
                            }
                          }

                          function pI(II) {
                            return GI.add(II), () => {
                              GI.delete(II)
                            }
                          }

                          function zI(II, LI) {
                            const eI = uI < 0 ? 0 : II - uI;
                            uI = II;
                            for (const XI of GI) try {
                              XI(eI)
                            } catch (AI) {
                              LI(AI)
                            }
                          }

                          function dI(II) {
                            return yI.add(II), () => {
                              yI.delete(II)
                            }
                          }

                          function CI(II) {
                            return TI.add(II), () => {
                              TI.delete(II)
                            }
                          }
                          let wI = 0;

                          function mI(II) {
                            wI += II
                          }

                          function UI() {
                            const II = wI;
                            return wI = 0, II
                          }

                          function sI(II) {
                            return cI.add(II), () => {
                              cI.delete(II)
                            }
                          }

                          function WI(II) {
                            return JI.add(II), () => {
                              JI.delete(II)
                            }
                          }

                          function FI() {
                            HI = 0, vI = 0, uI = -1
                          }

                          function lI(II, LI) {
                            if ("paced" === II) return vI += LI, null;
                            if ("drawn" !== II && "skipped" !== II) return null;
                            const eI = LI + vI;
                            return vI = 0, eI
                          }

                          function nI(II, LI, eI, XI) {
                            const aI = (0, AI.f)(LI),
                              KI = II > 0 ? performance.now() : 0;
                            for (let AI = 0; AI < II; AI++)
                              for (const II of cI) try {
                                II()
                              } catch (SI) {
                                XI(SI)
                              }
                            if (II > 0 && mI(performance.now() - KI), null !== eI) {
                              for (const II of yI) try {
                                II(eI)
                              } catch (SI) {
                                XI(SI)
                              }
                              HI += eI
                            }
                            if ("drawn" === LI) {
                              const II = HI;
                              HI = 0;
                              for (const LI of TI) try {
                                LI(II)
                              } catch (SI) {
                                XI(SI)
                              }
                            }
                            for (const AI of JI) try {
                              AI(II, aI)
                            } catch (SI) {
                              XI(SI)
                            }
                          }
                        }, 7681: (II, LI, eI) => {
                          eI.d(LI, {
                            d: () => fI,
                            h: () => aI,
                            i: () => SI
                          });
                          var AI = eI(4100),
                            XI = eI(7688);

                          function aI(II) {
                            let {
                              action: LI,
                              flags: eI
                            } = II;
                            return "mid-fire" === LI && 0 !== (eI & AI.c.AltLeftClick)
                          }
                          const KI = new Set;

                          function SI(II) {
                            return KI.add(II), () => {
                              KI.delete(II)
                            }
                          }

                          function fI(II) {
                            const LI = XI.e[255 & II];
                            if (void 0 === LI) return;
                            const eI = II >>> 8 & 255,
                              aI = {
                                action: LI,
                                down: 0 !== (eI & AI.c.Down),
                                flags: eI,
                                press: II >>> 16
                              };
                            for (const AI of KI) AI(aI)
                          }
                        }, 7688: (II, LI, eI) => {
                          eI.d(LI, {
                            e: () => XI,
                            h: () => aI,
                            k: () => KI,
                            l: () => AI,
                            n: () => SI
                          });
                          const AI = {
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
                            XI = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            aI = {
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
                            KI = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            SI = [16]
                        }, 7548: (II, LI, eI) => {
                          eI.d(LI, {
                            e: () => SI,
                            i: () => KI,
                            j: () => GI
                          });
                          var AI = eI(4100),
                            XI = eI(4102);
                          const aI = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function KI(II) {
                            return II instanceof HTMLElement && (!!(II.isContentEditable || II instanceof HTMLTextAreaElement || II instanceof HTMLSelectElement) || II instanceof HTMLInputElement && !aI.has(II.type))
                          }

                          function SI(II) {
                            let LI = null;
                            const eI = eI => {
                                const XI = KI(eI);
                                XI !== LI && (LI = XI, II(AI.g.UiCapture, AI.x.Keyboard, 0, 0, XI ? AI.x.Keyboard : 0))
                              },
                              XI = II => {
                                eI(II.target)
                              },
                              aI = II => {
                                eI(II.relatedTarget)
                              },
                              SI = () => {
                                eI(document.activeElement)
                              },
                              fI = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", XI, fI), document.addEventListener("focusout", aI, fI), document.addEventListener("keydown", SI, fI), eI(document.activeElement), () => {
                              document.removeEventListener("focusin", XI, fI), document.removeEventListener("focusout", aI, fI), document.removeEventListener("keydown", SI, fI)
                            }
                          }
                          const fI = new Map;

                          function GI(II, LI) {
                            var eI;
                            let AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            fI.set(AI, (null !== (eI = fI.get(AI)) && void 0 !== eI ? eI : 0) & ~II | LI & II);
                            let aI = 0;
                            for (const XI of fI.values()) aI |= XI;
                            return (0, XI.n)(II, aI & II)
                          }
                        }, 7742: (II, LI, eI) => {
                          function AI(II) {
                            return {
                              notAfter: II
                            }
                          }
                          eI.d(LI, {
                            b: () => fI,
                            e: () => GI,
                            f: () => SI,
                            i: () => AI,
                            k: () => XI,
                            o: () => aI,
                            r: () => KI,
                            v: () => uI,
                            y: () => yI
                          });
                          const XI = AI("\\w$."),
                            aI = AI("\\w.,");

                          function KI(II) {
                            return LI => fI(LI, II)
                          }

                          function SI(II) {
                            return LI => !II.test(LI.input.slice(0, LI.index))
                          }

                          function fI(II, LI) {
                            return II.index > 0 && new RegExp(`[${LI}]`).test(II.input[II.index - 1])
                          }

                          function GI(II, LI, eI) {
                            return function(II) {
                              return void 0 !== II && "function" !== typeof II
                            }(eI) ? function(II, LI, eI) {
                              const AI = LI.flags.replace(/[gy]/g, ""),
                                XI = new RegExp(`[^${eI}](?:${LI.source})`, `${AI}g`),
                                aI = [],
                                KI = eI => {
                                  const AI = eI.index + eI[0].length;
                                  return ("" === eI[0] ? TI(II, LI, AI) : AI) - 1
                                },
                                SI = new RegExp(`(?:${LI.source})`, `${AI}y`).exec(II);
                              if (SI) {
                                if (aI.push(SI), !LI.global) return aI;
                                XI.lastIndex = KI(SI)
                              }
                              for (let fI = XI.exec(II); fI; fI = XI.exec(II)) {
                                const eI = TI(II, LI, fI.index) - fI.index;
                                if (fI[0] = fI[0].slice(eI), fI.index += eI, aI.push(fI), !LI.global) break;
                                XI.lastIndex = KI(fI)
                              }
                              return aI
                            }(II, LI, eI.notAfter) : function(II, LI, eI) {
                              const AI = new RegExp(LI.source, `${LI.flags.replace(/[gy]/g,"")}g`),
                                XI = [];
                              for (let aI = AI.exec(II); aI; aI = AI.exec(II))
                                if (!eI || eI(aI)) {
                                  if (XI.push(aI), !LI.global) break;
                                  "" === aI[0] && (AI.lastIndex = TI(II, LI, AI.lastIndex))
                                } else AI.lastIndex = TI(II, LI, aI.index);
                              return XI
                            }(II, LI, eI)
                          }

                          function uI(II, LI, eI, AI) {
                            let XI = "",
                              aI = 0;
                            for (const KI of GI(II, LI, eI)) XI += II.slice(aI, KI.index) + AI(KI), aI = KI.index + KI[0].length;
                            return XI + II.slice(aI)
                          }

                          function yI(II, LI, eI) {
                            const AI = [];
                            let XI = 0;
                            for (const aI of GI(II, LI, eI)) AI.push(II.slice(XI, aI.index)), XI = aI.index + aI[0].length;
                            return [...AI, II.slice(XI)]
                          }

                          function TI(II, LI, eI) {
                            var AI;
                            return eI + (LI.unicode && (null !== (AI = II.codePointAt(eI)) && void 0 !== AI ? AI : 0) > 65535 ? 2 : 1)
                          }
                        }, 7750: (II, LI, eI) => {
                          eI.d(LI, {
                            D: () => CI,
                            F: () => aI,
                            H: () => SI,
                            I: () => KI,
                            M: () => AI,
                            O: () => TI,
                            P: () => uI,
                            R: () => dI,
                            S: () => yI,
                            V: () => GI,
                            d: () => cI,
                            f: () => BI,
                            g: () => JI,
                            i: () => HI,
                            l: () => zI,
                            p: () => vI,
                            s: () => wI,
                            v: () => fI,
                            z: () => XI
                          });
                          const AI = ["forest", "desert", "water", "night", "cave"];
                          const XI = {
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
                            aI = ["popular", "updated", "newest"],
                            KI = 3,
                            SI = 32,
                            fI = 300;

                          function GI(II, LI) {
                            return II.slice(0, LI).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const uI = 64,
                            yI = 512,
                            TI = 18e5;

                          function HI(II) {
                            const LI = II,
                              eI = null === LI || void 0 === LI ? void 0 : LI.files;
                            return "number" === typeof(null === LI || void 0 === LI ? void 0 : LI.apiVersion) && "string" === typeof LI.name && (null === LI.author || "string" === typeof LI.author) && (void 0 === LI.keepCircleShadows || "boolean" === typeof LI.keepCircleShadows) && "object" === typeof eI && null !== eI && Object.values(eI).every((II => "string" === typeof II))
                          }

                          function vI(II, LI) {
                            return {
                              apiVersion: LI.apiVersion,
                              name: II.name,
                              author: II.ownerName,
                              description: II.description || null,
                              keepCircleShadows: !0 === LI.keepCircleShadows
                            }
                          }
                          const cI = "Bloxdhub",
                            JI = "https://bloxdhub.com/shaders";

                          function BI(II) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
                          }
                          const hI = "Screenshot generation failed.",
                            pI = "Its screenshots couldn't be generated:";

                          function zI(II) {
                            var LI;
                            return II === hI || null !== (LI = null === II || void 0 === II ? void 0 : II.startsWith(pI)) && void 0 !== LI && LI
                          }

                          function dI(II, LI) {
                            return `shaderPacks/${II}/${LI}.json`
                          }

                          function CI(II, LI, eI, AI) {
                            return null === LI.renderId ? wI(II, LI.baselineVersion, eI, AI) : `${II}/${function(II,LI,eI,AI){return`shaderPacks/${II}/${LI}/${eI}-${AI}.webp`}(LI.packId,LI.renderId,eI,AI)}`
                          }

                          function wI(II, LI, eI, AI) {
                            return `${II}/${function(II,LI,eI){return`shaderPacks/baseline/${II}/${LI}-${eI}.webp`}(LI,eI,AI)}`
                          }
                        }, 7716: (II, LI, eI) => {
                          eI.d(LI, {
                            e: () => AI
                          });
                          const AI = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 7625: II => {
                          II.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 7633: II => {
                          II.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 7630: II => {
                          II.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const II in modules) Object.freeze(modules[II]);