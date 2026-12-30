export const id = 110;
export const ids = [110, 134];
export const modules = {
    8540: (KK, wK, iK) => {
        iK.r(wK), iK.d(wK, {
          default: () => WV
        });
        var pK = iK(59),
          aK = iK(1340),
          AK = iK.n(aK),
          XK = iK(2032),
          VK = iK(2037),
          rK = iK(26),
          QK = iK(78),
          WK = iK(8549),
          UK = iK(8559),
          vK = iK(8568),
          sK = iK(6135),
          jK = iK(1368);
        const tK = "/textures/docs/icons";

        function RK(KK) {
          let {
            name: wK,
            isTinted: iK,
            className: pK,
            style: aK
          } = KK;
          const XK = `${tK}/${wK}.png`;
          return iK ? (0, jK.jsxs)("span", {
            className: AK()("DocsPixelIcon", "Tinted", pK),
            "aria-hidden": "true",
            style: aK,
            children: [(0, jK.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${XK}")`,
                WebkitMaskImage: `url("${XK}")`
              }
            }), (0, jK.jsx)("img", {
              src: XK,
              alt: ""
            })]
          }) : (0, jK.jsx)("img", {
            className: AK()("DocsPixelIcon", pK),
            src: XK,
            alt: "",
            "aria-hidden": "true",
            style: aK
          })
        }
        const cK = 1500;

        function PK() {
          const [KK, wK] = (0, pK.useState)(null);
          (0, pK.useEffect)((() => {
            if (null === KK) return;
            const iK = setTimeout((() => {
              wK(null)
            }), cK);
            return () => {
              clearTimeout(iK)
            }
          }), [KK]);
          return [KK, KK => {
            (0, sK.h)(KK).then((() => {
              wK({
                text: KK,
                failed: !1
              })
            }), (iK => {
              console.error("Could not copy to the clipboard", iK), wK({
                text: KK,
                failed: !0
              })
            }))
          }]
        }

        function uK(KK) {
          let {
            text: wK,
            label: iK,
            className: pK
          } = KK;
          const [aK, XK] = PK(), VK = !1 === (null === aK || void 0 === aK ? void 0 : aK.failed);
          return (0, jK.jsxs)("button", {
            type: "button",
            className: AK()("DocsCopyButton", pK, {
              Copied: VK
            }),
            title: "Copy to clipboard",
            "aria-label": iK ? void 0 : `Copy ${wK}`,
            onClick: KK => {
              KK.stopPropagation(), XK(wK)
            },
            children: [(0, jK.jsx)(RK, {
              name: VK ? "check" : "copy"
            }), iK && (0, jK.jsx)("span", {
              children: VK ? "Copied" : null !== aK && void 0 !== aK && aK.failed ? "Copy failed" : iK
            })]
          })
        }
        const YK = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          qK = new RegExp(`(?:${YK}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function gK(KK, wK) {
          let iK = "",
            pK = 0;
          for (; pK < KK.length;) {
            var aK;
            const AK = null !== (aK = KK[pK - 1]) && void 0 !== aK ? aK : " ",
              XK = !/[\w`#.]/.test(AK) ? IK(KK, pK, wK) : 0;
            XK > 0 ? (iK += `\`${KK.slice(pK,pK+XK)}\``, pK += XK) : (iK += KK[pK], pK++)
          }
          return iK
        }

        function IK(KK, wK, iK) {
          var pK;
          const aK = KK.slice(wK),
            AK = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(aK);
          if (AK) return AK[0].length;
          const XK = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(aK);
          if (XK) return XK[0].length;
          qK.lastIndex = 0;
          const VK = qK.exec(aK);
          if (VK) return VK[0].length + HK(aK, VK[0].length);
          const rK = /^!?([A-Za-z_]\w*)/.exec(aK);
          if (!rK) return 0;
          const QK = rK[1],
            WK = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(QK);
          let UK = rK[0].length;
          if ((WK || /^[a-z]/.test(QK)) && "*" === aK[UK] && !/\w/.test(null !== (pK = aK[UK + 1]) && void 0 !== pK ? pK : "")) return UK + 1;
          const vK = /^<[\w<>, ]*>/.exec(aK.slice(UK)),
            sK = UK + (vK && iK.has(QK) ? vK[0].length : 0),
            jK = HK(aK, sK);
          if (jK > 0 && (WK || iK.has(QK))) UK = sK + jK;
          else if (!WK && ! function(KK, wK) {
              return wK.has(KK) && !LK.has(KK) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(KK)
            }(QK, iK)) return 0;
          const tK = /^(?:\.[A-Za-z_]\w*)+/.exec(aK.slice(UK));
          return UK + (tK ? tK[0].length : 0)
        }
        const LK = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function HK(KK, wK) {
          if ("(" !== KK[wK]) return 0;
          let iK = 0;
          for (let pK = wK; pK < KK.length; pK++)
            if ("(" === KK[pK]) iK++;
            else if (")" === KK[pK] && (iK--, 0 === iK)) return pK - wK + 1;
          return 0
        }

        function hK(KK, wK) {
          const iK = [];
          let pK = [],
            aK = [],
            AK = !1;
          const XK = () => {
              pK.length > 0 && (iK.push(gK(pK.join(" "), wK)), pK = [])
            },
            VK = () => {
              aK.length > 0 && (iK.push(aK.map((KK => `- ${gK(KK,wK)}`)).join("\n")), aK = []), AK = !1
            };
          for (const rK of KK) {
            const KK = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(rK);
            "" === rK.trim() ? (XK(), VK()) : rK.startsWith("- ") ? (XK(), aK.push(rK.slice(2))) : KK ? (XK(), aK.push(`**${KK[1]}**: ${KK[2]}`)) : /^\s/.test(rK) && aK.length > 0 ? aK[aK.length - 1] += ` ${rK.trim()}` : AK ? aK.push(rK) : /^\w+:$/.test(rK) && 0 === pK.length ? (VK(), pK.push(rK), XK(), AK = !0) : (VK(), pK.push(rK))
          }
          return XK(), VK(), iK.join("\n\n")
        }
        WK.c.registerLanguage("javascript", UK.c), WK.c.registerLanguage("typescript", vK.c), WK.c.registerLanguage("wgsl", (function(KK) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [KK.C_LINE_COMMENT_MODE, KK.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${YK}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const NK = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          bK = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          CK = 24;

        function DK(KK) {
          let {
            code: wK,
            lang: iK,
            compact: aK = !1
          } = KK;
          const XK = (0, pK.useMemo)((() => function(KK, wK) {
              const iK = NK[wK];
              return iK ? WK.c.highlight(KK, {
                language: iK
              }).value : KK.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(wK, iK)), [wK, iK]),
            VK = wK.split("\n").length,
            rK = !aK && VK > CK + 6,
            [QK, UK] = (0, pK.useState)(!1),
            vK = NK[iK];
          return (0, jK.jsxs)("div", {
            className: AK()("DocsCodeBlock", {
              Compact: aK,
              Collapsed: rK && !QK
            }),
            children: [!aK && (0, jK.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, jK.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: vK ? bK[vK] : "Text"
              }), (0, jK.jsx)(uK, {
                text: wK,
                label: "Copy"
              })]
            }), (0, jK.jsx)("pre", {
              children: (0, jK.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: XK
                }
              })
            }), rK && (0, jK.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": QK,
              onClick: () => {
                UK(!QK)
              },
              children: [(0, jK.jsx)(RK, {
                name: QK ? "chevron-up" : "chevron-down"
              }), QK ? "Show less" : `Show all ${VK} lines`]
            })]
          })
        }
        var JK = iK(8605);
        var MK = iK(8570);
        const OK = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function dK(KK) {
          const wK = new Map;
          let iK, pK = [],
            aK = !1;
          const AK = () => {
            iK && wK.set(iK.name, iK.lines.join("\n").trimEnd())
          };
          for (const XK of KK.split("\n")) {
            const KK = XK.match(OK);
            aK || XK.startsWith("/*") ? (aK || (AK(), iK = void 0), pK.push(XK), aK = !XK.includes("*/")) : KK ? (AK(), iK = {
              name: KK[1],
              lines: [...pK, XK]
            }, pK = []) : iK && (XK.startsWith(" ") || XK.startsWith("\t") || /^[}\])|]/.test(XK)) ? iK.lines.push(XK) : iK && "" !== XK.trim() && (AK(), iK = void 0)
          }
          return AK(), wK
        }
        var fK = iK(8591),
          eK = iK(8598),
          oK = iK(8601);
        const FK = "# Block Textures\n\nThe 1034 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane, Black One Way Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane, Blue One Way Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane, Brown One Way Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane, Cyan One Way Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane, Gray One Way Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane, Green One Way Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane, Light Blue One Way Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane, Light Gray One Way Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane, Lime One Way Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane, Magenta One Way Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane, Orange One Way Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane, Pink One Way Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane, Purple One Way Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane, Red One Way Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane, White One Way Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane, Yellow One Way Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassBlack`               | `one_way_glass_black.png`                     | Black One Way Glass |\n| `bloxdTextureIdOneWayGlassBlue`                | `one_way_glass_blue.png`                      | Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassBrown`               | `one_way_glass_brown.png`                     | Brown One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOneWayGlassCyan`                | `one_way_glass_cyan.png`                      | Cyan One Way Glass |\n| `bloxdTextureIdOneWayGlassGray`                | `one_way_glass_gray.png`                      | Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassGreen`               | `one_way_glass_green.png`                     | Green One Way Glass |\n| `bloxdTextureIdOneWayGlassLightBlue`           | `one_way_glass_light_blue.png`                | Light Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassLightGray`           | `one_way_glass_light_gray.png`                | Light Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassLime`                | `one_way_glass_lime.png`                      | Lime One Way Glass |\n| `bloxdTextureIdOneWayGlassMagenta`             | `one_way_glass_magenta.png`                   | Magenta One Way Glass |\n| `bloxdTextureIdOneWayGlassOrange`              | `one_way_glass_orange.png`                    | Orange One Way Glass |\n| `bloxdTextureIdOneWayGlassPink`                | `one_way_glass_pink.png`                      | Pink One Way Glass |\n| `bloxdTextureIdOneWayGlassPurple`              | `one_way_glass_purple.png`                    | Purple One Way Glass |\n| `bloxdTextureIdOneWayGlassRed`                 | `one_way_glass_red.png`                       | Red One Way Glass |\n| `bloxdTextureIdOneWayGlassWhite`               | `one_way_glass_white.png`                     | White One Way Glass |\n| `bloxdTextureIdOneWayGlassYellow`              | `one_way_glass_yellow.png`                    | Yellow One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          ZK = "bloxdTextureId",
          xK = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let yK = null;

        function zK() {
          return yK ??= function(KK) {
            var wK, iK;
            const pK = KK.replace(/\r\n/g, "\n").split("\n"),
              aK = pK.findIndex((KK => KK.startsWith("|")));
            if (-1 === aK) throw new Error("BLOCK_TEXTURES.md has no table");
            const AK = pK.slice(0, aK),
              XK = null === (wK = /^# (.+)$/.exec(null !== (iK = AK[0]) && void 0 !== iK ? iK : "")) || void 0 === wK ? void 0 : wK[1];
            if (!XK) throw new Error("BLOCK_TEXTURES.md has no title");
            const VK = pK.slice(aK + 2).filter((KK => KK.startsWith("|"))).map((KK => {
              var wK;
              const iK = xK.exec(KK);
              if (!iK) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${KK}`);
              return {
                name: iK[1],
                file: iK[2],
                frames: null !== (wK = iK[3]) && void 0 !== wK ? wK : iK[4] ? `to ${iK[4]}` : null,
                blocks: iK[5]
              }
            }));
            return {
              title: XK,
              intro: AK.slice(1).join("\n").trim(),
              textures: VK
            }
          }(FK), yK
        }

        function SK() {
          return zK().textures
        }

        function mK(KK) {
          return `texture-${KK.slice(ZK.length)}`
        }
        const TK = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function GK(KK) {
          return /^fn\b/.test(KK) ? "fn" : /^struct\b/.test(KK) ? "struct" : "const"
        }
        const EK = /^fn (bloxd\w+)\(/;

        function kK(KK) {
          return KK.replace(/^\/\/ ?/, "")
        }

        function lK(KK) {
          const wK = KK.replace(/\r\n/g, "\n").split("\n"),
            iK = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let pK = [],
            aK = null,
            AK = null,
            XK = -2,
            VK = 0;
          const rK = (KK, wK, VK, rK, QK) => {
            const WK = iK.declarations.at(-1);
            var UK;
            "fn" !== KK || null !== aK || 0 !== pK.length || "fn" !== (null === WK || void 0 === WK ? void 0 : WK.kind) || !WK.names.includes(wK) && XK !== rK - 1 || WK.condition !== AK ? (iK.declarations.push({
              kind: KK,
              names: [wK],
              doc: null !== (UK = aK) && void 0 !== UK ? UK : [],
              notes: pK,
              code: VK,
              condition: AK
            }), pK = []) : (WK.code.push(...XK === rK - 1 ? [] : [""], ...VK), WK.names.includes(wK) || WK.names.push(wK));
            aK = null, XK = QK
          };
          for (; VK < wK.length;) {
            const KK = wK[VK];
            if (KK.startsWith("//")) {
              var QK;
              const KK = VK,
                AK = [];
              for (; VK < wK.length && wK[VK].startsWith("//");) AK.push(kK(wK[VK])), VK++;
              if (AK.every((KK => EK.test(KK)))) {
                AK.forEach(((wK, iK) => {
                  rK("hook", EK.exec(wK)[1], [wK], KK + iK, KK + iK)
                }));
                continue
              }
              const XK = null !== (QK = wK[VK]) && void 0 !== QK ? QK : "";
              "" === XK.trim() || XK.startsWith("#") ? 0 === iK.declarations.length && 0 === pK.length && "" === XK.trim() ? iK.intro.push(AK) : pK.push(AK) : aK = AK;
              continue
            }
            if ("" === KK.trim()) {
              VK++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(KK)) {
              AK = KK.trim(), VK++;
              continue
            }
            if ("#endif" === KK.trim()) {
              AK = null, VK++;
              continue
            }
            const XK = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(KK);
            if (XK) {
              var WK;
              aK = XK[2] ? [XK[2]] : null !== (WK = aK) && void 0 !== WK ? WK : [], rK("define", XK[1], [`#define ${XK[1]}`], VK, VK), VK++;
              continue
            }
            const UK = TK.exec(KK);
            if (!UK) throw new Error(`Unexpected line ${VK+1} of a kit .wgsl file: ${KK}`);
            const vK = VK,
              sK = [KK],
              jK = !KK.endsWith("{");
            if (!jK)
              do {
                if (VK++, VK >= wK.length) throw new Error(`${UK[1]}, from line ${vK+1}, never closes`);
                sK.push(wK[VK])
              } while ("}" !== wK[VK]);
            const tK = jK ? [KK.replace(/\s*\{ \.\.\. \}$/, "")] : sK;
            rK(GK(KK), UK[1], tK, vK, VK), VK++
          }
          return iK.endNotes = pK, iK
        }

        function nK(KK) {
          const wK = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? KK.doc.map((KK => `// ${KK}`)) : [], ...KK.code];
          return (KK.condition ? [KK.condition, ...wK, "#endif"] : wK).join("\n")
        }

        function BK(KK) {
          var wK, iK, pK;
          const [aK, ...AK] = KK.split(/^(?=## )/m);
          return {
            title: null !== (wK = null === (iK = /^# (.+)$/m.exec(aK)) || void 0 === iK || null === (pK = iK[1]) || void 0 === pK ? void 0 : pK.trim()) && void 0 !== wK ? wK : "",
            intro: aK.replace(/^# .+\n/m, "").trim(),
            groups: AK.map((KK => {
              var wK;
              const iK = KK.indexOf("\n"),
                pK = KK.slice(3, -1 === iK ? void 0 : iK).trim();
              let aK = -1 === iK ? "" : KK.slice(iK + 1);
              const AK = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(aK);
              return AK && (aK = aK.slice(AK[0].length)), {
                heading: pK,
                from: AK ? null !== (wK = AK[1]) && void 0 !== wK ? wK : "end" : null,
                prose: aK.trim()
              }
            }))
          }
        }

        function Kw(KK) {
          var wK;
          const {
            guide: iK,
            declarations: pK,
            functionNames: aK
          } = KK, AK = KK => KK.map((KK => hK(KK, aK))), XK = new Map;
          let VK = -1;
          for (const vK of iK.groups) {
            if (null === vK.from || "end" === vK.from) continue;
            const KK = pK.findIndex((KK => KK.names.includes(vK.from)));
            if (-1 === KK) throw new Error(`"${iK.title}" starts its group "${vK.heading}" at ${vK.from}, which it doesn't show`);
            if (KK <= VK) throw new Error(`"${iK.title}"'s group "${vK.heading}" starts before the group above it`);
            XK.set(vK.heading, KK), VK = KK
          }
          if (pK.length > 0 && (0 === XK.size || 0 !== Math.min(...XK.values()))) throw new Error(`"${iK.title}" has no group for ${pK[0].names[0]}`);
          const rK = [...XK.values()].sort(((KK, wK) => KK - wK)),
            QK = [];
          for (const vK of iK.groups) {
            const wK = [`## ${vK.heading}`];
            var WK;
            if ("end" === vK.from) wK.push(...AK(null !== (WK = KK.endNotes) && void 0 !== WK ? WK : []));
            const iK = XK.get(vK.heading),
              aK = [];
            if (void 0 !== iK) {
              const XK = rK.find((KK => KK > iK));
              pK.slice(iK, XK).forEach(((iK, pK) => {
                var XK, VK;
                0 === pK && wK.push(...AK(iK.notes), ...AK(null !== (XK = null === (VK = KK.groupNotes) || void 0 === VK ? void 0 : VK.call(KK, iK)) && void 0 !== XK ? XK : []));
                aK.push(ww(iK, 0 === pK ? [] : iK.notes, KK))
              }))
            }
            wK.push(vK.prose, ...aK), QK.push(wK.filter(Boolean).join("\n\n"))
          }
          const UK = [iK.intro, ...AK(null !== (wK = KK.intro) && void 0 !== wK ? wK : [])];
          return [`# ${iK.title}`, UK.filter(Boolean).join("\n\n"), ...QK].join("\n\n") + "\n"
        }

        function ww(KK, wK, iK) {
          var pK, aK;
          const AK = null !== (pK = null === (aK = iK.source) || void 0 === aK ? void 0 : aK.call(iK, KK)) && void 0 !== pK ? pK : nK(KK),
            XK = [KK.doc, ...wK].filter((KK => KK.length > 0)).map((KK => hK(KK, iK.functionNames)));
          return [`### ${KK.names.join(", ")}`, `\`\`\`wgsl\n${AK}\n\`\`\``, ...XK].join("\n\n")
        }
        const iw = new WeakMap;

        function pw(KK) {
          let wK = iw.get(KK);
          if (!wK) {
            wK = {
              intro: [],
              cards: []
            };
            for (const iK of KK.blocks) "heading" === iK.kind && 3 === iK.level ? wK.cards.push({
              heading: iK,
              blocks: []
            }) : wK.cards.length > 0 ? wK.cards[wK.cards.length - 1].blocks.push(iK) : wK.intro.push(iK);
            iw.set(KK, wK)
          }
          return wK
        }

        function aw(KK, wK, iK) {
          return KK.toLowerCase().includes(iK) || wK.some((KK => (0, JK.h)(KK).toLowerCase().includes(iK)))
        }

        function Aw(KK, wK) {
          const {
            cards: iK
          } = pw(KK);
          return !wK || KK.heading.text.toLowerCase().includes(wK) ? iK : iK.filter((KK => aw(KK.heading.text, KK.blocks, wK)))
        }
        const Xw = "shaders",
          Vw = "shaders";
        let rw = null;

        function Qw() {
          return rw ??= {
            api: lK(fK),
            wgsl: lK(eK),
            defaultPack: lK(oK)
          }, rw
        }

        function Ww() {
          const {
            api: KK,
            wgsl: wK
          } = Qw();
          return new Set([...KK.declarations, ...wK.declarations].filter((KK => "fn" === KK.kind || "hook" === KK.kind)).flatMap((KK => KK.names)))
        }
        const Uw = {
            define: 0,
            const: 1,
            struct: 2
          },
          vw = [{
            id: Xw,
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
            build: KK => {
              const {
                api: wK,
                defaultPack: iK
              } = Qw(), [pK, ...aK] = wK.declarations.filter((KK => "hook" === KK.kind)), AK = new Map(iK.declarations.map((KK => [KK.names[0], KK])));
              return Kw({
                guide: BK(KK),
                intro: pK.notes,
                declarations: [{
                  ...pK,
                  notes: []
                }, ...aK],
                functionNames: Ww(),
                source: KK => {
                  const wK = AK.get(KK.names[0]);
                  return wK ? nK(wK, !0) : nK(KK)
                },
                groupNotes: KK => {
                  const wK = AK.get(KK.names[0]);
                  return wK && wK.notes.length > 0 ? [wK.notes[wK.notes.length - 1]] : []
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
            build: KK => {
              const {
                api: wK
              } = Qw();
              return Kw({
                guide: BK(KK),
                declarations: wK.declarations.filter((KK => "fn" === KK.kind)),
                intro: wK.intro,
                functionNames: Ww()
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
            build: KK => {
              const {
                api: wK
              } = Qw(), iK = wK.declarations.filter((KK => void 0 !== Uw[KK.kind])).sort(((KK, wK) => Uw[KK.kind] - Uw[wK.kind]));
              return Kw({
                guide: BK(KK),
                declarations: iK,
                functionNames: Ww()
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
            build: KK => {
              const {
                wgsl: wK
              } = Qw();
              return Kw({
                guide: BK(KK),
                declarations: wK.declarations,
                intro: wK.intro,
                endNotes: wK.endNotes,
                functionNames: Ww()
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
                title: KK,
                intro: wK,
                textures: iK
              } = zK(), pK = new Map;
              for (const AK of iK) {
                var aK;
                const KK = AK.name.charAt(ZK.length).toUpperCase();
                pK.set(KK, [...null !== (aK = pK.get(KK)) && void 0 !== aK ? aK : [], AK])
              }
              return [`# ${KK}`, wK, ...[...pK].map((KK => {
                let [wK, iK] = KK;
                return [`## ${wK}`, "| Name | File | Blocks |\n|---|---|---|\n" + iK.map((KK => {
                  const wK = KK.frames ? ` (${KK.frames})` : "";
                  return `| \`${KK.name}\` | \`${KK.file}\`${wK} | ${KK.blocks} |`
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
          sw = Object.fromEntries(vw.flatMap((KK => KK.file ? [
            [KK.file, KK.id]
          ] : []))),
          jw = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function tw(KK) {
          return "methods" === KK || "callbacks" === KK || "settings" === KK
        }
        const Rw = {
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
              setterSnippet: (KK, wK) => `api.setClientOption(playerId, "${KK}", ${wK})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (KK, wK) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${KK}", ${wK})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (KK, wK) => `api.setMobSetting(mobId, "${KK}", ${wK})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (KK, wK) => `api.setVehicleSetting(vehicleId, "${KK}", ${wK})`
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
          Pw = {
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

        function uw(KK) {
          return KK.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function Yw(KK) {
          let wK = !1;
          return KK.split("\n").map((KK => (KK.startsWith("```") && (wK = !wK), !wK && /^#{3,} /.test(KK) ? KK.slice(1) : KK))).join("\n")
        }

        function qw(KK, wK, iK) {
          const pK = iK.trimStart(),
            aK = pK.search(/\n\s*\n/);
          if (-1 === aK) throw new Error(`The "${KK}" How-To has a ${wK} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: wK,
            note: pK.slice(0, aK).replace(/\s*\n\s*/g, " ")
          }, pK.slice(aK).trimStart()]
        }

        function gw(KK) {
          return "readme" === KK ? "getting-started" : uw(KK)
        }
        const Iw = "## Glossary of Referenced Types";
        const Lw = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...MK.e.flatMap((KK => {
            const wK = {
              id: KK.id,
              slug: gw(KK.id),
              section: "codeApi",
              title: KK.title,
              markdown: KK.content,
              ...Rw[KK.id]
            };
            if ("readme" === KK.id) return function(KK) {
              const wK = KK.markdown.indexOf(Iw),
                iK = KK.markdown.indexOf("\n```", wK),
                pK = KK.markdown.indexOf("\n```", iK + 1);
              if (-1 === wK || -1 === iK || -1 === pK) throw new Error(`Getting started has no "${Iw}" section with a code block`);
              const aK = KK.markdown.slice(wK + 31, iK).trim(),
                AK = [...dK(KK.markdown.slice(KK.markdown.indexOf("\n", iK + 1) + 1, pK))].map((KK => {
                  let [wK, iK] = KK;
                  return `## ${wK}\n\n\`\`\`ts\n${iK}\n\`\`\`\n`
                })),
                XK = KK.markdown.slice(KK.markdown.indexOf("\n", pK + 1) + 1);
              return [{
                ...KK,
                markdown: `${KK.markdown.slice(0,wK)}${XK}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${aK}\n\n${AK.join("\n")}`
              }]
            }(wK);
            if ("howTo" === KK.id) {
              const {
                parent: KK,
                guides: iK
              } = function(KK) {
                const [wK, ...iK] = KK.markdown.split(/^(?=## )/m), pK = [wK], aK = [];
                for (const XK of iK) {
                  var AK;
                  const wK = XK.indexOf("\n"),
                    iK = XK.slice(3, wK).trim(),
                    VK = XK.slice(wK + 1);
                  if (!VK.includes("```")) {
                    pK.push(XK);
                    continue
                  }
                  const {
                    badge: rK,
                    ...QK
                  } = null !== (AK = Pw[iK]) && void 0 !== AK ? AK : {
                    icon: "lightbulb",
                    summary: `How to use ${iK.toLowerCase()} in World Code.`
                  }, [WK, UK] = rK ? qw(iK, rK, VK) : [void 0, VK];
                  aK.push({
                    section: KK.section,
                    id: `${KK.id}${iK.split(/[^A-Za-z0-9]+/).map((KK=>KK.charAt(0).toUpperCase()+KK.slice(1))).join("")}`,
                    slug: `${KK.slug}-${uw(iK)}`,
                    title: iK,
                    layout: "article",
                    sourceAnchor: (0, JK.s)(iK),
                    markdown: `# ${iK}\n\n${Yw(UK)}`,
                    badge: WK,
                    ...QK
                  })
                }
                return {
                  parent: {
                    ...KK,
                    markdown: pK.join(""),
                    childPageIds: aK.map((KK => KK.id))
                  },
                  guides: aK
                }
              }(wK);
              return [KK, ...iK]
            }
            return [wK]
          })), ... function() {
            const KK = vw.map((KK => {
              var wK, iK;
              let {
                id: pK,
                file: aK,
                path: AK,
                source: XK,
                build: VK,
                ...rK
              } = KK;
              const QK = function(KK) {
                  return KK.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((KK, wK, iK) => {
                    var pK;
                    const aK = null !== (pK = sw[wK]) && void 0 !== pK ? pK : jw[wK];
                    if (!aK) throw new Error(`A link to ${wK}, which isn't a docs page`);
                    return `](#${aK}${iK?`-${iK}`:""})`
                  }))
                }(null !== XK && void 0 !== XK ? XK : ""),
                WK = function(KK) {
                  return KK.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${sw["BLOCK_TEXTURES.md"]})`)
                }(VK ? VK(QK) : QK),
                UK = null === (wK = /^# (.+)$/m.exec(WK)) || void 0 === wK || null === (iK = wK[1]) || void 0 === iK ? void 0 : iK.trim();
              if (!UK) throw new Error(`The shader docs page ${pK} has no # title`);
              return {
                id: pK,
                slug: AK ? `${Vw}/${AK}` : Vw,
                title: UK,
                markdown: WK,
                section: "shaders",
                ...rK
              }
            }));
            return KK[0].cardPageIds = KK.slice(1).map((KK => KK.id)), KK
          }()],
          Hw = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...Lw.filter((KK => void 0 !== KK.sourceAnchor)).map((KK => KK.id))]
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
            pageIds: Lw.filter((KK => "shaders" === KK.section)).map((KK => KK.id))
          }];

        function hw(KK) {
          return Lw.find((wK => wK.id === KK))
        }
        const Nw = new Map;

        function bw(KK) {
          let wK = Nw.get(KK.id);
          return wK || (wK = (0, JK.z)(KK.markdown, "changelog" === KK.layout ? 3 : 2), Nw.set(KK.id, wK)), wK
        }

        function Cw(KK, wK) {
          return bw(KK).sections.some((KK => KK.heading.anchor === wK || KK.blocks.some((KK => "heading" === KK.kind && KK.anchor === wK))))
        }

        function Dw(KK) {
          const [wK, ...iK] = KK.replace(/^#/, "").split("-"), pK = Lw.find((KK => KK.id === wK));
          if (!pK) return null;
          const aK = iK.length > 0 ? (0, JK.s)(iK.join("-")) : "";
          for (const XK of null !== (AK = pK.childPageIds) && void 0 !== AK ? AK : []) {
            var AK;
            const KK = hw(XK);
            if (KK.sourceAnchor === aK) return {
              page: KK,
              anchor: ""
            };
            if (Cw(KK, aK)) return {
              page: KK,
              anchor: aK
            }
          }
          return {
            page: pK,
            anchor: aK
          }
        }
        const Jw = {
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

        function Mw(KK, wK) {
          let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const pK = wK.slug ? `${KK}/${wK.slug}` : KK;
          return iK ? `${pK}#${iK}` : pK
        }
        var Ow = iK(8609);
        const dw = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          fw = new Set(["GameApi", "Console", "_TypeOf"]),
          ew = 4;

        function ow(KK) {
          let wK = KK.length;
          for (; wK > 0 && "" === KK[wK - 1].trim();) wK--;
          return KK.slice(0, wK)
        }

        function Fw(KK) {
          var wK;
          const iK = ow(KK);
          if (null === (wK = iK.at(-1)) || void 0 === wK || !wK.trimEnd().endsWith("*/")) return {
            lines: iK,
            doc: ""
          };
          const pK = iK.findLastIndex((KK => KK.startsWith("/**")));
          return -1 === pK ? {
            lines: iK,
            doc: ""
          } : {
            lines: ow(iK.slice(0, pK)),
            doc: iK.slice(pK).join("\n")
          }
        }

        function Zw(KK) {
          var wK;
          const iK = KK.split("\n"),
            pK = iK.flatMap(((KK, wK) => dw.test(KK) ? [wK] : []));
          let aK = Fw(iK.slice(0, null !== (wK = pK[0]) && void 0 !== wK ? wK : iK.length)).doc;
          return pK.map(((KK, wK) => {
            var AK;
            const XK = Fw(iK.slice(KK, null !== (AK = pK[wK + 1]) && void 0 !== AK ? AK : iK.length)),
              VK = {
                name: iK[KK].match(dw)[1],
                doc: aK,
                lines: XK.lines
              };
            return aK = XK.doc, VK
          }))
        }

        function xw(KK) {
          var wK;
          const iK = KK.match(/^readonly \[([\s\S]*)\]$/);
          return iK ? null !== (wK = iK[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== wK ? wK : [] : null
        }

        function yw(KK) {
          if (!KK.startsWith("{") || !KK.endsWith("}")) return null;
          const wK = {
              keys: [],
              values: []
            },
            iK = KK => {
              const iK = KK.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              iK && (wK.keys.push(iK[1].startsWith('"') ? iK[1] : `"${iK[1]}"`), wK.values.push(iK[2].trim()))
            };
          let pK = 0,
            aK = "";
          for (const AK of KK.slice(1, -1)) "{[(".includes(AK) ? pK++ : "}])".includes(AK) && pK--, ";" === AK && 0 === pK ? (iK(aK), aK = "") : aK += AK;
          return iK(aK), wK
        }

        function zw(KK) {
          return KK.length > ew ? `\n\t| ${KK.join("\n\t| ")}` : KK.join(" | ")
        }

        function Sw(KK, wK) {
          const iK = function(KK, wK) {
            return KK.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((KK, iK) => {
              var pK;
              const aK = null === (pK = wK.get(iK)) || void 0 === pK ? void 0 : pK.object;
              return aK ? zw(aK.values) : KK
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((KK, iK) => {
              var pK, aK;
              const AK = null === (pK = wK.get(iK)) || void 0 === pK || null === (aK = pK.object) || void 0 === aK ? void 0 : aK.values.map(xw);
              return null !== AK && void 0 !== AK && AK.every((KK => null !== KK)) ? zw([...new Set(AK.flat())]) : KK
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((KK, iK) => {
              var pK;
              const aK = null === (pK = wK.get(iK)) || void 0 === pK ? void 0 : pK.members;
              return aK ? zw(aK) : KK
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((KK, iK) => {
              var pK;
              const aK = null === (pK = wK.get(iK)) || void 0 === pK ? void 0 : pK.object;
              return aK ? zw(aK.keys) : KK
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((KK, iK) => {
              var pK, aK;
              return null !== (pK = null === (aK = wK.get(iK)) || void 0 === aK ? void 0 : aK.text) && void 0 !== pK ? pK : KK
            }))
          }(KK.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), wK);
          return [KK.doc, iK].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function mw(KK) {
          const wK = Zw(KK),
            iK = function(KK) {
              const wK = new Map,
                iK = KK.find((KK => "_TypeOf" === KK.name));
              let pK = null;
              const aK = () => {
                if (pK) {
                  const KK = pK.lines.join("\n");
                  wK.set(pK.name, {
                    text: KK,
                    members: xw(KK),
                    object: yw(KK)
                  })
                }
              };
              for (const AK of iK.lines.slice(1, -1)) {
                const KK = AK.match(/^\t([\w$]+): (.+)$/);
                KK ? (aK(), pK = {
                  name: KK[1],
                  lines: [KK[2]]
                }) : pK && pK.lines.push(AK.replace(/^\t/, ""))
              }
              return aK(), wK
            }(wK),
            pK = new Map;
          for (const aK of wK) fw.has(aK.name) || pK.has(aK.name) || pK.set(aK.name, Sw(aK, iK));
          return pK
        }
        let Tw, Gw, Ew;

        function kw() {
          return Gw ??= function(KK) {
            const wK = Zw(KK).find((KK => "GameApi" === KK.name)),
              iK = new Map,
              pK = wK.lines;
            for (let AK = 0; AK < pK.length; AK++) {
              var aK;
              if (!pK[AK].trimStart().startsWith("/**")) continue;
              const KK = AK;
              for (; AK < pK.length && !pK[AK].includes("*/");) AK++;
              const wK = null === (aK = pK[AK + 1]) || void 0 === aK ? void 0 : aK.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!wK) continue;
              let XK = null;
              const VK = [];
              let rK = "description",
                QK = !1;
              for (const iK of pK.slice(KK, AK + 1).join("\n").split("\n").map((KK => KK.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const KK = iK.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                KK ? (XK = KK[1].trim(), rK = "deprecation") : iK.startsWith("@") ? (rK = "otherTag", QK = !0) : "" === iK.trim() ? QK || (rK = "description", VK.push(iK)) : "deprecation" !== rK || /^[A-Z]/.test(iK.trim()) ? "otherTag" !== rK && (rK = "description", VK.push(iK)) : XK = `${XK} ${iK.trim()}`.trim()
              }
              iK.set(wK[1], {
                deprecation: XK,
                description: VK.join("\n").trim()
              })
            }
            return iK
          }(Ow.default), Gw
        }

        function lw() {
          if (!Ew) {
            Ew = new Map;
            for (const KK of Lw) {
              const wK = (0, JK.w)(bw(KK)).flatMap((KK => KK.blocks));
              for (const KK of (0, JK.j)(wK))
                if ("ts" === KK.lang || "typescript" === KK.lang)
                  for (const [wK, iK] of dK(KK.code)) Ew.set(wK, iK)
            }
            for (const [KK, wK] of(Tw ??= mw(Ow.default), Tw)) Ew.has(KK) || Ew.set(KK, wK)
          }
          return Ew
        }
        const nw = {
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
          Bw = new Map;

        function Ki() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            wK = Bw.get(KK);
          if (!wK) {
            wK = new Map;
            const iK = (KK, iK) => {
              wK.has(KK) || wK.set(KK, iK)
            };
            for (const wK of Lw)
              if (wK.section === KK)
                for (const KK of bw(wK).sections)
                  if (tw(wK.layout)) iK(KK.heading.text, {
                    pageId: wK.id,
                    anchor: KK.heading.anchor
                  });
                  else if ("wgsl" === wK.layout)
              for (const pK of pw(KK).cards)
                for (const KK of pK.heading.text.split(", ")) iK(KK, {
                  pageId: wK.id,
                  anchor: pK.heading.anchor
                });
            Bw.set(KK, wK)
          }
          return wK
        }

        function wi(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const iK = "shaders" === wK ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            pK = KK.trim().match(iK);
          return pK ? Ki(wK).get(pK[1]) : void 0
        }
        var ii = iK(1598),
          ai = iK(1969);
        const Ai = (0, pK.createContext)("/docs"),
          Xi = (0, pK.createContext)("codeApi"),
          Vi = (0, pK.createContext)(null),
          ri = (0, pK.createContext)(!1),
          Qi = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function Wi(KK) {
          const wK = KK.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return wK ? wK[1] : null
        }

        function Ui(KK) {
          let {
            colour: wK
          } = KK;
          return (0, jK.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: wK
            },
            "aria-hidden": "true"
          })
        }

        function vi(KK) {
          const wK = [];
          let iK = 0;
          for (const pK of KK.matchAll(Qi)) wK.push(KK.slice(iK, pK.index), (0, jK.jsx)(Ui, {
            colour: pK[0]
          }), pK[0]), iK = pK.index + pK[0].length;
          return wK.push(KK.slice(iK)), wK
        }

        function si(KK) {
          let {
            href: wK,
            children: iK
          } = KK;
          const aK = (0, pK.useContext)(Ai);
          if (wK.startsWith("#")) {
            const KK = Dw(wK);
            if (KK) return (0, jK.jsx)(XK.b, {
              to: Mw(aK, KK.page, KK.anchor),
              children: (0, jK.jsx)(ri.Provider, {
                value: !0,
                children: iK
              })
            })
          }
          return (0, jK.jsx)("a", {
            href: wK,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, jK.jsx)(ri.Provider, {
              value: !0,
              children: iK
            })
          })
        }

        function ji(KK) {
          let {
            code: wK
          } = KK;
          const iK = (0, pK.useContext)(Ai),
            aK = (0, pK.useContext)(Xi);
          if ((0, pK.useContext)(ri)) return (0, jK.jsx)("code", {
            className: "DocsInlineCode",
            children: wK
          });
          if ("codeApi" === aK && lw().has(wK)) return (0, jK.jsx)(Pi, {
            type: wK
          });
          const AK = wi(wK, aK);
          if (AK) return (0, jK.jsx)(XK.b, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Mw(iK, hw(AK.pageId), AK.anchor),
            children: wK
          });
          const VK = Wi(wK);
          return (0, jK.jsxs)("code", {
            className: "DocsInlineCode",
            children: [VK && (0, jK.jsx)(Ui, {
              colour: VK
            }), wK]
          })
        }

        function ti(KK) {
          let {
            text: wK
          } = KK;
          const iK = [];
          let aK = 0;
          for (const pK of wK.matchAll(JK.d)) {
            pK.index > aK && iK.push(...vi(wK.slice(aK, pK.index)));
            const [, KK, AK, XK, VK, rK] = pK;
            KK ? iK.push((0, jK.jsx)(ji, {
              code: (0, JK.n)(KK, AK)
            })) : XK ? iK.push((0, jK.jsx)("strong", {
              children: (0, jK.jsx)(ti, {
                text: XK
              })
            })) : iK.push((0, jK.jsx)(si, {
              href: rK,
              children: (0, jK.jsx)(ti, {
                text: VK
              })
            })), aK = pK.index + pK[0].length
          }
          return aK < wK.length && iK.push(...vi(wK.slice(aK))), (0, jK.jsx)(jK.Fragment, {
            children: iK.map(((KK, wK) => (0, jK.jsx)(pK.Fragment, {
              children: KK
            }, wK)))
          })
        }
        const Ri = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          ci = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Pi(KK) {
          let {
            type: wK
          } = KK;
          const iK = lw(),
            aK = [];
          for (const pK of wK.trim().matchAll(Ri)) {
            const [KK, wK, AK, XK, VK] = pK;
            wK ? aK.push((0, jK.jsx)("span", {
              className: "DocsTypeString",
              children: KK
            })) : AK && iK.has(AK) ? aK.push((0, jK.jsx)(gi, {
              name: AK,
              definition: iK.get(AK)
            })) : AK ? aK.push((0, jK.jsx)("span", {
              className: ci.has(AK) ? "DocsTypeKeyword" : "DocsTypeName",
              children: KK
            })) : XK ? aK.push((0, jK.jsx)("span", {
              className: "DocsTypeNumber",
              children: KK
            })) : VK ? aK.push(" ") : aK.push((0, jK.jsx)("span", {
              className: "DocsTypePunctuation",
              children: KK
            }))
          }
          return (0, jK.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: aK.map(((KK, wK) => (0, jK.jsx)(pK.Fragment, {
              children: KK
            }, wK)))
          })
        }
        const ui = 480,
          Yi = 6;
        let qi = 0;

        function gi(KK) {
          let {
            name: wK,
            definition: iK
          } = KK;
          const aK = (0, pK.useContext)(Ai),
            AK = nw[wK],
            VK = (0, pK.useRef)(null),
            rK = (0, pK.useRef)(null),
            WK = (0, pK.useRef)(null),
            [UK, vK] = (0, pK.useState)(!1),
            [sK, tK] = (0, pK.useState)(null),
            cK = (0, pK.useRef)(),
            PK = (0, pK.useContext)(Vi),
            [uK] = (0, pK.useState)((() => "DocsTypePopover-" + qi++)),
            YK = () => {
              clearTimeout(cK.current), vK(!0)
            },
            qK = () => {
              clearTimeout(cK.current), cK.current = setTimeout((() => {
                vK(!1)
              }), 120)
            };
          return (0, pK.useEffect)((() => {
            if (!UK) return;
            const KK = KK => {
              if ("Escape" === KK.key) {
                var wK, iK;
                if (null !== (wK = rK.current) && void 0 !== wK && wK.contains(document.activeElement)) null === (iK = VK.current) || void 0 === iK || iK.focus();
                vK(!1)
              }
            };
            return document.addEventListener("keydown", KK), () => {
              document.removeEventListener("keydown", KK)
            }
          }), [UK]), (0, pK.useEffect)((() => () => {
            clearTimeout(cK.current)
          }), []), (0, pK.useLayoutEffect)((() => {
            if (!UK || !VK.current || !rK.current) return void tK(null);
            const KK = VK.current.getBoundingClientRect(),
              wK = rK.current.offsetHeight,
              iK = Math.min(ui, window.innerWidth - 32),
              pK = Math.min(Math.max(16, KK.left), window.innerWidth - iK - 16),
              aK = KK.bottom + Yi + wK < window.innerHeight;
            tK({
              left: pK,
              top: aK ? KK.bottom + Yi : Math.max(16, KK.top - Yi - wK)
            })
          }), [UK]), (0, jK.jsxs)(jK.Fragment, {
            children: [(0, jK.jsx)("button", {
              type: "button",
              ref: VK,
              className: "DocsTypeLink",
              "aria-expanded": UK,
              "aria-describedby": UK ? uK : void 0,
              onMouseEnter: YK,
              onMouseLeave: qK,
              onFocus: YK,
              onBlur: qK,
              onKeyDown: KK => {
                "Tab" === KK.key && !KK.shiftKey && WK.current && (KK.preventDefault(), WK.current.focus())
              },
              onClick: YK,
              children: wK
            }), UK && (0, QK.createPortal)((0, jK.jsxs)("span", {
              ref: rK,
              id: uK,
              className: "DocsTypePopover",
              role: "tooltip",
              style: sK ? {
                left: sK.left,
                top: sK.top,
                maxWidth: ui
              } : {
                visibility: "hidden"
              },
              onMouseEnter: YK,
              onMouseLeave: qK,
              onFocus: YK,
              onBlur: qK,
              children: [(0, jK.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, jK.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: wK
                }), AK && (0, jK.jsxs)(XK.b, {
                  ref: WK,
                  className: "DocsTypePopoverLink",
                  to: Mw(aK, hw(AK)),
                  onClick: () => {
                    vK(!1)
                  },
                  onKeyDown: KK => {
                    if ("Tab" === KK.key) {
                      var wK;
                      if (KK.preventDefault(), KK.shiftKey || !VK.current || ! function(KK, wK) {
                          const iK = [...document.querySelectorAll(ii.d)],
                            pK = iK.slice(iK.indexOf(KK) + 1).find((KK => KK.getClientRects().length > 0 && !(null !== wK && void 0 !== wK && wK.contains(KK))));
                          return null === pK || void 0 === pK || pK.focus(), void 0 !== pK
                        }(VK.current, rK.current)) null === (wK = VK.current) || void 0 === wK || wK.focus();
                      KK.shiftKey || vK(!1)
                    }
                  },
                  children: [hw(AK).title, (0, jK.jsx)(RK, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, jK.jsx)(DK, {
                lang: "ts",
                code: iK,
                compact: !0
              })]
            }), null !== PK && void 0 !== PK ? PK : (0, ai.f)())]
          })
        }

        function Ii(KK) {
          let {
            label: wK,
            isTitle: iK = !1
          } = KK;
          return (0, jK.jsx)("span", {
            className: AK()("DocsBadge", {
              Title: iK
            }),
            children: wK
          })
        }
        var Li = iK(866),
          Hi = iK(8611),
          Ni = iK(8614),
          bi = iK(8622);
        const Ci = {
          progressBar: {
            qa: 30,
            ga: .075,
            Ia: 5,
            La: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Ha: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Na: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            ba: !0,
            scale: 3,
            rotation: 15,
            Ca: !1
          },
          gravityBar: {
            qa: 30,
            Ja: .25,
            Ma: 3,
            Oa: .8,
            gravity: 1,
            da: 1.5,
            fa: 8,
            ea: 4,
            La: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Fa: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            ya: 5,
            za: 1200,
            Sa: .15,
            ma: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var Di = iK(438),
          Ji = iK(2727);

        function Mi(KK) {
          return KK.startsWith("fa-")
        }
        const Oi = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          di = {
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

        function fi(KK) {
          return "string" === typeof KK ? "text" : "entityName" in KK || "translationKey" in KK ? "other" : (0, Di.ec)(KK) ? "progressBar" : (0, Di.ac)(KK) ? "keyBinding" : "icon" in KK ? "icon" : "str" in KK && "string" === typeof KK.str ? "text" : "other"
        }
        const ei = [{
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
          oi = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...ei],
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
                options: Ji.o
              },
              isRequired: !0
            }, ...ei],
            other: []
          };

        function Fi(KK) {
          return "string" === typeof KK ? {
            str: KK
          } : KK
        }

        function Zi(KK, wK) {
          let iK = Fi(KK);
          for (const pK of wK) iK = iK && "object" === typeof iK ? iK[pK] : void 0;
          return iK
        }

        function xi(KK, wK, iK) {
          const pK = (KK, aK) => {
            var AK;
            const XK = wK[aK],
              VK = {
                ...KK
              };
            if (aK === wK.length - 1) return void 0 === iK ? delete VK[XK] : VK[XK] = iK, VK;
            const rK = pK(null !== (AK = KK[XK]) && void 0 !== AK ? AK : {}, aK + 1);
            return 0 === Object.keys(rK).length ? delete VK[XK] : VK[XK] = rK, VK
          };
          return function(KK) {
            const wK = Object.keys(KK);
            return "string" === typeof KK.str && 1 === wK.length ? KK.str : KK
          }(pK(Fi(KK), 0))
        }

        function yi(KK, wK) {
          const iK = fi(KK),
            pK = oi[iK].find((KK => KK.path.join(".") === wK.join("."))),
            aK = null !== pK && void 0 !== pK && pK.isRequired && "other" !== iK ? Zi(di[iK], wK) : void 0;
          return xi(KK, wK, aK)
        }

        function zi(KK) {
          switch (fi(KK)) {
            case "text":
              return String(Zi(KK, ["str"]));
            case "icon":
              return String(Zi(KK, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(Zi(KK,["progress"])))}%`;
            case "keyBinding":
              return String(Zi(KK, ["action"]));
            case "other":
              return JSON.stringify(KK)
          }
        }
        const Si = /^[A-Za-z_$][\w$]*$/;

        function mi(KK) {
          if (Array.isArray(KK)) return `[${KK.map(mi).join(", ")}]`;
          if (KK && "object" === typeof KK) {
            const wK = Object.entries(KK).map((KK => {
              let [wK, iK] = KK;
              return `${Si.test(wK)?wK:JSON.stringify(wK)}: ${mi(iK)}`
            }));
            return 0 === wK.length ? "{}" : `{ ${wK.join(", ")} }`
          }
          return JSON.stringify(KK)
        }

        function Ti(KK) {
          const wK = KK.map(mi),
            iK = `[${wK.join(", ")}]`;
          return iK.length <= 60 ? iK : `[\n${wK.map((KK=>`    ${KK},`)).join("\n")}\n]`
        }
        const Gi = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Ei(KK) {
          let wK = "";
          for (let aK = 0; aK < KK.length; aK++) {
            const AK = KK[aK];
            if ("\\" === AK) {
              var iK;
              const pK = null !== (iK = KK[aK + 1]) && void 0 !== iK ? iK : "";
              wK += "'" === pK ? "'" : AK + pK, aK++
            } else if ('"' === AK) wK += '\\"';
            else {
              var pK;
              wK += null !== (pK = Gi[AK]) && void 0 !== pK ? pK : AK
            }
          }
          return `"${wK}"`
        }

        function ki(KK) {
          if ("string" === typeof KK) return !0;
          if (!KK || "object" !== typeof KK || Array.isArray(KK)) return !1;
          const wK = KK;
          return "ProgressBar" === wK.type ? "number" === typeof wK.progress : "StyledKeyBinding" === wK.type ? Ji.o.includes(wK.action) : "string" === typeof wK.icon || "string" === typeof wK.str || "string" === typeof wK.entityName || "string" === typeof wK.translationKey
        }

        function li(KK) {
          let wK;
          try {
            wK = function(KK) {
              let wK = "",
                iK = "",
                pK = 0;
              const aK = () => {
                wK += iK.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), iK = ""
              };
              for (; pK < KK.length;) {
                const AK = KK.slice(pK).search(/["'`]|\/\//);
                if (-1 === AK) {
                  iK += KK.slice(pK);
                  break
                }
                iK += KK.slice(pK, pK + AK);
                const XK = pK + AK,
                  VK = KK[XK];
                if ("/" === VK) {
                  const wK = KK.indexOf("\n", XK);
                  pK = -1 === wK ? KK.length : wK;
                  continue
                }
                if (aK(), "`" === VK) throw new Error("Use quotes rather than template strings.");
                let rK = XK + 1;
                for (; rK < KK.length && KK[rK] !== VK;) rK += "\\" === KK[rK] ? 2 : 1;
                if (rK >= KK.length) throw new Error("A string is missing its closing quote.");
                const QK = KK.slice(XK + 1, rK);
                wK += Ei(QK), pK = rK + 1
              }
              return aK(), JSON.parse(wK)
            }(KK.trim())
          } catch (pK) {
            return {
              parts: null,
              error: pK instanceof SyntaxError ? "This isn't a valid array yet." : pK.message
            }
          }
          if (!Array.isArray(wK)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const iK = wK.findIndex((KK => !ki(KK)));
          return -1 !== iK ? {
            parts: null,
            error: `Part ${iK+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: wK,
            error: null
          }
        }
        const ni = 1 / Li.k.clientTicksPerSecond,
          Bi = 700,
          Kp = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          wp = {
            progressBar: Ci.progressBar.Ha,
            timedClick: Ci.timedClick.icon,
            gravityBar: Ci.gravityBar.icon,
            precisionBar: Ci.precisionBar.icon,
            rhythmClick: Ci.rhythmClick.icon
          };

        function ip(KK) {
          let {
            type: wK
          } = KK;
          const [iK, aK] = (0, pK.useState)("ready"), [XK, VK] = (0, pK.useState)(1), [rK, QK] = (0, pK.useState)(!0), WK = (0, pK.useRef)(null), UK = (0, pK.useRef)(null), vK = (0, pK.useRef)(null), sK = (0, pK.useRef)(new Set), tK = (0, pK.useRef)(!1), cK = wp[wK], PK = (0, pK.useMemo)((() => ({
            getState: () => {
              var KK, wK;
              return null !== (KK = null === (wK = vK.current) || void 0 === wK ? void 0 : wK.getState()) && void 0 !== KK ? KK : Kp
            },
            onFrame: KK => (sK.current.add(KK), () => {
              sK.current.delete(KK)
            })
          })), []);
          (0, pK.useEffect)((() => {
            const KK = WK.current,
              wK = UK.current;
            if (!KK || !wK) return;
            const iK = new ResizeObserver((() => {
              VK(KK.clientWidth / Math.max(1, wK.offsetWidth))
            }));
            return iK.observe(KK), () => {
              iK.disconnect()
            }
          }), []), (0, pK.useEffect)((() => {
            var KK;
            if ("playing" !== iK) return;
            let pK = !1;
            const AK = new bi.g[wK](Ci[wK], (KK => {
              pK = !0, QK(!1), aK(KK ? "succeeded" : "failed")
            }), (() => {}));
            vK.current = AK;
            let XK = 0,
              VK = performance.now(),
              rK = requestAnimationFrame((function KK(wK) {
                for (XK += Math.min(.25, (wK - VK) / 1e3), VK = wK; XK >= ni && !pK;) XK -= ni, AK.handleTick(ni);
                for (const iK of sK.current) iK();
                pK || (rK = requestAnimationFrame(KK))
              }));
            return null === (KK = WK.current) || void 0 === KK || KK.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(rK), AK.tearDown(), vK.current = null, tK.current = !1
            }
          }), [iK, wK]), (0, pK.useEffect)((() => {
            if (rK) return;
            const KK = setTimeout((() => {
              QK(!0)
            }), Bi);
            return () => {
              clearTimeout(KK)
            }
          }), [rK]);
          const uK = KK => {
            var wK;
            "playing" === iK && tK.current !== KK && (tK.current = KK, null === (wK = vK.current) || void 0 === wK || wK.handleMouseInput(KK))
          };
          return (0, jK.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, jK.jsxs)("div", {
              ref: WK,
              className: AK()("DocsQteStage", {
                Playing: "playing" === iK
              }),
              "data-click-sound": "off",
              tabIndex: "playing" === iK ? 0 : -1,
              role: "playing" === iK ? "button" : void 0,
              "aria-label": "playing" === iK ? `${wK} quick time event: click or press Space` : void 0,
              onPointerDown: KK => {
                0 === KK.button && uK(!0)
              },
              onPointerUp: () => {
                uK(!1)
              },
              onPointerLeave: () => {
                uK(!1)
              },
              onPointerCancel: () => {
                uK(!1)
              },
              onKeyDown: KK => {
                "playing" !== iK || " " !== KK.key && "Enter" !== KK.key || (KK.preventDefault(), uK(!0))
              },
              onKeyUp: KK => {
                "playing" !== iK || " " !== KK.key && "Enter" !== KK.key || uK(!1)
              },
              children: [(0, jK.jsx)("div", {
                ref: UK,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${XK})`
                },
                children: "playing" === iK && (0, jK.jsx)(Ni.b.Provider, {
                  value: PK,
                  children: (0, jK.jsx)(Hi.b, {
                    qte: {
                      type: wK,
                      parameters: Ci[wK]
                    }
                  })
                })
              }), "playing" !== iK && (0, jK.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== iK && (0, jK.jsxs)("div", {
                  className: AK()("DocsQteResult", "succeeded" === iK ? "Succeeded" : "Failed"),
                  children: [(0, jK.jsx)(RK, {
                    name: "succeeded" === iK ? "check" : "cross",
                    isTinted: !0
                  }), (0, jK.jsx)("span", {
                    children: "succeeded" === iK ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, jK.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !rK,
                  onClick: () => {
                    aK("playing")
                  },
                  children: [(0, jK.jsx)(RK, {
                    name: "ready" === iK ? "play" : "replay"
                  }), (0, jK.jsx)("span", {
                    children: "ready" === iK ? `Try ${wK}` : "Play again"
                  })]
                })]
              })]
            }), cK && !Mi(cK) && (0, jK.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, jK.jsx)("code", {
                children: cK
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function pp(KK) {
          let {
            level: wK,
            text: iK,
            anchor: pK,
            className: aK
          } = KK;
          const XK = `h${Math.min(wK,6)}`;
          return (0, jK.jsxs)(XK, {
                id: pK,
                className: AK()("DocsHeading", aK),
                children: [(0, jK.jsx)(ti, {
                      text: iK
                    }), (0, jK.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${pK}`,
                        "aria-label": `Link to ${iK.replace(/`/g,"")}`,children:"#"})]})}function ap(KK){let{items:wK,ordered:iK}=KK;const pK=iK?"ol":"ul";return(0,jK.jsx)(pK,{className:"DocsList",children:wK.map(((KK,wK)=>(0,jK.jsxs)("li",{children:[(0,jK.jsx)(ti,{text:KK.text}),KK.children.length>0&&(0,jK.jsx)(ap,{items:KK.children,ordered:iK})]},wK)))})}function Ap(KK){const wK=KK[0],iK="paragraph"===(null===wK||void 0===wK?void 0:wK.kind)?wK.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(iK)?"warning":/^\*\*(tip|prefer)/.test(iK)?"tip":"note"}function Xp(KK){let{block:wK}=KK;switch(wK.kind){case"heading":return(0,jK.jsx)(pp,{level:wK.level,text:wK.text,anchor:wK.anchor});case"paragraph":return(0,jK.jsx)("p",{children:(0,jK.jsx)(ti,{text:wK.text})});case"code":{const KK="ts"===wK.lang?function(KK){const wK=KK.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return wK&&Object.hasOwn(Ci,wK[1])?wK[1]:null}(wK.code):null;return(0,jK.jsxs)(jK.Fragment,{children:[(0,jK.jsx)(DK,{code:wK.code,lang:wK.lang}),KK&&(0,jK.jsx)(ip,{type:KK})]})}case"table":return(0,jK.jsx)("div",{className:"DocsTableScroll",children:(0,jK.jsxs)("table",{className:"DocsTable",children:[(0,jK.jsx)("thead",{children:(0,jK.jsx)("tr",{children:wK.header.map(((KK,wK)=>(0,jK.jsx)("th",{children:(0,jK.jsx)(ti,{text:KK})},wK)))})}),(0,jK.jsx)("tbody",{children:wK.rows.map(((KK,wK)=>(0,jK.jsx)("tr",{children:KK.map(((KK,wK)=>(0,jK.jsx)("td",{children:(0,jK.jsx)(ti,{text:KK})},wK)))},wK)))})]})});case"list":return(0,jK.jsx)(ap,{items:wK.items,ordered:wK.ordered});case"quote":return(0,jK.jsx)("aside",{className:AK()("DocsCallout",Ap(wK.blocks)),children:(0,jK.jsx)(Vp,{blocks:wK.blocks})});case"image":return(0,jK.jsx)("img",{className:"DocsImage",src:wK.src,alt:wK.alt,loading:"lazy"});case"rule":return(0,jK.jsx)("hr",{className:"DocsRule"})}}function Vp(KK){let{blocks:wK}=KK;return(0,jK.jsx)(jK.Fragment,{children:wK.map(((KK,wK)=>(0,jK.jsx)(Xp,{block:KK},wK)))})}var rp=iK(8579),Qp=iK(8584);function Wp(KK){return"blocks"===KK||"items"===KK}const Up=new Map;function vp(KK){let wK=Up.get(KK);return wK||(wK=function(KK){const wK={entries:[],legend:[],notes:[],examples:[]};let iK=!1;for(const AK of KK.split(/\r?\n/).slice(1)){if(AK.startsWith("#")){const KK=AK.replace(/^# ?/,""),pK=KK.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);pK?wK.legend.push({code:pK[1],meaning:pK[2],usage:pK[3].trim()}):/^Examples:/.test(KK.trim())?iK=!0:iK&&KK.trim()?wK.examples.push(KK.trim()):KK.trim()&&!/^\s/.test(KK)&&wK.notes.push(KK.trim());continue}const KK=AK.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var pK,aK;KK&&wK.entries.push({name:KK[1],variants:null!==(pK=null===(aK=KK[2])||void 0===aK?void 0:aK.split(","))&&void 0!==pK?pK:[]})}return wK}("blocks"===KK?rp:Qp),Up.set(KK,wK)),wK}function sp(KK){let{className:wK,value:iK,placeholder:pK,label:aK,onChange:AK,count:XK,children:VK}=KK;return(0,jK.jsxs)("div",{className:wK,children:[(0,jK.jsx)(RK,{name:"magnifying-glass"}),(0,jK.jsx)("input",{type:"search",value:iK,placeholder:pK,"aria-label":aK,onChange:KK=>{AK(KK.target.value)}}),VK,XK&&(0,jK.jsxs)("span",{className:"DocsFilterCount",children:[XK.visible," of ",XK.total]})]})}var jp=iK(1884);function tp(KK){const wK=KK.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return wK?wK[2]:null}function Rp(KK){return"paragraph"===KK.kind&&""===KK.text.trim()}function cp(KK){const wK={name:KK.heading.text,description:[],params:[],returns:null};let iK="description";for(const aK of KK.blocks)if(!Rp(aK))if("heading"===aK.kind&&/^Parameters:?$/.test(aK.text))iK="params";else if("heading"===aK.kind&&/^Returns:?$/.test(aK.text))iK="returns",wK.returns={type:"",description:[]};else if("params"!==iK||"table"!==aK.kind){if("returns"===iK&&"paragraph"===aK.kind&&""===wK.returns.type){const KK=tp(aK.text);if(null!==KK){wK.returns.type=KK.replaceAll("\\|","|");continue}}"returns"===iK?wK.returns.description.push(aK):wK.description.push(aK)}else for(const[KK,iK,AK]of aK.rows){var pK;wK.params.push({name:KK,type:null!==(pK=tp(iK))&&void 0!==pK?pK:iK,description:null!==AK&&void 0!==AK?AK:""})}return wK}const Pp=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Yp(KK){return KK.filter((KK=>!Rp(KK)))}const qp=/^[\w][\w .'&!:()-]*$/,gp=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Ip(KK){var wK;if("code"===KK.kind&&"text"===KK.lang){const wK=KK.code.split("\n").map((KK=>KK.trim())).filter(Boolean);return wK.length>0&&wK.every((KK=>qp.test(KK)))?wK.map((KK=>({name:KK}))):null}return"paragraph"===KK.kind&&gp.test(KK.text.trim())?[...KK.text.matchAll(/`([ ^ `]+)` / g)].flatMap((KK => KK[1].split(/,\s*/).map((KK => ({
                              name: KK.trim()
                            }))))): "table" === KK.kind && null !== (wK = KK.header[0]) && void 0 !== wK && wK.startsWith("Song") ? KK.rows.map((KK => {
                              let [wK, iK] = KK;
                              return {
                                name: wK.replace(/`/g, ""),
                                caption: iK
                              }
                            })) : null
                          }

                          function Lp(KK) {
                            const wK = [];
                            for (const iK of KK) {
                              const KK = Ip(iK),
                                pK = wK.at(-1),
                                aK = "table" === iK.kind;
                              KK ? "names" === (null === pK || void 0 === pK ? void 0 : pK.kind) && pK.isSongs === aK ? pK.names.push(...KK) : wK.push({
                                kind: "names",
                                names: KK,
                                isSongs: aK
                              }) : wK.push({
                                kind: "block",
                                block: iK
                              })
                            }
                            return wK
                          }
                          const Hp = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function hp(KK, wK) {
                            return `${Hp[KK]}-${(0,JK.s)(wK)}`
                          }
                          const Np = new WeakMap;

                          function bp(KK, wK, iK) {
                            let pK = Np.get(wK);
                            if (!pK) {
                              pK = new Map;
                              const iK = new Set;
                              for (const aK of (0, JK.w)(wK)) {
                                const wK = Lp(Yp(aK.blocks)).map((wK => {
                                  if ("block" === wK.kind) return wK;
                                  return {
                                    kind: "names",
                                    names: wK.names.map((wK => {
                                      var pK, AK;
                                      const XK = hp(KK, wK.name);
                                      let VK = XK;
                                      for (let KK = 2; iK.has(VK); KK++) VK = `${XK}-${KK}`;
                                      return iK.add(VK), {
                                        ...wK,
                                        anchor: VK,
                                        heading: null !== (pK = null === (AK = aK.heading) || void 0 === AK ? void 0 : AK.text) && void 0 !== pK ? pK : ""
                                      }
                                    })),
                                    isSongs: wK.isSongs
                                  }
                                }));
                                pK.set(aK.blocks, wK)
                              }
                              Np.set(wK, pK)
                            }
                            const aK = pK.get(iK);
                            if (!aK) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return aK
                          }
                          const Cp = "/textures/docs/skinPreviews",
                            Dp = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Jp = iK(4716),
                            Mp = iK(4738);

                          function Op(KK) {
                            return Object.hasOwn(Jp.e, KK) ? Jp.e[KK] : null
                          }
                          const dp = {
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
                            blendMode: Mp.d.Standard
                          };

                          function fp(KK, wK, iK) {
                            return wK + (iK - wK) * KK()
                          }

                          function ep(KK, wK, iK) {
                            return KK + (wK - KK) * iK
                          }

                          function op(KK) {
                            return KK.length > 0 && "timeFraction" in KK[0]
                          }

                          function Fp(KK, wK) {
                            if (0 === KK.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!op(KK.colorGradients)) {
                              const iK = KK.colorGradients,
                                {
                                  color: pK
                                } = iK[Math.floor(wK() * iK.length) % iK.length];
                              return [{
                                at: 0,
                                colour: [pK[0] / 255, pK[1] / 255, pK[2] / 255, 1]
                              }]
                            }
                            return [...KK.colorGradients].sort(((KK, wK) => KK.timeFraction - wK.timeFraction)).map((KK => {
                              var iK, pK, aK;
                              const AK = KK.minColor,
                                XK = null !== (iK = KK.maxColor) && void 0 !== iK ? iK : AK,
                                VK = wK(),
                                rK = [ep(AK[0], XK[0], VK) / 255, ep(AK[1], XK[1], VK) / 255, ep(AK[2], XK[2], VK) / 255, ep(null !== (pK = AK[3]) && void 0 !== pK ? pK : 1, null !== (aK = XK[3]) && void 0 !== aK ? aK : 1, VK)];
                              return {
                                at: KK.timeFraction,
                                colour: rK
                              }
                            }))
                          }

                          function Zp(KK, wK, iK, pK) {
                            const aK = fp(pK, KK.minEmitPower, KK.maxEmitPower),
                              AK = wK => fp(pK, Math.min(KK.dir1[wK], KK.dir2[wK]), Math.max(KK.dir1[wK], KK.dir2[wK])) * aK,
                              XK = [...KK.velocityGradients].sort(((KK, wK) => KK.timeFraction - wK.timeFraction)).map((KK => ({
                                at: KK.timeFraction,
                                factor: fp(pK, KK.factor, KK.factor2)
                              })));
                            return {
                              pos: [fp(pK, wK[0], iK[0]), fp(pK, wK[1], iK[1]), fp(pK, wK[2], iK[2])],
                              dir: [AK(0), AK(1), AK(2)],
                              age: 0,
                              life: fp(pK, KK.minLifeTime, KK.maxLifeTime),
                              size: fp(pK, KK.minSize, KK.maxSize),
                              colours: Fp(KK, pK),
                              velocityFactors: XK
                            }
                          }

                          function xp(KK, wK, iK, pK) {
                            if (wK < KK[0].at) return iK(Math.min(1, KK.length - 1));
                            for (let aK = 0; aK < KK.length - 1; aK++)
                              if (wK <= KK[aK + 1].at) {
                                const AK = KK[aK + 1].at - KK[aK].at;
                                return pK(iK(aK), iK(aK + 1), AK > 0 ? (wK - KK[aK].at) / AK : 1)
                              } return iK(KK.length - 1)
                          }

                          function yp(KK) {
                            return xp(KK.colours, KK.age / KK.life, (wK => KK.colours[wK].colour), ((KK, wK, iK) => [ep(KK[0], wK[0], iK), ep(KK[1], wK[1], iK), ep(KK[2], wK[2], iK), ep(KK[3], wK[3], iK)]))
                          }

                          function zp(KK, wK, iK) {
                            if (KK.age += iK, KK.age >= KK.life) return !1;
                            const pK = function(KK) {
                              return 0 === KK.velocityFactors.length ? 1 : xp(KK.velocityFactors, KK.age / KK.life, (wK => KK.velocityFactors[wK].factor), ep)
                            }(KK) * iK;
                            for (let AK = 0; AK < 3; AK++) {
                              var aK;
                              KK.pos[AK] += KK.dir[AK] * pK, KK.dir[AK] += (null !== (aK = wK[AK]) && void 0 !== aK ? aK : 0) * iK
                            }
                            return !0
                          }

                          function Sp(KK) {
                            return String(Math.round(1e6 * KK) / 1e6)
                          }

                          function mp(KK) {
                            return `[${KK.map(Sp).join(", ")}]`
                          }

                          function Tp(KK, wK) {
                            const iK = `${wK}    `;
                            return `[\n${(op(KK)?KK.map((KK=>{const wK=[`${iK}    timeFraction: ${Sp(KK.timeFraction)},`,`${iK}    minColor: ${mp(KK.minColor)},`];return KK.maxColor&&wK.push(`${iK}    maxColor: ${mp(KK.maxColor)},`),`${iK}{\n${wK.join("\n")}\n${iK}},`})):KK.map((KK=>`
                            $ {
                              iK
                            } {
                              color: $ {
                                mp(KK.color)
                              }
                            }, `))).join("\n")}\n${wK}]`
                          }
                          const Gp = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Ep = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const kp = .6;

                          function lp(KK, wK) {
                            return `${wK?"song":"sound"}:${KK}`
                          }
                          let np = {
                              track: null,
                              volume: kp
                            },
                            Bp = null,
                            Ka = 0,
                            wa = 0;
                          const ia = new Set;

                          function pa(KK) {
                            np = {
                              ...np,
                              ...KK
                            }, ia.forEach((KK => {
                              KK()
                            }))
                          }

                          function aa(KK) {
                            np.track && pa({
                              track: {
                                ...np.track,
                                ...KK
                              }
                            })
                          }

                          function Aa(KK) {
                            const [wK, iK] = (0, pK.useState)((() => KK(np))), aK = (0, pK.useRef)(KK);
                            return aK.current = KK, (0, pK.useEffect)((() => {
                              const KK = () => {
                                iK((() => aK.current(np)))
                              };
                              return ia.add(KK), KK(), () => {
                                ia.delete(KK)
                              }
                            }), []), wK
                          }

                          function Xa() {
                            Ka++;
                            const KK = Bp;
                            Bp = null, null === KK || void 0 === KK || KK.stop()
                          }

                          function Va(KK, wK) {
                            let pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Xa();
                            const aK = Ka,
                              {
                                track: AK
                              } = np,
                              XK = AK && AK.name === KK && AK.isSong === wK ? AK.duration : 0;
                            wa = pK, pa({
                              track: {
                                name: KK,
                                isSong: wK,
                                status: "loading",
                                duration: XK
                              }
                            }), Promise.all([iK.e(265), iK.e(337)]).then((() => iK(43428))).then((iK => {
                              let {
                                playDocsSound: AK
                              } = iK;
                              aK === Ka && (Bp = AK(KK, wK, np.volume, pK, {
                                onPlay: KK => {
                                  aK === Ka && aa({
                                    status: "playing",
                                    duration: KK
                                  })
                                },
                                onEnd: KK => {
                                  var wK, iK;
                                  aK === Ka && (Bp = null, KK ? pa({
                                    track: null
                                  }) : (wa = null !== (wK = null === (iK = np.track) || void 0 === iK ? void 0 : iK.duration) && void 0 !== wK ? wK : 0, aa({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((wK => {
                              console.error(`Could not play docs sound ${KK}`, wK), aK === Ka && pa({
                                track: null
                              })
                            }))
                          }

                          function ra() {
                            const {
                              track: KK
                            } = np;
                            if (!KK) return;
                            if ("playing" === KK.status && Bp) return wa = Bp.yI(), Bp.pause(), void aa({
                              status: "paused"
                            });
                            if ("loading" === KK.status) return Xa(), void aa({
                              status: "paused"
                            });
                            if (Bp) return void Bp.resume();
                            const wK = KK.duration > 0 && wa >= KK.duration - .05;
                            Va(KK.name, KK.isSong, wK ? 0 : wa)
                          }

                          function Qa() {
                            var KK;
                            return Bp && "playing" === (null === (KK = np.track) || void 0 === KK ? void 0 : KK.status) ? Bp.yI() : wa
                          }

                          function Wa(KK) {
                            var wK;
                            null === (wK = Bp) || void 0 === wK || wK.setVolume(KK), pa({
                              volume: KK
                            })
                          }

                          function Ua() {
                            Xa(), wa = 0, pa({
                              track: null
                            })
                          }
                          var va = iK(8662);
                          const sa = (0, pK.createContext)(null),
                            ja = 24,
                            ta = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Ra(KK, wK) {
                            const iK = "skins" === KK ? function(KK, wK) {
                              const iK = Dp.find((wK => KK.startsWith(wK.heading)));
                              return iK ? function(KK, wK) {
                                return `${KK}-${wK}`
                              }(iK.prefix, wK) : null
                            }(wK.heading, wK.name) : null;
                            return null === iK ? null : `${Cp}/${iK}.webp`
                          }

                          function ca(KK) {
                            let {
                              kind: wK,
                              entry: iK,
                              assets: aK,
                              renderedUrl: XK
                            } = KK;
                            const {
                              name: VK
                            } = iK, [rK, QK] = (0, pK.useState)(!1);
                            if ("icons" === wK && Mi(VK)) return (0, jK.jsx)(jp.b, {
                              className: "DocsTileIcon",
                              name: VK
                            });
                            let WK = null;
                            var UK;
                            if ("icons" === wK) WK = null !== (UK = null === aK || void 0 === aK ? void 0 : aK.getIngameIconUrl(VK)) && void 0 !== UK ? UK : null;
                            else if ("particles" === wK) {
                              var vK, sK, tK;
                              WK = null !== (vK = null === aK || void 0 === aK ? void 0 : aK.getParticleTextureUrl(null !== (sK = null === (tK = Op(VK)) || void 0 === tK ? void 0 : tK.texture) && void 0 !== sK ? sK : VK)) && void 0 !== vK ? vK : null
                            } else "skins" === wK && (WK = null !== XK && void 0 !== XK ? XK : ta.test(VK) ? `/textures/charSkins/previews/${VK}_preview.png` : null);
                            return !WK || rK ? (0, jK.jsx)(RK, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === wK ? "person" : "image"
                            }) : (0, jK.jsx)("img", {
                              className: AK()("DocsTileImage", {
                                Pixelated: "skins" !== wK
                              }),
                              src: WK,
                              srcSet: WK === XK ? `${WK} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${WK}`), QK(!0)
                              }
                            })
                          }

                          function Pa(KK) {
                            let {
                              entry: wK,
                              isSong: iK
                            } = KK;
                            const pK = Aa((KK => {
                                let {
                                  track: pK
                                } = KK;
                                return (null === pK || void 0 === pK ? void 0 : pK.name) === wK.name && pK.isSong === iK ? pK.status : null
                              })),
                              aK = null !== pK && "paused" !== pK;
                            return (0, jK.jsxs)("button", {
                              type: "button",
                              id: wK.anchor,
                              className: AK()("DocsSoundTile", {
                                Playing: aK
                              }),
                              "data-docs-track": lp(wK.name, iK),
                              "aria-label": aK ? `Pause ${wK.name}` : `Play ${wK.name}`,
                              onClick: () => {
                                null !== pK ? ra() : Va(wK.name, iK)
                              },
                              children: [(0, jK.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, jK.jsx)(RK, {
                                  name: aK ? "pause" : "play"
                                })
                              }), (0, jK.jsx)("code", {
                                className: "DocsSoundName",
                                children: wK.name
                              }), wK.caption && (0, jK.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: wK.caption
                              })]
                            })
                          }

                          function ua(KK) {
                            let {
                              kind: wK,
                              names: iK,
                              isSongs: aK
                            } = KK;
                            const XK = (0, va.b)(),
                              [VK, rK] = PK(),
                              QK = !1 === (null === VK || void 0 === VK ? void 0 : VK.failed) ? VK.text : null,
                              WK = (0, pK.useContext)(sa),
                              [UK, vK] = (0, pK.useState)(""),
                              sK = UK.trim().toLowerCase(),
                              tK = sK ? iK.filter((KK => KK.name.toLowerCase().includes(sK))) : iK;
                            return (0, jK.jsxs)("div", {
                              className: "DocsGallery",
                              children: [iK.length > ja && (0, jK.jsx)(sp, {
                                className: "DocsGalleryFilter",
                                value: UK,
                                placeholder: `Filter ${iK.length} names\u2026`,
                                label: "Filter names",
                                onChange: vK,
                                count: sK ? {
                                  visible: tK.length,
                                  total: iK.length
                                } : null
                              }), (0, jK.jsx)("div", {
                                className: AK()("DocsGalleryGrid", `Kind-${wK}`, {
                                  Songs: aK
                                }),
                                children: tK.map((KK => {
                                  if ("sounds" === wK) return (0, jK.jsx)(Pa, {
                                    entry: KK,
                                    isSong: aK
                                  }, KK.anchor);
                                  if (WK && "particles" === wK && Op(KK.name)) return (0, jK.jsxs)("button", {
                                    type: "button",
                                    id: KK.anchor,
                                    className: AK()("DocsTile Previewable", {
                                      Copied: QK === KK.name
                                    }),
                                    title: `Play "${KK.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      WK(KK.name), rK(KK.name)
                                    },
                                    children: [(0, jK.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, jK.jsx)(ca, {
                                        kind: wK,
                                        entry: KK,
                                        assets: XK,
                                        renderedUrl: null
                                      }), (0, jK.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, jK.jsx)(RK, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, jK.jsx)("span", {
                                      className: "DocsTileName",
                                      children: QK === KK.name ? "Copied!" : KK.name
                                    })]
                                  }, KK.anchor);
                                  const iK = Ra(wK, KK);
                                  return (0, jK.jsxs)("button", {
                                    type: "button",
                                    id: KK.anchor,
                                    className: AK()("DocsTile", {
                                      Copied: QK === KK.name
                                    }),
                                    title: `Copy "${KK.name}"`,
                                    onClick: () => {
                                      rK(KK.name)
                                    },
                                    children: [(0, jK.jsx)("span", {
                                      className: AK()("DocsTilePreview", {
                                        Rendered: null !== iK
                                      }),
                                      children: (0, jK.jsx)(ca, {
                                        kind: wK,
                                        entry: KK,
                                        assets: XK,
                                        renderedUrl: iK
                                      })
                                    }), (0, jK.jsx)("span", {
                                      className: "DocsTileName",
                                      children: QK === KK.name ? "Copied!" : KK.name
                                    })]
                                  }, KK.anchor)
                                }))
                              })]
                            })
                          }

                          function Ya(KK) {
                            let {
                              kind: wK,
                              content: iK,
                              blocks: pK
                            } = KK;
                            return (0, jK.jsx)(jK.Fragment, {
                              children: bp(wK, iK, pK).map(((KK, iK) => "block" === KK.kind ? (0, jK.jsx)(Xp, {
                                block: KK.block
                              }, iK) : (0, jK.jsx)(ua, {
                                kind: wK,
                                names: KK.names,
                                isSongs: KK.isSongs
                              }, iK)))
                            })
                          }
                          const qa = [{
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

                          function ga(KK) {
                            let {
                              cards: wK = qa,
                              label: iK = "Start here"
                            } = KK;
                            const aK = (0, pK.useContext)(Ai);
                            return (0, jK.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": iK,
                              children: wK.map((KK => {
                                let {
                                  pageId: wK,
                                  countNoun: iK
                                } = KK;
                                const pK = hw(wK);
                                return (0, jK.jsxs)(XK.b, {
                                  to: Mw(aK, pK),
                                  className: "DocsLandingCard",
                                  children: [(0, jK.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, jK.jsx)(RK, {
                                      name: pK.icon
                                    })
                                  }), (0, jK.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [pK.title, pK.badge && (0, jK.jsx)(Ii, {
                                      label: pK.badge.label
                                    })]
                                  }), (0, jK.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: pK.summary
                                  }), iK && (0, jK.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [bw(pK).sections.length, " ", iK]
                                  })]
                                }, wK)
                              }))
                            })
                          }

                          function Ia(KK, wK, iK) {
                            const aK = (0, VK.r)(),
                              [AK, XK] = (0, pK.useState)(""),
                              [rK, QK] = (0, pK.useState)(null),
                              WK = (0, pK.useRef)(null);
                            return (0, pK.useEffect)((() => {
                              const pK = (0, JK.r)(aK.hash),
                                AK = KK.find((KK => wK(KK) === pK));
                              if (void 0 !== AK) WK.current = AK, XK(AK), null === iK || void 0 === iK || iK(), QK(AK);
                              else if (null !== WK.current) {
                                const KK = WK.current;
                                WK.current = null, XK((wK => wK === KK ? "" : wK)), QK(null)
                              }
                            }), [KK, wK, iK, aK.hash, aK.key]), (0, pK.useEffect)((() => {
                              var KK;
                              null !== rK && (null === (KK = document.getElementById(wK(rK))) || void 0 === KK || KK.scrollIntoView({
                                block: "center"
                              }))
                            }), [wK, rK]), {
                              filter: AK,
                              setFilter: XK,
                              targetName: rK
                            }
                          }
                          const La = 240;

                          function Ha(KK) {
                            let {
                              faces: wK
                            } = KK;
                            return (0, jK.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, jK.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${wK.top}")`
                                }
                              }), (0, jK.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${wK.left}")`
                                }
                              }), (0, jK.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${wK.right}")`
                                }
                              })]
                            })
                          }

                          function ha(KK) {
                            let {
                              src: wK
                            } = KK;
                            const [iK, aK] = (0, pK.useState)(!1);
                            return iK ? null : (0, jK.jsx)("img", {
                              src: wK,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${wK}`), aK(!0)
                              }
                            })
                          }

                          function Na(KK) {
                            let {
                              kind: wK
                            } = KK;
                            const iK = vp(wK),
                              aK = (0, va.b)(),
                              [XK, VK] = (0, pK.useState)(null),
                              [rK, QK] = (0, pK.useState)(La),
                              WK = (0, pK.useMemo)((() => iK.entries.map((KK => KK.name))), [iK]),
                              UK = (0, pK.useCallback)((KK => hp(wK, KK)), [wK]),
                              vK = (0, pK.useCallback)((() => {
                                VK(null)
                              }), []),
                              {
                                filter: sK,
                                setFilter: tK,
                                targetName: cK
                              } = Ia(WK, UK, vK),
                              PK = sK.trim().toLowerCase(),
                              YK = iK.entries.filter((KK => (!PK || KK.name.toLowerCase().includes(PK)) && (!XK || KK.variants.includes(XK))));
                            return (0, jK.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [iK.notes.length > 0 && (0, jK.jsx)("div", {
                                className: "DocsProse",
                                children: iK.notes.map((KK => (0, jK.jsx)("p", {
                                  children: KK
                                }, KK)))
                              }), iK.legend.length > 0 && (0, jK.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, jK.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, jK.jsx)("thead", {
                                    children: (0, jK.jsxs)("tr", {
                                      children: [(0, jK.jsx)("th", {
                                        children: "Code"
                                      }), (0, jK.jsx)("th", {
                                        children: "Variant"
                                      }), (0, jK.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, jK.jsx)("tbody", {
                                    children: iK.legend.map((KK => (0, jK.jsxs)("tr", {
                                      children: [(0, jK.jsx)("td", {
                                        children: (0, jK.jsx)("button", {
                                          type: "button",
                                          className: AK()("DocsVariantChip", {
                                            Active: XK === KK.code
                                          }),
                                          "aria-pressed": XK === KK.code,
                                          title: `Show only ${wK} with ${KK.meaning} variants`,
                                          onClick: () => {
                                            VK(XK === KK.code ? null : KK.code)
                                          },
                                          children: KK.code
                                        })
                                      }), (0, jK.jsx)("td", {
                                        children: KK.meaning
                                      }), (0, jK.jsx)("td", {
                                        children: (0, jK.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: KK.usage
                                        })
                                      })]
                                    }, KK.code)))
                                  })]
                                })
                              }), iK.examples.length > 0 && (0, jK.jsx)(DK, {
                                lang: "text",
                                code: iK.examples.join("\n")
                              }), (0, jK.jsx)(sp, {
                                className: "DocsFilterBar",
                                value: sK,
                                placeholder: `Search ${iK.entries.length} ${wK}\u2026`,
                                label: `Search ${wK}`,
                                onChange: KK => {
                                  tK(KK), QK(La)
                                },
                                count: PK || XK ? {
                                  visible: YK.length,
                                  total: iK.entries.length
                                } : null,
                                children: XK && (0, jK.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    VK(null)
                                  },
                                  children: [XK, " ", (0, jK.jsx)(RK, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, jK.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: YK.slice(0, rK).map((KK => {
                                  const iK = "blocks" === wK ? null === aK || void 0 === aK ? void 0 : aK.getBlockFaces(KK.name) : null,
                                    pK = aK && !iK ? aK.getItemTextureUrl(KK.name) : null;
                                  return (0, jK.jsxs)("div", {
                                    id: hp(wK, KK.name),
                                    className: AK()("DocsCatalogueTile", {
                                      Linked: KK.name === cK
                                    }),
                                    children: [(0, jK.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [iK && (0, jK.jsx)(Ha, {
                                        faces: iK
                                      }), pK && (0, jK.jsx)(ha, {
                                        src: pK
                                      })]
                                    }), (0, jK.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: KK.name
                                    }), KK.variants.length > 0 && (0, jK.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: KK.variants.map((KK => (0, jK.jsx)("span", {
                                        children: KK
                                      }, KK)))
                                    }), (0, jK.jsx)(uK, {
                                      text: KK.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, KK.name)
                                }))
                              }), YK.length > rK && (0, jK.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  QK(YK.length)
                                },
                                children: ["Show all ", YK.length]
                              }), 0 === YK.length && (0, jK.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", wK, " match."]
                              })]
                            })
                          }
                          var ba = iK(2114),
                            Ca = iK(730);
                          const Da = .95 * ba.b;

                          function Ja(KK) {
                            return /^\s*```/.test(KK)
                          }

                          function Ma(KK, wK) {
                            const iK = [
                              []
                            ];
                            let pK = !1;
                            for (const aK of KK.split("\n")) !pK && wK(aK) && iK.at(-1).length > 0 && iK.push([]), Ja(aK) && (pK = !pK), iK.at(-1).push(aK);
                            return iK.map((KK => KK.join("\n").trim())).filter(Boolean)
                          }

                          function Oa(KK, wK) {
                            const iK = `${"#".repeat(wK)} `,
                              pK = [];
                            let aK = !1;
                            for (const AK of KK.split("\n")) Ja(AK) ? aK = !aK : !aK && AK.startsWith(iK) && pK.push(AK.slice(iK.length).trim());
                            return pK
                          }

                          function da(KK) {
                            const wK = KK.markdown.replace(/^\s*# .*\n/, "").trim();
                            return KK.badge ? `${KK.badge.note}\n\n${wK}` : wK
                          }

                          function fa(KK) {
                            return KK.badge ? `${KK.title} (${KK.badge.label})` : KK.title
                          }
                          class ea {
                            constructor(KK, wK) {
                              this.origin = wK, this.pages = void 0, this.partPaths = new Map;
                              const iK = KK.map((KK => {
                                const wK = wK => this.resolveLinks(KK, wK).length,
                                  iK = function(KK, wK) {
                                    const iK = KK.map((KK => wK(KK.markdown) + 2)),
                                      pK = iK.reduce(((KK, wK) => KK + wK), 0),
                                      aK = pK / Math.ceil(pK / Da),
                                      AK = [];
                                    let XK = 0;
                                    return KK.forEach(((KK, wK) => {
                                      const pK = iK[wK];
                                      (0 === AK.length || XK + pK > Da || XK + pK / 2 > aK) && (AK.push([]), XK = 0), AK.at(-1).push(KK), XK += pK
                                    })), AK
                                  }(function(KK, wK) {
                                    return Ma(KK, (KK => KK.startsWith("## "))).flatMap((KK => {
                                      var iK;
                                      const pK = null !== (iK = Oa(KK, 2)[0]) && void 0 !== iK ? iK : "";
                                      if (wK(KK) <= Da) return [{
                                        markdown: KK,
                                        section: pK
                                      }];
                                      let aK = !1,
                                        AK = "";
                                      return Ma(KK, (KK => {
                                        const wK = aK && "" !== KK.trim();
                                        return aK = "" === KK.trim(), wK
                                      })).map((KK => {
                                        var wK;
                                        const iK = Oa(KK, 3),
                                          aK = KK.startsWith("### ") ? iK[0] : AK;
                                        return AK = null !== (wK = iK.at(-1)) && void 0 !== wK ? wK : AK, {
                                          markdown: KK,
                                          section: pK || aK
                                        }
                                      }))
                                    }))
                                  }(da(KK), wK), wK);
                                return {
                                  page: KK,
                                  groups: iK.length > 1 ? iK : []
                                }
                              }));
                              for (const {
                                  page: pK,
                                  groups: aK
                                }
                                of iK) aK.forEach(((KK, wK) => {
                                const iK = (0, ba.s)(pK.slug, wK);
                                for (const aK of KK.flatMap((KK => [...Oa(KK.markdown, 2), ...Oa(KK.markdown, 3)]))) {
                                  const KK = `${pK.id}#${(0,JK.s)(aK)}`;
                                  this.partPaths.has(KK) || this.partPaths.set(KK, iK)
                                }
                              }));
                              this.pages = iK.map((KK => {
                                let {
                                  page: wK,
                                  groups: iK
                                } = KK;
                                return {
                                  page: wK,
                                  path: (0, ba.r)(wK.slug),
                                  markdown: `# ${fa(wK)}\n\n${this.resolveLinks(wK,da(wK))}\n`,
                                  parts: iK.map(((KK, pK) => this.renderPart(wK, KK, pK, iK.length)))
                                }
                              }))
                            }
                            url(KK) {
                              return `${this.origin}${KK}`
                            }
                            getPage(KK) {
                              return this.pages.find((wK => wK.page.id === KK))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((KK => (KK.parts.length > 0 ? KK.parts : [{
                                path: KK.path,
                                label: "",
                                markdown: KK.markdown
                              }]).filter((KK => KK.markdown.length > ba.b))))
                            }
                            markdownUrl(KK, wK) {
                              const iK = wK && this.partPaths.get(`${KK.id}#${wK}`) || (0, ba.r)(KK.slug);
                              return this.url(wK ? `${iK}#${wK}` : iK)
                            }
                            resolveLinks(KK, wK) {
                              return wK.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((wK, iK) => {
                                var pK;
                                if (iK.startsWith("/")) return `](${this.url(iK)})`;
                                const aK = null !== (pK = Dw(iK)) && void 0 !== pK ? pK : this.samePageTarget(KK, iK);
                                return aK ? `](${this.markdownUrl(aK.page,aK.anchor)})` : wK
                              }))
                            }
                            samePageTarget(KK, wK) {
                              const iK = (0, JK.s)(wK.slice(1));
                              return Cw(KK, iK) ? {
                                page: KK,
                                anchor: iK
                              } : null
                            }
                            renderPart(KK, wK, iK, pK) {
                              const aK = function(KK) {
                                  const wK = KK.map((KK => KK.section)).filter(Boolean);
                                  if (0 === wK.length) return "";
                                  const iK = wK[0],
                                    pK = wK.at(-1);
                                  return iK === pK ? iK : `${iK} to ${pK}`
                                }(wK),
                                AK = wK.map((KK => KK.markdown)).join("\n\n"),
                                XK = aK ? `It covers ${aK}. ` : "",
                                VK = `Part ${iK+1} of ${pK} of [${fa(KK)}](${this.url((0,ba.r)(KK.slug))}). ${XK}[llms.txt](${this.url(ba.f)}) lists every part.`;
                              return {
                                path: (0, ba.s)(KK.slug, iK),
                                label: aK,
                                markdown: `# ${fa(KK)}, part ${iK+1} of ${pK}\n\n${VK}\n\n${this.resolveLinks(KK,AK)}\n`
                              }
                            }
                            llmsTxt(KK) {
                              const wK = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${oa(ba.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const iK of Hw) {
                                wK.push("", `## ${iK.title}`, "");
                                for (const KK of iK.pageIds) {
                                  const iK = this.getPage(KK),
                                    {
                                      page: pK,
                                      parts: aK
                                    } = iK,
                                    AK = `About ${oa(iK.markdown.length)} tokens${aK.length>0?`, in ${aK.length} parts:`:"."}`;
                                  wK.push(`- [${fa(pK)}](${this.url(iK.path)}): ${pK.summary} ${AK}`), aK.forEach(((KK, iK) => {
                                    wK.push(`  - [Part ${iK+1}${KK.label?`: ${KK.label}`:""}](${this.url(KK.path)})`)
                                  }))
                                }
                              }
                              return wK.push("", "## Optional", "", `- [Every page in one file](${this.url(ba.e)}): About ${oa(KK.length)} tokens, for a model with a large context window.`, ""), wK.join("\n")
                            }
                            llmsFullTxt() {
                              return Hw.flatMap((KK => KK.pageIds.map((KK => this.getPage(KK).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const KK = this.llmsFullTxt(),
                                wK = this.llmsTxt(KK),
                                iK = new Map([
                                  [ba.p, wK],
                                  [ba.f, wK],
                                  [ba.e, KK]
                                ]);
                              for (const pK of this.pages) {
                                iK.set(pK.path, pK.markdown);
                                for (const KK of pK.parts) iK.set(KK.path, KK.markdown)
                              }
                              return iK
                            }
                          }

                          function oa(KK) {
                            return `${Math.max(1,Math.round(KK/4e3))}K`
                          }
                          let Fa = null;

                          function Za() {
                            return Fa ??= new ea(Lw, Ca.c), Fa
                          }
                          var xa = iK(8671);
                          const ya = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: xa.n
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: Xw,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${ba.j} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function za(KK, wK) {
                            const iK = new Set;
                            return Hw.flatMap((pK => {
                              if (pK.section === KK) return [{
                                key: pK.title,
                                title: pK.title,
                                links: pK.pageIds.map((KK => ({
                                  pageId: KK
                                })))
                              }];
                              const aK = ya[pK.section];
                              return iK.has(pK.section) || wK && !aK.inStudio ? [] : (iK.add(pK.section), [{
                                key: pK.section,
                                title: aK.groupTitle,
                                links: [{
                                  pageId: aK.landingPageId,
                                  label: aK.linkTitle
                                }]
                              }])
                            }))
                          }
                          const Sa = [xa.h, xa.p];

                          function ma(KK) {
                            return Za().getPage(KK.id).parts.length > 0 ? `Read ${ba.j}, then the parts of ${ya[KK.section].promptOwner} ${KK.title} page it lists, so I can ask questions about it.` : `Read ${Ca.c}${(0,ba.r)(KK.slug)} so I can ask questions about it. ${ya[KK.section].promptIndex}`
                          }

                          function Ta(KK) {
                            let {
                              page: wK
                            } = KK;
                            const [iK, pK] = PK();
                            return (0, jK.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, jK.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  pK(Za().getPage(wK.id).markdown)
                                },
                                children: [(0, jK.jsx)(RK, {
                                  name: !1 === (null === iK || void 0 === iK ? void 0 : iK.failed) ? "check" : "copy"
                                }), (0, jK.jsx)("span", {
                                  children: iK ? iK.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Sa.map((KK => (0, jK.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, xa.e)(KK, ma(wK)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, jK.jsx)(RK, {
                                  name: "external-link"
                                }), (0, jK.jsxs)("span", {
                                  children: ["Open in ", KK.name]
                                })]
                              }, KK.name)))]
                            })
                          }
                          var Ga = iK(8677);

                          function Ea(KK) {
                            let {
                              label: wK,
                              min: iK,
                              max: pK,
                              step: aK,
                              low: AK,
                              high: XK,
                              onChange: VK
                            } = KK;
                            return (0, jK.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, jK.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, jK.jsx)("span", {
                                  children: wK
                                }), (0, jK.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: AK === XK ? AK : `${AK}\u2013${XK}`
                                })]
                              }), (0, jK.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, jK.jsx)("input", {
                                  type: "range",
                                  min: iK,
                                  max: pK,
                                  step: aK,
                                  value: Math.min(pK, AK),
                                  "aria-label": `Minimum ${wK.toLowerCase()}`,
                                  onChange: KK => {
                                    const wK = Number(KK.target.value);
                                    VK(wK, Math.max(wK, XK))
                                  }
                                }), (0, jK.jsx)("input", {
                                  type: "range",
                                  min: iK,
                                  max: pK,
                                  step: aK,
                                  value: Math.min(pK, XK),
                                  "aria-label": `Maximum ${wK.toLowerCase()}`,
                                  onChange: KK => {
                                    const wK = Number(KK.target.value);
                                    VK(Math.min(wK, AK), wK)
                                  }
                                })]
                              })]
                            })
                          }

                          function ka(KK) {
                            let {
                              label: wK,
                              min: iK,
                              max: pK,
                              step: aK,
                              value: AK,
                              onChange: XK,
                              format: VK = String
                            } = KK;
                            return (0, jK.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, jK.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, jK.jsx)("span", {
                                  children: wK
                                }), (0, jK.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: VK(AK)
                                })]
                              }), (0, jK.jsx)("input", {
                                type: "range",
                                min: iK,
                                max: pK,
                                step: aK,
                                value: Math.min(pK, Math.max(iK, AK)),
                                "aria-label": wK,
                                onChange: KK => {
                                  XK(Number(KK.target.value))
                                }
                              })]
                            })
                          }

                          function la(KK) {
                            let {
                              opts: wK,
                              onChange: iK
                            } = KK;
                            const pK = wK.colorGradients;
                            if (!op(pK)) return (0, jK.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, jK.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, jK.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, jK.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: pK.map(((KK, wK) => (0, jK.jsx)("input", {
                                  type: "color",
                                  value: (0, Ga.f)(KK.color),
                                  "aria-label": `Colour ${wK+1}`,
                                  onChange: KK => {
                                    const aK = [...pK];
                                    aK[wK] = {
                                      color: (0, Ga.c)(KK.target.value)
                                    }, iK(aK)
                                  }
                                }, wK)))
                              })]
                            });
                            const aK = (KK, wK) => {
                              const aK = [...pK];
                              aK[KK] = wK, iK(aK)
                            };
                            return (0, jK.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, jK.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, jK.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, jK.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), pK.map(((KK, wK) => {
                                var iK;
                                const pK = null !== (iK = KK.maxColor) && void 0 !== iK ? iK : KK.minColor;
                                return (0, jK.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, jK.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * KK.timeFraction), "%"]
                                  }), (0, jK.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,Ga.f)(KK.minColor)}, ${(0,Ga.f)(pK)})`
                                    }
                                  }), (0, jK.jsx)("input", {
                                    type: "color",
                                    value: (0, Ga.f)(KK.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*KK.timeFraction)}%`,
                                    onChange: iK => {
                                      aK(wK, {
                                        ...KK,
                                        minColor: [...(0, Ga.c)(iK.target.value), KK.minColor[3]]
                                      })
                                    }
                                  }), (0, jK.jsx)("input", {
                                    type: "color",
                                    value: (0, Ga.f)(pK),
                                    "aria-label": `Maximum colour at ${Math.round(100*KK.timeFraction)}%`,
                                    onChange: iK => {
                                      aK(wK, {
                                        ...KK,
                                        maxColor: [...(0, Ga.c)(iK.target.value), pK[3]]
                                      })
                                    }
                                  })]
                                }, wK)
                              }))]
                            })
                          }
                          const na = [-.5, -.5, -.5],
                            Ba = [.5, .5, .5],
                            KA = [0, 1, 2, 3, 4, 5, 6, 7].map((KK => [1 & KK ? Ba[0] : na[0], 2 & KK ? Ba[1] : na[1], 4 & KK ? Ba[2] : na[2]]));class wA {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(KK, wK, iK, pK) {
                              const aK = Math.round(31 * wK),
                                AK = Math.round(31 * iK),
                                XK = Math.round(31 * pK),
                                VK = `${aK}|${AK}|${XK}`;
                              let rK = this.tints.get(KK);
                              (!rK || rK.size > 2e3) && (rK = new Map, this.tints.set(KK, rK));
                              let QK = rK.get(VK);
                              if (QK) return QK;
                              QK = document.createElement("canvas"), QK.width = KK.naturalWidth || 16, QK.height = KK.naturalHeight || 16;
                              const WK = QK.getContext("2d");
                              return WK ? (WK.imageSmoothingEnabled = !1, WK.drawImage(KK, 0, 0, QK.width, QK.height), WK.globalCompositeOperation = "multiply", WK.fillStyle = `rgb(${aK/31*255}, ${AK/31*255}, ${XK/31*255})`, WK.fillRect(0, 0, QK.width, QK.height), WK.globalCompositeOperation = "destination-in", WK.drawImage(KK, 0, 0, QK.width, QK.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), rK.set(VK, QK), QK
                            }
                          }

                          function iA(KK) {
                            let {
                              opts: wK,
                              textureUrl: iK,
                              burst: aK,
                              paused: AK
                            } = KK;
                            const XK = (0, pK.useRef)(null),
                              VK = (0, pK.useRef)(wK);
                            VK.current = wK;
                            const rK = (0, pK.useRef)(AK);
                            rK.current = AK;
                            const QK = (0, pK.useRef)(null),
                              WK = (0, pK.useRef)(null),
                              UK = (0, pK.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(KK) {
                                let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const iK = [-.5, -.5, -.5],
                                  pK = [.5, .5, .5];
                                let aK = .5;
                                for (let AK = 0; AK < 40; AK++) {
                                  const AK = Zp(KK, iK, pK, wK),
                                    XK = Math.max(AK.life / 30, .001);
                                  for (; zp(AK, KK.gravity, XK);) aK = Math.max(aK, Math.hypot(AK.pos[0], AK.pos[1], AK.pos[2]) + AK.size / 2)
                                }
                                return aK
                              }(wK)))), [wK]),
                              vK = (0, pK.useRef)(UK);
                            return vK.current = UK, (0, pK.useEffect)((() => {
                              if (QK.current = null, !iK) return;
                              const KK = new Image;
                              let wK = !1;
                              return KK.onload = () => {
                                wK || (QK.current = KK)
                              }, KK.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${iK}`)
                              }, KK.src = iK, () => {
                                wK = !0
                              }
                            }), [iK]), (0, pK.useEffect)((() => {
                              var KK;
                              null === (KK = WK.current) || void 0 === KK || KK.call(WK)
                            }), [wK, aK]), (0, pK.useEffect)((() => {
                              const KK = XK.current,
                                wK = null === KK || void 0 === KK ? void 0 : KK.getContext("2d");
                              if (!KK || !wK) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const iK = new wA;
                              let pK = [],
                                aK = 0,
                                AK = -.7,
                                UK = vK.current,
                                sK = performance.now(),
                                jK = 0,
                                tK = !0,
                                RK = null;
                              const cK = () => {
                                const KK = VK.current,
                                  wK = Math.min(400, Math.max(0, Math.ceil(KK.manualEmitCount)));
                                pK = [];
                                for (let iK = 0; iK < wK; iK++) pK.push(Zp(KK, na, Ba, Math.random));
                                aK = 0
                              };
                              WK.current = cK, cK();
                              const PK = XK => {
                                jK = requestAnimationFrame(PK);
                                const WK = Math.min(.05, (XK - sK) / 1e3);
                                if (sK = XK, !tK) return;
                                const uK = window.devicePixelRatio || 1,
                                  YK = Math.round(KK.clientWidth * uK),
                                  qK = Math.round(KK.clientHeight * uK);
                                if (0 === YK || 0 === qK) return;
                                KK.width === YK && KK.height === qK || (KK.width = YK, KK.height = qK);
                                const gK = VK.current;
                                null === RK && (AK += .18 * WK), UK += (vK.current - UK) * Math.min(1, 4 * WK);
                                const IK = .6 * WK;
                                pK = pK.filter((KK => zp(KK, gK.gravity, IK))), 0 !== pK.length || rK.current || (aK += WK, aK > .6 && cK());
                                const LK = function(KK, wK, iK, pK) {
                                  const aK = 3.2 * pK,
                                    AK = .44 * Math.min(KK, wK) * aK / pK,
                                    XK = Math.cos(iK),
                                    VK = Math.sin(iK),
                                    rK = Math.cos(.42),
                                    QK = Math.sin(.42);
                                  return (iK, pK, WK) => {
                                    const UK = iK * VK + WK * XK,
                                      vK = aK - (pK * QK + UK * rK);
                                    if (vK < .05) return null;
                                    const sK = AK / vK;
                                    return {
                                      x: KK / 2 + (iK * XK - WK * VK) * sK,
                                      y: wK / 2 - (pK * rK - UK * QK) * sK,
                                      scale: sK,
                                      depth: vK
                                    }
                                  }
                                }(YK, qK, AK, UK);
                                ! function(KK, wK, iK, pK, aK) {
                                  const AK = KK.createLinearGradient(0, 0, 0, iK);
                                  AK.addColorStop(0, "#23262d"), AK.addColorStop(1, "#16181c"), KK.globalCompositeOperation = "source-over", KK.globalAlpha = 1, KK.fillStyle = AK, KK.fillRect(0, 0, wK, iK);
                                  const XK = (wK, iK) => {
                                      const aK = pK(wK[0], wK[1], wK[2]),
                                        AK = pK(iK[0], iK[1], iK[2]);
                                      aK && AK && (KK.beginPath(), KK.moveTo(aK.x, aK.y), KK.lineTo(AK.x, AK.y), KK.stroke())
                                    },
                                    VK = Math.ceil(aK) + 1,
                                    rK = na[1];
                                  KK.lineWidth = 1, KK.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let QK = -VK; QK <= VK; QK++) XK([QK + .5, rK, .5 - VK], [QK + .5, rK, VK + .5]), XK([.5 - VK, rK, QK + .5], [VK + .5, rK, QK + .5]);
                                  KK.strokeStyle = "rgba(255, 255, 255, 0.28)", KK.setLineDash([4, 4]);
                                  for (const QK of KA)
                                    for (const KK of KA) {
                                      const wK = [0, 1, 2].filter((wK => QK[wK] !== KK[wK]));
                                      1 === wK.length && QK[wK[0]] < KK[wK[0]] && XK(QK, KK)
                                    }
                                  KK.setLineDash([])
                                }(wK, YK, qK, LK, UK);
                                const HK = QK.current,
                                  hK = pK.map((KK => ({
                                    particle: KK,
                                    at: LK(KK.pos[0], KK.pos[1], KK.pos[2])
                                  }))).filter((KK => null !== KK.at)).sort(((KK, wK) => wK.at.depth - KK.at.depth));
                                wK.imageSmoothingEnabled = !1;
                                for (const KK of function(KK) {
                                    switch (KK) {
                                      case Mp.d.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case Mp.d.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case Mp.d.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case Mp.d.MultiplyAdd:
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
                                  }(gK.blendMode)) {
                                  wK.globalCompositeOperation = KK.operation;
                                  for (const {
                                      particle: pK,
                                      at: aK
                                    }
                                    of hK) {
                                    const [AK, XK, VK, rK] = yp(pK), QK = Math.max(1, pK.size * aK.scale);
                                    wK.globalAlpha = KK.usesAlpha ? Math.min(1, Math.max(0, rK)) : 1, HK ? wK.drawImage(iK.get(HK, AK, XK, VK), aK.x - QK / 2, aK.y - QK / 2, QK, QK) : (wK.fillStyle = `rgb(${255*AK}, ${255*XK}, ${255*VK})`, wK.fillRect(aK.x - QK / 2, aK.y - QK / 2, QK, QK))
                                  }
                                }
                                wK.globalCompositeOperation = "source-over", wK.globalAlpha = 1
                              };
                              jK = requestAnimationFrame(PK);
                              const uK = new IntersectionObserver((KK => {
                                let [wK] = KK;
                                tK = wK.isIntersecting
                              }));
                              uK.observe(KK);
                              const YK = wK => {
                                  RK = wK.clientX, KK.setPointerCapture(wK.pointerId)
                                },
                                qK = KK => {
                                  null !== RK && (AK += .01 * (KK.clientX - RK), RK = KK.clientX)
                                },
                                gK = () => {
                                  RK = null
                                };
                              return KK.addEventListener("pointerdown", YK), KK.addEventListener("pointermove", qK), KK.addEventListener("pointerup", gK), KK.addEventListener("pointercancel", gK), () => {
                                cancelAnimationFrame(jK), uK.disconnect(), WK.current = null, KK.removeEventListener("pointerdown", YK), KK.removeEventListener("pointermove", qK), KK.removeEventListener("pointerup", gK), KK.removeEventListener("pointercancel", gK)
                              }
                            }), []), (0, jK.jsx)("canvas", {
                              ref: XK,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${wK.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const pA = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            aA = [{
                              mode: Mp.d.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: Mp.d.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: Mp.d.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: Mp.d.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: Mp.d.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            AA = (0, pK.forwardRef)((function(KK, wK) {
                              var iK, aK;
                              let {
                                textures: XK
                              } = KK;
                              const VK = (0, va.b)(),
                                rK = (0, pK.useRef)(null),
                                [QK, WK] = (0, pK.useState)(dp),
                                [UK, vK] = (0, pK.useState)("example"),
                                [sK, tK] = (0, pK.useState)(0),
                                [cK, PK] = (0, pK.useState)(!1),
                                YK = KK => {
                                  const wK = "example" === KK ? dp : Op(KK);
                                  wK && (WK(wK), vK(KK))
                                };
                              (0, pK.useImperativeHandle)(wK, (() => ({
                                preview: KK => {
                                  var wK;
                                  YK(KK), null === (wK = rK.current) || void 0 === wK || wK.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const qK = KK => {
                                  WK({
                                    ...QK,
                                    ...KK
                                  }), vK(null)
                                },
                                gK = function(KK, wK) {
                                  if (null !== wK) return `${Gp}    presetId: "${wK}",\n${Ep}\n})`;
                                  const iK = KK.velocityGradients.map((KK => `        {\n            timeFraction: ${Sp(KK.timeFraction)},\n            factor: ${Sp(KK.factor)},\n            factor2: ${Sp(KK.factor2)},\n        },`)),
                                    pK = [`    dir1: ${mp(KK.dir1)},`, `    dir2: ${mp(KK.dir2)},`, Ep, `    texture: "${KK.texture}",`, `    minLifeTime: ${Sp(KK.minLifeTime)},`, `    maxLifeTime: ${Sp(KK.maxLifeTime)},`, `    minEmitPower: ${Sp(KK.minEmitPower)},`, `    maxEmitPower: ${Sp(KK.maxEmitPower)},`, `    minSize: ${Sp(KK.minSize)},`, `    maxSize: ${Sp(KK.maxSize)},`, `    manualEmitCount: ${Sp(KK.manualEmitCount)},`, `    gravity: ${mp(KK.gravity)},`, `    colorGradients: ${Tp(KK.colorGradients,"    ")},`, `    velocityGradients: ${iK.length>0?`[\n${iK.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Sp(KK.blendMode)},`];
                                  return void 0 !== KK.hideDist && pK.push(`    hideDist: ${Sp(KK.hideDist)},`), `${Gp}${pK.join("\n")}\n})`
                                }(QK, null === UK || "example" === UK ? null : UK),
                                IK = XK.includes(QK.texture) ? XK : [...XK, QK.texture];
                              return (0, jK.jsxs)("section", {
                                ref: rK,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, jK.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, jK.jsxs)("div", {
                                    children: [(0, jK.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, jK.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, jK.jsx)(uK, {
                                    text: gK,
                                    label: "Copy code"
                                  })]
                                }), (0, jK.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, jK.jsx)("button", {
                                    type: "button",
                                    className: AK()("DocsVariantChip", {
                                      Active: "example" === UK
                                    }),
                                    onClick: () => {
                                      YK("example")
                                    },
                                    children: "Example"
                                  }), pA.filter((KK => null !== Op(KK))).map((KK => (0, jK.jsx)("button", {
                                    type: "button",
                                    className: AK()("DocsVariantChip", {
                                      Active: UK === KK
                                    }),
                                    onClick: () => {
                                      YK(KK)
                                    },
                                    children: KK
                                  }, KK))), (0, jK.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== UK && void 0 !== UK ? UK : "custom",
                                    "aria-label": "Preset",
                                    onChange: KK => {
                                      YK(KK.target.value)
                                    },
                                    children: [(0, jK.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === UK && (0, jK.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Jp.c.map((KK => (0, jK.jsx)("option", {
                                      value: KK,
                                      children: KK
                                    }, KK)))]
                                  })]
                                }), (0, jK.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, jK.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, jK.jsx)(iA, {
                                      opts: QK,
                                      textureUrl: null !== (iK = null === VK || void 0 === VK ? void 0 : VK.getParticleTextureUrl(QK.texture)) && void 0 !== iK ? iK : null,
                                      burst: sK,
                                      paused: cK
                                    }), (0, jK.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, jK.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          tK(sK + 1)
                                        },
                                        children: [(0, jK.jsx)(RK, {
                                          name: "replay"
                                        }), (0, jK.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, jK.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": cK,
                                        onClick: () => {
                                          PK(!cK)
                                        },
                                        children: [(0, jK.jsx)(RK, {
                                          name: cK ? "play" : "pause"
                                        }), (0, jK.jsx)("span", {
                                          children: cK ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, jK.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, jK.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, jK.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, jK.jsx)("span", {
                                          children: "Texture"
                                        }), (0, jK.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: QK.texture
                                        })]
                                      }), (0, jK.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: IK.map((KK => {
                                          var wK;
                                          const iK = null !== (wK = null === VK || void 0 === VK ? void 0 : VK.getParticleTextureUrl(KK)) && void 0 !== wK ? wK : null;
                                          return (0, jK.jsx)("button", {
                                            type: "button",
                                            className: AK()("DocsParticleTexture", {
                                              Active: QK.texture === KK
                                            }),
                                            title: KK,
                                            "aria-label": KK,
                                            "aria-pressed": QK.texture === KK,
                                            onClick: () => {
                                              qK({
                                                texture: KK
                                              })
                                            },
                                            children: iK ? (0, jK.jsx)("img", {
                                              src: iK,
                                              alt: ""
                                            }) : (0, jK.jsx)(RK, {
                                              name: "image"
                                            })
                                          }, KK)
                                        }))
                                      })]
                                    }), (0, jK.jsx)(ka, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: QK.manualEmitCount,
                                      onChange: KK => {
                                        qK({
                                          manualEmitCount: KK
                                        })
                                      }
                                    }), (0, jK.jsx)(Ea, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: QK.minLifeTime,
                                      high: QK.maxLifeTime,
                                      onChange: (KK, wK) => {
                                        qK({
                                          minLifeTime: KK,
                                          maxLifeTime: wK
                                        })
                                      }
                                    }), (0, jK.jsx)(Ea, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: QK.minEmitPower,
                                      high: QK.maxEmitPower,
                                      onChange: (KK, wK) => {
                                        qK({
                                          minEmitPower: KK,
                                          maxEmitPower: wK
                                        })
                                      }
                                    }), (0, jK.jsx)(Ea, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: QK.minSize,
                                      high: QK.maxSize,
                                      onChange: (KK, wK) => {
                                        qK({
                                          minSize: KK,
                                          maxSize: wK
                                        })
                                      }
                                    }), (0, jK.jsx)(ka, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (aK = QK.gravity[1]) && void 0 !== aK ? aK : 0,
                                      onChange: KK => {
                                        var wK, iK;
                                        qK({
                                          gravity: [null !== (wK = QK.gravity[0]) && void 0 !== wK ? wK : 0, KK, null !== (iK = QK.gravity[2]) && void 0 !== iK ? iK : 0]
                                        })
                                      }
                                    }), (0, jK.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, jK.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, jK.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, jK.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: QK.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: KK => {
                                          qK({
                                            blendMode: Number(KK.target.value)
                                          })
                                        },
                                        children: aA.map((KK => {
                                          let {
                                            mode: wK,
                                            label: iK
                                          } = KK;
                                          return (0, jK.jsx)("option", {
                                            value: wK,
                                            children: iK
                                          }, wK)
                                        }))
                                      })]
                                    }), (0, jK.jsx)(la, {
                                      opts: QK,
                                      onChange: KK => {
                                        qK({
                                          colorGradients: KK
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, jK.jsx)(DK, {
                                  code: gK,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var XA = iK(8681),
                            VA = iK(2713);

                          function rA(KK, wK) {
                            return KK ? XA.d.includes(wK) ? KK.getIngameIconUrl(wK) : KK.getItemIconUrl(wK) : null
                          }

                          function QA(KK) {
                            var wK, iK, pK;
                            let {
                              part: aK,
                              assets: XK
                            } = KK;
                            const VK = rA(XK, aK.icon),
                              rK = null !== (wK = null === (iK = aK.style) || void 0 === iK ? void 0 : iK.fontSize) && void 0 !== wK ? wK : "1.8em",
                              QK = (0, Di.Hc)(aK.style);
                            return (0, jK.jsxs)("span", {
                              className: AK()("DocsBloxdTextIcon", {
                                Missing: !VK
                              }),
                              style: {
                                width: rK,
                                height: rK,
                                opacity: null === (pK = aK.style) || void 0 === pK ? void 0 : pK.opacity
                              },
                              title: VK ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [VK && QK && (0, jK.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: QK,
                                  maskImage: `url("${VK}")`,
                                  WebkitMaskImage: `url("${VK}")`
                                }
                              }), VK ? (0, jK.jsx)("img", {
                                src: VK,
                                alt: "",
                                className: AK()({
                                  Tinted: QK
                                })
                              }) : (0, jK.jsx)(RK, {
                                name: "image"
                              })]
                            })
                          }

                          function WA(KK) {
                            let {
                              parts: wK,
                              className: iK
                            } = KK;
                            const pK = (0, va.b)(),
                              aK = [];
                            let XK = [];
                            const VK = KK => {
                              XK.length > 0 && (aK.push((0, jK.jsx)(VA.b, {
                                text: XK
                              }, `run-${KK}`)), XK = [])
                            };
                            return wK.forEach(((KK, wK) => {
                              "icon" !== fi(KK) || Mi(KK.icon) ? XK.push(KK) : (VK(wK), aK.push((0, jK.jsx)(QA, {
                                part: KK,
                                assets: pK
                              }, `icon-${wK}`)))
                            })), VK(wK.length), (0, jK.jsx)("div", {
                              className: AK()("DocsStyledTextPreview", iK),
                              children: aK
                            })
                          }
                          const UA = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let vA = null;

                          function sA(KK) {
                            if (vA ??= document.createElement("canvas").getContext("2d"), !vA) return "#000000";
                            vA.fillStyle = "#000000", vA.fillStyle = KK;
                            const wK = vA.fillStyle;
                            return wK.startsWith("#") ? wK : "#000000"
                          }

                          function jA(KK) {
                            let {
                              value: wK,
                              label: iK,
                              onChange: pK
                            } = KK;
                            return (0, jK.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, jK.jsx)("input", {
                                type: "color",
                                value: sA(wK),
                                "aria-label": `${iK} picker`,
                                onChange: KK => {
                                  pK(KK.target.value)
                                }
                              }), (0, jK.jsx)("input", {
                                type: "text",
                                value: wK,
                                placeholder: "#ffb914 or gold",
                                "aria-label": iK,
                                spellCheck: !1,
                                onChange: KK => {
                                  pK(KK.target.value)
                                }
                              })]
                            })
                          }

                          function tA(KK) {
                            let {
                              value: wK,
                              fontAwesomeIcons: iK,
                              onChange: aK
                            } = KK;
                            const XK = (0, va.b)(),
                              [VK, rK] = (0, pK.useState)(Mi(wK) ? "fontAwesome" : "bloxd"),
                              [QK, WK] = (0, pK.useState)(""),
                              UK = QK.trim().toLowerCase(),
                              vK = "bloxd" === VK ? XA.d : iK,
                              sK = UK ? vK.filter((KK => KK.toLowerCase().includes(UK))) : vK;
                            return (0, jK.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, jK.jsx)("input", {
                                type: "text",
                                value: wK,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: KK => {
                                  aK(KK.target.value)
                                }
                              }), (0, jK.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, jK.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((KK => (0, jK.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": VK === KK,
                                    className: AK()("DocsVariantChip", {
                                      Active: VK === KK
                                    }),
                                    onClick: () => {
                                      rK(KK)
                                    },
                                    children: "bloxd" === KK ? `Bloxd icons (${XA.d.length})` : `Font Awesome (${iK.length})`
                                  }, KK))), (0, jK.jsx)("input", {
                                    type: "search",
                                    value: QK,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: KK => {
                                      WK(KK.target.value)
                                    }
                                  })
                                ]
                              }), (0, jK.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [sK.map((KK => {
                                  const iK = "bloxd" === VK ? rA(XK, KK) : null;
                                  return (0, jK.jsx)("button", {
                                    type: "button",
                                    title: KK,
                                    "aria-label": KK,
                                    "aria-pressed": KK === wK,
                                    className: AK()("DocsIconPickerOption", {
                                      Active: KK === wK
                                    }),
                                    onClick: () => {
                                      aK(KK)
                                    },
                                    children: "fontAwesome" === VK ? (0, jK.jsx)(jp.b, {
                                      name: KK
                                    }) : iK ? (0, jK.jsx)("img", {
                                      src: iK,
                                      alt: ""
                                    }) : (0, jK.jsx)(RK, {
                                      name: "image"
                                    })
                                  }, KK)
                                })), 0 === sK.length && (0, jK.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", QK, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function RA(KK) {
                            let {
                              property: wK,
                              value: iK,
                              fontAwesomeIcons: pK,
                              onChange: aK
                            } = KK;
                            const {
                              field: AK,
                              label: XK
                            } = wK, VK = KK => "" !== KK || wK.isRequired ? KK : void 0;
                            switch (AK.kind) {
                              case "text":
                                return AK.multiline ? (0, jK.jsx)("textarea", {
                                  value: String(null !== iK && void 0 !== iK ? iK : ""),
                                  rows: 2,
                                  "aria-label": XK,
                                  onChange: KK => {
                                    aK(KK.target.value)
                                  }
                                }) : (0, jK.jsx)("input", {
                                  type: "text",
                                  value: String(null !== iK && void 0 !== iK ? iK : ""),
                                  "aria-label": XK,
                                  onChange: KK => {
                                    aK(VK(KK.target.value))
                                  }
                                });
                              case "size":
                                return (0, jK.jsx)("input", {
                                  type: "text",
                                  value: String(null !== iK && void 0 !== iK ? iK : ""),
                                  placeholder: wK.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": XK,
                                  spellCheck: !1,
                                  onChange: KK => {
                                    aK(VK(KK.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, jK.jsx)(jA, {
                                  value: String(null !== iK && void 0 !== iK ? iK : ""),
                                  label: XK,
                                  onChange: KK => {
                                    aK(VK(KK))
                                  }
                                });
                              case "colours": {
                                const KK = Array.isArray(iK) ? iK : [],
                                  wK = KK => {
                                    aK(KK.length > 0 ? KK : void 0)
                                  };
                                return (0, jK.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [KK.map(((iK, pK) => (0, jK.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, jK.jsx)(jA, {
                                      value: iK,
                                      label: `${XK} ${pK+1}`,
                                      onChange: iK => {
                                        wK(KK.map(((KK, wK) => wK === pK ? iK : KK)))
                                      }
                                    }), (0, jK.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${pK+1}`,
                                      onClick: () => {
                                        wK(KK.filter(((KK, wK) => wK !== pK)))
                                      },
                                      children: (0, jK.jsx)(RK, {
                                        name: "cross"
                                      })
                                    })]
                                  }, pK))), (0, jK.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var iK;
                                      wK([...KK, null !== (iK = KK.at(-1)) && void 0 !== iK ? iK : "#ffffff"])
                                    },
                                    children: [(0, jK.jsx)(RK, {
                                      name: "plus"
                                    }), 0 === KK.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var rK;
                                const KK = "number" === typeof iK ? iK : Number(null !== (rK = wK.defaultText) && void 0 !== rK ? rK : 0);
                                return (0, jK.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, jK.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: KK,
                                    "aria-label": XK,
                                    onChange: KK => {
                                      aK(Number(KK.target.value))
                                    }
                                  }), (0, jK.jsx)("output", {
                                    children: KK.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, jK.jsxs)("select", {
                                  value: String(null !== iK && void 0 !== iK ? iK : ""),
                                  "aria-label": XK,
                                  onChange: KK => {
                                    aK(VK(KK.target.value))
                                  },
                                  children: [!wK.isRequired && (0, jK.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", wK.defaultText, ")"]
                                  }), AK.options.map((KK => (0, jK.jsx)("option", {
                                    value: KK,
                                    children: KK
                                  }, KK)))]
                                });
                              case "icon":
                                return (0, jK.jsx)(tA, {
                                  value: String(null !== iK && void 0 !== iK ? iK : ""),
                                  fontAwesomeIcons: pK,
                                  onChange: aK
                                })
                            }
                          }

                          function cA(KK) {
                            let wK;
                            try {
                              wK = JSON.parse(KK)
                            } catch (iK) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${iK.message}`
                              }
                            }
                            return ki(wK) ? {
                              part: wK,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function PA(KK) {
                            let {
                              parts: wK,
                              index: iK,
                              fontAwesomeIcons: aK,
                              onChange: AK,
                              QJ: XK,
                              onClose: VK
                            } = KK;
                            const rK = (0, pK.useContext)(Vi),
                              WK = (0, pK.useRef)(null),
                              UK = wK[iK],
                              vK = fi(UK),
                              [sK, tK] = (0, pK.useState)((() => JSON.stringify(UK, null, 2))),
                              cK = (0, pK.useMemo)((() => "other" === vK ? cA(sK).error : null), [vK, sK]);
                            (0, pK.useEffect)((() => {
                              var KK;
                              null === (KK = WK.current) || void 0 === KK || KK.focus()
                            }), []);
                            const PK = (0, jK.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: KK => {
                                KK.target === KK.currentTarget && VK()
                              },
                              children: (0, jK.jsxs)("div", {
                                ref: WK,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${iK+1}: ${Oi[vK]}`,
                                tabIndex: -1,
                                onKeyDown: KK => {
                                  "Escape" === KK.key ? (KK.stopPropagation(), VK()) : "Tab" === KK.key && WK.current && function(KK, wK) {
                                    const iK = Array.from(KK.querySelectorAll(ii.d)),
                                      pK = iK[0],
                                      aK = iK.at(-1);
                                    if (!pK || !aK) return;
                                    const AK = document.activeElement;
                                    !wK.shiftKey || AK !== pK && AK !== KK ? wK.shiftKey || AK !== aK || (wK.preventDefault(), pK.focus()) : (wK.preventDefault(), aK.focus())
                                  }(WK.current, KK)
                                },
                                children: [(0, jK.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, jK.jsxs)("div", {
                                    children: [(0, jK.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", iK + 1]
                                    }), (0, jK.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Oi[vK]
                                    })]
                                  }), (0, jK.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: VK,
                                    children: (0, jK.jsx)(RK, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, jK.jsx)(WA, {
                                  parts: wK,
                                  className: "DocsTextDialogPreview"
                                }), (0, jK.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === vK ? (0, jK.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, jK.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, jK.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: sK,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: KK => {
                                        tK(KK.target.value);
                                        const wK = cA(KK.target.value);
                                        null !== wK.part && AK(wK.part)
                                      }
                                    }), cK && (0, jK.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: cK
                                    })]
                                  }) : oi[vK].map((KK => {
                                    const wK = Zi(UK, KK.path),
                                      iK = KK.isRequired ? JSON.stringify(yi(UK, KK.path)) === JSON.stringify(UK) : void 0 === wK;
                                    return (0, jK.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, jK.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, jK.jsx)("span", {
                                          children: KK.label
                                        }), (0, jK.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: iK,
                                          "aria-label": `Reset ${KK.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            AK(yi(UK, KK.path))
                                          },
                                          children: [(0, jK.jsx)(RK, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, jK.jsx)(RA, {
                                        property: KK,
                                        value: wK,
                                        fontAwesomeIcons: aK,
                                        onChange: wK => {
                                          AK(xi(UK, KK.path, wK))
                                        }
                                      }), !KK.isRequired && (0, jK.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", KK.defaultText]
                                      })]
                                    }, KK.path.join("."))
                                  }))
                                }), (0, jK.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, jK.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: XK,
                                    children: [(0, jK.jsx)(RK, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, jK.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: VK,
                                    children: "Done"
                                  })]
                                }), (0, jK.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: UA.map((KK => (0, jK.jsx)("option", {
                                    value: KK
                                  }, KK)))
                                })]
                              })
                            });
                            return rK ? (0, QK.createPortal)(PK, rK) : PK
                          }
                          const uA = [{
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
                            YA = Object.keys(di);

                          function qA(KK) {
                            let {
                              fontAwesomeIcons: wK
                            } = KK;
                            const [iK, aK] = (0, pK.useState)(uA[0].parts), [XK, VK] = (0, pK.useState)((() => Ti(uA[0].parts))), [rK, QK] = (0, pK.useState)(null), [WK, UK] = (0, pK.useState)(!1), [vK, sK] = (0, pK.useState)(null), [tK, cK] = (0, pK.useState)(!1), [PK, uK] = (0, pK.useState)(null), YK = (0, pK.useRef)(null), qK = Ti(iK);
                            (0, pK.useLayoutEffect)((() => {
                              var KK;
                              if (!PK) return;
                              const wK = KK => {
                                  var wK;
                                  return null === (wK = YK.current) || void 0 === wK ? void 0 : wK.querySelector(`[data-focus-key="${KK}"]`)
                                },
                                iK = wK(PK.key);
                              null === (KK = iK && !iK.disabled ? iK : wK(PK.fallback)) || void 0 === KK || KK.focus(), uK(null)
                            }), [PK]);
                            const gK = KK => {
                                aK(KK), VK(Ti(KK)), QK(null)
                              },
                              IK = KK => {
                                gK(iK.filter(((wK, iK) => iK !== KK))), uK({
                                  key: `edit-${Math.min(KK,iK.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              LK = (KK, wK) => {
                                const pK = [...iK],
                                  [aK] = pK.splice(KK, 1);
                                pK.splice(KK + wK, 0, aK), gK(pK);
                                uK({
                                  key: `${wK<0?"up":"down"}-${KK+wK}`,
                                  fallback: `edit-${KK+wK}`
                                })
                              };
                            return (0, jK.jsxs)("section", {
                              ref: YK,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, jK.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, jK.jsxs)("div", {
                                  children: [(0, jK.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, jK.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, jK.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: uA.map((KK => (0, jK.jsx)("button", {
                                  type: "button",
                                  className: AK()("DocsVariantChip", {
                                    Active: qK === Ti(KK.parts)
                                  }),
                                  onClick: () => {
                                    gK(KK.parts)
                                  },
                                  children: KK.label
                                }, KK.label)))
                              }), (0, jK.jsx)(WA, {
                                parts: iK,
                                className: "DocsTextEditorPreview"
                              }), (0, jK.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, jK.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, jK.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, jK.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [iK.map(((KK, wK) => {
                                      const pK = fi(KK);
                                      return (0, jK.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, jK.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${wK}`,
                                          "aria-label": `Edit part ${wK+1}, ${Oi[pK]}`,
                                          onClick: () => {
                                            sK(wK)
                                          },
                                          children: [(0, jK.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Oi[pK]
                                          }), (0, jK.jsx)(WA, {
                                            parts: [KK],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== pK && (0, jK.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: zi(KK)
                                          })]
                                        }), (0, jK.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, jK.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${wK+1} up`,
                                            "data-focus-key": `up-${wK}`,
                                            disabled: 0 === wK,
                                            onClick: () => {
                                              LK(wK, -1)
                                            },
                                            children: (0, jK.jsx)(RK, {
                                              name: "chevron-up"
                                            })
                                          }), (0, jK.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${wK+1} down`,
                                            "data-focus-key": `down-${wK}`,
                                            disabled: wK === iK.length - 1,
                                            onClick: () => {
                                              LK(wK, 1)
                                            },
                                            children: (0, jK.jsx)(RK, {
                                              name: "chevron-down"
                                            })
                                          }), (0, jK.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${wK+1}`,
                                            onClick: () => {
                                              IK(wK)
                                            },
                                            children: (0, jK.jsx)(RK, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, wK)
                                    })), 0 === iK.length && (0, jK.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, jK.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: KK => {
                                      "Escape" === KK.key && tK && (KK.stopPropagation(), cK(!1), uK({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, jK.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": tK,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        cK(!tK)
                                      },
                                      children: [(0, jK.jsx)(RK, {
                                        name: "plus"
                                      }), "Add a part", (0, jK.jsx)(RK, {
                                        name: tK ? "chevron-up" : "chevron-down"
                                      })]
                                    }), tK && (0, jK.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: YA.map((KK => (0, jK.jsx)("li", {
                                        children: (0, jK.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (KK => {
                                              gK([...iK, di[KK]]), cK(!1), sK(iK.length)
                                            })(KK)
                                          },
                                          children: Oi[KK]
                                        })
                                      }, KK)))
                                    })]
                                  })]
                                }), (0, jK.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, jK.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, jK.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": WK,
                                      onClick: () => {
                                        UK(!WK)
                                      },
                                      children: [(0, jK.jsx)(RK, {
                                        name: WK ? "check" : "pencil"
                                      }), WK ? "Done" : "Edit"]
                                    })]
                                  }), WK ? (0, jK.jsxs)(jK.Fragment, {
                                    children: [(0, jK.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: XK,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: KK => {
                                        VK(KK.target.value);
                                        const wK = li(KK.target.value);
                                        QK(wK.error), wK.parts && aK(wK.parts)
                                      }
                                    }), rK && (0, jK.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: rK
                                    })]
                                  }) : (0, jK.jsx)(DK, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${qK})`
                                  })]
                                })]
                              }), null !== vK && vK < iK.length && (0, jK.jsx)(PA, {
                                parts: iK,
                                index: vK,
                                fontAwesomeIcons: wK,
                                onChange: KK => {
                                  ((KK, wK) => {
                                    gK(iK.map(((iK, pK) => pK === KK ? wK : iK)))
                                  })(vK, KK)
                                },
                                QJ: () => {
                                  IK(vK), sK(null)
                                },
                                onClose: () => {
                                  sK(null), uK({
                                    key: `edit-${vK}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var gA = iK(8694),
                            IA = iK(8683),
                            LA = iK(8691),
                            HA = iK(8703),
                            hA = iK(7487);
                          const NA = 40,
                            bA = 800,
                            CA = 150,
                            DA = 8e3,
                            JA = 2e3;

                          function MA(KK, wK) {
                            return 12 * Math.log2(wK / KK)
                          }

                          function OA(KK, wK) {
                            return Math.round(KK * 2 ** (wK / 12) * 10) / 10
                          }

                          function dA(KK) {
                            return `${KK} ms`
                          }

                          function fA(KK) {
                            return `${KK} st`
                          }
                          const eA = [{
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

                          function oA(KK) {
                            let {
                              synth: wK,
                              onChange: iK
                            } = KK;
                            const pK = (0, gA.m)(wK);
                            return (0, jK.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, jK.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, jK.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, jK.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, jK.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, jK.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, jK.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: gA.g.map((KK => (0, jK.jsx)("button", {
                                      type: "button",
                                      className: AK()("DocsVariantChip", {
                                        Active: wK.waveform === KK
                                      }),
                                      "aria-pressed": wK.waveform === KK,
                                      onClick: () => {
                                        iK({
                                          waveform: KK
                                        })
                                      },
                                      children: KK
                                    }, KK)))
                                  })]
                                }), (0, jK.jsx)(ka, {
                                  label: "Pitch",
                                  min: 0,
                                  max: MA(NA, bA),
                                  step: .1,
                                  value: MA(NA, wK.pitchHz),
                                  format: () => `${wK.pitchHz} Hz`,
                                  onChange: KK => {
                                    iK({
                                      pitchHz: OA(NA, KK)
                                    })
                                  }
                                }), (0, jK.jsx)(ka, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: wK.syllableMs,
                                  format: dA,
                                  onChange: KK => {
                                    iK({
                                      syllableMs: KK
                                    })
                                  }
                                }), (0, jK.jsx)(ka, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: wK.volume,
                                  onChange: KK => {
                                    iK({
                                      volume: KK
                                    })
                                  }
                                })]
                              }), (0, jK.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, jK.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, jK.jsx)(ka, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: wK.durationMs,
                                  format: dA,
                                  onChange: KK => {
                                    iK({
                                      durationMs: KK
                                    })
                                  }
                                }), (0, jK.jsx)(ka, {
                                  label: "Fade in",
                                  min: 0,
                                  max: pK.durationMs,
                                  step: 1,
                                  value: pK.attackMs,
                                  format: dA,
                                  onChange: KK => {
                                    iK({
                                      attackMs: KK
                                    })
                                  }
                                }), (0, jK.jsx)(ka, {
                                  label: "Fade out",
                                  min: 0,
                                  max: pK.durationMs - pK.attackMs,
                                  step: 1,
                                  value: pK.releaseMs,
                                  format: dA,
                                  onChange: KK => {
                                    iK({
                                      releaseMs: KK
                                    })
                                  }
                                }), (0, jK.jsx)(ka, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: wK.glideSemitones,
                                  format: fA,
                                  onChange: KK => {
                                    iK({
                                      glideSemitones: KK
                                    })
                                  }
                                }), (0, jK.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, jK.jsx)(hA.d, {
                                    checked: null !== wK.lowpassHz,
                                    onChange: KK => {
                                      iK({
                                        lowpassHz: KK.target.checked ? JA : null
                                      })
                                    }
                                  }), (0, jK.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== wK.lowpassHz && (0, jK.jsx)(ka, {
                                  label: "Filter",
                                  min: 0,
                                  max: MA(CA, DA),
                                  step: .1,
                                  value: MA(CA, wK.lowpassHz),
                                  format: () => `${wK.lowpassHz} Hz`,
                                  onChange: KK => {
                                    iK({
                                      lowpassHz: OA(CA, KK)
                                    })
                                  }
                                })]
                              }), (0, jK.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, jK.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), eA.map((KK => {
                                  let {
                                    key: pK,
                                    label: aK,
                                    max: AK
                                  } = KK;
                                  return (0, jK.jsx)(ka, {
                                    label: aK,
                                    min: 0,
                                    max: AK,
                                    step: .1,
                                    value: wK.intonation[pK],
                                    format: fA,
                                    onChange: KK => {
                                      iK({
                                        intonation: {
                                          ...wK.intonation,
                                          [pK]: KK
                                        }
                                      })
                                    }
                                  }, pK)
                                }))]
                              })]
                            })
                          }
                          const FA = Object.keys(gA.k),
                            ZA = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function xA(KK) {
                            var wK;
                            const iK = JSON.stringify((0, gA.m)(KK));
                            return null !== (wK = FA.find((KK => JSON.stringify((0, gA.m)(gA.k[KK])) === iK))) && void 0 !== wK ? wK : null
                          }

                          function yA(KK) {
                            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof KK || null === KK) return JSON.stringify(KK);
                            return `{\n${Object.entries(KK).map((KK=>{let[iK,pK]=KK;return`${wK}    ${iK}: ${yA(pK,`${wK}    `)},`})).join("\n")}\n${wK}}`
                          }

                          function zA(KK, wK, iK) {
                            const pK = xA(KK),
                              aK = [`    line: ${JSON.stringify(wK)},`];
                            return iK && aK.push(`    speakerName: ${JSON.stringify(iK)},`), aK.push("    voice,"), `const voice = ${pK?JSON.stringify(pK):yA((0,gA.m)(KK))}\n\napi.setClientOption(playerId, "dialogue", {\n${aK.join("\n")}\n})`
                          }
                          const SA = 400,
                            mA = 90;
                          let TA = null;

                          function GA(KK, wK, iK) {
                            return TA ??= new AudioContext, TA.resume(), (0, HA.b)(TA, TA.destination, KK, wK, iK, (() => {}))
                          }

                          function EA() {
                            const [KK, wK] = (0, pK.useState)(gA.k.regular), [iK, aK] = (0, pK.useState)(ZA[0]), [XK, VK] = (0, pK.useState)("Innkeeper"), [rK, QK] = (0, pK.useState)(0), WK = Aa((KK => KK.volume)), UK = (0, pK.useRef)(null), vK = (0, pK.useRef)(0), sK = (0, pK.useRef)(0), tK = () => {
                              var KK;
                              null === (KK = UK.current) || void 0 === KK || KK.call(UK), UK.current = null
                            };
                            (0, pK.useEffect)((() => () => {
                              var KK;
                              null === (KK = UK.current) || void 0 === KK || KK.call(UK), window.clearTimeout(vK.current)
                            }), []);
                            const cK = (0, pK.useMemo)((() => ({
                                line: iK,
                                speakerName: XK || void 0,
                                voice: KK
                              })), [iK, XK, KK]),
                              PK = (0, pK.useRef)(cK);
                            PK.current = cK;
                            const YK = xA(KK),
                              qK = KK => {
                                window.clearTimeout(vK.current), tK();
                                const {
                                  plan: wK,
                                  synth: iK
                                } = (0, LA.f)(KK);
                                iK && (UK.current = GA(iK, wK.blips, WK)), QK((KK => KK + 1))
                              },
                              gK = zA(KK, iK, XK);
                            return (0, jK.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, jK.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, jK.jsxs)("div", {
                                  children: [(0, jK.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, jK.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, jK.jsx)(uK, {
                                  text: gK,
                                  label: "Copy code"
                                })]
                              }), (0, jK.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [FA.map((KK => (0, jK.jsx)("button", {
                                  type: "button",
                                  className: AK()("DocsVariantChip", {
                                    Active: YK === KK
                                  }),
                                  "aria-pressed": YK === KK,
                                  onClick: () => {
                                    (KK => {
                                      const iK = gA.k[KK];
                                      wK(iK), qK({
                                        ...cK,
                                        voice: iK
                                      })
                                    })(KK)
                                  },
                                  children: KK
                                }, KK))), !YK && (0, jK.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, jK.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, jK.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, jK.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, jK.jsx)(IA.d, {
                                      display: cK
                                    }, rK)
                                  }), (0, jK.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: KK => {
                                      KK.preventDefault(), qK(cK)
                                    },
                                    children: [(0, jK.jsx)("input", {
                                      value: iK,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: KK => {
                                        aK(KK.target.value)
                                      }
                                    }), (0, jK.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, jK.jsx)(RK, {
                                        name: "play"
                                      }), (0, jK.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, jK.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: ZA.map((KK => (0, jK.jsx)("button", {
                                      type: "button",
                                      className: AK()("DocsVariantChip", {
                                        Active: iK === KK
                                      }),
                                      onClick: () => {
                                        var wK;
                                        aK(wK = KK), qK({
                                          ...cK,
                                          line: wK
                                        })
                                      },
                                      children: KK
                                    }, KK)))
                                  }), (0, jK.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, jK.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, jK.jsx)("input", {
                                      value: XK,
                                      placeholder: "No name",
                                      onChange: KK => {
                                        VK(KK.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, jK.jsx)(oA, {
                                  synth: KK,
                                  onChange: iK => {
                                    const pK = {
                                      ...KK,
                                      ...iK
                                    };
                                    wK(pK);
                                    const aK = {
                                        ...cK,
                                        voice: pK
                                      },
                                      AK = performance.now();
                                    if (AK - sK.current >= mA) {
                                      sK.current = AK, tK();
                                      const KK = (0, LA.f)(aK).plan.blips[0];
                                      KK && (UK.current = GA((0, gA.m)(pK), [{
                                        ...KK,
                                        atMs: 0
                                      }], WK))
                                    }
                                    window.clearTimeout(vK.current), vK.current = window.setTimeout((() => {
                                      qK(PK.current)
                                    }), SA)
                                  }
                                })]
                              }), (0, jK.jsx)(DK, {
                                code: gK,
                                lang: "ts"
                              })]
                            })
                          }
                          var kA = iK(8714);
                          const lA = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            nA = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            BA = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${nA}`, "g"), kA.m],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, kA.m]
                            ];

                          function KX(KK) {
                            return `${KK.pageId}#${KK.anchor}`
                          }
                          let wX, iX, pX;

                          function aX(KK) {
                            const wK = (0, JK.h)(KK),
                              iK = new Set;
                            for (const [, , pK] of wK.matchAll(JK.c)) {
                              const KK = pK.startsWith("#") ? Dw(pK) : null,
                                wK = KK ? KX({
                                  pageId: KK.page.id,
                                  anchor: KK.anchor
                                }) : null;
                              null !== wK && (wX || (wX = new Set(Lw.flatMap((KK => tw(KK.layout) ? bw(KK).sections.map((wK => KX({
                                pageId: KK.id,
                                anchor: wK.heading.anchor
                              }))) : [])))), wX).has(wK) && iK.add(wK)
                            }
                            for (const [, , pK] of wK.matchAll(lA)) {
                              const KK = wi(pK);
                              KK && iK.add(KX(KK))
                            }
                            return iK
                          }

                          function AX(KK, wK) {
                            const iK = new Set,
                              pK = function(KK) {
                                return KK.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(KK);
                            for (const [, aK] of pK.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) iK.add(aK);
                            for (const [aK, AK] of BA)
                              for (const [, KK] of(0, kA.e)(pK, aK, AK)) wK.has(KK) && iK.add(KK);
                            return iK
                          }

                          function XX(KK, wK, iK, pK) {
                            const aK = KK.get(wK);
                            aK ? !pK && aK.some((KK => KK.pageId === iK.pageId)) || aK.push(iK) : KK.set(wK, [iK])
                          }
                          const VX = /^[A-Za-z_$][\w$]*$/;

                          function rX(KK) {
                            return VX.test(KK.name) ? KK.name : "options"
                          }

                          function QX(KK, wK) {
                            const iK = KK.params.map(rX).join(", ");
                            return wK ? `${KK.name} = (${iK}) => {\n\t\n}` : `api.${KK.name}(${iK})`
                          }

                          function WX(KK) {
                            let {
                              method: wK,
                              isCallback: iK
                            } = KK;
                            return (0, jK.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, jK.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [iK ? (0, jK.jsxs)(jK.Fragment, {
                                  children: [(0, jK.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: wK.name
                                  }), (0, jK.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, jK.jsxs)(jK.Fragment, {
                                  children: [(0, jK.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, jK.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: wK.name
                                  }), (0, jK.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), wK.params.map(((KK, iK) => (0, jK.jsxs)(pK.Fragment, {
                                  children: [iK > 0 && (0, jK.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, jK.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${wK.name}-${rX(KK)}`,
                                    children: KK.name
                                  })]
                                }, KK.name))), (0, jK.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: iK ? ") => " : ")"
                                }), iK && !wK.returns && (0, jK.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), wK.returns && wK.returns.type && (0, jK.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!iK && (0, jK.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, jK.jsx)(Pi, {
                                  type: wK.returns.type
                                })]
                              })]
                            })
                          }

                          function UX(KK) {
                            let {
                              title: wK,
                              references: iK
                            } = KK;
                            const aK = (0, pK.useContext)(Ai);
                            return (0, jK.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, jK.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: wK
                              }), iK.map((KK => (0, jK.jsx)(XK.b, {
                                to: Mw(aK, hw(KK.pageId), KK.anchor),
                                children: KK.label
                              }, `${KK.pageId}#${KK.anchor}`)))]
                            })
                          }

                          function vX(KK) {
                            var wK, iK;
                            let {
                              pageId: pK,
                              anchor: aK
                            } = KK;
                            const AK = KX({
                                pageId: pK,
                                anchor: aK
                              }),
                              XK = null !== (wK = function() {
                                if (!pX) {
                                  pX = new Map;
                                  const pK = new Set(Lw.filter((KK => "callbacks" === KK.layout)).flatMap((KK => bw(KK).sections.map((KK => KK.heading.text)))));
                                  for (const aK of Lw)
                                    if (("article" === aK.layout || "snippets" === aK.layout) && "codeApi" === aK.section)
                                      for (const AK of (0, JK.w)(bw(aK)))
                                        for (const {
                                            code: XK
                                          }
                                          of(0, JK.j)(AK.blocks))
                                          for (const VK of AX(XK, pK)) {
                                            const pK = Ki().get(VK);
                                            if (pK) {
                                              var KK, wK, iK;
                                              const XK = {
                                                pageId: aK.id,
                                                anchor: null !== (KK = null === (wK = AK.heading) || void 0 === wK ? void 0 : wK.anchor) && void 0 !== KK ? KK : "",
                                                label: null !== (iK = aK.navTitle) && void 0 !== iK ? iK : aK.title
                                              };
                                              XX(pX, KX(pK), XK, !1)
                                            }
                                          }
                                }
                                return pX
                              }().get(AK)) && void 0 !== wK ? wK : [],
                              VK = null !== (iK = function() {
                                if (!iX) {
                                  iX = new Map;
                                  const KK = hw("changelog");
                                  for (const wK of bw(KK).sections) {
                                    const iK = new Set(wK.blocks.flatMap((KK => [...aX(KK)])));
                                    for (const pK of iK) {
                                      const iK = {
                                        pageId: KK.id,
                                        anchor: wK.heading.anchor,
                                        label: wK.heading.text
                                      };
                                      XX(iX, pK, iK, !0)
                                    }
                                  }
                                }
                                return iX
                              }().get(AK)) && void 0 !== iK ? iK : [];
                            return 0 === XK.length && 0 === VK.length ? null : (0, jK.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [XK.length > 0 && (0, jK.jsx)(UX, {
                                title: "Used in",
                                references: XK
                              }), VK.length > 0 && (0, jK.jsx)(UX, {
                                title: "Changelog",
                                references: VK
                              })]
                            })
                          }

                          function sX(KK) {
                            let {
                              method: wK,
                              pageId: iK,
                              anchor: pK,
                              isCallback: aK
                            } = KK;
                            const AK = aK ? void 0 : kw().get(wK.name),
                              XK = wK.description.length > 0 || null === AK || void 0 === AK || !AK.description ? wK.description : (0, JK.D)(AK.description);
                            return (0, jK.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, jK.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, jK.jsx)(pp, {
                                  level: 2,
                                  text: wK.name,
                                  anchor: pK,
                                  className: "DocsCardTitle"
                                }), (0, jK.jsx)(uK, {
                                  text: QX(wK, aK),
                                  label: aK ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, jK.jsx)(WX, {
                                method: wK,
                                isCallback: aK
                              }), AK && null !== AK.deprecation && (0, jK.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, jK.jsx)("strong", {
                                  children: "Deprecated"
                                }), AK.deprecation && (0, jK.jsxs)(jK.Fragment, {
                                  children: [": ", (0, jK.jsx)(ti, {
                                    text: (VK = AK.deprecation, (0, kA.r)(VK, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, kA.l)("`\\w"), (KK => {
                                      let [wK] = KK;
                                      return Ki().has(wK) ? `\`${wK}\`` : wK
                                    })))
                                  })]
                                })]
                              }), XK.length > 0 && (0, jK.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, jK.jsx)(Vp, {
                                  blocks: XK
                                })
                              }), wK.params.length > 0 && (0, jK.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, jK.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, jK.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: wK.params.map((KK => (0, jK.jsxs)("div", {
                                    id: `${wK.name}-${rX(KK)}`,
                                    className: "DocsParam",
                                    children: [(0, jK.jsxs)("dt", {
                                      children: [(0, jK.jsx)("code", {
                                        className: "DocsParamName",
                                        children: KK.name
                                      }), (0, jK.jsx)(Pi, {
                                        type: KK.type
                                      })]
                                    }), KK.description && (0, jK.jsx)("dd", {
                                      children: (0, jK.jsx)(ti, {
                                        text: KK.description
                                      })
                                    })]
                                  }, KK.name)))
                                })]
                              }), wK.returns && (wK.returns.type || wK.returns.description.length > 0) && (0, jK.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, jK.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, jK.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [wK.returns.type && (0, jK.jsx)(Pi, {
                                    type: wK.returns.type
                                  }), wK.returns.description.length > 0 && (0, jK.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, jK.jsx)(Vp, {
                                      blocks: wK.returns.description
                                    })
                                  })]
                                })]
                              }), (0, jK.jsx)(vX, {
                                pageId: iK,
                                anchor: pK
                              })]
                            });
                            var VK
                          }

                          function jX(KK) {
                            var wK;
                            return null !== KK.defaultValue && "undefined" !== KK.defaultValue ? KK.defaultValue : null !== (wK = KK.example) && void 0 !== wK ? wK : "value"
                          }

                          function tX(KK) {
                            let {
                              setting: wK,
                              pageId: iK,
                              anchor: pK,
                              setterSnippet: aK
                            } = KK;
                            const AK = null === wK.defaultValue ? null : Wi(wK.defaultValue);
                            return (0, jK.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, jK.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, jK.jsx)(pp, {
                                  level: 2,
                                  text: wK.name,
                                  anchor: pK,
                                  className: "DocsCardTitle"
                                }), (0, jK.jsx)(uK, {
                                  text: aK(wK.name, jX(wK)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, jK.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, jK.jsxs)("div", {
                                  children: [(0, jK.jsx)("dt", {
                                    children: "Type"
                                  }), (0, jK.jsx)("dd", {
                                    children: (0, jK.jsx)(Pi, {
                                      type: wK.type
                                    })
                                  })]
                                }), null !== wK.defaultValue && (0, jK.jsxs)("div", {
                                  children: [(0, jK.jsx)("dt", {
                                    children: "Default"
                                  }), (0, jK.jsx)("dd", {
                                    children: (0, jK.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [AK && (0, jK.jsx)(Ui, {
                                        colour: AK
                                      }), wK.defaultValue]
                                    })
                                  })]
                                }), null !== wK.example && (0, jK.jsxs)("div", {
                                  children: [(0, jK.jsx)("dt", {
                                    children: "Example"
                                  }), (0, jK.jsx)("dd", {
                                    children: (0, jK.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: wK.example
                                    })
                                  })]
                                })]
                              }), wK.description.length > 0 && (0, jK.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, jK.jsx)(Vp, {
                                  blocks: wK.description
                                })
                              }), (0, jK.jsx)(vX, {
                                pageId: iK,
                                anchor: pK
                              })]
                            })
                          }

                          function RX(KK) {
                            let {
                              section: wK
                            } = KK;
                            return (0, jK.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, jK.jsx)(pp, {
                                level: 2,
                                text: wK.heading.text,
                                anchor: wK.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, jK.jsx)("div", {
                                className: "DocsProse",
                                children: (0, jK.jsx)(Vp, {
                                  blocks: wK.blocks
                                })
                              })]
                            })
                          }

                          function cX(KK) {
                            let {
                              section: wK
                            } = KK;
                            return (0, jK.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, jK.jsx)(pp, {
                                level: wK.heading.level,
                                text: wK.heading.text,
                                anchor: wK.heading.anchor
                              }), (0, jK.jsx)(Vp, {
                                blocks: wK.blocks
                              })]
                            })
                          }
                          var PX = iK(2480);

                          function uX(KK) {
                            let {
                              action: wK,
                              detail: iK
                            } = KK;
                            return (0, jK.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [wK, (0, jK.jsx)("span", {
                                className: "DocsActionDetail",
                                children: iK
                              })]
                            })
                          }

                          function YX(KK) {
                            let {
                              label: wK,
                              fileName: iK,
                              detail: pK,
                              blob: aK
                            } = KK;
                            return (0, jK.jsx)(uX, {
                              action: (0, jK.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, PX.d)(aK(), iK)
                                },
                                "aria-label": `Download ${iK}`,
                                children: [(0, jK.jsx)(RK, {
                                  name: "layers"
                                }), (0, jK.jsx)("span", {
                                  children: wK
                                })]
                              }),
                              detail: (0, jK.jsxs)(jK.Fragment, {
                                children: [(0, jK.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: iK
                                }), pK && (0, jK.jsx)("span", {
                                  children: pK
                                })]
                              })
                            })
                          }

                          function qX(KK) {
                            let {
                              title: wK,
                              downloads: iK
                            } = KK;
                            return (0, jK.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, jK.jsx)(pp, {
                                level: 2,
                                text: wK,
                                anchor: (0, JK.s)(wK)
                              }), iK.map((KK => (0, jK.jsx)(YX, {
                                label: KK.name,
                                fileName: KK.fileName,
                                detail: KK.detail,
                                blob: KK.blob
                              }, KK.fileName)))]
                            })
                          }

                          function gX() {
                            const [KK, wK] = (0, pK.useState)(null), [aK, AK] = (0, pK.useState)(!1);
                            return (0, pK.useEffect)((() => {
                              let KK = !1;
                              return iK.e(173).then((() => iK(43435))).then((iK => {
                                const pK = iK.getShaderKitDownloads();
                                KK || wK(pK)
                              })).catch((wK => {
                                console.error("Could not load the shader pack downloads", wK), KK || AK(!0)
                              })), () => {
                                KK = !0
                              }
                            }), []), aK ? (0, jK.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : KK ? (0, jK.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, jK.jsx)(qX, {
                                title: "Packs",
                                downloads: KK.packs
                              }), (0, jK.jsx)(qX, {
                                title: "Presets",
                                downloads: KK.presets
                              }), (0, jK.jsx)(qX, {
                                title: "API files",
                                downloads: KK.apiFiles
                              })]
                            }) : (0, jK.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var IX = iK(8014);

                          function LX() {
                            return (0, jK.jsx)(uX, {
                              action: (0, jK.jsxs)(XK.b, {
                                className: "DocsActionButton",
                                to: IX.f,
                                children: [(0, jK.jsx)(RK, {
                                  name: "sparkle"
                                }), (0, jK.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function HX() {
                            const KK = SK(),
                              wK = (0, va.b)(),
                              [iK, aK] = (0, pK.useState)(La),
                              XK = (0, pK.useMemo)((() => KK.map((KK => KK.name))), [KK]),
                              {
                                filter: VK,
                                setFilter: rK,
                                targetName: QK
                              } = Ia(XK, mK),
                              WK = VK.trim().toLowerCase(),
                              UK = (0, pK.useMemo)((() => WK ? KK.filter((KK => [KK.name, KK.file, KK.blocks].some((KK => KK.toLowerCase().includes(WK))))) : KK), [KK, WK]);
                            return (0, jK.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, jK.jsx)(YX, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([FK], {
                                  type: "text/markdown"
                                })
                              }), (0, jK.jsx)(sp, {
                                className: "DocsFilterBar",
                                value: VK,
                                placeholder: `Search ${KK.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: KK => {
                                  rK(KK), aK(La)
                                },
                                count: WK ? {
                                  visible: UK.length,
                                  total: KK.length
                                } : null
                              }), (0, jK.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: UK.slice(0, iK).map((KK => {
                                  var iK;
                                  const pK = null !== (iK = null === wK || void 0 === wK ? void 0 : wK.getBlockTextureUrl(KK.file)) && void 0 !== iK ? iK : null;
                                  return (0, jK.jsxs)("div", {
                                    id: mK(KK.name),
                                    className: AK()("DocsCatalogueTile", {
                                      Linked: KK.name === QK
                                    }),
                                    children: [(0, jK.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: pK && (0, jK.jsx)(ha, {
                                        src: pK
                                      })
                                    }), (0, jK.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: KK.name,
                                      children: [(0, jK.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: ZK
                                      }), KK.name.slice(ZK.length)]
                                    }), (0, jK.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [KK.file, KK.frames && ` (${KK.frames})`]
                                    }), KK.blocks && (0, jK.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: KK.blocks
                                    }), (0, jK.jsx)(uK, {
                                      text: KK.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, KK.name)
                                }))
                              }), UK.length > iK && (0, jK.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  aK(UK.length)
                                },
                                children: ["Show all ", UK.length]
                              }), 0 === UK.length && (0, jK.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function hX(KK) {
                            let {
                              section: wK,
                              query: iK
                            } = KK;
                            const {
                              intro: pK
                            } = pw(wK);
                            return (0, jK.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, jK.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, jK.jsx)(pp, {
                                  level: wK.heading.level,
                                  text: wK.heading.text,
                                  anchor: wK.heading.anchor
                                }), (!iK || aw("", pK, iK)) && (0, jK.jsx)(Vp, {
                                  blocks: pK
                                })]
                              }), Aw(wK, iK).map((KK => (0, jK.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, jK.jsx)(pp, {
                                  level: 3,
                                  text: KK.heading.text,
                                  anchor: KK.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, jK.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, jK.jsx)(Vp, {
                                    blocks: KK.blocks
                                  })
                                })]
                              }, KK.heading.anchor)))]
                            })
                          }
                          const NX = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function bX(KK) {
                            var wK, iK;
                            return null !== (wK = null === (iK = KK.cardKind) || void 0 === iK ? void 0 : iK.many) && void 0 !== wK ? wK : NX[KK.layout]
                          }

                          function CX(KK, wK, iK) {
                            return "wgsl" !== KK.layout ? wK.length : wK.reduce(((KK, wK) => KK + Aw(wK, iK).length), 0)
                          }

                          function DX(KK) {
                            let {
                              page: wK,
                              section: iK,
                              query: pK
                            } = KK;
                            if ("wgsl" === wK.layout) return (0, jK.jsx)(hX, {
                              section: iK,
                              query: pK
                            });
                            if ("methods" === wK.layout || "callbacks" === wK.layout) return (0, jK.jsx)(sX, {
                              method: cp(iK),
                              pageId: wK.id,
                              anchor: iK.heading.anchor,
                              isCallback: "callbacks" === wK.layout
                            });
                            if ("settings" === wK.layout) {
                              const KK = function(KK) {
                                const wK = {
                                  name: KK.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const pK of KK.blocks) {
                                  var iK;
                                  if (Rp(pK)) continue;
                                  const KK = "paragraph" === pK.kind ? pK.text.match(Pp) : null;
                                  if (!KK) {
                                    wK.description.push(pK);
                                    continue
                                  }
                                  const aK = null !== (iK = tp(KK[2])) && void 0 !== iK ? iK : KK[2];
                                  "Type" === KK[1] ? wK.type = aK : "Default" === KK[1] ? wK.defaultValue = aK : "" !== aK && (wK.example = aK)
                                }
                                return wK.type ? wK : null
                              }(iK);
                              if (KK) return (0, jK.jsx)(tX, {
                                setting: KK,
                                pageId: wK.id,
                                anchor: iK.heading.anchor,
                                setterSnippet: wK.setterSnippet
                              })
                            }
                            return "snippets" === wK.layout ? (0, jK.jsx)(RX, {
                              section: iK
                            }) : "changelog" === wK.layout ? (0, jK.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, jK.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, jK.jsx)(pp, {
                                  level: 2,
                                  text: iK.heading.text,
                                  anchor: iK.heading.anchor
                                })
                              }), (0, jK.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, jK.jsx)(Vp, {
                                  blocks: Yp(iK.blocks)
                                })
                              })]
                            }) : wK.gallery ? (0, jK.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, jK.jsx)(pp, {
                                level: iK.heading.level,
                                text: iK.heading.text,
                                anchor: iK.heading.anchor
                              }), (0, jK.jsx)(Ya, {
                                kind: wK.gallery,
                                content: bw(wK),
                                blocks: iK.blocks
                              })]
                            }) : (0, jK.jsx)(cX, {
                              section: iK
                            })
                          }

                          function JX(KK) {
                            var wK, iK, aK;
                            let {
                              page: AK,
                              onTocChange: XK
                            } = KK;
                            const VK = bw(AK),
                              [rK, QK] = (0, pK.useState)(""),
                              WK = "article" !== AK.layout,
                              UK = Wp(AK.gallery) ? AK.gallery : null,
                              vK = null !== UK,
                              sK = rK.trim().toLowerCase(),
                              tK = (0, pK.useRef)(null),
                              RK = (0, pK.useCallback)((KK => {
                                var wK;
                                null === (wK = tK.current) || void 0 === wK || wK.preview(KK)
                              }), []),
                              cK = (0, pK.useMemo)((() => {
                                if (!AK.hasParticlePlayground) return [];
                                const KK = Lp(VK.intro).find((KK => "names" === KK.kind && !KK.names.some((KK => null !== Op(KK.name)))));
                                return "names" === (null === KK || void 0 === KK ? void 0 : KK.kind) ? KK.names.map((KK => KK.name)) : []
                              }), [AK, VK]),
                              PK = (0, pK.useMemo)((() => {
                                if (!AK.hasTextPlayground) return [];
                                const KK = VK.sections.flatMap((KK => KK.blocks.flatMap((KK => {
                                  var wK;
                                  return (null !== (wK = Ip(KK)) && void 0 !== wK ? wK : []).flatMap((KK => Mi(KK.name) ? [KK.name] : []))
                                }))));
                                return [...new Set(KK)]
                              }), [AK, VK]),
                              uK = (0, pK.useMemo)((() => sK ? VK.sections.filter((KK => aw(KK.heading.text, KK.blocks, sK))) : VK.sections), [VK, sK]),
                              YK = (0, pK.useMemo)((() => function(KK, wK) {
                                let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return KK.hasTextureCatalogue ? [] : "wgsl" === KK.layout ? wK.flatMap((KK => {
                                  const wK = Aw(KK, iK).map((KK => ({
                                    anchor: KK.heading.anchor,
                                    text: KK.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: KK.heading.anchor,
                                    text: KK.heading.text,
                                    level: 2
                                  }, ...wK]
                                })) : "article" !== KK.layout ? wK.map((KK => ({
                                  anchor: KK.heading.anchor,
                                  text: KK.heading.text,
                                  level: 2
                                }))) : wK.flatMap((KK => {
                                  const wK = KK.blocks.flatMap((KK => "heading" === KK.kind && 3 === KK.level ? [{
                                    anchor: KK.anchor,
                                    text: KK.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: KK.heading.anchor,
                                    text: KK.heading.text,
                                    level: 2
                                  }, ...wK]
                                }))
                              }(AK, uK, sK)), [AK, uK, sK]),
                              qK = CX(AK, VK.sections, ""),
                              gK = null !== (wK = AK.childPageIds) && void 0 !== wK ? wK : AK.cardPageIds;
                            return (0, pK.useEffect)((() => {
                              XK(YK)
                            }), [YK, XK]), (0, jK.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, jK.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, jK.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [VK.title || AK.title, AK.badge && (0, jK.jsx)(Ii, {
                                    label: AK.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, jK.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (iK = null === (aK = AK.badge) || void 0 === aK ? void 0 : aK.note) && void 0 !== iK ? iK : AK.summary
                                }), (0, jK.jsx)(Ta, {
                                  page: AK
                                }), WK && (0, jK.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, jK.jsxs)("span", {
                                    children: [(0, jK.jsx)("strong", {
                                      children: qK
                                    }), " ", bX(AK)]
                                  })
                                })]
                              }), "" === AK.slug && (0, jK.jsx)(ga, {}), UK && (0, jK.jsx)(Na, {
                                kind: UK
                              }, UK), AK.hasParticlePlayground && (0, jK.jsx)(AA, {
                                ref: tK,
                                textures: cK
                              }), !vK && VK.intro.length > 0 && (0, jK.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: AK.gallery ? (0, jK.jsx)(sa.Provider, {
                                  value: AK.hasParticlePlayground ? RK : null,
                                  children: (0, jK.jsx)(Ya, {
                                    kind: AK.gallery,
                                    content: VK,
                                    blocks: VK.intro
                                  })
                                }) : (0, jK.jsx)(Vp, {
                                  blocks: Yp(VK.intro)
                                })
                              }), AK.hasShaderPackBrowse && (0, jK.jsx)(LX, {}), AK.hasTextPlayground && (0, jK.jsx)(qA, {
                                fontAwesomeIcons: PK
                              }), AK.hasVoicePlayground && (0, jK.jsx)(EA, {}), gK && (0, jK.jsx)(ga, {
                                cards: gK.map((KK => ({
                                  pageId: KK
                                }))),
                                label: AK.title
                              }), AK.hasTextureCatalogue && (0, jK.jsx)(HX, {}), AK.hasShaderDownloads && (0, jK.jsx)(gX, {}), WK && (0, jK.jsx)(sp, {
                                className: "DocsFilterBar",
                                value: rK,
                                placeholder: `Filter ${qK} ${bX(AK)}\u2026`,
                                label: `Filter ${bX(AK)}`,
                                onChange: QK,
                                count: sK ? {
                                  visible: CX(AK, uK, sK),
                                  total: qK
                                } : null
                              }), !vK && !AK.hasTextureCatalogue && (0, jK.jsxs)("div", {
                                className: `DocsSections Layout-${AK.layout}`,
                                children: [uK.map((KK => (0, jK.jsx)(DX, {
                                  page: AK,
                                  section: KK,
                                  query: sK
                                }, KK.heading.anchor))), sK && 0 === uK.length && (0, jK.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", bX(AK), " match \u201c", rK, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const MX = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function OX(KK) {
                            let {
                              entry: wK,
                              isActive: iK,
                              onNavigate: pK,
                              label: aK,
                              children: XK
                            } = KK;
                            return (0, jK.jsx)("a", {
                              href: `#${wK.anchor}`,
                              "aria-label": aK,
                              className: AK()(`Level${wK.level}`, {
                                Active: iK
                              }),
                              "aria-current": iK ? "location" : void 0,
                              onClick: KK => {
                                KK.preventDefault(), pK(wK.anchor)
                              },
                              children: XK
                            })
                          }

                          function dX(KK) {
                            let {
                              toc: wK,
                              activeAnchor: iK,
                              onNavigate: aK
                            } = KK;
                            const XK = Math.max(0, wK.findIndex((KK => KK.anchor === iK))),
                              VK = (0, pK.useRef)(null),
                              rK = (0, pK.useRef)(!1);
                            (0, pK.useEffect)((() => {
                              var KK, iK;
                              const pK = null === (KK = VK.current) || void 0 === KK ? void 0 : KK.closest(".DocsToc"),
                                aK = null === (iK = VK.current) || void 0 === iK ? void 0 : iK.querySelector(".DocsTimelineNotch.Active");
                              if (!pK || !aK) return;
                              let AK = 0;
                              if (XK === wK.length - 1) AK = pK.scrollHeight;
                              else if (XK > 0) {
                                const KK = pK.getBoundingClientRect(),
                                  wK = aK.getBoundingClientRect();
                                AK = pK.scrollTop + wK.top + wK.height / 2 - (KK.top + pK.clientHeight / 2)
                              }
                              pK.scrollTo({
                                top: AK,
                                behavior: rK.current ? "smooth" : "auto"
                              }), rK.current = !0
                            }), [XK, wK.length]);
                            const QK = [];
                            return wK.forEach(((KK, wK) => {
                              var iK, pK, aK;
                              const AK = function(KK) {
                                  const wK = KK.trim().match(MX);
                                  return wK ? {
                                    day: wK[1],
                                    month: `${wK[2]} ${wK[3]}`
                                  } : null
                                }(KK.text),
                                XK = null !== (iK = null === AK || void 0 === AK ? void 0 : AK.month) && void 0 !== iK ? iK : null;
                              null !== XK && (null === (pK = QK.at(-1)) || void 0 === pK ? void 0 : pK.month) === XK || QK.push({
                                month: XK,
                                entries: []
                              }), QK.at(-1).entries.push({
                                entry: KK,
                                day: null !== (aK = null === AK || void 0 === AK ? void 0 : AK.day) && void 0 !== aK ? aK : null,
                                index: wK
                              })
                            })), (0, jK.jsx)("ol", {
                              ref: VK,
                              className: "DocsTimeline",
                              children: QK.map((KK => {
                                let {
                                  month: wK,
                                  entries: iK
                                } = KK;
                                return (0, jK.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [wK && (0, jK.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: wK
                                  }), (0, jK.jsx)("ol", {
                                    children: iK.map((KK => {
                                      let {
                                        entry: wK,
                                        day: iK,
                                        index: pK
                                      } = KK;
                                      return (0, jK.jsx)("li", {
                                        className: AK()("DocsTimelineNotch", {
                                          Passed: pK < XK,
                                          Active: pK === XK
                                        }),
                                        children: (0, jK.jsx)(OX, {
                                          entry: wK,
                                          isActive: pK === XK,
                                          onNavigate: aK,
                                          label: wK.text,
                                          children: (0, jK.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== iK && void 0 !== iK ? iK : wK.text
                                          })
                                        })
                                      }, wK.anchor)
                                    }))
                                  })]
                                }, iK[0].entry.anchor)
                              }))
                            })
                          }

                          function fX(KK) {
                            let {
                              isChangelog: wK,
                              toc: iK,
                              activeAnchor: pK,
                              onNavigate: aK
                            } = KK;
                            return 0 === iK.length ? null : (0, jK.jsxs)(jK.Fragment, {
                              children: [(0, jK.jsx)("div", {
                                className: "DocsTocTitle",
                                children: wK ? "Updates" : "On this page"
                              }), wK ? (0, jK.jsx)(dX, {
                                toc: iK,
                                activeAnchor: pK,
                                onNavigate: aK
                              }) : (0, jK.jsx)("ul", {
                                children: iK.map((KK => (0, jK.jsx)("li", {
                                  children: (0, jK.jsx)(OX, {
                                    entry: KK,
                                    isActive: KK.anchor === pK,
                                    onNavigate: aK,
                                    children: KK.text.replace(/`/g, "")
                                  })
                                }, KK.anchor)))
                              })]
                            })
                          }
                          const eX = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            oX = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            FX = 20,
                            ZX = 10,
                            xX = 40,
                            yX = 120,
                            zX = new Map;

                          function SX(KK) {
                            if (KK.hasTextureCatalogue) return SK().map((wK => ({
                              page: KK,
                              anchor: mK(wK.name),
                              title: wK.name,
                              kind: "Texture",
                              text: wK.blocks,
                              listedUnder: KK.title
                            })));
                            const wK = KK.gallery;
                            if (!wK) return [];
                            if (Wp(wK)) return function(KK) {
                              return vp(KK).entries.map((KK => KK.name))
                            }(wK).map((iK => ({
                              page: KK,
                              anchor: hp(wK, iK),
                              title: iK,
                              kind: oX[wK],
                              text: "",
                              listedUnder: KK.title
                            })));
                            const iK = bw(KK);
                            return (0, JK.w)(iK).flatMap((pK => {
                              const aK = pK.heading ? `${KK.title} \u203a ${pK.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : KK.title;
                              return bp(wK, iK, pK.blocks).flatMap((iK => "names" !== iK.kind ? [] : iK.names.map((pK => {
                                const AK = iK.isSongs ? "Song" : oX[wK];
                                return {
                                  page: KK,
                                  anchor: pK.anchor,
                                  title: pK.name,
                                  kind: AK,
                                  text: "",
                                  listedUnder: aK
                                }
                              }))))
                            }))
                          }

                          function mX(KK) {
                            return KK.filter((KK => "paragraph" === KK.kind)).map(JK.h).join(" ").replace(/[`*]/g, "")
                          }

                          function TX(KK) {
                            return bw(KK).sections.flatMap((wK => pw(wK).cards.map((wK => {
                              var iK, pK;
                              return {
                                page: KK,
                                anchor: wK.heading.anchor,
                                title: wK.heading.text,
                                kind: null !== (iK = null === (pK = KK.cardKind) || void 0 === pK ? void 0 : pK.one) && void 0 !== iK ? iK : "Section",
                                text: mX(wK.blocks)
                              }
                            }))))
                          }

                          function GX(KK, wK, iK) {
                            const pK = KK.title.toLowerCase();
                            let aK = 0;
                            if (pK === wK) aK = 100;
                            else if (pK.startsWith(wK)) aK = 80;
                            else if (pK.includes(wK)) aK = 60;
                            else if (iK.every((KK => pK.includes(KK)))) aK = 45;
                            else {
                              if (!KK.text.toLowerCase().includes(wK)) return 0;
                              aK = 20
                            }
                            return aK - Math.min(pK.length / 10, 9) + ("Page" === KK.kind ? 8 : "Method" === KK.kind ? 3 : 0) - (KK.listedUnder ? FX : 0)
                          }

                          function EX(KK, wK) {
                            const iK = KK.toLowerCase().indexOf(wK),
                              pK = Math.max(0, iK - yX / 3);
                            return `${pK>0?"\u2026":""}${KK.slice(pK,pK+yX)}${pK+yX<KK.length?"\u2026":""}`
                          }

                          function kX(KK) {
                            let {
                              text: wK,
                              query: iK
                            } = KK;
                            const pK = iK ? wK.toLowerCase().indexOf(iK) : -1;
                            return -1 === pK ? (0, jK.jsx)(jK.Fragment, {
                              children: wK
                            }) : (0, jK.jsxs)(jK.Fragment, {
                              children: [wK.slice(0, pK), (0, jK.jsx)("mark", {
                                children: wK.slice(pK, pK + iK.length)
                              }), wK.slice(pK + iK.length)]
                            })
                          }

                          function lX(KK) {
                            let {
                              basePath: wK,
                              section: iK,
                              onClose: aK
                            } = KK;
                            const XK = (0, VK.u)(),
                              [rK, QK] = (0, pK.useState)(""),
                              [WK, UK] = (0, pK.useState)(0),
                              vK = (0, pK.useRef)(null),
                              sK = (0, pK.useRef)(null),
                              tK = rK.trim().toLowerCase(),
                              cK = (0, pK.useMemo)((() => {
                                const KK = function(KK) {
                                  let wK = zX.get(KK);
                                  wK || (wK = Lw.filter((wK => wK.section === KK)).flatMap((KK => {
                                    const wK = bw(KK),
                                      iK = {
                                        page: KK,
                                        anchor: "",
                                        title: KK.title,
                                        kind: "Page",
                                        text: KK.summary
                                      };
                                    if (KK.hasTextureCatalogue) return [iK, ...SX(KK)];
                                    if ("wgsl" === KK.layout) return [iK, ...wK.sections.map((wK => ({
                                      page: KK,
                                      anchor: wK.heading.anchor,
                                      title: wK.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...TX(KK)];
                                    const pK = wK.sections.flatMap((wK => {
                                      const iK = {
                                          page: KK,
                                          anchor: wK.heading.anchor,
                                          title: wK.heading.text.replace(/`/g, ""),
                                          kind: eX[KK.layout],
                                          text: mX(wK.blocks)
                                        },
                                        pK = wK.blocks.flatMap((wK => "article" === KK.layout && "heading" === wK.kind && 3 === wK.level ? [{
                                          page: KK,
                                          anchor: wK.anchor,
                                          title: wK.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: iK.title
                                        }] : []));
                                      return [iK, ...pK]
                                    }));
                                    return [iK, ...pK, ...SX(KK)]
                                  })), zX.set(KK, wK));
                                  return wK
                                }(iK);
                                if (!tK) return KK.filter((KK => "Page" === KK.kind));
                                const wK = tK.split(/\s+/);
                                let pK = 0;
                                return KK.map((KK => ({
                                  entry: KK,
                                  score: GX(KK, tK, wK)
                                }))).filter((KK => KK.score > 0)).sort(((KK, wK) => wK.score - KK.score)).filter((KK => !KK.entry.listedUnder || (pK++, pK <= ZX))).slice(0, xX).map((KK => KK.entry))
                              }), [tK, iK]);
                            (0, pK.useEffect)((() => {
                              UK(0)
                            }), [tK]), (0, pK.useEffect)((() => {
                              const KK = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === KK || void 0 === KK || KK.focus()
                              }
                            }), []), (0, pK.useEffect)((() => {
                              var KK, wK;
                              null === (KK = vK.current) || void 0 === KK || null === (wK = KK.querySelector(".Active")) || void 0 === wK || wK.scrollIntoView({
                                block: "nearest"
                              })
                            }), [WK]);
                            const PK = KK => {
                              XK(Mw(wK, KK.page, KK.anchor)), aK()
                            };
                            return (0, jK.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: KK => {
                                KK.target === KK.currentTarget && aK()
                              },
                              children: (0, jK.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: KK => {
                                  KK.target !== sK.current && KK.preventDefault()
                                },
                                onKeyDown: KK => {
                                  if ("Escape" === KK.key) aK();
                                  else if ("Tab" === KK.key) {
                                    var wK;
                                    KK.preventDefault(), null === (wK = sK.current) || void 0 === wK || wK.focus()
                                  }
                                },
                                children: [(0, jK.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, jK.jsx)(RK, {
                                    name: "magnifying-glass"
                                  }), (0, jK.jsx)("input", {
                                    ref: sK,
                                    autoFocus: !0,
                                    value: rK,
                                    placeholder: ya[iK].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": cK.length > 0 ? `DocsSearchResult-${WK}` : void 0,
                                    onChange: KK => {
                                      QK(KK.target.value)
                                    },
                                    onKeyDown: KK => {
                                      if ("ArrowDown" === KK.key || "ArrowUp" === KK.key) {
                                        KK.preventDefault();
                                        const wK = "ArrowDown" === KK.key ? 1 : -1;
                                        UK((WK + wK + cK.length) % Math.max(cK.length, 1))
                                      } else "Enter" === KK.key && cK[WK] && PK(cK[WK])
                                    }
                                  }), (0, jK.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, jK.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: vK,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!tK && (0, jK.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), cK.map(((KK, wK) => {
                                    var iK;
                                    return (0, jK.jsxs)("li", {
                                      id: `DocsSearchResult-${wK}`,
                                      role: "option",
                                      "aria-selected": wK === WK,
                                      className: AK()("DocsSearchResult", {
                                        Active: wK === WK
                                      }),
                                      onMouseMove: () => {
                                        UK(wK)
                                      },
                                      onClick: () => {
                                        PK(KK)
                                      },
                                      children: [(0, jK.jsx)(RK, {
                                        name: KK.page.icon
                                      }), (0, jK.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, jK.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, jK.jsx)(kX, {
                                            text: KK.title,
                                            query: tK
                                          }), "Page" === KK.kind && KK.page.badge && (0, jK.jsx)(Ii, {
                                            label: KK.page.badge.label
                                          })]
                                        }), KK.text && (0, jK.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, jK.jsx)(kX, {
                                            text: EX(KK.text, tK),
                                            query: tK
                                          })
                                        })]
                                      }), (0, jK.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === KK.kind ? "Page" : null !== (iK = KK.listedUnder) && void 0 !== iK ? iK : `${KK.kind} \xb7 ${KK.page.title}`
                                      })]
                                    }, `${KK.page.id}#${KK.anchor}`)
                                  })), tK && 0 === cK.length && (0, jK.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", rK, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function nX(KK, wK) {
                            if (wK < 10) return `${KK.toFixed(1)}s`;
                            const iK = Math.floor(KK);
                            return `${Math.floor(iK/60)}:${String(iK%60).padStart(2,"0")}`
                          }

                          function BX() {
                            const KK = Aa((KK => KK.track)),
                              wK = Aa((KK => KK.volume)),
                              [iK, aK] = (0, pK.useState)(0),
                              XK = (0, pK.useRef)(kp);
                            if ((0, pK.useEffect)((() => {
                                if (!KK) return;
                                if (aK(Qa()), "playing" !== KK.status) return;
                                let wK = 0;
                                const iK = () => {
                                  aK(Qa()), wK = requestAnimationFrame(iK)
                                };
                                return wK = requestAnimationFrame(iK), () => {
                                  cancelAnimationFrame(wK)
                                }
                              }), [KK]), !KK) return null;
                            const VK = "paused" !== KK.status,
                              rK = Math.min(iK, KK.duration);
                            return (0, jK.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, jK.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, jK.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": VK ? `Pause ${KK.name}` : `Play ${KK.name}`,
                                  onClick: ra,
                                  children: (0, jK.jsx)(RK, {
                                    name: VK ? "pause" : "play"
                                  })
                                }), (0, jK.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, jK.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, jK.jsx)("code", {
                                      children: KK.name
                                    }), (0, jK.jsx)("span", {
                                      children: KK.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, jK.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, jK.jsx)("span", {
                                      children: nX(rK, KK.duration)
                                    }), (0, jK.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: KK.duration || 1,
                                      step: .01,
                                      value: rK,
                                      disabled: 0 === KK.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${nX(rK,KK.duration)} of ${nX(KK.duration,KK.duration)}`,
                                      onChange: KK => {
                                        const wK = Number(KK.target.value);
                                        ! function(KK) {
                                          var wK;
                                          wa = KK, null === (wK = Bp) || void 0 === wK || wK.seek(KK)
                                        }(wK), aK(wK)
                                      }
                                    }), (0, jK.jsx)("span", {
                                      children: KK.duration > 0 ? nX(KK.duration, KK.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, jK.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, jK.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === wK ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === wK ? Wa(XK.current) : (XK.current = wK, Wa(0))
                                    },
                                    children: (0, jK.jsx)(RK, {
                                      name: "volume",
                                      className: AK()({
                                        Muted: 0 === wK
                                      })
                                    })
                                  }), (0, jK.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: wK,
                                    "aria-label": "Volume",
                                    onChange: KK => {
                                      Wa(Number(KK.target.value))
                                    }
                                  })]
                                }), (0, jK.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var wK;
                                    null === (wK = document.querySelector(`[data-docs-track="${CSS.escape(lp(KK.name,KK.isSong))}"]`)) || void 0 === wK || wK.focus(), Ua()
                                  },
                                  children: (0, jK.jsx)(RK, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var KV = iK(36);
                          const wV = "docsTheme",
                            iV = window.matchMedia("(prefers-color-scheme: light)");

                          function pV(KK) {
                            let {
                              theme: wK,
                              onChange: iK
                            } = KK;
                            const pK = "dark" === wK ? "light" : "dark";
                            return (0, jK.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${pK} theme`,
                              title: `Switch to ${pK} theme`,
                              onClick: () => {
                                iK(pK)
                              },
                              children: (0, jK.jsx)(RK, {
                                name: "dark" === wK ? "moon" : "sun"
                              })
                            })
                          }
                          const aV = "https://github.com/Bloxdy/code-api",
                            AV = "https://discord.gg/playbloxd",
                            XV = 180,
                            VV = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function rV(KK) {
                            let {
                              basePath: wK,
                              activePage: iK,
                              embedded: pK,
                              onNavigate: aK
                            } = KK;
                            return (0, jK.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: za(iK.section, pK).map((KK => (0, jK.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, jK.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: KK.title
                                }), KK.links.map((KK => {
                                  var pK;
                                  let {
                                    pageId: VK,
                                    label: rK
                                  } = KK;
                                  const QK = hw(VK);
                                  return (0, jK.jsxs)(XK.b, {
                                    to: Mw(wK, QK),
                                    className: AK()("DocsNavLink", {
                                      Active: QK.id === iK.id
                                    }),
                                    "aria-current": QK.id === iK.id ? "page" : void 0,
                                    onClick: aK,
                                    children: [(0, jK.jsx)(RK, {
                                      name: QK.icon
                                    }), (0, jK.jsxs)("span", {
                                      children: [null !== (pK = null !== rK && void 0 !== rK ? rK : QK.navTitle) && void 0 !== pK ? pK : QK.title, QK.badge && (0, jK.jsx)(Ii, {
                                        label: QK.badge.label
                                      })]
                                    })]
                                  }, QK.id)
                                }))]
                              }, KK.key)))
                            })
                          }

                          function QV(KK) {
                            let {
                              basePath: wK,
                              page: iK
                            } = KK;
                            const pK = (aK = iK.section, Hw.filter((KK => KK.section === aK)).flatMap((KK => KK.pageIds)));
                            var aK;
                            const AK = pK.indexOf(iK.id),
                              VK = AK > 0 ? hw(pK[AK - 1]) : null,
                              rK = AK < pK.length - 1 ? hw(pK[AK + 1]) : null;
                            return (0, jK.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [VK ? (0, jK.jsxs)(XK.b, {
                                className: "DocsPagerLink Previous",
                                to: Mw(wK, VK),
                                children: [(0, jK.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, jK.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: VK.title
                                })]
                              }) : (0, jK.jsx)("span", {}), rK && (0, jK.jsxs)(XK.b, {
                                className: "DocsPagerLink Next",
                                to: Mw(wK, rK),
                                children: [(0, jK.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, jK.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: rK.title
                                })]
                              })]
                            })
                          }

                          function WV(KK) {
                            let {
                              basePath: wK,
                              embedded: iK = !1
                            } = KK;
                            const {
                              pageSlug: aK = "",
                              subPageSlug: QK
                            } = (0, VK.z)(), WK = (0, VK.r)(), UK = (0, VK.u)(), vK = (sK = QK ? `${aK}/${QK}` : aK, Lw.find((KK => KK.slug === sK)));
                            var sK;
                            const [tK, cK] = function() {
                              const [KK, wK] = (0, pK.useState)((() => {
                                const KK = KV.f.getItem(wV);
                                return "dark" === KK || "light" === KK ? KK : null
                              })), [iK, aK] = (0, pK.useState)(iV.matches ? "light" : "dark");
                              return (0, pK.useEffect)((() => {
                                const KK = () => {
                                  aK(iV.matches ? "light" : "dark")
                                };
                                return iV.addEventListener("change", KK), () => {
                                  iV.removeEventListener("change", KK)
                                }
                              }), []), [null !== KK && void 0 !== KK ? KK : iK, KK => {
                                KV.f.setItem(wV, KK), wK(KK)
                              }]
                            }(), [PK, uK] = (0, pK.useState)(null), [YK, qK] = (0, pK.useState)(!1), [gK, IK] = (0, pK.useState)(!1), [LK, HK] = (0, pK.useState)([]), hK = function(KK, wK) {
                              const [iK, aK] = (0, pK.useState)("");
                              return (0, pK.useEffect)((() => {
                                if (!wK) return;
                                let iK = 0;
                                const pK = () => {
                                    var pK, AK;
                                    iK = 0;
                                    const XK = wK.getBoundingClientRect().top + XV;
                                    let VK = null !== (pK = null === (AK = KK[0]) || void 0 === AK ? void 0 : AK.anchor) && void 0 !== pK ? pK : "";
                                    for (const wK of KK) {
                                      const KK = document.getElementById(wK.anchor);
                                      KK && KK.getBoundingClientRect().top <= XK && (VK = wK.anchor)
                                    }
                                    wK.scrollTop + wK.clientHeight >= wK.scrollHeight - 2 && wK.scrollTop > 0 && KK.length > 0 && (VK = KK[KK.length - 1].anchor), aK(VK)
                                  },
                                  AK = () => {
                                    iK || (iK = requestAnimationFrame(pK))
                                  };
                                return pK(), wK.addEventListener("scroll", AK, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(iK), wK.removeEventListener("scroll", AK)
                                }
                              }), [KK, wK]), iK
                            }(LK, PK), NK = "" === aK && WK.hash ? function(KK) {
                              const wK = (0, JK.r)(KK);
                              if (Cw(hw("welcome"), wK)) return null;
                              const iK = Object.hasOwn(Jw, wK) ? Jw[wK] : null;
                              if (iK) return {
                                page: hw(iK.pageId),
                                anchor: iK.anchor
                              };
                              const pK = hw("readme");
                              return Cw(pK, wK) ? {
                                page: pK,
                                anchor: wK
                              } : Dw(`#${wK}`)
                            }(WK.hash) : null;
                            (0, pK.useEffect)((() => (rK.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              rK.e.set({
                                musicOnFromPage: !0
                              }), Ua()
                            })), []), (0, pK.useEffect)((() => {
                              const KK = KK => {
                                const wK = KK.target;
                                if (wK.closest(".DocsTextDialog")) return;
                                const iK = wK.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(wK.tagName);
                                "k" === KK.key && (KK.metaKey || KK.ctrlKey) || "/" === KK.key && !iK ? (KK.preventDefault(), IK(!0)) : "Escape" === KK.key && qK(!1)
                              };
                              return window.addEventListener("keydown", KK), () => {
                                window.removeEventListener("keydown", KK)
                              }
                            }), []);
                            const bK = (0, pK.useRef)(null);
                            (0, pK.useLayoutEffect)((() => {
                              var KK, wK;
                              if (!PK) return;
                              const iK = bK.current === WK.pathname;
                              bK.current = WK.pathname;
                              const pK = (0, JK.r)(WK.hash),
                                aK = pK ? document.getElementById(pK) : null;
                              if (null === (KK = PK.querySelector(".DocsTargeted")) || void 0 === KK || KK.classList.remove("DocsTargeted"), null === aK || void 0 === aK || null === (wK = aK.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === wK || wK.classList.add("DocsTargeted"), aK) {
                                var AK;
                                const KK = aK.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (AK = aK.closest(".DocsChangelogEntry")) && void 0 !== AK ? AK : aK).scrollIntoView({
                                  block: KK ? "center" : "start",
                                  behavior: iK ? "smooth" : "auto"
                                })
                              } else iK || PK.scrollTo({
                                top: 0
                              })
                            }), [PK, WK.pathname, WK.hash, WK.key]);
                            const CK = (0, pK.useCallback)((() => {
                                qK(!1)
                              }), []),
                              DK = (0, pK.useCallback)((KK => {
                                UK({
                                  hash: KK
                                })
                              }), [UK]);
                            if (NK) return (0, jK.jsx)(VK.e, {
                              replace: !0,
                              to: Mw(wK, NK.page, NK.anchor)
                            });
                            if (!vK) return (0, jK.jsx)(VK.e, {
                              replace: !0,
                              to: wK
                            });
                            const MK = iK ? "div" : "main",
                              OK = ya[vK.section];
                            return (0, jK.jsx)(Ai.Provider, {
                              value: wK,
                              children: (0, jK.jsx)(Vi.Provider, {
                                value: PK,
                                children: (0, jK.jsxs)("div", {
                                  ref: uK,
                                  className: AK()("DocsSite", {
                                    Embedded: iK,
                                    NavOpen: YK
                                  }),
                                  "data-theme": tK,
                                  children: [(0, jK.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, jK.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": YK ? "Close menu" : "Open menu",
                                      "aria-expanded": YK,
                                      onClick: () => {
                                        qK(!YK)
                                      },
                                      children: (0, jK.jsx)(RK, {
                                        name: YK ? "cross" : "menu"
                                      })
                                    }), (0, jK.jsxs)(XK.b, {
                                      to: Mw(wK, hw(OK.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, jK.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, jK.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, jK.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: OK.name
                                      })]
                                    }), (0, jK.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        IK(!0)
                                      },
                                      children: [(0, jK.jsx)(RK, {
                                        name: "magnifying-glass"
                                      }), (0, jK.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, jK.jsxs)("kbd", {
                                        children: [VV ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, jK.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, jK.jsxs)("a", {
                                        href: AV,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, jK.jsx)(RK, {
                                          name: "discord"
                                        }), (0, jK.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === vK.section && (0, jK.jsxs)("a", {
                                        href: aV,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, jK.jsx)(RK, {
                                          name: "external-link"
                                        }), (0, jK.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !iK && (0, jK.jsxs)(XK.b, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, jK.jsx)(RK, {
                                          name: "play"
                                        }), (0, jK.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, jK.jsx)(pV, {
                                        theme: tK,
                                        onChange: cK
                                      })]
                                    })]
                                  }), (0, jK.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, jK.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, jK.jsx)(rV, {
                                        basePath: wK,
                                        activePage: vK,
                                        embedded: iK,
                                        onNavigate: CK
                                      })
                                    }), (0, jK.jsx)("div", {
                                      className: "DocsNavScrim",
                                      "data-click-sound": "off",
                                      onClick: CK
                                    }), (0, jK.jsxs)(MK, {
                                      className: "DocsMain",
                                      children: [(0, jK.jsx)(Xi.Provider, {
                                        value: vK.section,
                                        children: (0, jK.jsx)(JX, {
                                          page: vK,
                                          onTocChange: HK
                                        }, vK.id)
                                      }), (0, jK.jsx)(QV, {
                                        basePath: wK,
                                        page: vK
                                      })]
                                    }), (0, jK.jsx)("aside", {
                                      className: AK()("DocsToc", {
                                        Timeline: "changelog" === vK.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, jK.jsx)(fX, {
                                        isChangelog: "changelog" === vK.layout,
                                        toc: LK,
                                        activeAnchor: hK,
                                        onNavigate: DK
                                      })
                                    })]
                                  }), (0, jK.jsx)(BX, {}), gK && (0, jK.jsx)(lX, {
                                    basePath: wK,
                                    section: vK.section,
                                    onClose: () => {
                                      IK(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 8662: (KK, wK, iK) => {
                          iK.d(wK, {
                            b: () => AK
                          });
                          var pK = iK(59);
                          let aK = null;

                          function AK() {
                            const [KK, wK] = (0, pK.useState)(null);
                            return (0, pK.useEffect)((() => {
                              let KK = !1;
                              return aK ??= Promise.all([iK.e(102), iK.e(104), iK.e(103), iK.e(105), iK.e(101), iK.e(39), iK.e(179)]).then((() => iK(43433))), aK.then((iK => {
                                KK || wK(iK)
                              }), (KK => {
                                console.error("Could not load the default textures", KK), aK = null
                              })), () => {
                                KK = !0
                              }
                            }), []), KK
                          }
                        }, 8703: (KK, wK, iK) => {
                          iK.d(wK, {
                            b: () => WK,
                            d: () => UK
                          });
                          var pK = iK(8708),
                            aK = iK(26);
                          const AK = .25,
                            XK = .85,
                            VK = .02,
                            rK = .01;

                          function QK(KK, wK, iK, pK, aK, AK, VK) {
                            const {
                              waveform: rK,
                              pitchHz: QK,
                              attackMs: WK,
                              releaseMs: UK,
                              lowpassHz: vK
                            } = iK, sK = aK + pK.durationMs / 1e3, jK = QK * 2 ** (pK.semitones / 12), tK = KK.createOscillator();
                            tK.type = rK, tK.frequency.setValueAtTime(jK, aK), tK.frequency.exponentialRampToValueAtTime(jK * 2 ** (pK.glideSemitones / 12), sK);
                            const RK = aK + Math.min(WK, pK.durationMs) / 1e3,
                              cK = KK.createGain();
                            cK.gain.setValueAtTime(0, aK), cK.gain.linearRampToValueAtTime(AK, RK), cK.gain.linearRampToValueAtTime(AK * XK, Math.max(RK, sK - UK / 1e3)), cK.gain.linearRampToValueAtTime(0, sK);
                            const PK = [tK];
                            if (null !== vK) {
                              const wK = KK.createBiquadFilter();
                              wK.type = "lowpass", wK.frequency.value = vK, PK.push(wK)
                            }
                            PK.push(cK, wK);
                            for (let XK = 1; XK < PK.length; XK++) PK[XK - 1].connect(PK[XK]);
                            return tK.onended = () => {
                              for (const KK of PK.slice(0, -1)) KK.disconnect();
                              VK()
                            }, tK.start(aK), tK.stop(sK), tK
                          }

                          function WK(KK, wK, iK, pK, aK, XK) {
                            if (0 === pK.length) return XK(), () => {};
                            const WK = AK * iK.volume * aK,
                              UK = KK.createGain();
                            UK.connect(wK);
                            const vK = KK.currentTime + VK,
                              sK = new Set;
                            for (const AK of pK) {
                              const wK = QK(KK, UK, iK, AK, vK + AK.atMs / 1e3, WK * AK.level, (() => {
                                sK.delete(wK), 0 === sK.size && (UK.disconnect(), XK())
                              }));
                              sK.add(wK)
                            }
                            return () => {
                              const wK = KK.currentTime;
                              UK.gain.setTargetAtTime(0, wK, rK);
                              for (const KK of sK) try {
                                KK.stop(wK + 5 * rK)
                              } catch {}
                            }
                          }

                          function UK(KK, wK) {
                            var iK;
                            const AK = pK.Howler.ctx,
                              XK = pK.Howler.masterGain;
                            if (!AK || !XK || !aK.e.get("soundOnFromAd")) return () => {};
                            const VK = pK.Howler;
                            return null === (iK = VK._autoResume) || void 0 === iK || iK.call(VK), WK(AK, XK, KK, wK, aK.e.get("soundVolume"), (() => {
                              var KK;
                              null === (KK = VK._autoSuspend) || void 0 === KK || KK.call(VK)
                            }))
                          }
                        }, 8671: (KK, wK, iK) => {
                          iK.d(wK, {
                            e: () => VK,
                            h: () => aK,
                            k: () => rK,
                            n: () => XK,
                            p: () => AK
                          });
                          var pK = iK(2114);
                          const aK = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            AK = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            XK = `${pK.j} lists every page of the Bloxd Code API docs.`;

                          function VK(KK, wK) {
                            return `${KK.url}${encodeURIComponent(wK.toWellFormed())}`
                          }

                          function rK(KK) {
                            const wK = VK(aK, KK);
                            return wK.length <= 3e4 ? {
                              url: wK,
                              sendsPrompt: !0
                            } : {
                              url: new URL(aK.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 8677: (KK, wK, iK) => {
                          function pK(KK) {
                            return `#${[0,1,2].map((wK=>Math.round(Math.min(255,Math.max(0,KK[wK]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function aK(KK) {
                            return [parseInt(KK.slice(1, 3), 16), parseInt(KK.slice(3, 5), 16), parseInt(KK.slice(5, 7), 16)]
                          }
                          iK.d(wK, {
                            c: () => aK,
                            f: () => pK
                          })
                        }, 8708: (KK, wK, iK) => {
                          iK.r(wK), iK.d(wK, {
                            Howl: () => aK.Howl,
                            Howler: () => aK.Howler,
                            howlerOutput: () => rK,
                            howlerResumed: () => IK,
                            musicOutput: () => YK,
                            readyAudioContext: () => HK,
                            resumeHowler: () => gK,
                            whenAudioOutput: () => RK
                          });
                          var pK, aK = iK(8711),
                            AK = iK(1143),
                            XK = iK(7906);
                          const VK = aK.Howler,
                            rK = VK;

                          function QK() {
                            var KK, wK;
                            if (VK.ctx || !VK.usingWebAudio || "undefined" === typeof AudioContext || !(0, XK.j)()) return;
                            const iK = navigator.audioSession;
                            let pK;
                            "auto" === (null === iK || void 0 === iK ? void 0 : iK.type) && (iK.type = "ambient");
                            try {
                              pK = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const aK = pK.createGain();
                            aK.gain.setValueAtTime(VK._muted ? 0 : null !== (KK = VK._volume) && void 0 !== KK ? KK : 1, pK.currentTime), aK.connect(pK.destination), VK.ctx = pK, VK.masterGain = aK, null === (wK = VK._setup) || void 0 === wK || wK.call(VK)
                          }
                          VK._mobileUnloaded = !0;
                          const WK = VK.volume.bind(aK.Howler);
                          VK.volume = function() {
                            return QK(), WK(...arguments)
                          };
                          const UK = VK.mute.bind(aK.Howler);
                          VK.mute = KK => (QK(), UK(KK));
                          const vK = aK.Howl.prototype,
                            sK = vK.init;
                          vK.init = function(KK) {
                            return QK(), sK.call(this, KK)
                          };
                          let jK = [];
                          const tK = VK._setup;

                          function RK(KK) {
                            VK.ctx && VK.masterGain ? KK() : jK.push(KK)
                          }

                          function cK() {
                            for (; VK._html5AudioPool.length < VK.html5PoolSize;) {
                              const KK = new Audio;
                              KK._unlocked = !0, VK._releaseHtml5Audio(KK)
                            }
                            for (const wK of VK._howls)
                              if (!wK._webAudio)
                                for (const iK of wK._getSoundIds()) {
                                  var KK;
                                  const pK = null === (KK = wK._soundById(iK)) || void 0 === KK ? void 0 : KK._node;
                                  pK && !pK._unlocked && (pK._unlocked = !0, pK.load())
                                }
                          }
                          VK._setup = function() {
                            if (null === tK || void 0 === tK || tK.call(this), VK.ctx && VK.masterGain && jK.length > 0) {
                              const wK = jK;
                              jK = [];
                              for (const iK of wK) try {
                                iK()
                              } catch (KK) {
                                console.error("Audio output waiter failed", KK)
                              }
                            }
                          }, (0, XK.j)() && (VK._unlockAudio = () => {
                            const KK = VK.ctx;
                            if (VK._audioUnlocked || !KK) return;
                            VK.autoUnlock = !1;
                            const wK = KK.createBuffer(1, 1, 22050);
                            VK._scratchBuffer = wK;
                            const iK = new AbortController;
                            let pK = "afterPaint";
                            const aK = () => {
                                var pK;
                                if (VK._audioUnlocked) return;
                                null === (pK = VK._autoResume) || void 0 === pK || pK.call(VK);
                                const aK = KK.createBufferSource();
                                aK.buffer = wK, aK.connect(KK.destination), aK.start(0), KK.resume().catch((() => {})), aK.onended = () => {
                                  aK.disconnect(0), VK._audioUnlocked = !0, iK.abort();
                                  for (const KK of VK._howls) KK._emit("unlock")
                                }
                              },
                              rK = () => {
                                cK(), aK()
                              },
                              QK = wK => {
                                if (cK(), "inTap" === pK) {
                                  if ("running" === KK.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aK()
                                } else "afterPaint" === pK && (pK = "queued", (0, AK.e)(wK.timeStamp, (() => {
                                  pK = "inTap", aK()
                                })))
                              };
                            for (const AK of ["touchstart", "touchend"]) document.addEventListener(AK, rK, {
                              capture: !0,
                              signal: iK.signal
                            });
                            for (const AK of XK.c) document.addEventListener(AK, QK, {
                              capture: !0,
                              signal: iK.signal
                            })
                          });
                          let PK = 0;
                          const uK = null === (pK = VK._autoSuspend) || void 0 === pK ? void 0 : pK.bind(aK.Howler);

                          function YK() {
                            HK();
                            const {
                              ctx: KK,
                              masterGain: wK
                            } = VK;
                            return KK && wK ? {
                              ctx: KK,
                              destination: wK,
                              holdAwake: KK => {
                                var wK, iK;
                                (PK += KK ? 1 : -1, KK) ? null === (wK = VK._autoResume) || void 0 === wK || wK.call(VK): null === (iK = VK._autoSuspend) || void 0 === iK || iK.call(VK)
                              },
                              sleep: () => {
                                var wK;
                                if (PK > 0 || "suspending" === VK.state || "running" !== KK.state) return;
                                qK(), null === (wK = VK._autoSuspend) || void 0 === wK || wK.call(VK);
                                const iK = VK._suspendTimer;
                                if (null === iK || void 0 === iK) return;
                                clearTimeout(iK), VK._suspendTimer = null, VK.state = "suspending";
                                const pK = () => {
                                  var KK, wK;
                                  (VK.state = "suspended", VK._resumeAfterSuspend) && (delete VK._resumeAfterSuspend, null === (KK = VK._autoResume) || void 0 === KK || KK.call(VK), null === (wK = VK._autoSuspend) || void 0 === wK || wK.call(VK))
                                };
                                KK.suspend().then(pK, pK)
                              },
                              wake: gK
                            } : null
                          }

                          function qK() {
                            VK._suspendTimer && (clearTimeout(VK._suspendTimer), VK._suspendTimer = null)
                          }

                          function gK() {
                            const KK = VK.ctx;
                            if (KK && "running" !== KK.state) {
                              if ("suspending" === VK.state) return VK._resumeAfterSuspend = !0, void KK.resume().catch((() => {}));
                              qK(), KK.resume().then(LK, (() => {}))
                            }
                          }

                          function IK() {
                            "suspending" !== VK.state ? LK() : VK._resumeAfterSuspend = !0
                          }

                          function LK() {
                            var KK;
                            VK.state = "running";
                            for (const wK of VK._howls) wK._emit("resume");
                            null === (KK = VK._autoSuspend) || void 0 === KK || KK.call(VK)
                          }

                          function HK() {
                            var KK;
                            (VK.volume(), VK.ctx && VK.autoUnlock) && (null === (KK = VK._unlockAudio) || void 0 === KK || KK.call(VK))
                          }
                          uK && (VK._autoSuspend = () => PK > 0 ? aK.Howler : uK()), Promise.all([iK.e(265), iK.e(264)]).then((() => iK(14362))).catch((KK => {
                            console.error("Button click sound failed to load", KK)
                          }))
                        }, 8645: (KK, wK, iK) => {
                          iK.d(wK, {
                            $: () => dK,
                            $b: () => BK,
                            A: () => PK,
                            Bb: () => OK,
                            Cc: () => Kw,
                            D: () => cK,
                            Db: () => QK,
                            Ec: () => ww,
                            F: () => JK,
                            Hb: () => hK,
                            Hc: () => oK,
                            Ib: () => HK,
                            J: () => Vw,
                            Jb: () => yK,
                            Kc: () => FK,
                            L: () => jK,
                            Lc: () => Aw,
                            Mb: () => SK,
                            N: () => eK,
                            Nc: () => aK,
                            Ob: () => mK,
                            Qc: () => Qw,
                            R: () => Xw,
                            Sb: () => zK,
                            Tb: () => TK,
                            Ub: () => aw,
                            V: () => RK,
                            X: () => fK,
                            Yb: () => iw,
                            ac: () => GK,
                            cb: () => XK,
                            dc: () => lK,
                            e: () => LK,
                            g: () => IK,
                            gb: () => VK,
                            hc: () => EK,
                            i: () => qK,
                            jb: () => pK,
                            k: () => gK,
                            lc: () => NK,
                            mb: () => AK,
                            nb: () => MK,
                            o: () => uK,
                            ob: () => Ww,
                            oc: () => bK,
                            p: () => YK,
                            pc: () => xK,
                            q: () => tK,
                            qb: () => vK,
                            s: () => DK,
                            sc: () => ZK,
                            tb: () => sK,
                            u: () => CK,
                            vb: () => UK,
                            w: () => rw,
                            wc: () => kK,
                            xb: () => WK,
                            xc: () => pw,
                            yb: () => rK,
                            zc: () => nK
                          });
                          const pK = 42,
                            aK = 33.333333333333336,
                            AK = {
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
                            XK = {
                              NotYet: 0,
                              Drawn: 1,
                              Backstop: 2,
                              HeldBackstop: 3
                            },
                            VK = {
                              NotDrawn: 0,
                              Drawn: 1,
                              Paced: 2
                            },
                            rK = {
                              Refused: 0,
                              Drawn: 1,
                              Paced: 2,
                              NotDrawn: 3
                            },
                            QK = {
                              AheadMask: 15,
                              Defaulted: 128,
                              LagsShift: 8,
                              CountMask: 4095
                            },
                            WK = {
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
                            UK = {
                              PlayerBound: 32,
                              JoinPreload: 64,
                              ProgramsAlone: 4096
                            },
                            vK = 22,
                            sK = {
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
                            jK = {
                              Look: 0,
                              Remesh: 1,
                              CameraSet: 2,
                              Break: 3
                            },
                            tK = {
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
                            RK = {
                              Default: 0,
                              Cell: 1,
                              Area: 2,
                              Type: 3
                            },
                            cK = {
                              Length: 1,
                              NotFinite: 2,
                              ZeroDirection: 3,
                              OutOfRange: 4,
                              UnknownKind: 5
                            },
                            PK = {
                              SetCamDir: 1,
                              SetCameraZoom: 2,
                              PlayerZoom: 3,
                              ForcedDirection: 4,
                              ScriptedPose: 449
                            },
                            uK = {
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
                            YK = {
                              LabLow: 0,
                              Default: 1,
                              High: 2,
                              LowPack: 3,
                              Phone: 4,
                              PhoneLowPack: 5
                            },
                            qK = {
                              LowPack: 0,
                              Phone: 0,
                              PhoneLowPack: 0
                            },
                            gK = 16,
                            IK = 524288,
                            LK = 1048576,
                            HK = 8,
                            hK = 1,
                            NK = {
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
                            bK = {
                              Empty: 1,
                              OldGeneration: 2,
                              Waiting: 4,
                              KeptLast: 8
                            },
                            CK = 6,
                            DK = 1,
                            JK = {
                              SetCamDir: 0,
                              Forced: 1,
                              ScriptedTake: 2,
                              ScriptedPose: 3,
                              ScriptedRelease: 4
                            },
                            MK = {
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
                            OK = {
                              Frame: 1,
                              Open: 2,
                              Close: 3
                            },
                            dK = {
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
                            fK = {
                              EntityInfo: 1,
                              EntityTable: 2,
                              CoreErrors: 4,
                              Other: 8,
                              NetSession: 16,
                              ItemsUi: 32,
                              PlayerHud: 64,
                              GameCalls: 128
                            },
                            eK = 4,
                            oK = 4,
                            FK = 65535,
                            ZK = {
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
                            xK = {
                              Busy: 0,
                              Range: 1,
                              OtherBody: 2,
                              TooLarge: 3,
                              Corrupt: 4,
                              Ended: 5
                            },
                            yK = 88,
                            zK = 0,
                            SK = 24,
                            mK = 48,
                            TK = 80,
                            GK = {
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
                            EK = {
                              ToggleRecording: 0,
                              SaveClip: 1,
                              ViewerOpened: 2,
                              ViewerClosed: 3
                            },
                            kK = {
                              Clip: 0,
                              Recording: 1,
                              Edited: 2
                            },
                            lK = {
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
                            nK = {
                              Cleared: 0,
                              Text: 1,
                              Int: 2,
                              Double: 3
                            },
                            BK = 65535,
                            Kw = {
                              FlyingText: 1,
                              PlayerKilled: 2,
                              Killfeed: 3
                            },
                            ww = {
                              None: 0,
                              Paused: 1,
                              Playing: 2,
                              Cropping: 3,
                              Loading: 4
                            },
                            iw = 2,
                            pw = {
                              UiText: 0,
                              Environment: 6,
                              Hud: 12,
                              Count: 19
                            },
                            aw = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
                            Aw = {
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
                            Xw = {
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
                            Vw = {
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
                            rw = 8,
                            Qw = {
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
                            Ww = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
                        }, 8627: (KK, wK, iK) => {
                          iK.d(wK, {
                            C: () => XK,
                            E: () => VK,
                            H: () => HK,
                            d: () => LK,
                            f: () => YK,
                            g: () => DK,
                            h: () => CK,
                            k: () => cK,
                            n: () => gK,
                            o: () => uK,
                            p: () => qK,
                            r: () => hK,
                            u: () => NK,
                            v: () => bK,
                            z: () => PK
                          });
                          var pK = iK(8630);
                          const aK = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let AK = aK;

                          function XK(KK) {
                            AK = null !== KK && void 0 !== KK ? KK : aK
                          }

                          function VK() {
                            return AK
                          }
                          const rK = new Set,
                            QK = new Set;
                          let WK = -1;
                          const UK = new Set,
                            vK = new Set;
                          let sK = 0,
                            jK = 0;
                          const tK = new Set,
                            RK = new Set;

                          function cK(KK) {
                            return rK.add(KK), () => {
                              rK.delete(KK)
                            }
                          }

                          function PK(KK, wK) {
                            for (const pK of rK) try {
                              pK(KK)
                            } catch (iK) {
                              wK(iK)
                            }
                          }

                          function uK(KK) {
                            return QK.add(KK), () => {
                              QK.delete(KK)
                            }
                          }

                          function YK(KK, wK) {
                            const iK = WK < 0 ? 0 : KK - WK;
                            WK = KK;
                            for (const aK of QK) try {
                              aK(iK)
                            } catch (pK) {
                              wK(pK)
                            }
                          }

                          function qK(KK) {
                            return UK.add(KK), () => {
                              UK.delete(KK)
                            }
                          }

                          function gK(KK) {
                            return vK.add(KK), () => {
                              vK.delete(KK)
                            }
                          }
                          let IK = 0;

                          function LK(KK) {
                            IK += KK
                          }

                          function HK() {
                            const KK = IK;
                            return IK = 0, KK
                          }

                          function hK(KK) {
                            return tK.add(KK), () => {
                              tK.delete(KK)
                            }
                          }

                          function NK(KK) {
                            return RK.add(KK), () => {
                              RK.delete(KK)
                            }
                          }

                          function bK() {
                            sK = 0, jK = 0, WK = -1
                          }

                          function CK(KK, wK) {
                            if ("paced" === KK) return jK += wK, null;
                            if ("drawn" !== KK && "skipped" !== KK) return null;
                            const iK = wK + jK;
                            return jK = 0, iK
                          }

                          function DK(KK, wK, iK, aK) {
                            const AK = (0, pK.h)(wK),
                              XK = KK > 0 ? performance.now() : 0;
                            for (let pK = 0; pK < KK; pK++)
                              for (const KK of tK) try {
                                KK()
                              } catch (VK) {
                                aK(VK)
                              }
                            if (KK > 0 && LK(performance.now() - XK), null !== iK) {
                              for (const KK of UK) try {
                                KK(iK)
                              } catch (VK) {
                                aK(VK)
                              }
                              sK += iK
                            }
                            if ("drawn" === wK) {
                              const KK = sK;
                              sK = 0;
                              for (const wK of vK) try {
                                wK(KK)
                              } catch (VK) {
                                aK(VK)
                              }
                            }
                            for (const pK of RK) try {
                              pK(KK, AK)
                            } catch (VK) {
                              aK(VK)
                            }
                          }
                        }, 8654: (KK, wK, iK) => {
                          iK.d(wK, {
                            d: () => rK,
                            e: () => AK,
                            i: () => VK
                          });
                          var pK = iK(4964),
                            aK = iK(8660);

                          function AK(KK) {
                            let {
                              action: wK,
                              flags: iK
                            } = KK;
                            return "mid-fire" === wK && 0 !== (iK & pK.c.AltLeftClick)
                          }
                          const XK = new Set;

                          function VK(KK) {
                            return XK.add(KK), () => {
                              XK.delete(KK)
                            }
                          }

                          function rK(KK) {
                            const wK = aK.e[255 & KK];
                            if (void 0 === wK) return;
                            const iK = KK >>> 8 & 255,
                              AK = {
                                action: wK,
                                down: 0 !== (iK & pK.c.Down),
                                flags: iK,
                                press: KK >>> 16
                              };
                            for (const pK of XK) pK(AK)
                          }
                        }, 8660: (KK, wK, iK) => {
                          iK.d(wK, {
                            e: () => aK,
                            g: () => AK,
                            j: () => XK,
                            l: () => pK,
                            p: () => VK
                          });
                          const pK = {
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
                            aK = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            AK = {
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
                            XK = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            VK = [16]
                        }, 8414: (KK, wK, iK) => {
                          iK.d(wK, {
                            d: () => VK,
                            e: () => XK,
                            g: () => QK
                          });
                          var pK = iK(4964),
                            aK = iK(4969);
                          const AK = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function XK(KK) {
                            return KK instanceof HTMLElement && (!!(KK.isContentEditable || KK instanceof HTMLTextAreaElement || KK instanceof HTMLSelectElement) || KK instanceof HTMLInputElement && !AK.has(KK.type))
                          }

                          function VK(KK) {
                            let wK = null;
                            const iK = iK => {
                                const aK = XK(iK);
                                aK !== wK && (wK = aK, KK(pK.i.UiCapture, pK.u.Keyboard, 0, 0, aK ? pK.u.Keyboard : 0))
                              },
                              aK = KK => {
                                iK(KK.target)
                              },
                              AK = KK => {
                                iK(KK.relatedTarget)
                              },
                              VK = () => {
                                iK(document.activeElement)
                              },
                              rK = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", aK, rK), document.addEventListener("focusout", AK, rK), document.addEventListener("keydown", VK, rK), iK(document.activeElement), () => {
                              document.removeEventListener("focusin", aK, rK), document.removeEventListener("focusout", AK, rK), document.removeEventListener("keydown", VK, rK)
                            }
                          }
                          const rK = new Map;

                          function QK(KK, wK) {
                            var iK;
                            let pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            rK.set(pK, (null !== (iK = rK.get(pK)) && void 0 !== iK ? iK : 0) & ~KK | wK & KK);
                            let AK = 0;
                            for (const aK of rK.values()) AK |= aK;
                            return (0, aK.B)(KK, AK & KK)
                          }
                        }, 8714: (KK, wK, iK) => {
                          function pK(KK) {
                            return {
                              notAfter: KK
                            }
                          }
                          iK.d(wK, {
                            d: () => rK,
                            e: () => QK,
                            i: () => VK,
                            l: () => pK,
                            m: () => aK,
                            o: () => AK,
                            p: () => XK,
                            r: () => WK,
                            s: () => UK
                          });
                          const aK = pK("\\w$."),
                            AK = pK("\\w.,");

                          function XK(KK) {
                            return wK => rK(wK, KK)
                          }

                          function VK(KK) {
                            return wK => !KK.test(wK.input.slice(0, wK.index))
                          }

                          function rK(KK, wK) {
                            return KK.index > 0 && new RegExp(`[${wK}]`).test(KK.input[KK.index - 1])
                          }

                          function QK(KK, wK, iK) {
                            return function(KK) {
                              return void 0 !== KK && "function" !== typeof KK
                            }(iK) ? function(KK, wK, iK) {
                              const pK = wK.flags.replace(/[gy]/g, ""),
                                aK = new RegExp(`[^${iK}](?:${wK.source})`, `${pK}g`),
                                AK = [],
                                XK = iK => {
                                  const pK = iK.index + iK[0].length;
                                  return ("" === iK[0] ? vK(KK, wK, pK) : pK) - 1
                                },
                                VK = new RegExp(`(?:${wK.source})`, `${pK}y`).exec(KK);
                              if (VK) {
                                if (AK.push(VK), !wK.global) return AK;
                                aK.lastIndex = XK(VK)
                              }
                              for (let rK = aK.exec(KK); rK; rK = aK.exec(KK)) {
                                const iK = vK(KK, wK, rK.index) - rK.index;
                                if (rK[0] = rK[0].slice(iK), rK.index += iK, AK.push(rK), !wK.global) break;
                                aK.lastIndex = XK(rK)
                              }
                              return AK
                            }(KK, wK, iK.notAfter) : function(KK, wK, iK) {
                              const pK = new RegExp(wK.source, `${wK.flags.replace(/[gy]/g,"")}g`),
                                aK = [];
                              for (let AK = pK.exec(KK); AK; AK = pK.exec(KK))
                                if (!iK || iK(AK)) {
                                  if (aK.push(AK), !wK.global) break;
                                  "" === AK[0] && (pK.lastIndex = vK(KK, wK, pK.lastIndex))
                                } else pK.lastIndex = vK(KK, wK, AK.index);
                              return aK
                            }(KK, wK, iK)
                          }

                          function WK(KK, wK, iK, pK) {
                            let aK = "",
                              AK = 0;
                            for (const XK of QK(KK, wK, iK)) aK += KK.slice(AK, XK.index) + pK(XK), AK = XK.index + XK[0].length;
                            return aK + KK.slice(AK)
                          }

                          function UK(KK, wK, iK) {
                            const pK = [];
                            let aK = 0;
                            for (const AK of QK(KK, wK, iK)) pK.push(KK.slice(aK, AK.index)), aK = AK.index + AK[0].length;
                            return [...pK, KK.slice(aK)]
                          }

                          function vK(KK, wK, iK) {
                            var pK;
                            return iK + (wK.unicode && (null !== (pK = KK.codePointAt(iK)) && void 0 !== pK ? pK : 0) > 65535 ? 2 : 1)
                          }
                        }, 8681: (KK, wK, iK) => {
                          iK.d(wK, {
                            d: () => pK
                          });
                          const pK = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 8591: KK => {
                          KK.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 8601: KK => {
                          KK.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 8598: KK => {
                          KK.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const KK in modules) Object.freeze(modules[KK]);