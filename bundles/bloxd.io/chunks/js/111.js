export const id = 111;
export const ids = [111, 135];
export const modules = {
    8467: (DD, ED, aD) => {
        aD.r(ED), aD.d(ED, {
          default: () => sv
        });
        var cD = aD(70),
          mD = aD(1399),
          kD = aD.n(mD),
          TD = aD(2084),
          vD = aD(2092),
          nD = aD(25),
          sD = aD(85),
          ID = aD(8471),
          uD = aD(8478),
          yD = aD(8487),
          SD = aD(5024),
          CD = aD(1435);
        const FD = "/textures/docs/icons";

        function jD(DD) {
          let {
            name: ED,
            isTinted: aD,
            className: cD,
            style: mD
          } = DD;
          const TD = `${FD}/${ED}.png`;
          return aD ? (0, CD.jsxs)("span", {
            className: kD()("DocsPixelIcon", "Tinted", cD),
            "aria-hidden": "true",
            style: mD,
            children: [(0, CD.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${TD}")`,
                WebkitMaskImage: `url("${TD}")`
              }
            }), (0, CD.jsx)("img", {
              src: TD,
              alt: ""
            })]
          }) : (0, CD.jsx)("img", {
            className: kD()("DocsPixelIcon", cD),
            src: TD,
            alt: "",
            "aria-hidden": "true",
            style: mD
          })
        }
        const VD = 1500;

        function eD() {
          const [DD, ED] = (0, cD.useState)(null);
          (0, cD.useEffect)((() => {
            if (null === DD) return;
            const aD = setTimeout((() => {
              ED(null)
            }), VD);
            return () => {
              clearTimeout(aD)
            }
          }), [DD]);
          return [DD, DD => {
            (0, SD.j)(DD).then((() => {
              ED({
                text: DD,
                failed: !1
              })
            }), (aD => {
              console.error("Could not copy to the clipboard", aD), ED({
                text: DD,
                failed: !0
              })
            }))
          }]
        }

        function bD(DD) {
          let {
            text: ED,
            label: aD,
            className: cD
          } = DD;
          const [mD, TD] = eD(), vD = !1 === (null === mD || void 0 === mD ? void 0 : mD.failed);
          return (0, CD.jsxs)("button", {
            type: "button",
            className: kD()("DocsCopyButton", cD, {
              Copied: vD
            }),
            title: "Copy to clipboard",
            "aria-label": aD ? void 0 : `Copy ${ED}`,
            onClick: DD => {
              DD.stopPropagation(), TD(ED)
            },
            children: [(0, CD.jsx)(jD, {
              name: vD ? "check" : "copy"
            }), aD && (0, CD.jsx)("span", {
              children: vD ? "Copied" : null !== mD && void 0 !== mD && mD.failed ? "Copy failed" : aD
            })]
          })
        }
        const WD = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          wD = new RegExp(`(?:${WD}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function MD(DD, ED) {
          let aD = "",
            cD = 0;
          for (; cD < DD.length;) {
            var mD;
            const kD = null !== (mD = DD[cD - 1]) && void 0 !== mD ? mD : " ",
              TD = !/[\w`#.]/.test(kD) ? AD(DD, cD, ED) : 0;
            TD > 0 ? (aD += `\`${DD.slice(cD,cD+TD)}\``, cD += TD) : (aD += DD[cD], cD++)
          }
          return aD
        }

        function AD(DD, ED, aD) {
          var cD;
          const mD = DD.slice(ED),
            kD = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(mD);
          if (kD) return kD[0].length;
          const TD = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(mD);
          if (TD) return TD[0].length;
          wD.lastIndex = 0;
          const vD = wD.exec(mD);
          if (vD) return vD[0].length + ND(mD, vD[0].length);
          const nD = /^!?([A-Za-z_]\w*)/.exec(mD);
          if (!nD) return 0;
          const sD = nD[1],
            ID = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(sD);
          let uD = nD[0].length;
          if ((ID || /^[a-z]/.test(sD)) && "*" === mD[uD] && !/\w/.test(null !== (cD = mD[uD + 1]) && void 0 !== cD ? cD : "")) return uD + 1;
          const yD = /^<[\w<>, ]*>/.exec(mD.slice(uD)),
            SD = uD + (yD && aD.has(sD) ? yD[0].length : 0),
            CD = ND(mD, SD);
          if (CD > 0 && (ID || aD.has(sD))) uD = SD + CD;
          else if (!ID && ! function(DD, ED) {
              return ED.has(DD) && !PD.has(DD) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(DD)
            }(sD, aD)) return 0;
          const FD = /^(?:\.[A-Za-z_]\w*)+/.exec(mD.slice(uD));
          return uD + (FD ? FD[0].length : 0)
        }
        const PD = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function ND(DD, ED) {
          if ("(" !== DD[ED]) return 0;
          let aD = 0;
          for (let cD = ED; cD < DD.length; cD++)
            if ("(" === DD[cD]) aD++;
            else if (")" === DD[cD] && (aD--, 0 === aD)) return cD - ED + 1;
          return 0
        }

        function GD(DD, ED) {
          const aD = [];
          let cD = [],
            mD = [],
            kD = !1;
          const TD = () => {
              cD.length > 0 && (aD.push(MD(cD.join(" "), ED)), cD = [])
            },
            vD = () => {
              mD.length > 0 && (aD.push(mD.map((DD => `- ${MD(DD,ED)}`)).join("\n")), mD = []), kD = !1
            };
          for (const nD of DD) {
            const DD = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(nD);
            "" === nD.trim() ? (TD(), vD()) : nD.startsWith("- ") ? (TD(), mD.push(nD.slice(2))) : DD ? (TD(), mD.push(`**${DD[1]}**: ${DD[2]}`)) : /^\s/.test(nD) && mD.length > 0 ? mD[mD.length - 1] += ` ${nD.trim()}` : kD ? mD.push(nD) : /^\w+:$/.test(nD) && 0 === cD.length ? (vD(), cD.push(nD), TD(), kD = !0) : (vD(), cD.push(nD))
          }
          return TD(), vD(), aD.join("\n\n")
        }
        ID.e.registerLanguage("javascript", uD.d), ID.e.registerLanguage("typescript", yD.b), ID.e.registerLanguage("wgsl", (function(DD) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [DD.C_LINE_COMMENT_MODE, DD.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${WD}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const tD = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          KD = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          HD = 24;

        function QD(DD) {
          let {
            code: ED,
            lang: aD,
            compact: mD = !1
          } = DD;
          const TD = (0, cD.useMemo)((() => function(DD, ED) {
              const aD = tD[ED];
              return aD ? ID.e.highlight(DD, {
                language: aD
              }).value : DD.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(ED, aD)), [ED, aD]),
            vD = ED.split("\n").length,
            nD = !mD && vD > HD + 6,
            [sD, uD] = (0, cD.useState)(!1),
            yD = tD[aD];
          return (0, CD.jsxs)("div", {
            className: kD()("DocsCodeBlock", {
              Compact: mD,
              Collapsed: nD && !sD
            }),
            children: [!mD && (0, CD.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, CD.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: yD ? KD[yD] : "Text"
              }), (0, CD.jsx)(bD, {
                text: ED,
                label: "Copy"
              })]
            }), (0, CD.jsx)("pre", {
              children: (0, CD.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: TD
                }
              })
            }), nD && (0, CD.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": sD,
              onClick: () => {
                uD(!sD)
              },
              children: [(0, CD.jsx)(jD, {
                name: sD ? "chevron-up" : "chevron-down"
              }), sD ? "Show less" : `Show all ${vD} lines`]
            })]
          })
        }
        var rD = aD(8530);
        var qD = aD(8492);
        const BD = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function JD(DD) {
          const ED = new Map;
          let aD, cD = [],
            mD = !1;
          const kD = () => {
            aD && ED.set(aD.name, aD.lines.join("\n").trimEnd())
          };
          for (const TD of DD.split("\n")) {
            const DD = TD.match(BD);
            mD || TD.startsWith("/*") ? (mD || (kD(), aD = void 0), cD.push(TD), mD = !TD.includes("*/")) : DD ? (kD(), aD = {
              name: DD[1],
              lines: [...cD, TD]
            }, cD = []) : aD && (TD.startsWith(" ") || TD.startsWith("\t") || /^[}\])|]/.test(TD)) ? aD.lines.push(TD) : aD && "" !== TD.trim() && (kD(), aD = void 0)
          }
          return kD(), ED
        }
        var RD = aD(8510),
          XD = aD(8515),
          oD = aD(8522);
        const LD = "# Block Textures\n\nThe 1034 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane, Black One Way Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane, Blue One Way Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane, Brown One Way Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane, Cyan One Way Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane, Gray One Way Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane, Green One Way Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane, Light Blue One Way Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane, Light Gray One Way Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane, Lime One Way Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane, Magenta One Way Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane, Orange One Way Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane, Pink One Way Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane, Purple One Way Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane, Red One Way Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane, White One Way Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane, Yellow One Way Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassBlack`               | `one_way_glass_black.png`                     | Black One Way Glass |\n| `bloxdTextureIdOneWayGlassBlue`                | `one_way_glass_blue.png`                      | Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassBrown`               | `one_way_glass_brown.png`                     | Brown One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOneWayGlassCyan`                | `one_way_glass_cyan.png`                      | Cyan One Way Glass |\n| `bloxdTextureIdOneWayGlassGray`                | `one_way_glass_gray.png`                      | Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassGreen`               | `one_way_glass_green.png`                     | Green One Way Glass |\n| `bloxdTextureIdOneWayGlassLightBlue`           | `one_way_glass_light_blue.png`                | Light Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassLightGray`           | `one_way_glass_light_gray.png`                | Light Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassLime`                | `one_way_glass_lime.png`                      | Lime One Way Glass |\n| `bloxdTextureIdOneWayGlassMagenta`             | `one_way_glass_magenta.png`                   | Magenta One Way Glass |\n| `bloxdTextureIdOneWayGlassOrange`              | `one_way_glass_orange.png`                    | Orange One Way Glass |\n| `bloxdTextureIdOneWayGlassPink`                | `one_way_glass_pink.png`                      | Pink One Way Glass |\n| `bloxdTextureIdOneWayGlassPurple`              | `one_way_glass_purple.png`                    | Purple One Way Glass |\n| `bloxdTextureIdOneWayGlassRed`                 | `one_way_glass_red.png`                       | Red One Way Glass |\n| `bloxdTextureIdOneWayGlassWhite`               | `one_way_glass_white.png`                     | White One Way Glass |\n| `bloxdTextureIdOneWayGlassYellow`              | `one_way_glass_yellow.png`                    | Yellow One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          xD = "bloxdTextureId",
          iD = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let zD = null;

        function fD() {
          return zD ??= function(DD) {
            var ED, aD;
            const cD = DD.replace(/\r\n/g, "\n").split("\n"),
              mD = cD.findIndex((DD => DD.startsWith("|")));
            if (-1 === mD) throw new Error("BLOCK_TEXTURES.md has no table");
            const kD = cD.slice(0, mD),
              TD = null === (ED = /^# (.+)$/.exec(null !== (aD = kD[0]) && void 0 !== aD ? aD : "")) || void 0 === ED ? void 0 : ED[1];
            if (!TD) throw new Error("BLOCK_TEXTURES.md has no title");
            const vD = cD.slice(mD + 2).filter((DD => DD.startsWith("|"))).map((DD => {
              var ED;
              const aD = iD.exec(DD);
              if (!aD) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${DD}`);
              return {
                name: aD[1],
                file: aD[2],
                frames: null !== (ED = aD[3]) && void 0 !== ED ? ED : aD[4] ? `to ${aD[4]}` : null,
                blocks: aD[5]
              }
            }));
            return {
              title: TD,
              intro: kD.slice(1).join("\n").trim(),
              textures: vD
            }
          }(LD), zD
        }

        function lD() {
          return fD().textures
        }

        function hD(DD) {
          return `texture-${DD.slice(xD.length)}`
        }
        const YD = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function UD(DD) {
          return /^fn\b/.test(DD) ? "fn" : /^struct\b/.test(DD) ? "struct" : "const"
        }
        const pD = /^fn (bloxd\w+)\(/;

        function gD(DD) {
          return DD.replace(/^\/\/ ?/, "")
        }

        function ZD(DD) {
          const ED = DD.replace(/\r\n/g, "\n").split("\n"),
            aD = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let cD = [],
            mD = null,
            kD = null,
            TD = -2,
            vD = 0;
          const nD = (DD, ED, vD, nD, sD) => {
            const ID = aD.declarations.at(-1);
            var uD;
            "fn" !== DD || null !== mD || 0 !== cD.length || "fn" !== (null === ID || void 0 === ID ? void 0 : ID.kind) || !ID.names.includes(ED) && TD !== nD - 1 || ID.condition !== kD ? (aD.declarations.push({
              kind: DD,
              names: [ED],
              doc: null !== (uD = mD) && void 0 !== uD ? uD : [],
              notes: cD,
              code: vD,
              condition: kD
            }), cD = []) : (ID.code.push(...TD === nD - 1 ? [] : [""], ...vD), ID.names.includes(ED) || ID.names.push(ED));
            mD = null, TD = sD
          };
          for (; vD < ED.length;) {
            const DD = ED[vD];
            if (DD.startsWith("//")) {
              var sD;
              const DD = vD,
                kD = [];
              for (; vD < ED.length && ED[vD].startsWith("//");) kD.push(gD(ED[vD])), vD++;
              if (kD.every((DD => pD.test(DD)))) {
                kD.forEach(((ED, aD) => {
                  nD("hook", pD.exec(ED)[1], [ED], DD + aD, DD + aD)
                }));
                continue
              }
              const TD = null !== (sD = ED[vD]) && void 0 !== sD ? sD : "";
              "" === TD.trim() || TD.startsWith("#") ? 0 === aD.declarations.length && 0 === cD.length && "" === TD.trim() ? aD.intro.push(kD) : cD.push(kD) : mD = kD;
              continue
            }
            if ("" === DD.trim()) {
              vD++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(DD)) {
              kD = DD.trim(), vD++;
              continue
            }
            if ("#endif" === DD.trim()) {
              kD = null, vD++;
              continue
            }
            const TD = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(DD);
            if (TD) {
              var ID;
              mD = TD[2] ? [TD[2]] : null !== (ID = mD) && void 0 !== ID ? ID : [], nD("define", TD[1], [`#define ${TD[1]}`], vD, vD), vD++;
              continue
            }
            const uD = YD.exec(DD);
            if (!uD) throw new Error(`Unexpected line ${vD+1} of a kit .wgsl file: ${DD}`);
            const yD = vD,
              SD = [DD],
              CD = !DD.endsWith("{");
            if (!CD)
              do {
                if (vD++, vD >= ED.length) throw new Error(`${uD[1]}, from line ${yD+1}, never closes`);
                SD.push(ED[vD])
              } while ("}" !== ED[vD]);
            const FD = CD ? [DD.replace(/\s*\{ \.\.\. \}$/, "")] : SD;
            nD(UD(DD), uD[1], FD, yD, vD), vD++
          }
          return aD.endNotes = cD, aD
        }

        function OD(DD) {
          const ED = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? DD.doc.map((DD => `// ${DD}`)) : [], ...DD.code];
          return (DD.condition ? [DD.condition, ...ED, "#endif"] : ED).join("\n")
        }

        function dD(DD) {
          var ED, aD, cD;
          const [mD, ...kD] = DD.split(/^(?=## )/m);
          return {
            title: null !== (ED = null === (aD = /^# (.+)$/m.exec(mD)) || void 0 === aD || null === (cD = aD[1]) || void 0 === cD ? void 0 : cD.trim()) && void 0 !== ED ? ED : "",
            intro: mD.replace(/^# .+\n/m, "").trim(),
            groups: kD.map((DD => {
              var ED;
              const aD = DD.indexOf("\n"),
                cD = DD.slice(3, -1 === aD ? void 0 : aD).trim();
              let mD = -1 === aD ? "" : DD.slice(aD + 1);
              const kD = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(mD);
              return kD && (mD = mD.slice(kD[0].length)), {
                heading: cD,
                from: kD ? null !== (ED = kD[1]) && void 0 !== ED ? ED : "end" : null,
                prose: mD.trim()
              }
            }))
          }
        }

        function DE(DD) {
          var ED;
          const {
            guide: aD,
            declarations: cD,
            functionNames: mD
          } = DD, kD = DD => DD.map((DD => GD(DD, mD))), TD = new Map;
          let vD = -1;
          for (const yD of aD.groups) {
            if (null === yD.from || "end" === yD.from) continue;
            const DD = cD.findIndex((DD => DD.names.includes(yD.from)));
            if (-1 === DD) throw new Error(`"${aD.title}" starts its group "${yD.heading}" at ${yD.from}, which it doesn't show`);
            if (DD <= vD) throw new Error(`"${aD.title}"'s group "${yD.heading}" starts before the group above it`);
            TD.set(yD.heading, DD), vD = DD
          }
          if (cD.length > 0 && (0 === TD.size || 0 !== Math.min(...TD.values()))) throw new Error(`"${aD.title}" has no group for ${cD[0].names[0]}`);
          const nD = [...TD.values()].sort(((DD, ED) => DD - ED)),
            sD = [];
          for (const yD of aD.groups) {
            const ED = [`## ${yD.heading}`];
            var ID;
            if ("end" === yD.from) ED.push(...kD(null !== (ID = DD.endNotes) && void 0 !== ID ? ID : []));
            const aD = TD.get(yD.heading),
              mD = [];
            if (void 0 !== aD) {
              const TD = nD.find((DD => DD > aD));
              cD.slice(aD, TD).forEach(((aD, cD) => {
                var TD, vD;
                0 === cD && ED.push(...kD(aD.notes), ...kD(null !== (TD = null === (vD = DD.groupNotes) || void 0 === vD ? void 0 : vD.call(DD, aD)) && void 0 !== TD ? TD : []));
                mD.push(EE(aD, 0 === cD ? [] : aD.notes, DD))
              }))
            }
            ED.push(yD.prose, ...mD), sD.push(ED.filter(Boolean).join("\n\n"))
          }
          const uD = [aD.intro, ...kD(null !== (ED = DD.intro) && void 0 !== ED ? ED : [])];
          return [`# ${aD.title}`, uD.filter(Boolean).join("\n\n"), ...sD].join("\n\n") + "\n"
        }

        function EE(DD, ED, aD) {
          var cD, mD;
          const kD = null !== (cD = null === (mD = aD.source) || void 0 === mD ? void 0 : mD.call(aD, DD)) && void 0 !== cD ? cD : OD(DD),
            TD = [DD.doc, ...ED].filter((DD => DD.length > 0)).map((DD => GD(DD, aD.functionNames)));
          return [`### ${DD.names.join(", ")}`, `\`\`\`wgsl\n${kD}\n\`\`\``, ...TD].join("\n\n")
        }
        const aE = new WeakMap;

        function cE(DD) {
          let ED = aE.get(DD);
          if (!ED) {
            ED = {
              intro: [],
              cards: []
            };
            for (const aD of DD.blocks) "heading" === aD.kind && 3 === aD.level ? ED.cards.push({
              heading: aD,
              blocks: []
            }) : ED.cards.length > 0 ? ED.cards[ED.cards.length - 1].blocks.push(aD) : ED.intro.push(aD);
            aE.set(DD, ED)
          }
          return ED
        }

        function mE(DD, ED, aD) {
          return DD.toLowerCase().includes(aD) || ED.some((DD => (0, rD.j)(DD).toLowerCase().includes(aD)))
        }

        function kE(DD, ED) {
          const {
            cards: aD
          } = cE(DD);
          return !ED || DD.heading.text.toLowerCase().includes(ED) ? aD : aD.filter((DD => mE(DD.heading.text, DD.blocks, ED)))
        }
        const TE = "shaders",
          vE = "shaders";
        let nE = null;

        function sE() {
          return nE ??= {
            api: ZD(RD),
            wgsl: ZD(XD),
            defaultPack: ZD(oD)
          }, nE
        }

        function IE() {
          const {
            api: DD,
            wgsl: ED
          } = sE();
          return new Set([...DD.declarations, ...ED.declarations].filter((DD => "fn" === DD.kind || "hook" === DD.kind)).flatMap((DD => DD.names)))
        }
        const uE = {
            define: 0,
            const: 1,
            struct: 2
          },
          yE = [{
            id: TE,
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
            build: DD => {
              const {
                api: ED,
                defaultPack: aD
              } = sE(), [cD, ...mD] = ED.declarations.filter((DD => "hook" === DD.kind)), kD = new Map(aD.declarations.map((DD => [DD.names[0], DD])));
              return DE({
                guide: dD(DD),
                intro: cD.notes,
                declarations: [{
                  ...cD,
                  notes: []
                }, ...mD],
                functionNames: IE(),
                source: DD => {
                  const ED = kD.get(DD.names[0]);
                  return ED ? OD(ED, !0) : OD(DD)
                },
                groupNotes: DD => {
                  const ED = kD.get(DD.names[0]);
                  return ED && ED.notes.length > 0 ? [ED.notes[ED.notes.length - 1]] : []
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
            build: DD => {
              const {
                api: ED
              } = sE();
              return DE({
                guide: dD(DD),
                declarations: ED.declarations.filter((DD => "fn" === DD.kind)),
                intro: ED.intro,
                functionNames: IE()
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
            build: DD => {
              const {
                api: ED
              } = sE(), aD = ED.declarations.filter((DD => void 0 !== uE[DD.kind])).sort(((DD, ED) => uE[DD.kind] - uE[ED.kind]));
              return DE({
                guide: dD(DD),
                declarations: aD,
                functionNames: IE()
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
            build: DD => {
              const {
                wgsl: ED
              } = sE();
              return DE({
                guide: dD(DD),
                declarations: ED.declarations,
                intro: ED.intro,
                endNotes: ED.endNotes,
                functionNames: IE()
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
                title: DD,
                intro: ED,
                textures: aD
              } = fD(), cD = new Map;
              for (const kD of aD) {
                var mD;
                const DD = kD.name.charAt(xD.length).toUpperCase();
                cD.set(DD, [...null !== (mD = cD.get(DD)) && void 0 !== mD ? mD : [], kD])
              }
              return [`# ${DD}`, ED, ...[...cD].map((DD => {
                let [ED, aD] = DD;
                return [`## ${ED}`, "| Name | File | Blocks |\n|---|---|---|\n" + aD.map((DD => {
                  const ED = DD.frames ? ` (${DD.frames})` : "";
                  return `| \`${DD.name}\` | \`${DD.file}\`${ED} | ${DD.blocks} |`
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
          SE = Object.fromEntries(yE.flatMap((DD => DD.file ? [
            [DD.file, DD.id]
          ] : []))),
          CE = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function FE(DD) {
          return "methods" === DD || "callbacks" === DD || "settings" === DD
        }
        const jE = {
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
              setterSnippet: (DD, ED) => `api.setClientOption(playerId, "${DD}", ${ED})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (DD, ED) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${DD}", ${ED})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (DD, ED) => `api.setMobSetting(mobId, "${DD}", ${ED})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (DD, ED) => `api.setVehicleSetting(vehicleId, "${DD}", ${ED})`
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
          VE = {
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

        function eE(DD) {
          return DD.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function bE(DD) {
          let ED = !1;
          return DD.split("\n").map((DD => (DD.startsWith("```") && (ED = !ED), !ED && /^#{3,} /.test(DD) ? DD.slice(1) : DD))).join("\n")
        }

        function WE(DD, ED, aD) {
          const cD = aD.trimStart(),
            mD = cD.search(/\n\s*\n/);
          if (-1 === mD) throw new Error(`The "${DD}" How-To has a ${ED} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: ED,
            note: cD.slice(0, mD).replace(/\s*\n\s*/g, " ")
          }, cD.slice(mD).trimStart()]
        }

        function wE(DD) {
          return "readme" === DD ? "getting-started" : eE(DD)
        }
        const ME = "## Glossary of Referenced Types";
        const AE = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...qD.c.flatMap((DD => {
            const ED = {
              id: DD.id,
              slug: wE(DD.id),
              section: "codeApi",
              title: DD.title,
              markdown: DD.content,
              ...jE[DD.id]
            };
            if ("readme" === DD.id) return function(DD) {
              const ED = DD.markdown.indexOf(ME),
                aD = DD.markdown.indexOf("\n```", ED),
                cD = DD.markdown.indexOf("\n```", aD + 1);
              if (-1 === ED || -1 === aD || -1 === cD) throw new Error(`Getting started has no "${ME}" section with a code block`);
              const mD = DD.markdown.slice(ED + 31, aD).trim(),
                kD = [...JD(DD.markdown.slice(DD.markdown.indexOf("\n", aD + 1) + 1, cD))].map((DD => {
                  let [ED, aD] = DD;
                  return `## ${ED}\n\n\`\`\`ts\n${aD}\n\`\`\`\n`
                })),
                TD = DD.markdown.slice(DD.markdown.indexOf("\n", cD + 1) + 1);
              return [{
                ...DD,
                markdown: `${DD.markdown.slice(0,ED)}${TD}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${mD}\n\n${kD.join("\n")}`
              }]
            }(ED);
            if ("howTo" === DD.id) {
              const {
                parent: DD,
                guides: aD
              } = function(DD) {
                const [ED, ...aD] = DD.markdown.split(/^(?=## )/m), cD = [ED], mD = [];
                for (const TD of aD) {
                  var kD;
                  const ED = TD.indexOf("\n"),
                    aD = TD.slice(3, ED).trim(),
                    vD = TD.slice(ED + 1);
                  if (!vD.includes("```")) {
                    cD.push(TD);
                    continue
                  }
                  const {
                    badge: nD,
                    ...sD
                  } = null !== (kD = VE[aD]) && void 0 !== kD ? kD : {
                    icon: "lightbulb",
                    summary: `How to use ${aD.toLowerCase()} in World Code.`
                  }, [ID, uD] = nD ? WE(aD, nD, vD) : [void 0, vD];
                  mD.push({
                    section: DD.section,
                    id: `${DD.id}${aD.split(/[^A-Za-z0-9]+/).map((DD=>DD.charAt(0).toUpperCase()+DD.slice(1))).join("")}`,
                    slug: `${DD.slug}-${eE(aD)}`,
                    title: aD,
                    layout: "article",
                    sourceAnchor: (0, rD.u)(aD),
                    markdown: `# ${aD}\n\n${bE(uD)}`,
                    badge: ID,
                    ...sD
                  })
                }
                return {
                  parent: {
                    ...DD,
                    markdown: cD.join(""),
                    childPageIds: mD.map((DD => DD.id))
                  },
                  guides: mD
                }
              }(ED);
              return [DD, ...aD]
            }
            return [ED]
          })), ... function() {
            const DD = yE.map((DD => {
              var ED, aD;
              let {
                id: cD,
                file: mD,
                path: kD,
                source: TD,
                build: vD,
                ...nD
              } = DD;
              const sD = function(DD) {
                  return DD.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((DD, ED, aD) => {
                    var cD;
                    const mD = null !== (cD = SE[ED]) && void 0 !== cD ? cD : CE[ED];
                    if (!mD) throw new Error(`A link to ${ED}, which isn't a docs page`);
                    return `](#${mD}${aD?`-${aD}`:""})`
                  }))
                }(null !== TD && void 0 !== TD ? TD : ""),
                ID = function(DD) {
                  return DD.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${SE["BLOCK_TEXTURES.md"]})`)
                }(vD ? vD(sD) : sD),
                uD = null === (ED = /^# (.+)$/m.exec(ID)) || void 0 === ED || null === (aD = ED[1]) || void 0 === aD ? void 0 : aD.trim();
              if (!uD) throw new Error(`The shader docs page ${cD} has no # title`);
              return {
                id: cD,
                slug: kD ? `${vE}/${kD}` : vE,
                title: uD,
                markdown: ID,
                section: "shaders",
                ...nD
              }
            }));
            return DD[0].cardPageIds = DD.slice(1).map((DD => DD.id)), DD
          }()],
          PE = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...AE.filter((DD => void 0 !== DD.sourceAnchor)).map((DD => DD.id))]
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
            pageIds: AE.filter((DD => "shaders" === DD.section)).map((DD => DD.id))
          }];

        function NE(DD) {
          return AE.find((ED => ED.id === DD))
        }
        const GE = new Map;

        function tE(DD) {
          let ED = GE.get(DD.id);
          return ED || (ED = (0, rD.A)(DD.markdown, "changelog" === DD.layout ? 3 : 2), GE.set(DD.id, ED)), ED
        }

        function KE(DD, ED) {
          return tE(DD).sections.some((DD => DD.heading.anchor === ED || DD.blocks.some((DD => "heading" === DD.kind && DD.anchor === ED))))
        }

        function HE(DD) {
          const [ED, ...aD] = DD.replace(/^#/, "").split("-"), cD = AE.find((DD => DD.id === ED));
          if (!cD) return null;
          const mD = aD.length > 0 ? (0, rD.u)(aD.join("-")) : "";
          for (const TD of null !== (kD = cD.childPageIds) && void 0 !== kD ? kD : []) {
            var kD;
            const DD = NE(TD);
            if (DD.sourceAnchor === mD) return {
              page: DD,
              anchor: ""
            };
            if (KE(DD, mD)) return {
              page: DD,
              anchor: mD
            }
          }
          return {
            page: cD,
            anchor: mD
          }
        }
        const QE = {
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

        function rE(DD, ED) {
          let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const cD = ED.slug ? `${DD}/${ED.slug}` : DD;
          return aD ? `${cD}#${aD}` : cD
        }
        var qE = aD(8535);
        const BE = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          JE = new Set(["GameApi", "Console", "_TypeOf"]),
          RE = 4;

        function XE(DD) {
          let ED = DD.length;
          for (; ED > 0 && "" === DD[ED - 1].trim();) ED--;
          return DD.slice(0, ED)
        }

        function oE(DD) {
          var ED;
          const aD = XE(DD);
          if (null === (ED = aD.at(-1)) || void 0 === ED || !ED.trimEnd().endsWith("*/")) return {
            lines: aD,
            doc: ""
          };
          const cD = aD.findLastIndex((DD => DD.startsWith("/**")));
          return -1 === cD ? {
            lines: aD,
            doc: ""
          } : {
            lines: XE(aD.slice(0, cD)),
            doc: aD.slice(cD).join("\n")
          }
        }

        function LE(DD) {
          var ED;
          const aD = DD.split("\n"),
            cD = aD.flatMap(((DD, ED) => BE.test(DD) ? [ED] : []));
          let mD = oE(aD.slice(0, null !== (ED = cD[0]) && void 0 !== ED ? ED : aD.length)).doc;
          return cD.map(((DD, ED) => {
            var kD;
            const TD = oE(aD.slice(DD, null !== (kD = cD[ED + 1]) && void 0 !== kD ? kD : aD.length)),
              vD = {
                name: aD[DD].match(BE)[1],
                doc: mD,
                lines: TD.lines
              };
            return mD = TD.doc, vD
          }))
        }

        function xE(DD) {
          var ED;
          const aD = DD.match(/^readonly \[([\s\S]*)\]$/);
          return aD ? null !== (ED = aD[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== ED ? ED : [] : null
        }

        function iE(DD) {
          if (!DD.startsWith("{") || !DD.endsWith("}")) return null;
          const ED = {
              keys: [],
              values: []
            },
            aD = DD => {
              const aD = DD.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              aD && (ED.keys.push(aD[1].startsWith('"') ? aD[1] : `"${aD[1]}"`), ED.values.push(aD[2].trim()))
            };
          let cD = 0,
            mD = "";
          for (const kD of DD.slice(1, -1)) "{[(".includes(kD) ? cD++ : "}])".includes(kD) && cD--, ";" === kD && 0 === cD ? (aD(mD), mD = "") : mD += kD;
          return aD(mD), ED
        }

        function zE(DD) {
          return DD.length > RE ? `\n\t| ${DD.join("\n\t| ")}` : DD.join(" | ")
        }

        function fE(DD, ED) {
          const aD = function(DD, ED) {
            return DD.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((DD, aD) => {
              var cD;
              const mD = null === (cD = ED.get(aD)) || void 0 === cD ? void 0 : cD.object;
              return mD ? zE(mD.values) : DD
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((DD, aD) => {
              var cD, mD;
              const kD = null === (cD = ED.get(aD)) || void 0 === cD || null === (mD = cD.object) || void 0 === mD ? void 0 : mD.values.map(xE);
              return null !== kD && void 0 !== kD && kD.every((DD => null !== DD)) ? zE([...new Set(kD.flat())]) : DD
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((DD, aD) => {
              var cD;
              const mD = null === (cD = ED.get(aD)) || void 0 === cD ? void 0 : cD.members;
              return mD ? zE(mD) : DD
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((DD, aD) => {
              var cD;
              const mD = null === (cD = ED.get(aD)) || void 0 === cD ? void 0 : cD.object;
              return mD ? zE(mD.keys) : DD
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((DD, aD) => {
              var cD, mD;
              return null !== (cD = null === (mD = ED.get(aD)) || void 0 === mD ? void 0 : mD.text) && void 0 !== cD ? cD : DD
            }))
          }(DD.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), ED);
          return [DD.doc, aD].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function lE(DD) {
          const ED = LE(DD),
            aD = function(DD) {
              const ED = new Map,
                aD = DD.find((DD => "_TypeOf" === DD.name));
              let cD = null;
              const mD = () => {
                if (cD) {
                  const DD = cD.lines.join("\n");
                  ED.set(cD.name, {
                    text: DD,
                    members: xE(DD),
                    object: iE(DD)
                  })
                }
              };
              for (const kD of aD.lines.slice(1, -1)) {
                const DD = kD.match(/^\t([\w$]+): (.+)$/);
                DD ? (mD(), cD = {
                  name: DD[1],
                  lines: [DD[2]]
                }) : cD && cD.lines.push(kD.replace(/^\t/, ""))
              }
              return mD(), ED
            }(ED),
            cD = new Map;
          for (const mD of ED) JE.has(mD.name) || cD.has(mD.name) || cD.set(mD.name, fE(mD, aD));
          return cD
        }
        let hE, YE, UE;

        function pE() {
          return YE ??= function(DD) {
            const ED = LE(DD).find((DD => "GameApi" === DD.name)),
              aD = new Map,
              cD = ED.lines;
            for (let kD = 0; kD < cD.length; kD++) {
              var mD;
              if (!cD[kD].trimStart().startsWith("/**")) continue;
              const DD = kD;
              for (; kD < cD.length && !cD[kD].includes("*/");) kD++;
              const ED = null === (mD = cD[kD + 1]) || void 0 === mD ? void 0 : mD.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!ED) continue;
              let TD = null;
              const vD = [];
              let nD = "description",
                sD = !1;
              for (const aD of cD.slice(DD, kD + 1).join("\n").split("\n").map((DD => DD.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const DD = aD.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                DD ? (TD = DD[1].trim(), nD = "deprecation") : aD.startsWith("@") ? (nD = "otherTag", sD = !0) : "" === aD.trim() ? sD || (nD = "description", vD.push(aD)) : "deprecation" !== nD || /^[A-Z]/.test(aD.trim()) ? "otherTag" !== nD && (nD = "description", vD.push(aD)) : TD = `${TD} ${aD.trim()}`.trim()
              }
              aD.set(ED[1], {
                deprecation: TD,
                description: vD.join("\n").trim()
              })
            }
            return aD
          }(qE.default), YE
        }

        function gE() {
          if (!UE) {
            UE = new Map;
            for (const DD of AE) {
              const ED = (0, rD.x)(tE(DD)).flatMap((DD => DD.blocks));
              for (const DD of (0, rD.l)(ED))
                if ("ts" === DD.lang || "typescript" === DD.lang)
                  for (const [ED, aD] of JD(DD.code)) UE.set(ED, aD)
            }
            for (const [DD, ED] of(hE ??= lE(qE.default), hE)) UE.has(DD) || UE.set(DD, ED)
          }
          return UE
        }
        const ZE = {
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
          OE = new Map;

        function dE() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            ED = OE.get(DD);
          if (!ED) {
            ED = new Map;
            const aD = (DD, aD) => {
              ED.has(DD) || ED.set(DD, aD)
            };
            for (const ED of AE)
              if (ED.section === DD)
                for (const DD of tE(ED).sections)
                  if (FE(ED.layout)) aD(DD.heading.text, {
                    pageId: ED.id,
                    anchor: DD.heading.anchor
                  });
                  else if ("wgsl" === ED.layout)
              for (const cD of cE(DD).cards)
                for (const DD of cD.heading.text.split(", ")) aD(DD, {
                  pageId: ED.id,
                  anchor: cD.heading.anchor
                });
            OE.set(DD, ED)
          }
          return ED
        }

        function Da(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const aD = "shaders" === ED ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            cD = DD.trim().match(aD);
          return cD ? dE(ED).get(cD[1]) : void 0
        }
        var Ea = aD(1616),
          aa = aD(2007);
        const ca = (0, cD.createContext)("/docs"),
          ma = (0, cD.createContext)("codeApi"),
          ka = (0, cD.createContext)(null),
          Ta = (0, cD.createContext)(!1),
          va = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function na(DD) {
          const ED = DD.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return ED ? ED[1] : null
        }

        function sa(DD) {
          let {
            colour: ED
          } = DD;
          return (0, CD.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: ED
            },
            "aria-hidden": "true"
          })
        }

        function Ia(DD) {
          const ED = [];
          let aD = 0;
          for (const cD of DD.matchAll(va)) ED.push(DD.slice(aD, cD.index), (0, CD.jsx)(sa, {
            colour: cD[0]
          }), cD[0]), aD = cD.index + cD[0].length;
          return ED.push(DD.slice(aD)), ED
        }

        function ua(DD) {
          let {
            href: ED,
            children: aD
          } = DD;
          const mD = (0, cD.useContext)(ca);
          if (ED.startsWith("#")) {
            const DD = HE(ED);
            if (DD) return (0, CD.jsx)(TD.e, {
              to: rE(mD, DD.page, DD.anchor),
              children: (0, CD.jsx)(Ta.Provider, {
                value: !0,
                children: aD
              })
            })
          }
          return (0, CD.jsx)("a", {
            href: ED,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, CD.jsx)(Ta.Provider, {
              value: !0,
              children: aD
            })
          })
        }

        function ya(DD) {
          let {
            code: ED
          } = DD;
          const aD = (0, cD.useContext)(ca),
            mD = (0, cD.useContext)(ma);
          if ((0, cD.useContext)(Ta)) return (0, CD.jsx)("code", {
            className: "DocsInlineCode",
            children: ED
          });
          if ("codeApi" === mD && gE().has(ED)) return (0, CD.jsx)(ja, {
            type: ED
          });
          const kD = Da(ED, mD);
          if (kD) return (0, CD.jsx)(TD.e, {
            className: "DocsInlineCode DocsSymbolLink",
            to: rE(aD, NE(kD.pageId), kD.anchor),
            children: ED
          });
          const vD = na(ED);
          return (0, CD.jsxs)("code", {
            className: "DocsInlineCode",
            children: [vD && (0, CD.jsx)(sa, {
              colour: vD
            }), ED]
          })
        }

        function Sa(DD) {
          let {
            text: ED
          } = DD;
          const aD = [];
          let mD = 0;
          for (const cD of ED.matchAll(rD.g)) {
            cD.index > mD && aD.push(...Ia(ED.slice(mD, cD.index)));
            const [, DD, kD, TD, vD, nD] = cD;
            DD ? aD.push((0, CD.jsx)(ya, {
              code: (0, rD.n)(DD, kD)
            })) : TD ? aD.push((0, CD.jsx)("strong", {
              children: (0, CD.jsx)(Sa, {
                text: TD
              })
            })) : aD.push((0, CD.jsx)(ua, {
              href: nD,
              children: (0, CD.jsx)(Sa, {
                text: vD
              })
            })), mD = cD.index + cD[0].length
          }
          return mD < ED.length && aD.push(...Ia(ED.slice(mD))), (0, CD.jsx)(CD.Fragment, {
            children: aD.map(((DD, ED) => (0, CD.jsx)(cD.Fragment, {
              children: DD
            }, ED)))
          })
        }
        const Ca = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Fa = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function ja(DD) {
          let {
            type: ED
          } = DD;
          const aD = gE(),
            mD = [];
          for (const cD of ED.trim().matchAll(Ca)) {
            const [DD, ED, kD, TD, vD] = cD;
            ED ? mD.push((0, CD.jsx)("span", {
              className: "DocsTypeString",
              children: DD
            })) : kD && aD.has(kD) ? mD.push((0, CD.jsx)(Wa, {
              name: kD,
              definition: aD.get(kD)
            })) : kD ? mD.push((0, CD.jsx)("span", {
              className: Fa.has(kD) ? "DocsTypeKeyword" : "DocsTypeName",
              children: DD
            })) : TD ? mD.push((0, CD.jsx)("span", {
              className: "DocsTypeNumber",
              children: DD
            })) : vD ? mD.push(" ") : mD.push((0, CD.jsx)("span", {
              className: "DocsTypePunctuation",
              children: DD
            }))
          }
          return (0, CD.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: mD.map(((DD, ED) => (0, CD.jsx)(cD.Fragment, {
              children: DD
            }, ED)))
          })
        }
        const Va = 480,
          ea = 6;
        let ba = 0;

        function Wa(DD) {
          let {
            name: ED,
            definition: aD
          } = DD;
          const mD = (0, cD.useContext)(ca),
            kD = ZE[ED],
            vD = (0, cD.useRef)(null),
            nD = (0, cD.useRef)(null),
            ID = (0, cD.useRef)(null),
            [uD, yD] = (0, cD.useState)(!1),
            [SD, FD] = (0, cD.useState)(null),
            VD = (0, cD.useRef)(),
            eD = (0, cD.useContext)(ka),
            [bD] = (0, cD.useState)((() => "DocsTypePopover-" + ba++)),
            WD = () => {
              clearTimeout(VD.current), yD(!0)
            },
            wD = () => {
              clearTimeout(VD.current), VD.current = setTimeout((() => {
                yD(!1)
              }), 120)
            };
          return (0, cD.useEffect)((() => {
            if (!uD) return;
            const DD = DD => {
              if ("Escape" === DD.key) {
                var ED, aD;
                if (null !== (ED = nD.current) && void 0 !== ED && ED.contains(document.activeElement)) null === (aD = vD.current) || void 0 === aD || aD.focus();
                yD(!1)
              }
            };
            return document.addEventListener("keydown", DD), () => {
              document.removeEventListener("keydown", DD)
            }
          }), [uD]), (0, cD.useEffect)((() => () => {
            clearTimeout(VD.current)
          }), []), (0, cD.useLayoutEffect)((() => {
            if (!uD || !vD.current || !nD.current) return void FD(null);
            const DD = vD.current.getBoundingClientRect(),
              ED = nD.current.offsetHeight,
              aD = Math.min(Va, window.innerWidth - 32),
              cD = Math.min(Math.max(16, DD.left), window.innerWidth - aD - 16),
              mD = DD.bottom + ea + ED < window.innerHeight;
            FD({
              left: cD,
              top: mD ? DD.bottom + ea : Math.max(16, DD.top - ea - ED)
            })
          }), [uD]), (0, CD.jsxs)(CD.Fragment, {
            children: [(0, CD.jsx)("button", {
              type: "button",
              ref: vD,
              className: "DocsTypeLink",
              "aria-expanded": uD,
              "aria-describedby": uD ? bD : void 0,
              onMouseEnter: WD,
              onMouseLeave: wD,
              onFocus: WD,
              onBlur: wD,
              onKeyDown: DD => {
                "Tab" === DD.key && !DD.shiftKey && ID.current && (DD.preventDefault(), ID.current.focus())
              },
              onClick: WD,
              children: ED
            }), uD && (0, sD.createPortal)((0, CD.jsxs)("span", {
              ref: nD,
              id: bD,
              className: "DocsTypePopover",
              role: "tooltip",
              style: SD ? {
                left: SD.left,
                top: SD.top,
                maxWidth: Va
              } : {
                visibility: "hidden"
              },
              onMouseEnter: WD,
              onMouseLeave: wD,
              onFocus: WD,
              onBlur: wD,
              children: [(0, CD.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, CD.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: ED
                }), kD && (0, CD.jsxs)(TD.e, {
                  ref: ID,
                  className: "DocsTypePopoverLink",
                  to: rE(mD, NE(kD)),
                  onClick: () => {
                    yD(!1)
                  },
                  onKeyDown: DD => {
                    if ("Tab" === DD.key) {
                      var ED;
                      if (DD.preventDefault(), DD.shiftKey || !vD.current || ! function(DD, ED) {
                          const aD = [...document.querySelectorAll(Ea.d)],
                            cD = aD.slice(aD.indexOf(DD) + 1).find((DD => DD.getClientRects().length > 0 && !(null !== ED && void 0 !== ED && ED.contains(DD))));
                          return null === cD || void 0 === cD || cD.focus(), void 0 !== cD
                        }(vD.current, nD.current)) null === (ED = vD.current) || void 0 === ED || ED.focus();
                      DD.shiftKey || yD(!1)
                    }
                  },
                  children: [NE(kD).title, (0, CD.jsx)(jD, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, CD.jsx)(QD, {
                lang: "ts",
                code: aD,
                compact: !0
              })]
            }), null !== eD && void 0 !== eD ? eD : (0, aa.d)())]
          })
        }

        function wa(DD) {
          let {
            label: ED,
            isTitle: aD = !1
          } = DD;
          return (0, CD.jsx)("span", {
            className: kD()("DocsBadge", {
              Title: aD
            }),
            children: ED
          })
        }
        var Ma = aD(879),
          Aa = aD(8541),
          Pa = aD(8548),
          Na = aD(8550);
        const Ga = {
          progressBar: {
            fk: 30,
            lk: .075,
            hk: 5,
            Yk: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Uk: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            gk: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            Zk: !0,
            scale: 3,
            rotation: 15,
            Ok: !1
          },
          gravityBar: {
            fk: 30,
            DT: .25,
            ET: 3,
            aT: .8,
            gravity: 1,
            cT: 1.5,
            mT: 8,
            kT: 4,
            Yk: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            vT: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            sT: 5,
            IT: 1200,
            uT: .15,
            yT: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var ta = aD(442),
          Ka = aD(2748);

        function Ha(DD) {
          return DD.startsWith("fa-")
        }
        const Qa = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          ra = {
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

        function qa(DD) {
          return "string" === typeof DD ? "text" : "entityName" in DD || "translationKey" in DD ? "other" : (0, ta.Lb)(DD) ? "progressBar" : (0, ta.Hb)(DD) ? "keyBinding" : "icon" in DD ? "icon" : "str" in DD && "string" === typeof DD.str ? "text" : "other"
        }
        const Ba = [{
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
          Ja = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...Ba],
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
                options: Ka.m
              },
              isRequired: !0
            }, ...Ba],
            other: []
          };

        function Ra(DD) {
          return "string" === typeof DD ? {
            str: DD
          } : DD
        }

        function Xa(DD, ED) {
          let aD = Ra(DD);
          for (const cD of ED) aD = aD && "object" === typeof aD ? aD[cD] : void 0;
          return aD
        }

        function oa(DD, ED, aD) {
          const cD = (DD, mD) => {
            var kD;
            const TD = ED[mD],
              vD = {
                ...DD
              };
            if (mD === ED.length - 1) return void 0 === aD ? delete vD[TD] : vD[TD] = aD, vD;
            const nD = cD(null !== (kD = DD[TD]) && void 0 !== kD ? kD : {}, mD + 1);
            return 0 === Object.keys(nD).length ? delete vD[TD] : vD[TD] = nD, vD
          };
          return function(DD) {
            const ED = Object.keys(DD);
            return "string" === typeof DD.str && 1 === ED.length ? DD.str : DD
          }(cD(Ra(DD), 0))
        }

        function La(DD, ED) {
          const aD = qa(DD),
            cD = Ja[aD].find((DD => DD.path.join(".") === ED.join("."))),
            mD = null !== cD && void 0 !== cD && cD.isRequired && "other" !== aD ? Xa(ra[aD], ED) : void 0;
          return oa(DD, ED, mD)
        }

        function xa(DD) {
          switch (qa(DD)) {
            case "text":
              return String(Xa(DD, ["str"]));
            case "icon":
              return String(Xa(DD, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(Xa(DD,["progress"])))}%`;
            case "keyBinding":
              return String(Xa(DD, ["action"]));
            case "other":
              return JSON.stringify(DD)
          }
        }
        const ia = /^[A-Za-z_$][\w$]*$/;

        function za(DD) {
          if (Array.isArray(DD)) return `[${DD.map(za).join(", ")}]`;
          if (DD && "object" === typeof DD) {
            const ED = Object.entries(DD).map((DD => {
              let [ED, aD] = DD;
              return `${ia.test(ED)?ED:JSON.stringify(ED)}: ${za(aD)}`
            }));
            return 0 === ED.length ? "{}" : `{ ${ED.join(", ")} }`
          }
          return JSON.stringify(DD)
        }

        function fa(DD) {
          const ED = DD.map(za),
            aD = `[${ED.join(", ")}]`;
          return aD.length <= 60 ? aD : `[\n${ED.map((DD=>`    ${DD},`)).join("\n")}\n]`
        }
        const la = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function ha(DD) {
          let ED = "";
          for (let mD = 0; mD < DD.length; mD++) {
            const kD = DD[mD];
            if ("\\" === kD) {
              var aD;
              const cD = null !== (aD = DD[mD + 1]) && void 0 !== aD ? aD : "";
              ED += "'" === cD ? "'" : kD + cD, mD++
            } else if ('"' === kD) ED += '\\"';
            else {
              var cD;
              ED += null !== (cD = la[kD]) && void 0 !== cD ? cD : kD
            }
          }
          return `"${ED}"`
        }

        function Ya(DD) {
          if ("string" === typeof DD) return !0;
          if (!DD || "object" !== typeof DD || Array.isArray(DD)) return !1;
          const ED = DD;
          return "ProgressBar" === ED.type ? "number" === typeof ED.progress : "StyledKeyBinding" === ED.type ? Ka.m.includes(ED.action) : "string" === typeof ED.icon || "string" === typeof ED.str || "string" === typeof ED.entityName || "string" === typeof ED.translationKey
        }

        function Ua(DD) {
          let ED;
          try {
            ED = function(DD) {
              let ED = "",
                aD = "",
                cD = 0;
              const mD = () => {
                ED += aD.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), aD = ""
              };
              for (; cD < DD.length;) {
                const kD = DD.slice(cD).search(/["'`]|\/\//);
                if (-1 === kD) {
                  aD += DD.slice(cD);
                  break
                }
                aD += DD.slice(cD, cD + kD);
                const TD = cD + kD,
                  vD = DD[TD];
                if ("/" === vD) {
                  const ED = DD.indexOf("\n", TD);
                  cD = -1 === ED ? DD.length : ED;
                  continue
                }
                if (mD(), "`" === vD) throw new Error("Use quotes rather than template strings.");
                let nD = TD + 1;
                for (; nD < DD.length && DD[nD] !== vD;) nD += "\\" === DD[nD] ? 2 : 1;
                if (nD >= DD.length) throw new Error("A string is missing its closing quote.");
                const sD = DD.slice(TD + 1, nD);
                ED += ha(sD), cD = nD + 1
              }
              return mD(), JSON.parse(ED)
            }(DD.trim())
          } catch (cD) {
            return {
              parts: null,
              error: cD instanceof SyntaxError ? "This isn't a valid array yet." : cD.message
            }
          }
          if (!Array.isArray(ED)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const aD = ED.findIndex((DD => !Ya(DD)));
          return -1 !== aD ? {
            parts: null,
            error: `Part ${aD+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: ED,
            error: null
          }
        }
        const pa = 1 / Ma.f.clientTicksPerSecond,
          ga = 700,
          Za = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          Oa = {
            progressBar: Ga.progressBar.Uk,
            timedClick: Ga.timedClick.icon,
            gravityBar: Ga.gravityBar.icon,
            precisionBar: Ga.precisionBar.icon,
            rhythmClick: Ga.rhythmClick.icon
          };

        function da(DD) {
          let {
            type: ED
          } = DD;
          const [aD, mD] = (0, cD.useState)("ready"), [TD, vD] = (0, cD.useState)(1), [nD, sD] = (0, cD.useState)(!0), ID = (0, cD.useRef)(null), uD = (0, cD.useRef)(null), yD = (0, cD.useRef)(null), SD = (0, cD.useRef)(new Set), FD = (0, cD.useRef)(!1), VD = Oa[ED], eD = (0, cD.useMemo)((() => ({
            getState: () => {
              var DD, ED;
              return null !== (DD = null === (ED = yD.current) || void 0 === ED ? void 0 : ED.getState()) && void 0 !== DD ? DD : Za
            },
            onFrame: DD => (SD.current.add(DD), () => {
              SD.current.delete(DD)
            })
          })), []);
          (0, cD.useEffect)((() => {
            const DD = ID.current,
              ED = uD.current;
            if (!DD || !ED) return;
            const aD = new ResizeObserver((() => {
              vD(DD.clientWidth / Math.max(1, ED.offsetWidth))
            }));
            return aD.observe(DD), () => {
              aD.disconnect()
            }
          }), []), (0, cD.useEffect)((() => {
            var DD;
            if ("playing" !== aD) return;
            let cD = !1;
            const kD = new Na.f[ED](Ga[ED], (DD => {
              cD = !0, sD(!1), mD(DD ? "succeeded" : "failed")
            }), (() => {}));
            yD.current = kD;
            let TD = 0,
              vD = performance.now(),
              nD = requestAnimationFrame((function DD(ED) {
                for (TD += Math.min(.25, (ED - vD) / 1e3), vD = ED; TD >= pa && !cD;) TD -= pa, kD.handleTick(pa);
                for (const aD of SD.current) aD();
                cD || (nD = requestAnimationFrame(DD))
              }));
            return null === (DD = ID.current) || void 0 === DD || DD.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(nD), kD.tearDown(), yD.current = null, FD.current = !1
            }
          }), [aD, ED]), (0, cD.useEffect)((() => {
            if (nD) return;
            const DD = setTimeout((() => {
              sD(!0)
            }), ga);
            return () => {
              clearTimeout(DD)
            }
          }), [nD]);
          const bD = DD => {
            var ED;
            "playing" === aD && FD.current !== DD && (FD.current = DD, null === (ED = yD.current) || void 0 === ED || ED.handleMouseInput(DD))
          };
          return (0, CD.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, CD.jsxs)("div", {
              ref: ID,
              className: kD()("DocsQteStage", {
                Playing: "playing" === aD
              }),
              "data-click-sound": "off",
              tabIndex: "playing" === aD ? 0 : -1,
              role: "playing" === aD ? "button" : void 0,
              "aria-label": "playing" === aD ? `${ED} quick time event: click or press Space` : void 0,
              onPointerDown: DD => {
                0 === DD.button && bD(!0)
              },
              onPointerUp: () => {
                bD(!1)
              },
              onPointerLeave: () => {
                bD(!1)
              },
              onPointerCancel: () => {
                bD(!1)
              },
              onKeyDown: DD => {
                "playing" !== aD || " " !== DD.key && "Enter" !== DD.key || (DD.preventDefault(), bD(!0))
              },
              onKeyUp: DD => {
                "playing" !== aD || " " !== DD.key && "Enter" !== DD.key || bD(!1)
              },
              children: [(0, CD.jsx)("div", {
                ref: uD,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${TD})`
                },
                children: "playing" === aD && (0, CD.jsx)(Pa.d.Provider, {
                  value: eD,
                  children: (0, CD.jsx)(Aa.c, {
                    qte: {
                      type: ED,
                      parameters: Ga[ED]
                    }
                  })
                })
              }), "playing" !== aD && (0, CD.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== aD && (0, CD.jsxs)("div", {
                  className: kD()("DocsQteResult", "succeeded" === aD ? "Succeeded" : "Failed"),
                  children: [(0, CD.jsx)(jD, {
                    name: "succeeded" === aD ? "check" : "cross",
                    isTinted: !0
                  }), (0, CD.jsx)("span", {
                    children: "succeeded" === aD ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, CD.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !nD,
                  onClick: () => {
                    mD("playing")
                  },
                  children: [(0, CD.jsx)(jD, {
                    name: "ready" === aD ? "play" : "replay"
                  }), (0, CD.jsx)("span", {
                    children: "ready" === aD ? `Try ${ED}` : "Play again"
                  })]
                })]
              })]
            }), VD && !Ha(VD) && (0, CD.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, CD.jsx)("code", {
                children: VD
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function Dc(DD) {
          let {
            level: ED,
            text: aD,
            anchor: cD,
            className: mD
          } = DD;
          const TD = `h${Math.min(ED,6)}`;
          return (0, CD.jsxs)(TD, {
                id: cD,
                className: kD()("DocsHeading", mD),
                children: [(0, CD.jsx)(Sa, {
                      text: aD
                    }), (0, CD.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${cD}`,
                        "aria-label": `Link to ${aD.replace(/`/g,"")}`,children:"#"})]})}function Ec(DD){let{items:ED,ordered:aD}=DD;const cD=aD?"ol":"ul";return(0,CD.jsx)(cD,{className:"DocsList",children:ED.map(((DD,ED)=>(0,CD.jsxs)("li",{children:[(0,CD.jsx)(Sa,{text:DD.text}),DD.children.length>0&&(0,CD.jsx)(Ec,{items:DD.children,ordered:aD})]},ED)))})}function ac(DD){const ED=DD[0],aD="paragraph"===(null===ED||void 0===ED?void 0:ED.kind)?ED.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(aD)?"warning":/^\*\*(tip|prefer)/.test(aD)?"tip":"note"}function cc(DD){let{block:ED}=DD;switch(ED.kind){case"heading":return(0,CD.jsx)(Dc,{level:ED.level,text:ED.text,anchor:ED.anchor});case"paragraph":return(0,CD.jsx)("p",{children:(0,CD.jsx)(Sa,{text:ED.text})});case"code":{const DD="ts"===ED.lang?function(DD){const ED=DD.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return ED&&Object.hasOwn(Ga,ED[1])?ED[1]:null}(ED.code):null;return(0,CD.jsxs)(CD.Fragment,{children:[(0,CD.jsx)(QD,{code:ED.code,lang:ED.lang}),DD&&(0,CD.jsx)(da,{type:DD})]})}case"table":return(0,CD.jsx)("div",{className:"DocsTableScroll",children:(0,CD.jsxs)("table",{className:"DocsTable",children:[(0,CD.jsx)("thead",{children:(0,CD.jsx)("tr",{children:ED.header.map(((DD,ED)=>(0,CD.jsx)("th",{children:(0,CD.jsx)(Sa,{text:DD})},ED)))})}),(0,CD.jsx)("tbody",{children:ED.rows.map(((DD,ED)=>(0,CD.jsx)("tr",{children:DD.map(((DD,ED)=>(0,CD.jsx)("td",{children:(0,CD.jsx)(Sa,{text:DD})},ED)))},ED)))})]})});case"list":return(0,CD.jsx)(Ec,{items:ED.items,ordered:ED.ordered});case"quote":return(0,CD.jsx)("aside",{className:kD()("DocsCallout",ac(ED.blocks)),children:(0,CD.jsx)(mc,{blocks:ED.blocks})});case"image":return(0,CD.jsx)("img",{className:"DocsImage",src:ED.src,alt:ED.alt,loading:"lazy"});case"rule":return(0,CD.jsx)("hr",{className:"DocsRule"})}}function mc(DD){let{blocks:ED}=DD;return(0,CD.jsx)(CD.Fragment,{children:ED.map(((DD,ED)=>(0,CD.jsx)(cc,{block:DD},ED)))})}var kc=aD(8496),Tc=aD(8502);function vc(DD){return"blocks"===DD||"items"===DD}const nc=new Map;function sc(DD){let ED=nc.get(DD);return ED||(ED=function(DD){const ED={entries:[],legend:[],notes:[],examples:[]};let aD=!1;for(const kD of DD.split(/\r?\n/).slice(1)){if(kD.startsWith("#")){const DD=kD.replace(/^# ?/,""),cD=DD.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);cD?ED.legend.push({code:cD[1],meaning:cD[2],usage:cD[3].trim()}):/^Examples:/.test(DD.trim())?aD=!0:aD&&DD.trim()?ED.examples.push(DD.trim()):DD.trim()&&!/^\s/.test(DD)&&ED.notes.push(DD.trim());continue}const DD=kD.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var cD,mD;DD&&ED.entries.push({name:DD[1],variants:null!==(cD=null===(mD=DD[2])||void 0===mD?void 0:mD.split(","))&&void 0!==cD?cD:[]})}return ED}("blocks"===DD?kc:Tc),nc.set(DD,ED)),ED}function Ic(DD){let{className:ED,value:aD,placeholder:cD,label:mD,onChange:kD,count:TD,children:vD}=DD;return(0,CD.jsxs)("div",{className:ED,children:[(0,CD.jsx)(jD,{name:"magnifying-glass"}),(0,CD.jsx)("input",{type:"search",value:aD,placeholder:cD,"aria-label":mD,onChange:DD=>{kD(DD.target.value)}}),vD,TD&&(0,CD.jsxs)("span",{className:"DocsFilterCount",children:[TD.visible," of ",TD.total]})]})}var uc=aD(1911);function yc(DD){const ED=DD.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return ED?ED[2]:null}function Sc(DD){return"paragraph"===DD.kind&&""===DD.text.trim()}function Cc(DD){const ED={name:DD.heading.text,description:[],params:[],returns:null};let aD="description";for(const mD of DD.blocks)if(!Sc(mD))if("heading"===mD.kind&&/^Parameters:?$/.test(mD.text))aD="params";else if("heading"===mD.kind&&/^Returns:?$/.test(mD.text))aD="returns",ED.returns={type:"",description:[]};else if("params"!==aD||"table"!==mD.kind){if("returns"===aD&&"paragraph"===mD.kind&&""===ED.returns.type){const DD=yc(mD.text);if(null!==DD){ED.returns.type=DD.replaceAll("\\|","|");continue}}"returns"===aD?ED.returns.description.push(mD):ED.description.push(mD)}else for(const[DD,aD,kD]of mD.rows){var cD;ED.params.push({name:DD,type:null!==(cD=yc(aD))&&void 0!==cD?cD:aD,description:null!==kD&&void 0!==kD?kD:""})}return ED}const Fc=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function jc(DD){return DD.filter((DD=>!Sc(DD)))}const Vc=/^[\w][\w .'&!:()-]*$/,ec=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function bc(DD){var ED;if("code"===DD.kind&&"text"===DD.lang){const ED=DD.code.split("\n").map((DD=>DD.trim())).filter(Boolean);return ED.length>0&&ED.every((DD=>Vc.test(DD)))?ED.map((DD=>({name:DD}))):null}return"paragraph"===DD.kind&&ec.test(DD.text.trim())?[...DD.text.matchAll(/`([ ^ `]+)` / g)].flatMap((DD => DD[1].split(/,\s*/).map((DD => ({
                              name: DD.trim()
                            }))))): "table" === DD.kind && null !== (ED = DD.header[0]) && void 0 !== ED && ED.startsWith("Song") ? DD.rows.map((DD => {
                              let [ED, aD] = DD;
                              return {
                                name: ED.replace(/`/g, ""),
                                caption: aD
                              }
                            })) : null
                          }

                          function Wc(DD) {
                            const ED = [];
                            for (const aD of DD) {
                              const DD = bc(aD),
                                cD = ED.at(-1),
                                mD = "table" === aD.kind;
                              DD ? "names" === (null === cD || void 0 === cD ? void 0 : cD.kind) && cD.isSongs === mD ? cD.names.push(...DD) : ED.push({
                                kind: "names",
                                names: DD,
                                isSongs: mD
                              }) : ED.push({
                                kind: "block",
                                block: aD
                              })
                            }
                            return ED
                          }
                          const wc = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Mc(DD, ED) {
                            return `${wc[DD]}-${(0,rD.u)(ED)}`
                          }
                          const Ac = new WeakMap;

                          function Pc(DD, ED, aD) {
                            let cD = Ac.get(ED);
                            if (!cD) {
                              cD = new Map;
                              const aD = new Set;
                              for (const mD of (0, rD.x)(ED)) {
                                const ED = Wc(jc(mD.blocks)).map((ED => {
                                  if ("block" === ED.kind) return ED;
                                  return {
                                    kind: "names",
                                    names: ED.names.map((ED => {
                                      var cD, kD;
                                      const TD = Mc(DD, ED.name);
                                      let vD = TD;
                                      for (let DD = 2; aD.has(vD); DD++) vD = `${TD}-${DD}`;
                                      return aD.add(vD), {
                                        ...ED,
                                        anchor: vD,
                                        heading: null !== (cD = null === (kD = mD.heading) || void 0 === kD ? void 0 : kD.text) && void 0 !== cD ? cD : ""
                                      }
                                    })),
                                    isSongs: ED.isSongs
                                  }
                                }));
                                cD.set(mD.blocks, ED)
                              }
                              Ac.set(ED, cD)
                            }
                            const mD = cD.get(aD);
                            if (!mD) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return mD
                          }
                          const Nc = "/textures/docs/skinPreviews",
                            Gc = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var tc = aD(4684),
                            Kc = aD(4700);

                          function Hc(DD) {
                            return Object.hasOwn(tc.f, DD) ? tc.f[DD] : null
                          }
                          const Qc = {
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
                            blendMode: Kc.d.Standard
                          };

                          function rc(DD, ED, aD) {
                            return ED + (aD - ED) * DD()
                          }

                          function qc(DD, ED, aD) {
                            return DD + (ED - DD) * aD
                          }

                          function Bc(DD) {
                            return DD.length > 0 && "timeFraction" in DD[0]
                          }

                          function Jc(DD, ED) {
                            if (0 === DD.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Bc(DD.colorGradients)) {
                              const aD = DD.colorGradients,
                                {
                                  color: cD
                                } = aD[Math.floor(ED() * aD.length) % aD.length];
                              return [{
                                at: 0,
                                colour: [cD[0] / 255, cD[1] / 255, cD[2] / 255, 1]
                              }]
                            }
                            return [...DD.colorGradients].sort(((DD, ED) => DD.timeFraction - ED.timeFraction)).map((DD => {
                              var aD, cD, mD;
                              const kD = DD.minColor,
                                TD = null !== (aD = DD.maxColor) && void 0 !== aD ? aD : kD,
                                vD = ED(),
                                nD = [qc(kD[0], TD[0], vD) / 255, qc(kD[1], TD[1], vD) / 255, qc(kD[2], TD[2], vD) / 255, qc(null !== (cD = kD[3]) && void 0 !== cD ? cD : 1, null !== (mD = TD[3]) && void 0 !== mD ? mD : 1, vD)];
                              return {
                                at: DD.timeFraction,
                                colour: nD
                              }
                            }))
                          }

                          function Rc(DD, ED, aD, cD) {
                            const mD = rc(cD, DD.minEmitPower, DD.maxEmitPower),
                              kD = ED => rc(cD, Math.min(DD.dir1[ED], DD.dir2[ED]), Math.max(DD.dir1[ED], DD.dir2[ED])) * mD,
                              TD = [...DD.velocityGradients].sort(((DD, ED) => DD.timeFraction - ED.timeFraction)).map((DD => ({
                                at: DD.timeFraction,
                                factor: rc(cD, DD.factor, DD.factor2)
                              })));
                            return {
                              pos: [rc(cD, ED[0], aD[0]), rc(cD, ED[1], aD[1]), rc(cD, ED[2], aD[2])],
                              dir: [kD(0), kD(1), kD(2)],
                              age: 0,
                              life: rc(cD, DD.minLifeTime, DD.maxLifeTime),
                              size: rc(cD, DD.minSize, DD.maxSize),
                              colours: Jc(DD, cD),
                              velocityFactors: TD
                            }
                          }

                          function Xc(DD, ED, aD, cD) {
                            if (ED < DD[0].at) return aD(Math.min(1, DD.length - 1));
                            for (let mD = 0; mD < DD.length - 1; mD++)
                              if (ED <= DD[mD + 1].at) {
                                const kD = DD[mD + 1].at - DD[mD].at;
                                return cD(aD(mD), aD(mD + 1), kD > 0 ? (ED - DD[mD].at) / kD : 1)
                              } return aD(DD.length - 1)
                          }

                          function oc(DD) {
                            return Xc(DD.colours, DD.age / DD.life, (ED => DD.colours[ED].colour), ((DD, ED, aD) => [qc(DD[0], ED[0], aD), qc(DD[1], ED[1], aD), qc(DD[2], ED[2], aD), qc(DD[3], ED[3], aD)]))
                          }

                          function Lc(DD, ED, aD) {
                            if (DD.age += aD, DD.age >= DD.life) return !1;
                            const cD = function(DD) {
                              return 0 === DD.velocityFactors.length ? 1 : Xc(DD.velocityFactors, DD.age / DD.life, (ED => DD.velocityFactors[ED].factor), qc)
                            }(DD) * aD;
                            for (let kD = 0; kD < 3; kD++) {
                              var mD;
                              DD.pos[kD] += DD.dir[kD] * cD, DD.dir[kD] += (null !== (mD = ED[kD]) && void 0 !== mD ? mD : 0) * aD
                            }
                            return !0
                          }

                          function xc(DD) {
                            return String(Math.round(1e6 * DD) / 1e6)
                          }

                          function ic(DD) {
                            return `[${DD.map(xc).join(", ")}]`
                          }

                          function zc(DD, ED) {
                            const aD = `${ED}    `;
                            return `[\n${(Bc(DD)?DD.map((DD=>{const ED=[`${aD}    timeFraction: ${xc(DD.timeFraction)},`,`${aD}    minColor: ${ic(DD.minColor)},`];return DD.maxColor&&ED.push(`${aD}    maxColor: ${ic(DD.maxColor)},`),`${aD}{\n${ED.join("\n")}\n${aD}},`})):DD.map((DD=>`
                            $ {
                              aD
                            } {
                              color: $ {
                                ic(DD.color)
                              }
                            }, `))).join("\n")}\n${ED}]`
                          }
                          const fc = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            lc = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const hc = .6;

                          function Yc(DD, ED) {
                            return `${ED?"song":"sound"}:${DD}`
                          }
                          let Uc = {
                              track: null,
                              volume: hc
                            },
                            pc = null,
                            gc = 0,
                            Zc = 0;
                          const Oc = new Set;

                          function dc(DD) {
                            Uc = {
                              ...Uc,
                              ...DD
                            }, Oc.forEach((DD => {
                              DD()
                            }))
                          }

                          function Dm(DD) {
                            Uc.track && dc({
                              track: {
                                ...Uc.track,
                                ...DD
                              }
                            })
                          }

                          function Em(DD) {
                            const [ED, aD] = (0, cD.useState)((() => DD(Uc))), mD = (0, cD.useRef)(DD);
                            return mD.current = DD, (0, cD.useEffect)((() => {
                              const DD = () => {
                                aD((() => mD.current(Uc)))
                              };
                              return Oc.add(DD), DD(), () => {
                                Oc.delete(DD)
                              }
                            }), []), ED
                          }

                          function am() {
                            gc++;
                            const DD = pc;
                            pc = null, null === DD || void 0 === DD || DD.stop()
                          }

                          function cm(DD, ED) {
                            let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            am();
                            const mD = gc,
                              {
                                track: kD
                              } = Uc,
                              TD = kD && kD.name === DD && kD.isSong === ED ? kD.duration : 0;
                            Zc = cD, dc({
                              track: {
                                name: DD,
                                isSong: ED,
                                status: "loading",
                                duration: TD
                              }
                            }), Promise.all([aD.e(267), aD.e(339)]).then((() => aD(43748))).then((aD => {
                              let {
                                playDocsSound: kD
                              } = aD;
                              mD === gc && (pc = kD(DD, ED, Uc.volume, cD, {
                                onPlay: DD => {
                                  mD === gc && Dm({
                                    status: "playing",
                                    duration: DD
                                  })
                                },
                                onEnd: DD => {
                                  var ED, aD;
                                  mD === gc && (pc = null, DD ? dc({
                                    track: null
                                  }) : (Zc = null !== (ED = null === (aD = Uc.track) || void 0 === aD ? void 0 : aD.duration) && void 0 !== ED ? ED : 0, Dm({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((ED => {
                              console.error(`Could not play docs sound ${DD}`, ED), mD === gc && dc({
                                track: null
                              })
                            }))
                          }

                          function mm() {
                            const {
                              track: DD
                            } = Uc;
                            if (!DD) return;
                            if ("playing" === DD.status && pc) return Zc = pc.xW(), pc.pause(), void Dm({
                              status: "paused"
                            });
                            if ("loading" === DD.status) return am(), void Dm({
                              status: "paused"
                            });
                            if (pc) return void pc.resume();
                            const ED = DD.duration > 0 && Zc >= DD.duration - .05;
                            cm(DD.name, DD.isSong, ED ? 0 : Zc)
                          }

                          function km() {
                            var DD;
                            return pc && "playing" === (null === (DD = Uc.track) || void 0 === DD ? void 0 : DD.status) ? pc.xW() : Zc
                          }

                          function Tm(DD) {
                            var ED;
                            null === (ED = pc) || void 0 === ED || ED.setVolume(DD), dc({
                              volume: DD
                            })
                          }

                          function nm() {
                            am(), Zc = 0, dc({
                              track: null
                            })
                          }
                          var sm = aD(8598);
                          const Im = (0, cD.createContext)(null),
                            um = 24,
                            ym = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Sm(DD, ED) {
                            const aD = "skins" === DD ? function(DD, ED) {
                              const aD = Gc.find((ED => DD.startsWith(ED.heading)));
                              return aD ? function(DD, ED) {
                                return `${DD}-${ED}`
                              }(aD.prefix, ED) : null
                            }(ED.heading, ED.name) : null;
                            return null === aD ? null : `${Nc}/${aD}.webp`
                          }

                          function Cm(DD) {
                            let {
                              kind: ED,
                              entry: aD,
                              assets: mD,
                              renderedUrl: TD
                            } = DD;
                            const {
                              name: vD
                            } = aD, [nD, sD] = (0, cD.useState)(!1);
                            if ("icons" === ED && Ha(vD)) return (0, CD.jsx)(uc.e, {
                              className: "DocsTileIcon",
                              name: vD
                            });
                            let ID = null;
                            var uD;
                            if ("icons" === ED) ID = null !== (uD = null === mD || void 0 === mD ? void 0 : mD.getIngameIconUrl(vD)) && void 0 !== uD ? uD : null;
                            else if ("particles" === ED) {
                              var yD, SD, FD;
                              ID = null !== (yD = null === mD || void 0 === mD ? void 0 : mD.getParticleTextureUrl(null !== (SD = null === (FD = Hc(vD)) || void 0 === FD ? void 0 : FD.texture) && void 0 !== SD ? SD : vD)) && void 0 !== yD ? yD : null
                            } else "skins" === ED && (ID = null !== TD && void 0 !== TD ? TD : ym.test(vD) ? `/textures/charSkins/previews/${vD}_preview.png` : null);
                            return !ID || nD ? (0, CD.jsx)(jD, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === ED ? "person" : "image"
                            }) : (0, CD.jsx)("img", {
                              className: kD()("DocsTileImage", {
                                Pixelated: "skins" !== ED
                              }),
                              src: ID,
                              srcSet: ID === TD ? `${ID} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${ID}`), sD(!0)
                              }
                            })
                          }

                          function Fm(DD) {
                            let {
                              entry: ED,
                              isSong: aD
                            } = DD;
                            const cD = Em((DD => {
                                let {
                                  track: cD
                                } = DD;
                                return (null === cD || void 0 === cD ? void 0 : cD.name) === ED.name && cD.isSong === aD ? cD.status : null
                              })),
                              mD = null !== cD && "paused" !== cD;
                            return (0, CD.jsxs)("button", {
                              type: "button",
                              id: ED.anchor,
                              className: kD()("DocsSoundTile", {
                                Playing: mD
                              }),
                              "data-docs-track": Yc(ED.name, aD),
                              "aria-label": mD ? `Pause ${ED.name}` : `Play ${ED.name}`,
                              onClick: () => {
                                null !== cD ? mm() : cm(ED.name, aD)
                              },
                              children: [(0, CD.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, CD.jsx)(jD, {
                                  name: mD ? "pause" : "play"
                                })
                              }), (0, CD.jsx)("code", {
                                className: "DocsSoundName",
                                children: ED.name
                              }), ED.caption && (0, CD.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: ED.caption
                              })]
                            })
                          }

                          function jm(DD) {
                            let {
                              kind: ED,
                              names: aD,
                              isSongs: mD
                            } = DD;
                            const TD = (0, sm.e)(),
                              [vD, nD] = eD(),
                              sD = !1 === (null === vD || void 0 === vD ? void 0 : vD.failed) ? vD.text : null,
                              ID = (0, cD.useContext)(Im),
                              [uD, yD] = (0, cD.useState)(""),
                              SD = uD.trim().toLowerCase(),
                              FD = SD ? aD.filter((DD => DD.name.toLowerCase().includes(SD))) : aD;
                            return (0, CD.jsxs)("div", {
                              className: "DocsGallery",
                              children: [aD.length > um && (0, CD.jsx)(Ic, {
                                className: "DocsGalleryFilter",
                                value: uD,
                                placeholder: `Filter ${aD.length} names\u2026`,
                                label: "Filter names",
                                onChange: yD,
                                count: SD ? {
                                  visible: FD.length,
                                  total: aD.length
                                } : null
                              }), (0, CD.jsx)("div", {
                                className: kD()("DocsGalleryGrid", `Kind-${ED}`, {
                                  Songs: mD
                                }),
                                children: FD.map((DD => {
                                  if ("sounds" === ED) return (0, CD.jsx)(Fm, {
                                    entry: DD,
                                    isSong: mD
                                  }, DD.anchor);
                                  if (ID && "particles" === ED && Hc(DD.name)) return (0, CD.jsxs)("button", {
                                    type: "button",
                                    id: DD.anchor,
                                    className: kD()("DocsTile Previewable", {
                                      Copied: sD === DD.name
                                    }),
                                    title: `Play "${DD.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      ID(DD.name), nD(DD.name)
                                    },
                                    children: [(0, CD.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, CD.jsx)(Cm, {
                                        kind: ED,
                                        entry: DD,
                                        assets: TD,
                                        renderedUrl: null
                                      }), (0, CD.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, CD.jsx)(jD, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, CD.jsx)("span", {
                                      className: "DocsTileName",
                                      children: sD === DD.name ? "Copied!" : DD.name
                                    })]
                                  }, DD.anchor);
                                  const aD = Sm(ED, DD);
                                  return (0, CD.jsxs)("button", {
                                    type: "button",
                                    id: DD.anchor,
                                    className: kD()("DocsTile", {
                                      Copied: sD === DD.name
                                    }),
                                    title: `Copy "${DD.name}"`,
                                    onClick: () => {
                                      nD(DD.name)
                                    },
                                    children: [(0, CD.jsx)("span", {
                                      className: kD()("DocsTilePreview", {
                                        Rendered: null !== aD
                                      }),
                                      children: (0, CD.jsx)(Cm, {
                                        kind: ED,
                                        entry: DD,
                                        assets: TD,
                                        renderedUrl: aD
                                      })
                                    }), (0, CD.jsx)("span", {
                                      className: "DocsTileName",
                                      children: sD === DD.name ? "Copied!" : DD.name
                                    })]
                                  }, DD.anchor)
                                }))
                              })]
                            })
                          }

                          function Vm(DD) {
                            let {
                              kind: ED,
                              content: aD,
                              blocks: cD
                            } = DD;
                            return (0, CD.jsx)(CD.Fragment, {
                              children: Pc(ED, aD, cD).map(((DD, aD) => "block" === DD.kind ? (0, CD.jsx)(cc, {
                                block: DD.block
                              }, aD) : (0, CD.jsx)(jm, {
                                kind: ED,
                                names: DD.names,
                                isSongs: DD.isSongs
                              }, aD)))
                            })
                          }
                          const em = [{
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

                          function bm(DD) {
                            let {
                              cards: ED = em,
                              label: aD = "Start here"
                            } = DD;
                            const mD = (0, cD.useContext)(ca);
                            return (0, CD.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": aD,
                              children: ED.map((DD => {
                                let {
                                  pageId: ED,
                                  countNoun: aD
                                } = DD;
                                const cD = NE(ED);
                                return (0, CD.jsxs)(TD.e, {
                                  to: rE(mD, cD),
                                  className: "DocsLandingCard",
                                  children: [(0, CD.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, CD.jsx)(jD, {
                                      name: cD.icon
                                    })
                                  }), (0, CD.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [cD.title, cD.badge && (0, CD.jsx)(wa, {
                                      label: cD.badge.label
                                    })]
                                  }), (0, CD.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: cD.summary
                                  }), aD && (0, CD.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [tE(cD).sections.length, " ", aD]
                                  })]
                                }, ED)
                              }))
                            })
                          }

                          function Wm(DD, ED, aD) {
                            const mD = (0, vD.o)(),
                              [kD, TD] = (0, cD.useState)(""),
                              [nD, sD] = (0, cD.useState)(null),
                              ID = (0, cD.useRef)(null);
                            return (0, cD.useEffect)((() => {
                              const cD = (0, rD.r)(mD.hash),
                                kD = DD.find((DD => ED(DD) === cD));
                              if (void 0 !== kD) ID.current = kD, TD(kD), null === aD || void 0 === aD || aD(), sD(kD);
                              else if (null !== ID.current) {
                                const DD = ID.current;
                                ID.current = null, TD((ED => ED === DD ? "" : ED)), sD(null)
                              }
                            }), [DD, ED, aD, mD.hash, mD.key]), (0, cD.useEffect)((() => {
                              var DD;
                              null !== nD && (null === (DD = document.getElementById(ED(nD))) || void 0 === DD || DD.scrollIntoView({
                                block: "center"
                              }))
                            }), [ED, nD]), {
                              filter: kD,
                              setFilter: TD,
                              targetName: nD
                            }
                          }
                          const wm = 240;

                          function Mm(DD) {
                            let {
                              faces: ED
                            } = DD;
                            return (0, CD.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, CD.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${ED.top}")`
                                }
                              }), (0, CD.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${ED.left}")`
                                }
                              }), (0, CD.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${ED.right}")`
                                }
                              })]
                            })
                          }

                          function Am(DD) {
                            let {
                              src: ED
                            } = DD;
                            const [aD, mD] = (0, cD.useState)(!1);
                            return aD ? null : (0, CD.jsx)("img", {
                              src: ED,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${ED}`), mD(!0)
                              }
                            })
                          }

                          function Pm(DD) {
                            let {
                              kind: ED
                            } = DD;
                            const aD = sc(ED),
                              mD = (0, sm.e)(),
                              [TD, vD] = (0, cD.useState)(null),
                              [nD, sD] = (0, cD.useState)(wm),
                              ID = (0, cD.useMemo)((() => aD.entries.map((DD => DD.name))), [aD]),
                              uD = (0, cD.useCallback)((DD => Mc(ED, DD)), [ED]),
                              yD = (0, cD.useCallback)((() => {
                                vD(null)
                              }), []),
                              {
                                filter: SD,
                                setFilter: FD,
                                targetName: VD
                              } = Wm(ID, uD, yD),
                              eD = SD.trim().toLowerCase(),
                              WD = aD.entries.filter((DD => (!eD || DD.name.toLowerCase().includes(eD)) && (!TD || DD.variants.includes(TD))));
                            return (0, CD.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [aD.notes.length > 0 && (0, CD.jsx)("div", {
                                className: "DocsProse",
                                children: aD.notes.map((DD => (0, CD.jsx)("p", {
                                  children: DD
                                }, DD)))
                              }), aD.legend.length > 0 && (0, CD.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, CD.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, CD.jsx)("thead", {
                                    children: (0, CD.jsxs)("tr", {
                                      children: [(0, CD.jsx)("th", {
                                        children: "Code"
                                      }), (0, CD.jsx)("th", {
                                        children: "Variant"
                                      }), (0, CD.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, CD.jsx)("tbody", {
                                    children: aD.legend.map((DD => (0, CD.jsxs)("tr", {
                                      children: [(0, CD.jsx)("td", {
                                        children: (0, CD.jsx)("button", {
                                          type: "button",
                                          className: kD()("DocsVariantChip", {
                                            Active: TD === DD.code
                                          }),
                                          "aria-pressed": TD === DD.code,
                                          title: `Show only ${ED} with ${DD.meaning} variants`,
                                          onClick: () => {
                                            vD(TD === DD.code ? null : DD.code)
                                          },
                                          children: DD.code
                                        })
                                      }), (0, CD.jsx)("td", {
                                        children: DD.meaning
                                      }), (0, CD.jsx)("td", {
                                        children: (0, CD.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: DD.usage
                                        })
                                      })]
                                    }, DD.code)))
                                  })]
                                })
                              }), aD.examples.length > 0 && (0, CD.jsx)(QD, {
                                lang: "text",
                                code: aD.examples.join("\n")
                              }), (0, CD.jsx)(Ic, {
                                className: "DocsFilterBar",
                                value: SD,
                                placeholder: `Search ${aD.entries.length} ${ED}\u2026`,
                                label: `Search ${ED}`,
                                onChange: DD => {
                                  FD(DD), sD(wm)
                                },
                                count: eD || TD ? {
                                  visible: WD.length,
                                  total: aD.entries.length
                                } : null,
                                children: TD && (0, CD.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    vD(null)
                                  },
                                  children: [TD, " ", (0, CD.jsx)(jD, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, CD.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: WD.slice(0, nD).map((DD => {
                                  const aD = "blocks" === ED ? null === mD || void 0 === mD ? void 0 : mD.getBlockFaces(DD.name) : null,
                                    cD = mD && !aD ? mD.getItemTextureUrl(DD.name) : null;
                                  return (0, CD.jsxs)("div", {
                                    id: Mc(ED, DD.name),
                                    className: kD()("DocsCatalogueTile", {
                                      Linked: DD.name === VD
                                    }),
                                    children: [(0, CD.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [aD && (0, CD.jsx)(Mm, {
                                        faces: aD
                                      }), cD && (0, CD.jsx)(Am, {
                                        src: cD
                                      })]
                                    }), (0, CD.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: DD.name
                                    }), DD.variants.length > 0 && (0, CD.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: DD.variants.map((DD => (0, CD.jsx)("span", {
                                        children: DD
                                      }, DD)))
                                    }), (0, CD.jsx)(bD, {
                                      text: DD.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, DD.name)
                                }))
                              }), WD.length > nD && (0, CD.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  sD(WD.length)
                                },
                                children: ["Show all ", WD.length]
                              }), 0 === WD.length && (0, CD.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", ED, " match."]
                              })]
                            })
                          }
                          var Nm = aD(2166),
                            Gm = aD(730);
                          const tm = .95 * Nm.c;

                          function Km(DD) {
                            return /^\s*```/.test(DD)
                          }

                          function Hm(DD, ED) {
                            const aD = [
                              []
                            ];
                            let cD = !1;
                            for (const mD of DD.split("\n")) !cD && ED(mD) && aD.at(-1).length > 0 && aD.push([]), Km(mD) && (cD = !cD), aD.at(-1).push(mD);
                            return aD.map((DD => DD.join("\n").trim())).filter(Boolean)
                          }

                          function Qm(DD, ED) {
                            const aD = `${"#".repeat(ED)} `,
                              cD = [];
                            let mD = !1;
                            for (const kD of DD.split("\n")) Km(kD) ? mD = !mD : !mD && kD.startsWith(aD) && cD.push(kD.slice(aD.length).trim());
                            return cD
                          }

                          function rm(DD) {
                            const ED = DD.markdown.replace(/^\s*# .*\n/, "").trim();
                            return DD.badge ? `${DD.badge.note}\n\n${ED}` : ED
                          }

                          function qm(DD) {
                            return DD.badge ? `${DD.title} (${DD.badge.label})` : DD.title
                          }
                          class Bm {
                            constructor(DD, ED) {
                              this.origin = ED, this.pages = void 0, this.partPaths = new Map;
                              const aD = DD.map((DD => {
                                const ED = ED => this.resolveLinks(DD, ED).length,
                                  aD = function(DD, ED) {
                                    const aD = DD.map((DD => ED(DD.markdown) + 2)),
                                      cD = aD.reduce(((DD, ED) => DD + ED), 0),
                                      mD = cD / Math.ceil(cD / tm),
                                      kD = [];
                                    let TD = 0;
                                    return DD.forEach(((DD, ED) => {
                                      const cD = aD[ED];
                                      (0 === kD.length || TD + cD > tm || TD + cD / 2 > mD) && (kD.push([]), TD = 0), kD.at(-1).push(DD), TD += cD
                                    })), kD
                                  }(function(DD, ED) {
                                    return Hm(DD, (DD => DD.startsWith("## "))).flatMap((DD => {
                                      var aD;
                                      const cD = null !== (aD = Qm(DD, 2)[0]) && void 0 !== aD ? aD : "";
                                      if (ED(DD) <= tm) return [{
                                        markdown: DD,
                                        section: cD
                                      }];
                                      let mD = !1,
                                        kD = "";
                                      return Hm(DD, (DD => {
                                        const ED = mD && "" !== DD.trim();
                                        return mD = "" === DD.trim(), ED
                                      })).map((DD => {
                                        var ED;
                                        const aD = Qm(DD, 3),
                                          mD = DD.startsWith("### ") ? aD[0] : kD;
                                        return kD = null !== (ED = aD.at(-1)) && void 0 !== ED ? ED : kD, {
                                          markdown: DD,
                                          section: cD || mD
                                        }
                                      }))
                                    }))
                                  }(rm(DD), ED), ED);
                                return {
                                  page: DD,
                                  groups: aD.length > 1 ? aD : []
                                }
                              }));
                              for (const {
                                  page: cD,
                                  groups: mD
                                }
                                of aD) mD.forEach(((DD, ED) => {
                                const aD = (0, Nm.w)(cD.slug, ED);
                                for (const mD of DD.flatMap((DD => [...Qm(DD.markdown, 2), ...Qm(DD.markdown, 3)]))) {
                                  const DD = `${cD.id}#${(0,rD.u)(mD)}`;
                                  this.partPaths.has(DD) || this.partPaths.set(DD, aD)
                                }
                              }));
                              this.pages = aD.map((DD => {
                                let {
                                  page: ED,
                                  groups: aD
                                } = DD;
                                return {
                                  page: ED,
                                  path: (0, Nm.t)(ED.slug),
                                  markdown: `# ${qm(ED)}\n\n${this.resolveLinks(ED,rm(ED))}\n`,
                                  parts: aD.map(((DD, cD) => this.renderPart(ED, DD, cD, aD.length)))
                                }
                              }))
                            }
                            url(DD) {
                              return `${this.origin}${DD}`
                            }
                            getPage(DD) {
                              return this.pages.find((ED => ED.page.id === DD))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((DD => (DD.parts.length > 0 ? DD.parts : [{
                                path: DD.path,
                                label: "",
                                markdown: DD.markdown
                              }]).filter((DD => DD.markdown.length > Nm.c))))
                            }
                            markdownUrl(DD, ED) {
                              const aD = ED && this.partPaths.get(`${DD.id}#${ED}`) || (0, Nm.t)(DD.slug);
                              return this.url(ED ? `${aD}#${ED}` : aD)
                            }
                            resolveLinks(DD, ED) {
                              return ED.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((ED, aD) => {
                                var cD;
                                if (aD.startsWith("/")) return `](${this.url(aD)})`;
                                const mD = null !== (cD = HE(aD)) && void 0 !== cD ? cD : this.samePageTarget(DD, aD);
                                return mD ? `](${this.markdownUrl(mD.page,mD.anchor)})` : ED
                              }))
                            }
                            samePageTarget(DD, ED) {
                              const aD = (0, rD.u)(ED.slice(1));
                              return KE(DD, aD) ? {
                                page: DD,
                                anchor: aD
                              } : null
                            }
                            renderPart(DD, ED, aD, cD) {
                              const mD = function(DD) {
                                  const ED = DD.map((DD => DD.section)).filter(Boolean);
                                  if (0 === ED.length) return "";
                                  const aD = ED[0],
                                    cD = ED.at(-1);
                                  return aD === cD ? aD : `${aD} to ${cD}`
                                }(ED),
                                kD = ED.map((DD => DD.markdown)).join("\n\n"),
                                TD = mD ? `It covers ${mD}. ` : "",
                                vD = `Part ${aD+1} of ${cD} of [${qm(DD)}](${this.url((0,Nm.t)(DD.slug))}). ${TD}[llms.txt](${this.url(Nm.f)}) lists every part.`;
                              return {
                                path: (0, Nm.w)(DD.slug, aD),
                                label: mD,
                                markdown: `# ${qm(DD)}, part ${aD+1} of ${cD}\n\n${vD}\n\n${this.resolveLinks(DD,kD)}\n`
                              }
                            }
                            llmsTxt(DD) {
                              const ED = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Jm(Nm.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const aD of PE) {
                                ED.push("", `## ${aD.title}`, "");
                                for (const DD of aD.pageIds) {
                                  const aD = this.getPage(DD),
                                    {
                                      page: cD,
                                      parts: mD
                                    } = aD,
                                    kD = `About ${Jm(aD.markdown.length)} tokens${mD.length>0?`, in ${mD.length} parts:`:"."}`;
                                  ED.push(`- [${qm(cD)}](${this.url(aD.path)}): ${cD.summary} ${kD}`), mD.forEach(((DD, aD) => {
                                    ED.push(`  - [Part ${aD+1}${DD.label?`: ${DD.label}`:""}](${this.url(DD.path)})`)
                                  }))
                                }
                              }
                              return ED.push("", "## Optional", "", `- [Every page in one file](${this.url(Nm.e)}): About ${Jm(DD.length)} tokens, for a model with a large context window.`, ""), ED.join("\n")
                            }
                            llmsFullTxt() {
                              return PE.flatMap((DD => DD.pageIds.map((DD => this.getPage(DD).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const DD = this.llmsFullTxt(),
                                ED = this.llmsTxt(DD),
                                aD = new Map([
                                  [Nm.o, ED],
                                  [Nm.f, ED],
                                  [Nm.e, DD]
                                ]);
                              for (const cD of this.pages) {
                                aD.set(cD.path, cD.markdown);
                                for (const DD of cD.parts) aD.set(DD.path, DD.markdown)
                              }
                              return aD
                            }
                          }

                          function Jm(DD) {
                            return `${Math.max(1,Math.round(DD/4e3))}K`
                          }
                          let Rm = null;

                          function Xm() {
                            return Rm ??= new Bm(AE, Gm.d), Rm
                          }
                          var om = aD(8605);
                          const Lm = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: om.g
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: TE,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${Nm.i} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function xm(DD, ED) {
                            const aD = new Set;
                            return PE.flatMap((cD => {
                              if (cD.section === DD) return [{
                                key: cD.title,
                                title: cD.title,
                                links: cD.pageIds.map((DD => ({
                                  pageId: DD
                                })))
                              }];
                              const mD = Lm[cD.section];
                              return aD.has(cD.section) || ED && !mD.inStudio ? [] : (aD.add(cD.section), [{
                                key: cD.section,
                                title: mD.groupTitle,
                                links: [{
                                  pageId: mD.landingPageId,
                                  label: mD.linkTitle
                                }]
                              }])
                            }))
                          }
                          const im = [om.e, om.k];

                          function zm(DD) {
                            return Xm().getPage(DD.id).parts.length > 0 ? `Read ${Nm.i}, then the parts of ${Lm[DD.section].promptOwner} ${DD.title} page it lists, so I can ask questions about it.` : `Read ${Gm.d}${(0,Nm.t)(DD.slug)} so I can ask questions about it. ${Lm[DD.section].promptIndex}`
                          }

                          function fm(DD) {
                            let {
                              page: ED
                            } = DD;
                            const [aD, cD] = eD();
                            return (0, CD.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, CD.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  cD(Xm().getPage(ED.id).markdown)
                                },
                                children: [(0, CD.jsx)(jD, {
                                  name: !1 === (null === aD || void 0 === aD ? void 0 : aD.failed) ? "check" : "copy"
                                }), (0, CD.jsx)("span", {
                                  children: aD ? aD.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), im.map((DD => (0, CD.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, om.c)(DD, zm(ED)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, CD.jsx)(jD, {
                                  name: "external-link"
                                }), (0, CD.jsxs)("span", {
                                  children: ["Open in ", DD.name]
                                })]
                              }, DD.name)))]
                            })
                          }
                          var lm = aD(8614);

                          function hm(DD) {
                            let {
                              label: ED,
                              min: aD,
                              max: cD,
                              step: mD,
                              low: kD,
                              high: TD,
                              onChange: vD
                            } = DD;
                            return (0, CD.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, CD.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, CD.jsx)("span", {
                                  children: ED
                                }), (0, CD.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: kD === TD ? kD : `${kD}\u2013${TD}`
                                })]
                              }), (0, CD.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, CD.jsx)("input", {
                                  type: "range",
                                  min: aD,
                                  max: cD,
                                  step: mD,
                                  value: Math.min(cD, kD),
                                  "aria-label": `Minimum ${ED.toLowerCase()}`,
                                  onChange: DD => {
                                    const ED = Number(DD.target.value);
                                    vD(ED, Math.max(ED, TD))
                                  }
                                }), (0, CD.jsx)("input", {
                                  type: "range",
                                  min: aD,
                                  max: cD,
                                  step: mD,
                                  value: Math.min(cD, TD),
                                  "aria-label": `Maximum ${ED.toLowerCase()}`,
                                  onChange: DD => {
                                    const ED = Number(DD.target.value);
                                    vD(Math.min(ED, kD), ED)
                                  }
                                })]
                              })]
                            })
                          }

                          function Ym(DD) {
                            let {
                              label: ED,
                              min: aD,
                              max: cD,
                              step: mD,
                              value: kD,
                              onChange: TD,
                              format: vD = String
                            } = DD;
                            return (0, CD.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, CD.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, CD.jsx)("span", {
                                  children: ED
                                }), (0, CD.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: vD(kD)
                                })]
                              }), (0, CD.jsx)("input", {
                                type: "range",
                                min: aD,
                                max: cD,
                                step: mD,
                                value: Math.min(cD, Math.max(aD, kD)),
                                "aria-label": ED,
                                onChange: DD => {
                                  TD(Number(DD.target.value))
                                }
                              })]
                            })
                          }

                          function Um(DD) {
                            let {
                              opts: ED,
                              onChange: aD
                            } = DD;
                            const cD = ED.colorGradients;
                            if (!Bc(cD)) return (0, CD.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, CD.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, CD.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, CD.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: cD.map(((DD, ED) => (0, CD.jsx)("input", {
                                  type: "color",
                                  value: (0, lm.e)(DD.color),
                                  "aria-label": `Colour ${ED+1}`,
                                  onChange: DD => {
                                    const mD = [...cD];
                                    mD[ED] = {
                                      color: (0, lm.d)(DD.target.value)
                                    }, aD(mD)
                                  }
                                }, ED)))
                              })]
                            });
                            const mD = (DD, ED) => {
                              const mD = [...cD];
                              mD[DD] = ED, aD(mD)
                            };
                            return (0, CD.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, CD.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, CD.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, CD.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), cD.map(((DD, ED) => {
                                var aD;
                                const cD = null !== (aD = DD.maxColor) && void 0 !== aD ? aD : DD.minColor;
                                return (0, CD.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, CD.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * DD.timeFraction), "%"]
                                  }), (0, CD.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,lm.e)(DD.minColor)}, ${(0,lm.e)(cD)})`
                                    }
                                  }), (0, CD.jsx)("input", {
                                    type: "color",
                                    value: (0, lm.e)(DD.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*DD.timeFraction)}%`,
                                    onChange: aD => {
                                      mD(ED, {
                                        ...DD,
                                        minColor: [...(0, lm.d)(aD.target.value), DD.minColor[3]]
                                      })
                                    }
                                  }), (0, CD.jsx)("input", {
                                    type: "color",
                                    value: (0, lm.e)(cD),
                                    "aria-label": `Maximum colour at ${Math.round(100*DD.timeFraction)}%`,
                                    onChange: aD => {
                                      mD(ED, {
                                        ...DD,
                                        maxColor: [...(0, lm.d)(aD.target.value), cD[3]]
                                      })
                                    }
                                  })]
                                }, ED)
                              }))]
                            })
                          }
                          const pm = [-.5, -.5, -.5],
                            gm = [.5, .5, .5],
                            Zm = [0, 1, 2, 3, 4, 5, 6, 7].map((DD => [1 & DD ? gm[0] : pm[0], 2 & DD ? gm[1] : pm[1], 4 & DD ? gm[2] : pm[2]]));class Om {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(DD, ED, aD, cD) {
                              const mD = Math.round(31 * ED),
                                kD = Math.round(31 * aD),
                                TD = Math.round(31 * cD),
                                vD = `${mD}|${kD}|${TD}`;
                              let nD = this.tints.get(DD);
                              (!nD || nD.size > 2e3) && (nD = new Map, this.tints.set(DD, nD));
                              let sD = nD.get(vD);
                              if (sD) return sD;
                              sD = document.createElement("canvas"), sD.width = DD.naturalWidth || 16, sD.height = DD.naturalHeight || 16;
                              const ID = sD.getContext("2d");
                              return ID ? (ID.imageSmoothingEnabled = !1, ID.drawImage(DD, 0, 0, sD.width, sD.height), ID.globalCompositeOperation = "multiply", ID.fillStyle = `rgb(${mD/31*255}, ${kD/31*255}, ${TD/31*255})`, ID.fillRect(0, 0, sD.width, sD.height), ID.globalCompositeOperation = "destination-in", ID.drawImage(DD, 0, 0, sD.width, sD.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), nD.set(vD, sD), sD
                            }
                          }

                          function dm(DD) {
                            let {
                              opts: ED,
                              textureUrl: aD,
                              burst: mD,
                              paused: kD
                            } = DD;
                            const TD = (0, cD.useRef)(null),
                              vD = (0, cD.useRef)(ED);
                            vD.current = ED;
                            const nD = (0, cD.useRef)(kD);
                            nD.current = kD;
                            const sD = (0, cD.useRef)(null),
                              ID = (0, cD.useRef)(null),
                              uD = (0, cD.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(DD) {
                                let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const aD = [-.5, -.5, -.5],
                                  cD = [.5, .5, .5];
                                let mD = .5;
                                for (let kD = 0; kD < 40; kD++) {
                                  const kD = Rc(DD, aD, cD, ED),
                                    TD = Math.max(kD.life / 30, .001);
                                  for (; Lc(kD, DD.gravity, TD);) mD = Math.max(mD, Math.hypot(kD.pos[0], kD.pos[1], kD.pos[2]) + kD.size / 2)
                                }
                                return mD
                              }(ED)))), [ED]),
                              yD = (0, cD.useRef)(uD);
                            return yD.current = uD, (0, cD.useEffect)((() => {
                              if (sD.current = null, !aD) return;
                              const DD = new Image;
                              let ED = !1;
                              return DD.onload = () => {
                                ED || (sD.current = DD)
                              }, DD.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${aD}`)
                              }, DD.src = aD, () => {
                                ED = !0
                              }
                            }), [aD]), (0, cD.useEffect)((() => {
                              var DD;
                              null === (DD = ID.current) || void 0 === DD || DD.call(ID)
                            }), [ED, mD]), (0, cD.useEffect)((() => {
                              const DD = TD.current,
                                ED = null === DD || void 0 === DD ? void 0 : DD.getContext("2d");
                              if (!DD || !ED) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const aD = new Om;
                              let cD = [],
                                mD = 0,
                                kD = -.7,
                                uD = yD.current,
                                SD = performance.now(),
                                CD = 0,
                                FD = !0,
                                jD = null;
                              const VD = () => {
                                const DD = vD.current,
                                  ED = Math.min(400, Math.max(0, Math.ceil(DD.manualEmitCount)));
                                cD = [];
                                for (let aD = 0; aD < ED; aD++) cD.push(Rc(DD, pm, gm, Math.random));
                                mD = 0
                              };
                              ID.current = VD, VD();
                              const eD = TD => {
                                CD = requestAnimationFrame(eD);
                                const ID = Math.min(.05, (TD - SD) / 1e3);
                                if (SD = TD, !FD) return;
                                const bD = window.devicePixelRatio || 1,
                                  WD = Math.round(DD.clientWidth * bD),
                                  wD = Math.round(DD.clientHeight * bD);
                                if (0 === WD || 0 === wD) return;
                                DD.width === WD && DD.height === wD || (DD.width = WD, DD.height = wD);
                                const MD = vD.current;
                                null === jD && (kD += .18 * ID), uD += (yD.current - uD) * Math.min(1, 4 * ID);
                                const AD = .6 * ID;
                                cD = cD.filter((DD => Lc(DD, MD.gravity, AD))), 0 !== cD.length || nD.current || (mD += ID, mD > .6 && VD());
                                const PD = function(DD, ED, aD, cD) {
                                  const mD = 3.2 * cD,
                                    kD = .44 * Math.min(DD, ED) * mD / cD,
                                    TD = Math.cos(aD),
                                    vD = Math.sin(aD),
                                    nD = Math.cos(.42),
                                    sD = Math.sin(.42);
                                  return (aD, cD, ID) => {
                                    const uD = aD * vD + ID * TD,
                                      yD = mD - (cD * sD + uD * nD);
                                    if (yD < .05) return null;
                                    const SD = kD / yD;
                                    return {
                                      x: DD / 2 + (aD * TD - ID * vD) * SD,
                                      y: ED / 2 - (cD * nD - uD * sD) * SD,
                                      scale: SD,
                                      depth: yD
                                    }
                                  }
                                }(WD, wD, kD, uD);
                                ! function(DD, ED, aD, cD, mD) {
                                  const kD = DD.createLinearGradient(0, 0, 0, aD);
                                  kD.addColorStop(0, "#23262d"), kD.addColorStop(1, "#16181c"), DD.globalCompositeOperation = "source-over", DD.globalAlpha = 1, DD.fillStyle = kD, DD.fillRect(0, 0, ED, aD);
                                  const TD = (ED, aD) => {
                                      const mD = cD(ED[0], ED[1], ED[2]),
                                        kD = cD(aD[0], aD[1], aD[2]);
                                      mD && kD && (DD.beginPath(), DD.moveTo(mD.x, mD.y), DD.lineTo(kD.x, kD.y), DD.stroke())
                                    },
                                    vD = Math.ceil(mD) + 1,
                                    nD = pm[1];
                                  DD.lineWidth = 1, DD.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let sD = -vD; sD <= vD; sD++) TD([sD + .5, nD, .5 - vD], [sD + .5, nD, vD + .5]), TD([.5 - vD, nD, sD + .5], [vD + .5, nD, sD + .5]);
                                  DD.strokeStyle = "rgba(255, 255, 255, 0.28)", DD.setLineDash([4, 4]);
                                  for (const sD of Zm)
                                    for (const DD of Zm) {
                                      const ED = [0, 1, 2].filter((ED => sD[ED] !== DD[ED]));
                                      1 === ED.length && sD[ED[0]] < DD[ED[0]] && TD(sD, DD)
                                    }
                                  DD.setLineDash([])
                                }(ED, WD, wD, PD, uD);
                                const ND = sD.current,
                                  GD = cD.map((DD => ({
                                    particle: DD,
                                    at: PD(DD.pos[0], DD.pos[1], DD.pos[2])
                                  }))).filter((DD => null !== DD.at)).sort(((DD, ED) => ED.at.depth - DD.at.depth));
                                ED.imageSmoothingEnabled = !1;
                                for (const DD of function(DD) {
                                    switch (DD) {
                                      case Kc.d.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case Kc.d.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case Kc.d.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case Kc.d.MultiplyAdd:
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
                                  }(MD.blendMode)) {
                                  ED.globalCompositeOperation = DD.operation;
                                  for (const {
                                      particle: cD,
                                      at: mD
                                    }
                                    of GD) {
                                    const [kD, TD, vD, nD] = oc(cD), sD = Math.max(1, cD.size * mD.scale);
                                    ED.globalAlpha = DD.usesAlpha ? Math.min(1, Math.max(0, nD)) : 1, ND ? ED.drawImage(aD.get(ND, kD, TD, vD), mD.x - sD / 2, mD.y - sD / 2, sD, sD) : (ED.fillStyle = `rgb(${255*kD}, ${255*TD}, ${255*vD})`, ED.fillRect(mD.x - sD / 2, mD.y - sD / 2, sD, sD))
                                  }
                                }
                                ED.globalCompositeOperation = "source-over", ED.globalAlpha = 1
                              };
                              CD = requestAnimationFrame(eD);
                              const bD = new IntersectionObserver((DD => {
                                let [ED] = DD;
                                FD = ED.isIntersecting
                              }));
                              bD.observe(DD);
                              const WD = ED => {
                                  jD = ED.clientX, DD.setPointerCapture(ED.pointerId)
                                },
                                wD = DD => {
                                  null !== jD && (kD += .01 * (DD.clientX - jD), jD = DD.clientX)
                                },
                                MD = () => {
                                  jD = null
                                };
                              return DD.addEventListener("pointerdown", WD), DD.addEventListener("pointermove", wD), DD.addEventListener("pointerup", MD), DD.addEventListener("pointercancel", MD), () => {
                                cancelAnimationFrame(CD), bD.disconnect(), ID.current = null, DD.removeEventListener("pointerdown", WD), DD.removeEventListener("pointermove", wD), DD.removeEventListener("pointerup", MD), DD.removeEventListener("pointercancel", MD)
                              }
                            }), []), (0, CD.jsx)("canvas", {
                              ref: TD,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${ED.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const Dk = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Ek = [{
                              mode: Kc.d.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: Kc.d.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: Kc.d.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: Kc.d.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: Kc.d.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            ak = (0, cD.forwardRef)((function(DD, ED) {
                              var aD, mD;
                              let {
                                textures: TD
                              } = DD;
                              const vD = (0, sm.e)(),
                                nD = (0, cD.useRef)(null),
                                [sD, ID] = (0, cD.useState)(Qc),
                                [uD, yD] = (0, cD.useState)("example"),
                                [SD, FD] = (0, cD.useState)(0),
                                [VD, eD] = (0, cD.useState)(!1),
                                WD = DD => {
                                  const ED = "example" === DD ? Qc : Hc(DD);
                                  ED && (ID(ED), yD(DD))
                                };
                              (0, cD.useImperativeHandle)(ED, (() => ({
                                preview: DD => {
                                  var ED;
                                  WD(DD), null === (ED = nD.current) || void 0 === ED || ED.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const wD = DD => {
                                  ID({
                                    ...sD,
                                    ...DD
                                  }), yD(null)
                                },
                                MD = function(DD, ED) {
                                  if (null !== ED) return `${fc}    presetId: "${ED}",\n${lc}\n})`;
                                  const aD = DD.velocityGradients.map((DD => `        {\n            timeFraction: ${xc(DD.timeFraction)},\n            factor: ${xc(DD.factor)},\n            factor2: ${xc(DD.factor2)},\n        },`)),
                                    cD = [`    dir1: ${ic(DD.dir1)},`, `    dir2: ${ic(DD.dir2)},`, lc, `    texture: "${DD.texture}",`, `    minLifeTime: ${xc(DD.minLifeTime)},`, `    maxLifeTime: ${xc(DD.maxLifeTime)},`, `    minEmitPower: ${xc(DD.minEmitPower)},`, `    maxEmitPower: ${xc(DD.maxEmitPower)},`, `    minSize: ${xc(DD.minSize)},`, `    maxSize: ${xc(DD.maxSize)},`, `    manualEmitCount: ${xc(DD.manualEmitCount)},`, `    gravity: ${ic(DD.gravity)},`, `    colorGradients: ${zc(DD.colorGradients,"    ")},`, `    velocityGradients: ${aD.length>0?`[\n${aD.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${xc(DD.blendMode)},`];
                                  return void 0 !== DD.hideDist && cD.push(`    hideDist: ${xc(DD.hideDist)},`), `${fc}${cD.join("\n")}\n})`
                                }(sD, null === uD || "example" === uD ? null : uD),
                                AD = TD.includes(sD.texture) ? TD : [...TD, sD.texture];
                              return (0, CD.jsxs)("section", {
                                ref: nD,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, CD.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, CD.jsxs)("div", {
                                    children: [(0, CD.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, CD.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, CD.jsx)(bD, {
                                    text: MD,
                                    label: "Copy code"
                                  })]
                                }), (0, CD.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, CD.jsx)("button", {
                                    type: "button",
                                    className: kD()("DocsVariantChip", {
                                      Active: "example" === uD
                                    }),
                                    onClick: () => {
                                      WD("example")
                                    },
                                    children: "Example"
                                  }), Dk.filter((DD => null !== Hc(DD))).map((DD => (0, CD.jsx)("button", {
                                    type: "button",
                                    className: kD()("DocsVariantChip", {
                                      Active: uD === DD
                                    }),
                                    onClick: () => {
                                      WD(DD)
                                    },
                                    children: DD
                                  }, DD))), (0, CD.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== uD && void 0 !== uD ? uD : "custom",
                                    "aria-label": "Preset",
                                    onChange: DD => {
                                      WD(DD.target.value)
                                    },
                                    children: [(0, CD.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === uD && (0, CD.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), tc.b.map((DD => (0, CD.jsx)("option", {
                                      value: DD,
                                      children: DD
                                    }, DD)))]
                                  })]
                                }), (0, CD.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, CD.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, CD.jsx)(dm, {
                                      opts: sD,
                                      textureUrl: null !== (aD = null === vD || void 0 === vD ? void 0 : vD.getParticleTextureUrl(sD.texture)) && void 0 !== aD ? aD : null,
                                      burst: SD,
                                      paused: VD
                                    }), (0, CD.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, CD.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          FD(SD + 1)
                                        },
                                        children: [(0, CD.jsx)(jD, {
                                          name: "replay"
                                        }), (0, CD.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, CD.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": VD,
                                        onClick: () => {
                                          eD(!VD)
                                        },
                                        children: [(0, CD.jsx)(jD, {
                                          name: VD ? "play" : "pause"
                                        }), (0, CD.jsx)("span", {
                                          children: VD ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, CD.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, CD.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, CD.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, CD.jsx)("span", {
                                          children: "Texture"
                                        }), (0, CD.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: sD.texture
                                        })]
                                      }), (0, CD.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: AD.map((DD => {
                                          var ED;
                                          const aD = null !== (ED = null === vD || void 0 === vD ? void 0 : vD.getParticleTextureUrl(DD)) && void 0 !== ED ? ED : null;
                                          return (0, CD.jsx)("button", {
                                            type: "button",
                                            className: kD()("DocsParticleTexture", {
                                              Active: sD.texture === DD
                                            }),
                                            title: DD,
                                            "aria-label": DD,
                                            "aria-pressed": sD.texture === DD,
                                            onClick: () => {
                                              wD({
                                                texture: DD
                                              })
                                            },
                                            children: aD ? (0, CD.jsx)("img", {
                                              src: aD,
                                              alt: ""
                                            }) : (0, CD.jsx)(jD, {
                                              name: "image"
                                            })
                                          }, DD)
                                        }))
                                      })]
                                    }), (0, CD.jsx)(Ym, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: sD.manualEmitCount,
                                      onChange: DD => {
                                        wD({
                                          manualEmitCount: DD
                                        })
                                      }
                                    }), (0, CD.jsx)(hm, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: sD.minLifeTime,
                                      high: sD.maxLifeTime,
                                      onChange: (DD, ED) => {
                                        wD({
                                          minLifeTime: DD,
                                          maxLifeTime: ED
                                        })
                                      }
                                    }), (0, CD.jsx)(hm, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: sD.minEmitPower,
                                      high: sD.maxEmitPower,
                                      onChange: (DD, ED) => {
                                        wD({
                                          minEmitPower: DD,
                                          maxEmitPower: ED
                                        })
                                      }
                                    }), (0, CD.jsx)(hm, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: sD.minSize,
                                      high: sD.maxSize,
                                      onChange: (DD, ED) => {
                                        wD({
                                          minSize: DD,
                                          maxSize: ED
                                        })
                                      }
                                    }), (0, CD.jsx)(Ym, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (mD = sD.gravity[1]) && void 0 !== mD ? mD : 0,
                                      onChange: DD => {
                                        var ED, aD;
                                        wD({
                                          gravity: [null !== (ED = sD.gravity[0]) && void 0 !== ED ? ED : 0, DD, null !== (aD = sD.gravity[2]) && void 0 !== aD ? aD : 0]
                                        })
                                      }
                                    }), (0, CD.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, CD.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, CD.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, CD.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: sD.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: DD => {
                                          wD({
                                            blendMode: Number(DD.target.value)
                                          })
                                        },
                                        children: Ek.map((DD => {
                                          let {
                                            mode: ED,
                                            label: aD
                                          } = DD;
                                          return (0, CD.jsx)("option", {
                                            value: ED,
                                            children: aD
                                          }, ED)
                                        }))
                                      })]
                                    }), (0, CD.jsx)(Um, {
                                      opts: sD,
                                      onChange: DD => {
                                        wD({
                                          colorGradients: DD
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, CD.jsx)(QD, {
                                  code: MD,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var ck = aD(8619),
                            mk = aD(2729);

                          function kk(DD, ED) {
                            return DD ? ck.e.includes(ED) ? DD.getIngameIconUrl(ED) : DD.getItemIconUrl(ED) : null
                          }

                          function Tk(DD) {
                            var ED, aD, cD;
                            let {
                              part: mD,
                              assets: TD
                            } = DD;
                            const vD = kk(TD, mD.icon),
                              nD = null !== (ED = null === (aD = mD.style) || void 0 === aD ? void 0 : aD.fontSize) && void 0 !== ED ? ED : "1.8em",
                              sD = (0, ta.rc)(mD.style);
                            return (0, CD.jsxs)("span", {
                              className: kD()("DocsBloxdTextIcon", {
                                Missing: !vD
                              }),
                              style: {
                                width: nD,
                                height: nD,
                                opacity: null === (cD = mD.style) || void 0 === cD ? void 0 : cD.opacity
                              },
                              title: vD ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [vD && sD && (0, CD.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: sD,
                                  maskImage: `url("${vD}")`,
                                  WebkitMaskImage: `url("${vD}")`
                                }
                              }), vD ? (0, CD.jsx)("img", {
                                src: vD,
                                alt: "",
                                className: kD()({
                                  Tinted: sD
                                })
                              }) : (0, CD.jsx)(jD, {
                                name: "image"
                              })]
                            })
                          }

                          function vk(DD) {
                            let {
                              parts: ED,
                              className: aD
                            } = DD;
                            const cD = (0, sm.e)(),
                              mD = [];
                            let TD = [];
                            const vD = DD => {
                              TD.length > 0 && (mD.push((0, CD.jsx)(mk.c, {
                                text: TD
                              }, `run-${DD}`)), TD = [])
                            };
                            return ED.forEach(((DD, ED) => {
                              "icon" !== qa(DD) || Ha(DD.icon) ? TD.push(DD) : (vD(ED), mD.push((0, CD.jsx)(Tk, {
                                part: DD,
                                assets: cD
                              }, `icon-${ED}`)))
                            })), vD(ED.length), (0, CD.jsx)("div", {
                              className: kD()("DocsStyledTextPreview", aD),
                              children: mD
                            })
                          }
                          var nk = aD(1618);
                          const sk = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Ik = null;

                          function uk(DD) {
                            if (Ik ??= document.createElement("canvas").getContext("2d"), !Ik) return "#000000";
                            Ik.fillStyle = "#000000", Ik.fillStyle = DD;
                            const ED = Ik.fillStyle;
                            return ED.startsWith("#") ? ED : "#000000"
                          }

                          function yk(DD) {
                            let {
                              value: ED,
                              label: aD,
                              onChange: cD
                            } = DD;
                            return (0, CD.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, CD.jsx)("input", {
                                type: "color",
                                value: uk(ED),
                                "aria-label": `${aD} picker`,
                                onChange: DD => {
                                  cD(DD.target.value)
                                }
                              }), (0, CD.jsx)("input", {
                                type: "text",
                                value: ED,
                                placeholder: "#ffb914 or gold",
                                "aria-label": aD,
                                spellCheck: !1,
                                onChange: DD => {
                                  cD(DD.target.value)
                                }
                              })]
                            })
                          }

                          function Sk(DD) {
                            let {
                              value: ED,
                              fontAwesomeIcons: aD,
                              onChange: mD
                            } = DD;
                            const TD = (0, sm.e)(),
                              [vD, nD] = (0, cD.useState)(Ha(ED) ? "fontAwesome" : "bloxd"),
                              [sD, ID] = (0, cD.useState)(""),
                              uD = sD.trim().toLowerCase(),
                              yD = "bloxd" === vD ? ck.e : aD,
                              SD = uD ? yD.filter((DD => DD.toLowerCase().includes(uD))) : yD;
                            return (0, CD.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, CD.jsx)("input", {
                                type: "text",
                                value: ED,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: DD => {
                                  mD(DD.target.value)
                                }
                              }), (0, CD.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, CD.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((DD => (0, CD.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": vD === DD,
                                    className: kD()("DocsVariantChip", {
                                      Active: vD === DD
                                    }),
                                    onClick: () => {
                                      nD(DD)
                                    },
                                    children: "bloxd" === DD ? `Bloxd icons (${ck.e.length})` : `Font Awesome (${aD.length})`
                                  }, DD))), (0, CD.jsx)("input", {
                                    type: "search",
                                    value: sD,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: DD => {
                                      ID(DD.target.value)
                                    }
                                  })
                                ]
                              }), (0, CD.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [SD.map((DD => {
                                  const aD = "bloxd" === vD ? kk(TD, DD) : null;
                                  return (0, CD.jsx)("button", {
                                    type: "button",
                                    title: DD,
                                    "aria-label": DD,
                                    "aria-pressed": DD === ED,
                                    className: kD()("DocsIconPickerOption", {
                                      Active: DD === ED
                                    }),
                                    onClick: () => {
                                      mD(DD)
                                    },
                                    children: "fontAwesome" === vD ? (0, CD.jsx)(uc.e, {
                                      name: DD
                                    }) : aD ? (0, CD.jsx)("img", {
                                      src: aD,
                                      alt: ""
                                    }) : (0, CD.jsx)(jD, {
                                      name: "image"
                                    })
                                  }, DD)
                                })), 0 === SD.length && (0, CD.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", sD, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function Ck(DD) {
                            let {
                              property: ED,
                              value: aD,
                              fontAwesomeIcons: cD,
                              onChange: mD
                            } = DD;
                            const {
                              field: kD,
                              label: TD
                            } = ED, vD = DD => "" !== DD || ED.isRequired ? DD : void 0;
                            switch (kD.kind) {
                              case "text":
                                return kD.multiline ? (0, CD.jsx)("textarea", {
                                  value: String(null !== aD && void 0 !== aD ? aD : ""),
                                  rows: 2,
                                  "aria-label": TD,
                                  onChange: DD => {
                                    mD(DD.target.value)
                                  }
                                }) : (0, CD.jsx)("input", {
                                  type: "text",
                                  value: String(null !== aD && void 0 !== aD ? aD : ""),
                                  "aria-label": TD,
                                  onChange: DD => {
                                    mD(vD(DD.target.value))
                                  }
                                });
                              case "size":
                                return (0, CD.jsx)("input", {
                                  type: "text",
                                  value: String(null !== aD && void 0 !== aD ? aD : ""),
                                  placeholder: ED.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": TD,
                                  spellCheck: !1,
                                  onChange: DD => {
                                    mD(vD(DD.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, CD.jsx)(yk, {
                                  value: String(null !== aD && void 0 !== aD ? aD : ""),
                                  label: TD,
                                  onChange: DD => {
                                    mD(vD(DD))
                                  }
                                });
                              case "colours": {
                                const DD = Array.isArray(aD) ? aD : [],
                                  ED = DD => {
                                    mD(DD.length > 0 ? DD : void 0)
                                  };
                                return (0, CD.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [DD.map(((aD, cD) => (0, CD.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, CD.jsx)(yk, {
                                      value: aD,
                                      label: `${TD} ${cD+1}`,
                                      onChange: aD => {
                                        ED(DD.map(((DD, ED) => ED === cD ? aD : DD)))
                                      }
                                    }), (0, CD.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${cD+1}`,
                                      onClick: () => {
                                        ED(DD.filter(((DD, ED) => ED !== cD)))
                                      },
                                      children: (0, CD.jsx)(jD, {
                                        name: "cross"
                                      })
                                    })]
                                  }, cD))), (0, CD.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var aD;
                                      ED([...DD, null !== (aD = DD.at(-1)) && void 0 !== aD ? aD : "#ffffff"])
                                    },
                                    children: [(0, CD.jsx)(jD, {
                                      name: "plus"
                                    }), 0 === DD.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var nD;
                                const DD = "number" === typeof aD ? aD : Number(null !== (nD = ED.defaultText) && void 0 !== nD ? nD : 0);
                                return (0, CD.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, CD.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: DD,
                                    "aria-label": TD,
                                    onChange: DD => {
                                      mD(Number(DD.target.value))
                                    }
                                  }), (0, CD.jsx)("output", {
                                    children: DD.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, CD.jsxs)("select", {
                                  value: String(null !== aD && void 0 !== aD ? aD : ""),
                                  "aria-label": TD,
                                  onChange: DD => {
                                    mD(vD(DD.target.value))
                                  },
                                  children: [!ED.isRequired && (0, CD.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", ED.defaultText, ")"]
                                  }), kD.options.map((DD => (0, CD.jsx)("option", {
                                    value: DD,
                                    children: DD
                                  }, DD)))]
                                });
                              case "icon":
                                return (0, CD.jsx)(Sk, {
                                  value: String(null !== aD && void 0 !== aD ? aD : ""),
                                  fontAwesomeIcons: cD,
                                  onChange: mD
                                })
                            }
                          }

                          function Fk(DD) {
                            let ED;
                            try {
                              ED = JSON.parse(DD)
                            } catch (aD) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${aD.message}`
                              }
                            }
                            return Ya(ED) ? {
                              part: ED,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function jk(DD) {
                            let {
                              parts: ED,
                              index: aD,
                              fontAwesomeIcons: mD,
                              onChange: kD,
                              RH: TD,
                              onClose: vD
                            } = DD;
                            const nD = (0, cD.useContext)(ka),
                              ID = (0, cD.useRef)(null),
                              uD = ED[aD],
                              yD = qa(uD),
                              [SD, FD] = (0, cD.useState)((() => JSON.stringify(uD, null, 2))),
                              VD = (0, cD.useMemo)((() => "other" === yD ? Fk(SD).error : null), [yD, SD]);
                            (0, cD.useEffect)((() => {
                              var DD;
                              null === (DD = ID.current) || void 0 === DD || DD.focus()
                            }), []);
                            const eD = (0, CD.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: DD => {
                                DD.target === DD.currentTarget && vD()
                              },
                              children: (0, CD.jsxs)("div", {
                                ref: ID,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${aD+1}: ${Qa[yD]}`,
                                tabIndex: -1,
                                onKeyDown: DD => {
                                  (0, nk.c)(DD.nativeEvent) || ("Escape" === DD.key ? (DD.stopPropagation(), vD()) : "Tab" === DD.key && ID.current && function(DD, ED) {
                                    const aD = Array.from(DD.querySelectorAll(Ea.d)),
                                      cD = aD[0],
                                      mD = aD.at(-1);
                                    if (!cD || !mD) return;
                                    const kD = document.activeElement;
                                    !ED.shiftKey || kD !== cD && kD !== DD ? ED.shiftKey || kD !== mD || (ED.preventDefault(), cD.focus()) : (ED.preventDefault(), mD.focus())
                                  }(ID.current, DD))
                                },
                                children: [(0, CD.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, CD.jsxs)("div", {
                                    children: [(0, CD.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", aD + 1]
                                    }), (0, CD.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Qa[yD]
                                    })]
                                  }), (0, CD.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: vD,
                                    children: (0, CD.jsx)(jD, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, CD.jsx)(vk, {
                                  parts: ED,
                                  className: "DocsTextDialogPreview"
                                }), (0, CD.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === yD ? (0, CD.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, CD.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, CD.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: SD,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: DD => {
                                        FD(DD.target.value);
                                        const ED = Fk(DD.target.value);
                                        null !== ED.part && kD(ED.part)
                                      }
                                    }), VD && (0, CD.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: VD
                                    })]
                                  }) : Ja[yD].map((DD => {
                                    const ED = Xa(uD, DD.path),
                                      aD = DD.isRequired ? JSON.stringify(La(uD, DD.path)) === JSON.stringify(uD) : void 0 === ED;
                                    return (0, CD.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, CD.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, CD.jsx)("span", {
                                          children: DD.label
                                        }), (0, CD.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: aD,
                                          "aria-label": `Reset ${DD.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            kD(La(uD, DD.path))
                                          },
                                          children: [(0, CD.jsx)(jD, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, CD.jsx)(Ck, {
                                        property: DD,
                                        value: ED,
                                        fontAwesomeIcons: mD,
                                        onChange: ED => {
                                          kD(oa(uD, DD.path, ED))
                                        }
                                      }), !DD.isRequired && (0, CD.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", DD.defaultText]
                                      })]
                                    }, DD.path.join("."))
                                  }))
                                }), (0, CD.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, CD.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: TD,
                                    children: [(0, CD.jsx)(jD, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, CD.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: vD,
                                    children: "Done"
                                  })]
                                }), (0, CD.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: sk.map((DD => (0, CD.jsx)("option", {
                                    value: DD
                                  }, DD)))
                                })]
                              })
                            });
                            return nD ? (0, sD.createPortal)(eD, nD) : eD
                          }
                          const Vk = [{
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
                            ek = Object.keys(ra);

                          function bk(DD) {
                            let {
                              fontAwesomeIcons: ED
                            } = DD;
                            const [aD, mD] = (0, cD.useState)(Vk[0].parts), [TD, vD] = (0, cD.useState)((() => fa(Vk[0].parts))), [nD, sD] = (0, cD.useState)(null), [ID, uD] = (0, cD.useState)(!1), [yD, SD] = (0, cD.useState)(null), [FD, VD] = (0, cD.useState)(!1), [eD, bD] = (0, cD.useState)(null), WD = (0, cD.useRef)(null), wD = fa(aD);
                            (0, cD.useLayoutEffect)((() => {
                              var DD;
                              if (!eD) return;
                              const ED = DD => {
                                  var ED;
                                  return null === (ED = WD.current) || void 0 === ED ? void 0 : ED.querySelector(`[data-focus-key="${DD}"]`)
                                },
                                aD = ED(eD.key);
                              null === (DD = aD && !aD.disabled ? aD : ED(eD.fallback)) || void 0 === DD || DD.focus(), bD(null)
                            }), [eD]);
                            const MD = DD => {
                                mD(DD), vD(fa(DD)), sD(null)
                              },
                              AD = DD => {
                                MD(aD.filter(((ED, aD) => aD !== DD))), bD({
                                  key: `edit-${Math.min(DD,aD.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              PD = (DD, ED) => {
                                const cD = [...aD],
                                  [mD] = cD.splice(DD, 1);
                                cD.splice(DD + ED, 0, mD), MD(cD);
                                bD({
                                  key: `${ED<0?"up":"down"}-${DD+ED}`,
                                  fallback: `edit-${DD+ED}`
                                })
                              };
                            return (0, CD.jsxs)("section", {
                              ref: WD,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, CD.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, CD.jsxs)("div", {
                                  children: [(0, CD.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, CD.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, CD.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Vk.map((DD => (0, CD.jsx)("button", {
                                  type: "button",
                                  className: kD()("DocsVariantChip", {
                                    Active: wD === fa(DD.parts)
                                  }),
                                  onClick: () => {
                                    MD(DD.parts)
                                  },
                                  children: DD.label
                                }, DD.label)))
                              }), (0, CD.jsx)(vk, {
                                parts: aD,
                                className: "DocsTextEditorPreview"
                              }), (0, CD.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, CD.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, CD.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, CD.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [aD.map(((DD, ED) => {
                                      const cD = qa(DD);
                                      return (0, CD.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, CD.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${ED}`,
                                          "aria-label": `Edit part ${ED+1}, ${Qa[cD]}`,
                                          onClick: () => {
                                            SD(ED)
                                          },
                                          children: [(0, CD.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Qa[cD]
                                          }), (0, CD.jsx)(vk, {
                                            parts: [DD],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== cD && (0, CD.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: xa(DD)
                                          })]
                                        }), (0, CD.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, CD.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${ED+1} up`,
                                            "data-focus-key": `up-${ED}`,
                                            disabled: 0 === ED,
                                            onClick: () => {
                                              PD(ED, -1)
                                            },
                                            children: (0, CD.jsx)(jD, {
                                              name: "chevron-up"
                                            })
                                          }), (0, CD.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${ED+1} down`,
                                            "data-focus-key": `down-${ED}`,
                                            disabled: ED === aD.length - 1,
                                            onClick: () => {
                                              PD(ED, 1)
                                            },
                                            children: (0, CD.jsx)(jD, {
                                              name: "chevron-down"
                                            })
                                          }), (0, CD.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${ED+1}`,
                                            onClick: () => {
                                              AD(ED)
                                            },
                                            children: (0, CD.jsx)(jD, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, ED)
                                    })), 0 === aD.length && (0, CD.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, CD.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: DD => {
                                      "Escape" === DD.key && FD && (DD.stopPropagation(), VD(!1), bD({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, CD.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": FD,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        VD(!FD)
                                      },
                                      children: [(0, CD.jsx)(jD, {
                                        name: "plus"
                                      }), "Add a part", (0, CD.jsx)(jD, {
                                        name: FD ? "chevron-up" : "chevron-down"
                                      })]
                                    }), FD && (0, CD.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: ek.map((DD => (0, CD.jsx)("li", {
                                        children: (0, CD.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (DD => {
                                              MD([...aD, ra[DD]]), VD(!1), SD(aD.length)
                                            })(DD)
                                          },
                                          children: Qa[DD]
                                        })
                                      }, DD)))
                                    })]
                                  })]
                                }), (0, CD.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, CD.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, CD.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": ID,
                                      onClick: () => {
                                        uD(!ID)
                                      },
                                      children: [(0, CD.jsx)(jD, {
                                        name: ID ? "check" : "pencil"
                                      }), ID ? "Done" : "Edit"]
                                    })]
                                  }), ID ? (0, CD.jsxs)(CD.Fragment, {
                                    children: [(0, CD.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: TD,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: DD => {
                                        vD(DD.target.value);
                                        const ED = Ua(DD.target.value);
                                        sD(ED.error), ED.parts && mD(ED.parts)
                                      }
                                    }), nD && (0, CD.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: nD
                                    })]
                                  }) : (0, CD.jsx)(QD, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${wD})`
                                  })]
                                })]
                              }), null !== yD && yD < aD.length && (0, CD.jsx)(jk, {
                                parts: aD,
                                index: yD,
                                fontAwesomeIcons: ED,
                                onChange: DD => {
                                  ((DD, ED) => {
                                    MD(aD.map(((aD, cD) => cD === DD ? ED : aD)))
                                  })(yD, DD)
                                },
                                RH: () => {
                                  AD(yD), SD(null)
                                },
                                onClose: () => {
                                  SD(null), bD({
                                    key: `edit-${yD}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Wk = aD(8643),
                            wk = aD(8624),
                            Mk = aD(8639),
                            Ak = aD(8649),
                            Pk = aD(7544);
                          const Nk = 40,
                            Gk = 800,
                            tk = 150,
                            Kk = 8e3,
                            Hk = 2e3;

                          function Qk(DD, ED) {
                            return 12 * Math.log2(ED / DD)
                          }

                          function rk(DD, ED) {
                            return Math.round(DD * 2 ** (ED / 12) * 10) / 10
                          }

                          function qk(DD) {
                            return `${DD} ms`
                          }

                          function Bk(DD) {
                            return `${DD} st`
                          }
                          const Jk = [{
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

                          function Rk(DD) {
                            let {
                              synth: ED,
                              onChange: aD
                            } = DD;
                            const cD = (0, Wk.k)(ED);
                            return (0, CD.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, CD.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, CD.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, CD.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, CD.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, CD.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, CD.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Wk.d.map((DD => (0, CD.jsx)("button", {
                                      type: "button",
                                      className: kD()("DocsVariantChip", {
                                        Active: ED.waveform === DD
                                      }),
                                      "aria-pressed": ED.waveform === DD,
                                      onClick: () => {
                                        aD({
                                          waveform: DD
                                        })
                                      },
                                      children: DD
                                    }, DD)))
                                  })]
                                }), (0, CD.jsx)(Ym, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Qk(Nk, Gk),
                                  step: .1,
                                  value: Qk(Nk, ED.pitchHz),
                                  format: () => `${ED.pitchHz} Hz`,
                                  onChange: DD => {
                                    aD({
                                      pitchHz: rk(Nk, DD)
                                    })
                                  }
                                }), (0, CD.jsx)(Ym, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: ED.syllableMs,
                                  format: qk,
                                  onChange: DD => {
                                    aD({
                                      syllableMs: DD
                                    })
                                  }
                                }), (0, CD.jsx)(Ym, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: ED.volume,
                                  onChange: DD => {
                                    aD({
                                      volume: DD
                                    })
                                  }
                                })]
                              }), (0, CD.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, CD.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, CD.jsx)(Ym, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: ED.durationMs,
                                  format: qk,
                                  onChange: DD => {
                                    aD({
                                      durationMs: DD
                                    })
                                  }
                                }), (0, CD.jsx)(Ym, {
                                  label: "Fade in",
                                  min: 0,
                                  max: cD.durationMs,
                                  step: 1,
                                  value: cD.attackMs,
                                  format: qk,
                                  onChange: DD => {
                                    aD({
                                      attackMs: DD
                                    })
                                  }
                                }), (0, CD.jsx)(Ym, {
                                  label: "Fade out",
                                  min: 0,
                                  max: cD.durationMs - cD.attackMs,
                                  step: 1,
                                  value: cD.releaseMs,
                                  format: qk,
                                  onChange: DD => {
                                    aD({
                                      releaseMs: DD
                                    })
                                  }
                                }), (0, CD.jsx)(Ym, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: ED.glideSemitones,
                                  format: Bk,
                                  onChange: DD => {
                                    aD({
                                      glideSemitones: DD
                                    })
                                  }
                                }), (0, CD.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, CD.jsx)(Pk.d, {
                                    checked: null !== ED.lowpassHz,
                                    onChange: DD => {
                                      aD({
                                        lowpassHz: DD.target.checked ? Hk : null
                                      })
                                    }
                                  }), (0, CD.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== ED.lowpassHz && (0, CD.jsx)(Ym, {
                                  label: "Filter",
                                  min: 0,
                                  max: Qk(tk, Kk),
                                  step: .1,
                                  value: Qk(tk, ED.lowpassHz),
                                  format: () => `${ED.lowpassHz} Hz`,
                                  onChange: DD => {
                                    aD({
                                      lowpassHz: rk(tk, DD)
                                    })
                                  }
                                })]
                              }), (0, CD.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, CD.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Jk.map((DD => {
                                  let {
                                    key: cD,
                                    label: mD,
                                    max: kD
                                  } = DD;
                                  return (0, CD.jsx)(Ym, {
                                    label: mD,
                                    min: 0,
                                    max: kD,
                                    step: .1,
                                    value: ED.intonation[cD],
                                    format: Bk,
                                    onChange: DD => {
                                      aD({
                                        intonation: {
                                          ...ED.intonation,
                                          [cD]: DD
                                        }
                                      })
                                    }
                                  }, cD)
                                }))]
                              })]
                            })
                          }
                          const Xk = Object.keys(Wk.h),
                            Lk = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function xk(DD) {
                            var ED;
                            const aD = JSON.stringify((0, Wk.k)(DD));
                            return null !== (ED = Xk.find((DD => JSON.stringify((0, Wk.k)(Wk.h[DD])) === aD))) && void 0 !== ED ? ED : null
                          }

                          function ik(DD) {
                            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof DD || null === DD) return JSON.stringify(DD);
                            return `{\n${Object.entries(DD).map((DD=>{let[aD,cD]=DD;return`${ED}    ${aD}: ${ik(cD,`${ED}    `)},`})).join("\n")}\n${ED}}`
                          }

                          function zk(DD, ED, aD) {
                            const cD = xk(DD),
                              mD = [`    line: ${JSON.stringify(ED)},`];
                            return aD && mD.push(`    speakerName: ${JSON.stringify(aD)},`), mD.push("    voice,"), `const voice = ${cD?JSON.stringify(cD):ik((0,Wk.k)(DD))}\n\napi.setClientOption(playerId, "dialogue", {\n${mD.join("\n")}\n})`
                          }
                          const fk = 400,
                            lk = 90;
                          let hk = null;

                          function Yk(DD, ED, aD) {
                            return hk ??= new AudioContext, hk.resume(), (0, Ak.b)(hk, hk.destination, DD, ED, aD, (() => {}))
                          }

                          function Uk() {
                            const [DD, ED] = (0, cD.useState)(Wk.h.regular), [aD, mD] = (0, cD.useState)(Lk[0]), [TD, vD] = (0, cD.useState)("Innkeeper"), [nD, sD] = (0, cD.useState)(0), ID = Em((DD => DD.volume)), uD = (0, cD.useRef)(null), yD = (0, cD.useRef)(0), SD = (0, cD.useRef)(0), FD = () => {
                              var DD;
                              null === (DD = uD.current) || void 0 === DD || DD.call(uD), uD.current = null
                            };
                            (0, cD.useEffect)((() => () => {
                              var DD;
                              null === (DD = uD.current) || void 0 === DD || DD.call(uD), window.clearTimeout(yD.current)
                            }), []);
                            const VD = (0, cD.useMemo)((() => ({
                                line: aD,
                                speakerName: TD || void 0,
                                voice: DD
                              })), [aD, TD, DD]),
                              eD = (0, cD.useRef)(VD);
                            eD.current = VD;
                            const WD = xk(DD),
                              wD = DD => {
                                window.clearTimeout(yD.current), FD();
                                const {
                                  plan: ED,
                                  synth: aD
                                } = (0, Mk.e)(DD);
                                aD && (uD.current = Yk(aD, ED.blips, ID)), sD((DD => DD + 1))
                              },
                              MD = zk(DD, aD, TD);
                            return (0, CD.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, CD.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, CD.jsxs)("div", {
                                  children: [(0, CD.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, CD.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, CD.jsx)(bD, {
                                  text: MD,
                                  label: "Copy code"
                                })]
                              }), (0, CD.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Xk.map((DD => (0, CD.jsx)("button", {
                                  type: "button",
                                  className: kD()("DocsVariantChip", {
                                    Active: WD === DD
                                  }),
                                  "aria-pressed": WD === DD,
                                  onClick: () => {
                                    (DD => {
                                      const aD = Wk.h[DD];
                                      ED(aD), wD({
                                        ...VD,
                                        voice: aD
                                      })
                                    })(DD)
                                  },
                                  children: DD
                                }, DD))), !WD && (0, CD.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, CD.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, CD.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, CD.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, CD.jsx)(wk.c, {
                                      display: VD
                                    }, nD)
                                  }), (0, CD.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: DD => {
                                      DD.preventDefault(), wD(VD)
                                    },
                                    children: [(0, CD.jsx)("input", {
                                      value: aD,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: DD => {
                                        mD(DD.target.value)
                                      }
                                    }), (0, CD.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, CD.jsx)(jD, {
                                        name: "play"
                                      }), (0, CD.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, CD.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Lk.map((DD => (0, CD.jsx)("button", {
                                      type: "button",
                                      className: kD()("DocsVariantChip", {
                                        Active: aD === DD
                                      }),
                                      onClick: () => {
                                        var ED;
                                        mD(ED = DD), wD({
                                          ...VD,
                                          line: ED
                                        })
                                      },
                                      children: DD
                                    }, DD)))
                                  }), (0, CD.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, CD.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, CD.jsx)("input", {
                                      value: TD,
                                      placeholder: "No name",
                                      onChange: DD => {
                                        vD(DD.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, CD.jsx)(Rk, {
                                  synth: DD,
                                  onChange: aD => {
                                    const cD = {
                                      ...DD,
                                      ...aD
                                    };
                                    ED(cD);
                                    const mD = {
                                        ...VD,
                                        voice: cD
                                      },
                                      kD = performance.now();
                                    if (kD - SD.current >= lk) {
                                      SD.current = kD, FD();
                                      const DD = (0, Mk.e)(mD).plan.blips[0];
                                      DD && (uD.current = Yk((0, Wk.k)(cD), [{
                                        ...DD,
                                        atMs: 0
                                      }], ID))
                                    }
                                    window.clearTimeout(yD.current), yD.current = window.setTimeout((() => {
                                      wD(eD.current)
                                    }), fk)
                                  }
                                })]
                              }), (0, CD.jsx)(QD, {
                                code: MD,
                                lang: "ts"
                              })]
                            })
                          }
                          var pk = aD(8662);
                          const gk = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            Zk = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Ok = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${Zk}`, "g"), pk.l],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, pk.l]
                            ];

                          function dk(DD) {
                            return `${DD.pageId}#${DD.anchor}`
                          }
                          let DT, ET, aT;

                          function cT(DD) {
                            const ED = (0, rD.j)(DD),
                              aD = new Set;
                            for (const [, , cD] of ED.matchAll(rD.e)) {
                              const DD = cD.startsWith("#") ? HE(cD) : null,
                                ED = DD ? dk({
                                  pageId: DD.page.id,
                                  anchor: DD.anchor
                                }) : null;
                              null !== ED && (DT || (DT = new Set(AE.flatMap((DD => FE(DD.layout) ? tE(DD).sections.map((ED => dk({
                                pageId: DD.id,
                                anchor: ED.heading.anchor
                              }))) : [])))), DT).has(ED) && aD.add(ED)
                            }
                            for (const [, , cD] of ED.matchAll(gk)) {
                              const DD = Da(cD);
                              DD && aD.add(dk(DD))
                            }
                            return aD
                          }

                          function mT(DD, ED) {
                            const aD = new Set,
                              cD = function(DD) {
                                return DD.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(DD);
                            for (const [, mD] of cD.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) aD.add(mD);
                            for (const [mD, kD] of Ok)
                              for (const [, DD] of(0, pk.g)(cD, mD, kD)) ED.has(DD) && aD.add(DD);
                            return aD
                          }

                          function kT(DD, ED, aD, cD) {
                            const mD = DD.get(ED);
                            mD ? !cD && mD.some((DD => DD.pageId === aD.pageId)) || mD.push(aD) : DD.set(ED, [aD])
                          }
                          const TT = /^[A-Za-z_$][\w$]*$/;

                          function vT(DD) {
                            return TT.test(DD.name) ? DD.name : "options"
                          }

                          function nT(DD, ED) {
                            const aD = DD.params.map(vT).join(", ");
                            return ED ? `${DD.name} = (${aD}) => {\n\t\n}` : `api.${DD.name}(${aD})`
                          }

                          function sT(DD) {
                            let {
                              method: ED,
                              isCallback: aD
                            } = DD;
                            return (0, CD.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, CD.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [aD ? (0, CD.jsxs)(CD.Fragment, {
                                  children: [(0, CD.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: ED.name
                                  }), (0, CD.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, CD.jsxs)(CD.Fragment, {
                                  children: [(0, CD.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, CD.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: ED.name
                                  }), (0, CD.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), ED.params.map(((DD, aD) => (0, CD.jsxs)(cD.Fragment, {
                                  children: [aD > 0 && (0, CD.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, CD.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${ED.name}-${vT(DD)}`,
                                    children: DD.name
                                  })]
                                }, DD.name))), (0, CD.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: aD ? ") => " : ")"
                                }), aD && !ED.returns && (0, CD.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), ED.returns && ED.returns.type && (0, CD.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!aD && (0, CD.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, CD.jsx)(ja, {
                                  type: ED.returns.type
                                })]
                              })]
                            })
                          }

                          function IT(DD) {
                            let {
                              title: ED,
                              references: aD
                            } = DD;
                            const mD = (0, cD.useContext)(ca);
                            return (0, CD.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, CD.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: ED
                              }), aD.map((DD => (0, CD.jsx)(TD.e, {
                                to: rE(mD, NE(DD.pageId), DD.anchor),
                                children: DD.label
                              }, `${DD.pageId}#${DD.anchor}`)))]
                            })
                          }

                          function uT(DD) {
                            var ED, aD;
                            let {
                              pageId: cD,
                              anchor: mD
                            } = DD;
                            const kD = dk({
                                pageId: cD,
                                anchor: mD
                              }),
                              TD = null !== (ED = function() {
                                if (!aT) {
                                  aT = new Map;
                                  const cD = new Set(AE.filter((DD => "callbacks" === DD.layout)).flatMap((DD => tE(DD).sections.map((DD => DD.heading.text)))));
                                  for (const mD of AE)
                                    if (("article" === mD.layout || "snippets" === mD.layout) && "codeApi" === mD.section)
                                      for (const kD of (0, rD.x)(tE(mD)))
                                        for (const {
                                            code: TD
                                          }
                                          of(0, rD.l)(kD.blocks))
                                          for (const vD of mT(TD, cD)) {
                                            const cD = dE().get(vD);
                                            if (cD) {
                                              var DD, ED, aD;
                                              const TD = {
                                                pageId: mD.id,
                                                anchor: null !== (DD = null === (ED = kD.heading) || void 0 === ED ? void 0 : ED.anchor) && void 0 !== DD ? DD : "",
                                                label: null !== (aD = mD.navTitle) && void 0 !== aD ? aD : mD.title
                                              };
                                              kT(aT, dk(cD), TD, !1)
                                            }
                                          }
                                }
                                return aT
                              }().get(kD)) && void 0 !== ED ? ED : [],
                              vD = null !== (aD = function() {
                                if (!ET) {
                                  ET = new Map;
                                  const DD = NE("changelog");
                                  for (const ED of tE(DD).sections) {
                                    const aD = new Set(ED.blocks.flatMap((DD => [...cT(DD)])));
                                    for (const cD of aD) {
                                      const aD = {
                                        pageId: DD.id,
                                        anchor: ED.heading.anchor,
                                        label: ED.heading.text
                                      };
                                      kT(ET, cD, aD, !0)
                                    }
                                  }
                                }
                                return ET
                              }().get(kD)) && void 0 !== aD ? aD : [];
                            return 0 === TD.length && 0 === vD.length ? null : (0, CD.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [TD.length > 0 && (0, CD.jsx)(IT, {
                                title: "Used in",
                                references: TD
                              }), vD.length > 0 && (0, CD.jsx)(IT, {
                                title: "Changelog",
                                references: vD
                              })]
                            })
                          }

                          function yT(DD) {
                            let {
                              method: ED,
                              pageId: aD,
                              anchor: cD,
                              isCallback: mD
                            } = DD;
                            const kD = mD ? void 0 : pE().get(ED.name),
                              TD = ED.description.length > 0 || null === kD || void 0 === kD || !kD.description ? ED.description : (0, rD.E)(kD.description);
                            return (0, CD.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, CD.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, CD.jsx)(Dc, {
                                  level: 2,
                                  text: ED.name,
                                  anchor: cD,
                                  className: "DocsCardTitle"
                                }), (0, CD.jsx)(bD, {
                                  text: nT(ED, mD),
                                  label: mD ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, CD.jsx)(sT, {
                                method: ED,
                                isCallback: mD
                              }), kD && null !== kD.deprecation && (0, CD.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, CD.jsx)("strong", {
                                  children: "Deprecated"
                                }), kD.deprecation && (0, CD.jsxs)(CD.Fragment, {
                                  children: [": ", (0, CD.jsx)(Sa, {
                                    text: (vD = kD.deprecation, (0, pk.v)(vD, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, pk.j)("`\\w"), (DD => {
                                      let [ED] = DD;
                                      return dE().has(ED) ? `\`${ED}\`` : ED
                                    })))
                                  })]
                                })]
                              }), TD.length > 0 && (0, CD.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, CD.jsx)(mc, {
                                  blocks: TD
                                })
                              }), ED.params.length > 0 && (0, CD.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, CD.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, CD.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: ED.params.map((DD => (0, CD.jsxs)("div", {
                                    id: `${ED.name}-${vT(DD)}`,
                                    className: "DocsParam",
                                    children: [(0, CD.jsxs)("dt", {
                                      children: [(0, CD.jsx)("code", {
                                        className: "DocsParamName",
                                        children: DD.name
                                      }), (0, CD.jsx)(ja, {
                                        type: DD.type
                                      })]
                                    }), DD.description && (0, CD.jsx)("dd", {
                                      children: (0, CD.jsx)(Sa, {
                                        text: DD.description
                                      })
                                    })]
                                  }, DD.name)))
                                })]
                              }), ED.returns && (ED.returns.type || ED.returns.description.length > 0) && (0, CD.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, CD.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, CD.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [ED.returns.type && (0, CD.jsx)(ja, {
                                    type: ED.returns.type
                                  }), ED.returns.description.length > 0 && (0, CD.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, CD.jsx)(mc, {
                                      blocks: ED.returns.description
                                    })
                                  })]
                                })]
                              }), (0, CD.jsx)(uT, {
                                pageId: aD,
                                anchor: cD
                              })]
                            });
                            var vD
                          }

                          function ST(DD) {
                            var ED;
                            return null !== DD.defaultValue && "undefined" !== DD.defaultValue ? DD.defaultValue : null !== (ED = DD.example) && void 0 !== ED ? ED : "value"
                          }

                          function CT(DD) {
                            let {
                              setting: ED,
                              pageId: aD,
                              anchor: cD,
                              setterSnippet: mD
                            } = DD;
                            const kD = null === ED.defaultValue ? null : na(ED.defaultValue);
                            return (0, CD.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, CD.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, CD.jsx)(Dc, {
                                  level: 2,
                                  text: ED.name,
                                  anchor: cD,
                                  className: "DocsCardTitle"
                                }), (0, CD.jsx)(bD, {
                                  text: mD(ED.name, ST(ED)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, CD.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, CD.jsxs)("div", {
                                  children: [(0, CD.jsx)("dt", {
                                    children: "Type"
                                  }), (0, CD.jsx)("dd", {
                                    children: (0, CD.jsx)(ja, {
                                      type: ED.type
                                    })
                                  })]
                                }), null !== ED.defaultValue && (0, CD.jsxs)("div", {
                                  children: [(0, CD.jsx)("dt", {
                                    children: "Default"
                                  }), (0, CD.jsx)("dd", {
                                    children: (0, CD.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [kD && (0, CD.jsx)(sa, {
                                        colour: kD
                                      }), ED.defaultValue]
                                    })
                                  })]
                                }), null !== ED.example && (0, CD.jsxs)("div", {
                                  children: [(0, CD.jsx)("dt", {
                                    children: "Example"
                                  }), (0, CD.jsx)("dd", {
                                    children: (0, CD.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: ED.example
                                    })
                                  })]
                                })]
                              }), ED.description.length > 0 && (0, CD.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, CD.jsx)(mc, {
                                  blocks: ED.description
                                })
                              }), (0, CD.jsx)(uT, {
                                pageId: aD,
                                anchor: cD
                              })]
                            })
                          }

                          function FT(DD) {
                            let {
                              section: ED
                            } = DD;
                            return (0, CD.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, CD.jsx)(Dc, {
                                level: 2,
                                text: ED.heading.text,
                                anchor: ED.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, CD.jsx)("div", {
                                className: "DocsProse",
                                children: (0, CD.jsx)(mc, {
                                  blocks: ED.blocks
                                })
                              })]
                            })
                          }

                          function jT(DD) {
                            let {
                              section: ED
                            } = DD;
                            return (0, CD.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, CD.jsx)(Dc, {
                                level: ED.heading.level,
                                text: ED.heading.text,
                                anchor: ED.heading.anchor
                              }), (0, CD.jsx)(mc, {
                                blocks: ED.blocks
                              })]
                            })
                          }
                          var VT = aD(2487);

                          function eT(DD) {
                            let {
                              action: ED,
                              detail: aD
                            } = DD;
                            return (0, CD.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [ED, (0, CD.jsx)("span", {
                                className: "DocsActionDetail",
                                children: aD
                              })]
                            })
                          }

                          function bT(DD) {
                            let {
                              label: ED,
                              fileName: aD,
                              detail: cD,
                              blob: mD
                            } = DD;
                            return (0, CD.jsx)(eT, {
                              action: (0, CD.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, VT.d)(mD(), aD)
                                },
                                "aria-label": `Download ${aD}`,
                                children: [(0, CD.jsx)(jD, {
                                  name: "layers"
                                }), (0, CD.jsx)("span", {
                                  children: ED
                                })]
                              }),
                              detail: (0, CD.jsxs)(CD.Fragment, {
                                children: [(0, CD.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: aD
                                }), cD && (0, CD.jsx)("span", {
                                  children: cD
                                })]
                              })
                            })
                          }

                          function WT(DD) {
                            let {
                              title: ED,
                              downloads: aD
                            } = DD;
                            return (0, CD.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, CD.jsx)(Dc, {
                                level: 2,
                                text: ED,
                                anchor: (0, rD.u)(ED)
                              }), aD.map((DD => (0, CD.jsx)(bT, {
                                label: DD.name,
                                fileName: DD.fileName,
                                detail: DD.detail,
                                blob: DD.blob
                              }, DD.fileName)))]
                            })
                          }

                          function wT() {
                            const [DD, ED] = (0, cD.useState)(null), [mD, kD] = (0, cD.useState)(!1);
                            return (0, cD.useEffect)((() => {
                              let DD = !1;
                              return aD.e(174).then((() => aD(43758))).then((aD => {
                                const cD = aD.getShaderKitDownloads();
                                DD || ED(cD)
                              })).catch((ED => {
                                console.error("Could not load the shader pack downloads", ED), DD || kD(!0)
                              })), () => {
                                DD = !0
                              }
                            }), []), mD ? (0, CD.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : DD ? (0, CD.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, CD.jsx)(WT, {
                                title: "Packs",
                                downloads: DD.packs
                              }), (0, CD.jsx)(WT, {
                                title: "Presets",
                                downloads: DD.presets
                              }), (0, CD.jsx)(WT, {
                                title: "API files",
                                downloads: DD.apiFiles
                              })]
                            }) : (0, CD.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var MT = aD(7976);

                          function AT() {
                            return (0, CD.jsx)(eT, {
                              action: (0, CD.jsxs)(TD.e, {
                                className: "DocsActionButton",
                                to: MT.f,
                                children: [(0, CD.jsx)(jD, {
                                  name: "sparkle"
                                }), (0, CD.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function PT() {
                            const DD = lD(),
                              ED = (0, sm.e)(),
                              [aD, mD] = (0, cD.useState)(wm),
                              TD = (0, cD.useMemo)((() => DD.map((DD => DD.name))), [DD]),
                              {
                                filter: vD,
                                setFilter: nD,
                                targetName: sD
                              } = Wm(TD, hD),
                              ID = vD.trim().toLowerCase(),
                              uD = (0, cD.useMemo)((() => ID ? DD.filter((DD => [DD.name, DD.file, DD.blocks].some((DD => DD.toLowerCase().includes(ID))))) : DD), [DD, ID]);
                            return (0, CD.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, CD.jsx)(bT, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([LD], {
                                  type: "text/markdown"
                                })
                              }), (0, CD.jsx)(Ic, {
                                className: "DocsFilterBar",
                                value: vD,
                                placeholder: `Search ${DD.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: DD => {
                                  nD(DD), mD(wm)
                                },
                                count: ID ? {
                                  visible: uD.length,
                                  total: DD.length
                                } : null
                              }), (0, CD.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: uD.slice(0, aD).map((DD => {
                                  var aD;
                                  const cD = null !== (aD = null === ED || void 0 === ED ? void 0 : ED.getBlockTextureUrl(DD.file)) && void 0 !== aD ? aD : null;
                                  return (0, CD.jsxs)("div", {
                                    id: hD(DD.name),
                                    className: kD()("DocsCatalogueTile", {
                                      Linked: DD.name === sD
                                    }),
                                    children: [(0, CD.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: cD && (0, CD.jsx)(Am, {
                                        src: cD
                                      })
                                    }), (0, CD.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: DD.name,
                                      children: [(0, CD.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: xD
                                      }), DD.name.slice(xD.length)]
                                    }), (0, CD.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [DD.file, DD.frames && ` (${DD.frames})`]
                                    }), DD.blocks && (0, CD.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: DD.blocks
                                    }), (0, CD.jsx)(bD, {
                                      text: DD.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, DD.name)
                                }))
                              }), uD.length > aD && (0, CD.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  mD(uD.length)
                                },
                                children: ["Show all ", uD.length]
                              }), 0 === uD.length && (0, CD.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function NT(DD) {
                            let {
                              section: ED,
                              query: aD
                            } = DD;
                            const {
                              intro: cD
                            } = cE(ED);
                            return (0, CD.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, CD.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, CD.jsx)(Dc, {
                                  level: ED.heading.level,
                                  text: ED.heading.text,
                                  anchor: ED.heading.anchor
                                }), (!aD || mE("", cD, aD)) && (0, CD.jsx)(mc, {
                                  blocks: cD
                                })]
                              }), kE(ED, aD).map((DD => (0, CD.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, CD.jsx)(Dc, {
                                  level: 3,
                                  text: DD.heading.text,
                                  anchor: DD.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, CD.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, CD.jsx)(mc, {
                                    blocks: DD.blocks
                                  })
                                })]
                              }, DD.heading.anchor)))]
                            })
                          }
                          const GT = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function tT(DD) {
                            var ED, aD;
                            return null !== (ED = null === (aD = DD.cardKind) || void 0 === aD ? void 0 : aD.many) && void 0 !== ED ? ED : GT[DD.layout]
                          }

                          function KT(DD, ED, aD) {
                            return "wgsl" !== DD.layout ? ED.length : ED.reduce(((DD, ED) => DD + kE(ED, aD).length), 0)
                          }

                          function HT(DD) {
                            let {
                              page: ED,
                              section: aD,
                              query: cD
                            } = DD;
                            if ("wgsl" === ED.layout) return (0, CD.jsx)(NT, {
                              section: aD,
                              query: cD
                            });
                            if ("methods" === ED.layout || "callbacks" === ED.layout) return (0, CD.jsx)(yT, {
                              method: Cc(aD),
                              pageId: ED.id,
                              anchor: aD.heading.anchor,
                              isCallback: "callbacks" === ED.layout
                            });
                            if ("settings" === ED.layout) {
                              const DD = function(DD) {
                                const ED = {
                                  name: DD.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const cD of DD.blocks) {
                                  var aD;
                                  if (Sc(cD)) continue;
                                  const DD = "paragraph" === cD.kind ? cD.text.match(Fc) : null;
                                  if (!DD) {
                                    ED.description.push(cD);
                                    continue
                                  }
                                  const mD = null !== (aD = yc(DD[2])) && void 0 !== aD ? aD : DD[2];
                                  "Type" === DD[1] ? ED.type = mD : "Default" === DD[1] ? ED.defaultValue = mD : "" !== mD && (ED.example = mD)
                                }
                                return ED.type ? ED : null
                              }(aD);
                              if (DD) return (0, CD.jsx)(CT, {
                                setting: DD,
                                pageId: ED.id,
                                anchor: aD.heading.anchor,
                                setterSnippet: ED.setterSnippet
                              })
                            }
                            return "snippets" === ED.layout ? (0, CD.jsx)(FT, {
                              section: aD
                            }) : "changelog" === ED.layout ? (0, CD.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, CD.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, CD.jsx)(Dc, {
                                  level: 2,
                                  text: aD.heading.text,
                                  anchor: aD.heading.anchor
                                })
                              }), (0, CD.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, CD.jsx)(mc, {
                                  blocks: jc(aD.blocks)
                                })
                              })]
                            }) : ED.gallery ? (0, CD.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, CD.jsx)(Dc, {
                                level: aD.heading.level,
                                text: aD.heading.text,
                                anchor: aD.heading.anchor
                              }), (0, CD.jsx)(Vm, {
                                kind: ED.gallery,
                                content: tE(ED),
                                blocks: aD.blocks
                              })]
                            }) : (0, CD.jsx)(jT, {
                              section: aD
                            })
                          }

                          function QT(DD) {
                            var ED, aD, mD;
                            let {
                              page: kD,
                              onTocChange: TD
                            } = DD;
                            const vD = tE(kD),
                              [nD, sD] = (0, cD.useState)(""),
                              ID = "article" !== kD.layout,
                              uD = vc(kD.gallery) ? kD.gallery : null,
                              yD = null !== uD,
                              SD = nD.trim().toLowerCase(),
                              FD = (0, cD.useRef)(null),
                              jD = (0, cD.useCallback)((DD => {
                                var ED;
                                null === (ED = FD.current) || void 0 === ED || ED.preview(DD)
                              }), []),
                              VD = (0, cD.useMemo)((() => {
                                if (!kD.hasParticlePlayground) return [];
                                const DD = Wc(vD.intro).find((DD => "names" === DD.kind && !DD.names.some((DD => null !== Hc(DD.name)))));
                                return "names" === (null === DD || void 0 === DD ? void 0 : DD.kind) ? DD.names.map((DD => DD.name)) : []
                              }), [kD, vD]),
                              eD = (0, cD.useMemo)((() => {
                                if (!kD.hasTextPlayground) return [];
                                const DD = vD.sections.flatMap((DD => DD.blocks.flatMap((DD => {
                                  var ED;
                                  return (null !== (ED = bc(DD)) && void 0 !== ED ? ED : []).flatMap((DD => Ha(DD.name) ? [DD.name] : []))
                                }))));
                                return [...new Set(DD)]
                              }), [kD, vD]),
                              bD = (0, cD.useMemo)((() => SD ? vD.sections.filter((DD => mE(DD.heading.text, DD.blocks, SD))) : vD.sections), [vD, SD]),
                              WD = (0, cD.useMemo)((() => function(DD, ED) {
                                let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return DD.hasTextureCatalogue ? [] : "wgsl" === DD.layout ? ED.flatMap((DD => {
                                  const ED = kE(DD, aD).map((DD => ({
                                    anchor: DD.heading.anchor,
                                    text: DD.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: DD.heading.anchor,
                                    text: DD.heading.text,
                                    level: 2
                                  }, ...ED]
                                })) : "article" !== DD.layout ? ED.map((DD => ({
                                  anchor: DD.heading.anchor,
                                  text: DD.heading.text,
                                  level: 2
                                }))) : ED.flatMap((DD => {
                                  const ED = DD.blocks.flatMap((DD => "heading" === DD.kind && 3 === DD.level ? [{
                                    anchor: DD.anchor,
                                    text: DD.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: DD.heading.anchor,
                                    text: DD.heading.text,
                                    level: 2
                                  }, ...ED]
                                }))
                              }(kD, bD, SD)), [kD, bD, SD]),
                              wD = KT(kD, vD.sections, ""),
                              MD = null !== (ED = kD.childPageIds) && void 0 !== ED ? ED : kD.cardPageIds;
                            return (0, cD.useEffect)((() => {
                              TD(WD)
                            }), [WD, TD]), (0, CD.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, CD.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, CD.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [vD.title || kD.title, kD.badge && (0, CD.jsx)(wa, {
                                    label: kD.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, CD.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (aD = null === (mD = kD.badge) || void 0 === mD ? void 0 : mD.note) && void 0 !== aD ? aD : kD.summary
                                }), (0, CD.jsx)(fm, {
                                  page: kD
                                }), ID && (0, CD.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, CD.jsxs)("span", {
                                    children: [(0, CD.jsx)("strong", {
                                      children: wD
                                    }), " ", tT(kD)]
                                  })
                                })]
                              }), "" === kD.slug && (0, CD.jsx)(bm, {}), uD && (0, CD.jsx)(Pm, {
                                kind: uD
                              }, uD), kD.hasParticlePlayground && (0, CD.jsx)(ak, {
                                ref: FD,
                                textures: VD
                              }), !yD && vD.intro.length > 0 && (0, CD.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: kD.gallery ? (0, CD.jsx)(Im.Provider, {
                                  value: kD.hasParticlePlayground ? jD : null,
                                  children: (0, CD.jsx)(Vm, {
                                    kind: kD.gallery,
                                    content: vD,
                                    blocks: vD.intro
                                  })
                                }) : (0, CD.jsx)(mc, {
                                  blocks: jc(vD.intro)
                                })
                              }), kD.hasShaderPackBrowse && (0, CD.jsx)(AT, {}), kD.hasTextPlayground && (0, CD.jsx)(bk, {
                                fontAwesomeIcons: eD
                              }), kD.hasVoicePlayground && (0, CD.jsx)(Uk, {}), MD && (0, CD.jsx)(bm, {
                                cards: MD.map((DD => ({
                                  pageId: DD
                                }))),
                                label: kD.title
                              }), kD.hasTextureCatalogue && (0, CD.jsx)(PT, {}), kD.hasShaderDownloads && (0, CD.jsx)(wT, {}), ID && (0, CD.jsx)(Ic, {
                                className: "DocsFilterBar",
                                value: nD,
                                placeholder: `Filter ${wD} ${tT(kD)}\u2026`,
                                label: `Filter ${tT(kD)}`,
                                onChange: sD,
                                count: SD ? {
                                  visible: KT(kD, bD, SD),
                                  total: wD
                                } : null
                              }), !yD && !kD.hasTextureCatalogue && (0, CD.jsxs)("div", {
                                className: `DocsSections Layout-${kD.layout}`,
                                children: [bD.map((DD => (0, CD.jsx)(HT, {
                                  page: kD,
                                  section: DD,
                                  query: SD
                                }, DD.heading.anchor))), SD && 0 === bD.length && (0, CD.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", tT(kD), " match \u201c", nD, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const rT = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function qT(DD) {
                            let {
                              entry: ED,
                              isActive: aD,
                              onNavigate: cD,
                              label: mD,
                              children: TD
                            } = DD;
                            return (0, CD.jsx)("a", {
                              href: `#${ED.anchor}`,
                              "aria-label": mD,
                              className: kD()(`Level${ED.level}`, {
                                Active: aD
                              }),
                              "aria-current": aD ? "location" : void 0,
                              onClick: DD => {
                                DD.preventDefault(), cD(ED.anchor)
                              },
                              children: TD
                            })
                          }

                          function BT(DD) {
                            let {
                              toc: ED,
                              activeAnchor: aD,
                              onNavigate: mD
                            } = DD;
                            const TD = Math.max(0, ED.findIndex((DD => DD.anchor === aD))),
                              vD = (0, cD.useRef)(null),
                              nD = (0, cD.useRef)(!1);
                            (0, cD.useEffect)((() => {
                              var DD, aD;
                              const cD = null === (DD = vD.current) || void 0 === DD ? void 0 : DD.closest(".DocsToc"),
                                mD = null === (aD = vD.current) || void 0 === aD ? void 0 : aD.querySelector(".DocsTimelineNotch.Active");
                              if (!cD || !mD) return;
                              let kD = 0;
                              if (TD === ED.length - 1) kD = cD.scrollHeight;
                              else if (TD > 0) {
                                const DD = cD.getBoundingClientRect(),
                                  ED = mD.getBoundingClientRect();
                                kD = cD.scrollTop + ED.top + ED.height / 2 - (DD.top + cD.clientHeight / 2)
                              }
                              cD.scrollTo({
                                top: kD,
                                behavior: nD.current ? "smooth" : "auto"
                              }), nD.current = !0
                            }), [TD, ED.length]);
                            const sD = [];
                            return ED.forEach(((DD, ED) => {
                              var aD, cD, mD;
                              const kD = function(DD) {
                                  const ED = DD.trim().match(rT);
                                  return ED ? {
                                    day: ED[1],
                                    month: `${ED[2]} ${ED[3]}`
                                  } : null
                                }(DD.text),
                                TD = null !== (aD = null === kD || void 0 === kD ? void 0 : kD.month) && void 0 !== aD ? aD : null;
                              null !== TD && (null === (cD = sD.at(-1)) || void 0 === cD ? void 0 : cD.month) === TD || sD.push({
                                month: TD,
                                entries: []
                              }), sD.at(-1).entries.push({
                                entry: DD,
                                day: null !== (mD = null === kD || void 0 === kD ? void 0 : kD.day) && void 0 !== mD ? mD : null,
                                index: ED
                              })
                            })), (0, CD.jsx)("ol", {
                              ref: vD,
                              className: "DocsTimeline",
                              children: sD.map((DD => {
                                let {
                                  month: ED,
                                  entries: aD
                                } = DD;
                                return (0, CD.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [ED && (0, CD.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: ED
                                  }), (0, CD.jsx)("ol", {
                                    children: aD.map((DD => {
                                      let {
                                        entry: ED,
                                        day: aD,
                                        index: cD
                                      } = DD;
                                      return (0, CD.jsx)("li", {
                                        className: kD()("DocsTimelineNotch", {
                                          Passed: cD < TD,
                                          Active: cD === TD
                                        }),
                                        children: (0, CD.jsx)(qT, {
                                          entry: ED,
                                          isActive: cD === TD,
                                          onNavigate: mD,
                                          label: ED.text,
                                          children: (0, CD.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== aD && void 0 !== aD ? aD : ED.text
                                          })
                                        })
                                      }, ED.anchor)
                                    }))
                                  })]
                                }, aD[0].entry.anchor)
                              }))
                            })
                          }

                          function JT(DD) {
                            let {
                              isChangelog: ED,
                              toc: aD,
                              activeAnchor: cD,
                              onNavigate: mD
                            } = DD;
                            return 0 === aD.length ? null : (0, CD.jsxs)(CD.Fragment, {
                              children: [(0, CD.jsx)("div", {
                                className: "DocsTocTitle",
                                children: ED ? "Updates" : "On this page"
                              }), ED ? (0, CD.jsx)(BT, {
                                toc: aD,
                                activeAnchor: cD,
                                onNavigate: mD
                              }) : (0, CD.jsx)("ul", {
                                children: aD.map((DD => (0, CD.jsx)("li", {
                                  children: (0, CD.jsx)(qT, {
                                    entry: DD,
                                    isActive: DD.anchor === cD,
                                    onNavigate: mD,
                                    children: DD.text.replace(/`/g, "")
                                  })
                                }, DD.anchor)))
                              })]
                            })
                          }
                          const RT = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            XT = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            oT = 20,
                            LT = 10,
                            xT = 40,
                            iT = 120,
                            zT = new Map;

                          function fT(DD) {
                            if (DD.hasTextureCatalogue) return lD().map((ED => ({
                              page: DD,
                              anchor: hD(ED.name),
                              title: ED.name,
                              kind: "Texture",
                              text: ED.blocks,
                              listedUnder: DD.title
                            })));
                            const ED = DD.gallery;
                            if (!ED) return [];
                            if (vc(ED)) return function(DD) {
                              return sc(DD).entries.map((DD => DD.name))
                            }(ED).map((aD => ({
                              page: DD,
                              anchor: Mc(ED, aD),
                              title: aD,
                              kind: XT[ED],
                              text: "",
                              listedUnder: DD.title
                            })));
                            const aD = tE(DD);
                            return (0, rD.x)(aD).flatMap((cD => {
                              const mD = cD.heading ? `${DD.title} \u203a ${cD.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : DD.title;
                              return Pc(ED, aD, cD.blocks).flatMap((aD => "names" !== aD.kind ? [] : aD.names.map((cD => {
                                const kD = aD.isSongs ? "Song" : XT[ED];
                                return {
                                  page: DD,
                                  anchor: cD.anchor,
                                  title: cD.name,
                                  kind: kD,
                                  text: "",
                                  listedUnder: mD
                                }
                              }))))
                            }))
                          }

                          function lT(DD) {
                            return DD.filter((DD => "paragraph" === DD.kind)).map(rD.j).join(" ").replace(/[`*]/g, "")
                          }

                          function hT(DD) {
                            return tE(DD).sections.flatMap((ED => cE(ED).cards.map((ED => {
                              var aD, cD;
                              return {
                                page: DD,
                                anchor: ED.heading.anchor,
                                title: ED.heading.text,
                                kind: null !== (aD = null === (cD = DD.cardKind) || void 0 === cD ? void 0 : cD.one) && void 0 !== aD ? aD : "Section",
                                text: lT(ED.blocks)
                              }
                            }))))
                          }

                          function YT(DD, ED, aD) {
                            const cD = DD.title.toLowerCase();
                            let mD = 0;
                            if (cD === ED) mD = 100;
                            else if (cD.startsWith(ED)) mD = 80;
                            else if (cD.includes(ED)) mD = 60;
                            else if (aD.every((DD => cD.includes(DD)))) mD = 45;
                            else {
                              if (!DD.text.toLowerCase().includes(ED)) return 0;
                              mD = 20
                            }
                            return mD - Math.min(cD.length / 10, 9) + ("Page" === DD.kind ? 8 : "Method" === DD.kind ? 3 : 0) - (DD.listedUnder ? oT : 0)
                          }

                          function UT(DD, ED) {
                            const aD = DD.toLowerCase().indexOf(ED),
                              cD = Math.max(0, aD - iT / 3);
                            return `${cD>0?"\u2026":""}${DD.slice(cD,cD+iT)}${cD+iT<DD.length?"\u2026":""}`
                          }

                          function pT(DD) {
                            let {
                              text: ED,
                              query: aD
                            } = DD;
                            const cD = aD ? ED.toLowerCase().indexOf(aD) : -1;
                            return -1 === cD ? (0, CD.jsx)(CD.Fragment, {
                              children: ED
                            }) : (0, CD.jsxs)(CD.Fragment, {
                              children: [ED.slice(0, cD), (0, CD.jsx)("mark", {
                                children: ED.slice(cD, cD + aD.length)
                              }), ED.slice(cD + aD.length)]
                            })
                          }

                          function gT(DD) {
                            let {
                              basePath: ED,
                              section: aD,
                              onClose: mD
                            } = DD;
                            const TD = (0, vD.s)(),
                              [nD, sD] = (0, cD.useState)(""),
                              [ID, uD] = (0, cD.useState)(0),
                              yD = (0, cD.useRef)(null),
                              SD = (0, cD.useRef)(null),
                              FD = nD.trim().toLowerCase(),
                              VD = (0, cD.useMemo)((() => {
                                const DD = function(DD) {
                                  let ED = zT.get(DD);
                                  ED || (ED = AE.filter((ED => ED.section === DD)).flatMap((DD => {
                                    const ED = tE(DD),
                                      aD = {
                                        page: DD,
                                        anchor: "",
                                        title: DD.title,
                                        kind: "Page",
                                        text: DD.summary
                                      };
                                    if (DD.hasTextureCatalogue) return [aD, ...fT(DD)];
                                    if ("wgsl" === DD.layout) return [aD, ...ED.sections.map((ED => ({
                                      page: DD,
                                      anchor: ED.heading.anchor,
                                      title: ED.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...hT(DD)];
                                    const cD = ED.sections.flatMap((ED => {
                                      const aD = {
                                          page: DD,
                                          anchor: ED.heading.anchor,
                                          title: ED.heading.text.replace(/`/g, ""),
                                          kind: RT[DD.layout],
                                          text: lT(ED.blocks)
                                        },
                                        cD = ED.blocks.flatMap((ED => "article" === DD.layout && "heading" === ED.kind && 3 === ED.level ? [{
                                          page: DD,
                                          anchor: ED.anchor,
                                          title: ED.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: aD.title
                                        }] : []));
                                      return [aD, ...cD]
                                    }));
                                    return [aD, ...cD, ...fT(DD)]
                                  })), zT.set(DD, ED));
                                  return ED
                                }(aD);
                                if (!FD) return DD.filter((DD => "Page" === DD.kind));
                                const ED = FD.split(/\s+/);
                                let cD = 0;
                                return DD.map((DD => ({
                                  entry: DD,
                                  score: YT(DD, FD, ED)
                                }))).filter((DD => DD.score > 0)).sort(((DD, ED) => ED.score - DD.score)).filter((DD => !DD.entry.listedUnder || (cD++, cD <= LT))).slice(0, xT).map((DD => DD.entry))
                              }), [FD, aD]);
                            (0, cD.useEffect)((() => {
                              uD(0)
                            }), [FD]), (0, cD.useEffect)((() => {
                              const DD = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === DD || void 0 === DD || DD.focus()
                              }
                            }), []), (0, cD.useEffect)((() => {
                              var DD, ED;
                              null === (DD = yD.current) || void 0 === DD || null === (ED = DD.querySelector(".Active")) || void 0 === ED || ED.scrollIntoView({
                                block: "nearest"
                              })
                            }), [ID]);
                            const eD = DD => {
                              TD(rE(ED, DD.page, DD.anchor)), mD()
                            };
                            return (0, CD.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: DD => {
                                DD.target === DD.currentTarget && mD()
                              },
                              children: (0, CD.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: DD => {
                                  DD.target !== SD.current && DD.preventDefault()
                                },
                                onKeyDown: DD => {
                                  if ("Escape" === DD.key) mD();
                                  else if ("Tab" === DD.key) {
                                    var ED;
                                    DD.preventDefault(), null === (ED = SD.current) || void 0 === ED || ED.focus()
                                  }
                                },
                                children: [(0, CD.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, CD.jsx)(jD, {
                                    name: "magnifying-glass"
                                  }), (0, CD.jsx)("input", {
                                    ref: SD,
                                    autoFocus: !0,
                                    value: nD,
                                    placeholder: Lm[aD].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": VD.length > 0 ? `DocsSearchResult-${ID}` : void 0,
                                    onChange: DD => {
                                      sD(DD.target.value)
                                    },
                                    onKeyDown: DD => {
                                      if ((0, nk.c)(DD.nativeEvent)) DD.stopPropagation();
                                      else if ("ArrowDown" === DD.key || "ArrowUp" === DD.key) {
                                        DD.preventDefault();
                                        const ED = "ArrowDown" === DD.key ? 1 : -1;
                                        uD((ID + ED + VD.length) % Math.max(VD.length, 1))
                                      } else "Enter" === DD.key && VD[ID] && eD(VD[ID])
                                    }
                                  }), (0, CD.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, CD.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: yD,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!FD && (0, CD.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), VD.map(((DD, ED) => {
                                    var aD;
                                    return (0, CD.jsxs)("li", {
                                      id: `DocsSearchResult-${ED}`,
                                      role: "option",
                                      "aria-selected": ED === ID,
                                      className: kD()("DocsSearchResult", {
                                        Active: ED === ID
                                      }),
                                      onMouseMove: () => {
                                        uD(ED)
                                      },
                                      onClick: () => {
                                        eD(DD)
                                      },
                                      children: [(0, CD.jsx)(jD, {
                                        name: DD.page.icon
                                      }), (0, CD.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, CD.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, CD.jsx)(pT, {
                                            text: DD.title,
                                            query: FD
                                          }), "Page" === DD.kind && DD.page.badge && (0, CD.jsx)(wa, {
                                            label: DD.page.badge.label
                                          })]
                                        }), DD.text && (0, CD.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, CD.jsx)(pT, {
                                            text: UT(DD.text, FD),
                                            query: FD
                                          })
                                        })]
                                      }), (0, CD.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === DD.kind ? "Page" : null !== (aD = DD.listedUnder) && void 0 !== aD ? aD : `${DD.kind} \xb7 ${DD.page.title}`
                                      })]
                                    }, `${DD.page.id}#${DD.anchor}`)
                                  })), FD && 0 === VD.length && (0, CD.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", nD, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function ZT(DD, ED) {
                            if (ED < 10) return `${DD.toFixed(1)}s`;
                            const aD = Math.floor(DD);
                            return `${Math.floor(aD/60)}:${String(aD%60).padStart(2,"0")}`
                          }

                          function OT() {
                            const DD = Em((DD => DD.track)),
                              ED = Em((DD => DD.volume)),
                              [aD, mD] = (0, cD.useState)(0),
                              TD = (0, cD.useRef)(hc);
                            if ((0, cD.useEffect)((() => {
                                if (!DD) return;
                                if (mD(km()), "playing" !== DD.status) return;
                                let ED = 0;
                                const aD = () => {
                                  mD(km()), ED = requestAnimationFrame(aD)
                                };
                                return ED = requestAnimationFrame(aD), () => {
                                  cancelAnimationFrame(ED)
                                }
                              }), [DD]), !DD) return null;
                            const vD = "paused" !== DD.status,
                              nD = Math.min(aD, DD.duration);
                            return (0, CD.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, CD.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, CD.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": vD ? `Pause ${DD.name}` : `Play ${DD.name}`,
                                  onClick: mm,
                                  children: (0, CD.jsx)(jD, {
                                    name: vD ? "pause" : "play"
                                  })
                                }), (0, CD.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, CD.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, CD.jsx)("code", {
                                      children: DD.name
                                    }), (0, CD.jsx)("span", {
                                      children: DD.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, CD.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, CD.jsx)("span", {
                                      children: ZT(nD, DD.duration)
                                    }), (0, CD.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: DD.duration || 1,
                                      step: .01,
                                      value: nD,
                                      disabled: 0 === DD.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${ZT(nD,DD.duration)} of ${ZT(DD.duration,DD.duration)}`,
                                      onChange: DD => {
                                        const ED = Number(DD.target.value);
                                        ! function(DD) {
                                          var ED;
                                          Zc = DD, null === (ED = pc) || void 0 === ED || ED.seek(DD)
                                        }(ED), mD(ED)
                                      }
                                    }), (0, CD.jsx)("span", {
                                      children: DD.duration > 0 ? ZT(DD.duration, DD.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, CD.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, CD.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === ED ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === ED ? Tm(TD.current) : (TD.current = ED, Tm(0))
                                    },
                                    children: (0, CD.jsx)(jD, {
                                      name: "volume",
                                      className: kD()({
                                        Muted: 0 === ED
                                      })
                                    })
                                  }), (0, CD.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ED,
                                    "aria-label": "Volume",
                                    onChange: DD => {
                                      Tm(Number(DD.target.value))
                                    }
                                  })]
                                }), (0, CD.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var ED;
                                    null === (ED = document.querySelector(`[data-docs-track="${CSS.escape(Yc(DD.name,DD.isSong))}"]`)) || void 0 === ED || ED.focus(), nm()
                                  },
                                  children: (0, CD.jsx)(jD, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var dT = aD(44);
                          const Dv = "docsTheme",
                            Ev = window.matchMedia("(prefers-color-scheme: light)");

                          function av(DD) {
                            let {
                              theme: ED,
                              onChange: aD
                            } = DD;
                            const cD = "dark" === ED ? "light" : "dark";
                            return (0, CD.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${cD} theme`,
                              title: `Switch to ${cD} theme`,
                              onClick: () => {
                                aD(cD)
                              },
                              children: (0, CD.jsx)(jD, {
                                name: "dark" === ED ? "moon" : "sun"
                              })
                            })
                          }
                          const cv = "https://github.com/Bloxdy/code-api",
                            mv = "https://discord.gg/playbloxd",
                            kv = 180,
                            Tv = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function vv(DD) {
                            let {
                              basePath: ED,
                              activePage: aD,
                              embedded: cD,
                              onNavigate: mD
                            } = DD;
                            return (0, CD.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: xm(aD.section, cD).map((DD => (0, CD.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, CD.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: DD.title
                                }), DD.links.map((DD => {
                                  var cD;
                                  let {
                                    pageId: vD,
                                    label: nD
                                  } = DD;
                                  const sD = NE(vD);
                                  return (0, CD.jsxs)(TD.e, {
                                    to: rE(ED, sD),
                                    className: kD()("DocsNavLink", {
                                      Active: sD.id === aD.id
                                    }),
                                    "aria-current": sD.id === aD.id ? "page" : void 0,
                                    onClick: mD,
                                    children: [(0, CD.jsx)(jD, {
                                      name: sD.icon
                                    }), (0, CD.jsxs)("span", {
                                      children: [null !== (cD = null !== nD && void 0 !== nD ? nD : sD.navTitle) && void 0 !== cD ? cD : sD.title, sD.badge && (0, CD.jsx)(wa, {
                                        label: sD.badge.label
                                      })]
                                    })]
                                  }, sD.id)
                                }))]
                              }, DD.key)))
                            })
                          }

                          function nv(DD) {
                            let {
                              basePath: ED,
                              page: aD
                            } = DD;
                            const cD = (mD = aD.section, PE.filter((DD => DD.section === mD)).flatMap((DD => DD.pageIds)));
                            var mD;
                            const kD = cD.indexOf(aD.id),
                              vD = kD > 0 ? NE(cD[kD - 1]) : null,
                              nD = kD < cD.length - 1 ? NE(cD[kD + 1]) : null;
                            return (0, CD.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [vD ? (0, CD.jsxs)(TD.e, {
                                className: "DocsPagerLink Previous",
                                to: rE(ED, vD),
                                children: [(0, CD.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, CD.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: vD.title
                                })]
                              }) : (0, CD.jsx)("span", {}), nD && (0, CD.jsxs)(TD.e, {
                                className: "DocsPagerLink Next",
                                to: rE(ED, nD),
                                children: [(0, CD.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, CD.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: nD.title
                                })]
                              })]
                            })
                          }

                          function sv(DD) {
                            let {
                              basePath: ED,
                              embedded: aD = !1
                            } = DD;
                            const {
                              pageSlug: mD = "",
                              subPageSlug: sD
                            } = (0, vD.z)(), ID = (0, vD.o)(), uD = (0, vD.s)(), yD = (SD = sD ? `${mD}/${sD}` : mD, AE.find((DD => DD.slug === SD)));
                            var SD;
                            const [FD, VD] = function() {
                              const [DD, ED] = (0, cD.useState)((() => {
                                const DD = dT.h.getItem(Dv);
                                return "dark" === DD || "light" === DD ? DD : null
                              })), [aD, mD] = (0, cD.useState)(Ev.matches ? "light" : "dark");
                              return (0, cD.useEffect)((() => {
                                const DD = () => {
                                  mD(Ev.matches ? "light" : "dark")
                                };
                                return Ev.addEventListener("change", DD), () => {
                                  Ev.removeEventListener("change", DD)
                                }
                              }), []), [null !== DD && void 0 !== DD ? DD : aD, DD => {
                                dT.h.setItem(Dv, DD), ED(DD)
                              }]
                            }(), [eD, bD] = (0, cD.useState)(null), [WD, wD] = (0, cD.useState)(!1), [MD, AD] = (0, cD.useState)(!1), [PD, ND] = (0, cD.useState)([]), GD = function(DD, ED) {
                              const [aD, mD] = (0, cD.useState)("");
                              return (0, cD.useEffect)((() => {
                                if (!ED) return;
                                let aD = 0;
                                const cD = () => {
                                    var cD, kD;
                                    aD = 0;
                                    const TD = ED.getBoundingClientRect().top + kv;
                                    let vD = null !== (cD = null === (kD = DD[0]) || void 0 === kD ? void 0 : kD.anchor) && void 0 !== cD ? cD : "";
                                    for (const ED of DD) {
                                      const DD = document.getElementById(ED.anchor);
                                      DD && DD.getBoundingClientRect().top <= TD && (vD = ED.anchor)
                                    }
                                    ED.scrollTop + ED.clientHeight >= ED.scrollHeight - 2 && ED.scrollTop > 0 && DD.length > 0 && (vD = DD[DD.length - 1].anchor), mD(vD)
                                  },
                                  kD = () => {
                                    aD || (aD = requestAnimationFrame(cD))
                                  };
                                return cD(), ED.addEventListener("scroll", kD, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(aD), ED.removeEventListener("scroll", kD)
                                }
                              }), [DD, ED]), aD
                            }(PD, eD), tD = "" === mD && ID.hash ? function(DD) {
                              const ED = (0, rD.r)(DD);
                              if (KE(NE("welcome"), ED)) return null;
                              const aD = Object.hasOwn(QE, ED) ? QE[ED] : null;
                              if (aD) return {
                                page: NE(aD.pageId),
                                anchor: aD.anchor
                              };
                              const cD = NE("readme");
                              return KE(cD, ED) ? {
                                page: cD,
                                anchor: ED
                              } : HE(`#${ED}`)
                            }(ID.hash) : null;
                            (0, cD.useEffect)((() => (nD.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              nD.d.set({
                                musicOnFromPage: !0
                              }), nm()
                            })), []), (0, cD.useEffect)((() => {
                              const DD = DD => {
                                const ED = DD.target;
                                if (ED.closest(".DocsTextDialog")) return;
                                const aD = ED.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(ED.tagName);
                                "k" === DD.key && (DD.metaKey || DD.ctrlKey) || "/" === DD.key && !aD ? (DD.preventDefault(), AD(!0)) : "Escape" === DD.key && wD(!1)
                              };
                              return window.addEventListener("keydown", DD), () => {
                                window.removeEventListener("keydown", DD)
                              }
                            }), []);
                            const KD = (0, cD.useRef)(null);
                            (0, cD.useLayoutEffect)((() => {
                              var DD, ED;
                              if (!eD) return;
                              const aD = KD.current === ID.pathname;
                              KD.current = ID.pathname;
                              const cD = (0, rD.r)(ID.hash),
                                mD = cD ? document.getElementById(cD) : null;
                              if (null === (DD = eD.querySelector(".DocsTargeted")) || void 0 === DD || DD.classList.remove("DocsTargeted"), null === mD || void 0 === mD || null === (ED = mD.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === ED || ED.classList.add("DocsTargeted"), mD) {
                                var kD;
                                const DD = mD.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (kD = mD.closest(".DocsChangelogEntry")) && void 0 !== kD ? kD : mD).scrollIntoView({
                                  block: DD ? "center" : "start",
                                  behavior: aD ? "smooth" : "auto"
                                })
                              } else aD || eD.scrollTo({
                                top: 0
                              })
                            }), [eD, ID.pathname, ID.hash, ID.key]);
                            const HD = (0, cD.useCallback)((() => {
                                wD(!1)
                              }), []),
                              QD = (0, cD.useCallback)((DD => {
                                uD({
                                  hash: DD
                                })
                              }), [uD]);
                            if (tD) return (0, CD.jsx)(vD.c, {
                              replace: !0,
                              to: rE(ED, tD.page, tD.anchor)
                            });
                            if (!yD) return (0, CD.jsx)(vD.c, {
                              replace: !0,
                              to: ED
                            });
                            const qD = aD ? "div" : "main",
                              BD = Lm[yD.section];
                            return (0, CD.jsx)(ca.Provider, {
                              value: ED,
                              children: (0, CD.jsx)(ka.Provider, {
                                value: eD,
                                children: (0, CD.jsxs)("div", {
                                  ref: bD,
                                  className: kD()("DocsSite", {
                                    Embedded: aD,
                                    NavOpen: WD
                                  }),
                                  "data-theme": FD,
                                  children: [(0, CD.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, CD.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": WD ? "Close menu" : "Open menu",
                                      "aria-expanded": WD,
                                      onClick: () => {
                                        wD(!WD)
                                      },
                                      children: (0, CD.jsx)(jD, {
                                        name: WD ? "cross" : "menu"
                                      })
                                    }), (0, CD.jsxs)(TD.e, {
                                      to: rE(ED, NE(BD.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, CD.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, CD.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, CD.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: BD.name
                                      })]
                                    }), (0, CD.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        AD(!0)
                                      },
                                      children: [(0, CD.jsx)(jD, {
                                        name: "magnifying-glass"
                                      }), (0, CD.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, CD.jsxs)("kbd", {
                                        children: [Tv ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, CD.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, CD.jsxs)("a", {
                                        href: mv,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, CD.jsx)(jD, {
                                          name: "discord"
                                        }), (0, CD.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === yD.section && (0, CD.jsxs)("a", {
                                        href: cv,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, CD.jsx)(jD, {
                                          name: "external-link"
                                        }), (0, CD.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !aD && (0, CD.jsxs)(TD.e, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, CD.jsx)(jD, {
                                          name: "play"
                                        }), (0, CD.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, CD.jsx)(av, {
                                        theme: FD,
                                        onChange: VD
                                      })]
                                    })]
                                  }), (0, CD.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, CD.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, CD.jsx)(vv, {
                                        basePath: ED,
                                        activePage: yD,
                                        embedded: aD,
                                        onNavigate: HD
                                      })
                                    }), (0, CD.jsx)("div", {
                                      className: "DocsNavScrim",
                                      "data-click-sound": "off",
                                      onClick: HD
                                    }), (0, CD.jsxs)(qD, {
                                      className: "DocsMain",
                                      children: [(0, CD.jsx)(ma.Provider, {
                                        value: yD.section,
                                        children: (0, CD.jsx)(QT, {
                                          page: yD,
                                          onTocChange: ND
                                        }, yD.id)
                                      }), (0, CD.jsx)(nv, {
                                        basePath: ED,
                                        page: yD
                                      })]
                                    }), (0, CD.jsx)("aside", {
                                      className: kD()("DocsToc", {
                                        Timeline: "changelog" === yD.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, CD.jsx)(JT, {
                                        isChangelog: "changelog" === yD.layout,
                                        toc: PD,
                                        activeAnchor: GD,
                                        onNavigate: QD
                                      })
                                    })]
                                  }), (0, CD.jsx)(OT, {}), MD && (0, CD.jsx)(gT, {
                                    basePath: ED,
                                    section: yD.section,
                                    onClose: () => {
                                      AD(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 8598: (DD, ED, aD) => {
                          aD.d(ED, {
                            e: () => kD
                          });
                          var cD = aD(70);
                          let mD = null;

                          function kD() {
                            const [DD, ED] = (0, cD.useState)(null);
                            return (0, cD.useEffect)((() => {
                              let DD = !1;
                              return mD ??= Promise.all([aD.e(103), aD.e(102), aD.e(105), aD.e(104), aD.e(106), aD.e(101), aD.e(39), aD.e(180)]).then((() => aD(43750))), mD.then((aD => {
                                DD || ED(aD)
                              }), (DD => {
                                console.error("Could not load the default textures", DD), mD = null
                              })), () => {
                                DD = !0
                              }
                            }), []), DD
                          }
                        }, 8649: (DD, ED, aD) => {
                          aD.d(ED, {
                            b: () => ID,
                            f: () => uD
                          });
                          var cD = aD(8652),
                            mD = aD(25);
                          const kD = .25,
                            TD = .85,
                            vD = .02,
                            nD = .01;

                          function sD(DD, ED, aD, cD, mD, kD, vD) {
                            const {
                              waveform: nD,
                              pitchHz: sD,
                              attackMs: ID,
                              releaseMs: uD,
                              lowpassHz: yD
                            } = aD, SD = mD + cD.durationMs / 1e3, CD = sD * 2 ** (cD.semitones / 12), FD = DD.createOscillator();
                            FD.type = nD, FD.frequency.setValueAtTime(CD, mD), FD.frequency.exponentialRampToValueAtTime(CD * 2 ** (cD.glideSemitones / 12), SD);
                            const jD = mD + Math.min(ID, cD.durationMs) / 1e3,
                              VD = DD.createGain();
                            VD.gain.setValueAtTime(0, mD), VD.gain.linearRampToValueAtTime(kD, jD), VD.gain.linearRampToValueAtTime(kD * TD, Math.max(jD, SD - uD / 1e3)), VD.gain.linearRampToValueAtTime(0, SD);
                            const eD = [FD];
                            if (null !== yD) {
                              const ED = DD.createBiquadFilter();
                              ED.type = "lowpass", ED.frequency.value = yD, eD.push(ED)
                            }
                            eD.push(VD, ED);
                            for (let TD = 1; TD < eD.length; TD++) eD[TD - 1].connect(eD[TD]);
                            return FD.onended = () => {
                              for (const DD of eD.slice(0, -1)) DD.disconnect();
                              vD()
                            }, FD.start(mD), FD.stop(SD), FD
                          }

                          function ID(DD, ED, aD, cD, mD, TD) {
                            if (0 === cD.length) return TD(), () => {};
                            const ID = kD * aD.volume * mD,
                              uD = DD.createGain();
                            uD.connect(ED);
                            const yD = DD.currentTime + vD,
                              SD = new Set;
                            for (const kD of cD) {
                              const ED = sD(DD, uD, aD, kD, yD + kD.atMs / 1e3, ID * kD.level, (() => {
                                SD.delete(ED), 0 === SD.size && (uD.disconnect(), TD())
                              }));
                              SD.add(ED)
                            }
                            return () => {
                              const ED = DD.currentTime;
                              uD.gain.setTargetAtTime(0, ED, nD);
                              for (const DD of SD) try {
                                DD.stop(ED + 5 * nD)
                              } catch {}
                            }
                          }

                          function uD(DD, ED) {
                            var aD;
                            const kD = cD.Howler.ctx,
                              TD = cD.Howler.masterGain;
                            if (!kD || !TD || !mD.d.get("soundOnFromAd")) return () => {};
                            const vD = cD.Howler;
                            return null === (aD = vD._autoResume) || void 0 === aD || aD.call(vD), ID(kD, TD, DD, ED, mD.d.get("soundVolume"), (() => {
                              var DD;
                              null === (DD = vD._autoSuspend) || void 0 === DD || DD.call(vD)
                            }))
                          }
                        }, 8605: (DD, ED, aD) => {
                          aD.d(ED, {
                            c: () => vD,
                            e: () => mD,
                            f: () => nD,
                            g: () => TD,
                            k: () => kD
                          });
                          var cD = aD(2166);
                          const mD = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            kD = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            TD = `${cD.i} lists every page of the Bloxd Code API docs.`;

                          function vD(DD, ED) {
                            return `${DD.url}${encodeURIComponent(ED.toWellFormed())}`
                          }

                          function nD(DD) {
                            const ED = vD(mD, DD);
                            return ED.length <= 3e4 ? {
                              url: ED,
                              sendsPrompt: !0
                            } : {
                              url: new URL(mD.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 8614: (DD, ED, aD) => {
                          function cD(DD) {
                            return `#${[0,1,2].map((ED=>Math.round(Math.min(255,Math.max(0,DD[ED]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function mD(DD) {
                            return [parseInt(DD.slice(1, 3), 16), parseInt(DD.slice(3, 5), 16), parseInt(DD.slice(5, 7), 16)]
                          }
                          aD.d(ED, {
                            d: () => mD,
                            e: () => cD
                          })
                        }, 8652: (DD, ED, aD) => {
                          aD.r(ED), aD.d(ED, {
                            Howl: () => mD.Howl,
                            Howler: () => mD.Howler,
                            howlerOutput: () => nD,
                            howlerResumed: () => AD,
                            musicOutput: () => WD,
                            readyAudioContext: () => ND,
                            resumeHowler: () => MD,
                            whenAudioOutput: () => jD
                          });
                          var cD, mD = aD(8660),
                            kD = aD(1178),
                            TD = aD(7889);
                          const vD = mD.Howler,
                            nD = vD;

                          function sD() {
                            var DD, ED;
                            if (vD.ctx || !vD.usingWebAudio || "undefined" === typeof AudioContext || !(0, TD.k)()) return;
                            const aD = navigator.audioSession;
                            let cD;
                            "auto" === (null === aD || void 0 === aD ? void 0 : aD.type) && (aD.type = "ambient");
                            try {
                              cD = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const mD = cD.createGain();
                            mD.gain.setValueAtTime(vD._muted ? 0 : null !== (DD = vD._volume) && void 0 !== DD ? DD : 1, cD.currentTime), mD.connect(cD.destination), vD.ctx = cD, vD.masterGain = mD, null === (ED = vD._setup) || void 0 === ED || ED.call(vD)
                          }
                          vD._mobileUnloaded = !0;
                          const ID = vD.volume.bind(mD.Howler);
                          vD.volume = function() {
                            return sD(), ID(...arguments)
                          };
                          const uD = vD.mute.bind(mD.Howler);
                          vD.mute = DD => (sD(), uD(DD));
                          const yD = mD.Howl.prototype,
                            SD = yD.init;
                          yD.init = function(DD) {
                            return sD(), SD.call(this, DD)
                          };
                          let CD = [];
                          const FD = vD._setup;

                          function jD(DD) {
                            vD.ctx && vD.masterGain ? DD() : CD.push(DD)
                          }

                          function VD() {
                            for (; vD._html5AudioPool.length < vD.html5PoolSize;) {
                              const DD = new Audio;
                              DD._unlocked = !0, vD._releaseHtml5Audio(DD)
                            }
                            for (const ED of vD._howls)
                              if (!ED._webAudio)
                                for (const aD of ED._getSoundIds()) {
                                  var DD;
                                  const cD = null === (DD = ED._soundById(aD)) || void 0 === DD ? void 0 : DD._node;
                                  cD && !cD._unlocked && (cD._unlocked = !0, cD.load())
                                }
                          }
                          vD._setup = function() {
                            if (null === FD || void 0 === FD || FD.call(this), vD.ctx && vD.masterGain && CD.length > 0) {
                              const ED = CD;
                              CD = [];
                              for (const aD of ED) try {
                                aD()
                              } catch (DD) {
                                console.error("Audio output waiter failed", DD)
                              }
                            }
                          }, (0, TD.k)() && (vD._unlockAudio = () => {
                            const DD = vD.ctx;
                            if (vD._audioUnlocked || !DD) return;
                            vD.autoUnlock = !1;
                            const ED = DD.createBuffer(1, 1, 22050);
                            vD._scratchBuffer = ED;
                            const aD = new AbortController;
                            let cD = "afterPaint";
                            const mD = () => {
                                var cD;
                                if (vD._audioUnlocked) return;
                                null === (cD = vD._autoResume) || void 0 === cD || cD.call(vD);
                                const mD = DD.createBufferSource();
                                mD.buffer = ED, mD.connect(DD.destination), mD.start(0), DD.resume().catch((() => {})), mD.onended = () => {
                                  mD.disconnect(0), vD._audioUnlocked = !0, aD.abort();
                                  for (const DD of vD._howls) DD._emit("unlock")
                                }
                              },
                              nD = () => {
                                VD(), mD()
                              },
                              sD = ED => {
                                if (VD(), "inTap" === cD) {
                                  if ("running" === DD.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), mD()
                                } else "afterPaint" === cD && (cD = "queued", (0, kD.b)(ED.timeStamp, (() => {
                                  cD = "inTap", mD()
                                })))
                              };
                            for (const kD of ["touchstart", "touchend"]) document.addEventListener(kD, nD, {
                              capture: !0,
                              signal: aD.signal
                            });
                            for (const kD of TD.e) document.addEventListener(kD, sD, {
                              capture: !0,
                              signal: aD.signal
                            })
                          });
                          let eD = 0;
                          const bD = null === (cD = vD._autoSuspend) || void 0 === cD ? void 0 : cD.bind(mD.Howler);

                          function WD() {
                            ND();
                            const {
                              ctx: DD,
                              masterGain: ED
                            } = vD;
                            return DD && ED ? {
                              ctx: DD,
                              destination: ED,
                              holdAwake: DD => {
                                var ED, aD;
                                (eD += DD ? 1 : -1, DD) ? null === (ED = vD._autoResume) || void 0 === ED || ED.call(vD): null === (aD = vD._autoSuspend) || void 0 === aD || aD.call(vD)
                              },
                              sleep: () => {
                                var ED;
                                if (eD > 0 || "suspending" === vD.state || "running" !== DD.state) return;
                                wD(), null === (ED = vD._autoSuspend) || void 0 === ED || ED.call(vD);
                                const aD = vD._suspendTimer;
                                if (null === aD || void 0 === aD) return;
                                clearTimeout(aD), vD._suspendTimer = null, vD.state = "suspending";
                                const cD = () => {
                                  var DD, ED;
                                  (vD.state = "suspended", vD._resumeAfterSuspend) && (delete vD._resumeAfterSuspend, null === (DD = vD._autoResume) || void 0 === DD || DD.call(vD), null === (ED = vD._autoSuspend) || void 0 === ED || ED.call(vD))
                                };
                                DD.suspend().then(cD, cD)
                              },
                              wake: MD
                            } : null
                          }

                          function wD() {
                            vD._suspendTimer && (clearTimeout(vD._suspendTimer), vD._suspendTimer = null)
                          }

                          function MD() {
                            const DD = vD.ctx;
                            if (DD && "running" !== DD.state) {
                              if ("suspending" === vD.state) return vD._resumeAfterSuspend = !0, void DD.resume().catch((() => {}));
                              wD(), DD.resume().then(PD, (() => {}))
                            }
                          }

                          function AD() {
                            "suspending" !== vD.state ? PD() : vD._resumeAfterSuspend = !0
                          }

                          function PD() {
                            var DD;
                            vD.state = "running";
                            for (const ED of vD._howls) ED._emit("resume");
                            null === (DD = vD._autoSuspend) || void 0 === DD || DD.call(vD)
                          }

                          function ND() {
                            var DD;
                            (vD.volume(), vD.ctx && vD.autoUnlock) && (null === (DD = vD._unlockAudio) || void 0 === DD || DD.call(vD))
                          }
                          bD && (vD._autoSuspend = () => eD > 0 ? mD.Howler : bD()), Promise.all([aD.e(267), aD.e(266)]).then((() => aD(14234))).catch((DD => {
                            console.error("Button click sound failed to load", DD)
                          }))
                        }, 8578: (DD, ED, aD) => {
                          aD.d(ED, {
                            $: () => TD,
                            Ab: () => uD,
                            B: () => VD,
                            Bc: () => iD,
                            C: () => rD,
                            Cb: () => ID,
                            Dc: () => xD,
                            E: () => vE,
                            Ec: () => gD,
                            F: () => CD,
                            Fb: () => nD,
                            Gc: () => cE,
                            Ib: () => BD,
                            Ic: () => OD,
                            J: () => XD,
                            Lb: () => sD,
                            Mc: () => DE,
                            N: () => TE,
                            Oc: () => EE,
                            Pb: () => GD,
                            Q: () => jD,
                            Rb: () => ND,
                            Rc: () => oD,
                            Tc: () => LD,
                            U: () => RD,
                            Vb: () => zD,
                            Wc: () => kE,
                            Y: () => JD,
                            Yb: () => lD,
                            _b: () => hD,
                            _c: () => mD,
                            bc: () => fD,
                            bd: () => sE,
                            c: () => PD,
                            db: () => vD,
                            ec: () => YD,
                            g: () => AD,
                            gc: () => mE,
                            hb: () => cD,
                            hc: () => aE,
                            i: () => wD,
                            j: () => MD,
                            kc: () => dD,
                            lb: () => kD,
                            mc: () => UD,
                            n: () => bD,
                            o: () => WD,
                            p: () => FD,
                            pb: () => qD,
                            pc: () => ZD,
                            q: () => QD,
                            qb: () => IE,
                            sb: () => yD,
                            sc: () => pD,
                            t: () => HD,
                            vc: () => tD,
                            wb: () => SD,
                            x: () => nE,
                            yc: () => KD,
                            z: () => eD
                          });
                          const cD = 42,
                            mD = 33.333333333333336,
                            kD = {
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
                            TD = {
                              NotYet: 0,
                              Drawn: 1,
                              Backstop: 2,
                              HeldBackstop: 3
                            },
                            vD = {
                              NotDrawn: 0,
                              Drawn: 1,
                              Paced: 2
                            },
                            nD = {
                              Refused: 0,
                              Drawn: 1,
                              Paced: 2,
                              NotDrawn: 3
                            },
                            sD = {
                              AheadMask: 15,
                              Defaulted: 128,
                              LagsShift: 8,
                              CountMask: 4095
                            },
                            ID = {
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
                            uD = {
                              PlayerBound: 32,
                              JoinPreload: 64,
                              ProgramsAlone: 4096
                            },
                            yD = 22,
                            SD = {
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
                            CD = {
                              Look: 0,
                              Remesh: 1,
                              CameraSet: 2,
                              Break: 3
                            },
                            FD = {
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
                            jD = {
                              Default: 0,
                              Cell: 1,
                              Area: 2,
                              Type: 3
                            },
                            VD = {
                              Length: 1,
                              NotFinite: 2,
                              ZeroDirection: 3,
                              OutOfRange: 4,
                              UnknownKind: 5
                            },
                            eD = {
                              SetCamDir: 1,
                              SetCameraZoom: 2,
                              PlayerZoom: 3,
                              ForcedDirection: 4,
                              ScriptedPose: 449
                            },
                            bD = {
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
                            WD = {
                              LabLow: 0,
                              Default: 1,
                              High: 2,
                              LowPack: 3,
                              Phone: 4,
                              PhoneLowPack: 5
                            },
                            wD = {
                              LowPack: 0,
                              Phone: 0,
                              PhoneLowPack: 0
                            },
                            MD = 16,
                            AD = 524288,
                            PD = 1048576,
                            ND = 8,
                            GD = 1,
                            tD = {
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
                            KD = {
                              Empty: 1,
                              OldGeneration: 2,
                              Waiting: 4,
                              KeptLast: 8
                            },
                            HD = 6,
                            QD = 1,
                            rD = {
                              SetCamDir: 0,
                              Forced: 1,
                              ScriptedTake: 2,
                              ScriptedPose: 3,
                              ScriptedRelease: 4
                            },
                            qD = {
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
                            BD = {
                              Frame: 1,
                              Open: 2,
                              Close: 3
                            },
                            JD = {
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
                            RD = {
                              EntityInfo: 1,
                              EntityTable: 2,
                              CoreErrors: 4,
                              Other: 8,
                              NetSession: 16,
                              ItemsUi: 32,
                              PlayerHud: 64,
                              GameCalls: 128
                            },
                            XD = 4,
                            oD = 4,
                            LD = 65535,
                            xD = {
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
                            iD = {
                              Busy: 0,
                              Range: 1,
                              OtherBody: 2,
                              TooLarge: 3,
                              Corrupt: 4,
                              Ended: 5
                            },
                            zD = 88,
                            fD = 0,
                            lD = 24,
                            hD = 48,
                            YD = 80,
                            UD = {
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
                            pD = {
                              ToggleRecording: 0,
                              SaveClip: 1,
                              ViewerOpened: 2,
                              ViewerClosed: 3
                            },
                            gD = {
                              Clip: 0,
                              Recording: 1,
                              Edited: 2
                            },
                            ZD = {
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
                            OD = {
                              Cleared: 0,
                              Text: 1,
                              Int: 2,
                              Double: 3
                            },
                            dD = 65535,
                            DE = {
                              FlyingText: 1,
                              PlayerKilled: 2,
                              Killfeed: 3
                            },
                            EE = {
                              None: 0,
                              Paused: 1,
                              Playing: 2,
                              Cropping: 3,
                              Loading: 4
                            },
                            aE = 2,
                            cE = {
                              UiText: 0,
                              Environment: 6,
                              Hud: 12,
                              Count: 19
                            },
                            mE = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
                            kE = {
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
                            TE = {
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
                            vE = {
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
                            nE = 8,
                            sE = {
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
                            IE = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
                        }, 8559: (DD, ED, aD) => {
                          aD.d(ED, {
                            A: () => GD,
                            E: () => tD,
                            F: () => KD,
                            G: () => eD,
                            H: () => TD,
                            I: () => vD,
                            K: () => ND,
                            c: () => PD,
                            e: () => WD,
                            h: () => QD,
                            l: () => HD,
                            n: () => VD,
                            q: () => MD,
                            s: () => bD,
                            w: () => wD
                          });
                          var cD = aD(8568);
                          const mD = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let kD = mD;

                          function TD(DD) {
                            kD = null !== DD && void 0 !== DD ? DD : mD
                          }

                          function vD() {
                            return kD
                          }
                          const nD = new Set,
                            sD = new Set;
                          let ID = -1;
                          const uD = new Set,
                            yD = new Set;
                          let SD = 0,
                            CD = 0;
                          const FD = new Set,
                            jD = new Set;

                          function VD(DD) {
                            return nD.add(DD), () => {
                              nD.delete(DD)
                            }
                          }

                          function eD(DD, ED) {
                            for (const cD of nD) try {
                              cD(DD)
                            } catch (aD) {
                              ED(aD)
                            }
                          }

                          function bD(DD) {
                            return sD.add(DD), () => {
                              sD.delete(DD)
                            }
                          }

                          function WD(DD, ED) {
                            const aD = ID < 0 ? 0 : DD - ID;
                            ID = DD;
                            for (const mD of sD) try {
                              mD(aD)
                            } catch (cD) {
                              ED(cD)
                            }
                          }

                          function wD(DD) {
                            return uD.add(DD), () => {
                              uD.delete(DD)
                            }
                          }

                          function MD(DD) {
                            return yD.add(DD), () => {
                              yD.delete(DD)
                            }
                          }
                          let AD = 0;

                          function PD(DD) {
                            AD += DD
                          }

                          function ND() {
                            const DD = AD;
                            return AD = 0, DD
                          }

                          function GD(DD) {
                            return FD.add(DD), () => {
                              FD.delete(DD)
                            }
                          }

                          function tD(DD) {
                            return jD.add(DD), () => {
                              jD.delete(DD)
                            }
                          }

                          function KD() {
                            SD = 0, CD = 0, ID = -1
                          }

                          function HD(DD, ED) {
                            if ("paced" === DD) return CD += ED, null;
                            if ("drawn" !== DD && "skipped" !== DD) return null;
                            const aD = ED + CD;
                            return CD = 0, aD
                          }

                          function QD(DD, ED, aD, mD) {
                            const kD = (0, cD.g)(ED),
                              TD = DD > 0 ? performance.now() : 0;
                            for (let cD = 0; cD < DD; cD++)
                              for (const DD of FD) try {
                                DD()
                              } catch (vD) {
                                mD(vD)
                              }
                            if (DD > 0 && PD(performance.now() - TD), null !== aD) {
                              for (const DD of uD) try {
                                DD(aD)
                              } catch (vD) {
                                mD(vD)
                              }
                              SD += aD
                            }
                            if ("drawn" === ED) {
                              const DD = SD;
                              SD = 0;
                              for (const ED of yD) try {
                                ED(DD)
                              } catch (vD) {
                                mD(vD)
                              }
                            }
                            for (const cD of jD) try {
                              cD(DD, kD)
                            } catch (vD) {
                              mD(vD)
                            }
                          }
                        }, 8582: (DD, ED, aD) => {
                          aD.d(ED, {
                            d: () => nD,
                            f: () => kD,
                            h: () => vD
                          });
                          var cD = aD(4936),
                            mD = aD(8590);

                          function kD(DD) {
                            let {
                              action: ED,
                              flags: aD
                            } = DD;
                            return "mid-fire" === ED && 0 !== (aD & cD.b.AltLeftClick)
                          }
                          const TD = new Set;

                          function vD(DD) {
                            return TD.add(DD), () => {
                              TD.delete(DD)
                            }
                          }

                          function nD(DD) {
                            const ED = mD.c[255 & DD];
                            if (void 0 === ED) return;
                            const aD = DD >>> 8 & 255,
                              kD = {
                                action: ED,
                                down: 0 !== (aD & cD.b.Down),
                                flags: aD,
                                press: DD >>> 16
                              };
                            for (const cD of TD) cD(kD)
                          }
                        }, 8590: (DD, ED, aD) => {
                          aD.d(ED, {
                            c: () => mD,
                            f: () => kD,
                            i: () => TD,
                            j: () => cD,
                            k: () => vD
                          });
                          const cD = {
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
                            mD = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            kD = {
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
                            TD = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            vD = [16]
                        }, 8351: (DD, ED, aD) => {
                          aD.d(ED, {
                            d: () => vD,
                            h: () => TD,
                            l: () => sD
                          });
                          var cD = aD(4936),
                            mD = aD(4945);
                          const kD = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function TD(DD) {
                            return DD instanceof HTMLElement && (!!(DD.isContentEditable || DD instanceof HTMLTextAreaElement || DD instanceof HTMLSelectElement) || DD instanceof HTMLInputElement && !kD.has(DD.type))
                          }

                          function vD(DD) {
                            let ED = null;
                            const aD = aD => {
                                const mD = TD(aD);
                                mD !== ED && (ED = mD, DD(cD.g.UiCapture, cD.x.Keyboard, 0, 0, mD ? cD.x.Keyboard : 0))
                              },
                              mD = DD => {
                                aD(DD.target)
                              },
                              kD = DD => {
                                aD(DD.relatedTarget)
                              },
                              vD = () => {
                                aD(document.activeElement)
                              },
                              nD = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", mD, nD), document.addEventListener("focusout", kD, nD), document.addEventListener("keydown", vD, nD), aD(document.activeElement), () => {
                              document.removeEventListener("focusin", mD, nD), document.removeEventListener("focusout", kD, nD), document.removeEventListener("keydown", vD, nD)
                            }
                          }
                          const nD = new Map;

                          function sD(DD, ED) {
                            var aD;
                            let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            nD.set(cD, (null !== (aD = nD.get(cD)) && void 0 !== aD ? aD : 0) & ~DD | ED & DD);
                            let kD = 0;
                            for (const mD of nD.values()) kD |= mD;
                            return (0, mD.A)(DD, kD & DD)
                          }
                        }, 8662: (DD, ED, aD) => {
                          function cD(DD) {
                            return {
                              notAfter: DD
                            }
                          }
                          aD.d(ED, {
                            c: () => nD,
                            g: () => sD,
                            i: () => vD,
                            j: () => cD,
                            l: () => mD,
                            p: () => kD,
                            t: () => TD,
                            v: () => ID,
                            z: () => uD
                          });
                          const mD = cD("\\w$."),
                            kD = cD("\\w.,");

                          function TD(DD) {
                            return ED => nD(ED, DD)
                          }

                          function vD(DD) {
                            return ED => !DD.test(ED.input.slice(0, ED.index))
                          }

                          function nD(DD, ED) {
                            return DD.index > 0 && new RegExp(`[${ED}]`).test(DD.input[DD.index - 1])
                          }

                          function sD(DD, ED, aD) {
                            return function(DD) {
                              return void 0 !== DD && "function" !== typeof DD
                            }(aD) ? function(DD, ED, aD) {
                              const cD = ED.flags.replace(/[gy]/g, ""),
                                mD = new RegExp(`[^${aD}](?:${ED.source})`, `${cD}g`),
                                kD = [],
                                TD = aD => {
                                  const cD = aD.index + aD[0].length;
                                  return ("" === aD[0] ? yD(DD, ED, cD) : cD) - 1
                                },
                                vD = new RegExp(`(?:${ED.source})`, `${cD}y`).exec(DD);
                              if (vD) {
                                if (kD.push(vD), !ED.global) return kD;
                                mD.lastIndex = TD(vD)
                              }
                              for (let nD = mD.exec(DD); nD; nD = mD.exec(DD)) {
                                const aD = yD(DD, ED, nD.index) - nD.index;
                                if (nD[0] = nD[0].slice(aD), nD.index += aD, kD.push(nD), !ED.global) break;
                                mD.lastIndex = TD(nD)
                              }
                              return kD
                            }(DD, ED, aD.notAfter) : function(DD, ED, aD) {
                              const cD = new RegExp(ED.source, `${ED.flags.replace(/[gy]/g,"")}g`),
                                mD = [];
                              for (let kD = cD.exec(DD); kD; kD = cD.exec(DD))
                                if (!aD || aD(kD)) {
                                  if (mD.push(kD), !ED.global) break;
                                  "" === kD[0] && (cD.lastIndex = yD(DD, ED, cD.lastIndex))
                                } else cD.lastIndex = yD(DD, ED, kD.index);
                              return mD
                            }(DD, ED, aD)
                          }

                          function ID(DD, ED, aD, cD) {
                            let mD = "",
                              kD = 0;
                            for (const TD of sD(DD, ED, aD)) mD += DD.slice(kD, TD.index) + cD(TD), kD = TD.index + TD[0].length;
                            return mD + DD.slice(kD)
                          }

                          function uD(DD, ED, aD) {
                            const cD = [];
                            let mD = 0;
                            for (const kD of sD(DD, ED, aD)) cD.push(DD.slice(mD, kD.index)), mD = kD.index + kD[0].length;
                            return [...cD, DD.slice(mD)]
                          }

                          function yD(DD, ED, aD) {
                            var cD;
                            return aD + (ED.unicode && (null !== (cD = DD.codePointAt(aD)) && void 0 !== cD ? cD : 0) > 65535 ? 2 : 1)
                          }
                        }, 8619: (DD, ED, aD) => {
                          aD.d(ED, {
                            e: () => cD
                          });
                          const cD = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 8510: DD => {
                          DD.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 8522: DD => {
                          DD.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 8515: DD => {
                          DD.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const DD in modules) Object.freeze(modules[DD]);