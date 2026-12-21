export const id = 108;
export const ids = [108, 126];
export const modules = {
    7735: (EE, mE, XE) => {
        XE.r(mE), XE.d(mE, {
          default: () => UU
        });
        var uE = XE(86),
          OE = XE(1392),
          pE = XE.n(OE),
          lE = XE(2054),
          UE = XE(2059),
          DE = XE(25),
          qE = XE(105),
          CE = XE(7741),
          IE = XE(7755),
          cE = XE(7763),
          LE = XE(5388),
          ME = XE(1412);
        const eE = "/textures/docs/icons";

        function AE(EE) {
          let {
            name: mE,
            isTinted: XE,
            className: uE,
            style: OE
          } = EE;
          const lE = `${eE}/${mE}.png`;
          return XE ? (0, ME.jsxs)("span", {
            className: pE()("DocsPixelIcon", "Tinted", uE),
            "aria-hidden": "true",
            style: OE,
            children: [(0, ME.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${lE}")`,
                WebkitMaskImage: `url("${lE}")`
              }
            }), (0, ME.jsx)("img", {
              src: lE,
              alt: ""
            })]
          }) : (0, ME.jsx)("img", {
            className: pE()("DocsPixelIcon", uE),
            src: lE,
            alt: "",
            "aria-hidden": "true",
            style: OE
          })
        }
        const PE = 1500;

        function oE() {
          const [EE, mE] = (0, uE.useState)(null);
          (0, uE.useEffect)((() => {
            if (null === EE) return;
            const XE = setTimeout((() => {
              mE(null)
            }), PE);
            return () => {
              clearTimeout(XE)
            }
          }), [EE]);
          return [EE, EE => {
            (0, LE.e)(EE).then((() => {
              mE({
                text: EE,
                failed: !1
              })
            }), (XE => {
              console.error("Could not copy to the clipboard", XE), mE({
                text: EE,
                failed: !0
              })
            }))
          }]
        }

        function JE(EE) {
          let {
            text: mE,
            label: XE,
            className: uE
          } = EE;
          const [OE, lE] = oE(), UE = !1 === (null === OE || void 0 === OE ? void 0 : OE.failed);
          return (0, ME.jsxs)("button", {
            type: "button",
            className: pE()("DocsCopyButton", uE, {
              Copied: UE
            }),
            title: "Copy to clipboard",
            "aria-label": XE ? void 0 : `Copy ${mE}`,
            onClick: EE => {
              EE.stopPropagation(), lE(mE)
            },
            children: [(0, ME.jsx)(AE, {
              name: UE ? "check" : "copy"
            }), XE && (0, ME.jsx)("span", {
              children: UE ? "Copied" : null !== OE && void 0 !== OE && OE.failed ? "Copy failed" : XE
            })]
          })
        }
        const TE = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          yE = new RegExp(`(?:${TE}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function bE(EE, mE) {
          let XE = "",
            uE = 0;
          for (; uE < EE.length;) {
            var OE;
            const pE = null !== (OE = EE[uE - 1]) && void 0 !== OE ? OE : " ",
              lE = !/[\w`#.]/.test(pE) ? HE(EE, uE, mE) : 0;
            lE > 0 ? (XE += `\`${EE.slice(uE,uE+lE)}\``, uE += lE) : (XE += EE[uE], uE++)
          }
          return XE
        }

        function HE(EE, mE, XE) {
          var uE;
          const OE = EE.slice(mE),
            pE = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(OE);
          if (pE) return pE[0].length;
          const lE = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(OE);
          if (lE) return lE[0].length;
          yE.lastIndex = 0;
          const UE = yE.exec(OE);
          if (UE) return UE[0].length + jE(OE, UE[0].length);
          const DE = /^!?([A-Za-z_]\w*)/.exec(OE);
          if (!DE) return 0;
          const qE = DE[1],
            CE = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(qE);
          let IE = DE[0].length;
          if ((CE || /^[a-z]/.test(qE)) && "*" === OE[IE] && !/\w/.test(null !== (uE = OE[IE + 1]) && void 0 !== uE ? uE : "")) return IE + 1;
          const cE = /^<[\w<>, ]*>/.exec(OE.slice(IE)),
            LE = IE + (cE && XE.has(qE) ? cE[0].length : 0),
            ME = jE(OE, LE);
          if (ME > 0 && (CE || XE.has(qE))) IE = LE + ME;
          else if (!CE && ! function(EE, mE) {
              return mE.has(EE) && !hE.has(EE) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(EE)
            }(qE, XE)) return 0;
          const eE = /^(?:\.[A-Za-z_]\w*)+/.exec(OE.slice(IE));
          return IE + (eE ? eE[0].length : 0)
        }
        const hE = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function jE(EE, mE) {
          if ("(" !== EE[mE]) return 0;
          let XE = 0;
          for (let uE = mE; uE < EE.length; uE++)
            if ("(" === EE[uE]) XE++;
            else if (")" === EE[uE] && (XE--, 0 === XE)) return uE - mE + 1;
          return 0
        }

        function zE(EE, mE) {
          const XE = [];
          let uE = [],
            OE = [],
            pE = !1;
          const lE = () => {
              uE.length > 0 && (XE.push(bE(uE.join(" "), mE)), uE = [])
            },
            UE = () => {
              OE.length > 0 && (XE.push(OE.map((EE => `- ${bE(EE,mE)}`)).join("\n")), OE = []), pE = !1
            };
          for (const DE of EE) {
            const EE = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(DE);
            "" === DE.trim() ? (lE(), UE()) : DE.startsWith("- ") ? (lE(), OE.push(DE.slice(2))) : EE ? (lE(), OE.push(`**${EE[1]}**: ${EE[2]}`)) : /^\s/.test(DE) && OE.length > 0 ? OE[OE.length - 1] += ` ${DE.trim()}` : pE ? OE.push(DE) : /^\w+:$/.test(DE) && 0 === uE.length ? (UE(), uE.push(DE), lE(), pE = !0) : (UE(), uE.push(DE))
          }
          return lE(), UE(), XE.join("\n\n")
        }
        CE.d.registerLanguage("javascript", IE.c), CE.d.registerLanguage("typescript", cE.b), CE.d.registerLanguage("wgsl", (function(EE) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [EE.C_LINE_COMMENT_MODE, EE.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${TE}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const QE = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          SE = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          iE = 24;

        function sE(EE) {
          let {
            code: mE,
            lang: XE,
            compact: OE = !1
          } = EE;
          const lE = (0, uE.useMemo)((() => function(EE, mE) {
              const XE = QE[mE];
              return XE ? CE.d.highlight(EE, {
                language: XE
              }).value : EE.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(mE, XE)), [mE, XE]),
            UE = mE.split("\n").length,
            DE = !OE && UE > iE + 6,
            [qE, IE] = (0, uE.useState)(!1),
            cE = QE[XE];
          return (0, ME.jsxs)("div", {
            className: pE()("DocsCodeBlock", {
              Compact: OE,
              Collapsed: DE && !qE
            }),
            children: [!OE && (0, ME.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, ME.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: cE ? SE[cE] : "Text"
              }), (0, ME.jsx)(JE, {
                text: mE,
                label: "Copy"
              })]
            }), (0, ME.jsx)("pre", {
              children: (0, ME.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: lE
                }
              })
            }), DE && (0, ME.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": qE,
              onClick: () => {
                IE(!qE)
              },
              children: [(0, ME.jsx)(AE, {
                name: qE ? "chevron-up" : "chevron-down"
              }), qE ? "Show less" : `Show all ${UE} lines`]
            })]
          })
        }
        var RE = XE(7804);
        var BE = XE(7771);
        const fE = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function KE(EE) {
          const mE = new Map;
          let XE, uE = [],
            OE = !1;
          const pE = () => {
            XE && mE.set(XE.name, XE.lines.join("\n").trimEnd())
          };
          for (const lE of EE.split("\n")) {
            const EE = lE.match(fE);
            OE || lE.startsWith("/*") ? (OE || (pE(), XE = void 0), uE.push(lE), OE = !lE.includes("*/")) : EE ? (pE(), XE = {
              name: EE[1],
              lines: [...uE, lE]
            }, uE = []) : XE && (lE.startsWith(" ") || lE.startsWith("\t") || /^[}\])|]/.test(lE)) ? XE.lines.push(lE) : XE && "" !== lE.trim() && (pE(), XE = void 0)
          }
          return pE(), mE
        }
        var gE = XE(7789),
          WE = XE(7796),
          xE = XE(7799);
        const NE = "# Block Textures\n\nThe 1018 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          FE = "bloxdTextureId",
          wE = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let GE = null;

        function vE() {
          return GE ??= function(EE) {
            var mE, XE;
            const uE = EE.replace(/\r\n/g, "\n").split("\n"),
              OE = uE.findIndex((EE => EE.startsWith("|")));
            if (-1 === OE) throw new Error("BLOCK_TEXTURES.md has no table");
            const pE = uE.slice(0, OE),
              lE = null === (mE = /^# (.+)$/.exec(null !== (XE = pE[0]) && void 0 !== XE ? XE : "")) || void 0 === mE ? void 0 : mE[1];
            if (!lE) throw new Error("BLOCK_TEXTURES.md has no title");
            const UE = uE.slice(OE + 2).filter((EE => EE.startsWith("|"))).map((EE => {
              var mE;
              const XE = wE.exec(EE);
              if (!XE) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${EE}`);
              return {
                name: XE[1],
                file: XE[2],
                frames: null !== (mE = XE[3]) && void 0 !== mE ? mE : XE[4] ? `to ${XE[4]}` : null,
                blocks: XE[5]
              }
            }));
            return {
              title: lE,
              intro: pE.slice(1).join("\n").trim(),
              textures: UE
            }
          }(NE), GE
        }

        function nE() {
          return vE().textures
        }

        function VE(EE) {
          return `texture-${EE.slice(FE.length)}`
        }
        const YE = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function kE(EE) {
          return /^fn\b/.test(EE) ? "eI" : /^struct\b/.test(EE) ? "struct" : "const"
        }
        const rE = /^fn (bloxd\w+)\(/;

        function ZE(EE) {
          return EE.replace(/^\/\/ ?/, "")
        }

        function dE(EE) {
          const mE = EE.replace(/\r\n/g, "\n").split("\n"),
            XE = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let uE = [],
            OE = null,
            pE = null,
            lE = -2,
            UE = 0;
          const DE = (EE, mE, UE, DE, qE) => {
            const CE = XE.declarations.at(-1);
            var IE;
            "eI" !== EE || null !== OE || 0 !== uE.length || "eI" !== (null === CE || void 0 === CE ? void 0 : CE.kind) || !CE.names.includes(mE) && lE !== DE - 1 || CE.condition !== pE ? (XE.declarations.push({
              kind: EE,
              names: [mE],
              doc: null !== (IE = OE) && void 0 !== IE ? IE : [],
              notes: uE,
              code: UE,
              condition: pE
            }), uE = []) : (CE.code.push(...lE === DE - 1 ? [] : [""], ...UE), CE.names.includes(mE) || CE.names.push(mE));
            OE = null, lE = qE
          };
          for (; UE < mE.length;) {
            const EE = mE[UE];
            if (EE.startsWith("//")) {
              var qE;
              const EE = UE,
                pE = [];
              for (; UE < mE.length && mE[UE].startsWith("//");) pE.push(ZE(mE[UE])), UE++;
              if (pE.every((EE => rE.test(EE)))) {
                pE.forEach(((mE, XE) => {
                  DE("hook", rE.exec(mE)[1], [mE], EE + XE, EE + XE)
                }));
                continue
              }
              const lE = null !== (qE = mE[UE]) && void 0 !== qE ? qE : "";
              "" === lE.trim() || lE.startsWith("#") ? 0 === XE.declarations.length && 0 === uE.length && "" === lE.trim() ? XE.intro.push(pE) : uE.push(pE) : OE = pE;
              continue
            }
            if ("" === EE.trim()) {
              UE++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(EE)) {
              pE = EE.trim(), UE++;
              continue
            }
            if ("#endif" === EE.trim()) {
              pE = null, UE++;
              continue
            }
            const lE = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(EE);
            if (lE) {
              var CE;
              OE = lE[2] ? [lE[2]] : null !== (CE = OE) && void 0 !== CE ? CE : [], DE("define", lE[1], [`#define ${lE[1]}`], UE, UE), UE++;
              continue
            }
            const IE = YE.exec(EE);
            if (!IE) throw new Error(`Unexpected line ${UE+1} of a kit .wgsl file: ${EE}`);
            const cE = UE,
              LE = [EE],
              ME = !EE.endsWith("{");
            if (!ME)
              do {
                if (UE++, UE >= mE.length) throw new Error(`${IE[1]}, from line ${cE+1}, never closes`);
                LE.push(mE[UE])
              } while ("}" !== mE[UE]);
            const eE = ME ? [EE.replace(/\s*\{ \.\.\. \}$/, "")] : LE;
            DE(kE(EE), IE[1], eE, cE, UE), UE++
          }
          return XE.endNotes = uE, XE
        }

        function aE(EE) {
          const mE = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? EE.doc.map((EE => `// ${EE}`)) : [], ...EE.code];
          return (EE.condition ? [EE.condition, ...mE, "#endif"] : mE).join("\n")
        }

        function tE(EE) {
          var mE, XE, uE;
          const [OE, ...pE] = EE.split(/^(?=## )/m);
          return {
            title: null !== (mE = null === (XE = /^# (.+)$/m.exec(OE)) || void 0 === XE || null === (uE = XE[1]) || void 0 === uE ? void 0 : uE.trim()) && void 0 !== mE ? mE : "",
            intro: OE.replace(/^# .+\n/m, "").trim(),
            groups: pE.map((EE => {
              var mE;
              const XE = EE.indexOf("\n"),
                uE = EE.slice(3, -1 === XE ? void 0 : XE).trim();
              let OE = -1 === XE ? "" : EE.slice(XE + 1);
              const pE = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(OE);
              return pE && (OE = OE.slice(pE[0].length)), {
                heading: uE,
                from: pE ? null !== (mE = pE[1]) && void 0 !== mE ? mE : "end" : null,
                prose: OE.trim()
              }
            }))
          }
        }

        function Em(EE) {
          var mE;
          const {
            guide: XE,
            declarations: uE,
            functionNames: OE
          } = EE, pE = EE => EE.map((EE => zE(EE, OE))), lE = new Map;
          let UE = -1;
          for (const cE of XE.groups) {
            if (null === cE.from || "end" === cE.from) continue;
            const EE = uE.findIndex((EE => EE.names.includes(cE.from)));
            if (-1 === EE) throw new Error(`"${XE.title}" starts its group "${cE.heading}" at ${cE.from}, which it doesn't show`);
            if (EE <= UE) throw new Error(`"${XE.title}"'s group "${cE.heading}" starts before the group above it`);
            lE.set(cE.heading, EE), UE = EE
          }
          if (uE.length > 0 && (0 === lE.size || 0 !== Math.min(...lE.values()))) throw new Error(`"${XE.title}" has no group for ${uE[0].names[0]}`);
          const DE = [...lE.values()].sort(((EE, mE) => EE - mE)),
            qE = [];
          for (const cE of XE.groups) {
            const mE = [`## ${cE.heading}`];
            var CE;
            if ("end" === cE.from) mE.push(...pE(null !== (CE = EE.endNotes) && void 0 !== CE ? CE : []));
            const XE = lE.get(cE.heading),
              OE = [];
            if (void 0 !== XE) {
              const lE = DE.find((EE => EE > XE));
              uE.slice(XE, lE).forEach(((XE, uE) => {
                var lE, UE;
                0 === uE && mE.push(...pE(XE.notes), ...pE(null !== (lE = null === (UE = EE.groupNotes) || void 0 === UE ? void 0 : UE.call(EE, XE)) && void 0 !== lE ? lE : []));
                OE.push(mm(XE, 0 === uE ? [] : XE.notes, EE))
              }))
            }
            mE.push(cE.prose, ...OE), qE.push(mE.filter(Boolean).join("\n\n"))
          }
          const IE = [XE.intro, ...pE(null !== (mE = EE.intro) && void 0 !== mE ? mE : [])];
          return [`# ${XE.title}`, IE.filter(Boolean).join("\n\n"), ...qE].join("\n\n") + "\n"
        }

        function mm(EE, mE, XE) {
          var uE, OE;
          const pE = null !== (uE = null === (OE = XE.source) || void 0 === OE ? void 0 : OE.call(XE, EE)) && void 0 !== uE ? uE : aE(EE),
            lE = [EE.doc, ...mE].filter((EE => EE.length > 0)).map((EE => zE(EE, XE.functionNames)));
          return [`### ${EE.names.join(", ")}`, `\`\`\`wgsl\n${pE}\n\`\`\``, ...lE].join("\n\n")
        }
        const Xm = new WeakMap;

        function um(EE) {
          let mE = Xm.get(EE);
          if (!mE) {
            mE = {
              intro: [],
              cards: []
            };
            for (const XE of EE.blocks) "heading" === XE.kind && 3 === XE.level ? mE.cards.push({
              heading: XE,
              blocks: []
            }) : mE.cards.length > 0 ? mE.cards[mE.cards.length - 1].blocks.push(XE) : mE.intro.push(XE);
            Xm.set(EE, mE)
          }
          return mE
        }

        function Om(EE, mE, XE) {
          return EE.toLowerCase().includes(XE) || mE.some((EE => (0, RE.j)(EE).toLowerCase().includes(XE)))
        }

        function pm(EE, mE) {
          const {
            cards: XE
          } = um(EE);
          return !mE || EE.heading.text.toLowerCase().includes(mE) ? XE : XE.filter((EE => Om(EE.heading.text, EE.blocks, mE)))
        }
        const lm = "shaders",
          Um = "shaders";
        let Dm = null;

        function qm() {
          return Dm ??= {
            api: dE(gE),
            wgsl: dE(WE),
            defaultPack: dE(xE)
          }, Dm
        }

        function Cm() {
          const {
            api: EE,
            wgsl: mE
          } = qm();
          return new Set([...EE.declarations, ...mE.declarations].filter((EE => "eI" === EE.kind || "hook" === EE.kind)).flatMap((EE => EE.names)))
        }
        const Im = {
            define: 0,
            const: 1,
            struct: 2
          },
          cm = [{
            id: lm,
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
            build: EE => {
              const {
                api: mE,
                defaultPack: XE
              } = qm(), [uE, ...OE] = mE.declarations.filter((EE => "hook" === EE.kind)), pE = new Map(XE.declarations.map((EE => [EE.names[0], EE])));
              return Em({
                guide: tE(EE),
                intro: uE.notes,
                declarations: [{
                  ...uE,
                  notes: []
                }, ...OE],
                functionNames: Cm(),
                source: EE => {
                  const mE = pE.get(EE.names[0]);
                  return mE ? aE(mE, !0) : aE(EE)
                },
                groupNotes: EE => {
                  const mE = pE.get(EE.names[0]);
                  return mE && mE.notes.length > 0 ? [mE.notes[mE.notes.length - 1]] : []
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
            build: EE => {
              const {
                api: mE
              } = qm();
              return Em({
                guide: tE(EE),
                declarations: mE.declarations.filter((EE => "eI" === EE.kind)),
                intro: mE.intro,
                functionNames: Cm()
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
            build: EE => {
              const {
                api: mE
              } = qm(), XE = mE.declarations.filter((EE => void 0 !== Im[EE.kind])).sort(((EE, mE) => Im[EE.kind] - Im[mE.kind]));
              return Em({
                guide: tE(EE),
                declarations: XE,
                functionNames: Cm()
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
            build: EE => {
              const {
                wgsl: mE
              } = qm();
              return Em({
                guide: tE(EE),
                declarations: mE.declarations,
                intro: mE.intro,
                endNotes: mE.endNotes,
                functionNames: Cm()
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
                title: EE,
                intro: mE,
                textures: XE
              } = vE(), uE = new Map;
              for (const pE of XE) {
                var OE;
                const EE = pE.name.charAt(FE.length).toUpperCase();
                uE.set(EE, [...null !== (OE = uE.get(EE)) && void 0 !== OE ? OE : [], pE])
              }
              return [`# ${EE}`, mE, ...[...uE].map((EE => {
                let [mE, XE] = EE;
                return [`## ${mE}`, "| Name | File | Blocks |\n|---|---|---|\n" + XE.map((EE => {
                  const mE = EE.frames ? ` (${EE.frames})` : "";
                  return `| \`${EE.name}\` | \`${EE.file}\`${mE} | ${EE.blocks} |`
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
          Lm = Object.fromEntries(cm.flatMap((EE => EE.file ? [
            [EE.file, EE.id]
          ] : []))),
          Mm = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function em(EE) {
          return "methods" === EE || "callbacks" === EE || "settings" === EE
        }
        const Am = {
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
              setterSnippet: (EE, mE) => `api.setClientOption(playerId, "${EE}", ${mE})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (EE, mE) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${EE}", ${mE})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (EE, mE) => `api.setMobSetting(mobId, "${EE}", ${mE})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (EE, mE) => `api.setVehicleSetting(vehicleId, "${EE}", ${mE})`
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
          Pm = {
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

        function om(EE) {
          return EE.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function Jm(EE) {
          let mE = !1;
          return EE.split("\n").map((EE => (EE.startsWith("```") && (mE = !mE), !mE && /^#{3,} /.test(EE) ? EE.slice(1) : EE))).join("\n")
        }

        function Tm(EE, mE, XE) {
          const uE = XE.trimStart(),
            OE = uE.search(/\n\s*\n/);
          if (-1 === OE) throw new Error(`The "${EE}" How-To has a ${mE} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: mE,
            note: uE.slice(0, OE).replace(/\s*\n\s*/g, " ")
          }, uE.slice(OE).trimStart()]
        }

        function ym(EE) {
          return "readme" === EE ? "getting-started" : om(EE)
        }
        const bm = "## Glossary of Referenced Types";
        const Hm = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...BE.b.flatMap((EE => {
            const mE = {
              id: EE.id,
              slug: ym(EE.id),
              section: "codeApi",
              title: EE.title,
              markdown: EE.content,
              ...Am[EE.id]
            };
            if ("readme" === EE.id) return function(EE) {
              const mE = EE.markdown.indexOf(bm),
                XE = EE.markdown.indexOf("\n```", mE),
                uE = EE.markdown.indexOf("\n```", XE + 1);
              if (-1 === mE || -1 === XE || -1 === uE) throw new Error(`Getting started has no "${bm}" section with a code block`);
              const OE = EE.markdown.slice(mE + 31, XE).trim(),
                pE = [...KE(EE.markdown.slice(EE.markdown.indexOf("\n", XE + 1) + 1, uE))].map((EE => {
                  let [mE, XE] = EE;
                  return `## ${mE}\n\n\`\`\`ts\n${XE}\n\`\`\`\n`
                })),
                lE = EE.markdown.slice(EE.markdown.indexOf("\n", uE + 1) + 1);
              return [{
                ...EE,
                markdown: `${EE.markdown.slice(0,mE)}${lE}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${OE}\n\n${pE.join("\n")}`
              }]
            }(mE);
            if ("howTo" === EE.id) {
              const {
                parent: EE,
                guides: XE
              } = function(EE) {
                const [mE, ...XE] = EE.markdown.split(/^(?=## )/m), uE = [mE], OE = [];
                for (const lE of XE) {
                  var pE;
                  const mE = lE.indexOf("\n"),
                    XE = lE.slice(3, mE).trim(),
                    UE = lE.slice(mE + 1);
                  if (!UE.includes("```")) {
                    uE.push(lE);
                    continue
                  }
                  const {
                    badge: DE,
                    ...qE
                  } = null !== (pE = Pm[XE]) && void 0 !== pE ? pE : {
                    icon: "lightbulb",
                    summary: `How to use ${XE.toLowerCase()} in World Code.`
                  }, [CE, IE] = DE ? Tm(XE, DE, UE) : [void 0, UE];
                  OE.push({
                    section: EE.section,
                    id: `${EE.id}${XE.split(/[^A-Za-z0-9]+/).map((EE=>EE.charAt(0).toUpperCase()+EE.slice(1))).join("")}`,
                    slug: `${EE.slug}-${om(XE)}`,
                    title: XE,
                    layout: "article",
                    sourceAnchor: (0, RE.v)(XE),
                    markdown: `# ${XE}\n\n${Jm(IE)}`,
                    badge: CE,
                    ...qE
                  })
                }
                return {
                  parent: {
                    ...EE,
                    markdown: uE.join(""),
                    childPageIds: OE.map((EE => EE.id))
                  },
                  guides: OE
                }
              }(mE);
              return [EE, ...XE]
            }
            return [mE]
          })), ... function() {
            const EE = cm.map((EE => {
              var mE, XE;
              let {
                id: uE,
                file: OE,
                path: pE,
                source: lE,
                build: UE,
                ...DE
              } = EE;
              const qE = function(EE) {
                  return EE.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((EE, mE, XE) => {
                    var uE;
                    const OE = null !== (uE = Lm[mE]) && void 0 !== uE ? uE : Mm[mE];
                    if (!OE) throw new Error(`A link to ${mE}, which isn't a docs page`);
                    return `](#${OE}${XE?`-${XE}`:""})`
                  }))
                }(null !== lE && void 0 !== lE ? lE : ""),
                CE = function(EE) {
                  return EE.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${Lm["BLOCK_TEXTURES.md"]})`)
                }(UE ? UE(qE) : qE),
                IE = null === (mE = /^# (.+)$/m.exec(CE)) || void 0 === mE || null === (XE = mE[1]) || void 0 === XE ? void 0 : XE.trim();
              if (!IE) throw new Error(`The shader docs page ${uE} has no # title`);
              return {
                id: uE,
                slug: pE ? `${Um}/${pE}` : Um,
                title: IE,
                markdown: CE,
                section: "shaders",
                ...DE
              }
            }));
            return EE[0].cardPageIds = EE.slice(1).map((EE => EE.id)), EE
          }()],
          hm = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...Hm.filter((EE => void 0 !== EE.sourceAnchor)).map((EE => EE.id))]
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
            pageIds: Hm.filter((EE => "shaders" === EE.section)).map((EE => EE.id))
          }];

        function jm(EE) {
          return Hm.find((mE => mE.id === EE))
        }
        const zm = new Map;

        function Qm(EE) {
          let mE = zm.get(EE.id);
          return mE || (mE = (0, RE.B)(EE.markdown, "changelog" === EE.layout ? 3 : 2), zm.set(EE.id, mE)), mE
        }

        function Sm(EE, mE) {
          return Qm(EE).sections.some((EE => EE.heading.anchor === mE || EE.blocks.some((EE => "heading" === EE.kind && EE.anchor === mE))))
        }

        function im(EE) {
          const [mE, ...XE] = EE.replace(/^#/, "").split("-"), uE = Hm.find((EE => EE.id === mE));
          if (!uE) return null;
          const OE = XE.length > 0 ? (0, RE.v)(XE.join("-")) : "";
          for (const lE of null !== (pE = uE.childPageIds) && void 0 !== pE ? pE : []) {
            var pE;
            const EE = jm(lE);
            if (EE.sourceAnchor === OE) return {
              page: EE,
              anchor: ""
            };
            if (Sm(EE, OE)) return {
              page: EE,
              anchor: OE
            }
          }
          return {
            page: uE,
            anchor: OE
          }
        }
        const sm = {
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

        function Rm(EE, mE) {
          let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const uE = mE.slug ? `${EE}/${mE.slug}` : EE;
          return XE ? `${uE}#${XE}` : uE
        }
        var Bm = XE(7807);
        const fm = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Km = new Set(["GameApi", "Console", "_TypeOf"]),
          gm = 4;

        function Wm(EE) {
          let mE = EE.length;
          for (; mE > 0 && "" === EE[mE - 1].trim();) mE--;
          return EE.slice(0, mE)
        }

        function xm(EE) {
          var mE;
          const XE = Wm(EE);
          if (null === (mE = XE.at(-1)) || void 0 === mE || !mE.trimEnd().endsWith("*/")) return {
            lines: XE,
            doc: ""
          };
          const uE = XE.findLastIndex((EE => EE.startsWith("/**")));
          return -1 === uE ? {
            lines: XE,
            doc: ""
          } : {
            lines: Wm(XE.slice(0, uE)),
            doc: XE.slice(uE).join("\n")
          }
        }

        function Nm(EE) {
          var mE;
          const XE = EE.split("\n"),
            uE = XE.flatMap(((EE, mE) => fm.test(EE) ? [mE] : []));
          let OE = xm(XE.slice(0, null !== (mE = uE[0]) && void 0 !== mE ? mE : XE.length)).doc;
          return uE.map(((EE, mE) => {
            var pE;
            const lE = xm(XE.slice(EE, null !== (pE = uE[mE + 1]) && void 0 !== pE ? pE : XE.length)),
              UE = {
                name: XE[EE].match(fm)[1],
                doc: OE,
                lines: lE.lines
              };
            return OE = lE.doc, UE
          }))
        }

        function Fm(EE) {
          var mE;
          const XE = EE.match(/^readonly \[([\s\S]*)\]$/);
          return XE ? null !== (mE = XE[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== mE ? mE : [] : null
        }

        function wm(EE) {
          if (!EE.startsWith("{") || !EE.endsWith("}")) return null;
          const mE = {
              keys: [],
              values: []
            },
            XE = EE => {
              const XE = EE.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              XE && (mE.keys.push(XE[1].startsWith('"') ? XE[1] : `"${XE[1]}"`), mE.values.push(XE[2].trim()))
            };
          let uE = 0,
            OE = "";
          for (const pE of EE.slice(1, -1)) "{[(".includes(pE) ? uE++ : "}])".includes(pE) && uE--, ";" === pE && 0 === uE ? (XE(OE), OE = "") : OE += pE;
          return XE(OE), mE
        }

        function Gm(EE) {
          return EE.length > gm ? `\n\t| ${EE.join("\n\t| ")}` : EE.join(" | ")
        }

        function nm(EE, mE) {
          const XE = function(EE, mE) {
            return EE.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((EE, XE) => {
              var uE;
              const OE = null === (uE = mE.get(XE)) || void 0 === uE ? void 0 : uE.object;
              return OE ? Gm(OE.values) : EE
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((EE, XE) => {
              var uE, OE;
              const pE = null === (uE = mE.get(XE)) || void 0 === uE || null === (OE = uE.object) || void 0 === OE ? void 0 : OE.values.map(Fm);
              return null !== pE && void 0 !== pE && pE.every((EE => null !== EE)) ? Gm([...new Set(pE.flat())]) : EE
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((EE, XE) => {
              var uE;
              const OE = null === (uE = mE.get(XE)) || void 0 === uE ? void 0 : uE.members;
              return OE ? Gm(OE) : EE
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((EE, XE) => {
              var uE;
              const OE = null === (uE = mE.get(XE)) || void 0 === uE ? void 0 : uE.object;
              return OE ? Gm(OE.keys) : EE
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((EE, XE) => {
              var uE, OE;
              return null !== (uE = null === (OE = mE.get(XE)) || void 0 === OE ? void 0 : OE.text) && void 0 !== uE ? uE : EE
            }))
          }(EE.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), mE);
          return [EE.doc, XE].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function Vm(EE) {
          const mE = Nm(EE),
            XE = function(EE) {
              const mE = new Map,
                XE = EE.find((EE => "_TypeOf" === EE.name));
              let uE = null;
              const OE = () => {
                if (uE) {
                  const EE = uE.lines.join("\n");
                  mE.set(uE.name, {
                    text: EE,
                    members: Fm(EE),
                    object: wm(EE)
                  })
                }
              };
              for (const pE of XE.lines.slice(1, -1)) {
                const EE = pE.match(/^\t([\w$]+): (.+)$/);
                EE ? (OE(), uE = {
                  name: EE[1],
                  lines: [EE[2]]
                }) : uE && uE.lines.push(pE.replace(/^\t/, ""))
              }
              return OE(), mE
            }(mE),
            uE = new Map;
          for (const OE of mE) Km.has(OE.name) || uE.has(OE.name) || uE.set(OE.name, nm(OE, XE));
          return uE
        }
        let Ym, km, rm;

        function Zm() {
          return km ??= function(EE) {
            const mE = Nm(EE).find((EE => "GameApi" === EE.name)),
              XE = new Map,
              uE = mE.lines;
            for (let pE = 0; pE < uE.length; pE++) {
              var OE;
              if (!uE[pE].trimStart().startsWith("/**")) continue;
              const EE = pE;
              for (; pE < uE.length && !uE[pE].includes("*/");) pE++;
              const mE = null === (OE = uE[pE + 1]) || void 0 === OE ? void 0 : OE.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!mE) continue;
              let lE = null;
              const UE = [];
              let DE = "description",
                qE = !1;
              for (const XE of uE.slice(EE, pE + 1).join("\n").split("\n").map((EE => EE.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const EE = XE.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                EE ? (lE = EE[1].trim(), DE = "deprecation") : XE.startsWith("@") ? (DE = "otherTag", qE = !0) : "" === XE.trim() ? qE || (DE = "description", UE.push(XE)) : "deprecation" !== DE || /^[A-Z]/.test(XE.trim()) ? "otherTag" !== DE && (DE = "description", UE.push(XE)) : lE = `${lE} ${XE.trim()}`.trim()
              }
              XE.set(mE[1], {
                deprecation: lE,
                description: UE.join("\n").trim()
              })
            }
            return XE
          }(Bm.default), km
        }

        function dm() {
          if (!rm) {
            rm = new Map;
            for (const EE of Hm) {
              const mE = (0, RE.y)(Qm(EE)).flatMap((EE => EE.blocks));
              for (const EE of (0, RE.n)(mE))
                if ("ts" === EE.lang || "typescript" === EE.lang)
                  for (const [mE, XE] of KE(EE.code)) rm.set(mE, XE)
            }
            for (const [EE, mE] of(Ym ??= Vm(Bm.default), Ym)) rm.has(EE) || rm.set(EE, mE)
          }
          return rm
        }
        const am = {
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
          tm = new Map;

        function EX() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            mE = tm.get(EE);
          if (!mE) {
            mE = new Map;
            const XE = (EE, XE) => {
              mE.has(EE) || mE.set(EE, XE)
            };
            for (const mE of Hm)
              if (mE.section === EE)
                for (const EE of Qm(mE).sections)
                  if (em(mE.layout)) XE(EE.heading.text, {
                    pageId: mE.id,
                    anchor: EE.heading.anchor
                  });
                  else if ("wgsl" === mE.layout)
              for (const uE of um(EE).cards)
                for (const EE of uE.heading.text.split(", ")) XE(EE, {
                  pageId: mE.id,
                  anchor: uE.heading.anchor
                });
            tm.set(EE, mE)
          }
          return mE
        }

        function mX(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const XE = "shaders" === mE ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            uE = EE.trim().match(XE);
          return uE ? EX(mE).get(uE[1]) : void 0
        }
        var XX = XE(1632);
        const uX = (0, uE.createContext)("/docs"),
          OX = (0, uE.createContext)("codeApi"),
          pX = (0, uE.createContext)(null),
          lX = (0, uE.createContext)(!1),
          UX = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function DX(EE) {
          const mE = EE.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return mE ? mE[1] : null
        }

        function qX(EE) {
          let {
            colour: mE
          } = EE;
          return (0, ME.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: mE
            },
            "aria-hidden": "true"
          })
        }

        function CX(EE) {
          const mE = [];
          let XE = 0;
          for (const uE of EE.matchAll(UX)) mE.push(EE.slice(XE, uE.index), (0, ME.jsx)(qX, {
            colour: uE[0]
          }), uE[0]), XE = uE.index + uE[0].length;
          return mE.push(EE.slice(XE)), mE
        }

        function IX(EE) {
          let {
            href: mE,
            children: XE
          } = EE;
          const OE = (0, uE.useContext)(uX);
          if (mE.startsWith("#")) {
            const EE = im(mE);
            if (EE) return (0, ME.jsx)(lE.d, {
              to: Rm(OE, EE.page, EE.anchor),
              children: (0, ME.jsx)(lX.Provider, {
                value: !0,
                children: XE
              })
            })
          }
          return (0, ME.jsx)("a", {
            href: mE,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, ME.jsx)(lX.Provider, {
              value: !0,
              children: XE
            })
          })
        }

        function cX(EE) {
          let {
            code: mE
          } = EE;
          const XE = (0, uE.useContext)(uX),
            OE = (0, uE.useContext)(OX);
          if ((0, uE.useContext)(lX)) return (0, ME.jsx)("code", {
            className: "DocsInlineCode",
            children: mE
          });
          if ("codeApi" === OE && dm().has(mE)) return (0, ME.jsx)(AX, {
            type: mE
          });
          const pE = mX(mE, OE);
          if (pE) return (0, ME.jsx)(lE.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Rm(XE, jm(pE.pageId), pE.anchor),
            children: mE
          });
          const UE = DX(mE);
          return (0, ME.jsxs)("code", {
            className: "DocsInlineCode",
            children: [UE && (0, ME.jsx)(qX, {
              colour: UE
            }), mE]
          })
        }

        function LX(EE) {
          let {
            text: mE
          } = EE;
          const XE = [];
          let OE = 0;
          for (const uE of mE.matchAll(RE.g)) {
            uE.index > OE && XE.push(...CX(mE.slice(OE, uE.index)));
            const [, EE, pE, lE, UE, DE] = uE;
            EE ? XE.push((0, ME.jsx)(cX, {
              code: (0, RE.p)(EE, pE)
            })) : lE ? XE.push((0, ME.jsx)("strong", {
              children: (0, ME.jsx)(LX, {
                text: lE
              })
            })) : XE.push((0, ME.jsx)(IX, {
              href: DE,
              children: (0, ME.jsx)(LX, {
                text: UE
              })
            })), OE = uE.index + uE[0].length
          }
          return OE < mE.length && XE.push(...CX(mE.slice(OE))), (0, ME.jsx)(ME.Fragment, {
            children: XE.map(((EE, mE) => (0, ME.jsx)(uE.Fragment, {
              children: EE
            }, mE)))
          })
        }
        const MX = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          eX = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function AX(EE) {
          let {
            type: mE
          } = EE;
          const XE = dm(),
            OE = [];
          for (const uE of mE.trim().matchAll(MX)) {
            const [EE, mE, pE, lE, UE] = uE;
            mE ? OE.push((0, ME.jsx)("span", {
              className: "DocsTypeString",
              children: EE
            })) : pE && XE.has(pE) ? OE.push((0, ME.jsx)(TX, {
              name: pE,
              definition: XE.get(pE)
            })) : pE ? OE.push((0, ME.jsx)("span", {
              className: eX.has(pE) ? "DocsTypeKeyword" : "DocsTypeName",
              children: EE
            })) : lE ? OE.push((0, ME.jsx)("span", {
              className: "DocsTypeNumber",
              children: EE
            })) : UE ? OE.push(" ") : OE.push((0, ME.jsx)("span", {
              className: "DocsTypePunctuation",
              children: EE
            }))
          }
          return (0, ME.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: OE.map(((EE, mE) => (0, ME.jsx)(uE.Fragment, {
              children: EE
            }, mE)))
          })
        }
        const PX = 480,
          oX = 6;
        let JX = 0;

        function TX(EE) {
          let {
            name: mE,
            definition: XE
          } = EE;
          const OE = (0, uE.useContext)(uX),
            pE = am[mE],
            UE = (0, uE.useRef)(null),
            DE = (0, uE.useRef)(null),
            CE = (0, uE.useRef)(null),
            [IE, cE] = (0, uE.useState)(!1),
            [LE, eE] = (0, uE.useState)(null),
            PE = (0, uE.useRef)(),
            oE = (0, uE.useContext)(pX),
            [JE] = (0, uE.useState)((() => "DocsTypePopover-" + JX++)),
            TE = () => {
              clearTimeout(PE.current), cE(!0)
            },
            yE = () => {
              clearTimeout(PE.current), PE.current = setTimeout((() => {
                cE(!1)
              }), 120)
            };
          return (0, uE.useEffect)((() => {
            if (!IE) return;
            const EE = EE => {
              if ("Escape" === EE.key) {
                var mE, XE;
                if (null !== (mE = DE.current) && void 0 !== mE && mE.contains(document.activeElement)) null === (XE = UE.current) || void 0 === XE || XE.focus();
                cE(!1)
              }
            };
            return document.addEventListener("keydown", EE), () => {
              document.removeEventListener("keydown", EE)
            }
          }), [IE]), (0, uE.useEffect)((() => () => {
            clearTimeout(PE.current)
          }), []), (0, uE.useLayoutEffect)((() => {
            if (!IE || !UE.current || !DE.current) return void eE(null);
            const EE = UE.current.getBoundingClientRect(),
              mE = DE.current.offsetHeight,
              XE = Math.min(PX, window.innerWidth - 32),
              uE = Math.min(Math.max(16, EE.left), window.innerWidth - XE - 16),
              OE = EE.bottom + oX + mE < window.innerHeight;
            eE({
              left: uE,
              top: OE ? EE.bottom + oX : Math.max(16, EE.top - oX - mE)
            })
          }), [IE]), (0, ME.jsxs)(ME.Fragment, {
            children: [(0, ME.jsx)("button", {
              type: "button",
              ref: UE,
              className: "DocsTypeLink",
              "aria-expanded": IE,
              "aria-describedby": IE ? JE : void 0,
              onMouseEnter: TE,
              onMouseLeave: yE,
              onFocus: TE,
              onBlur: yE,
              onKeyDown: EE => {
                "Tab" === EE.key && !EE.shiftKey && CE.current && (EE.preventDefault(), CE.current.focus())
              },
              onClick: TE,
              children: mE
            }), IE && (0, qE.createPortal)((0, ME.jsxs)("span", {
              ref: DE,
              id: JE,
              className: "DocsTypePopover",
              role: "tooltip",
              style: LE ? {
                left: LE.left,
                top: LE.top,
                maxWidth: PX
              } : {
                visibility: "hidden"
              },
              onMouseEnter: TE,
              onMouseLeave: yE,
              onFocus: TE,
              onBlur: yE,
              children: [(0, ME.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, ME.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: mE
                }), pE && (0, ME.jsxs)(lE.d, {
                  ref: CE,
                  className: "DocsTypePopoverLink",
                  to: Rm(OE, jm(pE)),
                  onClick: () => {
                    cE(!1)
                  },
                  onKeyDown: EE => {
                    if ("Tab" === EE.key) {
                      var mE;
                      if (EE.preventDefault(), EE.shiftKey || !UE.current || ! function(EE, mE) {
                          const XE = [...document.querySelectorAll(XX.d)],
                            uE = XE.slice(XE.indexOf(EE) + 1).find((EE => EE.getClientRects().length > 0 && !(null !== mE && void 0 !== mE && mE.contains(EE))));
                          return null === uE || void 0 === uE || uE.focus(), void 0 !== uE
                        }(UE.current, DE.current)) null === (mE = UE.current) || void 0 === mE || mE.focus();
                      EE.shiftKey || cE(!1)
                    }
                  },
                  children: [jm(pE).title, (0, ME.jsx)(AE, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, ME.jsx)(sE, {
                lang: "ts",
                code: XE,
                compact: !0
              })]
            }), null !== oE && void 0 !== oE ? oE : document.body)]
          })
        }

        function yX(EE) {
          let {
            label: mE,
            isTitle: XE = !1
          } = EE;
          return (0, ME.jsx)("span", {
            className: pE()("DocsBadge", {
              Title: XE
            }),
            children: mE
          })
        }
        var bX = XE(939),
          HX = XE(7816),
          hX = XE(7819),
          jX = XE(7828);
        const zX = {
          progressBar: {
            vu: 30,
            nu: .075,
            Vu: 5,
            Yu: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            ku: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Zu: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            du: !0,
            scale: 3,
            rotation: 15,
            au: !1
          },
          gravityBar: {
            vu: 30,
            EO: .25,
            mO: 3,
            XO: .8,
            gravity: 1,
            uO: 1.5,
            OO: 8,
            pO: 4,
            Yu: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            UO: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            qO: 5,
            CO: 1200,
            IO: .15,
            cO: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var QX = XE(452),
          SX = XE(2614);

        function iX(EE) {
          return EE.startsWith("fa-")
        }
        const sX = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          RX = {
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

        function BX(EE) {
          return "string" === typeof EE ? "text" : "entityName" in EE || "translationKey" in EE ? "other" : (0, QX.Wb)(EE) ? "progressBar" : (0, QX.Tb)(EE) ? "keyBinding" : "icon" in EE ? "icon" : "str" in EE && "string" === typeof EE.str ? "text" : "other"
        }
        const fX = [{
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
          KX = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...fX],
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
                options: SX.i
              },
              isRequired: !0
            }, ...fX],
            other: []
          };

        function gX(EE) {
          return "string" === typeof EE ? {
            str: EE
          } : EE
        }

        function WX(EE, mE) {
          let XE = gX(EE);
          for (const uE of mE) XE = XE && "object" === typeof XE ? XE[uE] : void 0;
          return XE
        }

        function xX(EE, mE, XE) {
          const uE = (EE, OE) => {
            var pE;
            const lE = mE[OE],
              UE = {
                ...EE
              };
            if (OE === mE.length - 1) return void 0 === XE ? delete UE[lE] : UE[lE] = XE, UE;
            const DE = uE(null !== (pE = EE[lE]) && void 0 !== pE ? pE : {}, OE + 1);
            return 0 === Object.keys(DE).length ? delete UE[lE] : UE[lE] = DE, UE
          };
          return function(EE) {
            const mE = Object.keys(EE);
            return "string" === typeof EE.str && 1 === mE.length ? EE.str : EE
          }(uE(gX(EE), 0))
        }

        function NX(EE, mE) {
          const XE = BX(EE),
            uE = KX[XE].find((EE => EE.path.join(".") === mE.join("."))),
            OE = null !== uE && void 0 !== uE && uE.isRequired && "other" !== XE ? WX(RX[XE], mE) : void 0;
          return xX(EE, mE, OE)
        }

        function FX(EE) {
          switch (BX(EE)) {
            case "text":
              return String(WX(EE, ["str"]));
            case "icon":
              return String(WX(EE, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(WX(EE,["progress"])))}%`;
            case "keyBinding":
              return String(WX(EE, ["action"]));
            case "other":
              return JSON.stringify(EE)
          }
        }
        const wX = /^[A-Za-z_$][\w$]*$/;

        function GX(EE) {
          if (Array.isArray(EE)) return `[${EE.map(GX).join(", ")}]`;
          if (EE && "object" === typeof EE) {
            const mE = Object.entries(EE).map((EE => {
              let [mE, XE] = EE;
              return `${wX.test(mE)?mE:JSON.stringify(mE)}: ${GX(XE)}`
            }));
            return 0 === mE.length ? "{}" : `{ ${mE.join(", ")} }`
          }
          return JSON.stringify(EE)
        }

        function vX(EE) {
          const mE = EE.map(GX),
            XE = `[${mE.join(", ")}]`;
          return XE.length <= 60 ? XE : `[\n${mE.map((EE=>`    ${EE},`)).join("\n")}\n]`
        }
        const nX = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function VX(EE) {
          let mE = "";
          for (let OE = 0; OE < EE.length; OE++) {
            const pE = EE[OE];
            if ("\\" === pE) {
              var XE;
              const uE = null !== (XE = EE[OE + 1]) && void 0 !== XE ? XE : "";
              mE += "'" === uE ? "'" : pE + uE, OE++
            } else if ('"' === pE) mE += '\\"';
            else {
              var uE;
              mE += null !== (uE = nX[pE]) && void 0 !== uE ? uE : pE
            }
          }
          return `"${mE}"`
        }

        function YX(EE) {
          if ("string" === typeof EE) return !0;
          if (!EE || "object" !== typeof EE || Array.isArray(EE)) return !1;
          const mE = EE;
          return "ProgressBar" === mE.type ? "number" === typeof mE.progress : "StyledKeyBinding" === mE.type ? SX.i.includes(mE.action) : "string" === typeof mE.icon || "string" === typeof mE.str || "string" === typeof mE.entityName || "string" === typeof mE.translationKey
        }

        function kX(EE) {
          let mE;
          try {
            mE = function(EE) {
              let mE = "",
                XE = "",
                uE = 0;
              const OE = () => {
                mE += XE.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), XE = ""
              };
              for (; uE < EE.length;) {
                const pE = EE.slice(uE).search(/["'`]|\/\//);
                if (-1 === pE) {
                  XE += EE.slice(uE);
                  break
                }
                XE += EE.slice(uE, uE + pE);
                const lE = uE + pE,
                  UE = EE[lE];
                if ("/" === UE) {
                  const mE = EE.indexOf("\n", lE);
                  uE = -1 === mE ? EE.length : mE;
                  continue
                }
                if (OE(), "`" === UE) throw new Error("Use quotes rather than template strings.");
                let DE = lE + 1;
                for (; DE < EE.length && EE[DE] !== UE;) DE += "\\" === EE[DE] ? 2 : 1;
                if (DE >= EE.length) throw new Error("A string is missing its closing quote.");
                const qE = EE.slice(lE + 1, DE);
                mE += VX(qE), uE = DE + 1
              }
              return OE(), JSON.parse(mE)
            }(EE.trim())
          } catch (uE) {
            return {
              parts: null,
              error: uE instanceof SyntaxError ? "This isn't a valid array yet." : uE.message
            }
          }
          if (!Array.isArray(mE)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const XE = mE.findIndex((EE => !YX(EE)));
          return -1 !== XE ? {
            parts: null,
            error: `Part ${XE+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: mE,
            error: null
          }
        }
        const rX = 1 / bX.f.clientTicksPerSecond,
          ZX = 700,
          dX = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          aX = {
            progressBar: zX.progressBar.ku,
            timedClick: zX.timedClick.icon,
            gravityBar: zX.gravityBar.icon,
            precisionBar: zX.precisionBar.icon,
            rhythmClick: zX.rhythmClick.icon
          };

        function tX(EE) {
          let {
            type: mE
          } = EE;
          const [XE, OE] = (0, uE.useState)("ready"), [lE, UE] = (0, uE.useState)(1), [DE, qE] = (0, uE.useState)(!0), CE = (0, uE.useRef)(null), IE = (0, uE.useRef)(null), cE = (0, uE.useRef)(null), LE = (0, uE.useRef)(new Set), eE = (0, uE.useRef)(!1), PE = aX[mE], oE = (0, uE.useMemo)((() => ({
            getState: () => {
              var EE, mE;
              return null !== (EE = null === (mE = cE.current) || void 0 === mE ? void 0 : mE.getState()) && void 0 !== EE ? EE : dX
            },
            onFrame: EE => (LE.current.add(EE), () => {
              LE.current.delete(EE)
            })
          })), []);
          (0, uE.useEffect)((() => {
            const EE = CE.current,
              mE = IE.current;
            if (!EE || !mE) return;
            const XE = new ResizeObserver((() => {
              UE(EE.clientWidth / Math.max(1, mE.offsetWidth))
            }));
            return XE.observe(EE), () => {
              XE.disconnect()
            }
          }), []), (0, uE.useEffect)((() => {
            var EE;
            if ("playing" !== XE) return;
            let uE = !1;
            const pE = new jX.f[mE](zX[mE], (EE => {
              uE = !0, qE(!1), OE(EE ? "succeeded" : "failed")
            }), (() => {}));
            cE.current = pE;
            let lE = 0,
              UE = performance.now(),
              DE = requestAnimationFrame((function EE(mE) {
                for (lE += Math.min(.25, (mE - UE) / 1e3), UE = mE; lE >= rX && !uE;) lE -= rX, pE.handleTick(rX);
                for (const XE of LE.current) XE();
                uE || (DE = requestAnimationFrame(EE))
              }));
            return null === (EE = CE.current) || void 0 === EE || EE.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(DE), pE.tearDown(), cE.current = null, eE.current = !1
            }
          }), [XE, mE]), (0, uE.useEffect)((() => {
            if (DE) return;
            const EE = setTimeout((() => {
              qE(!0)
            }), ZX);
            return () => {
              clearTimeout(EE)
            }
          }), [DE]);
          const JE = EE => {
            var mE;
            "playing" === XE && eE.current !== EE && (eE.current = EE, null === (mE = cE.current) || void 0 === mE || mE.handleMouseInput(EE))
          };
          return (0, ME.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, ME.jsxs)("div", {
              ref: CE,
              className: pE()("DocsQteStage", {
                Playing: "playing" === XE
              }),
              tabIndex: "playing" === XE ? 0 : -1,
              role: "playing" === XE ? "button" : void 0,
              "aria-label": "playing" === XE ? `${mE} quick time event: click or press Space` : void 0,
              onPointerDown: EE => {
                0 === EE.button && JE(!0)
              },
              onPointerUp: () => {
                JE(!1)
              },
              onPointerLeave: () => {
                JE(!1)
              },
              onPointerCancel: () => {
                JE(!1)
              },
              onKeyDown: EE => {
                "playing" !== XE || " " !== EE.key && "Enter" !== EE.key || (EE.preventDefault(), JE(!0))
              },
              onKeyUp: EE => {
                "playing" !== XE || " " !== EE.key && "Enter" !== EE.key || JE(!1)
              },
              children: [(0, ME.jsx)("div", {
                ref: IE,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${lE})`
                },
                children: "playing" === XE && (0, ME.jsx)(hX.d.Provider, {
                  value: oE,
                  children: (0, ME.jsx)(HX.e, {
                    qte: {
                      type: mE,
                      parameters: zX[mE]
                    }
                  })
                })
              }), "playing" !== XE && (0, ME.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== XE && (0, ME.jsxs)("div", {
                  className: pE()("DocsQteResult", "succeeded" === XE ? "Succeeded" : "Failed"),
                  children: [(0, ME.jsx)(AE, {
                    name: "succeeded" === XE ? "check" : "cross",
                    isTinted: !0
                  }), (0, ME.jsx)("span", {
                    children: "succeeded" === XE ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, ME.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !DE,
                  onClick: () => {
                    OE("playing")
                  },
                  children: [(0, ME.jsx)(AE, {
                    name: "ready" === XE ? "play" : "replay"
                  }), (0, ME.jsx)("span", {
                    children: "ready" === XE ? `Try ${mE}` : "Play again"
                  })]
                })]
              })]
            }), PE && !iX(PE) && (0, ME.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, ME.jsx)("code", {
                children: PE
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function Eu(EE) {
          let {
            level: mE,
            text: XE,
            anchor: uE,
            className: OE
          } = EE;
          const lE = `h${Math.min(mE,6)}`;
          return (0, ME.jsxs)(lE, {
                id: uE,
                className: pE()("DocsHeading", OE),
                children: [(0, ME.jsx)(LX, {
                      text: XE
                    }), (0, ME.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${uE}`,
                        "aria-label": `Link to ${XE.replace(/`/g,"")}`,children:"#"})]})}function mu(EE){let{items:mE,ordered:XE}=EE;const uE=XE?"ol":"ul";return(0,ME.jsx)(uE,{className:"DocsList",children:mE.map(((EE,mE)=>(0,ME.jsxs)("li",{children:[(0,ME.jsx)(LX,{text:EE.text}),EE.children.length>0&&(0,ME.jsx)(mu,{items:EE.children,ordered:XE})]},mE)))})}function Xu(EE){const mE=EE[0],XE="paragraph"===(null===mE||void 0===mE?void 0:mE.kind)?mE.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(XE)?"warning":/^\*\*(tip|prefer)/.test(XE)?"tip":"note"}function uu(EE){let{block:mE}=EE;switch(mE.kind){case"heading":return(0,ME.jsx)(Eu,{level:mE.level,text:mE.text,anchor:mE.anchor});case"paragraph":return(0,ME.jsx)("p",{children:(0,ME.jsx)(LX,{text:mE.text})});case"code":{const EE="ts"===mE.lang?function(EE){const mE=EE.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return mE&&Object.hasOwn(zX,mE[1])?mE[1]:null}(mE.code):null;return(0,ME.jsxs)(ME.Fragment,{children:[(0,ME.jsx)(sE,{code:mE.code,lang:mE.lang}),EE&&(0,ME.jsx)(tX,{type:EE})]})}case"table":return(0,ME.jsx)("div",{className:"DocsTableScroll",children:(0,ME.jsxs)("table",{className:"DocsTable",children:[(0,ME.jsx)("thead",{children:(0,ME.jsx)("tr",{children:mE.header.map(((EE,mE)=>(0,ME.jsx)("th",{children:(0,ME.jsx)(LX,{text:EE})},mE)))})}),(0,ME.jsx)("tbody",{children:mE.rows.map(((EE,mE)=>(0,ME.jsx)("tr",{children:EE.map(((EE,mE)=>(0,ME.jsx)("td",{children:(0,ME.jsx)(LX,{text:EE})},mE)))},mE)))})]})});case"list":return(0,ME.jsx)(mu,{items:mE.items,ordered:mE.ordered});case"quote":return(0,ME.jsx)("aside",{className:pE()("DocsCallout",Xu(mE.blocks)),children:(0,ME.jsx)(Ou,{blocks:mE.blocks})});case"image":return(0,ME.jsx)("img",{className:"DocsImage",src:mE.src,alt:mE.alt,loading:"lazy"});case"rule":return(0,ME.jsx)("hr",{className:"DocsRule"})}}function Ou(EE){let{blocks:mE}=EE;return(0,ME.jsx)(ME.Fragment,{children:mE.map(((EE,mE)=>(0,ME.jsx)(uu,{block:EE},mE)))})}var pu=XE(7778),lu=XE(7780);function Uu(EE){return"blocks"===EE||"items"===EE}const Du=new Map;function qu(EE){let mE=Du.get(EE);return mE||(mE=function(EE){const mE={entries:[],legend:[],notes:[],examples:[]};let XE=!1;for(const pE of EE.split(/\r?\n/).slice(1)){if(pE.startsWith("#")){const EE=pE.replace(/^# ?/,""),uE=EE.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);uE?mE.legend.push({code:uE[1],meaning:uE[2],usage:uE[3].trim()}):/^Examples:/.test(EE.trim())?XE=!0:XE&&EE.trim()?mE.examples.push(EE.trim()):EE.trim()&&!/^\s/.test(EE)&&mE.notes.push(EE.trim());continue}const EE=pE.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var uE,OE;EE&&mE.entries.push({name:EE[1],variants:null!==(uE=null===(OE=EE[2])||void 0===OE?void 0:OE.split(","))&&void 0!==uE?uE:[]})}return mE}("blocks"===EE?pu:lu),Du.set(EE,mE)),mE}function Cu(EE){let{className:mE,value:XE,placeholder:uE,label:OE,onChange:pE,count:lE,children:UE}=EE;return(0,ME.jsxs)("div",{className:mE,children:[(0,ME.jsx)(AE,{name:"magnifying-glass"}),(0,ME.jsx)("input",{type:"search",value:XE,placeholder:uE,"aria-label":OE,onChange:EE=>{pE(EE.target.value)}}),UE,lE&&(0,ME.jsxs)("span",{className:"DocsFilterCount",children:[lE.visible," of ",lE.total]})]})}var Iu=XE(1897);function cu(EE){const mE=EE.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return mE?mE[2]:null}function Lu(EE){return"paragraph"===EE.kind&&""===EE.text.trim()}function Mu(EE){const mE={name:EE.heading.text,description:[],params:[],returns:null};let XE="description";for(const OE of EE.blocks)if(!Lu(OE))if("heading"===OE.kind&&/^Parameters:?$/.test(OE.text))XE="params";else if("heading"===OE.kind&&/^Returns:?$/.test(OE.text))XE="returns",mE.returns={type:"",description:[]};else if("params"!==XE||"table"!==OE.kind){if("returns"===XE&&"paragraph"===OE.kind&&""===mE.returns.type){const EE=cu(OE.text);if(null!==EE){mE.returns.type=EE.replaceAll("\\|","|");continue}}"returns"===XE?mE.returns.description.push(OE):mE.description.push(OE)}else for(const[EE,XE,pE]of OE.rows){var uE;mE.params.push({name:EE,type:null!==(uE=cu(XE))&&void 0!==uE?uE:XE,description:null!==pE&&void 0!==pE?pE:""})}return mE}const eu=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Au(EE){return EE.filter((EE=>!Lu(EE)))}const Pu=/^[\w][\w .'&!:()-]*$/,ou=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Ju(EE){var mE;if("code"===EE.kind&&"text"===EE.lang){const mE=EE.code.split("\n").map((EE=>EE.trim())).filter(Boolean);return mE.length>0&&mE.every((EE=>Pu.test(EE)))?mE.map((EE=>({name:EE}))):null}return"paragraph"===EE.kind&&ou.test(EE.text.trim())?[...EE.text.matchAll(/`([ ^ `]+)` / g)].flatMap((EE => EE[1].split(/,\s*/).map((EE => ({
                              name: EE.trim()
                            }))))): "table" === EE.kind && null !== (mE = EE.header[0]) && void 0 !== mE && mE.startsWith("Song") ? EE.rows.map((EE => {
                              let [mE, XE] = EE;
                              return {
                                name: mE.replace(/`/g, ""),
                                caption: XE
                              }
                            })) : null
                          }

                          function Tu(EE) {
                            const mE = [];
                            for (const XE of EE) {
                              const EE = Ju(XE),
                                uE = mE.at(-1),
                                OE = "table" === XE.kind;
                              EE ? "names" === (null === uE || void 0 === uE ? void 0 : uE.kind) && uE.isSongs === OE ? uE.names.push(...EE) : mE.push({
                                kind: "names",
                                names: EE,
                                isSongs: OE
                              }) : mE.push({
                                kind: "block",
                                block: XE
                              })
                            }
                            return mE
                          }
                          const yu = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function bu(EE, mE) {
                            return `${yu[EE]}-${(0,RE.v)(mE)}`
                          }
                          const Hu = new WeakMap;

                          function hu(EE, mE, XE) {
                            let uE = Hu.get(mE);
                            if (!uE) {
                              uE = new Map;
                              const XE = new Set;
                              for (const OE of (0, RE.y)(mE)) {
                                const mE = Tu(Au(OE.blocks)).map((mE => {
                                  if ("block" === mE.kind) return mE;
                                  return {
                                    kind: "names",
                                    names: mE.names.map((mE => {
                                      var uE, pE;
                                      const lE = bu(EE, mE.name);
                                      let UE = lE;
                                      for (let EE = 2; XE.has(UE); EE++) UE = `${lE}-${EE}`;
                                      return XE.add(UE), {
                                        ...mE,
                                        anchor: UE,
                                        heading: null !== (uE = null === (pE = OE.heading) || void 0 === pE ? void 0 : pE.text) && void 0 !== uE ? uE : ""
                                      }
                                    })),
                                    isSongs: mE.isSongs
                                  }
                                }));
                                uE.set(OE.blocks, mE)
                              }
                              Hu.set(mE, uE)
                            }
                            const OE = uE.get(XE);
                            if (!OE) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return OE
                          }
                          const ju = "/textures/docs/skinPreviews",
                            zu = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Qu = XE(3912),
                            Su = XE(3930);

                          function iu(EE) {
                            return Object.hasOwn(Qu.d, EE) ? Qu.d[EE] : null
                          }
                          const su = {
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
                            blendMode: Su.c.Standard
                          };

                          function Ru(EE, mE, XE) {
                            return mE + (XE - mE) * EE()
                          }

                          function Bu(EE, mE, XE) {
                            return EE + (mE - EE) * XE
                          }

                          function fu(EE) {
                            return EE.length > 0 && "timeFraction" in EE[0]
                          }

                          function Ku(EE, mE) {
                            if (0 === EE.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!fu(EE.colorGradients)) {
                              const XE = EE.colorGradients,
                                {
                                  color: uE
                                } = XE[Math.floor(mE() * XE.length) % XE.length];
                              return [{
                                at: 0,
                                colour: [uE[0] / 255, uE[1] / 255, uE[2] / 255, 1]
                              }]
                            }
                            return [...EE.colorGradients].sort(((EE, mE) => EE.timeFraction - mE.timeFraction)).map((EE => {
                              var XE, uE, OE;
                              const pE = EE.minColor,
                                lE = null !== (XE = EE.maxColor) && void 0 !== XE ? XE : pE,
                                UE = mE(),
                                DE = [Bu(pE[0], lE[0], UE) / 255, Bu(pE[1], lE[1], UE) / 255, Bu(pE[2], lE[2], UE) / 255, Bu(null !== (uE = pE[3]) && void 0 !== uE ? uE : 1, null !== (OE = lE[3]) && void 0 !== OE ? OE : 1, UE)];
                              return {
                                at: EE.timeFraction,
                                colour: DE
                              }
                            }))
                          }

                          function gu(EE, mE, XE, uE) {
                            const OE = Ru(uE, EE.minEmitPower, EE.maxEmitPower),
                              pE = mE => Ru(uE, Math.min(EE.dir1[mE], EE.dir2[mE]), Math.max(EE.dir1[mE], EE.dir2[mE])) * OE,
                              lE = [...EE.velocityGradients].sort(((EE, mE) => EE.timeFraction - mE.timeFraction)).map((EE => ({
                                at: EE.timeFraction,
                                factor: Ru(uE, EE.factor, EE.factor2)
                              })));
                            return {
                              pos: [Ru(uE, mE[0], XE[0]), Ru(uE, mE[1], XE[1]), Ru(uE, mE[2], XE[2])],
                              dir: [pE(0), pE(1), pE(2)],
                              age: 0,
                              life: Ru(uE, EE.minLifeTime, EE.maxLifeTime),
                              size: Ru(uE, EE.minSize, EE.maxSize),
                              colours: Ku(EE, uE),
                              velocityFactors: lE
                            }
                          }

                          function Wu(EE, mE, XE, uE) {
                            if (mE < EE[0].at) return XE(Math.min(1, EE.length - 1));
                            for (let OE = 0; OE < EE.length - 1; OE++)
                              if (mE <= EE[OE + 1].at) {
                                const pE = EE[OE + 1].at - EE[OE].at;
                                return uE(XE(OE), XE(OE + 1), pE > 0 ? (mE - EE[OE].at) / pE : 1)
                              } return XE(EE.length - 1)
                          }

                          function xu(EE) {
                            return Wu(EE.colours, EE.age / EE.life, (mE => EE.colours[mE].colour), ((EE, mE, XE) => [Bu(EE[0], mE[0], XE), Bu(EE[1], mE[1], XE), Bu(EE[2], mE[2], XE), Bu(EE[3], mE[3], XE)]))
                          }

                          function Nu(EE, mE, XE) {
                            if (EE.age += XE, EE.age >= EE.life) return !1;
                            const uE = function(EE) {
                              return 0 === EE.velocityFactors.length ? 1 : Wu(EE.velocityFactors, EE.age / EE.life, (mE => EE.velocityFactors[mE].factor), Bu)
                            }(EE) * XE;
                            for (let pE = 0; pE < 3; pE++) {
                              var OE;
                              EE.pos[pE] += EE.dir[pE] * uE, EE.dir[pE] += (null !== (OE = mE[pE]) && void 0 !== OE ? OE : 0) * XE
                            }
                            return !0
                          }

                          function Fu(EE) {
                            return String(Math.round(1e6 * EE) / 1e6)
                          }

                          function wu(EE) {
                            return `[${EE.map(Fu).join(", ")}]`
                          }

                          function Gu(EE, mE) {
                            const XE = `${mE}    `;
                            return `[\n${(fu(EE)?EE.map((EE=>{const mE=[`${XE}    timeFraction: ${Fu(EE.timeFraction)},`,`${XE}    minColor: ${wu(EE.minColor)},`];return EE.maxColor&&mE.push(`${XE}    maxColor: ${wu(EE.maxColor)},`),`${XE}{\n${mE.join("\n")}\n${XE}},`})):EE.map((EE=>`
                            $ {
                              XE
                            } {
                              color: $ {
                                wu(EE.color)
                              }
                            }, `))).join("\n")}\n${mE}]`
                          }
                          const vu = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            nu = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Vu = .6;

                          function Yu(EE, mE) {
                            return `${mE?"song":"sound"}:${EE}`
                          }
                          let ku = {
                              track: null,
                              volume: Vu
                            },
                            ru = null,
                            Zu = 0,
                            du = 0;
                          const au = new Set;

                          function tu(EE) {
                            ku = {
                              ...ku,
                              ...EE
                            }, au.forEach((EE => {
                              EE()
                            }))
                          }

                          function EO(EE) {
                            ku.track && tu({
                              track: {
                                ...ku.track,
                                ...EE
                              }
                            })
                          }

                          function mO(EE) {
                            const [mE, XE] = (0, uE.useState)((() => EE(ku))), OE = (0, uE.useRef)(EE);
                            return OE.current = EE, (0, uE.useEffect)((() => {
                              const EE = () => {
                                XE((() => OE.current(ku)))
                              };
                              return au.add(EE), EE(), () => {
                                au.delete(EE)
                              }
                            }), []), mE
                          }

                          function XO() {
                            Zu++;
                            const EE = ru;
                            ru = null, null === EE || void 0 === EE || EE.stop()
                          }

                          function uO(EE, mE) {
                            let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            XO();
                            const OE = Zu,
                              {
                                track: pE
                              } = ku,
                              lE = pE && pE.name === EE && pE.isSong === mE ? pE.duration : 0;
                            du = uE, tu({
                              track: {
                                name: EE,
                                isSong: mE,
                                status: "loading",
                                duration: lE
                              }
                            }), Promise.all([XE.e(249), XE.e(327)]).then((() => XE(42581))).then((XE => {
                              let {
                                playDocsSound: pE
                              } = XE;
                              OE === Zu && (ru = pE(EE, mE, ku.volume, uE, {
                                onPlay: EE => {
                                  OE === Zu && EO({
                                    status: "playing",
                                    duration: EE
                                  })
                                },
                                onEnd: EE => {
                                  var mE, XE;
                                  OE === Zu && (ru = null, EE ? tu({
                                    track: null
                                  }) : (du = null !== (mE = null === (XE = ku.track) || void 0 === XE ? void 0 : XE.duration) && void 0 !== mE ? mE : 0, EO({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((mE => {
                              console.error(`Could not play docs sound ${EE}`, mE), OE === Zu && tu({
                                track: null
                              })
                            }))
                          }

                          function OO() {
                            const {
                              track: EE
                            } = ku;
                            if (!EE) return;
                            if ("playing" === EE.status && ru) return du = ru.Fy(), ru.pause(), void EO({
                              status: "paused"
                            });
                            if ("loading" === EE.status) return XO(), void EO({
                              status: "paused"
                            });
                            if (ru) return void ru.resume();
                            const mE = EE.duration > 0 && du >= EE.duration - .05;
                            uO(EE.name, EE.isSong, mE ? 0 : du)
                          }

                          function pO() {
                            var EE;
                            return ru && "playing" === (null === (EE = ku.track) || void 0 === EE ? void 0 : EE.status) ? ru.Fy() : du
                          }

                          function lO(EE) {
                            var mE;
                            null === (mE = ru) || void 0 === mE || mE.setVolume(EE), tu({
                              volume: EE
                            })
                          }

                          function UO() {
                            XO(), du = 0, tu({
                              track: null
                            })
                          }
                          var DO = XE(7869);
                          const qO = (0, uE.createContext)(null),
                            CO = 24,
                            IO = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function cO(EE, mE) {
                            const XE = "skins" === EE ? function(EE, mE) {
                              const XE = zu.find((mE => EE.startsWith(mE.heading)));
                              return XE ? function(EE, mE) {
                                return `${EE}-${mE}`
                              }(XE.prefix, mE) : null
                            }(mE.heading, mE.name) : null;
                            return null === XE ? null : `${ju}/${XE}.webp`
                          }

                          function LO(EE) {
                            let {
                              kind: mE,
                              entry: XE,
                              assets: OE,
                              renderedUrl: lE
                            } = EE;
                            const {
                              name: UE
                            } = XE, [DE, qE] = (0, uE.useState)(!1);
                            if ("icons" === mE && iX(UE)) return (0, ME.jsx)(Iu.d, {
                              className: "DocsTileIcon",
                              name: UE
                            });
                            let CE = null;
                            var IE;
                            if ("icons" === mE) CE = null !== (IE = null === OE || void 0 === OE ? void 0 : OE.getIngameIconUrl(UE)) && void 0 !== IE ? IE : null;
                            else if ("particles" === mE) {
                              var cE, LE, eE;
                              CE = null !== (cE = null === OE || void 0 === OE ? void 0 : OE.getParticleTextureUrl(null !== (LE = null === (eE = iu(UE)) || void 0 === eE ? void 0 : eE.texture) && void 0 !== LE ? LE : UE)) && void 0 !== cE ? cE : null
                            } else "skins" === mE && (CE = null !== lE && void 0 !== lE ? lE : IO.test(UE) ? `/textures/charSkins/previews/${UE}_preview.png` : null);
                            return !CE || DE ? (0, ME.jsx)(AE, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === mE ? "person" : "image"
                            }) : (0, ME.jsx)("img", {
                              className: pE()("DocsTileImage", {
                                Pixelated: "skins" !== mE
                              }),
                              src: CE,
                              srcSet: CE === lE ? `${CE} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${CE}`), qE(!0)
                              }
                            })
                          }

                          function MO(EE) {
                            let {
                              entry: mE,
                              isSong: XE
                            } = EE;
                            const uE = mO((EE => {
                                let {
                                  track: uE
                                } = EE;
                                return (null === uE || void 0 === uE ? void 0 : uE.name) === mE.name && uE.isSong === XE ? uE.status : null
                              })),
                              OE = null !== uE && "paused" !== uE;
                            return (0, ME.jsxs)("button", {
                              type: "button",
                              id: mE.anchor,
                              className: pE()("DocsSoundTile", {
                                Playing: OE
                              }),
                              "data-docs-track": Yu(mE.name, XE),
                              "aria-label": OE ? `Pause ${mE.name}` : `Play ${mE.name}`,
                              onClick: () => {
                                null !== uE ? OO() : uO(mE.name, XE)
                              },
                              children: [(0, ME.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, ME.jsx)(AE, {
                                  name: OE ? "pause" : "play"
                                })
                              }), (0, ME.jsx)("code", {
                                className: "DocsSoundName",
                                children: mE.name
                              }), mE.caption && (0, ME.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: mE.caption
                              })]
                            })
                          }

                          function eO(EE) {
                            let {
                              kind: mE,
                              names: XE,
                              isSongs: OE
                            } = EE;
                            const lE = (0, DO.d)(),
                              [UE, DE] = oE(),
                              qE = !1 === (null === UE || void 0 === UE ? void 0 : UE.failed) ? UE.text : null,
                              CE = (0, uE.useContext)(qO),
                              [IE, cE] = (0, uE.useState)(""),
                              LE = IE.trim().toLowerCase(),
                              eE = LE ? XE.filter((EE => EE.name.toLowerCase().includes(LE))) : XE;
                            return (0, ME.jsxs)("div", {
                              className: "DocsGallery",
                              children: [XE.length > CO && (0, ME.jsx)(Cu, {
                                className: "DocsGalleryFilter",
                                value: IE,
                                placeholder: `Filter ${XE.length} names\u2026`,
                                label: "Filter names",
                                onChange: cE,
                                count: LE ? {
                                  visible: eE.length,
                                  total: XE.length
                                } : null
                              }), (0, ME.jsx)("div", {
                                className: pE()("DocsGalleryGrid", `Kind-${mE}`, {
                                  Songs: OE
                                }),
                                children: eE.map((EE => {
                                  if ("sounds" === mE) return (0, ME.jsx)(MO, {
                                    entry: EE,
                                    isSong: OE
                                  }, EE.anchor);
                                  if (CE && "particles" === mE && iu(EE.name)) return (0, ME.jsxs)("button", {
                                    type: "button",
                                    id: EE.anchor,
                                    className: pE()("DocsTile Previewable", {
                                      Copied: qE === EE.name
                                    }),
                                    title: `Play "${EE.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      CE(EE.name), DE(EE.name)
                                    },
                                    children: [(0, ME.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, ME.jsx)(LO, {
                                        kind: mE,
                                        entry: EE,
                                        assets: lE,
                                        renderedUrl: null
                                      }), (0, ME.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, ME.jsx)(AE, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, ME.jsx)("span", {
                                      className: "DocsTileName",
                                      children: qE === EE.name ? "Copied!" : EE.name
                                    })]
                                  }, EE.anchor);
                                  const XE = cO(mE, EE);
                                  return (0, ME.jsxs)("button", {
                                    type: "button",
                                    id: EE.anchor,
                                    className: pE()("DocsTile", {
                                      Copied: qE === EE.name
                                    }),
                                    title: `Copy "${EE.name}"`,
                                    onClick: () => {
                                      DE(EE.name)
                                    },
                                    children: [(0, ME.jsx)("span", {
                                      className: pE()("DocsTilePreview", {
                                        Rendered: null !== XE
                                      }),
                                      children: (0, ME.jsx)(LO, {
                                        kind: mE,
                                        entry: EE,
                                        assets: lE,
                                        renderedUrl: XE
                                      })
                                    }), (0, ME.jsx)("span", {
                                      className: "DocsTileName",
                                      children: qE === EE.name ? "Copied!" : EE.name
                                    })]
                                  }, EE.anchor)
                                }))
                              })]
                            })
                          }

                          function AO(EE) {
                            let {
                              kind: mE,
                              content: XE,
                              blocks: uE
                            } = EE;
                            return (0, ME.jsx)(ME.Fragment, {
                              children: hu(mE, XE, uE).map(((EE, XE) => "block" === EE.kind ? (0, ME.jsx)(uu, {
                                block: EE.block
                              }, XE) : (0, ME.jsx)(eO, {
                                kind: mE,
                                names: EE.names,
                                isSongs: EE.isSongs
                              }, XE)))
                            })
                          }
                          const PO = [{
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

                          function oO(EE) {
                            let {
                              cards: mE = PO,
                              label: XE = "Start here"
                            } = EE;
                            const OE = (0, uE.useContext)(uX);
                            return (0, ME.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": XE,
                              children: mE.map((EE => {
                                let {
                                  pageId: mE,
                                  countNoun: XE
                                } = EE;
                                const uE = jm(mE);
                                return (0, ME.jsxs)(lE.d, {
                                  to: Rm(OE, uE),
                                  className: "DocsLandingCard",
                                  children: [(0, ME.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, ME.jsx)(AE, {
                                      name: uE.icon
                                    })
                                  }), (0, ME.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [uE.title, uE.badge && (0, ME.jsx)(yX, {
                                      label: uE.badge.label
                                    })]
                                  }), (0, ME.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: uE.summary
                                  }), XE && (0, ME.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Qm(uE).sections.length, " ", XE]
                                  })]
                                }, mE)
                              }))
                            })
                          }

                          function JO(EE, mE, XE) {
                            const OE = (0, UE.w)(),
                              [pE, lE] = (0, uE.useState)(""),
                              [DE, qE] = (0, uE.useState)(null),
                              CE = (0, uE.useRef)(null);
                            return (0, uE.useEffect)((() => {
                              const uE = (0, RE.t)(OE.hash),
                                pE = EE.find((EE => mE(EE) === uE));
                              if (void 0 !== pE) CE.current = pE, lE(pE), null === XE || void 0 === XE || XE(), qE(pE);
                              else if (null !== CE.current) {
                                const EE = CE.current;
                                CE.current = null, lE((mE => mE === EE ? "" : mE)), qE(null)
                              }
                            }), [EE, mE, XE, OE.hash, OE.key]), (0, uE.useEffect)((() => {
                              var EE;
                              null !== DE && (null === (EE = document.getElementById(mE(DE))) || void 0 === EE || EE.scrollIntoView({
                                block: "center"
                              }))
                            }), [mE, DE]), {
                              filter: pE,
                              setFilter: lE,
                              targetName: DE
                            }
                          }
                          const TO = 240;

                          function yO(EE) {
                            let {
                              faces: mE
                            } = EE;
                            return (0, ME.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, ME.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${mE.top}")`
                                }
                              }), (0, ME.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${mE.left}")`
                                }
                              }), (0, ME.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${mE.right}")`
                                }
                              })]
                            })
                          }

                          function bO(EE) {
                            let {
                              src: mE
                            } = EE;
                            const [XE, OE] = (0, uE.useState)(!1);
                            return XE ? null : (0, ME.jsx)("img", {
                              src: mE,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${mE}`), OE(!0)
                              }
                            })
                          }

                          function HO(EE) {
                            let {
                              kind: mE
                            } = EE;
                            const XE = qu(mE),
                              OE = (0, DO.d)(),
                              [lE, UE] = (0, uE.useState)(null),
                              [DE, qE] = (0, uE.useState)(TO),
                              CE = (0, uE.useMemo)((() => XE.entries.map((EE => EE.name))), [XE]),
                              IE = (0, uE.useCallback)((EE => bu(mE, EE)), [mE]),
                              cE = (0, uE.useCallback)((() => {
                                UE(null)
                              }), []),
                              {
                                filter: LE,
                                setFilter: eE,
                                targetName: PE
                              } = JO(CE, IE, cE),
                              oE = LE.trim().toLowerCase(),
                              TE = XE.entries.filter((EE => (!oE || EE.name.toLowerCase().includes(oE)) && (!lE || EE.variants.includes(lE))));
                            return (0, ME.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [XE.notes.length > 0 && (0, ME.jsx)("div", {
                                className: "DocsProse",
                                children: XE.notes.map((EE => (0, ME.jsx)("p", {
                                  children: EE
                                }, EE)))
                              }), XE.legend.length > 0 && (0, ME.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, ME.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, ME.jsx)("thead", {
                                    children: (0, ME.jsxs)("tr", {
                                      children: [(0, ME.jsx)("th", {
                                        children: "Code"
                                      }), (0, ME.jsx)("th", {
                                        children: "Variant"
                                      }), (0, ME.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, ME.jsx)("tbody", {
                                    children: XE.legend.map((EE => (0, ME.jsxs)("tr", {
                                      children: [(0, ME.jsx)("td", {
                                        children: (0, ME.jsx)("button", {
                                          type: "button",
                                          className: pE()("DocsVariantChip", {
                                            Active: lE === EE.code
                                          }),
                                          "aria-pressed": lE === EE.code,
                                          title: `Show only ${mE} with ${EE.meaning} variants`,
                                          onClick: () => {
                                            UE(lE === EE.code ? null : EE.code)
                                          },
                                          children: EE.code
                                        })
                                      }), (0, ME.jsx)("td", {
                                        children: EE.meaning
                                      }), (0, ME.jsx)("td", {
                                        children: (0, ME.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: EE.usage
                                        })
                                      })]
                                    }, EE.code)))
                                  })]
                                })
                              }), XE.examples.length > 0 && (0, ME.jsx)(sE, {
                                lang: "text",
                                code: XE.examples.join("\n")
                              }), (0, ME.jsx)(Cu, {
                                className: "DocsFilterBar",
                                value: LE,
                                placeholder: `Search ${XE.entries.length} ${mE}\u2026`,
                                label: `Search ${mE}`,
                                onChange: EE => {
                                  eE(EE), qE(TO)
                                },
                                count: oE || lE ? {
                                  visible: TE.length,
                                  total: XE.entries.length
                                } : null,
                                children: lE && (0, ME.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    UE(null)
                                  },
                                  children: [lE, " ", (0, ME.jsx)(AE, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, ME.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: TE.slice(0, DE).map((EE => {
                                  const XE = "blocks" === mE ? null === OE || void 0 === OE ? void 0 : OE.getBlockFaces(EE.name) : null,
                                    uE = OE && !XE ? OE.getItemTextureUrl(EE.name) : null;
                                  return (0, ME.jsxs)("div", {
                                    id: bu(mE, EE.name),
                                    className: pE()("DocsCatalogueTile", {
                                      Linked: EE.name === PE
                                    }),
                                    children: [(0, ME.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [XE && (0, ME.jsx)(yO, {
                                        faces: XE
                                      }), uE && (0, ME.jsx)(bO, {
                                        src: uE
                                      })]
                                    }), (0, ME.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: EE.name
                                    }), EE.variants.length > 0 && (0, ME.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: EE.variants.map((EE => (0, ME.jsx)("span", {
                                        children: EE
                                      }, EE)))
                                    }), (0, ME.jsx)(JE, {
                                      text: EE.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, EE.name)
                                }))
                              }), TE.length > DE && (0, ME.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  qE(TE.length)
                                },
                                children: ["Show all ", TE.length]
                              }), 0 === TE.length && (0, ME.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", mE, " match."]
                              })]
                            })
                          }
                          var hO = XE(2126),
                            jO = XE(791);
                          const zO = .95 * hO.d;

                          function QO(EE) {
                            return /^\s*```/.test(EE)
                          }

                          function SO(EE, mE) {
                            const XE = [
                              []
                            ];
                            let uE = !1;
                            for (const OE of EE.split("\n")) !uE && mE(OE) && XE.at(-1).length > 0 && XE.push([]), QO(OE) && (uE = !uE), XE.at(-1).push(OE);
                            return XE.map((EE => EE.join("\n").trim())).filter(Boolean)
                          }

                          function iO(EE, mE) {
                            const XE = `${"#".repeat(mE)} `,
                              uE = [];
                            let OE = !1;
                            for (const pE of EE.split("\n")) QO(pE) ? OE = !OE : !OE && pE.startsWith(XE) && uE.push(pE.slice(XE.length).trim());
                            return uE
                          }

                          function sO(EE) {
                            const mE = EE.markdown.replace(/^\s*# .*\n/, "").trim();
                            return EE.badge ? `${EE.badge.note}\n\n${mE}` : mE
                          }

                          function RO(EE) {
                            return EE.badge ? `${EE.title} (${EE.badge.label})` : EE.title
                          }
                          class BO {
                            constructor(EE, mE) {
                              this.origin = mE, this.pages = void 0, this.partPaths = new Map;
                              const XE = EE.map((EE => {
                                const mE = mE => this.resolveLinks(EE, mE).length,
                                  XE = function(EE, mE) {
                                    const XE = EE.map((EE => mE(EE.markdown) + 2)),
                                      uE = XE.reduce(((EE, mE) => EE + mE), 0),
                                      OE = uE / Math.ceil(uE / zO),
                                      pE = [];
                                    let lE = 0;
                                    return EE.forEach(((EE, mE) => {
                                      const uE = XE[mE];
                                      (0 === pE.length || lE + uE > zO || lE + uE / 2 > OE) && (pE.push([]), lE = 0), pE.at(-1).push(EE), lE += uE
                                    })), pE
                                  }(function(EE, mE) {
                                    return SO(EE, (EE => EE.startsWith("## "))).flatMap((EE => {
                                      var XE;
                                      const uE = null !== (XE = iO(EE, 2)[0]) && void 0 !== XE ? XE : "";
                                      if (mE(EE) <= zO) return [{
                                        markdown: EE,
                                        section: uE
                                      }];
                                      let OE = !1,
                                        pE = "";
                                      return SO(EE, (EE => {
                                        const mE = OE && "" !== EE.trim();
                                        return OE = "" === EE.trim(), mE
                                      })).map((EE => {
                                        var mE;
                                        const XE = iO(EE, 3),
                                          OE = EE.startsWith("### ") ? XE[0] : pE;
                                        return pE = null !== (mE = XE.at(-1)) && void 0 !== mE ? mE : pE, {
                                          markdown: EE,
                                          section: uE || OE
                                        }
                                      }))
                                    }))
                                  }(sO(EE), mE), mE);
                                return {
                                  page: EE,
                                  groups: XE.length > 1 ? XE : []
                                }
                              }));
                              for (const {
                                  page: uE,
                                  groups: OE
                                }
                                of XE) OE.forEach(((EE, mE) => {
                                const XE = (0, hO.y)(uE.slug, mE);
                                for (const OE of EE.flatMap((EE => [...iO(EE.markdown, 2), ...iO(EE.markdown, 3)]))) {
                                  const EE = `${uE.id}#${(0,RE.v)(OE)}`;
                                  this.partPaths.has(EE) || this.partPaths.set(EE, XE)
                                }
                              }));
                              this.pages = XE.map((EE => {
                                let {
                                  page: mE,
                                  groups: XE
                                } = EE;
                                return {
                                  page: mE,
                                  path: (0, hO.w)(mE.slug),
                                  markdown: `# ${RO(mE)}\n\n${this.resolveLinks(mE,sO(mE))}\n`,
                                  parts: XE.map(((EE, uE) => this.renderPart(mE, EE, uE, XE.length)))
                                }
                              }))
                            }
                            url(EE) {
                              return `${this.origin}${EE}`
                            }
                            getPage(EE) {
                              return this.pages.find((mE => mE.page.id === EE))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((EE => (EE.parts.length > 0 ? EE.parts : [{
                                path: EE.path,
                                label: "",
                                markdown: EE.markdown
                              }]).filter((EE => EE.markdown.length > hO.d))))
                            }
                            markdownUrl(EE, mE) {
                              const XE = mE && this.partPaths.get(`${EE.id}#${mE}`) || (0, hO.w)(EE.slug);
                              return this.url(mE ? `${XE}#${mE}` : XE)
                            }
                            resolveLinks(EE, mE) {
                              return mE.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((mE, XE) => {
                                var uE;
                                if (XE.startsWith("/")) return `](${this.url(XE)})`;
                                const OE = null !== (uE = im(XE)) && void 0 !== uE ? uE : this.samePageTarget(EE, XE);
                                return OE ? `](${this.markdownUrl(OE.page,OE.anchor)})` : mE
                              }))
                            }
                            samePageTarget(EE, mE) {
                              const XE = (0, RE.v)(mE.slice(1));
                              return Sm(EE, XE) ? {
                                page: EE,
                                anchor: XE
                              } : null
                            }
                            renderPart(EE, mE, XE, uE) {
                              const OE = function(EE) {
                                  const mE = EE.map((EE => EE.section)).filter(Boolean);
                                  if (0 === mE.length) return "";
                                  const XE = mE[0],
                                    uE = mE.at(-1);
                                  return XE === uE ? XE : `${XE} to ${uE}`
                                }(mE),
                                pE = mE.map((EE => EE.markdown)).join("\n\n"),
                                lE = OE ? `It covers ${OE}. ` : "",
                                UE = `Part ${XE+1} of ${uE} of [${RO(EE)}](${this.url((0,hO.w)(EE.slug))}). ${lE}[llms.txt](${this.url(hO.j)}) lists every part.`;
                              return {
                                path: (0, hO.y)(EE.slug, XE),
                                label: OE,
                                markdown: `# ${RO(EE)}, part ${XE+1} of ${uE}\n\n${UE}\n\n${this.resolveLinks(EE,pE)}\n`
                              }
                            }
                            llmsTxt(EE) {
                              const mE = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${fO(hO.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const XE of hm) {
                                mE.push("", `## ${XE.title}`, "");
                                for (const EE of XE.pageIds) {
                                  const XE = this.getPage(EE),
                                    {
                                      page: uE,
                                      parts: OE
                                    } = XE,
                                    pE = `About ${fO(XE.markdown.length)} tokens${OE.length>0?`, in ${OE.length} parts:`:"."}`;
                                  mE.push(`- [${RO(uE)}](${this.url(XE.path)}): ${uE.summary} ${pE}`), OE.forEach(((EE, XE) => {
                                    mE.push(`  - [Part ${XE+1}${EE.label?`: ${EE.label}`:""}](${this.url(EE.path)})`)
                                  }))
                                }
                              }
                              return mE.push("", "## Optional", "", `- [Every page in one file](${this.url(hO.h)}): About ${fO(EE.length)} tokens, for a model with a large context window.`, ""), mE.join("\n")
                            }
                            llmsFullTxt() {
                              return hm.flatMap((EE => EE.pageIds.map((EE => this.getPage(EE).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const EE = this.llmsFullTxt(),
                                mE = this.llmsTxt(EE),
                                XE = new Map([
                                  [hO.p, mE],
                                  [hO.j, mE],
                                  [hO.h, EE]
                                ]);
                              for (const uE of this.pages) {
                                XE.set(uE.path, uE.markdown);
                                for (const EE of uE.parts) XE.set(EE.path, EE.markdown)
                              }
                              return XE
                            }
                          }

                          function fO(EE) {
                            return `${Math.max(1,Math.round(EE/4e3))}K`
                          }
                          let KO = null;

                          function gO() {
                            return KO ??= new BO(Hm, jO.c), KO
                          }
                          var WO = XE(7872);
                          const xO = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: WO.j
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: lm,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${hO.l} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function NO(EE, mE) {
                            const XE = new Set;
                            return hm.flatMap((uE => {
                              if (uE.section === EE) return [{
                                key: uE.title,
                                title: uE.title,
                                links: uE.pageIds.map((EE => ({
                                  pageId: EE
                                })))
                              }];
                              const OE = xO[uE.section];
                              return XE.has(uE.section) || mE && !OE.inStudio ? [] : (XE.add(uE.section), [{
                                key: uE.section,
                                title: OE.groupTitle,
                                links: [{
                                  pageId: OE.landingPageId,
                                  label: OE.linkTitle
                                }]
                              }])
                            }))
                          }
                          const FO = [WO.e, WO.m];

                          function wO(EE) {
                            return gO().getPage(EE.id).parts.length > 0 ? `Read ${hO.l}, then the parts of ${xO[EE.section].promptOwner} ${EE.title} page it lists, so I can ask questions about it.` : `Read ${jO.c}${(0,hO.w)(EE.slug)} so I can ask questions about it. ${xO[EE.section].promptIndex}`
                          }

                          function GO(EE) {
                            let {
                              page: mE
                            } = EE;
                            const [XE, uE] = oE();
                            return (0, ME.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, ME.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  uE(gO().getPage(mE.id).markdown)
                                },
                                children: [(0, ME.jsx)(AE, {
                                  name: !1 === (null === XE || void 0 === XE ? void 0 : XE.failed) ? "check" : "copy"
                                }), (0, ME.jsx)("span", {
                                  children: XE ? XE.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), FO.map((EE => (0, ME.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, WO.d)(EE, wO(mE)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, ME.jsx)(AE, {
                                  name: "external-link"
                                }), (0, ME.jsxs)("span", {
                                  children: ["Open in ", EE.name]
                                })]
                              }, EE.name)))]
                            })
                          }
                          var vO = XE(7880);

                          function nO(EE) {
                            let {
                              label: mE,
                              min: XE,
                              max: uE,
                              step: OE,
                              low: pE,
                              high: lE,
                              onChange: UE
                            } = EE;
                            return (0, ME.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, ME.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, ME.jsx)("span", {
                                  children: mE
                                }), (0, ME.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: pE === lE ? pE : `${pE}\u2013${lE}`
                                })]
                              }), (0, ME.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, ME.jsx)("input", {
                                  type: "range",
                                  min: XE,
                                  max: uE,
                                  step: OE,
                                  value: Math.min(uE, pE),
                                  "aria-label": `Minimum ${mE.toLowerCase()}`,
                                  onChange: EE => {
                                    const mE = Number(EE.target.value);
                                    UE(mE, Math.max(mE, lE))
                                  }
                                }), (0, ME.jsx)("input", {
                                  type: "range",
                                  min: XE,
                                  max: uE,
                                  step: OE,
                                  value: Math.min(uE, lE),
                                  "aria-label": `Maximum ${mE.toLowerCase()}`,
                                  onChange: EE => {
                                    const mE = Number(EE.target.value);
                                    UE(Math.min(mE, pE), mE)
                                  }
                                })]
                              })]
                            })
                          }

                          function VO(EE) {
                            let {
                              label: mE,
                              min: XE,
                              max: uE,
                              step: OE,
                              value: pE,
                              onChange: lE,
                              format: UE = String
                            } = EE;
                            return (0, ME.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, ME.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, ME.jsx)("span", {
                                  children: mE
                                }), (0, ME.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: UE(pE)
                                })]
                              }), (0, ME.jsx)("input", {
                                type: "range",
                                min: XE,
                                max: uE,
                                step: OE,
                                value: Math.min(uE, Math.max(XE, pE)),
                                "aria-label": mE,
                                onChange: EE => {
                                  lE(Number(EE.target.value))
                                }
                              })]
                            })
                          }

                          function YO(EE) {
                            let {
                              opts: mE,
                              onChange: XE
                            } = EE;
                            const uE = mE.colorGradients;
                            if (!fu(uE)) return (0, ME.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, ME.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, ME.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, ME.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: uE.map(((EE, mE) => (0, ME.jsx)("input", {
                                  type: "color",
                                  value: (0, vO.g)(EE.color),
                                  "aria-label": `Colour ${mE+1}`,
                                  onChange: EE => {
                                    const OE = [...uE];
                                    OE[mE] = {
                                      color: (0, vO.d)(EE.target.value)
                                    }, XE(OE)
                                  }
                                }, mE)))
                              })]
                            });
                            const OE = (EE, mE) => {
                              const OE = [...uE];
                              OE[EE] = mE, XE(OE)
                            };
                            return (0, ME.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, ME.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, ME.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, ME.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), uE.map(((EE, mE) => {
                                var XE;
                                const uE = null !== (XE = EE.maxColor) && void 0 !== XE ? XE : EE.minColor;
                                return (0, ME.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, ME.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * EE.timeFraction), "%"]
                                  }), (0, ME.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,vO.g)(EE.minColor)}, ${(0,vO.g)(uE)})`
                                    }
                                  }), (0, ME.jsx)("input", {
                                    type: "color",
                                    value: (0, vO.g)(EE.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*EE.timeFraction)}%`,
                                    onChange: XE => {
                                      OE(mE, {
                                        ...EE,
                                        minColor: [...(0, vO.d)(XE.target.value), EE.minColor[3]]
                                      })
                                    }
                                  }), (0, ME.jsx)("input", {
                                    type: "color",
                                    value: (0, vO.g)(uE),
                                    "aria-label": `Maximum colour at ${Math.round(100*EE.timeFraction)}%`,
                                    onChange: XE => {
                                      OE(mE, {
                                        ...EE,
                                        maxColor: [...(0, vO.d)(XE.target.value), uE[3]]
                                      })
                                    }
                                  })]
                                }, mE)
                              }))]
                            })
                          }
                          const kO = [-.5, -.5, -.5],
                            rO = [.5, .5, .5],
                            ZO = [0, 1, 2, 3, 4, 5, 6, 7].map((EE => [1 & EE ? rO[0] : kO[0], 2 & EE ? rO[1] : kO[1], 4 & EE ? rO[2] : kO[2]]));class dO {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(EE, mE, XE, uE) {
                              const OE = Math.round(31 * mE),
                                pE = Math.round(31 * XE),
                                lE = Math.round(31 * uE),
                                UE = `${OE}|${pE}|${lE}`;
                              let DE = this.tints.get(EE);
                              (!DE || DE.size > 2e3) && (DE = new Map, this.tints.set(EE, DE));
                              let qE = DE.get(UE);
                              if (qE) return qE;
                              qE = document.createElement("canvas"), qE.width = EE.naturalWidth || 16, qE.height = EE.naturalHeight || 16;
                              const CE = qE.getContext("2d");
                              return CE ? (CE.imageSmoothingEnabled = !1, CE.drawImage(EE, 0, 0, qE.width, qE.height), CE.globalCompositeOperation = "multiply", CE.fillStyle = `rgb(${OE/31*255}, ${pE/31*255}, ${lE/31*255})`, CE.fillRect(0, 0, qE.width, qE.height), CE.globalCompositeOperation = "destination-in", CE.drawImage(EE, 0, 0, qE.width, qE.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), DE.set(UE, qE), qE
                            }
                          }

                          function aO(EE) {
                            let {
                              opts: mE,
                              textureUrl: XE,
                              burst: OE,
                              paused: pE
                            } = EE;
                            const lE = (0, uE.useRef)(null),
                              UE = (0, uE.useRef)(mE);
                            UE.current = mE;
                            const DE = (0, uE.useRef)(pE);
                            DE.current = pE;
                            const qE = (0, uE.useRef)(null),
                              CE = (0, uE.useRef)(null),
                              IE = (0, uE.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(EE) {
                                let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const XE = [-.5, -.5, -.5],
                                  uE = [.5, .5, .5];
                                let OE = .5;
                                for (let pE = 0; pE < 40; pE++) {
                                  const pE = gu(EE, XE, uE, mE),
                                    lE = Math.max(pE.life / 30, .001);
                                  for (; Nu(pE, EE.gravity, lE);) OE = Math.max(OE, Math.hypot(pE.pos[0], pE.pos[1], pE.pos[2]) + pE.size / 2)
                                }
                                return OE
                              }(mE)))), [mE]),
                              cE = (0, uE.useRef)(IE);
                            return cE.current = IE, (0, uE.useEffect)((() => {
                              if (qE.current = null, !XE) return;
                              const EE = new Image;
                              let mE = !1;
                              return EE.onload = () => {
                                mE || (qE.current = EE)
                              }, EE.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${XE}`)
                              }, EE.src = XE, () => {
                                mE = !0
                              }
                            }), [XE]), (0, uE.useEffect)((() => {
                              var EE;
                              null === (EE = CE.current) || void 0 === EE || EE.call(CE)
                            }), [mE, OE]), (0, uE.useEffect)((() => {
                              const EE = lE.current,
                                mE = null === EE || void 0 === EE ? void 0 : EE.getContext("2d");
                              if (!EE || !mE) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const XE = new dO;
                              let uE = [],
                                OE = 0,
                                pE = -.7,
                                IE = cE.current,
                                LE = performance.now(),
                                ME = 0,
                                eE = !0,
                                AE = null;
                              const PE = () => {
                                const EE = UE.current,
                                  mE = Math.min(400, Math.max(0, Math.ceil(EE.manualEmitCount)));
                                uE = [];
                                for (let XE = 0; XE < mE; XE++) uE.push(gu(EE, kO, rO, Math.random));
                                OE = 0
                              };
                              CE.current = PE, PE();
                              const oE = lE => {
                                ME = requestAnimationFrame(oE);
                                const CE = Math.min(.05, (lE - LE) / 1e3);
                                if (LE = lE, !eE) return;
                                const JE = window.devicePixelRatio || 1,
                                  TE = Math.round(EE.clientWidth * JE),
                                  yE = Math.round(EE.clientHeight * JE);
                                if (0 === TE || 0 === yE) return;
                                EE.width === TE && EE.height === yE || (EE.width = TE, EE.height = yE);
                                const bE = UE.current;
                                null === AE && (pE += .18 * CE), IE += (cE.current - IE) * Math.min(1, 4 * CE);
                                const HE = .6 * CE;
                                uE = uE.filter((EE => Nu(EE, bE.gravity, HE))), 0 !== uE.length || DE.current || (OE += CE, OE > .6 && PE());
                                const hE = function(EE, mE, XE, uE) {
                                  const OE = 3.2 * uE,
                                    pE = .44 * Math.min(EE, mE) * OE / uE,
                                    lE = Math.cos(XE),
                                    UE = Math.sin(XE),
                                    DE = Math.cos(.42),
                                    qE = Math.sin(.42);
                                  return (XE, uE, CE) => {
                                    const IE = XE * UE + CE * lE,
                                      cE = OE - (uE * qE + IE * DE);
                                    if (cE < .05) return null;
                                    const LE = pE / cE;
                                    return {
                                      x: EE / 2 + (XE * lE - CE * UE) * LE,
                                      y: mE / 2 - (uE * DE - IE * qE) * LE,
                                      scale: LE,
                                      depth: cE
                                    }
                                  }
                                }(TE, yE, pE, IE);
                                ! function(EE, mE, XE, uE, OE) {
                                  const pE = EE.createLinearGradient(0, 0, 0, XE);
                                  pE.addColorStop(0, "#23262d"), pE.addColorStop(1, "#16181c"), EE.globalCompositeOperation = "source-over", EE.globalAlpha = 1, EE.fillStyle = pE, EE.fillRect(0, 0, mE, XE);
                                  const lE = (mE, XE) => {
                                      const OE = uE(mE[0], mE[1], mE[2]),
                                        pE = uE(XE[0], XE[1], XE[2]);
                                      OE && pE && (EE.beginPath(), EE.moveTo(OE.x, OE.y), EE.lineTo(pE.x, pE.y), EE.stroke())
                                    },
                                    UE = Math.ceil(OE) + 1,
                                    DE = kO[1];
                                  EE.lineWidth = 1, EE.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let qE = -UE; qE <= UE; qE++) lE([qE + .5, DE, .5 - UE], [qE + .5, DE, UE + .5]), lE([.5 - UE, DE, qE + .5], [UE + .5, DE, qE + .5]);
                                  EE.strokeStyle = "rgba(255, 255, 255, 0.28)", EE.setLineDash([4, 4]);
                                  for (const qE of ZO)
                                    for (const EE of ZO) {
                                      const mE = [0, 1, 2].filter((mE => qE[mE] !== EE[mE]));
                                      1 === mE.length && qE[mE[0]] < EE[mE[0]] && lE(qE, EE)
                                    }
                                  EE.setLineDash([])
                                }(mE, TE, yE, hE, IE);
                                const jE = qE.current,
                                  zE = uE.map((EE => ({
                                    particle: EE,
                                    at: hE(EE.pos[0], EE.pos[1], EE.pos[2])
                                  }))).filter((EE => null !== EE.at)).sort(((EE, mE) => mE.at.depth - EE.at.depth));
                                mE.imageSmoothingEnabled = !1;
                                for (const EE of function(EE) {
                                    switch (EE) {
                                      case Su.c.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case Su.c.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case Su.c.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case Su.c.MultiplyAdd:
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
                                  }(bE.blendMode)) {
                                  mE.globalCompositeOperation = EE.operation;
                                  for (const {
                                      particle: uE,
                                      at: OE
                                    }
                                    of zE) {
                                    const [pE, lE, UE, DE] = xu(uE), qE = Math.max(1, uE.size * OE.scale);
                                    mE.globalAlpha = EE.usesAlpha ? Math.min(1, Math.max(0, DE)) : 1, jE ? mE.drawImage(XE.get(jE, pE, lE, UE), OE.x - qE / 2, OE.y - qE / 2, qE, qE) : (mE.fillStyle = `rgb(${255*pE}, ${255*lE}, ${255*UE})`, mE.fillRect(OE.x - qE / 2, OE.y - qE / 2, qE, qE))
                                  }
                                }
                                mE.globalCompositeOperation = "source-over", mE.globalAlpha = 1
                              };
                              ME = requestAnimationFrame(oE);
                              const JE = new IntersectionObserver((EE => {
                                let [mE] = EE;
                                eE = mE.isIntersecting
                              }));
                              JE.observe(EE);
                              const TE = mE => {
                                  AE = mE.clientX, EE.setPointerCapture(mE.pointerId)
                                },
                                yE = EE => {
                                  null !== AE && (pE += .01 * (EE.clientX - AE), AE = EE.clientX)
                                },
                                bE = () => {
                                  AE = null
                                };
                              return EE.addEventListener("pointerdown", TE), EE.addEventListener("pointermove", yE), EE.addEventListener("pointerup", bE), EE.addEventListener("pointercancel", bE), () => {
                                cancelAnimationFrame(ME), JE.disconnect(), CE.current = null, EE.removeEventListener("pointerdown", TE), EE.removeEventListener("pointermove", yE), EE.removeEventListener("pointerup", bE), EE.removeEventListener("pointercancel", bE)
                              }
                            }), []), (0, ME.jsx)("canvas", {
                              ref: lE,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${mE.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const tO = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Ep = [{
                              mode: Su.c.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: Su.c.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: Su.c.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: Su.c.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: Su.c.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            mp = (0, uE.forwardRef)((function(EE, mE) {
                              var XE, OE;
                              let {
                                textures: lE
                              } = EE;
                              const UE = (0, DO.d)(),
                                DE = (0, uE.useRef)(null),
                                [qE, CE] = (0, uE.useState)(su),
                                [IE, cE] = (0, uE.useState)("example"),
                                [LE, eE] = (0, uE.useState)(0),
                                [PE, oE] = (0, uE.useState)(!1),
                                TE = EE => {
                                  const mE = "example" === EE ? su : iu(EE);
                                  mE && (CE(mE), cE(EE))
                                };
                              (0, uE.useImperativeHandle)(mE, (() => ({
                                preview: EE => {
                                  var mE;
                                  TE(EE), null === (mE = DE.current) || void 0 === mE || mE.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const yE = EE => {
                                  CE({
                                    ...qE,
                                    ...EE
                                  }), cE(null)
                                },
                                bE = function(EE, mE) {
                                  if (null !== mE) return `${vu}    presetId: "${mE}",\n${nu}\n})`;
                                  const XE = EE.velocityGradients.map((EE => `        {\n            timeFraction: ${Fu(EE.timeFraction)},\n            factor: ${Fu(EE.factor)},\n            factor2: ${Fu(EE.factor2)},\n        },`)),
                                    uE = [`    dir1: ${wu(EE.dir1)},`, `    dir2: ${wu(EE.dir2)},`, nu, `    texture: "${EE.texture}",`, `    minLifeTime: ${Fu(EE.minLifeTime)},`, `    maxLifeTime: ${Fu(EE.maxLifeTime)},`, `    minEmitPower: ${Fu(EE.minEmitPower)},`, `    maxEmitPower: ${Fu(EE.maxEmitPower)},`, `    minSize: ${Fu(EE.minSize)},`, `    maxSize: ${Fu(EE.maxSize)},`, `    manualEmitCount: ${Fu(EE.manualEmitCount)},`, `    gravity: ${wu(EE.gravity)},`, `    colorGradients: ${Gu(EE.colorGradients,"    ")},`, `    velocityGradients: ${XE.length>0?`[\n${XE.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Fu(EE.blendMode)},`];
                                  return void 0 !== EE.hideDist && uE.push(`    hideDist: ${Fu(EE.hideDist)},`), `${vu}${uE.join("\n")}\n})`
                                }(qE, null === IE || "example" === IE ? null : IE),
                                HE = lE.includes(qE.texture) ? lE : [...lE, qE.texture];
                              return (0, ME.jsxs)("section", {
                                ref: DE,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, ME.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, ME.jsxs)("div", {
                                    children: [(0, ME.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, ME.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, ME.jsx)(JE, {
                                    text: bE,
                                    label: "Copy code"
                                  })]
                                }), (0, ME.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, ME.jsx)("button", {
                                    type: "button",
                                    className: pE()("DocsVariantChip", {
                                      Active: "example" === IE
                                    }),
                                    onClick: () => {
                                      TE("example")
                                    },
                                    children: "Example"
                                  }), tO.filter((EE => null !== iu(EE))).map((EE => (0, ME.jsx)("button", {
                                    type: "button",
                                    className: pE()("DocsVariantChip", {
                                      Active: IE === EE
                                    }),
                                    onClick: () => {
                                      TE(EE)
                                    },
                                    children: EE
                                  }, EE))), (0, ME.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== IE && void 0 !== IE ? IE : "custom",
                                    "aria-label": "Preset",
                                    onChange: EE => {
                                      TE(EE.target.value)
                                    },
                                    children: [(0, ME.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === IE && (0, ME.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Qu.c.map((EE => (0, ME.jsx)("option", {
                                      value: EE,
                                      children: EE
                                    }, EE)))]
                                  })]
                                }), (0, ME.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, ME.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, ME.jsx)(aO, {
                                      opts: qE,
                                      textureUrl: null !== (XE = null === UE || void 0 === UE ? void 0 : UE.getParticleTextureUrl(qE.texture)) && void 0 !== XE ? XE : null,
                                      burst: LE,
                                      paused: PE
                                    }), (0, ME.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, ME.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          eE(LE + 1)
                                        },
                                        children: [(0, ME.jsx)(AE, {
                                          name: "replay"
                                        }), (0, ME.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, ME.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": PE,
                                        onClick: () => {
                                          oE(!PE)
                                        },
                                        children: [(0, ME.jsx)(AE, {
                                          name: PE ? "play" : "pause"
                                        }), (0, ME.jsx)("span", {
                                          children: PE ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, ME.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, ME.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, ME.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, ME.jsx)("span", {
                                          children: "Texture"
                                        }), (0, ME.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: qE.texture
                                        })]
                                      }), (0, ME.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: HE.map((EE => {
                                          var mE;
                                          const XE = null !== (mE = null === UE || void 0 === UE ? void 0 : UE.getParticleTextureUrl(EE)) && void 0 !== mE ? mE : null;
                                          return (0, ME.jsx)("button", {
                                            type: "button",
                                            className: pE()("DocsParticleTexture", {
                                              Active: qE.texture === EE
                                            }),
                                            title: EE,
                                            "aria-label": EE,
                                            "aria-pressed": qE.texture === EE,
                                            onClick: () => {
                                              yE({
                                                texture: EE
                                              })
                                            },
                                            children: XE ? (0, ME.jsx)("img", {
                                              src: XE,
                                              alt: ""
                                            }) : (0, ME.jsx)(AE, {
                                              name: "image"
                                            })
                                          }, EE)
                                        }))
                                      })]
                                    }), (0, ME.jsx)(VO, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: qE.manualEmitCount,
                                      onChange: EE => {
                                        yE({
                                          manualEmitCount: EE
                                        })
                                      }
                                    }), (0, ME.jsx)(nO, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: qE.minLifeTime,
                                      high: qE.maxLifeTime,
                                      onChange: (EE, mE) => {
                                        yE({
                                          minLifeTime: EE,
                                          maxLifeTime: mE
                                        })
                                      }
                                    }), (0, ME.jsx)(nO, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: qE.minEmitPower,
                                      high: qE.maxEmitPower,
                                      onChange: (EE, mE) => {
                                        yE({
                                          minEmitPower: EE,
                                          maxEmitPower: mE
                                        })
                                      }
                                    }), (0, ME.jsx)(nO, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: qE.minSize,
                                      high: qE.maxSize,
                                      onChange: (EE, mE) => {
                                        yE({
                                          minSize: EE,
                                          maxSize: mE
                                        })
                                      }
                                    }), (0, ME.jsx)(VO, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (OE = qE.gravity[1]) && void 0 !== OE ? OE : 0,
                                      onChange: EE => {
                                        var mE, XE;
                                        yE({
                                          gravity: [null !== (mE = qE.gravity[0]) && void 0 !== mE ? mE : 0, EE, null !== (XE = qE.gravity[2]) && void 0 !== XE ? XE : 0]
                                        })
                                      }
                                    }), (0, ME.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, ME.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, ME.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, ME.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: qE.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: EE => {
                                          yE({
                                            blendMode: Number(EE.target.value)
                                          })
                                        },
                                        children: Ep.map((EE => {
                                          let {
                                            mode: mE,
                                            label: XE
                                          } = EE;
                                          return (0, ME.jsx)("option", {
                                            value: mE,
                                            children: XE
                                          }, mE)
                                        }))
                                      })]
                                    }), (0, ME.jsx)(YO, {
                                      opts: qE,
                                      onChange: EE => {
                                        yE({
                                          colorGradients: EE
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, ME.jsx)(sE, {
                                  code: bE,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Xp = XE(7889),
                            Op = XE(2599);

                          function pp(EE, mE) {
                            return EE ? Xp.e.includes(mE) ? EE.getIngameIconUrl(mE) : EE.getItemIconUrl(mE) : null
                          }

                          function lp(EE) {
                            var mE, XE, uE;
                            let {
                              part: OE,
                              assets: lE
                            } = EE;
                            const UE = pp(lE, OE.icon),
                              DE = null !== (mE = null === (XE = OE.style) || void 0 === XE ? void 0 : XE.fontSize) && void 0 !== mE ? mE : "1.8em",
                              qE = (0, QX.Ac)(OE.style);
                            return (0, ME.jsxs)("span", {
                              className: pE()("DocsBloxdTextIcon", {
                                Missing: !UE
                              }),
                              style: {
                                width: DE,
                                height: DE,
                                opacity: null === (uE = OE.style) || void 0 === uE ? void 0 : uE.opacity
                              },
                              title: UE ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [UE && qE && (0, ME.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: qE,
                                  maskImage: `url("${UE}")`,
                                  WebkitMaskImage: `url("${UE}")`
                                }
                              }), UE ? (0, ME.jsx)("img", {
                                src: UE,
                                alt: "",
                                className: pE()({
                                  Tinted: qE
                                })
                              }) : (0, ME.jsx)(AE, {
                                name: "image"
                              })]
                            })
                          }

                          function Up(EE) {
                            let {
                              parts: mE,
                              className: XE
                            } = EE;
                            const uE = (0, DO.d)(),
                              OE = [];
                            let lE = [];
                            const UE = EE => {
                              lE.length > 0 && (OE.push((0, ME.jsx)(Op.c, {
                                text: lE
                              }, `run-${EE}`)), lE = [])
                            };
                            return mE.forEach(((EE, mE) => {
                              "icon" !== BX(EE) || iX(EE.icon) ? lE.push(EE) : (UE(mE), OE.push((0, ME.jsx)(lp, {
                                part: EE,
                                assets: uE
                              }, `icon-${mE}`)))
                            })), UE(mE.length), (0, ME.jsx)("div", {
                              className: pE()("DocsStyledTextPreview", XE),
                              children: OE
                            })
                          }
                          const Dp = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let qp = null;

                          function Cp(EE) {
                            if (qp ??= document.createElement("canvas").getContext("2d"), !qp) return "#000000";
                            qp.fillStyle = "#000000", qp.fillStyle = EE;
                            const mE = qp.fillStyle;
                            return mE.startsWith("#") ? mE : "#000000"
                          }

                          function Ip(EE) {
                            let {
                              value: mE,
                              label: XE,
                              onChange: uE
                            } = EE;
                            return (0, ME.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, ME.jsx)("input", {
                                type: "color",
                                value: Cp(mE),
                                "aria-label": `${XE} picker`,
                                onChange: EE => {
                                  uE(EE.target.value)
                                }
                              }), (0, ME.jsx)("input", {
                                type: "text",
                                value: mE,
                                placeholder: "#ffb914 or gold",
                                "aria-label": XE,
                                spellCheck: !1,
                                onChange: EE => {
                                  uE(EE.target.value)
                                }
                              })]
                            })
                          }

                          function cp(EE) {
                            let {
                              value: mE,
                              fontAwesomeIcons: XE,
                              onChange: OE
                            } = EE;
                            const lE = (0, DO.d)(),
                              [UE, DE] = (0, uE.useState)(iX(mE) ? "fontAwesome" : "bloxd"),
                              [qE, CE] = (0, uE.useState)(""),
                              IE = qE.trim().toLowerCase(),
                              cE = "bloxd" === UE ? Xp.e : XE,
                              LE = IE ? cE.filter((EE => EE.toLowerCase().includes(IE))) : cE;
                            return (0, ME.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, ME.jsx)("input", {
                                type: "text",
                                value: mE,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: EE => {
                                  OE(EE.target.value)
                                }
                              }), (0, ME.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, ME.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((EE => (0, ME.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": UE === EE,
                                    className: pE()("DocsVariantChip", {
                                      Active: UE === EE
                                    }),
                                    onClick: () => {
                                      DE(EE)
                                    },
                                    children: "bloxd" === EE ? `Bloxd icons (${Xp.e.length})` : `Font Awesome (${XE.length})`
                                  }, EE))), (0, ME.jsx)("input", {
                                    type: "search",
                                    value: qE,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: EE => {
                                      CE(EE.target.value)
                                    }
                                  })
                                ]
                              }), (0, ME.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [LE.map((EE => {
                                  const XE = "bloxd" === UE ? pp(lE, EE) : null;
                                  return (0, ME.jsx)("button", {
                                    type: "button",
                                    title: EE,
                                    "aria-label": EE,
                                    "aria-pressed": EE === mE,
                                    className: pE()("DocsIconPickerOption", {
                                      Active: EE === mE
                                    }),
                                    onClick: () => {
                                      OE(EE)
                                    },
                                    children: "fontAwesome" === UE ? (0, ME.jsx)(Iu.d, {
                                      name: EE
                                    }) : XE ? (0, ME.jsx)("img", {
                                      src: XE,
                                      alt: ""
                                    }) : (0, ME.jsx)(AE, {
                                      name: "image"
                                    })
                                  }, EE)
                                })), 0 === LE.length && (0, ME.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", qE, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function Lp(EE) {
                            let {
                              property: mE,
                              value: XE,
                              fontAwesomeIcons: uE,
                              onChange: OE
                            } = EE;
                            const {
                              field: pE,
                              label: lE
                            } = mE, UE = EE => "" !== EE || mE.isRequired ? EE : void 0;
                            switch (pE.kind) {
                              case "text":
                                return pE.multiline ? (0, ME.jsx)("textarea", {
                                  value: String(null !== XE && void 0 !== XE ? XE : ""),
                                  rows: 2,
                                  "aria-label": lE,
                                  onChange: EE => {
                                    OE(EE.target.value)
                                  }
                                }) : (0, ME.jsx)("input", {
                                  type: "text",
                                  value: String(null !== XE && void 0 !== XE ? XE : ""),
                                  "aria-label": lE,
                                  onChange: EE => {
                                    OE(UE(EE.target.value))
                                  }
                                });
                              case "size":
                                return (0, ME.jsx)("input", {
                                  type: "text",
                                  value: String(null !== XE && void 0 !== XE ? XE : ""),
                                  placeholder: mE.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": lE,
                                  spellCheck: !1,
                                  onChange: EE => {
                                    OE(UE(EE.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, ME.jsx)(Ip, {
                                  value: String(null !== XE && void 0 !== XE ? XE : ""),
                                  label: lE,
                                  onChange: EE => {
                                    OE(UE(EE))
                                  }
                                });
                              case "colours": {
                                const EE = Array.isArray(XE) ? XE : [],
                                  mE = EE => {
                                    OE(EE.length > 0 ? EE : void 0)
                                  };
                                return (0, ME.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [EE.map(((XE, uE) => (0, ME.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, ME.jsx)(Ip, {
                                      value: XE,
                                      label: `${lE} ${uE+1}`,
                                      onChange: XE => {
                                        mE(EE.map(((EE, mE) => mE === uE ? XE : EE)))
                                      }
                                    }), (0, ME.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${uE+1}`,
                                      onClick: () => {
                                        mE(EE.filter(((EE, mE) => mE !== uE)))
                                      },
                                      children: (0, ME.jsx)(AE, {
                                        name: "cross"
                                      })
                                    })]
                                  }, uE))), (0, ME.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var XE;
                                      mE([...EE, null !== (XE = EE.at(-1)) && void 0 !== XE ? XE : "#ffffff"])
                                    },
                                    children: [(0, ME.jsx)(AE, {
                                      name: "plus"
                                    }), 0 === EE.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var DE;
                                const EE = "number" === typeof XE ? XE : Number(null !== (DE = mE.defaultText) && void 0 !== DE ? DE : 0);
                                return (0, ME.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, ME.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: EE,
                                    "aria-label": lE,
                                    onChange: EE => {
                                      OE(Number(EE.target.value))
                                    }
                                  }), (0, ME.jsx)("output", {
                                    children: EE.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, ME.jsxs)("select", {
                                  value: String(null !== XE && void 0 !== XE ? XE : ""),
                                  "aria-label": lE,
                                  onChange: EE => {
                                    OE(UE(EE.target.value))
                                  },
                                  children: [!mE.isRequired && (0, ME.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", mE.defaultText, ")"]
                                  }), pE.options.map((EE => (0, ME.jsx)("option", {
                                    value: EE,
                                    children: EE
                                  }, EE)))]
                                });
                              case "icon":
                                return (0, ME.jsx)(cp, {
                                  value: String(null !== XE && void 0 !== XE ? XE : ""),
                                  fontAwesomeIcons: uE,
                                  onChange: OE
                                })
                            }
                          }

                          function Mp(EE) {
                            let mE;
                            try {
                              mE = JSON.parse(EE)
                            } catch (XE) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${XE.message}`
                              }
                            }
                            return YX(mE) ? {
                              part: mE,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function ep(EE) {
                            let {
                              parts: mE,
                              index: XE,
                              fontAwesomeIcons: OE,
                              onChange: pE,
                              dF: lE,
                              onClose: UE
                            } = EE;
                            const DE = (0, uE.useContext)(pX),
                              CE = (0, uE.useRef)(null),
                              IE = mE[XE],
                              cE = BX(IE),
                              [LE, eE] = (0, uE.useState)((() => JSON.stringify(IE, null, 2))),
                              PE = (0, uE.useMemo)((() => "other" === cE ? Mp(LE).error : null), [cE, LE]);
                            (0, uE.useEffect)((() => {
                              var EE;
                              null === (EE = CE.current) || void 0 === EE || EE.focus()
                            }), []);
                            const oE = (0, ME.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: EE => {
                                EE.target === EE.currentTarget && UE()
                              },
                              children: (0, ME.jsxs)("div", {
                                ref: CE,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${XE+1}: ${sX[cE]}`,
                                tabIndex: -1,
                                onKeyDown: EE => {
                                  "Escape" === EE.key ? (EE.stopPropagation(), UE()) : "Tab" === EE.key && CE.current && function(EE, mE) {
                                    const XE = Array.from(EE.querySelectorAll(XX.d)),
                                      uE = XE[0],
                                      OE = XE.at(-1);
                                    if (!uE || !OE) return;
                                    const pE = document.activeElement;
                                    !mE.shiftKey || pE !== uE && pE !== EE ? mE.shiftKey || pE !== OE || (mE.preventDefault(), uE.focus()) : (mE.preventDefault(), OE.focus())
                                  }(CE.current, EE)
                                },
                                children: [(0, ME.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, ME.jsxs)("div", {
                                    children: [(0, ME.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", XE + 1]
                                    }), (0, ME.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: sX[cE]
                                    })]
                                  }), (0, ME.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: UE,
                                    children: (0, ME.jsx)(AE, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, ME.jsx)(Up, {
                                  parts: mE,
                                  className: "DocsTextDialogPreview"
                                }), (0, ME.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === cE ? (0, ME.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, ME.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, ME.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: LE,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: EE => {
                                        eE(EE.target.value);
                                        const mE = Mp(EE.target.value);
                                        null !== mE.part && pE(mE.part)
                                      }
                                    }), PE && (0, ME.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: PE
                                    })]
                                  }) : KX[cE].map((EE => {
                                    const mE = WX(IE, EE.path),
                                      XE = EE.isRequired ? JSON.stringify(NX(IE, EE.path)) === JSON.stringify(IE) : void 0 === mE;
                                    return (0, ME.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, ME.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, ME.jsx)("span", {
                                          children: EE.label
                                        }), (0, ME.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: XE,
                                          "aria-label": `Reset ${EE.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            pE(NX(IE, EE.path))
                                          },
                                          children: [(0, ME.jsx)(AE, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, ME.jsx)(Lp, {
                                        property: EE,
                                        value: mE,
                                        fontAwesomeIcons: OE,
                                        onChange: mE => {
                                          pE(xX(IE, EE.path, mE))
                                        }
                                      }), !EE.isRequired && (0, ME.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", EE.defaultText]
                                      })]
                                    }, EE.path.join("."))
                                  }))
                                }), (0, ME.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, ME.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: lE,
                                    children: [(0, ME.jsx)(AE, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, ME.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: UE,
                                    children: "Done"
                                  })]
                                }), (0, ME.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Dp.map((EE => (0, ME.jsx)("option", {
                                    value: EE
                                  }, EE)))
                                })]
                              })
                            });
                            return DE ? (0, qE.createPortal)(oE, DE) : oE
                          }
                          const Ap = [{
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
                            Pp = Object.keys(RX);

                          function op(EE) {
                            let {
                              fontAwesomeIcons: mE
                            } = EE;
                            const [XE, OE] = (0, uE.useState)(Ap[0].parts), [lE, UE] = (0, uE.useState)((() => vX(Ap[0].parts))), [DE, qE] = (0, uE.useState)(null), [CE, IE] = (0, uE.useState)(!1), [cE, LE] = (0, uE.useState)(null), [eE, PE] = (0, uE.useState)(!1), [oE, JE] = (0, uE.useState)(null), TE = (0, uE.useRef)(null), yE = vX(XE);
                            (0, uE.useLayoutEffect)((() => {
                              var EE;
                              if (!oE) return;
                              const mE = EE => {
                                  var mE;
                                  return null === (mE = TE.current) || void 0 === mE ? void 0 : mE.querySelector(`[data-focus-key="${EE}"]`)
                                },
                                XE = mE(oE.key);
                              null === (EE = XE && !XE.disabled ? XE : mE(oE.fallback)) || void 0 === EE || EE.focus(), JE(null)
                            }), [oE]);
                            const bE = EE => {
                                OE(EE), UE(vX(EE)), qE(null)
                              },
                              HE = EE => {
                                bE(XE.filter(((mE, XE) => XE !== EE))), JE({
                                  key: `edit-${Math.min(EE,XE.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              hE = (EE, mE) => {
                                const uE = [...XE],
                                  [OE] = uE.splice(EE, 1);
                                uE.splice(EE + mE, 0, OE), bE(uE);
                                JE({
                                  key: `${mE<0?"up":"down"}-${EE+mE}`,
                                  fallback: `edit-${EE+mE}`
                                })
                              };
                            return (0, ME.jsxs)("section", {
                              ref: TE,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, ME.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, ME.jsxs)("div", {
                                  children: [(0, ME.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, ME.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, ME.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Ap.map((EE => (0, ME.jsx)("button", {
                                  type: "button",
                                  className: pE()("DocsVariantChip", {
                                    Active: yE === vX(EE.parts)
                                  }),
                                  onClick: () => {
                                    bE(EE.parts)
                                  },
                                  children: EE.label
                                }, EE.label)))
                              }), (0, ME.jsx)(Up, {
                                parts: XE,
                                className: "DocsTextEditorPreview"
                              }), (0, ME.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, ME.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, ME.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, ME.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [XE.map(((EE, mE) => {
                                      const uE = BX(EE);
                                      return (0, ME.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, ME.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${mE}`,
                                          "aria-label": `Edit part ${mE+1}, ${sX[uE]}`,
                                          onClick: () => {
                                            LE(mE)
                                          },
                                          children: [(0, ME.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: sX[uE]
                                          }), (0, ME.jsx)(Up, {
                                            parts: [EE],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== uE && (0, ME.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: FX(EE)
                                          })]
                                        }), (0, ME.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, ME.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${mE+1} up`,
                                            "data-focus-key": `up-${mE}`,
                                            disabled: 0 === mE,
                                            onClick: () => {
                                              hE(mE, -1)
                                            },
                                            children: (0, ME.jsx)(AE, {
                                              name: "chevron-up"
                                            })
                                          }), (0, ME.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${mE+1} down`,
                                            "data-focus-key": `down-${mE}`,
                                            disabled: mE === XE.length - 1,
                                            onClick: () => {
                                              hE(mE, 1)
                                            },
                                            children: (0, ME.jsx)(AE, {
                                              name: "chevron-down"
                                            })
                                          }), (0, ME.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${mE+1}`,
                                            onClick: () => {
                                              HE(mE)
                                            },
                                            children: (0, ME.jsx)(AE, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, mE)
                                    })), 0 === XE.length && (0, ME.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, ME.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: EE => {
                                      "Escape" === EE.key && eE && (EE.stopPropagation(), PE(!1), JE({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, ME.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": eE,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        PE(!eE)
                                      },
                                      children: [(0, ME.jsx)(AE, {
                                        name: "plus"
                                      }), "Add a part", (0, ME.jsx)(AE, {
                                        name: eE ? "chevron-up" : "chevron-down"
                                      })]
                                    }), eE && (0, ME.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Pp.map((EE => (0, ME.jsx)("li", {
                                        children: (0, ME.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (EE => {
                                              bE([...XE, RX[EE]]), PE(!1), LE(XE.length)
                                            })(EE)
                                          },
                                          children: sX[EE]
                                        })
                                      }, EE)))
                                    })]
                                  })]
                                }), (0, ME.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, ME.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, ME.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": CE,
                                      onClick: () => {
                                        IE(!CE)
                                      },
                                      children: [(0, ME.jsx)(AE, {
                                        name: CE ? "check" : "pencil"
                                      }), CE ? "Done" : "Edit"]
                                    })]
                                  }), CE ? (0, ME.jsxs)(ME.Fragment, {
                                    children: [(0, ME.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: lE,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: EE => {
                                        UE(EE.target.value);
                                        const mE = kX(EE.target.value);
                                        qE(mE.error), mE.parts && OE(mE.parts)
                                      }
                                    }), DE && (0, ME.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: DE
                                    })]
                                  }) : (0, ME.jsx)(sE, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${yE})`
                                  })]
                                })]
                              }), null !== cE && cE < XE.length && (0, ME.jsx)(ep, {
                                parts: XE,
                                index: cE,
                                fontAwesomeIcons: mE,
                                onChange: EE => {
                                  ((EE, mE) => {
                                    bE(XE.map(((XE, uE) => uE === EE ? mE : XE)))
                                  })(cE, EE)
                                },
                                dF: () => {
                                  HE(cE), LE(null)
                                },
                                onClose: () => {
                                  LE(null), JE({
                                    key: `edit-${cE}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Jp = XE(7912),
                            Tp = XE(7895),
                            yp = XE(7904),
                            bp = XE(7915),
                            Hp = XE(6828);
                          const hp = 40,
                            jp = 800,
                            zp = 150,
                            Qp = 8e3,
                            Sp = 2e3;

                          function ip(EE, mE) {
                            return 12 * Math.log2(mE / EE)
                          }

                          function sp(EE, mE) {
                            return Math.round(EE * 2 ** (mE / 12) * 10) / 10
                          }

                          function Rp(EE) {
                            return `${EE} ms`
                          }

                          function Bp(EE) {
                            return `${EE} st`
                          }
                          const fp = [{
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

                          function Kp(EE) {
                            let {
                              synth: mE,
                              onChange: XE
                            } = EE;
                            const uE = (0, Jp.k)(mE);
                            return (0, ME.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, ME.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, ME.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, ME.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, ME.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, ME.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, ME.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Jp.d.map((EE => (0, ME.jsx)("button", {
                                      type: "button",
                                      className: pE()("DocsVariantChip", {
                                        Active: mE.waveform === EE
                                      }),
                                      "aria-pressed": mE.waveform === EE,
                                      onClick: () => {
                                        XE({
                                          waveform: EE
                                        })
                                      },
                                      children: EE
                                    }, EE)))
                                  })]
                                }), (0, ME.jsx)(VO, {
                                  label: "Pitch",
                                  min: 0,
                                  max: ip(hp, jp),
                                  step: .1,
                                  value: ip(hp, mE.pitchHz),
                                  format: () => `${mE.pitchHz} Hz`,
                                  onChange: EE => {
                                    XE({
                                      pitchHz: sp(hp, EE)
                                    })
                                  }
                                }), (0, ME.jsx)(VO, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: mE.syllableMs,
                                  format: Rp,
                                  onChange: EE => {
                                    XE({
                                      syllableMs: EE
                                    })
                                  }
                                }), (0, ME.jsx)(VO, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: mE.volume,
                                  onChange: EE => {
                                    XE({
                                      volume: EE
                                    })
                                  }
                                })]
                              }), (0, ME.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, ME.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, ME.jsx)(VO, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: mE.durationMs,
                                  format: Rp,
                                  onChange: EE => {
                                    XE({
                                      durationMs: EE
                                    })
                                  }
                                }), (0, ME.jsx)(VO, {
                                  label: "Fade in",
                                  min: 0,
                                  max: uE.durationMs,
                                  step: 1,
                                  value: uE.attackMs,
                                  format: Rp,
                                  onChange: EE => {
                                    XE({
                                      attackMs: EE
                                    })
                                  }
                                }), (0, ME.jsx)(VO, {
                                  label: "Fade out",
                                  min: 0,
                                  max: uE.durationMs - uE.attackMs,
                                  step: 1,
                                  value: uE.releaseMs,
                                  format: Rp,
                                  onChange: EE => {
                                    XE({
                                      releaseMs: EE
                                    })
                                  }
                                }), (0, ME.jsx)(VO, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: mE.glideSemitones,
                                  format: Bp,
                                  onChange: EE => {
                                    XE({
                                      glideSemitones: EE
                                    })
                                  }
                                }), (0, ME.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, ME.jsx)(Hp.c, {
                                    checked: null !== mE.lowpassHz,
                                    onChange: EE => {
                                      XE({
                                        lowpassHz: EE.target.checked ? Sp : null
                                      })
                                    }
                                  }), (0, ME.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== mE.lowpassHz && (0, ME.jsx)(VO, {
                                  label: "Filter",
                                  min: 0,
                                  max: ip(zp, Qp),
                                  step: .1,
                                  value: ip(zp, mE.lowpassHz),
                                  format: () => `${mE.lowpassHz} Hz`,
                                  onChange: EE => {
                                    XE({
                                      lowpassHz: sp(zp, EE)
                                    })
                                  }
                                })]
                              }), (0, ME.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, ME.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), fp.map((EE => {
                                  let {
                                    key: uE,
                                    label: OE,
                                    max: pE
                                  } = EE;
                                  return (0, ME.jsx)(VO, {
                                    label: OE,
                                    min: 0,
                                    max: pE,
                                    step: .1,
                                    value: mE.intonation[uE],
                                    format: Bp,
                                    onChange: EE => {
                                      XE({
                                        intonation: {
                                          ...mE.intonation,
                                          [uE]: EE
                                        }
                                      })
                                    }
                                  }, uE)
                                }))]
                              })]
                            })
                          }
                          const gp = Object.keys(Jp.g),
                            Wp = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function xp(EE) {
                            var mE;
                            const XE = JSON.stringify((0, Jp.k)(EE));
                            return null !== (mE = gp.find((EE => JSON.stringify((0, Jp.k)(Jp.g[EE])) === XE))) && void 0 !== mE ? mE : null
                          }

                          function Np(EE) {
                            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof EE || null === EE) return JSON.stringify(EE);
                            return `{\n${Object.entries(EE).map((EE=>{let[XE,uE]=EE;return`${mE}    ${XE}: ${Np(uE,`${mE}    `)},`})).join("\n")}\n${mE}}`
                          }

                          function Fp(EE, mE, XE) {
                            const uE = xp(EE),
                              OE = [`    line: ${JSON.stringify(mE)},`];
                            return XE && OE.push(`    speakerName: ${JSON.stringify(XE)},`), OE.push("    voice,"), `const voice = ${uE?JSON.stringify(uE):Np((0,Jp.k)(EE))}\n\napi.setClientOption(playerId, "dialogue", {\n${OE.join("\n")}\n})`
                          }
                          const wp = 400,
                            Gp = 90;
                          let vp = null;

                          function np(EE, mE, XE) {
                            return vp ??= new AudioContext, vp.resume(), (0, bp.e)(vp, vp.destination, EE, mE, XE, (() => {}))
                          }

                          function Vp() {
                            const [EE, mE] = (0, uE.useState)(Jp.g.regular), [XE, OE] = (0, uE.useState)(Wp[0]), [lE, UE] = (0, uE.useState)("Innkeeper"), [DE, qE] = (0, uE.useState)(0), CE = mO((EE => EE.volume)), IE = (0, uE.useRef)(null), cE = (0, uE.useRef)(0), LE = (0, uE.useRef)(0), eE = () => {
                              var EE;
                              null === (EE = IE.current) || void 0 === EE || EE.call(IE), IE.current = null
                            };
                            (0, uE.useEffect)((() => () => {
                              var EE;
                              null === (EE = IE.current) || void 0 === EE || EE.call(IE), window.clearTimeout(cE.current)
                            }), []);
                            const PE = (0, uE.useMemo)((() => ({
                                line: XE,
                                speakerName: lE || void 0,
                                voice: EE
                              })), [XE, lE, EE]),
                              oE = (0, uE.useRef)(PE);
                            oE.current = PE;
                            const TE = xp(EE),
                              yE = EE => {
                                window.clearTimeout(cE.current), eE();
                                const {
                                  plan: mE,
                                  synth: XE
                                } = (0, yp.f)(EE);
                                XE && (IE.current = np(XE, mE.blips, CE)), qE((EE => EE + 1))
                              },
                              bE = Fp(EE, XE, lE);
                            return (0, ME.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, ME.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, ME.jsxs)("div", {
                                  children: [(0, ME.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, ME.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, ME.jsx)(JE, {
                                  text: bE,
                                  label: "Copy code"
                                })]
                              }), (0, ME.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [gp.map((EE => (0, ME.jsx)("button", {
                                  type: "button",
                                  className: pE()("DocsVariantChip", {
                                    Active: TE === EE
                                  }),
                                  "aria-pressed": TE === EE,
                                  onClick: () => {
                                    (EE => {
                                      const XE = Jp.g[EE];
                                      mE(XE), yE({
                                        ...PE,
                                        voice: XE
                                      })
                                    })(EE)
                                  },
                                  children: EE
                                }, EE))), !TE && (0, ME.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, ME.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, ME.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, ME.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, ME.jsx)(Tp.d, {
                                      display: PE
                                    }, DE)
                                  }), (0, ME.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: EE => {
                                      EE.preventDefault(), yE(PE)
                                    },
                                    children: [(0, ME.jsx)("input", {
                                      value: XE,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: EE => {
                                        OE(EE.target.value)
                                      }
                                    }), (0, ME.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, ME.jsx)(AE, {
                                        name: "play"
                                      }), (0, ME.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, ME.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Wp.map((EE => (0, ME.jsx)("button", {
                                      type: "button",
                                      className: pE()("DocsVariantChip", {
                                        Active: XE === EE
                                      }),
                                      onClick: () => {
                                        var mE;
                                        OE(mE = EE), yE({
                                          ...PE,
                                          line: mE
                                        })
                                      },
                                      children: EE
                                    }, EE)))
                                  }), (0, ME.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, ME.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, ME.jsx)("input", {
                                      value: lE,
                                      placeholder: "No name",
                                      onChange: EE => {
                                        UE(EE.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, ME.jsx)(Kp, {
                                  synth: EE,
                                  onChange: XE => {
                                    const uE = {
                                      ...EE,
                                      ...XE
                                    };
                                    mE(uE);
                                    const OE = {
                                        ...PE,
                                        voice: uE
                                      },
                                      pE = performance.now();
                                    if (pE - LE.current >= Gp) {
                                      LE.current = pE, eE();
                                      const EE = (0, yp.f)(OE).plan.blips[0];
                                      EE && (IE.current = np((0, Jp.k)(uE), [{
                                        ...EE,
                                        atMs: 0
                                      }], CE))
                                    }
                                    window.clearTimeout(cE.current), cE.current = window.setTimeout((() => {
                                      yE(oE.current)
                                    }), wp)
                                  }
                                })]
                              }), (0, ME.jsx)(sE, {
                                code: bE,
                                lang: "ts"
                              })]
                            })
                          }
                          var Yp = XE(7928);
                          const kp = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            rp = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Zp = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${rp}`, "g"), Yp.p],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, Yp.p]
                            ];

                          function dp(EE) {
                            return `${EE.pageId}#${EE.anchor}`
                          }
                          let ap, tp, El;

                          function ml(EE) {
                            const mE = (0, RE.j)(EE),
                              XE = new Set;
                            for (const [, , uE] of mE.matchAll(RE.f)) {
                              const EE = uE.startsWith("#") ? im(uE) : null,
                                mE = EE ? dp({
                                  pageId: EE.page.id,
                                  anchor: EE.anchor
                                }) : null;
                              null !== mE && (ap || (ap = new Set(Hm.flatMap((EE => em(EE.layout) ? Qm(EE).sections.map((mE => dp({
                                pageId: EE.id,
                                anchor: mE.heading.anchor
                              }))) : [])))), ap).has(mE) && XE.add(mE)
                            }
                            for (const [, , uE] of mE.matchAll(kp)) {
                              const EE = mX(uE);
                              EE && XE.add(dp(EE))
                            }
                            return XE
                          }

                          function Xl(EE, mE) {
                            const XE = new Set,
                              uE = function(EE) {
                                return EE.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(EE);
                            for (const [, OE] of uE.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) XE.add(OE);
                            for (const [OE, pE] of Zp)
                              for (const [, EE] of(0, Yp.e)(uE, OE, pE)) mE.has(EE) && XE.add(EE);
                            return XE
                          }

                          function ul(EE, mE, XE, uE) {
                            const OE = EE.get(mE);
                            OE ? !uE && OE.some((EE => EE.pageId === XE.pageId)) || OE.push(XE) : EE.set(mE, [XE])
                          }
                          const Ol = /^[A-Za-z_$][\w$]*$/;

                          function pl(EE) {
                            return Ol.test(EE.name) ? EE.name : "options"
                          }

                          function ll(EE, mE) {
                            const XE = EE.params.map(pl).join(", ");
                            return mE ? `${EE.name} = (${XE}) => {\n\t\n}` : `api.${EE.name}(${XE})`
                          }

                          function Ul(EE) {
                            let {
                              method: mE,
                              isCallback: XE
                            } = EE;
                            return (0, ME.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, ME.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [XE ? (0, ME.jsxs)(ME.Fragment, {
                                  children: [(0, ME.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: mE.name
                                  }), (0, ME.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, ME.jsxs)(ME.Fragment, {
                                  children: [(0, ME.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, ME.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: mE.name
                                  }), (0, ME.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), mE.params.map(((EE, XE) => (0, ME.jsxs)(uE.Fragment, {
                                  children: [XE > 0 && (0, ME.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, ME.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${mE.name}-${pl(EE)}`,
                                    children: EE.name
                                  })]
                                }, EE.name))), (0, ME.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: XE ? ") => " : ")"
                                }), XE && !mE.returns && (0, ME.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), mE.returns && mE.returns.type && (0, ME.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!XE && (0, ME.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, ME.jsx)(AX, {
                                  type: mE.returns.type
                                })]
                              })]
                            })
                          }

                          function Dl(EE) {
                            let {
                              title: mE,
                              references: XE
                            } = EE;
                            const OE = (0, uE.useContext)(uX);
                            return (0, ME.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, ME.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: mE
                              }), XE.map((EE => (0, ME.jsx)(lE.d, {
                                to: Rm(OE, jm(EE.pageId), EE.anchor),
                                children: EE.label
                              }, `${EE.pageId}#${EE.anchor}`)))]
                            })
                          }

                          function ql(EE) {
                            var mE, XE;
                            let {
                              pageId: uE,
                              anchor: OE
                            } = EE;
                            const pE = dp({
                                pageId: uE,
                                anchor: OE
                              }),
                              lE = null !== (mE = function() {
                                if (!El) {
                                  El = new Map;
                                  const uE = new Set(Hm.filter((EE => "callbacks" === EE.layout)).flatMap((EE => Qm(EE).sections.map((EE => EE.heading.text)))));
                                  for (const OE of Hm)
                                    if (("article" === OE.layout || "snippets" === OE.layout) && "codeApi" === OE.section)
                                      for (const pE of (0, RE.y)(Qm(OE)))
                                        for (const {
                                            code: lE
                                          }
                                          of(0, RE.n)(pE.blocks))
                                          for (const UE of Xl(lE, uE)) {
                                            const uE = EX().get(UE);
                                            if (uE) {
                                              var EE, mE, XE;
                                              const lE = {
                                                pageId: OE.id,
                                                anchor: null !== (EE = null === (mE = pE.heading) || void 0 === mE ? void 0 : mE.anchor) && void 0 !== EE ? EE : "",
                                                label: null !== (XE = OE.navTitle) && void 0 !== XE ? XE : OE.title
                                              };
                                              ul(El, dp(uE), lE, !1)
                                            }
                                          }
                                }
                                return El
                              }().get(pE)) && void 0 !== mE ? mE : [],
                              UE = null !== (XE = function() {
                                if (!tp) {
                                  tp = new Map;
                                  const EE = jm("changelog");
                                  for (const mE of Qm(EE).sections) {
                                    const XE = new Set(mE.blocks.flatMap((EE => [...ml(EE)])));
                                    for (const uE of XE) {
                                      const XE = {
                                        pageId: EE.id,
                                        anchor: mE.heading.anchor,
                                        label: mE.heading.text
                                      };
                                      ul(tp, uE, XE, !0)
                                    }
                                  }
                                }
                                return tp
                              }().get(pE)) && void 0 !== XE ? XE : [];
                            return 0 === lE.length && 0 === UE.length ? null : (0, ME.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [lE.length > 0 && (0, ME.jsx)(Dl, {
                                title: "Used in",
                                references: lE
                              }), UE.length > 0 && (0, ME.jsx)(Dl, {
                                title: "Changelog",
                                references: UE
                              })]
                            })
                          }

                          function Cl(EE) {
                            let {
                              method: mE,
                              pageId: XE,
                              anchor: uE,
                              isCallback: OE
                            } = EE;
                            const pE = OE ? void 0 : Zm().get(mE.name),
                              lE = mE.description.length > 0 || null === pE || void 0 === pE || !pE.description ? mE.description : (0, RE.E)(pE.description);
                            return (0, ME.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, ME.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, ME.jsx)(Eu, {
                                  level: 2,
                                  text: mE.name,
                                  anchor: uE,
                                  className: "DocsCardTitle"
                                }), (0, ME.jsx)(JE, {
                                  text: ll(mE, OE),
                                  label: OE ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, ME.jsx)(Ul, {
                                method: mE,
                                isCallback: OE
                              }), pE && null !== pE.deprecation && (0, ME.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, ME.jsx)("strong", {
                                  children: "Deprecated"
                                }), pE.deprecation && (0, ME.jsxs)(ME.Fragment, {
                                  children: [": ", (0, ME.jsx)(LX, {
                                    text: (UE = pE.deprecation, (0, Yp.A)(UE, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, Yp.l)("`\\w"), (EE => {
                                      let [mE] = EE;
                                      return EX().has(mE) ? `\`${mE}\`` : mE
                                    })))
                                  })]
                                })]
                              }), lE.length > 0 && (0, ME.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, ME.jsx)(Ou, {
                                  blocks: lE
                                })
                              }), mE.params.length > 0 && (0, ME.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, ME.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, ME.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: mE.params.map((EE => (0, ME.jsxs)("div", {
                                    id: `${mE.name}-${pl(EE)}`,
                                    className: "DocsParam",
                                    children: [(0, ME.jsxs)("dt", {
                                      children: [(0, ME.jsx)("code", {
                                        className: "DocsParamName",
                                        children: EE.name
                                      }), (0, ME.jsx)(AX, {
                                        type: EE.type
                                      })]
                                    }), EE.description && (0, ME.jsx)("dd", {
                                      children: (0, ME.jsx)(LX, {
                                        text: EE.description
                                      })
                                    })]
                                  }, EE.name)))
                                })]
                              }), mE.returns && (mE.returns.type || mE.returns.description.length > 0) && (0, ME.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, ME.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, ME.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [mE.returns.type && (0, ME.jsx)(AX, {
                                    type: mE.returns.type
                                  }), mE.returns.description.length > 0 && (0, ME.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, ME.jsx)(Ou, {
                                      blocks: mE.returns.description
                                    })
                                  })]
                                })]
                              }), (0, ME.jsx)(ql, {
                                pageId: XE,
                                anchor: uE
                              })]
                            });
                            var UE
                          }

                          function Il(EE) {
                            var mE;
                            return null !== EE.defaultValue && "undefined" !== EE.defaultValue ? EE.defaultValue : null !== (mE = EE.example) && void 0 !== mE ? mE : "value"
                          }

                          function cl(EE) {
                            let {
                              setting: mE,
                              pageId: XE,
                              anchor: uE,
                              setterSnippet: OE
                            } = EE;
                            const pE = null === mE.defaultValue ? null : DX(mE.defaultValue);
                            return (0, ME.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, ME.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, ME.jsx)(Eu, {
                                  level: 2,
                                  text: mE.name,
                                  anchor: uE,
                                  className: "DocsCardTitle"
                                }), (0, ME.jsx)(JE, {
                                  text: OE(mE.name, Il(mE)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, ME.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, ME.jsxs)("div", {
                                  children: [(0, ME.jsx)("dt", {
                                    children: "Type"
                                  }), (0, ME.jsx)("dd", {
                                    children: (0, ME.jsx)(AX, {
                                      type: mE.type
                                    })
                                  })]
                                }), null !== mE.defaultValue && (0, ME.jsxs)("div", {
                                  children: [(0, ME.jsx)("dt", {
                                    children: "Default"
                                  }), (0, ME.jsx)("dd", {
                                    children: (0, ME.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [pE && (0, ME.jsx)(qX, {
                                        colour: pE
                                      }), mE.defaultValue]
                                    })
                                  })]
                                }), null !== mE.example && (0, ME.jsxs)("div", {
                                  children: [(0, ME.jsx)("dt", {
                                    children: "Example"
                                  }), (0, ME.jsx)("dd", {
                                    children: (0, ME.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: mE.example
                                    })
                                  })]
                                })]
                              }), mE.description.length > 0 && (0, ME.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, ME.jsx)(Ou, {
                                  blocks: mE.description
                                })
                              }), (0, ME.jsx)(ql, {
                                pageId: XE,
                                anchor: uE
                              })]
                            })
                          }

                          function Ll(EE) {
                            let {
                              section: mE
                            } = EE;
                            return (0, ME.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, ME.jsx)(Eu, {
                                level: 2,
                                text: mE.heading.text,
                                anchor: mE.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, ME.jsx)("div", {
                                className: "DocsProse",
                                children: (0, ME.jsx)(Ou, {
                                  blocks: mE.blocks
                                })
                              })]
                            })
                          }

                          function Ml(EE) {
                            let {
                              section: mE
                            } = EE;
                            return (0, ME.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, ME.jsx)(Eu, {
                                level: mE.heading.level,
                                text: mE.heading.text,
                                anchor: mE.heading.anchor
                              }), (0, ME.jsx)(Ou, {
                                blocks: mE.blocks
                              })]
                            })
                          }
                          var el = XE(2401);

                          function Al(EE) {
                            let {
                              action: mE,
                              detail: XE
                            } = EE;
                            return (0, ME.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [mE, (0, ME.jsx)("span", {
                                className: "DocsActionDetail",
                                children: XE
                              })]
                            })
                          }

                          function Pl(EE) {
                            let {
                              label: mE,
                              fileName: XE,
                              detail: uE,
                              blob: OE
                            } = EE;
                            return (0, ME.jsx)(Al, {
                              action: (0, ME.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, el.b)(OE(), XE)
                                },
                                "aria-label": `Download ${XE}`,
                                children: [(0, ME.jsx)(AE, {
                                  name: "layers"
                                }), (0, ME.jsx)("span", {
                                  children: mE
                                })]
                              }),
                              detail: (0, ME.jsxs)(ME.Fragment, {
                                children: [(0, ME.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: XE
                                }), uE && (0, ME.jsx)("span", {
                                  children: uE
                                })]
                              })
                            })
                          }

                          function ol(EE) {
                            let {
                              title: mE,
                              downloads: XE
                            } = EE;
                            return (0, ME.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, ME.jsx)(Eu, {
                                level: 2,
                                text: mE,
                                anchor: (0, RE.v)(mE)
                              }), XE.map((EE => (0, ME.jsx)(Pl, {
                                label: EE.name,
                                fileName: EE.fileName,
                                detail: EE.detail,
                                blob: EE.blob
                              }, EE.fileName)))]
                            })
                          }

                          function Jl() {
                            const [EE, mE] = (0, uE.useState)(null), [OE, pE] = (0, uE.useState)(!1);
                            return (0, uE.useEffect)((() => {
                              let EE = !1;
                              return XE.e(163).then((() => XE(42596))).then((XE => {
                                const uE = XE.getShaderKitDownloads();
                                EE || mE(uE)
                              })).catch((mE => {
                                console.error("Could not load the shader pack downloads", mE), EE || pE(!0)
                              })), () => {
                                EE = !0
                              }
                            }), []), OE ? (0, ME.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : EE ? (0, ME.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, ME.jsx)(ol, {
                                title: "Packs",
                                downloads: EE.packs
                              }), (0, ME.jsx)(ol, {
                                title: "Presets",
                                downloads: EE.presets
                              }), (0, ME.jsx)(ol, {
                                title: "API files",
                                downloads: EE.apiFiles
                              })]
                            }) : (0, ME.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var Tl = XE(7930);

                          function yl() {
                            return (0, ME.jsx)(Al, {
                              action: (0, ME.jsxs)(lE.d, {
                                className: "DocsActionButton",
                                to: Tl.X,
                                children: [(0, ME.jsx)(AE, {
                                  name: "sparkle"
                                }), (0, ME.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function bl() {
                            const EE = nE(),
                              mE = (0, DO.d)(),
                              [XE, OE] = (0, uE.useState)(TO),
                              lE = (0, uE.useMemo)((() => EE.map((EE => EE.name))), [EE]),
                              {
                                filter: UE,
                                setFilter: DE,
                                targetName: qE
                              } = JO(lE, VE),
                              CE = UE.trim().toLowerCase(),
                              IE = (0, uE.useMemo)((() => CE ? EE.filter((EE => [EE.name, EE.file, EE.blocks].some((EE => EE.toLowerCase().includes(CE))))) : EE), [EE, CE]);
                            return (0, ME.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, ME.jsx)(Pl, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([NE], {
                                  type: "text/markdown"
                                })
                              }), (0, ME.jsx)(Cu, {
                                className: "DocsFilterBar",
                                value: UE,
                                placeholder: `Search ${EE.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: EE => {
                                  DE(EE), OE(TO)
                                },
                                count: CE ? {
                                  visible: IE.length,
                                  total: EE.length
                                } : null
                              }), (0, ME.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: IE.slice(0, XE).map((EE => {
                                  var XE;
                                  const uE = null !== (XE = null === mE || void 0 === mE ? void 0 : mE.getBlockTextureUrl(EE.file)) && void 0 !== XE ? XE : null;
                                  return (0, ME.jsxs)("div", {
                                    id: VE(EE.name),
                                    className: pE()("DocsCatalogueTile", {
                                      Linked: EE.name === qE
                                    }),
                                    children: [(0, ME.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: uE && (0, ME.jsx)(bO, {
                                        src: uE
                                      })
                                    }), (0, ME.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: EE.name,
                                      children: [(0, ME.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: FE
                                      }), EE.name.slice(FE.length)]
                                    }), (0, ME.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [EE.file, EE.frames && ` (${EE.frames})`]
                                    }), EE.blocks && (0, ME.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: EE.blocks
                                    }), (0, ME.jsx)(JE, {
                                      text: EE.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, EE.name)
                                }))
                              }), IE.length > XE && (0, ME.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  OE(IE.length)
                                },
                                children: ["Show all ", IE.length]
                              }), 0 === IE.length && (0, ME.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function Hl(EE) {
                            let {
                              section: mE,
                              query: XE
                            } = EE;
                            const {
                              intro: uE
                            } = um(mE);
                            return (0, ME.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, ME.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, ME.jsx)(Eu, {
                                  level: mE.heading.level,
                                  text: mE.heading.text,
                                  anchor: mE.heading.anchor
                                }), (!XE || Om("", uE, XE)) && (0, ME.jsx)(Ou, {
                                  blocks: uE
                                })]
                              }), pm(mE, XE).map((EE => (0, ME.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, ME.jsx)(Eu, {
                                  level: 3,
                                  text: EE.heading.text,
                                  anchor: EE.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, ME.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, ME.jsx)(Ou, {
                                    blocks: EE.blocks
                                  })
                                })]
                              }, EE.heading.anchor)))]
                            })
                          }
                          const hl = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function jl(EE) {
                            var mE, XE;
                            return null !== (mE = null === (XE = EE.cardKind) || void 0 === XE ? void 0 : XE.many) && void 0 !== mE ? mE : hl[EE.layout]
                          }

                          function zl(EE, mE, XE) {
                            return "wgsl" !== EE.layout ? mE.length : mE.reduce(((EE, mE) => EE + pm(mE, XE).length), 0)
                          }

                          function Ql(EE) {
                            let {
                              page: mE,
                              section: XE,
                              query: uE
                            } = EE;
                            if ("wgsl" === mE.layout) return (0, ME.jsx)(Hl, {
                              section: XE,
                              query: uE
                            });
                            if ("methods" === mE.layout || "callbacks" === mE.layout) return (0, ME.jsx)(Cl, {
                              method: Mu(XE),
                              pageId: mE.id,
                              anchor: XE.heading.anchor,
                              isCallback: "callbacks" === mE.layout
                            });
                            if ("settings" === mE.layout) {
                              const EE = function(EE) {
                                const mE = {
                                  name: EE.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const uE of EE.blocks) {
                                  var XE;
                                  if (Lu(uE)) continue;
                                  const EE = "paragraph" === uE.kind ? uE.text.match(eu) : null;
                                  if (!EE) {
                                    mE.description.push(uE);
                                    continue
                                  }
                                  const OE = null !== (XE = cu(EE[2])) && void 0 !== XE ? XE : EE[2];
                                  "Type" === EE[1] ? mE.type = OE : "Default" === EE[1] ? mE.defaultValue = OE : "" !== OE && (mE.example = OE)
                                }
                                return mE.type ? mE : null
                              }(XE);
                              if (EE) return (0, ME.jsx)(cl, {
                                setting: EE,
                                pageId: mE.id,
                                anchor: XE.heading.anchor,
                                setterSnippet: mE.setterSnippet
                              })
                            }
                            return "snippets" === mE.layout ? (0, ME.jsx)(Ll, {
                              section: XE
                            }) : "changelog" === mE.layout ? (0, ME.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, ME.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, ME.jsx)(Eu, {
                                  level: 2,
                                  text: XE.heading.text,
                                  anchor: XE.heading.anchor
                                })
                              }), (0, ME.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, ME.jsx)(Ou, {
                                  blocks: Au(XE.blocks)
                                })
                              })]
                            }) : mE.gallery ? (0, ME.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, ME.jsx)(Eu, {
                                level: XE.heading.level,
                                text: XE.heading.text,
                                anchor: XE.heading.anchor
                              }), (0, ME.jsx)(AO, {
                                kind: mE.gallery,
                                content: Qm(mE),
                                blocks: XE.blocks
                              })]
                            }) : (0, ME.jsx)(Ml, {
                              section: XE
                            })
                          }

                          function Sl(EE) {
                            var mE, XE, OE;
                            let {
                              page: pE,
                              onTocChange: lE
                            } = EE;
                            const UE = Qm(pE),
                              [DE, qE] = (0, uE.useState)(""),
                              CE = "article" !== pE.layout,
                              IE = Uu(pE.gallery) ? pE.gallery : null,
                              cE = null !== IE,
                              LE = DE.trim().toLowerCase(),
                              eE = (0, uE.useRef)(null),
                              AE = (0, uE.useCallback)((EE => {
                                var mE;
                                null === (mE = eE.current) || void 0 === mE || mE.preview(EE)
                              }), []),
                              PE = (0, uE.useMemo)((() => {
                                if (!pE.hasParticlePlayground) return [];
                                const EE = Tu(UE.intro).find((EE => "names" === EE.kind && !EE.names.some((EE => null !== iu(EE.name)))));
                                return "names" === (null === EE || void 0 === EE ? void 0 : EE.kind) ? EE.names.map((EE => EE.name)) : []
                              }), [pE, UE]),
                              oE = (0, uE.useMemo)((() => {
                                if (!pE.hasTextPlayground) return [];
                                const EE = UE.sections.flatMap((EE => EE.blocks.flatMap((EE => {
                                  var mE;
                                  return (null !== (mE = Ju(EE)) && void 0 !== mE ? mE : []).flatMap((EE => iX(EE.name) ? [EE.name] : []))
                                }))));
                                return [...new Set(EE)]
                              }), [pE, UE]),
                              JE = (0, uE.useMemo)((() => LE ? UE.sections.filter((EE => Om(EE.heading.text, EE.blocks, LE))) : UE.sections), [UE, LE]),
                              TE = (0, uE.useMemo)((() => function(EE, mE) {
                                let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return EE.hasTextureCatalogue ? [] : "wgsl" === EE.layout ? mE.flatMap((EE => {
                                  const mE = pm(EE, XE).map((EE => ({
                                    anchor: EE.heading.anchor,
                                    text: EE.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: EE.heading.anchor,
                                    text: EE.heading.text,
                                    level: 2
                                  }, ...mE]
                                })) : "article" !== EE.layout ? mE.map((EE => ({
                                  anchor: EE.heading.anchor,
                                  text: EE.heading.text,
                                  level: 2
                                }))) : mE.flatMap((EE => {
                                  const mE = EE.blocks.flatMap((EE => "heading" === EE.kind && 3 === EE.level ? [{
                                    anchor: EE.anchor,
                                    text: EE.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: EE.heading.anchor,
                                    text: EE.heading.text,
                                    level: 2
                                  }, ...mE]
                                }))
                              }(pE, JE, LE)), [pE, JE, LE]),
                              yE = zl(pE, UE.sections, ""),
                              bE = null !== (mE = pE.childPageIds) && void 0 !== mE ? mE : pE.cardPageIds;
                            return (0, uE.useEffect)((() => {
                              lE(TE)
                            }), [TE, lE]), (0, ME.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, ME.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, ME.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [UE.title || pE.title, pE.badge && (0, ME.jsx)(yX, {
                                    label: pE.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, ME.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (XE = null === (OE = pE.badge) || void 0 === OE ? void 0 : OE.note) && void 0 !== XE ? XE : pE.summary
                                }), (0, ME.jsx)(GO, {
                                  page: pE
                                }), CE && (0, ME.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, ME.jsxs)("span", {
                                    children: [(0, ME.jsx)("strong", {
                                      children: yE
                                    }), " ", jl(pE)]
                                  })
                                })]
                              }), "" === pE.slug && (0, ME.jsx)(oO, {}), IE && (0, ME.jsx)(HO, {
                                kind: IE
                              }, IE), pE.hasParticlePlayground && (0, ME.jsx)(mp, {
                                ref: eE,
                                textures: PE
                              }), !cE && UE.intro.length > 0 && (0, ME.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: pE.gallery ? (0, ME.jsx)(qO.Provider, {
                                  value: pE.hasParticlePlayground ? AE : null,
                                  children: (0, ME.jsx)(AO, {
                                    kind: pE.gallery,
                                    content: UE,
                                    blocks: UE.intro
                                  })
                                }) : (0, ME.jsx)(Ou, {
                                  blocks: Au(UE.intro)
                                })
                              }), pE.hasShaderPackBrowse && (0, ME.jsx)(yl, {}), pE.hasTextPlayground && (0, ME.jsx)(op, {
                                fontAwesomeIcons: oE
                              }), pE.hasVoicePlayground && (0, ME.jsx)(Vp, {}), bE && (0, ME.jsx)(oO, {
                                cards: bE.map((EE => ({
                                  pageId: EE
                                }))),
                                label: pE.title
                              }), pE.hasTextureCatalogue && (0, ME.jsx)(bl, {}), pE.hasShaderDownloads && (0, ME.jsx)(Jl, {}), CE && (0, ME.jsx)(Cu, {
                                className: "DocsFilterBar",
                                value: DE,
                                placeholder: `Filter ${yE} ${jl(pE)}\u2026`,
                                label: `Filter ${jl(pE)}`,
                                onChange: qE,
                                count: LE ? {
                                  visible: zl(pE, JE, LE),
                                  total: yE
                                } : null
                              }), !cE && !pE.hasTextureCatalogue && (0, ME.jsxs)("div", {
                                className: `DocsSections Layout-${pE.layout}`,
                                children: [JE.map((EE => (0, ME.jsx)(Ql, {
                                  page: pE,
                                  section: EE,
                                  query: LE
                                }, EE.heading.anchor))), LE && 0 === JE.length && (0, ME.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", jl(pE), " match \u201c", DE, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const il = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function sl(EE) {
                            let {
                              entry: mE,
                              isActive: XE,
                              onNavigate: uE,
                              label: OE,
                              children: lE
                            } = EE;
                            return (0, ME.jsx)("a", {
                              href: `#${mE.anchor}`,
                              "aria-label": OE,
                              className: pE()(`Level${mE.level}`, {
                                Active: XE
                              }),
                              "aria-current": XE ? "location" : void 0,
                              onClick: EE => {
                                EE.preventDefault(), uE(mE.anchor)
                              },
                              children: lE
                            })
                          }

                          function Rl(EE) {
                            let {
                              toc: mE,
                              activeAnchor: XE,
                              onNavigate: OE
                            } = EE;
                            const lE = Math.max(0, mE.findIndex((EE => EE.anchor === XE))),
                              UE = (0, uE.useRef)(null),
                              DE = (0, uE.useRef)(!1);
                            (0, uE.useEffect)((() => {
                              var EE, XE;
                              const uE = null === (EE = UE.current) || void 0 === EE ? void 0 : EE.closest(".DocsToc"),
                                OE = null === (XE = UE.current) || void 0 === XE ? void 0 : XE.querySelector(".DocsTimelineNotch.Active");
                              if (!uE || !OE) return;
                              let pE = 0;
                              if (lE === mE.length - 1) pE = uE.scrollHeight;
                              else if (lE > 0) {
                                const EE = uE.getBoundingClientRect(),
                                  mE = OE.getBoundingClientRect();
                                pE = uE.scrollTop + mE.top + mE.height / 2 - (EE.top + uE.clientHeight / 2)
                              }
                              uE.scrollTo({
                                top: pE,
                                behavior: DE.current ? "smooth" : "auto"
                              }), DE.current = !0
                            }), [lE, mE.length]);
                            const qE = [];
                            return mE.forEach(((EE, mE) => {
                              var XE, uE, OE;
                              const pE = function(EE) {
                                  const mE = EE.trim().match(il);
                                  return mE ? {
                                    day: mE[1],
                                    month: `${mE[2]} ${mE[3]}`
                                  } : null
                                }(EE.text),
                                lE = null !== (XE = null === pE || void 0 === pE ? void 0 : pE.month) && void 0 !== XE ? XE : null;
                              null !== lE && (null === (uE = qE.at(-1)) || void 0 === uE ? void 0 : uE.month) === lE || qE.push({
                                month: lE,
                                entries: []
                              }), qE.at(-1).entries.push({
                                entry: EE,
                                day: null !== (OE = null === pE || void 0 === pE ? void 0 : pE.day) && void 0 !== OE ? OE : null,
                                index: mE
                              })
                            })), (0, ME.jsx)("ol", {
                              ref: UE,
                              className: "DocsTimeline",
                              children: qE.map((EE => {
                                let {
                                  month: mE,
                                  entries: XE
                                } = EE;
                                return (0, ME.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [mE && (0, ME.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: mE
                                  }), (0, ME.jsx)("ol", {
                                    children: XE.map((EE => {
                                      let {
                                        entry: mE,
                                        day: XE,
                                        index: uE
                                      } = EE;
                                      return (0, ME.jsx)("li", {
                                        className: pE()("DocsTimelineNotch", {
                                          Passed: uE < lE,
                                          Active: uE === lE
                                        }),
                                        children: (0, ME.jsx)(sl, {
                                          entry: mE,
                                          isActive: uE === lE,
                                          onNavigate: OE,
                                          label: mE.text,
                                          children: (0, ME.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== XE && void 0 !== XE ? XE : mE.text
                                          })
                                        })
                                      }, mE.anchor)
                                    }))
                                  })]
                                }, XE[0].entry.anchor)
                              }))
                            })
                          }

                          function Bl(EE) {
                            let {
                              isChangelog: mE,
                              toc: XE,
                              activeAnchor: uE,
                              onNavigate: OE
                            } = EE;
                            return 0 === XE.length ? null : (0, ME.jsxs)(ME.Fragment, {
                              children: [(0, ME.jsx)("div", {
                                className: "DocsTocTitle",
                                children: mE ? "Updates" : "On this page"
                              }), mE ? (0, ME.jsx)(Rl, {
                                toc: XE,
                                activeAnchor: uE,
                                onNavigate: OE
                              }) : (0, ME.jsx)("ul", {
                                children: XE.map((EE => (0, ME.jsx)("li", {
                                  children: (0, ME.jsx)(sl, {
                                    entry: EE,
                                    isActive: EE.anchor === uE,
                                    onNavigate: OE,
                                    children: EE.text.replace(/`/g, "")
                                  })
                                }, EE.anchor)))
                              })]
                            })
                          }
                          const fl = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            Kl = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            gl = 20,
                            Wl = 10,
                            xl = 40,
                            Nl = 120,
                            Fl = new Map;

                          function wl(EE) {
                            if (EE.hasTextureCatalogue) return nE().map((mE => ({
                              page: EE,
                              anchor: VE(mE.name),
                              title: mE.name,
                              kind: "Texture",
                              text: mE.blocks,
                              listedUnder: EE.title
                            })));
                            const mE = EE.gallery;
                            if (!mE) return [];
                            if (Uu(mE)) return function(EE) {
                              return qu(EE).entries.map((EE => EE.name))
                            }(mE).map((XE => ({
                              page: EE,
                              anchor: bu(mE, XE),
                              title: XE,
                              kind: Kl[mE],
                              text: "",
                              listedUnder: EE.title
                            })));
                            const XE = Qm(EE);
                            return (0, RE.y)(XE).flatMap((uE => {
                              const OE = uE.heading ? `${EE.title} \u203a ${uE.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : EE.title;
                              return hu(mE, XE, uE.blocks).flatMap((XE => "names" !== XE.kind ? [] : XE.names.map((uE => {
                                const pE = XE.isSongs ? "Song" : Kl[mE];
                                return {
                                  page: EE,
                                  anchor: uE.anchor,
                                  title: uE.name,
                                  kind: pE,
                                  text: "",
                                  listedUnder: OE
                                }
                              }))))
                            }))
                          }

                          function Gl(EE) {
                            return EE.filter((EE => "paragraph" === EE.kind)).map(RE.j).join(" ").replace(/[`*]/g, "")
                          }

                          function vl(EE) {
                            return Qm(EE).sections.flatMap((mE => um(mE).cards.map((mE => {
                              var XE, uE;
                              return {
                                page: EE,
                                anchor: mE.heading.anchor,
                                title: mE.heading.text,
                                kind: null !== (XE = null === (uE = EE.cardKind) || void 0 === uE ? void 0 : uE.one) && void 0 !== XE ? XE : "Section",
                                text: Gl(mE.blocks)
                              }
                            }))))
                          }

                          function nl(EE, mE, XE) {
                            const uE = EE.title.toLowerCase();
                            let OE = 0;
                            if (uE === mE) OE = 100;
                            else if (uE.startsWith(mE)) OE = 80;
                            else if (uE.includes(mE)) OE = 60;
                            else if (XE.every((EE => uE.includes(EE)))) OE = 45;
                            else {
                              if (!EE.text.toLowerCase().includes(mE)) return 0;
                              OE = 20
                            }
                            return OE - Math.min(uE.length / 10, 9) + ("Page" === EE.kind ? 8 : "Method" === EE.kind ? 3 : 0) - (EE.listedUnder ? gl : 0)
                          }

                          function Vl(EE, mE) {
                            const XE = EE.toLowerCase().indexOf(mE),
                              uE = Math.max(0, XE - Nl / 3);
                            return `${uE>0?"\u2026":""}${EE.slice(uE,uE+Nl)}${uE+Nl<EE.length?"\u2026":""}`
                          }

                          function Yl(EE) {
                            let {
                              text: mE,
                              query: XE
                            } = EE;
                            const uE = XE ? mE.toLowerCase().indexOf(XE) : -1;
                            return -1 === uE ? (0, ME.jsx)(ME.Fragment, {
                              children: mE
                            }) : (0, ME.jsxs)(ME.Fragment, {
                              children: [mE.slice(0, uE), (0, ME.jsx)("mark", {
                                children: mE.slice(uE, uE + XE.length)
                              }), mE.slice(uE + XE.length)]
                            })
                          }

                          function kl(EE) {
                            let {
                              basePath: mE,
                              section: XE,
                              onClose: OE
                            } = EE;
                            const lE = (0, UE.A)(),
                              [DE, qE] = (0, uE.useState)(""),
                              [CE, IE] = (0, uE.useState)(0),
                              cE = (0, uE.useRef)(null),
                              LE = (0, uE.useRef)(null),
                              eE = DE.trim().toLowerCase(),
                              PE = (0, uE.useMemo)((() => {
                                const EE = function(EE) {
                                  let mE = Fl.get(EE);
                                  mE || (mE = Hm.filter((mE => mE.section === EE)).flatMap((EE => {
                                    const mE = Qm(EE),
                                      XE = {
                                        page: EE,
                                        anchor: "",
                                        title: EE.title,
                                        kind: "Page",
                                        text: EE.summary
                                      };
                                    if (EE.hasTextureCatalogue) return [XE, ...wl(EE)];
                                    if ("wgsl" === EE.layout) return [XE, ...mE.sections.map((mE => ({
                                      page: EE,
                                      anchor: mE.heading.anchor,
                                      title: mE.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...vl(EE)];
                                    const uE = mE.sections.flatMap((mE => {
                                      const XE = {
                                          page: EE,
                                          anchor: mE.heading.anchor,
                                          title: mE.heading.text.replace(/`/g, ""),
                                          kind: fl[EE.layout],
                                          text: Gl(mE.blocks)
                                        },
                                        uE = mE.blocks.flatMap((mE => "article" === EE.layout && "heading" === mE.kind && 3 === mE.level ? [{
                                          page: EE,
                                          anchor: mE.anchor,
                                          title: mE.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: XE.title
                                        }] : []));
                                      return [XE, ...uE]
                                    }));
                                    return [XE, ...uE, ...wl(EE)]
                                  })), Fl.set(EE, mE));
                                  return mE
                                }(XE);
                                if (!eE) return EE.filter((EE => "Page" === EE.kind));
                                const mE = eE.split(/\s+/);
                                let uE = 0;
                                return EE.map((EE => ({
                                  entry: EE,
                                  score: nl(EE, eE, mE)
                                }))).filter((EE => EE.score > 0)).sort(((EE, mE) => mE.score - EE.score)).filter((EE => !EE.entry.listedUnder || (uE++, uE <= Wl))).slice(0, xl).map((EE => EE.entry))
                              }), [eE, XE]);
                            (0, uE.useEffect)((() => {
                              IE(0)
                            }), [eE]), (0, uE.useEffect)((() => {
                              const EE = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === EE || void 0 === EE || EE.focus()
                              }
                            }), []), (0, uE.useEffect)((() => {
                              var EE, mE;
                              null === (EE = cE.current) || void 0 === EE || null === (mE = EE.querySelector(".Active")) || void 0 === mE || mE.scrollIntoView({
                                block: "nearest"
                              })
                            }), [CE]);
                            const oE = EE => {
                              lE(Rm(mE, EE.page, EE.anchor)), OE()
                            };
                            return (0, ME.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: EE => {
                                EE.target === EE.currentTarget && OE()
                              },
                              children: (0, ME.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: EE => {
                                  EE.target !== LE.current && EE.preventDefault()
                                },
                                onKeyDown: EE => {
                                  if ("Escape" === EE.key) OE();
                                  else if ("Tab" === EE.key) {
                                    var mE;
                                    EE.preventDefault(), null === (mE = LE.current) || void 0 === mE || mE.focus()
                                  }
                                },
                                children: [(0, ME.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, ME.jsx)(AE, {
                                    name: "magnifying-glass"
                                  }), (0, ME.jsx)("input", {
                                    ref: LE,
                                    autoFocus: !0,
                                    value: DE,
                                    placeholder: xO[XE].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": PE.length > 0 ? `DocsSearchResult-${CE}` : void 0,
                                    onChange: EE => {
                                      qE(EE.target.value)
                                    },
                                    onKeyDown: EE => {
                                      if ("ArrowDown" === EE.key || "ArrowUp" === EE.key) {
                                        EE.preventDefault();
                                        const mE = "ArrowDown" === EE.key ? 1 : -1;
                                        IE((CE + mE + PE.length) % Math.max(PE.length, 1))
                                      } else "Enter" === EE.key && PE[CE] && oE(PE[CE])
                                    }
                                  }), (0, ME.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, ME.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: cE,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!eE && (0, ME.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), PE.map(((EE, mE) => {
                                    var XE;
                                    return (0, ME.jsxs)("li", {
                                      id: `DocsSearchResult-${mE}`,
                                      role: "option",
                                      "aria-selected": mE === CE,
                                      className: pE()("DocsSearchResult", {
                                        Active: mE === CE
                                      }),
                                      onMouseMove: () => {
                                        IE(mE)
                                      },
                                      onClick: () => {
                                        oE(EE)
                                      },
                                      children: [(0, ME.jsx)(AE, {
                                        name: EE.page.icon
                                      }), (0, ME.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, ME.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, ME.jsx)(Yl, {
                                            text: EE.title,
                                            query: eE
                                          }), "Page" === EE.kind && EE.page.badge && (0, ME.jsx)(yX, {
                                            label: EE.page.badge.label
                                          })]
                                        }), EE.text && (0, ME.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, ME.jsx)(Yl, {
                                            text: Vl(EE.text, eE),
                                            query: eE
                                          })
                                        })]
                                      }), (0, ME.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === EE.kind ? "Page" : null !== (XE = EE.listedUnder) && void 0 !== XE ? XE : `${EE.kind} \xb7 ${EE.page.title}`
                                      })]
                                    }, `${EE.page.id}#${EE.anchor}`)
                                  })), eE && 0 === PE.length && (0, ME.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", DE, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function rl(EE, mE) {
                            if (mE < 10) return `${EE.toFixed(1)}s`;
                            const XE = Math.floor(EE);
                            return `${Math.floor(XE/60)}:${String(XE%60).padStart(2,"0")}`
                          }

                          function Zl() {
                            const EE = mO((EE => EE.track)),
                              mE = mO((EE => EE.volume)),
                              [XE, OE] = (0, uE.useState)(0),
                              lE = (0, uE.useRef)(Vu);
                            if ((0, uE.useEffect)((() => {
                                if (!EE) return;
                                if (OE(pO()), "playing" !== EE.status) return;
                                let mE = 0;
                                const XE = () => {
                                  OE(pO()), mE = requestAnimationFrame(XE)
                                };
                                return mE = requestAnimationFrame(XE), () => {
                                  cancelAnimationFrame(mE)
                                }
                              }), [EE]), !EE) return null;
                            const UE = "paused" !== EE.status,
                              DE = Math.min(XE, EE.duration);
                            return (0, ME.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, ME.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, ME.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": UE ? `Pause ${EE.name}` : `Play ${EE.name}`,
                                  onClick: OO,
                                  children: (0, ME.jsx)(AE, {
                                    name: UE ? "pause" : "play"
                                  })
                                }), (0, ME.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, ME.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, ME.jsx)("code", {
                                      children: EE.name
                                    }), (0, ME.jsx)("span", {
                                      children: EE.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, ME.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, ME.jsx)("span", {
                                      children: rl(DE, EE.duration)
                                    }), (0, ME.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: EE.duration || 1,
                                      step: .01,
                                      value: DE,
                                      disabled: 0 === EE.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${rl(DE,EE.duration)} of ${rl(EE.duration,EE.duration)}`,
                                      onChange: EE => {
                                        const mE = Number(EE.target.value);
                                        ! function(EE) {
                                          var mE;
                                          du = EE, null === (mE = ru) || void 0 === mE || mE.seek(EE)
                                        }(mE), OE(mE)
                                      }
                                    }), (0, ME.jsx)("span", {
                                      children: EE.duration > 0 ? rl(EE.duration, EE.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, ME.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, ME.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === mE ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === mE ? lO(lE.current) : (lE.current = mE, lO(0))
                                    },
                                    children: (0, ME.jsx)(AE, {
                                      name: "volume",
                                      className: pE()({
                                        Muted: 0 === mE
                                      })
                                    })
                                  }), (0, ME.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: mE,
                                    "aria-label": "Volume",
                                    onChange: EE => {
                                      lO(Number(EE.target.value))
                                    }
                                  })]
                                }), (0, ME.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var mE;
                                    null === (mE = document.querySelector(`[data-docs-track="${CSS.escape(Yu(EE.name,EE.isSong))}"]`)) || void 0 === mE || mE.focus(), UO()
                                  },
                                  children: (0, ME.jsx)(AE, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var dl = XE(51);
                          const al = "docsTheme",
                            tl = window.matchMedia("(prefers-color-scheme: light)");

                          function EU(EE) {
                            let {
                              theme: mE,
                              onChange: XE
                            } = EE;
                            const uE = "dark" === mE ? "light" : "dark";
                            return (0, ME.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${uE} theme`,
                              title: `Switch to ${uE} theme`,
                              onClick: () => {
                                XE(uE)
                              },
                              children: (0, ME.jsx)(AE, {
                                name: "dark" === mE ? "moon" : "sun"
                              })
                            })
                          }
                          const mU = "https://github.com/Bloxdy/code-api",
                            XU = "https://discord.gg/playbloxd",
                            uU = 180,
                            OU = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function pU(EE) {
                            let {
                              basePath: mE,
                              activePage: XE,
                              embedded: uE,
                              onNavigate: OE
                            } = EE;
                            return (0, ME.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: NO(XE.section, uE).map((EE => (0, ME.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, ME.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: EE.title
                                }), EE.links.map((EE => {
                                  var uE;
                                  let {
                                    pageId: UE,
                                    label: DE
                                  } = EE;
                                  const qE = jm(UE);
                                  return (0, ME.jsxs)(lE.d, {
                                    to: Rm(mE, qE),
                                    className: pE()("DocsNavLink", {
                                      Active: qE.id === XE.id
                                    }),
                                    "aria-current": qE.id === XE.id ? "page" : void 0,
                                    onClick: OE,
                                    children: [(0, ME.jsx)(AE, {
                                      name: qE.icon
                                    }), (0, ME.jsxs)("span", {
                                      children: [null !== (uE = null !== DE && void 0 !== DE ? DE : qE.navTitle) && void 0 !== uE ? uE : qE.title, qE.badge && (0, ME.jsx)(yX, {
                                        label: qE.badge.label
                                      })]
                                    })]
                                  }, qE.id)
                                }))]
                              }, EE.key)))
                            })
                          }

                          function lU(EE) {
                            let {
                              basePath: mE,
                              page: XE
                            } = EE;
                            const uE = (OE = XE.section, hm.filter((EE => EE.section === OE)).flatMap((EE => EE.pageIds)));
                            var OE;
                            const pE = uE.indexOf(XE.id),
                              UE = pE > 0 ? jm(uE[pE - 1]) : null,
                              DE = pE < uE.length - 1 ? jm(uE[pE + 1]) : null;
                            return (0, ME.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [UE ? (0, ME.jsxs)(lE.d, {
                                className: "DocsPagerLink Previous",
                                to: Rm(mE, UE),
                                children: [(0, ME.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, ME.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: UE.title
                                })]
                              }) : (0, ME.jsx)("span", {}), DE && (0, ME.jsxs)(lE.d, {
                                className: "DocsPagerLink Next",
                                to: Rm(mE, DE),
                                children: [(0, ME.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, ME.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: DE.title
                                })]
                              })]
                            })
                          }

                          function UU(EE) {
                            let {
                              basePath: mE,
                              embedded: XE = !1
                            } = EE;
                            const {
                              pageSlug: OE = "",
                              subPageSlug: qE
                            } = (0, UE.E)(), CE = (0, UE.w)(), IE = (0, UE.A)(), cE = (LE = qE ? `${OE}/${qE}` : OE, Hm.find((EE => EE.slug === LE)));
                            var LE;
                            const [eE, PE] = function() {
                              const [EE, mE] = (0, uE.useState)((() => {
                                const EE = dl.f.getItem(al);
                                return "dark" === EE || "light" === EE ? EE : null
                              })), [XE, OE] = (0, uE.useState)(tl.matches ? "light" : "dark");
                              return (0, uE.useEffect)((() => {
                                const EE = () => {
                                  OE(tl.matches ? "light" : "dark")
                                };
                                return tl.addEventListener("change", EE), () => {
                                  tl.removeEventListener("change", EE)
                                }
                              }), []), [null !== EE && void 0 !== EE ? EE : XE, EE => {
                                dl.f.setItem(al, EE), mE(EE)
                              }]
                            }(), [oE, JE] = (0, uE.useState)(null), [TE, yE] = (0, uE.useState)(!1), [bE, HE] = (0, uE.useState)(!1), [hE, jE] = (0, uE.useState)([]), zE = function(EE, mE) {
                              const [XE, OE] = (0, uE.useState)("");
                              return (0, uE.useEffect)((() => {
                                if (!mE) return;
                                let XE = 0;
                                const uE = () => {
                                    var uE, pE;
                                    XE = 0;
                                    const lE = mE.getBoundingClientRect().top + uU;
                                    let UE = null !== (uE = null === (pE = EE[0]) || void 0 === pE ? void 0 : pE.anchor) && void 0 !== uE ? uE : "";
                                    for (const mE of EE) {
                                      const EE = document.getElementById(mE.anchor);
                                      EE && EE.getBoundingClientRect().top <= lE && (UE = mE.anchor)
                                    }
                                    mE.scrollTop + mE.clientHeight >= mE.scrollHeight - 2 && mE.scrollTop > 0 && EE.length > 0 && (UE = EE[EE.length - 1].anchor), OE(UE)
                                  },
                                  pE = () => {
                                    XE || (XE = requestAnimationFrame(uE))
                                  };
                                return uE(), mE.addEventListener("scroll", pE, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(XE), mE.removeEventListener("scroll", pE)
                                }
                              }), [EE, mE]), XE
                            }(hE, oE), QE = "" === OE && CE.hash ? function(EE) {
                              const mE = (0, RE.t)(EE);
                              if (Sm(jm("welcome"), mE)) return null;
                              const XE = Object.hasOwn(sm, mE) ? sm[mE] : null;
                              if (XE) return {
                                page: jm(XE.pageId),
                                anchor: XE.anchor
                              };
                              const uE = jm("readme");
                              return Sm(uE, mE) ? {
                                page: uE,
                                anchor: mE
                              } : im(`#${mE}`)
                            }(CE.hash) : null;
                            (0, uE.useEffect)((() => (DE.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              DE.e.set({
                                musicOnFromPage: !0
                              }), UO()
                            })), []), (0, uE.useEffect)((() => {
                              const EE = EE => {
                                const mE = EE.target;
                                if (mE.closest(".DocsTextDialog")) return;
                                const XE = mE.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(mE.tagName);
                                "k" === EE.key && (EE.metaKey || EE.ctrlKey) || "/" === EE.key && !XE ? (EE.preventDefault(), HE(!0)) : "Escape" === EE.key && yE(!1)
                              };
                              return window.addEventListener("keydown", EE), () => {
                                window.removeEventListener("keydown", EE)
                              }
                            }), []);
                            const SE = (0, uE.useRef)(null);
                            (0, uE.useLayoutEffect)((() => {
                              var EE, mE;
                              if (!oE) return;
                              const XE = SE.current === CE.pathname;
                              SE.current = CE.pathname;
                              const uE = (0, RE.t)(CE.hash),
                                OE = uE ? document.getElementById(uE) : null;
                              if (null === (EE = oE.querySelector(".DocsTargeted")) || void 0 === EE || EE.classList.remove("DocsTargeted"), null === OE || void 0 === OE || null === (mE = OE.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === mE || mE.classList.add("DocsTargeted"), OE) {
                                var pE;
                                const EE = OE.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (pE = OE.closest(".DocsChangelogEntry")) && void 0 !== pE ? pE : OE).scrollIntoView({
                                  block: EE ? "center" : "start",
                                  behavior: XE ? "smooth" : "auto"
                                })
                              } else XE || oE.scrollTo({
                                top: 0
                              })
                            }), [oE, CE.pathname, CE.hash, CE.key]);
                            const iE = (0, uE.useCallback)((() => {
                                yE(!1)
                              }), []),
                              sE = (0, uE.useCallback)((EE => {
                                IE({
                                  hash: EE
                                })
                              }), [IE]);
                            if (QE) return (0, ME.jsx)(UE.e, {
                              replace: !0,
                              to: Rm(mE, QE.page, QE.anchor)
                            });
                            if (!cE) return (0, ME.jsx)(UE.e, {
                              replace: !0,
                              to: mE
                            });
                            const BE = XE ? "div" : "main",
                              fE = xO[cE.section];
                            return (0, ME.jsx)(uX.Provider, {
                              value: mE,
                              children: (0, ME.jsx)(pX.Provider, {
                                value: oE,
                                children: (0, ME.jsxs)("div", {
                                  ref: JE,
                                  className: pE()("DocsSite", {
                                    Embedded: XE,
                                    NavOpen: TE
                                  }),
                                  "data-theme": eE,
                                  children: [(0, ME.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, ME.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": TE ? "Close menu" : "Open menu",
                                      "aria-expanded": TE,
                                      onClick: () => {
                                        yE(!TE)
                                      },
                                      children: (0, ME.jsx)(AE, {
                                        name: TE ? "cross" : "menu"
                                      })
                                    }), (0, ME.jsxs)(lE.d, {
                                      to: Rm(mE, jm(fE.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, ME.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, ME.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, ME.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: fE.name
                                      })]
                                    }), (0, ME.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        HE(!0)
                                      },
                                      children: [(0, ME.jsx)(AE, {
                                        name: "magnifying-glass"
                                      }), (0, ME.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, ME.jsxs)("kbd", {
                                        children: [OU ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, ME.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, ME.jsxs)("a", {
                                        href: XU,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, ME.jsx)(AE, {
                                          name: "discord"
                                        }), (0, ME.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === cE.section && (0, ME.jsxs)("a", {
                                        href: mU,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, ME.jsx)(AE, {
                                          name: "external-link"
                                        }), (0, ME.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !XE && (0, ME.jsxs)(lE.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, ME.jsx)(AE, {
                                          name: "play"
                                        }), (0, ME.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, ME.jsx)(EU, {
                                        theme: eE,
                                        onChange: PE
                                      })]
                                    })]
                                  }), (0, ME.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, ME.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, ME.jsx)(pU, {
                                        basePath: mE,
                                        activePage: cE,
                                        embedded: XE,
                                        onNavigate: iE
                                      })
                                    }), (0, ME.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: iE
                                    }), (0, ME.jsxs)(BE, {
                                      className: "DocsMain",
                                      children: [(0, ME.jsx)(OX.Provider, {
                                        value: cE.section,
                                        children: (0, ME.jsx)(Sl, {
                                          page: cE,
                                          onTocChange: jE
                                        }, cE.id)
                                      }), (0, ME.jsx)(lU, {
                                        basePath: mE,
                                        page: cE
                                      })]
                                    }), (0, ME.jsx)("aside", {
                                      className: pE()("DocsToc", {
                                        Timeline: "changelog" === cE.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, ME.jsx)(Bl, {
                                        isChangelog: "changelog" === cE.layout,
                                        toc: hE,
                                        activeAnchor: zE,
                                        onNavigate: sE
                                      })
                                    })]
                                  }), (0, ME.jsx)(Zl, {}), bE && (0, ME.jsx)(kl, {
                                    basePath: mE,
                                    section: cE.section,
                                    onClose: () => {
                                      HE(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7930: (EE, mE, XE) => {
                          XE.d(mE, {
                            $: () => xE,
                            B: () => FE,
                            F: () => eE,
                            G: () => oE,
                            K: () => SE,
                            M: () => IE,
                            Q: () => sE,
                            T: () => AE,
                            V: () => NE,
                            W: () => WE,
                            X: () => lE,
                            ab: () => qE,
                            cb: () => UE,
                            db: () => KE,
                            e: () => DE,
                            eb: () => gE,
                            fb: () => TE,
                            g: () => JE,
                            gb: () => iE,
                            j: () => zE,
                            l: () => PE,
                            p: () => LE,
                            r: () => cE,
                            s: () => RE,
                            v: () => ME,
                            x: () => BE
                          });
                          var uE = XE(7934),
                            OE = XE(739),
                            pE = XE(7054);
                          const lE = "/shader-packs",
                            UE = `${lE}/publish`,
                            DE = "/docs/shaders";

                          function qE(EE) {
                            return `${lE}/${encodeURIComponent(EE)}`
                          }
                          let CE = null;

                          function IE(EE) {
                            CE = {
                              path: EE,
                              onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
                            }
                          }

                          function cE() {
                            return CE
                          }

                          function LE() {
                            CE = null
                          }

                          function ME(EE) {
                            return EE.playerHasRank("developer") || EE.playerHasRank("admin")
                          }
                          const eE = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            AE = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function PE(EE, mE) {
                            return EE.withFeatures.includes(mE) ? "with" : EE.withoutFeatures.includes(mE) ? "without" : null
                          }

                          function oE(EE) {
                            return null === EE ? "with" : "with" === EE ? "without" : null
                          }

                          function JE(EE) {
                            return "with" === EE ? "only" : null === EE ? "include" : void 0
                          }

                          function TE(EE, mE) {
                            const XE = PE(EE, mE),
                              uE = EE => EE.filter((EE => EE !== mE));
                            return {
                              withFeatures: null === XE ? [...EE.withFeatures, mE] : uE(EE.withFeatures),
                              withoutFeatures: "with" === XE ? [...EE.withoutFeatures, mE] : uE(EE.withoutFeatures)
                            }
                          }
                          const yE = "section",
                            bE = "sort",
                            HE = "filters",
                            hE = "q",
                            jE = "banned",
                            zE = "popular",
                            QE = "strict";

                          function SE(EE) {
                            var mE, XE, OE;
                            const lE = EE.get(yE),
                              UE = (null !== (mE = EE.get(HE)) && void 0 !== mE ? mE : QE).split(","),
                              DE = EE.get(jE);
                            return {
                              section: "favourites" === lE || "mine" === lE ? lE : "explore",
                              sort: null !== (XE = uE.w.find((mE => mE === EE.get(bE)))) && void 0 !== XE ? XE : zE,
                              withFeatures: eE.filter((EE => UE.includes(EE) && !UE.includes(`-${EE}`))),
                              withoutFeatures: eE.filter((EE => UE.includes(`-${EE}`))),
                              searchQuery: (null === (OE = EE.get(hE)) || void 0 === OE ? void 0 : OE.slice(0, uE.J)) || null,
                              pageNumber: (0, pE.e)(EE.get(pE.b)),
                              banned: "only" === DE ? "with" : "include" === DE ? null : "without"
                            }
                          }

                          function iE(EE, mE) {
                            var XE;
                            const uE = fE(mE);
                            (0, pE.f)(EE, yE, "explore" === mE.section ? null : mE.section), (0, pE.f)(EE, bE, mE.sort === zE ? null : mE.sort), (0, pE.f)(EE, HE, uE === QE ? null : uE), (0, pE.f)(EE, hE, mE.searchQuery), (0, pE.f)(EE, jE, null !== (XE = JE(mE.banned)) && void 0 !== XE ? XE : null), (0, pE.i)(EE, mE.pageNumber)
                          }

                          function sE(EE) {
                            const mE = new URLSearchParams;
                            return iE(mE, {
                              section: "explore",
                              sort: zE,
                              withFeatures: "strict" === EE ? [EE] : [EE, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${lE}?${mE.toString()}`
                          }

                          function RE(EE) {
                            return fE(EE) === QE
                          }

                          function BE(EE) {
                            return null !== EE.searchQuery || "with" === EE.banned || fE(EE) !== QE
                          }

                          function fE(EE) {
                            return eE.flatMap((mE => {
                              const XE = PE(EE, mE);
                              return "with" === XE ? [mE] : "without" === XE ? [`-${mE}`] : []
                            })).join(",")
                          }
                          const KE = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            gE = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function WE(EE) {
                            return Math.round(100 * Math.max(0, 1 - 1 / EE))
                          }

                          function xE(EE, mE, XE, OE) {
                            const pE = [];
                            EE.isBanned && pE.push({
                              tone: "warning",
                              text: OE("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: lE
                            } = EE;
                            if (null === EE.brokenError || lE && !lE.error || pE.push({
                                tone: "warning",
                                text: OE("shaderPackListing:ownerBroken"),
                                detail: EE.brokenError
                              }), null !== lE && void 0 !== lE && lE.error) pE.push({
                              tone: "warning",
                              text: OE(mE ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, uE.i)(lE.error) ? null : lE.error
                            });
                            else if (lE) {
                              const EE = null === lE.renderNotBefore ? 0 : lE.renderNotBefore - XE,
                                uE = String(Math.ceil(EE / 6e4)),
                                UE = OE(mE ? EE > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : EE > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: uE
                                });
                              pE.push({
                                tone: "info",
                                text: UE,
                                detail: null
                              })
                            }
                            return EE.listed || pE.push({
                              tone: "info",
                              text: OE("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), pE
                          }

                          function NE(EE) {
                            return Math.max(1, Math.round(EE / 1024))
                          }

                          function FE(EE, mE, XE) {
                            return EE instanceof OE.d && EE.errorMessageForUser ? EE.errorMessageForUser : mE(XE)
                          }
                        }, 7869: (EE, mE, XE) => {
                          XE.d(mE, {
                            d: () => pE
                          });
                          var uE = XE(86);
                          let OE = null;

                          function pE() {
                            const [EE, mE] = (0, uE.useState)(null);
                            return (0, uE.useEffect)((() => {
                              let EE = !1;
                              return OE ??= Promise.all([XE.e(100), XE.e(102), XE.e(101), XE.e(103), XE.e(99), XE.e(39), XE.e(170)]).then((() => XE(42588))), OE.then((XE => {
                                EE || mE(XE)
                              }), (EE => {
                                console.error("Could not load the default textures", EE), OE = null
                              })), () => {
                                EE = !0
                              }
                            }), []), EE
                          }
                        }, 7915: (EE, mE, XE) => {
                          XE.d(mE, {
                            e: () => CE,
                            i: () => IE
                          });
                          var uE = XE(7917),
                            OE = XE(25);
                          const pE = .25,
                            lE = .85,
                            UE = .02,
                            DE = .01;

                          function qE(EE, mE, XE, uE, OE, pE, UE) {
                            const {
                              waveform: DE,
                              pitchHz: qE,
                              attackMs: CE,
                              releaseMs: IE,
                              lowpassHz: cE
                            } = XE, LE = OE + uE.durationMs / 1e3, ME = qE * 2 ** (uE.semitones / 12), eE = EE.createOscillator();
                            eE.type = DE, eE.frequency.setValueAtTime(ME, OE), eE.frequency.exponentialRampToValueAtTime(ME * 2 ** (uE.glideSemitones / 12), LE);
                            const AE = OE + Math.min(CE, uE.durationMs) / 1e3,
                              PE = EE.createGain();
                            PE.gain.setValueAtTime(0, OE), PE.gain.linearRampToValueAtTime(pE, AE), PE.gain.linearRampToValueAtTime(pE * lE, Math.max(AE, LE - IE / 1e3)), PE.gain.linearRampToValueAtTime(0, LE);
                            const oE = [eE];
                            if (null !== cE) {
                              const mE = EE.createBiquadFilter();
                              mE.type = "lowpass", mE.frequency.value = cE, oE.push(mE)
                            }
                            oE.push(PE, mE);
                            for (let lE = 1; lE < oE.length; lE++) oE[lE - 1].connect(oE[lE]);
                            return eE.onended = () => {
                              for (const EE of oE.slice(0, -1)) EE.disconnect();
                              UE()
                            }, eE.start(OE), eE.stop(LE), eE
                          }

                          function CE(EE, mE, XE, uE, OE, lE) {
                            if (0 === uE.length) return lE(), () => {};
                            const CE = pE * XE.volume * OE,
                              IE = EE.createGain();
                            IE.connect(mE);
                            const cE = EE.currentTime + UE,
                              LE = new Set;
                            for (const pE of uE) {
                              const mE = qE(EE, IE, XE, pE, cE + pE.atMs / 1e3, CE * pE.level, (() => {
                                LE.delete(mE), 0 === LE.size && (IE.disconnect(), lE())
                              }));
                              LE.add(mE)
                            }
                            return () => {
                              const mE = EE.currentTime;
                              IE.gain.setTargetAtTime(0, mE, DE);
                              for (const EE of LE) try {
                                EE.stop(mE + 5 * DE)
                              } catch {}
                            }
                          }

                          function IE(EE, mE) {
                            var XE;
                            const pE = uE.Howler.ctx,
                              lE = uE.Howler.masterGain;
                            if (!pE || !lE || !OE.e.get("soundOnFromAd")) return () => {};
                            const UE = uE.Howler;
                            return null === (XE = UE._autoResume) || void 0 === XE || XE.call(UE), CE(pE, lE, EE, mE, OE.e.get("soundVolume"), (() => {
                              var EE;
                              null === (EE = UE._autoSuspend) || void 0 === EE || EE.call(UE)
                            }))
                          }
                        }, 7872: (EE, mE, XE) => {
                          XE.d(mE, {
                            d: () => UE,
                            e: () => OE,
                            i: () => DE,
                            j: () => lE,
                            m: () => pE
                          });
                          var uE = XE(2126);
                          const OE = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            pE = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            lE = `${uE.l} lists every page of the Bloxd Code API docs.`;

                          function UE(EE, mE) {
                            return `${EE.url}${encodeURIComponent(mE.toWellFormed())}`
                          }

                          function DE(EE) {
                            const mE = UE(OE, EE);
                            return mE.length <= 3e4 ? {
                              url: mE,
                              sendsPrompt: !0
                            } : {
                              url: new URL(OE.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7917: (EE, mE, XE) => {
                          XE.r(mE), XE.d(mE, {
                            Howl: () => OE.Howl,
                            Howler: () => OE.Howler,
                            howlerOutput: () => DE,
                            howlerResumed: () => HE,
                            musicOutput: () => TE,
                            readyAudioContext: () => jE,
                            resumeHowler: () => bE,
                            whenAudioOutput: () => AE
                          });
                          var uE, OE = XE(7919),
                            pE = XE(1190),
                            lE = XE(7228);
                          const UE = OE.Howler,
                            DE = UE;

                          function qE() {
                            var EE, mE;
                            if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
                            const XE = navigator.audioSession;
                            let uE;
                            "auto" === (null === XE || void 0 === XE ? void 0 : XE.type) && (XE.type = "ambient");
                            try {
                              uE = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const OE = uE.createGain();
                            OE.gain.setValueAtTime(UE._muted ? 0 : null !== (EE = UE._volume) && void 0 !== EE ? EE : 1, uE.currentTime), OE.connect(uE.destination), UE.ctx = uE, UE.masterGain = OE, null === (mE = UE._setup) || void 0 === mE || mE.call(UE)
                          }
                          UE._mobileUnloaded = !0;
                          const CE = UE.volume.bind(OE.Howler);
                          UE.volume = function() {
                            return qE(), CE(...arguments)
                          };
                          const IE = UE.mute.bind(OE.Howler);
                          UE.mute = EE => (qE(), IE(EE));
                          const cE = OE.Howl.prototype,
                            LE = cE.init;
                          cE.init = function(EE) {
                            return qE(), LE.call(this, EE)
                          };
                          let ME = [];
                          const eE = UE._setup;

                          function AE(EE) {
                            UE.ctx && UE.masterGain ? EE() : ME.push(EE)
                          }

                          function PE() {
                            for (; UE._html5AudioPool.length < UE.html5PoolSize;) {
                              const EE = new Audio;
                              EE._unlocked = !0, UE._releaseHtml5Audio(EE)
                            }
                            for (const mE of UE._howls)
                              if (!mE._webAudio)
                                for (const XE of mE._getSoundIds()) {
                                  var EE;
                                  const uE = null === (EE = mE._soundById(XE)) || void 0 === EE ? void 0 : EE._node;
                                  uE && !uE._unlocked && (uE._unlocked = !0, uE.load())
                                }
                          }
                          UE._setup = function() {
                            if (null === eE || void 0 === eE || eE.call(this), UE.ctx && UE.masterGain && ME.length > 0) {
                              const mE = ME;
                              ME = [];
                              for (const XE of mE) try {
                                XE()
                              } catch (EE) {
                                console.error("Audio output waiter failed", EE)
                              }
                            }
                          }, (0, lE.h)() && (UE._unlockAudio = () => {
                            const EE = UE.ctx;
                            if (UE._audioUnlocked || !EE) return;
                            UE.autoUnlock = !1;
                            const mE = EE.createBuffer(1, 1, 22050);
                            UE._scratchBuffer = mE;
                            const XE = new AbortController;
                            let uE = "afterPaint";
                            const OE = () => {
                                var uE;
                                if (UE._audioUnlocked) return;
                                null === (uE = UE._autoResume) || void 0 === uE || uE.call(UE);
                                const OE = EE.createBufferSource();
                                OE.buffer = mE, OE.connect(EE.destination), OE.start(0), EE.resume().catch((() => {})), OE.onended = () => {
                                  OE.disconnect(0), UE._audioUnlocked = !0, XE.abort();
                                  for (const EE of UE._howls) EE._emit("unlock")
                                }
                              },
                              DE = () => {
                                PE(), OE()
                              },
                              qE = mE => {
                                if (PE(), "inTap" === uE) {
                                  if ("running" === EE.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), OE()
                                } else "afterPaint" === uE && (uE = "queued", (0, pE.b)(mE.timeStamp, (() => {
                                  uE = "inTap", OE()
                                })))
                              };
                            for (const pE of ["touchstart", "touchend"]) document.addEventListener(pE, DE, {
                              capture: !0,
                              signal: XE.signal
                            });
                            for (const pE of lE.c) document.addEventListener(pE, qE, {
                              capture: !0,
                              signal: XE.signal
                            })
                          });
                          let oE = 0;
                          const JE = null === (uE = UE._autoSuspend) || void 0 === uE ? void 0 : uE.bind(OE.Howler);

                          function TE() {
                            jE();
                            const {
                              ctx: EE,
                              masterGain: mE
                            } = UE;
                            return EE && mE ? {
                              ctx: EE,
                              destination: mE,
                              holdAwake: EE => {
                                var mE, XE;
                                (oE += EE ? 1 : -1, EE) ? null === (mE = UE._autoResume) || void 0 === mE || mE.call(UE): null === (XE = UE._autoSuspend) || void 0 === XE || XE.call(UE)
                              },
                              sleep: () => {
                                var mE;
                                if (oE > 0 || "suspending" === UE.state || "running" !== EE.state) return;
                                yE(), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE);
                                const XE = UE._suspendTimer;
                                if (null === XE || void 0 === XE) return;
                                clearTimeout(XE), UE._suspendTimer = null, UE.state = "suspending";
                                const uE = () => {
                                  var EE, mE;
                                  (UE.state = "suspended", UE._resumeAfterSuspend) && (delete UE._resumeAfterSuspend, null === (EE = UE._autoResume) || void 0 === EE || EE.call(UE), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE))
                                };
                                EE.suspend().then(uE, uE)
                              },
                              wake: bE
                            } : null
                          }

                          function yE() {
                            UE._suspendTimer && (clearTimeout(UE._suspendTimer), UE._suspendTimer = null)
                          }

                          function bE() {
                            const EE = UE.ctx;
                            if (EE && "running" !== EE.state) {
                              if ("suspending" === UE.state) return UE._resumeAfterSuspend = !0, void EE.resume().catch((() => {}));
                              yE(), EE.resume().then(hE, (() => {}))
                            }
                          }

                          function HE() {
                            "suspending" !== UE.state ? hE() : UE._resumeAfterSuspend = !0
                          }

                          function hE() {
                            var EE;
                            UE.state = "running";
                            for (const mE of UE._howls) mE._emit("resume");
                            null === (EE = UE._autoSuspend) || void 0 === EE || EE.call(UE)
                          }

                          function jE() {
                            var EE;
                            (UE.volume(), UE.ctx && UE.autoUnlock) && (null === (EE = UE._unlockAudio) || void 0 === EE || EE.call(UE))
                          }
                          JE && (UE._autoSuspend = () => oE > 0 ? OE.Howler : JE()), Promise.all([XE.e(249), XE.e(248)]).then((() => XE(13247))).catch((EE => {
                            console.error("Button click sound failed to load", EE)
                          }))
                        }, 7832: (EE, mE, XE) => {
                          XE.d(mE, {
                            A: () => QE,
                            C: () => SE,
                            D: () => oE,
                            G: () => lE,
                            H: () => UE,
                            K: () => jE,
                            d: () => hE,
                            g: () => TE,
                            h: () => sE,
                            k: () => iE,
                            n: () => PE,
                            r: () => bE,
                            s: () => JE,
                            v: () => yE,
                            x: () => zE
                          });
                          var uE = XE(7839);
                          const OE = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let pE = OE;

                          function lE(EE) {
                            pE = null !== EE && void 0 !== EE ? EE : OE
                          }

                          function UE() {
                            return pE
                          }
                          const DE = new Set,
                            qE = new Set;
                          let CE = -1;
                          const IE = new Set,
                            cE = new Set;
                          let LE = 0,
                            ME = 0;
                          const eE = new Set,
                            AE = new Set;

                          function PE(EE) {
                            return DE.add(EE), () => {
                              DE.delete(EE)
                            }
                          }

                          function oE(EE, mE) {
                            for (const uE of DE) try {
                              uE(EE)
                            } catch (XE) {
                              mE(XE)
                            }
                          }

                          function JE(EE) {
                            return qE.add(EE), () => {
                              qE.delete(EE)
                            }
                          }

                          function TE(EE, mE) {
                            const XE = CE < 0 ? 0 : EE - CE;
                            CE = EE;
                            for (const OE of qE) try {
                              OE(XE)
                            } catch (uE) {
                              mE(uE)
                            }
                          }

                          function yE(EE) {
                            return IE.add(EE), () => {
                              IE.delete(EE)
                            }
                          }

                          function bE(EE) {
                            return cE.add(EE), () => {
                              cE.delete(EE)
                            }
                          }
                          let HE = 0;

                          function hE(EE) {
                            HE += EE
                          }

                          function jE() {
                            const EE = HE;
                            return HE = 0, EE
                          }

                          function zE(EE) {
                            return eE.add(EE), () => {
                              eE.delete(EE)
                            }
                          }

                          function QE(EE) {
                            return AE.add(EE), () => {
                              AE.delete(EE)
                            }
                          }

                          function SE() {
                            LE = 0, ME = 0, CE = -1
                          }

                          function iE(EE, mE) {
                            if ("paced" === EE) return ME += mE, null;
                            if ("drawn" !== EE && "skipped" !== EE) return null;
                            const XE = mE + ME;
                            return ME = 0, XE
                          }

                          function sE(EE, mE, XE, OE) {
                            const pE = (0, uE.i)(mE),
                              lE = EE > 0 ? performance.now() : 0;
                            for (let uE = 0; uE < EE; uE++)
                              for (const EE of eE) try {
                                EE()
                              } catch (UE) {
                                OE(UE)
                              }
                            if (EE > 0 && hE(performance.now() - lE), null !== XE) {
                              for (const EE of IE) try {
                                EE(XE)
                              } catch (UE) {
                                OE(UE)
                              }
                              LE += XE
                            }
                            if ("drawn" === mE) {
                              const EE = LE;
                              LE = 0;
                              for (const mE of cE) try {
                                mE(EE)
                              } catch (UE) {
                                OE(UE)
                              }
                            }
                            for (const uE of AE) try {
                              uE(EE, pE)
                            } catch (UE) {
                              OE(UE)
                            }
                          }
                        }, 7858: (EE, mE, XE) => {
                          XE.d(mE, {
                            c: () => DE,
                            f: () => pE,
                            i: () => UE
                          });
                          var uE = XE(4218),
                            OE = XE(7861);

                          function pE(EE) {
                            let {
                              action: mE,
                              flags: XE
                            } = EE;
                            return "mid-fire" === mE && 0 !== (XE & uE.e.AltLeftClick)
                          }
                          const lE = new Set;

                          function UE(EE) {
                            return lE.add(EE), () => {
                              lE.delete(EE)
                            }
                          }

                          function DE(EE) {
                            const mE = OE.d[255 & EE];
                            if (void 0 === mE) return;
                            const XE = EE >>> 8 & 255,
                              pE = {
                                action: mE,
                                down: 0 !== (XE & uE.e.Down),
                                flags: XE,
                                press: EE >>> 16
                              };
                            for (const uE of lE) uE(pE)
                          }
                        }, 7861: (EE, mE, XE) => {
                          XE.d(mE, {
                            d: () => OE,
                            h: () => pE,
                            i: () => lE,
                            k: () => uE,
                            m: () => UE
                          });
                          const uE = {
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
                            OE = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            pE = {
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
                            lE = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            UE = [16]
                        }, 7710: (EE, mE, XE) => {
                          XE.d(mE, {
                            c: () => UE,
                            f: () => lE,
                            j: () => qE
                          });
                          var uE = XE(4218),
                            OE = XE(4221);
                          const pE = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function lE(EE) {
                            return EE instanceof HTMLElement && (!!(EE.isContentEditable || EE instanceof HTMLTextAreaElement || EE instanceof HTMLSelectElement) || EE instanceof HTMLInputElement && !pE.has(EE.type))
                          }

                          function UE(EE) {
                            let mE = null;
                            const XE = XE => {
                                const OE = lE(XE);
                                OE !== mE && (mE = OE, EE(uE.i.UiCapture, uE.A.Keyboard, 0, 0, OE ? uE.A.Keyboard : 0))
                              },
                              OE = EE => {
                                XE(EE.target)
                              },
                              pE = EE => {
                                XE(EE.relatedTarget)
                              },
                              UE = () => {
                                XE(document.activeElement)
                              },
                              DE = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", OE, DE), document.addEventListener("focusout", pE, DE), document.addEventListener("keydown", UE, DE), XE(document.activeElement), () => {
                              document.removeEventListener("focusin", OE, DE), document.removeEventListener("focusout", pE, DE), document.removeEventListener("keydown", UE, DE)
                            }
                          }
                          const DE = new Map;

                          function qE(EE, mE) {
                            var XE;
                            let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            DE.set(uE, (null !== (XE = DE.get(uE)) && void 0 !== XE ? XE : 0) & ~EE | mE & EE);
                            let pE = 0;
                            for (const OE of DE.values()) pE |= OE;
                            return (0, OE.r)(EE, pE & EE)
                          }
                        }, 7928: (EE, mE, XE) => {
                          function uE(EE) {
                            return {
                              notAfter: EE
                            }
                          }
                          XE.d(mE, {
                            A: () => CE,
                            D: () => IE,
                            c: () => DE,
                            e: () => qE,
                            i: () => UE,
                            l: () => uE,
                            p: () => OE,
                            s: () => pE,
                            w: () => lE
                          });
                          const OE = uE("\\w$."),
                            pE = uE("\\w.,");

                          function lE(EE) {
                            return mE => DE(mE, EE)
                          }

                          function UE(EE) {
                            return mE => !EE.test(mE.input.slice(0, mE.index))
                          }

                          function DE(EE, mE) {
                            return EE.index > 0 && new RegExp(`[${mE}]`).test(EE.input[EE.index - 1])
                          }

                          function qE(EE, mE, XE) {
                            return function(EE) {
                              return void 0 !== EE && "function" !== typeof EE
                            }(XE) ? function(EE, mE, XE) {
                              const uE = mE.flags.replace(/[gy]/g, ""),
                                OE = new RegExp(`[^${XE}](?:${mE.source})`, `${uE}g`),
                                pE = [],
                                lE = XE => {
                                  const uE = XE.index + XE[0].length;
                                  return ("" === XE[0] ? cE(EE, mE, uE) : uE) - 1
                                },
                                UE = new RegExp(`(?:${mE.source})`, `${uE}y`).exec(EE);
                              if (UE) {
                                if (pE.push(UE), !mE.global) return pE;
                                OE.lastIndex = lE(UE)
                              }
                              for (let DE = OE.exec(EE); DE; DE = OE.exec(EE)) {
                                const XE = cE(EE, mE, DE.index) - DE.index;
                                if (DE[0] = DE[0].slice(XE), DE.index += XE, pE.push(DE), !mE.global) break;
                                OE.lastIndex = lE(DE)
                              }
                              return pE
                            }(EE, mE, XE.notAfter) : function(EE, mE, XE) {
                              const uE = new RegExp(mE.source, `${mE.flags.replace(/[gy]/g,"")}g`),
                                OE = [];
                              for (let pE = uE.exec(EE); pE; pE = uE.exec(EE))
                                if (!XE || XE(pE)) {
                                  if (OE.push(pE), !mE.global) break;
                                  "" === pE[0] && (uE.lastIndex = cE(EE, mE, uE.lastIndex))
                                } else uE.lastIndex = cE(EE, mE, pE.index);
                              return OE
                            }(EE, mE, XE)
                          }

                          function CE(EE, mE, XE, uE) {
                            let OE = "",
                              pE = 0;
                            for (const lE of qE(EE, mE, XE)) OE += EE.slice(pE, lE.index) + uE(lE), pE = lE.index + lE[0].length;
                            return OE + EE.slice(pE)
                          }

                          function IE(EE, mE, XE) {
                            const uE = [];
                            let OE = 0;
                            for (const pE of qE(EE, mE, XE)) uE.push(EE.slice(OE, pE.index)), OE = pE.index + pE[0].length;
                            return [...uE, EE.slice(OE)]
                          }

                          function cE(EE, mE, XE) {
                            var uE;
                            return XE + (mE.unicode && (null !== (uE = EE.codePointAt(XE)) && void 0 !== uE ? uE : 0) > 65535 ? 2 : 1)
                          }
                        }, 7934: (EE, mE, XE) => {
                          XE.d(mE, {
                            B: () => lE,
                            E: () => uE,
                            H: () => cE,
                            J: () => CE,
                            N: () => yE,
                            Q: () => IE,
                            R: () => qE,
                            c: () => eE,
                            e: () => PE,
                            f: () => AE,
                            h: () => LE,
                            i: () => TE,
                            j: () => ME,
                            l: () => HE,
                            n: () => DE,
                            r: () => OE,
                            u: () => bE,
                            w: () => pE,
                            z: () => UE
                          });
                          const uE = ["forest", "desert", "water", "night", "cave"];
                          const OE = {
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
                            pE = ["popular", "updated", "newest"],
                            lE = 3,
                            UE = 32,
                            DE = 300;

                          function qE(EE, mE) {
                            return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const CE = 64,
                            IE = 512,
                            cE = 18e5;

                          function LE(EE) {
                            const mE = EE,
                              XE = null === mE || void 0 === mE ? void 0 : mE.files;
                            return "number" === typeof(null === mE || void 0 === mE ? void 0 : mE.apiVersion) && "string" === typeof mE.name && (null === mE.author || "string" === typeof mE.author) && (void 0 === mE.keepCircleShadows || "boolean" === typeof mE.keepCircleShadows) && "object" === typeof XE && null !== XE && Object.values(XE).every((EE => "string" === typeof EE))
                          }

                          function ME(EE, mE) {
                            return {
                              apiVersion: mE.apiVersion,
                              name: EE.name,
                              author: EE.ownerName,
                              description: EE.description || null,
                              keepCircleShadows: !0 === mE.keepCircleShadows
                            }
                          }
                          const eE = "Bloxdhub",
                            AE = "https://bloxdhub.com/shaders";

                          function PE(EE) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(EE)}`
                          }
                          const oE = "Screenshot generation failed.",
                            JE = "Its screenshots couldn't be generated:";

                          function TE(EE) {
                            var mE;
                            return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
                          }

                          function yE(EE, mE) {
                            return `shaderPacks/${EE}/${mE}.json`
                          }

                          function bE(EE, mE, XE, uE) {
                            return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
                          }

                          function HE(EE, mE, XE, uE) {
                            return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
                          }
                        }, 7889: (EE, mE, XE) => {
                          XE.d(mE, {
                            e: () => uE
                          });
                          const uE = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 7789: EE => {
                          EE.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 7799: EE => {
                          EE.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 7796: EE => {
                          EE.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const EE in modules) Object.freeze(modules[EE]);