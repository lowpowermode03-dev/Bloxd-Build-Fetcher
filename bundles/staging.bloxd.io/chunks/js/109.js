export const id = 109;
export const ids = [109, 122, 133];
export const modules = {
    8012: (ii, ui, Ui) => {
        Ui.r(ui), Ui.d(ui, {
          default: () => Gl
        });
        var ei = Ui(80),
          Ri = Ui(1320),
          Wi = Ui.n(Ri),
          mi = Ui(2017),
          li = Ui(2020),
          Gi = Ui(22),
          Ii = Ui(96),
          vi = Ui(8017),
          Si = Ui(8029),
          Pi = Ui(8034),
          Di = Ui(5711),
          Zi = Ui(1366);
        const Xi = "/textures/docs/icons";

        function Qi(ii) {
          let {
            name: ui,
            isTinted: Ui,
            className: ei,
            style: Ri
          } = ii;
          const mi = `${Xi}/${ui}.png`;
          return Ui ? (0, Zi.jsxs)("span", {
            className: Wi()("DocsPixelIcon", "Tinted", ei),
            "aria-hidden": "true",
            style: Ri,
            children: [(0, Zi.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${mi}")`,
                WebkitMaskImage: `url("${mi}")`
              }
            }), (0, Zi.jsx)("img", {
              src: mi,
              alt: ""
            })]
          }) : (0, Zi.jsx)("img", {
            className: Wi()("DocsPixelIcon", ei),
            src: mi,
            alt: "",
            "aria-hidden": "true",
            style: Ri
          })
        }
        const zi = 1500;

        function Yi() {
          const [ii, ui] = (0, ei.useState)(null);
          (0, ei.useEffect)((() => {
            if (null === ii) return;
            const Ui = setTimeout((() => {
              ui(null)
            }), zi);
            return () => {
              clearTimeout(Ui)
            }
          }), [ii]);
          return [ii, ii => {
            (0, Di.j)(ii).then((() => {
              ui({
                text: ii,
                failed: !1
              })
            }), (Ui => {
              console.error("Could not copy to the clipboard", Ui), ui({
                text: ii,
                failed: !0
              })
            }))
          }]
        }

        function di(ii) {
          let {
            text: ui,
            label: Ui,
            className: ei
          } = ii;
          const [Ri, mi] = Yi(), li = !1 === (null === Ri || void 0 === Ri ? void 0 : Ri.failed);
          return (0, Zi.jsxs)("button", {
            type: "button",
            className: Wi()("DocsCopyButton", ei, {
              Copied: li
            }),
            title: "Copy to clipboard",
            "aria-label": Ui ? void 0 : `Copy ${ui}`,
            onClick: ii => {
              ii.stopPropagation(), mi(ui)
            },
            children: [(0, Zi.jsx)(Qi, {
              name: li ? "check" : "copy"
            }), Ui && (0, Zi.jsx)("span", {
              children: li ? "Copied" : null !== Ri && void 0 !== Ri && Ri.failed ? "Copy failed" : Ui
            })]
          })
        }
        const si = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          Oi = new RegExp(`(?:${si}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function ti(ii, ui) {
          let Ui = "",
            ei = 0;
          for (; ei < ii.length;) {
            var Ri;
            const Wi = null !== (Ri = ii[ei - 1]) && void 0 !== Ri ? Ri : " ",
              mi = !/[\w`#.]/.test(Wi) ? Ti(ii, ei, ui) : 0;
            mi > 0 ? (Ui += `\`${ii.slice(ei,ei+mi)}\``, ei += mi) : (Ui += ii[ei], ei++)
          }
          return Ui
        }

        function Ti(ii, ui, Ui) {
          var ei;
          const Ri = ii.slice(ui),
            Wi = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(Ri);
          if (Wi) return Wi[0].length;
          const mi = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(Ri);
          if (mi) return mi[0].length;
          Oi.lastIndex = 0;
          const li = Oi.exec(Ri);
          if (li) return li[0].length + gi(Ri, li[0].length);
          const Gi = /^!?([A-Za-z_]\w*)/.exec(Ri);
          if (!Gi) return 0;
          const Ii = Gi[1],
            vi = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(Ii);
          let Si = Gi[0].length;
          if ((vi || /^[a-z]/.test(Ii)) && "*" === Ri[Si] && !/\w/.test(null !== (ei = Ri[Si + 1]) && void 0 !== ei ? ei : "")) return Si + 1;
          const Pi = /^<[\w<>, ]*>/.exec(Ri.slice(Si)),
            Di = Si + (Pi && Ui.has(Ii) ? Pi[0].length : 0),
            Zi = gi(Ri, Di);
          if (Zi > 0 && (vi || Ui.has(Ii))) Si = Di + Zi;
          else if (!vi && ! function(ii, ui) {
              return ui.has(ii) && !qi.has(ii) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(ii)
            }(Ii, Ui)) return 0;
          const Xi = /^(?:\.[A-Za-z_]\w*)+/.exec(Ri.slice(Si));
          return Si + (Xi ? Xi[0].length : 0)
        }
        const qi = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function gi(ii, ui) {
          if ("(" !== ii[ui]) return 0;
          let Ui = 0;
          for (let ei = ui; ei < ii.length; ei++)
            if ("(" === ii[ei]) Ui++;
            else if (")" === ii[ei] && (Ui--, 0 === Ui)) return ei - ui + 1;
          return 0
        }

        function ri(ii, ui) {
          const Ui = [];
          let ei = [],
            Ri = [],
            Wi = !1;
          const mi = () => {
              ei.length > 0 && (Ui.push(ti(ei.join(" "), ui)), ei = [])
            },
            li = () => {
              Ri.length > 0 && (Ui.push(Ri.map((ii => `- ${ti(ii,ui)}`)).join("\n")), Ri = []), Wi = !1
            };
          for (const Gi of ii) {
            const ii = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(Gi);
            "" === Gi.trim() ? (mi(), li()) : Gi.startsWith("- ") ? (mi(), Ri.push(Gi.slice(2))) : ii ? (mi(), Ri.push(`**${ii[1]}**: ${ii[2]}`)) : /^\s/.test(Gi) && Ri.length > 0 ? Ri[Ri.length - 1] += ` ${Gi.trim()}` : Wi ? Ri.push(Gi) : /^\w+:$/.test(Gi) && 0 === ei.length ? (li(), ei.push(Gi), mi(), Wi = !0) : (li(), ei.push(Gi))
          }
          return mi(), li(), Ui.join("\n\n")
        }
        vi.b.registerLanguage("javascript", Si.e), vi.b.registerLanguage("typescript", Pi.c), vi.b.registerLanguage("wgsl", (function(ii) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [ii.C_LINE_COMMENT_MODE, ii.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${si}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const ki = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          ji = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          ni = 24;

        function Vi(ii) {
          let {
            code: ui,
            lang: Ui,
            compact: Ri = !1
          } = ii;
          const mi = (0, ei.useMemo)((() => function(ii, ui) {
              const Ui = ki[ui];
              return Ui ? vi.b.highlight(ii, {
                language: Ui
              }).value : ii.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(ui, Ui)), [ui, Ui]),
            li = ui.split("\n").length,
            Gi = !Ri && li > ni + 6,
            [Ii, Si] = (0, ei.useState)(!1),
            Pi = ki[Ui];
          return (0, Zi.jsxs)("div", {
            className: Wi()("DocsCodeBlock", {
              Compact: Ri,
              Collapsed: Gi && !Ii
            }),
            children: [!Ri && (0, Zi.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Zi.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: Pi ? ji[Pi] : "Text"
              }), (0, Zi.jsx)(di, {
                text: ui,
                label: "Copy"
              })]
            }), (0, Zi.jsx)("pre", {
              children: (0, Zi.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: mi
                }
              })
            }), Gi && (0, Zi.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": Ii,
              onClick: () => {
                Si(!Ii)
              },
              children: [(0, Zi.jsx)(Qi, {
                name: Ii ? "chevron-up" : "chevron-down"
              }), Ii ? "Show less" : `Show all ${li} lines`]
            })]
          })
        }
        var Hi = Ui(8068);
        var Ei = Ui(8037);
        const fi = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Ni(ii) {
          const ui = new Map;
          let Ui, ei = [],
            Ri = !1;
          const Wi = () => {
            Ui && ui.set(Ui.name, Ui.lines.join("\n").trimEnd())
          };
          for (const mi of ii.split("\n")) {
            const ii = mi.match(fi);
            Ri || mi.startsWith("/*") ? (Ri || (Wi(), Ui = void 0), ei.push(mi), Ri = !mi.includes("*/")) : ii ? (Wi(), Ui = {
              name: ii[1],
              lines: [...ei, mi]
            }, ei = []) : Ui && (mi.startsWith(" ") || mi.startsWith("\t") || /^[}\])|]/.test(mi)) ? Ui.lines.push(mi) : Ui && "" !== mi.trim() && (Wi(), Ui = void 0)
          }
          return Wi(), ui
        }
        var yi = Ui(8050),
          Ki = Ui(8052),
          ci = Ui(8061);
        const oi = "# Block Textures\n\nThe 1034 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane, Black One Way Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane, Blue One Way Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane, Brown One Way Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane, Cyan One Way Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane, Gray One Way Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane, Green One Way Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane, Light Blue One Way Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane, Light Gray One Way Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane, Lime One Way Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane, Magenta One Way Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane, Orange One Way Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane, Pink One Way Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane, Purple One Way Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane, Red One Way Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane, White One Way Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane, Yellow One Way Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassBlack`               | `one_way_glass_black.png`                     | Black One Way Glass |\n| `bloxdTextureIdOneWayGlassBlue`                | `one_way_glass_blue.png`                      | Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassBrown`               | `one_way_glass_brown.png`                     | Brown One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOneWayGlassCyan`                | `one_way_glass_cyan.png`                      | Cyan One Way Glass |\n| `bloxdTextureIdOneWayGlassGray`                | `one_way_glass_gray.png`                      | Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassGreen`               | `one_way_glass_green.png`                     | Green One Way Glass |\n| `bloxdTextureIdOneWayGlassLightBlue`           | `one_way_glass_light_blue.png`                | Light Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassLightGray`           | `one_way_glass_light_gray.png`                | Light Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassLime`                | `one_way_glass_lime.png`                      | Lime One Way Glass |\n| `bloxdTextureIdOneWayGlassMagenta`             | `one_way_glass_magenta.png`                   | Magenta One Way Glass |\n| `bloxdTextureIdOneWayGlassOrange`              | `one_way_glass_orange.png`                    | Orange One Way Glass |\n| `bloxdTextureIdOneWayGlassPink`                | `one_way_glass_pink.png`                      | Pink One Way Glass |\n| `bloxdTextureIdOneWayGlassPurple`              | `one_way_glass_purple.png`                    | Purple One Way Glass |\n| `bloxdTextureIdOneWayGlassRed`                 | `one_way_glass_red.png`                       | Red One Way Glass |\n| `bloxdTextureIdOneWayGlassWhite`               | `one_way_glass_white.png`                     | White One Way Glass |\n| `bloxdTextureIdOneWayGlassYellow`              | `one_way_glass_yellow.png`                    | Yellow One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          Fi = "bloxdTextureId",
          xi = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let ai = null;

        function Ai() {
          return ai ??= function(ii) {
            var ui, Ui;
            const ei = ii.replace(/\r\n/g, "\n").split("\n"),
              Ri = ei.findIndex((ii => ii.startsWith("|")));
            if (-1 === Ri) throw new Error("BLOCK_TEXTURES.md has no table");
            const Wi = ei.slice(0, Ri),
              mi = null === (ui = /^# (.+)$/.exec(null !== (Ui = Wi[0]) && void 0 !== Ui ? Ui : "")) || void 0 === ui ? void 0 : ui[1];
            if (!mi) throw new Error("BLOCK_TEXTURES.md has no title");
            const li = ei.slice(Ri + 2).filter((ii => ii.startsWith("|"))).map((ii => {
              var ui;
              const Ui = xi.exec(ii);
              if (!Ui) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${ii}`);
              return {
                name: Ui[1],
                file: Ui[2],
                frames: null !== (ui = Ui[3]) && void 0 !== ui ? ui : Ui[4] ? `to ${Ui[4]}` : null,
                blocks: Ui[5]
              }
            }));
            return {
              title: mi,
              intro: Wi.slice(1).join("\n").trim(),
              textures: li
            }
          }(oi), ai
        }

        function Mi() {
          return Ai().textures
        }

        function bi(ii) {
          return `texture-${ii.slice(Fi.length)}`
        }
        const Ji = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function wi(ii) {
          return /^fn\b/.test(ii) ? "fn" : /^struct\b/.test(ii) ? "struct" : "const"
        }
        const Bi = /^fn (bloxd\w+)\(/;

        function Li(ii) {
          return ii.replace(/^\/\/ ?/, "")
        }

        function Ci(ii) {
          const ui = ii.replace(/\r\n/g, "\n").split("\n"),
            Ui = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let ei = [],
            Ri = null,
            Wi = null,
            mi = -2,
            li = 0;
          const Gi = (ii, ui, li, Gi, Ii) => {
            const vi = Ui.declarations.at(-1);
            var Si;
            "fn" !== ii || null !== Ri || 0 !== ei.length || "fn" !== (null === vi || void 0 === vi ? void 0 : vi.kind) || !vi.names.includes(ui) && mi !== Gi - 1 || vi.condition !== Wi ? (Ui.declarations.push({
              kind: ii,
              names: [ui],
              doc: null !== (Si = Ri) && void 0 !== Si ? Si : [],
              notes: ei,
              code: li,
              condition: Wi
            }), ei = []) : (vi.code.push(...mi === Gi - 1 ? [] : [""], ...li), vi.names.includes(ui) || vi.names.push(ui));
            Ri = null, mi = Ii
          };
          for (; li < ui.length;) {
            const ii = ui[li];
            if (ii.startsWith("//")) {
              var Ii;
              const ii = li,
                Wi = [];
              for (; li < ui.length && ui[li].startsWith("//");) Wi.push(Li(ui[li])), li++;
              if (Wi.every((ii => Bi.test(ii)))) {
                Wi.forEach(((ui, Ui) => {
                  Gi("hook", Bi.exec(ui)[1], [ui], ii + Ui, ii + Ui)
                }));
                continue
              }
              const mi = null !== (Ii = ui[li]) && void 0 !== Ii ? Ii : "";
              "" === mi.trim() || mi.startsWith("#") ? 0 === Ui.declarations.length && 0 === ei.length && "" === mi.trim() ? Ui.intro.push(Wi) : ei.push(Wi) : Ri = Wi;
              continue
            }
            if ("" === ii.trim()) {
              li++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(ii)) {
              Wi = ii.trim(), li++;
              continue
            }
            if ("#endif" === ii.trim()) {
              Wi = null, li++;
              continue
            }
            const mi = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(ii);
            if (mi) {
              var vi;
              Ri = mi[2] ? [mi[2]] : null !== (vi = Ri) && void 0 !== vi ? vi : [], Gi("define", mi[1], [`#define ${mi[1]}`], li, li), li++;
              continue
            }
            const Si = Ji.exec(ii);
            if (!Si) throw new Error(`Unexpected line ${li+1} of a kit .wgsl file: ${ii}`);
            const Pi = li,
              Di = [ii],
              Zi = !ii.endsWith("{");
            if (!Zi)
              do {
                if (li++, li >= ui.length) throw new Error(`${Si[1]}, from line ${Pi+1}, never closes`);
                Di.push(ui[li])
              } while ("}" !== ui[li]);
            const Xi = Zi ? [ii.replace(/\s*\{ \.\.\. \}$/, "")] : Di;
            Gi(wi(ii), Si[1], Xi, Pi, li), li++
          }
          return Ui.endNotes = ei, Ui
        }

        function iu(ii) {
          const ui = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ii.doc.map((ii => `// ${ii}`)) : [], ...ii.code];
          return (ii.condition ? [ii.condition, ...ui, "#endif"] : ui).join("\n")
        }

        function uu(ii) {
          var ui, Ui, ei;
          const [Ri, ...Wi] = ii.split(/^(?=## )/m);
          return {
            title: null !== (ui = null === (Ui = /^# (.+)$/m.exec(Ri)) || void 0 === Ui || null === (ei = Ui[1]) || void 0 === ei ? void 0 : ei.trim()) && void 0 !== ui ? ui : "",
            intro: Ri.replace(/^# .+\n/m, "").trim(),
            groups: Wi.map((ii => {
              var ui;
              const Ui = ii.indexOf("\n"),
                ei = ii.slice(3, -1 === Ui ? void 0 : Ui).trim();
              let Ri = -1 === Ui ? "" : ii.slice(Ui + 1);
              const Wi = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(Ri);
              return Wi && (Ri = Ri.slice(Wi[0].length)), {
                heading: ei,
                from: Wi ? null !== (ui = Wi[1]) && void 0 !== ui ? ui : "end" : null,
                prose: Ri.trim()
              }
            }))
          }
        }

        function Uu(ii) {
          var ui;
          const {
            guide: Ui,
            declarations: ei,
            functionNames: Ri
          } = ii, Wi = ii => ii.map((ii => ri(ii, Ri))), mi = new Map;
          let li = -1;
          for (const Pi of Ui.groups) {
            if (null === Pi.from || "end" === Pi.from) continue;
            const ii = ei.findIndex((ii => ii.names.includes(Pi.from)));
            if (-1 === ii) throw new Error(`"${Ui.title}" starts its group "${Pi.heading}" at ${Pi.from}, which it doesn't show`);
            if (ii <= li) throw new Error(`"${Ui.title}"'s group "${Pi.heading}" starts before the group above it`);
            mi.set(Pi.heading, ii), li = ii
          }
          if (ei.length > 0 && (0 === mi.size || 0 !== Math.min(...mi.values()))) throw new Error(`"${Ui.title}" has no group for ${ei[0].names[0]}`);
          const Gi = [...mi.values()].sort(((ii, ui) => ii - ui)),
            Ii = [];
          for (const Pi of Ui.groups) {
            const ui = [`## ${Pi.heading}`];
            var vi;
            if ("end" === Pi.from) ui.push(...Wi(null !== (vi = ii.endNotes) && void 0 !== vi ? vi : []));
            const Ui = mi.get(Pi.heading),
              Ri = [];
            if (void 0 !== Ui) {
              const mi = Gi.find((ii => ii > Ui));
              ei.slice(Ui, mi).forEach(((Ui, ei) => {
                var mi, li;
                0 === ei && ui.push(...Wi(Ui.notes), ...Wi(null !== (mi = null === (li = ii.groupNotes) || void 0 === li ? void 0 : li.call(ii, Ui)) && void 0 !== mi ? mi : []));
                Ri.push(eu(Ui, 0 === ei ? [] : Ui.notes, ii))
              }))
            }
            ui.push(Pi.prose, ...Ri), Ii.push(ui.filter(Boolean).join("\n\n"))
          }
          const Si = [Ui.intro, ...Wi(null !== (ui = ii.intro) && void 0 !== ui ? ui : [])];
          return [`# ${Ui.title}`, Si.filter(Boolean).join("\n\n"), ...Ii].join("\n\n") + "\n"
        }

        function eu(ii, ui, Ui) {
          var ei, Ri;
          const Wi = null !== (ei = null === (Ri = Ui.source) || void 0 === Ri ? void 0 : Ri.call(Ui, ii)) && void 0 !== ei ? ei : iu(ii),
            mi = [ii.doc, ...ui].filter((ii => ii.length > 0)).map((ii => ri(ii, Ui.functionNames)));
          return [`### ${ii.names.join(", ")}`, `\`\`\`wgsl\n${Wi}\n\`\`\``, ...mi].join("\n\n")
        }
        const Ru = new WeakMap;

        function Wu(ii) {
          let ui = Ru.get(ii);
          if (!ui) {
            ui = {
              intro: [],
              cards: []
            };
            for (const Ui of ii.blocks) "heading" === Ui.kind && 3 === Ui.level ? ui.cards.push({
              heading: Ui,
              blocks: []
            }) : ui.cards.length > 0 ? ui.cards[ui.cards.length - 1].blocks.push(Ui) : ui.intro.push(Ui);
            Ru.set(ii, ui)
          }
          return ui
        }

        function mu(ii, ui, Ui) {
          return ii.toLowerCase().includes(Ui) || ui.some((ii => (0, Hi.m)(ii).toLowerCase().includes(Ui)))
        }

        function lu(ii, ui) {
          const {
            cards: Ui
          } = Wu(ii);
          return !ui || ii.heading.text.toLowerCase().includes(ui) ? Ui : Ui.filter((ii => mu(ii.heading.text, ii.blocks, ui)))
        }
        const Gu = "shaders",
          Iu = "shaders";
        let vu = null;

        function Su() {
          return vu ??= {
            api: Ci(yi),
            wgsl: Ci(Ki),
            defaultPack: Ci(ci)
          }, vu
        }

        function Pu() {
          const {
            api: ii,
            wgsl: ui
          } = Su();
          return new Set([...ii.declarations, ...ui.declarations].filter((ii => "fn" === ii.kind || "hook" === ii.kind)).flatMap((ii => ii.names)))
        }
        const Du = {
            define: 0,
            const: 1,
            struct: 2
          },
          Zu = [{
            id: Gu,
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
            build: ii => {
              const {
                api: ui,
                defaultPack: Ui
              } = Su(), [ei, ...Ri] = ui.declarations.filter((ii => "hook" === ii.kind)), Wi = new Map(Ui.declarations.map((ii => [ii.names[0], ii])));
              return Uu({
                guide: uu(ii),
                intro: ei.notes,
                declarations: [{
                  ...ei,
                  notes: []
                }, ...Ri],
                functionNames: Pu(),
                source: ii => {
                  const ui = Wi.get(ii.names[0]);
                  return ui ? iu(ui, !0) : iu(ii)
                },
                groupNotes: ii => {
                  const ui = Wi.get(ii.names[0]);
                  return ui && ui.notes.length > 0 ? [ui.notes[ui.notes.length - 1]] : []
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
            build: ii => {
              const {
                api: ui
              } = Su();
              return Uu({
                guide: uu(ii),
                declarations: ui.declarations.filter((ii => "fn" === ii.kind)),
                intro: ui.intro,
                functionNames: Pu()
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
            build: ii => {
              const {
                api: ui
              } = Su(), Ui = ui.declarations.filter((ii => void 0 !== Du[ii.kind])).sort(((ii, ui) => Du[ii.kind] - Du[ui.kind]));
              return Uu({
                guide: uu(ii),
                declarations: Ui,
                functionNames: Pu()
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
            build: ii => {
              const {
                wgsl: ui
              } = Su();
              return Uu({
                guide: uu(ii),
                declarations: ui.declarations,
                intro: ui.intro,
                endNotes: ui.endNotes,
                functionNames: Pu()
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
                title: ii,
                intro: ui,
                textures: Ui
              } = Ai(), ei = new Map;
              for (const Wi of Ui) {
                var Ri;
                const ii = Wi.name.charAt(Fi.length).toUpperCase();
                ei.set(ii, [...null !== (Ri = ei.get(ii)) && void 0 !== Ri ? Ri : [], Wi])
              }
              return [`# ${ii}`, ui, ...[...ei].map((ii => {
                let [ui, Ui] = ii;
                return [`## ${ui}`, "| Name | File | Blocks |\n|---|---|---|\n" + Ui.map((ii => {
                  const ui = ii.frames ? ` (${ii.frames})` : "";
                  return `| \`${ii.name}\` | \`${ii.file}\`${ui} | ${ii.blocks} |`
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
          Xu = Object.fromEntries(Zu.flatMap((ii => ii.file ? [
            [ii.file, ii.id]
          ] : []))),
          Qu = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function zu(ii) {
          return "methods" === ii || "callbacks" === ii || "settings" === ii
        }
        const Yu = {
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
              setterSnippet: (ii, ui) => `api.setClientOption(playerId, "${ii}", ${ui})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (ii, ui) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${ii}", ${ui})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (ii, ui) => `api.setMobSetting(mobId, "${ii}", ${ui})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (ii, ui) => `api.setVehicleSetting(vehicleId, "${ii}", ${ui})`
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
          du = {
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

        function su(ii) {
          return ii.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function Ou(ii) {
          let ui = !1;
          return ii.split("\n").map((ii => (ii.startsWith("```") && (ui = !ui), !ui && /^#{3,} /.test(ii) ? ii.slice(1) : ii))).join("\n")
        }

        function tu(ii, ui, Ui) {
          const ei = Ui.trimStart(),
            Ri = ei.search(/\n\s*\n/);
          if (-1 === Ri) throw new Error(`The "${ii}" How-To has a ${ui} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: ui,
            note: ei.slice(0, Ri).replace(/\s*\n\s*/g, " ")
          }, ei.slice(Ri).trimStart()]
        }

        function Tu(ii) {
          return "readme" === ii ? "getting-started" : su(ii)
        }
        const qu = "## Glossary of Referenced Types";
        const hu = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...Ei.d.flatMap((ii => {
            const ui = {
              id: ii.id,
              slug: Tu(ii.id),
              section: "codeApi",
              title: ii.title,
              markdown: ii.content,
              ...Yu[ii.id]
            };
            if ("readme" === ii.id) return function(ii) {
              const ui = ii.markdown.indexOf(qu),
                Ui = ii.markdown.indexOf("\n```", ui),
                ei = ii.markdown.indexOf("\n```", Ui + 1);
              if (-1 === ui || -1 === Ui || -1 === ei) throw new Error(`Getting started has no "${qu}" section with a code block`);
              const Ri = ii.markdown.slice(ui + 31, Ui).trim(),
                Wi = [...Ni(ii.markdown.slice(ii.markdown.indexOf("\n", Ui + 1) + 1, ei))].map((ii => {
                  let [ui, Ui] = ii;
                  return `## ${ui}\n\n\`\`\`ts\n${Ui}\n\`\`\`\n`
                })),
                mi = ii.markdown.slice(ii.markdown.indexOf("\n", ei + 1) + 1);
              return [{
                ...ii,
                markdown: `${ii.markdown.slice(0,ui)}${mi}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Ri}\n\n${Wi.join("\n")}`
              }]
            }(ui);
            if ("howTo" === ii.id) {
              const {
                parent: ii,
                guides: Ui
              } = function(ii) {
                const [ui, ...Ui] = ii.markdown.split(/^(?=## )/m), ei = [ui], Ri = [];
                for (const mi of Ui) {
                  var Wi;
                  const ui = mi.indexOf("\n"),
                    Ui = mi.slice(3, ui).trim(),
                    li = mi.slice(ui + 1);
                  if (!li.includes("```")) {
                    ei.push(mi);
                    continue
                  }
                  const {
                    badge: Gi,
                    ...Ii
                  } = null !== (Wi = du[Ui]) && void 0 !== Wi ? Wi : {
                    icon: "lightbulb",
                    summary: `How to use ${Ui.toLowerCase()} in World Code.`
                  }, [vi, Si] = Gi ? tu(Ui, Gi, li) : [void 0, li];
                  Ri.push({
                    section: ii.section,
                    id: `${ii.id}${Ui.split(/[^A-Za-z0-9]+/).map((ii=>ii.charAt(0).toUpperCase()+ii.slice(1))).join("")}`,
                    slug: `${ii.slug}-${su(Ui)}`,
                    title: Ui,
                    layout: "article",
                    sourceAnchor: (0, Hi.s)(Ui),
                    markdown: `# ${Ui}\n\n${Ou(Si)}`,
                    badge: vi,
                    ...Ii
                  })
                }
                return {
                  parent: {
                    ...ii,
                    markdown: ei.join(""),
                    childPageIds: Ri.map((ii => ii.id))
                  },
                  guides: Ri
                }
              }(ui);
              return [ii, ...Ui]
            }
            return [ui]
          })), ... function() {
            const ii = Zu.map((ii => {
              var ui, Ui;
              let {
                id: ei,
                file: Ri,
                path: Wi,
                source: mi,
                build: li,
                ...Gi
              } = ii;
              const Ii = function(ii) {
                  return ii.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((ii, ui, Ui) => {
                    var ei;
                    const Ri = null !== (ei = Xu[ui]) && void 0 !== ei ? ei : Qu[ui];
                    if (!Ri) throw new Error(`A link to ${ui}, which isn't a docs page`);
                    return `](#${Ri}${Ui?`-${Ui}`:""})`
                  }))
                }(null !== mi && void 0 !== mi ? mi : ""),
                vi = function(ii) {
                  return ii.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${Xu["BLOCK_TEXTURES.md"]})`)
                }(li ? li(Ii) : Ii),
                Si = null === (ui = /^# (.+)$/m.exec(vi)) || void 0 === ui || null === (Ui = ui[1]) || void 0 === Ui ? void 0 : Ui.trim();
              if (!Si) throw new Error(`The shader docs page ${ei} has no # title`);
              return {
                id: ei,
                slug: Wi ? `${Iu}/${Wi}` : Iu,
                title: Si,
                markdown: vi,
                section: "shaders",
                ...Gi
              }
            }));
            return ii[0].cardPageIds = ii.slice(1).map((ii => ii.id)), ii
          }()],
          gu = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...hu.filter((ii => void 0 !== ii.sourceAnchor)).map((ii => ii.id))]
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
            pageIds: hu.filter((ii => "shaders" === ii.section)).map((ii => ii.id))
          }];

        function ru(ii) {
          return hu.find((ui => ui.id === ii))
        }
        const ku = new Map;

        function ju(ii) {
          let ui = ku.get(ii.id);
          return ui || (ui = (0, Hi.x)(ii.markdown, "changelog" === ii.layout ? 3 : 2), ku.set(ii.id, ui)), ui
        }

        function nu(ii, ui) {
          return ju(ii).sections.some((ii => ii.heading.anchor === ui || ii.blocks.some((ii => "heading" === ii.kind && ii.anchor === ui))))
        }

        function Vu(ii) {
          const [ui, ...Ui] = ii.replace(/^#/, "").split("-"), ei = hu.find((ii => ii.id === ui));
          if (!ei) return null;
          const Ri = Ui.length > 0 ? (0, Hi.s)(Ui.join("-")) : "";
          for (const mi of null !== (Wi = ei.childPageIds) && void 0 !== Wi ? Wi : []) {
            var Wi;
            const ii = ru(mi);
            if (ii.sourceAnchor === Ri) return {
              page: ii,
              anchor: ""
            };
            if (nu(ii, Ri)) return {
              page: ii,
              anchor: Ri
            }
          }
          return {
            page: ei,
            anchor: Ri
          }
        }
        const Hu = {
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

        function Eu(ii, ui) {
          let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const ei = ui.slug ? `${ii}/${ui.slug}` : ii;
          return Ui ? `${ei}#${Ui}` : ei
        }
        var fu = Ui(8074);
        const Nu = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          yu = new Set(["GameApi", "Console", "_TypeOf"]),
          Ku = 4;

        function cu(ii) {
          let ui = ii.length;
          for (; ui > 0 && "" === ii[ui - 1].trim();) ui--;
          return ii.slice(0, ui)
        }

        function ou(ii) {
          var ui;
          const Ui = cu(ii);
          if (null === (ui = Ui.at(-1)) || void 0 === ui || !ui.trimEnd().endsWith("*/")) return {
            lines: Ui,
            doc: ""
          };
          const ei = Ui.findLastIndex((ii => ii.startsWith("/**")));
          return -1 === ei ? {
            lines: Ui,
            doc: ""
          } : {
            lines: cu(Ui.slice(0, ei)),
            doc: Ui.slice(ei).join("\n")
          }
        }

        function Fu(ii) {
          var ui;
          const Ui = ii.split("\n"),
            ei = Ui.flatMap(((ii, ui) => Nu.test(ii) ? [ui] : []));
          let Ri = ou(Ui.slice(0, null !== (ui = ei[0]) && void 0 !== ui ? ui : Ui.length)).doc;
          return ei.map(((ii, ui) => {
            var Wi;
            const mi = ou(Ui.slice(ii, null !== (Wi = ei[ui + 1]) && void 0 !== Wi ? Wi : Ui.length)),
              li = {
                name: Ui[ii].match(Nu)[1],
                doc: Ri,
                lines: mi.lines
              };
            return Ri = mi.doc, li
          }))
        }

        function xu(ii) {
          var ui;
          const Ui = ii.match(/^readonly \[([\s\S]*)\]$/);
          return Ui ? null !== (ui = Ui[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== ui ? ui : [] : null
        }

        function au(ii) {
          if (!ii.startsWith("{") || !ii.endsWith("}")) return null;
          const ui = {
              keys: [],
              values: []
            },
            Ui = ii => {
              const Ui = ii.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Ui && (ui.keys.push(Ui[1].startsWith('"') ? Ui[1] : `"${Ui[1]}"`), ui.values.push(Ui[2].trim()))
            };
          let ei = 0,
            Ri = "";
          for (const Wi of ii.slice(1, -1)) "{[(".includes(Wi) ? ei++ : "}])".includes(Wi) && ei--, ";" === Wi && 0 === ei ? (Ui(Ri), Ri = "") : Ri += Wi;
          return Ui(Ri), ui
        }

        function Au(ii) {
          return ii.length > Ku ? `\n\t| ${ii.join("\n\t| ")}` : ii.join(" | ")
        }

        function Mu(ii, ui) {
          const Ui = function(ii, ui) {
            return ii.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ii, Ui) => {
              var ei;
              const Ri = null === (ei = ui.get(Ui)) || void 0 === ei ? void 0 : ei.object;
              return Ri ? Au(Ri.values) : ii
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ii, Ui) => {
              var ei, Ri;
              const Wi = null === (ei = ui.get(Ui)) || void 0 === ei || null === (Ri = ei.object) || void 0 === Ri ? void 0 : Ri.values.map(xu);
              return null !== Wi && void 0 !== Wi && Wi.every((ii => null !== ii)) ? Au([...new Set(Wi.flat())]) : ii
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ii, Ui) => {
              var ei;
              const Ri = null === (ei = ui.get(Ui)) || void 0 === ei ? void 0 : ei.members;
              return Ri ? Au(Ri) : ii
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((ii, Ui) => {
              var ei;
              const Ri = null === (ei = ui.get(Ui)) || void 0 === ei ? void 0 : ei.object;
              return Ri ? Au(Ri.keys) : ii
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((ii, Ui) => {
              var ei, Ri;
              return null !== (ei = null === (Ri = ui.get(Ui)) || void 0 === Ri ? void 0 : Ri.text) && void 0 !== ei ? ei : ii
            }))
          }(ii.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), ui);
          return [ii.doc, Ui].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function bu(ii) {
          const ui = Fu(ii),
            Ui = function(ii) {
              const ui = new Map,
                Ui = ii.find((ii => "_TypeOf" === ii.name));
              let ei = null;
              const Ri = () => {
                if (ei) {
                  const ii = ei.lines.join("\n");
                  ui.set(ei.name, {
                    text: ii,
                    members: xu(ii),
                    object: au(ii)
                  })
                }
              };
              for (const Wi of Ui.lines.slice(1, -1)) {
                const ii = Wi.match(/^\t([\w$]+): (.+)$/);
                ii ? (Ri(), ei = {
                  name: ii[1],
                  lines: [ii[2]]
                }) : ei && ei.lines.push(Wi.replace(/^\t/, ""))
              }
              return Ri(), ui
            }(ui),
            ei = new Map;
          for (const Ri of ui) yu.has(Ri.name) || ei.has(Ri.name) || ei.set(Ri.name, Mu(Ri, Ui));
          return ei
        }
        let Ju, wu, Bu;

        function pu() {
          return wu ??= function(ii) {
            const ui = Fu(ii).find((ii => "GameApi" === ii.name)),
              Ui = new Map,
              ei = ui.lines;
            for (let Wi = 0; Wi < ei.length; Wi++) {
              var Ri;
              if (!ei[Wi].trimStart().startsWith("/**")) continue;
              const ii = Wi;
              for (; Wi < ei.length && !ei[Wi].includes("*/");) Wi++;
              const ui = null === (Ri = ei[Wi + 1]) || void 0 === Ri ? void 0 : Ri.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!ui) continue;
              let mi = null;
              const li = [];
              let Gi = "description",
                Ii = !1;
              for (const Ui of ei.slice(ii, Wi + 1).join("\n").split("\n").map((ii => ii.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const ii = Ui.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                ii ? (mi = ii[1].trim(), Gi = "deprecation") : Ui.startsWith("@") ? (Gi = "otherTag", Ii = !0) : "" === Ui.trim() ? Ii || (Gi = "description", li.push(Ui)) : "deprecation" !== Gi || /^[A-Z]/.test(Ui.trim()) ? "otherTag" !== Gi && (Gi = "description", li.push(Ui)) : mi = `${mi} ${Ui.trim()}`.trim()
              }
              Ui.set(ui[1], {
                deprecation: mi,
                description: li.join("\n").trim()
              })
            }
            return Ui
          }(fu.default), wu
        }

        function Lu() {
          if (!Bu) {
            Bu = new Map;
            for (const ii of hu) {
              const ui = (0, Hi.w)(ju(ii)).flatMap((ii => ii.blocks));
              for (const ii of (0, Hi.n)(ui))
                if ("ts" === ii.lang || "typescript" === ii.lang)
                  for (const [ui, Ui] of Ni(ii.code)) Bu.set(ui, Ui)
            }
            for (const [ii, ui] of(Ju ??= bu(fu.default), Ju)) Bu.has(ii) || Bu.set(ii, ui)
          }
          return Bu
        }
        const Cu = {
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
          iU = new Map;

        function uU() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            ui = iU.get(ii);
          if (!ui) {
            ui = new Map;
            const Ui = (ii, Ui) => {
              ui.has(ii) || ui.set(ii, Ui)
            };
            for (const ui of hu)
              if (ui.section === ii)
                for (const ii of ju(ui).sections)
                  if (zu(ui.layout)) Ui(ii.heading.text, {
                    pageId: ui.id,
                    anchor: ii.heading.anchor
                  });
                  else if ("wgsl" === ui.layout)
              for (const ei of Wu(ii).cards)
                for (const ii of ei.heading.text.split(", ")) Ui(ii, {
                  pageId: ui.id,
                  anchor: ei.heading.anchor
                });
            iU.set(ii, ui)
          }
          return ui
        }

        function UU(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const Ui = "shaders" === ui ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            ei = ii.trim().match(Ui);
          return ei ? uU(ui).get(ei[1]) : void 0
        }
        var eU = Ui(1581);
        const RU = (0, ei.createContext)("/docs"),
          WU = (0, ei.createContext)("codeApi"),
          mU = (0, ei.createContext)(null),
          lU = (0, ei.createContext)(!1),
          GU = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function IU(ii) {
          const ui = ii.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return ui ? ui[1] : null
        }

        function vU(ii) {
          let {
            colour: ui
          } = ii;
          return (0, Zi.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: ui
            },
            "aria-hidden": "true"
          })
        }

        function SU(ii) {
          const ui = [];
          let Ui = 0;
          for (const ei of ii.matchAll(GU)) ui.push(ii.slice(Ui, ei.index), (0, Zi.jsx)(vU, {
            colour: ei[0]
          }), ei[0]), Ui = ei.index + ei[0].length;
          return ui.push(ii.slice(Ui)), ui
        }

        function PU(ii) {
          let {
            href: ui,
            children: Ui
          } = ii;
          const Ri = (0, ei.useContext)(RU);
          if (ui.startsWith("#")) {
            const ii = Vu(ui);
            if (ii) return (0, Zi.jsx)(mi.d, {
              to: Eu(Ri, ii.page, ii.anchor),
              children: (0, Zi.jsx)(lU.Provider, {
                value: !0,
                children: Ui
              })
            })
          }
          return (0, Zi.jsx)("a", {
            href: ui,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Zi.jsx)(lU.Provider, {
              value: !0,
              children: Ui
            })
          })
        }

        function DU(ii) {
          let {
            code: ui
          } = ii;
          const Ui = (0, ei.useContext)(RU),
            Ri = (0, ei.useContext)(WU);
          if ((0, ei.useContext)(lU)) return (0, Zi.jsx)("code", {
            className: "DocsInlineCode",
            children: ui
          });
          if ("codeApi" === Ri && Lu().has(ui)) return (0, Zi.jsx)(zU, {
            type: ui
          });
          const Wi = UU(ui, Ri);
          if (Wi) return (0, Zi.jsx)(mi.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Eu(Ui, ru(Wi.pageId), Wi.anchor),
            children: ui
          });
          const li = IU(ui);
          return (0, Zi.jsxs)("code", {
            className: "DocsInlineCode",
            children: [li && (0, Zi.jsx)(vU, {
              colour: li
            }), ui]
          })
        }

        function ZU(ii) {
          let {
            text: ui
          } = ii;
          const Ui = [];
          let Ri = 0;
          for (const ei of ui.matchAll(Hi.i)) {
            ei.index > Ri && Ui.push(...SU(ui.slice(Ri, ei.index)));
            const [, ii, Wi, mi, li, Gi] = ei;
            ii ? Ui.push((0, Zi.jsx)(DU, {
              code: (0, Hi.o)(ii, Wi)
            })) : mi ? Ui.push((0, Zi.jsx)("strong", {
              children: (0, Zi.jsx)(ZU, {
                text: mi
              })
            })) : Ui.push((0, Zi.jsx)(PU, {
              href: Gi,
              children: (0, Zi.jsx)(ZU, {
                text: li
              })
            })), Ri = ei.index + ei[0].length
          }
          return Ri < ui.length && Ui.push(...SU(ui.slice(Ri))), (0, Zi.jsx)(Zi.Fragment, {
            children: Ui.map(((ii, ui) => (0, Zi.jsx)(ei.Fragment, {
              children: ii
            }, ui)))
          })
        }
        const XU = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          QU = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function zU(ii) {
          let {
            type: ui
          } = ii;
          const Ui = Lu(),
            Ri = [];
          for (const ei of ui.trim().matchAll(XU)) {
            const [ii, ui, Wi, mi, li] = ei;
            ui ? Ri.push((0, Zi.jsx)("span", {
              className: "DocsTypeString",
              children: ii
            })) : Wi && Ui.has(Wi) ? Ri.push((0, Zi.jsx)(OU, {
              name: Wi,
              definition: Ui.get(Wi)
            })) : Wi ? Ri.push((0, Zi.jsx)("span", {
              className: QU.has(Wi) ? "DocsTypeKeyword" : "DocsTypeName",
              children: ii
            })) : mi ? Ri.push((0, Zi.jsx)("span", {
              className: "DocsTypeNumber",
              children: ii
            })) : li ? Ri.push(" ") : Ri.push((0, Zi.jsx)("span", {
              className: "DocsTypePunctuation",
              children: ii
            }))
          }
          return (0, Zi.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Ri.map(((ii, ui) => (0, Zi.jsx)(ei.Fragment, {
              children: ii
            }, ui)))
          })
        }
        const YU = 480,
          dU = 6;
        let sU = 0;

        function OU(ii) {
          let {
            name: ui,
            definition: Ui
          } = ii;
          const Ri = (0, ei.useContext)(RU),
            Wi = Cu[ui],
            li = (0, ei.useRef)(null),
            Gi = (0, ei.useRef)(null),
            vi = (0, ei.useRef)(null),
            [Si, Pi] = (0, ei.useState)(!1),
            [Di, Xi] = (0, ei.useState)(null),
            zi = (0, ei.useRef)(),
            Yi = (0, ei.useContext)(mU),
            [di] = (0, ei.useState)((() => "DocsTypePopover-" + sU++)),
            si = () => {
              clearTimeout(zi.current), Pi(!0)
            },
            Oi = () => {
              clearTimeout(zi.current), zi.current = setTimeout((() => {
                Pi(!1)
              }), 120)
            };
          return (0, ei.useEffect)((() => {
            if (!Si) return;
            const ii = ii => {
              if ("Escape" === ii.key) {
                var ui, Ui;
                if (null !== (ui = Gi.current) && void 0 !== ui && ui.contains(document.activeElement)) null === (Ui = li.current) || void 0 === Ui || Ui.focus();
                Pi(!1)
              }
            };
            return document.addEventListener("keydown", ii), () => {
              document.removeEventListener("keydown", ii)
            }
          }), [Si]), (0, ei.useEffect)((() => () => {
            clearTimeout(zi.current)
          }), []), (0, ei.useLayoutEffect)((() => {
            if (!Si || !li.current || !Gi.current) return void Xi(null);
            const ii = li.current.getBoundingClientRect(),
              ui = Gi.current.offsetHeight,
              Ui = Math.min(YU, window.innerWidth - 32),
              ei = Math.min(Math.max(16, ii.left), window.innerWidth - Ui - 16),
              Ri = ii.bottom + dU + ui < window.innerHeight;
            Xi({
              left: ei,
              top: Ri ? ii.bottom + dU : Math.max(16, ii.top - dU - ui)
            })
          }), [Si]), (0, Zi.jsxs)(Zi.Fragment, {
            children: [(0, Zi.jsx)("button", {
              type: "button",
              ref: li,
              className: "DocsTypeLink",
              "aria-expanded": Si,
              "aria-describedby": Si ? di : void 0,
              onMouseEnter: si,
              onMouseLeave: Oi,
              onFocus: si,
              onBlur: Oi,
              onKeyDown: ii => {
                "Tab" === ii.key && !ii.shiftKey && vi.current && (ii.preventDefault(), vi.current.focus())
              },
              onClick: si,
              children: ui
            }), Si && (0, Ii.createPortal)((0, Zi.jsxs)("span", {
              ref: Gi,
              id: di,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Di ? {
                left: Di.left,
                top: Di.top,
                maxWidth: YU
              } : {
                visibility: "hidden"
              },
              onMouseEnter: si,
              onMouseLeave: Oi,
              onFocus: si,
              onBlur: Oi,
              children: [(0, Zi.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Zi.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: ui
                }), Wi && (0, Zi.jsxs)(mi.d, {
                  ref: vi,
                  className: "DocsTypePopoverLink",
                  to: Eu(Ri, ru(Wi)),
                  onClick: () => {
                    Pi(!1)
                  },
                  onKeyDown: ii => {
                    if ("Tab" === ii.key) {
                      var ui;
                      if (ii.preventDefault(), ii.shiftKey || !li.current || ! function(ii, ui) {
                          const Ui = [...document.querySelectorAll(eU.d)],
                            ei = Ui.slice(Ui.indexOf(ii) + 1).find((ii => ii.getClientRects().length > 0 && !(null !== ui && void 0 !== ui && ui.contains(ii))));
                          return null === ei || void 0 === ei || ei.focus(), void 0 !== ei
                        }(li.current, Gi.current)) null === (ui = li.current) || void 0 === ui || ui.focus();
                      ii.shiftKey || Pi(!1)
                    }
                  },
                  children: [ru(Wi).title, (0, Zi.jsx)(Qi, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Zi.jsx)(Vi, {
                lang: "ts",
                code: Ui,
                compact: !0
              })]
            }), null !== Yi && void 0 !== Yi ? Yi : document.body)]
          })
        }

        function tU(ii) {
          let {
            label: ui,
            isTitle: Ui = !1
          } = ii;
          return (0, Zi.jsx)("span", {
            className: Wi()("DocsBadge", {
              Title: Ui
            }),
            children: ui
          })
        }
        var TU = Ui(914),
          qU = Ui(8078),
          hU = Ui(8087),
          gU = Ui(8095);
        const rU = {
          progressBar: {
            fW: 30,
            NW: .075,
            yW: 5,
            KW: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            cW: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            FW: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            xW: !0,
            scale: 3,
            rotation: 15,
            aW: !1
          },
          gravityBar: {
            fW: 30,
            MW: .25,
            bW: 3,
            JW: .8,
            gravity: 1,
            wW: 1.5,
            BW: 8,
            pW: 4,
            KW: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            im: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Um: 5,
            Rm: 1200,
            Wm: .15,
            lm: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var kU = Ui(476),
          jU = Ui(2593);

        function nU(ii) {
          return ii.startsWith("fa-")
        }
        const VU = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          HU = {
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

        function EU(ii) {
          return "string" === typeof ii ? "text" : "entityName" in ii || "translationKey" in ii ? "other" : (0, kU.ac)(ii) ? "progressBar" : (0, kU.$b)(ii) ? "keyBinding" : "icon" in ii ? "icon" : "str" in ii && "string" === typeof ii.str ? "text" : "other"
        }
        const fU = [{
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
          NU = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...fU],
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
                options: jU.l
              },
              isRequired: !0
            }, ...fU],
            other: []
          };

        function yU(ii) {
          return "string" === typeof ii ? {
            str: ii
          } : ii
        }

        function KU(ii, ui) {
          let Ui = yU(ii);
          for (const ei of ui) Ui = Ui && "object" === typeof Ui ? Ui[ei] : void 0;
          return Ui
        }

        function cU(ii, ui, Ui) {
          const ei = (ii, Ri) => {
            var Wi;
            const mi = ui[Ri],
              li = {
                ...ii
              };
            if (Ri === ui.length - 1) return void 0 === Ui ? delete li[mi] : li[mi] = Ui, li;
            const Gi = ei(null !== (Wi = ii[mi]) && void 0 !== Wi ? Wi : {}, Ri + 1);
            return 0 === Object.keys(Gi).length ? delete li[mi] : li[mi] = Gi, li
          };
          return function(ii) {
            const ui = Object.keys(ii);
            return "string" === typeof ii.str && 1 === ui.length ? ii.str : ii
          }(ei(yU(ii), 0))
        }

        function oU(ii, ui) {
          const Ui = EU(ii),
            ei = NU[Ui].find((ii => ii.path.join(".") === ui.join("."))),
            Ri = null !== ei && void 0 !== ei && ei.isRequired && "other" !== Ui ? KU(HU[Ui], ui) : void 0;
          return cU(ii, ui, Ri)
        }

        function FU(ii) {
          switch (EU(ii)) {
            case "text":
              return String(KU(ii, ["str"]));
            case "icon":
              return String(KU(ii, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(KU(ii,["progress"])))}%`;
            case "keyBinding":
              return String(KU(ii, ["action"]));
            case "other":
              return JSON.stringify(ii)
          }
        }
        const xU = /^[A-Za-z_$][\w$]*$/;

        function aU(ii) {
          if (Array.isArray(ii)) return `[${ii.map(aU).join(", ")}]`;
          if (ii && "object" === typeof ii) {
            const ui = Object.entries(ii).map((ii => {
              let [ui, Ui] = ii;
              return `${xU.test(ui)?ui:JSON.stringify(ui)}: ${aU(Ui)}`
            }));
            return 0 === ui.length ? "{}" : `{ ${ui.join(", ")} }`
          }
          return JSON.stringify(ii)
        }

        function AU(ii) {
          const ui = ii.map(aU),
            Ui = `[${ui.join(", ")}]`;
          return Ui.length <= 60 ? Ui : `[\n${ui.map((ii=>`    ${ii},`)).join("\n")}\n]`
        }
        const MU = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function bU(ii) {
          let ui = "";
          for (let Ri = 0; Ri < ii.length; Ri++) {
            const Wi = ii[Ri];
            if ("\\" === Wi) {
              var Ui;
              const ei = null !== (Ui = ii[Ri + 1]) && void 0 !== Ui ? Ui : "";
              ui += "'" === ei ? "'" : Wi + ei, Ri++
            } else if ('"' === Wi) ui += '\\"';
            else {
              var ei;
              ui += null !== (ei = MU[Wi]) && void 0 !== ei ? ei : Wi
            }
          }
          return `"${ui}"`
        }

        function JU(ii) {
          if ("string" === typeof ii) return !0;
          if (!ii || "object" !== typeof ii || Array.isArray(ii)) return !1;
          const ui = ii;
          return "ProgressBar" === ui.type ? "number" === typeof ui.progress : "StyledKeyBinding" === ui.type ? jU.l.includes(ui.action) : "string" === typeof ui.icon || "string" === typeof ui.str || "string" === typeof ui.entityName || "string" === typeof ui.translationKey
        }

        function wU(ii) {
          let ui;
          try {
            ui = function(ii) {
              let ui = "",
                Ui = "",
                ei = 0;
              const Ri = () => {
                ui += Ui.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Ui = ""
              };
              for (; ei < ii.length;) {
                const Wi = ii.slice(ei).search(/["'`]|\/\//);
                if (-1 === Wi) {
                  Ui += ii.slice(ei);
                  break
                }
                Ui += ii.slice(ei, ei + Wi);
                const mi = ei + Wi,
                  li = ii[mi];
                if ("/" === li) {
                  const ui = ii.indexOf("\n", mi);
                  ei = -1 === ui ? ii.length : ui;
                  continue
                }
                if (Ri(), "`" === li) throw new Error("Use quotes rather than template strings.");
                let Gi = mi + 1;
                for (; Gi < ii.length && ii[Gi] !== li;) Gi += "\\" === ii[Gi] ? 2 : 1;
                if (Gi >= ii.length) throw new Error("A string is missing its closing quote.");
                const Ii = ii.slice(mi + 1, Gi);
                ui += bU(Ii), ei = Gi + 1
              }
              return Ri(), JSON.parse(ui)
            }(ii.trim())
          } catch (ei) {
            return {
              parts: null,
              error: ei instanceof SyntaxError ? "This isn't a valid array yet." : ei.message
            }
          }
          if (!Array.isArray(ui)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Ui = ui.findIndex((ii => !JU(ii)));
          return -1 !== Ui ? {
            parts: null,
            error: `Part ${Ui+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: ui,
            error: null
          }
        }
        const BU = 1 / TU.e.clientTicksPerSecond,
          pU = 700,
          LU = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          CU = {
            progressBar: rU.progressBar.cW,
            timedClick: rU.timedClick.icon,
            gravityBar: rU.gravityBar.icon,
            precisionBar: rU.precisionBar.icon,
            rhythmClick: rU.rhythmClick.icon
          };

        function ie(ii) {
          let {
            type: ui
          } = ii;
          const [Ui, Ri] = (0, ei.useState)("ready"), [mi, li] = (0, ei.useState)(1), [Gi, Ii] = (0, ei.useState)(!0), vi = (0, ei.useRef)(null), Si = (0, ei.useRef)(null), Pi = (0, ei.useRef)(null), Di = (0, ei.useRef)(new Set), Xi = (0, ei.useRef)(!1), zi = CU[ui], Yi = (0, ei.useMemo)((() => ({
            getState: () => {
              var ii, ui;
              return null !== (ii = null === (ui = Pi.current) || void 0 === ui ? void 0 : ui.getState()) && void 0 !== ii ? ii : LU
            },
            onFrame: ii => (Di.current.add(ii), () => {
              Di.current.delete(ii)
            })
          })), []);
          (0, ei.useEffect)((() => {
            const ii = vi.current,
              ui = Si.current;
            if (!ii || !ui) return;
            const Ui = new ResizeObserver((() => {
              li(ii.clientWidth / Math.max(1, ui.offsetWidth))
            }));
            return Ui.observe(ii), () => {
              Ui.disconnect()
            }
          }), []), (0, ei.useEffect)((() => {
            var ii;
            if ("playing" !== Ui) return;
            let ei = !1;
            const Wi = new gU.g[ui](rU[ui], (ii => {
              ei = !0, Ii(!1), Ri(ii ? "succeeded" : "failed")
            }), (() => {}));
            Pi.current = Wi;
            let mi = 0,
              li = performance.now(),
              Gi = requestAnimationFrame((function ii(ui) {
                for (mi += Math.min(.25, (ui - li) / 1e3), li = ui; mi >= BU && !ei;) mi -= BU, Wi.handleTick(BU);
                for (const Ui of Di.current) Ui();
                ei || (Gi = requestAnimationFrame(ii))
              }));
            return null === (ii = vi.current) || void 0 === ii || ii.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Gi), Wi.tearDown(), Pi.current = null, Xi.current = !1
            }
          }), [Ui, ui]), (0, ei.useEffect)((() => {
            if (Gi) return;
            const ii = setTimeout((() => {
              Ii(!0)
            }), pU);
            return () => {
              clearTimeout(ii)
            }
          }), [Gi]);
          const di = ii => {
            var ui;
            "playing" === Ui && Xi.current !== ii && (Xi.current = ii, null === (ui = Pi.current) || void 0 === ui || ui.handleMouseInput(ii))
          };
          return (0, Zi.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Zi.jsxs)("div", {
              ref: vi,
              className: Wi()("DocsQteStage", {
                Playing: "playing" === Ui
              }),
              tabIndex: "playing" === Ui ? 0 : -1,
              role: "playing" === Ui ? "button" : void 0,
              "aria-label": "playing" === Ui ? `${ui} quick time event: click or press Space` : void 0,
              onPointerDown: ii => {
                0 === ii.button && di(!0)
              },
              onPointerUp: () => {
                di(!1)
              },
              onPointerLeave: () => {
                di(!1)
              },
              onPointerCancel: () => {
                di(!1)
              },
              onKeyDown: ii => {
                "playing" !== Ui || " " !== ii.key && "Enter" !== ii.key || (ii.preventDefault(), di(!0))
              },
              onKeyUp: ii => {
                "playing" !== Ui || " " !== ii.key && "Enter" !== ii.key || di(!1)
              },
              children: [(0, Zi.jsx)("div", {
                ref: Si,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${mi})`
                },
                children: "playing" === Ui && (0, Zi.jsx)(hU.b.Provider, {
                  value: Yi,
                  children: (0, Zi.jsx)(qU.d, {
                    qte: {
                      type: ui,
                      parameters: rU[ui]
                    }
                  })
                })
              }), "playing" !== Ui && (0, Zi.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Ui && (0, Zi.jsxs)("div", {
                  className: Wi()("DocsQteResult", "succeeded" === Ui ? "Succeeded" : "Failed"),
                  children: [(0, Zi.jsx)(Qi, {
                    name: "succeeded" === Ui ? "check" : "cross",
                    isTinted: !0
                  }), (0, Zi.jsx)("span", {
                    children: "succeeded" === Ui ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Zi.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Gi,
                  onClick: () => {
                    Ri("playing")
                  },
                  children: [(0, Zi.jsx)(Qi, {
                    name: "ready" === Ui ? "play" : "replay"
                  }), (0, Zi.jsx)("span", {
                    children: "ready" === Ui ? `Try ${ui}` : "Play again"
                  })]
                })]
              })]
            }), zi && !nU(zi) && (0, Zi.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Zi.jsx)("code", {
                children: zi
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function ue(ii) {
          let {
            level: ui,
            text: Ui,
            anchor: ei,
            className: Ri
          } = ii;
          const mi = `h${Math.min(ui,6)}`;
          return (0, Zi.jsxs)(mi, {
                id: ei,
                className: Wi()("DocsHeading", Ri),
                children: [(0, Zi.jsx)(ZU, {
                      text: Ui
                    }), (0, Zi.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${ei}`,
                        "aria-label": `Link to ${Ui.replace(/`/g,"")}`,children:"#"})]})}function Ue(ii){let{items:ui,ordered:Ui}=ii;const ei=Ui?"ol":"ul";return(0,Zi.jsx)(ei,{className:"DocsList",children:ui.map(((ii,ui)=>(0,Zi.jsxs)("li",{children:[(0,Zi.jsx)(ZU,{text:ii.text}),ii.children.length>0&&(0,Zi.jsx)(Ue,{items:ii.children,ordered:Ui})]},ui)))})}function ee(ii){const ui=ii[0],Ui="paragraph"===(null===ui||void 0===ui?void 0:ui.kind)?ui.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Ui)?"warning":/^\*\*(tip|prefer)/.test(Ui)?"tip":"note"}function Re(ii){let{block:ui}=ii;switch(ui.kind){case"heading":return(0,Zi.jsx)(ue,{level:ui.level,text:ui.text,anchor:ui.anchor});case"paragraph":return(0,Zi.jsx)("p",{children:(0,Zi.jsx)(ZU,{text:ui.text})});case"code":{const ii="ts"===ui.lang?function(ii){const ui=ii.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return ui&&Object.hasOwn(rU,ui[1])?ui[1]:null}(ui.code):null;return(0,Zi.jsxs)(Zi.Fragment,{children:[(0,Zi.jsx)(Vi,{code:ui.code,lang:ui.lang}),ii&&(0,Zi.jsx)(ie,{type:ii})]})}case"table":return(0,Zi.jsx)("div",{className:"DocsTableScroll",children:(0,Zi.jsxs)("table",{className:"DocsTable",children:[(0,Zi.jsx)("thead",{children:(0,Zi.jsx)("tr",{children:ui.header.map(((ii,ui)=>(0,Zi.jsx)("th",{children:(0,Zi.jsx)(ZU,{text:ii})},ui)))})}),(0,Zi.jsx)("tbody",{children:ui.rows.map(((ii,ui)=>(0,Zi.jsx)("tr",{children:ii.map(((ii,ui)=>(0,Zi.jsx)("td",{children:(0,Zi.jsx)(ZU,{text:ii})},ui)))},ui)))})]})});case"list":return(0,Zi.jsx)(Ue,{items:ui.items,ordered:ui.ordered});case"quote":return(0,Zi.jsx)("aside",{className:Wi()("DocsCallout",ee(ui.blocks)),children:(0,Zi.jsx)(We,{blocks:ui.blocks})});case"image":return(0,Zi.jsx)("img",{className:"DocsImage",src:ui.src,alt:ui.alt,loading:"lazy"});case"rule":return(0,Zi.jsx)("hr",{className:"DocsRule"})}}function We(ii){let{blocks:ui}=ii;return(0,Zi.jsx)(Zi.Fragment,{children:ui.map(((ii,ui)=>(0,Zi.jsx)(Re,{block:ii},ui)))})}var me=Ui(8040),le=Ui(8042);function Ge(ii){return"blocks"===ii||"items"===ii}const Ie=new Map;function ve(ii){let ui=Ie.get(ii);return ui||(ui=function(ii){const ui={entries:[],legend:[],notes:[],examples:[]};let Ui=!1;for(const Wi of ii.split(/\r?\n/).slice(1)){if(Wi.startsWith("#")){const ii=Wi.replace(/^# ?/,""),ei=ii.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);ei?ui.legend.push({code:ei[1],meaning:ei[2],usage:ei[3].trim()}):/^Examples:/.test(ii.trim())?Ui=!0:Ui&&ii.trim()?ui.examples.push(ii.trim()):ii.trim()&&!/^\s/.test(ii)&&ui.notes.push(ii.trim());continue}const ii=Wi.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var ei,Ri;ii&&ui.entries.push({name:ii[1],variants:null!==(ei=null===(Ri=ii[2])||void 0===Ri?void 0:Ri.split(","))&&void 0!==ei?ei:[]})}return ui}("blocks"===ii?me:le),Ie.set(ii,ui)),ui}function Se(ii){let{className:ui,value:Ui,placeholder:ei,label:Ri,onChange:Wi,count:mi,children:li}=ii;return(0,Zi.jsxs)("div",{className:ui,children:[(0,Zi.jsx)(Qi,{name:"magnifying-glass"}),(0,Zi.jsx)("input",{type:"search",value:Ui,placeholder:ei,"aria-label":Ri,onChange:ii=>{Wi(ii.target.value)}}),li,mi&&(0,Zi.jsxs)("span",{className:"DocsFilterCount",children:[mi.visible," of ",mi.total]})]})}var Pe=Ui(1845);function De(ii){const ui=ii.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return ui?ui[2]:null}function Ze(ii){return"paragraph"===ii.kind&&""===ii.text.trim()}function Xe(ii){const ui={name:ii.heading.text,description:[],params:[],returns:null};let Ui="description";for(const Ri of ii.blocks)if(!Ze(Ri))if("heading"===Ri.kind&&/^Parameters:?$/.test(Ri.text))Ui="params";else if("heading"===Ri.kind&&/^Returns:?$/.test(Ri.text))Ui="returns",ui.returns={type:"",description:[]};else if("params"!==Ui||"table"!==Ri.kind){if("returns"===Ui&&"paragraph"===Ri.kind&&""===ui.returns.type){const ii=De(Ri.text);if(null!==ii){ui.returns.type=ii.replaceAll("\\|","|");continue}}"returns"===Ui?ui.returns.description.push(Ri):ui.description.push(Ri)}else for(const[ii,Ui,Wi]of Ri.rows){var ei;ui.params.push({name:ii,type:null!==(ei=De(Ui))&&void 0!==ei?ei:Ui,description:null!==Wi&&void 0!==Wi?Wi:""})}return ui}const Qe=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function ze(ii){return ii.filter((ii=>!Ze(ii)))}const Ye=/^[\w][\w .'&!:()-]*$/,de=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function se(ii){var ui;if("code"===ii.kind&&"text"===ii.lang){const ui=ii.code.split("\n").map((ii=>ii.trim())).filter(Boolean);return ui.length>0&&ui.every((ii=>Ye.test(ii)))?ui.map((ii=>({name:ii}))):null}return"paragraph"===ii.kind&&de.test(ii.text.trim())?[...ii.text.matchAll(/`([ ^ `]+)` / g)].flatMap((ii => ii[1].split(/,\s*/).map((ii => ({
                              name: ii.trim()
                            }))))): "table" === ii.kind && null !== (ui = ii.header[0]) && void 0 !== ui && ui.startsWith("Song") ? ii.rows.map((ii => {
                              let [ui, Ui] = ii;
                              return {
                                name: ui.replace(/`/g, ""),
                                caption: Ui
                              }
                            })) : null
                          }

                          function Oe(ii) {
                            const ui = [];
                            for (const Ui of ii) {
                              const ii = se(Ui),
                                ei = ui.at(-1),
                                Ri = "table" === Ui.kind;
                              ii ? "names" === (null === ei || void 0 === ei ? void 0 : ei.kind) && ei.isSongs === Ri ? ei.names.push(...ii) : ui.push({
                                kind: "names",
                                names: ii,
                                isSongs: Ri
                              }) : ui.push({
                                kind: "block",
                                block: Ui
                              })
                            }
                            return ui
                          }
                          const te = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Te(ii, ui) {
                            return `${te[ii]}-${(0,Hi.s)(ui)}`
                          }
                          const qe = new WeakMap;

                          function he(ii, ui, Ui) {
                            let ei = qe.get(ui);
                            if (!ei) {
                              ei = new Map;
                              const Ui = new Set;
                              for (const Ri of (0, Hi.w)(ui)) {
                                const ui = Oe(ze(Ri.blocks)).map((ui => {
                                  if ("block" === ui.kind) return ui;
                                  return {
                                    kind: "names",
                                    names: ui.names.map((ui => {
                                      var ei, Wi;
                                      const mi = Te(ii, ui.name);
                                      let li = mi;
                                      for (let ii = 2; Ui.has(li); ii++) li = `${mi}-${ii}`;
                                      return Ui.add(li), {
                                        ...ui,
                                        anchor: li,
                                        heading: null !== (ei = null === (Wi = Ri.heading) || void 0 === Wi ? void 0 : Wi.text) && void 0 !== ei ? ei : ""
                                      }
                                    })),
                                    isSongs: ui.isSongs
                                  }
                                }));
                                ei.set(Ri.blocks, ui)
                              }
                              qe.set(ui, ei)
                            }
                            const Ri = ei.get(Ui);
                            if (!Ri) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Ri
                          }
                          const ge = "/textures/docs/skinPreviews",
                            re = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var ke = Ui(3964),
                            je = Ui(3983);

                          function ne(ii) {
                            return Object.hasOwn(ke.i, ii) ? ke.i[ii] : null
                          }
                          const Ve = {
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
                            blendMode: je.d.Standard
                          };

                          function He(ii, ui, Ui) {
                            return ui + (Ui - ui) * ii()
                          }

                          function Ee(ii, ui, Ui) {
                            return ii + (ui - ii) * Ui
                          }

                          function fe(ii) {
                            return ii.length > 0 && "timeFraction" in ii[0]
                          }

                          function Ne(ii, ui) {
                            if (0 === ii.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!fe(ii.colorGradients)) {
                              const Ui = ii.colorGradients,
                                {
                                  color: ei
                                } = Ui[Math.floor(ui() * Ui.length) % Ui.length];
                              return [{
                                at: 0,
                                colour: [ei[0] / 255, ei[1] / 255, ei[2] / 255, 1]
                              }]
                            }
                            return [...ii.colorGradients].sort(((ii, ui) => ii.timeFraction - ui.timeFraction)).map((ii => {
                              var Ui, ei, Ri;
                              const Wi = ii.minColor,
                                mi = null !== (Ui = ii.maxColor) && void 0 !== Ui ? Ui : Wi,
                                li = ui(),
                                Gi = [Ee(Wi[0], mi[0], li) / 255, Ee(Wi[1], mi[1], li) / 255, Ee(Wi[2], mi[2], li) / 255, Ee(null !== (ei = Wi[3]) && void 0 !== ei ? ei : 1, null !== (Ri = mi[3]) && void 0 !== Ri ? Ri : 1, li)];
                              return {
                                at: ii.timeFraction,
                                colour: Gi
                              }
                            }))
                          }

                          function ye(ii, ui, Ui, ei) {
                            const Ri = He(ei, ii.minEmitPower, ii.maxEmitPower),
                              Wi = ui => He(ei, Math.min(ii.dir1[ui], ii.dir2[ui]), Math.max(ii.dir1[ui], ii.dir2[ui])) * Ri,
                              mi = [...ii.velocityGradients].sort(((ii, ui) => ii.timeFraction - ui.timeFraction)).map((ii => ({
                                at: ii.timeFraction,
                                factor: He(ei, ii.factor, ii.factor2)
                              })));
                            return {
                              pos: [He(ei, ui[0], Ui[0]), He(ei, ui[1], Ui[1]), He(ei, ui[2], Ui[2])],
                              dir: [Wi(0), Wi(1), Wi(2)],
                              age: 0,
                              life: He(ei, ii.minLifeTime, ii.maxLifeTime),
                              size: He(ei, ii.minSize, ii.maxSize),
                              colours: Ne(ii, ei),
                              velocityFactors: mi
                            }
                          }

                          function Ke(ii, ui, Ui, ei) {
                            if (ui < ii[0].at) return Ui(Math.min(1, ii.length - 1));
                            for (let Ri = 0; Ri < ii.length - 1; Ri++)
                              if (ui <= ii[Ri + 1].at) {
                                const Wi = ii[Ri + 1].at - ii[Ri].at;
                                return ei(Ui(Ri), Ui(Ri + 1), Wi > 0 ? (ui - ii[Ri].at) / Wi : 1)
                              } return Ui(ii.length - 1)
                          }

                          function ce(ii) {
                            return Ke(ii.colours, ii.age / ii.life, (ui => ii.colours[ui].colour), ((ii, ui, Ui) => [Ee(ii[0], ui[0], Ui), Ee(ii[1], ui[1], Ui), Ee(ii[2], ui[2], Ui), Ee(ii[3], ui[3], Ui)]))
                          }

                          function oe(ii, ui, Ui) {
                            if (ii.age += Ui, ii.age >= ii.life) return !1;
                            const ei = function(ii) {
                              return 0 === ii.velocityFactors.length ? 1 : Ke(ii.velocityFactors, ii.age / ii.life, (ui => ii.velocityFactors[ui].factor), Ee)
                            }(ii) * Ui;
                            for (let Wi = 0; Wi < 3; Wi++) {
                              var Ri;
                              ii.pos[Wi] += ii.dir[Wi] * ei, ii.dir[Wi] += (null !== (Ri = ui[Wi]) && void 0 !== Ri ? Ri : 0) * Ui
                            }
                            return !0
                          }

                          function Fe(ii) {
                            return String(Math.round(1e6 * ii) / 1e6)
                          }

                          function xe(ii) {
                            return `[${ii.map(Fe).join(", ")}]`
                          }

                          function ae(ii, ui) {
                            const Ui = `${ui}    `;
                            return `[\n${(fe(ii)?ii.map((ii=>{const ui=[`${Ui}    timeFraction: ${Fe(ii.timeFraction)},`,`${Ui}    minColor: ${xe(ii.minColor)},`];return ii.maxColor&&ui.push(`${Ui}    maxColor: ${xe(ii.maxColor)},`),`${Ui}{\n${ui.join("\n")}\n${Ui}},`})):ii.map((ii=>`
                            $ {
                              Ui
                            } {
                              color: $ {
                                xe(ii.color)
                              }
                            }, `))).join("\n")}\n${ui}]`
                          }
                          const Ae = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Me = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const be = .6;

                          function Je(ii, ui) {
                            return `${ui?"song":"sound"}:${ii}`
                          }
                          let we = {
                              track: null,
                              volume: be
                            },
                            Be = null,
                            pe = 0,
                            Le = 0;
                          const Ce = new Set;

                          function iR(ii) {
                            we = {
                              ...we,
                              ...ii
                            }, Ce.forEach((ii => {
                              ii()
                            }))
                          }

                          function uR(ii) {
                            we.track && iR({
                              track: {
                                ...we.track,
                                ...ii
                              }
                            })
                          }

                          function UR(ii) {
                            const [ui, Ui] = (0, ei.useState)((() => ii(we))), Ri = (0, ei.useRef)(ii);
                            return Ri.current = ii, (0, ei.useEffect)((() => {
                              const ii = () => {
                                Ui((() => Ri.current(we)))
                              };
                              return Ce.add(ii), ii(), () => {
                                Ce.delete(ii)
                              }
                            }), []), ui
                          }

                          function eR() {
                            pe++;
                            const ii = Be;
                            Be = null, null === ii || void 0 === ii || ii.stop()
                          }

                          function RR(ii, ui) {
                            let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            eR();
                            const Ri = pe,
                              {
                                track: Wi
                              } = we,
                              mi = Wi && Wi.name === ii && Wi.isSong === ui ? Wi.duration : 0;
                            Le = ei, iR({
                              track: {
                                name: ii,
                                isSong: ui,
                                status: "loading",
                                duration: mi
                              }
                            }), Promise.all([Ui.e(262), Ui.e(334)]).then((() => Ui(42961))).then((Ui => {
                              let {
                                playDocsSound: Wi
                              } = Ui;
                              Ri === pe && (Be = Wi(ii, ui, we.volume, ei, {
                                onPlay: ii => {
                                  Ri === pe && uR({
                                    status: "playing",
                                    duration: ii
                                  })
                                },
                                onEnd: ii => {
                                  var ui, Ui;
                                  Ri === pe && (Be = null, ii ? iR({
                                    track: null
                                  }) : (Le = null !== (ui = null === (Ui = we.track) || void 0 === Ui ? void 0 : Ui.duration) && void 0 !== ui ? ui : 0, uR({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((ui => {
                              console.error(`Could not play docs sound ${ii}`, ui), Ri === pe && iR({
                                track: null
                              })
                            }))
                          }

                          function WR() {
                            const {
                              track: ii
                            } = we;
                            if (!ii) return;
                            if ("playing" === ii.status && Be) return Le = Be.bY(), Be.pause(), void uR({
                              status: "paused"
                            });
                            if ("loading" === ii.status) return eR(), void uR({
                              status: "paused"
                            });
                            if (Be) return void Be.resume();
                            const ui = ii.duration > 0 && Le >= ii.duration - .05;
                            RR(ii.name, ii.isSong, ui ? 0 : Le)
                          }

                          function mR() {
                            var ii;
                            return Be && "playing" === (null === (ii = we.track) || void 0 === ii ? void 0 : ii.status) ? Be.bY() : Le
                          }

                          function lR(ii) {
                            var ui;
                            null === (ui = Be) || void 0 === ui || ui.setVolume(ii), iR({
                              volume: ii
                            })
                          }

                          function GR() {
                            eR(), Le = 0, iR({
                              track: null
                            })
                          }
                          var IR = Ui(8144);
                          const vR = (0, ei.createContext)(null),
                            SR = 24,
                            PR = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function DR(ii, ui) {
                            const Ui = "skins" === ii ? function(ii, ui) {
                              const Ui = re.find((ui => ii.startsWith(ui.heading)));
                              return Ui ? function(ii, ui) {
                                return `${ii}-${ui}`
                              }(Ui.prefix, ui) : null
                            }(ui.heading, ui.name) : null;
                            return null === Ui ? null : `${ge}/${Ui}.webp`
                          }

                          function ZR(ii) {
                            let {
                              kind: ui,
                              entry: Ui,
                              assets: Ri,
                              renderedUrl: mi
                            } = ii;
                            const {
                              name: li
                            } = Ui, [Gi, Ii] = (0, ei.useState)(!1);
                            if ("icons" === ui && nU(li)) return (0, Zi.jsx)(Pe.e, {
                              className: "DocsTileIcon",
                              name: li
                            });
                            let vi = null;
                            var Si;
                            if ("icons" === ui) vi = null !== (Si = null === Ri || void 0 === Ri ? void 0 : Ri.getIngameIconUrl(li)) && void 0 !== Si ? Si : null;
                            else if ("particles" === ui) {
                              var Pi, Di, Xi;
                              vi = null !== (Pi = null === Ri || void 0 === Ri ? void 0 : Ri.getParticleTextureUrl(null !== (Di = null === (Xi = ne(li)) || void 0 === Xi ? void 0 : Xi.texture) && void 0 !== Di ? Di : li)) && void 0 !== Pi ? Pi : null
                            } else "skins" === ui && (vi = null !== mi && void 0 !== mi ? mi : PR.test(li) ? `/textures/charSkins/previews/${li}_preview.png` : null);
                            return !vi || Gi ? (0, Zi.jsx)(Qi, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === ui ? "person" : "image"
                            }) : (0, Zi.jsx)("img", {
                              className: Wi()("DocsTileImage", {
                                Pixelated: "skins" !== ui
                              }),
                              src: vi,
                              srcSet: vi === mi ? `${vi} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${vi}`), Ii(!0)
                              }
                            })
                          }

                          function XR(ii) {
                            let {
                              entry: ui,
                              isSong: Ui
                            } = ii;
                            const ei = UR((ii => {
                                let {
                                  track: ei
                                } = ii;
                                return (null === ei || void 0 === ei ? void 0 : ei.name) === ui.name && ei.isSong === Ui ? ei.status : null
                              })),
                              Ri = null !== ei && "paused" !== ei;
                            return (0, Zi.jsxs)("button", {
                              type: "button",
                              id: ui.anchor,
                              className: Wi()("DocsSoundTile", {
                                Playing: Ri
                              }),
                              "data-docs-track": Je(ui.name, Ui),
                              "aria-label": Ri ? `Pause ${ui.name}` : `Play ${ui.name}`,
                              onClick: () => {
                                null !== ei ? WR() : RR(ui.name, Ui)
                              },
                              children: [(0, Zi.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Zi.jsx)(Qi, {
                                  name: Ri ? "pause" : "play"
                                })
                              }), (0, Zi.jsx)("code", {
                                className: "DocsSoundName",
                                children: ui.name
                              }), ui.caption && (0, Zi.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: ui.caption
                              })]
                            })
                          }

                          function QR(ii) {
                            let {
                              kind: ui,
                              names: Ui,
                              isSongs: Ri
                            } = ii;
                            const mi = (0, IR.d)(),
                              [li, Gi] = Yi(),
                              Ii = !1 === (null === li || void 0 === li ? void 0 : li.failed) ? li.text : null,
                              vi = (0, ei.useContext)(vR),
                              [Si, Pi] = (0, ei.useState)(""),
                              Di = Si.trim().toLowerCase(),
                              Xi = Di ? Ui.filter((ii => ii.name.toLowerCase().includes(Di))) : Ui;
                            return (0, Zi.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Ui.length > SR && (0, Zi.jsx)(Se, {
                                className: "DocsGalleryFilter",
                                value: Si,
                                placeholder: `Filter ${Ui.length} names\u2026`,
                                label: "Filter names",
                                onChange: Pi,
                                count: Di ? {
                                  visible: Xi.length,
                                  total: Ui.length
                                } : null
                              }), (0, Zi.jsx)("div", {
                                className: Wi()("DocsGalleryGrid", `Kind-${ui}`, {
                                  Songs: Ri
                                }),
                                children: Xi.map((ii => {
                                  if ("sounds" === ui) return (0, Zi.jsx)(XR, {
                                    entry: ii,
                                    isSong: Ri
                                  }, ii.anchor);
                                  if (vi && "particles" === ui && ne(ii.name)) return (0, Zi.jsxs)("button", {
                                    type: "button",
                                    id: ii.anchor,
                                    className: Wi()("DocsTile Previewable", {
                                      Copied: Ii === ii.name
                                    }),
                                    title: `Play "${ii.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      vi(ii.name), Gi(ii.name)
                                    },
                                    children: [(0, Zi.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Zi.jsx)(ZR, {
                                        kind: ui,
                                        entry: ii,
                                        assets: mi,
                                        renderedUrl: null
                                      }), (0, Zi.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Zi.jsx)(Qi, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Zi.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Ii === ii.name ? "Copied!" : ii.name
                                    })]
                                  }, ii.anchor);
                                  const Ui = DR(ui, ii);
                                  return (0, Zi.jsxs)("button", {
                                    type: "button",
                                    id: ii.anchor,
                                    className: Wi()("DocsTile", {
                                      Copied: Ii === ii.name
                                    }),
                                    title: `Copy "${ii.name}"`,
                                    onClick: () => {
                                      Gi(ii.name)
                                    },
                                    children: [(0, Zi.jsx)("span", {
                                      className: Wi()("DocsTilePreview", {
                                        Rendered: null !== Ui
                                      }),
                                      children: (0, Zi.jsx)(ZR, {
                                        kind: ui,
                                        entry: ii,
                                        assets: mi,
                                        renderedUrl: Ui
                                      })
                                    }), (0, Zi.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Ii === ii.name ? "Copied!" : ii.name
                                    })]
                                  }, ii.anchor)
                                }))
                              })]
                            })
                          }

                          function zR(ii) {
                            let {
                              kind: ui,
                              content: Ui,
                              blocks: ei
                            } = ii;
                            return (0, Zi.jsx)(Zi.Fragment, {
                              children: he(ui, Ui, ei).map(((ii, Ui) => "block" === ii.kind ? (0, Zi.jsx)(Re, {
                                block: ii.block
                              }, Ui) : (0, Zi.jsx)(QR, {
                                kind: ui,
                                names: ii.names,
                                isSongs: ii.isSongs
                              }, Ui)))
                            })
                          }
                          const YR = [{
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

                          function dR(ii) {
                            let {
                              cards: ui = YR,
                              label: Ui = "Start here"
                            } = ii;
                            const Ri = (0, ei.useContext)(RU);
                            return (0, Zi.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Ui,
                              children: ui.map((ii => {
                                let {
                                  pageId: ui,
                                  countNoun: Ui
                                } = ii;
                                const ei = ru(ui);
                                return (0, Zi.jsxs)(mi.d, {
                                  to: Eu(Ri, ei),
                                  className: "DocsLandingCard",
                                  children: [(0, Zi.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Zi.jsx)(Qi, {
                                      name: ei.icon
                                    })
                                  }), (0, Zi.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [ei.title, ei.badge && (0, Zi.jsx)(tU, {
                                      label: ei.badge.label
                                    })]
                                  }), (0, Zi.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: ei.summary
                                  }), Ui && (0, Zi.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [ju(ei).sections.length, " ", Ui]
                                  })]
                                }, ui)
                              }))
                            })
                          }

                          function sR(ii, ui, Ui) {
                            const Ri = (0, li.x)(),
                              [Wi, mi] = (0, ei.useState)(""),
                              [Gi, Ii] = (0, ei.useState)(null),
                              vi = (0, ei.useRef)(null);
                            return (0, ei.useEffect)((() => {
                              const ei = (0, Hi.q)(Ri.hash),
                                Wi = ii.find((ii => ui(ii) === ei));
                              if (void 0 !== Wi) vi.current = Wi, mi(Wi), null === Ui || void 0 === Ui || Ui(), Ii(Wi);
                              else if (null !== vi.current) {
                                const ii = vi.current;
                                vi.current = null, mi((ui => ui === ii ? "" : ui)), Ii(null)
                              }
                            }), [ii, ui, Ui, Ri.hash, Ri.key]), (0, ei.useEffect)((() => {
                              var ii;
                              null !== Gi && (null === (ii = document.getElementById(ui(Gi))) || void 0 === ii || ii.scrollIntoView({
                                block: "center"
                              }))
                            }), [ui, Gi]), {
                              filter: Wi,
                              setFilter: mi,
                              targetName: Gi
                            }
                          }
                          const OR = 240;

                          function tR(ii) {
                            let {
                              faces: ui
                            } = ii;
                            return (0, Zi.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Zi.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${ui.top}")`
                                }
                              }), (0, Zi.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${ui.left}")`
                                }
                              }), (0, Zi.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${ui.right}")`
                                }
                              })]
                            })
                          }

                          function TR(ii) {
                            let {
                              src: ui
                            } = ii;
                            const [Ui, Ri] = (0, ei.useState)(!1);
                            return Ui ? null : (0, Zi.jsx)("img", {
                              src: ui,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${ui}`), Ri(!0)
                              }
                            })
                          }

                          function qR(ii) {
                            let {
                              kind: ui
                            } = ii;
                            const Ui = ve(ui),
                              Ri = (0, IR.d)(),
                              [mi, li] = (0, ei.useState)(null),
                              [Gi, Ii] = (0, ei.useState)(OR),
                              vi = (0, ei.useMemo)((() => Ui.entries.map((ii => ii.name))), [Ui]),
                              Si = (0, ei.useCallback)((ii => Te(ui, ii)), [ui]),
                              Pi = (0, ei.useCallback)((() => {
                                li(null)
                              }), []),
                              {
                                filter: Di,
                                setFilter: Xi,
                                targetName: zi
                              } = sR(vi, Si, Pi),
                              Yi = Di.trim().toLowerCase(),
                              si = Ui.entries.filter((ii => (!Yi || ii.name.toLowerCase().includes(Yi)) && (!mi || ii.variants.includes(mi))));
                            return (0, Zi.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Ui.notes.length > 0 && (0, Zi.jsx)("div", {
                                className: "DocsProse",
                                children: Ui.notes.map((ii => (0, Zi.jsx)("p", {
                                  children: ii
                                }, ii)))
                              }), Ui.legend.length > 0 && (0, Zi.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Zi.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Zi.jsx)("thead", {
                                    children: (0, Zi.jsxs)("tr", {
                                      children: [(0, Zi.jsx)("th", {
                                        children: "Code"
                                      }), (0, Zi.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Zi.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Zi.jsx)("tbody", {
                                    children: Ui.legend.map((ii => (0, Zi.jsxs)("tr", {
                                      children: [(0, Zi.jsx)("td", {
                                        children: (0, Zi.jsx)("button", {
                                          type: "button",
                                          className: Wi()("DocsVariantChip", {
                                            Active: mi === ii.code
                                          }),
                                          "aria-pressed": mi === ii.code,
                                          title: `Show only ${ui} with ${ii.meaning} variants`,
                                          onClick: () => {
                                            li(mi === ii.code ? null : ii.code)
                                          },
                                          children: ii.code
                                        })
                                      }), (0, Zi.jsx)("td", {
                                        children: ii.meaning
                                      }), (0, Zi.jsx)("td", {
                                        children: (0, Zi.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: ii.usage
                                        })
                                      })]
                                    }, ii.code)))
                                  })]
                                })
                              }), Ui.examples.length > 0 && (0, Zi.jsx)(Vi, {
                                lang: "text",
                                code: Ui.examples.join("\n")
                              }), (0, Zi.jsx)(Se, {
                                className: "DocsFilterBar",
                                value: Di,
                                placeholder: `Search ${Ui.entries.length} ${ui}\u2026`,
                                label: `Search ${ui}`,
                                onChange: ii => {
                                  Xi(ii), Ii(OR)
                                },
                                count: Yi || mi ? {
                                  visible: si.length,
                                  total: Ui.entries.length
                                } : null,
                                children: mi && (0, Zi.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    li(null)
                                  },
                                  children: [mi, " ", (0, Zi.jsx)(Qi, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Zi.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: si.slice(0, Gi).map((ii => {
                                  const Ui = "blocks" === ui ? null === Ri || void 0 === Ri ? void 0 : Ri.getBlockFaces(ii.name) : null,
                                    ei = Ri && !Ui ? Ri.getItemTextureUrl(ii.name) : null;
                                  return (0, Zi.jsxs)("div", {
                                    id: Te(ui, ii.name),
                                    className: Wi()("DocsCatalogueTile", {
                                      Linked: ii.name === zi
                                    }),
                                    children: [(0, Zi.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Ui && (0, Zi.jsx)(tR, {
                                        faces: Ui
                                      }), ei && (0, Zi.jsx)(TR, {
                                        src: ei
                                      })]
                                    }), (0, Zi.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: ii.name
                                    }), ii.variants.length > 0 && (0, Zi.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: ii.variants.map((ii => (0, Zi.jsx)("span", {
                                        children: ii
                                      }, ii)))
                                    }), (0, Zi.jsx)(di, {
                                      text: ii.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ii.name)
                                }))
                              }), si.length > Gi && (0, Zi.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Ii(si.length)
                                },
                                children: ["Show all ", si.length]
                              }), 0 === si.length && (0, Zi.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", ui, " match."]
                              })]
                            })
                          }
                          var hR = Ui(2102),
                            gR = Ui(782);
                          const rR = .95 * hR.d;

                          function kR(ii) {
                            return /^\s*```/.test(ii)
                          }

                          function jR(ii, ui) {
                            const Ui = [
                              []
                            ];
                            let ei = !1;
                            for (const Ri of ii.split("\n")) !ei && ui(Ri) && Ui.at(-1).length > 0 && Ui.push([]), kR(Ri) && (ei = !ei), Ui.at(-1).push(Ri);
                            return Ui.map((ii => ii.join("\n").trim())).filter(Boolean)
                          }

                          function nR(ii, ui) {
                            const Ui = `${"#".repeat(ui)} `,
                              ei = [];
                            let Ri = !1;
                            for (const Wi of ii.split("\n")) kR(Wi) ? Ri = !Ri : !Ri && Wi.startsWith(Ui) && ei.push(Wi.slice(Ui.length).trim());
                            return ei
                          }

                          function VR(ii) {
                            const ui = ii.markdown.replace(/^\s*# .*\n/, "").trim();
                            return ii.badge ? `${ii.badge.note}\n\n${ui}` : ui
                          }

                          function HR(ii) {
                            return ii.badge ? `${ii.title} (${ii.badge.label})` : ii.title
                          }
                          class ER {
                            constructor(ii, ui) {
                              this.origin = ui, this.pages = void 0, this.partPaths = new Map;
                              const Ui = ii.map((ii => {
                                const ui = ui => this.resolveLinks(ii, ui).length,
                                  Ui = function(ii, ui) {
                                    const Ui = ii.map((ii => ui(ii.markdown) + 2)),
                                      ei = Ui.reduce(((ii, ui) => ii + ui), 0),
                                      Ri = ei / Math.ceil(ei / rR),
                                      Wi = [];
                                    let mi = 0;
                                    return ii.forEach(((ii, ui) => {
                                      const ei = Ui[ui];
                                      (0 === Wi.length || mi + ei > rR || mi + ei / 2 > Ri) && (Wi.push([]), mi = 0), Wi.at(-1).push(ii), mi += ei
                                    })), Wi
                                  }(function(ii, ui) {
                                    return jR(ii, (ii => ii.startsWith("## "))).flatMap((ii => {
                                      var Ui;
                                      const ei = null !== (Ui = nR(ii, 2)[0]) && void 0 !== Ui ? Ui : "";
                                      if (ui(ii) <= rR) return [{
                                        markdown: ii,
                                        section: ei
                                      }];
                                      let Ri = !1,
                                        Wi = "";
                                      return jR(ii, (ii => {
                                        const ui = Ri && "" !== ii.trim();
                                        return Ri = "" === ii.trim(), ui
                                      })).map((ii => {
                                        var ui;
                                        const Ui = nR(ii, 3),
                                          Ri = ii.startsWith("### ") ? Ui[0] : Wi;
                                        return Wi = null !== (ui = Ui.at(-1)) && void 0 !== ui ? ui : Wi, {
                                          markdown: ii,
                                          section: ei || Ri
                                        }
                                      }))
                                    }))
                                  }(VR(ii), ui), ui);
                                return {
                                  page: ii,
                                  groups: Ui.length > 1 ? Ui : []
                                }
                              }));
                              for (const {
                                  page: ei,
                                  groups: Ri
                                }
                                of Ui) Ri.forEach(((ii, ui) => {
                                const Ui = (0, hR.t)(ei.slug, ui);
                                for (const Ri of ii.flatMap((ii => [...nR(ii.markdown, 2), ...nR(ii.markdown, 3)]))) {
                                  const ii = `${ei.id}#${(0,Hi.s)(Ri)}`;
                                  this.partPaths.has(ii) || this.partPaths.set(ii, Ui)
                                }
                              }));
                              this.pages = Ui.map((ii => {
                                let {
                                  page: ui,
                                  groups: Ui
                                } = ii;
                                return {
                                  page: ui,
                                  path: (0, hR.r)(ui.slug),
                                  markdown: `# ${HR(ui)}\n\n${this.resolveLinks(ui,VR(ui))}\n`,
                                  parts: Ui.map(((ii, ei) => this.renderPart(ui, ii, ei, Ui.length)))
                                }
                              }))
                            }
                            url(ii) {
                              return `${this.origin}${ii}`
                            }
                            getPage(ii) {
                              return this.pages.find((ui => ui.page.id === ii))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((ii => (ii.parts.length > 0 ? ii.parts : [{
                                path: ii.path,
                                label: "",
                                markdown: ii.markdown
                              }]).filter((ii => ii.markdown.length > hR.d))))
                            }
                            markdownUrl(ii, ui) {
                              const Ui = ui && this.partPaths.get(`${ii.id}#${ui}`) || (0, hR.r)(ii.slug);
                              return this.url(ui ? `${Ui}#${ui}` : Ui)
                            }
                            resolveLinks(ii, ui) {
                              return ui.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((ui, Ui) => {
                                var ei;
                                if (Ui.startsWith("/")) return `](${this.url(Ui)})`;
                                const Ri = null !== (ei = Vu(Ui)) && void 0 !== ei ? ei : this.samePageTarget(ii, Ui);
                                return Ri ? `](${this.markdownUrl(Ri.page,Ri.anchor)})` : ui
                              }))
                            }
                            samePageTarget(ii, ui) {
                              const Ui = (0, Hi.s)(ui.slice(1));
                              return nu(ii, Ui) ? {
                                page: ii,
                                anchor: Ui
                              } : null
                            }
                            renderPart(ii, ui, Ui, ei) {
                              const Ri = function(ii) {
                                  const ui = ii.map((ii => ii.section)).filter(Boolean);
                                  if (0 === ui.length) return "";
                                  const Ui = ui[0],
                                    ei = ui.at(-1);
                                  return Ui === ei ? Ui : `${Ui} to ${ei}`
                                }(ui),
                                Wi = ui.map((ii => ii.markdown)).join("\n\n"),
                                mi = Ri ? `It covers ${Ri}. ` : "",
                                li = `Part ${Ui+1} of ${ei} of [${HR(ii)}](${this.url((0,hR.r)(ii.slug))}). ${mi}[llms.txt](${this.url(hR.k)}) lists every part.`;
                              return {
                                path: (0, hR.t)(ii.slug, Ui),
                                label: Ri,
                                markdown: `# ${HR(ii)}, part ${Ui+1} of ${ei}\n\n${li}\n\n${this.resolveLinks(ii,Wi)}\n`
                              }
                            }
                            llmsTxt(ii) {
                              const ui = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${fR(hR.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Ui of gu) {
                                ui.push("", `## ${Ui.title}`, "");
                                for (const ii of Ui.pageIds) {
                                  const Ui = this.getPage(ii),
                                    {
                                      page: ei,
                                      parts: Ri
                                    } = Ui,
                                    Wi = `About ${fR(Ui.markdown.length)} tokens${Ri.length>0?`, in ${Ri.length} parts:`:"."}`;
                                  ui.push(`- [${HR(ei)}](${this.url(Ui.path)}): ${ei.summary} ${Wi}`), Ri.forEach(((ii, Ui) => {
                                    ui.push(`  - [Part ${Ui+1}${ii.label?`: ${ii.label}`:""}](${this.url(ii.path)})`)
                                  }))
                                }
                              }
                              return ui.push("", "## Optional", "", `- [Every page in one file](${this.url(hR.g)}): About ${fR(ii.length)} tokens, for a model with a large context window.`, ""), ui.join("\n")
                            }
                            llmsFullTxt() {
                              return gu.flatMap((ii => ii.pageIds.map((ii => this.getPage(ii).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const ii = this.llmsFullTxt(),
                                ui = this.llmsTxt(ii),
                                Ui = new Map([
                                  [hR.p, ui],
                                  [hR.k, ui],
                                  [hR.g, ii]
                                ]);
                              for (const ei of this.pages) {
                                Ui.set(ei.path, ei.markdown);
                                for (const ii of ei.parts) Ui.set(ii.path, ii.markdown)
                              }
                              return Ui
                            }
                          }

                          function fR(ii) {
                            return `${Math.max(1,Math.round(ii/4e3))}K`
                          }
                          let NR = null;

                          function yR() {
                            return NR ??= new ER(hu, gR.d), NR
                          }
                          var KR = Ui(8150);
                          const cR = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: KR.i
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: Gu,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${hR.n} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function oR(ii, ui) {
                            const Ui = new Set;
                            return gu.flatMap((ei => {
                              if (ei.section === ii) return [{
                                key: ei.title,
                                title: ei.title,
                                links: ei.pageIds.map((ii => ({
                                  pageId: ii
                                })))
                              }];
                              const Ri = cR[ei.section];
                              return Ui.has(ei.section) || ui && !Ri.inStudio ? [] : (Ui.add(ei.section), [{
                                key: ei.section,
                                title: Ri.groupTitle,
                                links: [{
                                  pageId: Ri.landingPageId,
                                  label: Ri.linkTitle
                                }]
                              }])
                            }))
                          }
                          const FR = [KR.e, KR.l];

                          function xR(ii) {
                            return yR().getPage(ii.id).parts.length > 0 ? `Read ${hR.n}, then the parts of ${cR[ii.section].promptOwner} ${ii.title} page it lists, so I can ask questions about it.` : `Read ${gR.d}${(0,hR.r)(ii.slug)} so I can ask questions about it. ${cR[ii.section].promptIndex}`
                          }

                          function aR(ii) {
                            let {
                              page: ui
                            } = ii;
                            const [Ui, ei] = Yi();
                            return (0, Zi.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Zi.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  ei(yR().getPage(ui.id).markdown)
                                },
                                children: [(0, Zi.jsx)(Qi, {
                                  name: !1 === (null === Ui || void 0 === Ui ? void 0 : Ui.failed) ? "check" : "copy"
                                }), (0, Zi.jsx)("span", {
                                  children: Ui ? Ui.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), FR.map((ii => (0, Zi.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, KR.d)(ii, xR(ui)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Zi.jsx)(Qi, {
                                  name: "external-link"
                                }), (0, Zi.jsxs)("span", {
                                  children: ["Open in ", ii.name]
                                })]
                              }, ii.name)))]
                            })
                          }
                          var AR = Ui(8154);

                          function MR(ii) {
                            let {
                              label: ui,
                              min: Ui,
                              max: ei,
                              step: Ri,
                              low: Wi,
                              high: mi,
                              onChange: li
                            } = ii;
                            return (0, Zi.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Zi.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Zi.jsx)("span", {
                                  children: ui
                                }), (0, Zi.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Wi === mi ? Wi : `${Wi}\u2013${mi}`
                                })]
                              }), (0, Zi.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Zi.jsx)("input", {
                                  type: "range",
                                  min: Ui,
                                  max: ei,
                                  step: Ri,
                                  value: Math.min(ei, Wi),
                                  "aria-label": `Minimum ${ui.toLowerCase()}`,
                                  onChange: ii => {
                                    const ui = Number(ii.target.value);
                                    li(ui, Math.max(ui, mi))
                                  }
                                }), (0, Zi.jsx)("input", {
                                  type: "range",
                                  min: Ui,
                                  max: ei,
                                  step: Ri,
                                  value: Math.min(ei, mi),
                                  "aria-label": `Maximum ${ui.toLowerCase()}`,
                                  onChange: ii => {
                                    const ui = Number(ii.target.value);
                                    li(Math.min(ui, Wi), ui)
                                  }
                                })]
                              })]
                            })
                          }

                          function bR(ii) {
                            let {
                              label: ui,
                              min: Ui,
                              max: ei,
                              step: Ri,
                              value: Wi,
                              onChange: mi,
                              format: li = String
                            } = ii;
                            return (0, Zi.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Zi.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Zi.jsx)("span", {
                                  children: ui
                                }), (0, Zi.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: li(Wi)
                                })]
                              }), (0, Zi.jsx)("input", {
                                type: "range",
                                min: Ui,
                                max: ei,
                                step: Ri,
                                value: Math.min(ei, Math.max(Ui, Wi)),
                                "aria-label": ui,
                                onChange: ii => {
                                  mi(Number(ii.target.value))
                                }
                              })]
                            })
                          }

                          function JR(ii) {
                            let {
                              opts: ui,
                              onChange: Ui
                            } = ii;
                            const ei = ui.colorGradients;
                            if (!fe(ei)) return (0, Zi.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Zi.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Zi.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Zi.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: ei.map(((ii, ui) => (0, Zi.jsx)("input", {
                                  type: "color",
                                  value: (0, AR.f)(ii.color),
                                  "aria-label": `Colour ${ui+1}`,
                                  onChange: ii => {
                                    const Ri = [...ei];
                                    Ri[ui] = {
                                      color: (0, AR.e)(ii.target.value)
                                    }, Ui(Ri)
                                  }
                                }, ui)))
                              })]
                            });
                            const Ri = (ii, ui) => {
                              const Ri = [...ei];
                              Ri[ii] = ui, Ui(Ri)
                            };
                            return (0, Zi.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Zi.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Zi.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Zi.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), ei.map(((ii, ui) => {
                                var Ui;
                                const ei = null !== (Ui = ii.maxColor) && void 0 !== Ui ? Ui : ii.minColor;
                                return (0, Zi.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Zi.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * ii.timeFraction), "%"]
                                  }), (0, Zi.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,AR.f)(ii.minColor)}, ${(0,AR.f)(ei)})`
                                    }
                                  }), (0, Zi.jsx)("input", {
                                    type: "color",
                                    value: (0, AR.f)(ii.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*ii.timeFraction)}%`,
                                    onChange: Ui => {
                                      Ri(ui, {
                                        ...ii,
                                        minColor: [...(0, AR.e)(Ui.target.value), ii.minColor[3]]
                                      })
                                    }
                                  }), (0, Zi.jsx)("input", {
                                    type: "color",
                                    value: (0, AR.f)(ei),
                                    "aria-label": `Maximum colour at ${Math.round(100*ii.timeFraction)}%`,
                                    onChange: Ui => {
                                      Ri(ui, {
                                        ...ii,
                                        maxColor: [...(0, AR.e)(Ui.target.value), ei[3]]
                                      })
                                    }
                                  })]
                                }, ui)
                              }))]
                            })
                          }
                          const wR = [-.5, -.5, -.5],
                            BR = [.5, .5, .5],
                            pR = [0, 1, 2, 3, 4, 5, 6, 7].map((ii => [1 & ii ? BR[0] : wR[0], 2 & ii ? BR[1] : wR[1], 4 & ii ? BR[2] : wR[2]]));class LR {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(ii, ui, Ui, ei) {
                              const Ri = Math.round(31 * ui),
                                Wi = Math.round(31 * Ui),
                                mi = Math.round(31 * ei),
                                li = `${Ri}|${Wi}|${mi}`;
                              let Gi = this.tints.get(ii);
                              (!Gi || Gi.size > 2e3) && (Gi = new Map, this.tints.set(ii, Gi));
                              let Ii = Gi.get(li);
                              if (Ii) return Ii;
                              Ii = document.createElement("canvas"), Ii.width = ii.naturalWidth || 16, Ii.height = ii.naturalHeight || 16;
                              const vi = Ii.getContext("2d");
                              return vi ? (vi.imageSmoothingEnabled = !1, vi.drawImage(ii, 0, 0, Ii.width, Ii.height), vi.globalCompositeOperation = "multiply", vi.fillStyle = `rgb(${Ri/31*255}, ${Wi/31*255}, ${mi/31*255})`, vi.fillRect(0, 0, Ii.width, Ii.height), vi.globalCompositeOperation = "destination-in", vi.drawImage(ii, 0, 0, Ii.width, Ii.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Gi.set(li, Ii), Ii
                            }
                          }

                          function CR(ii) {
                            let {
                              opts: ui,
                              textureUrl: Ui,
                              burst: Ri,
                              paused: Wi
                            } = ii;
                            const mi = (0, ei.useRef)(null),
                              li = (0, ei.useRef)(ui);
                            li.current = ui;
                            const Gi = (0, ei.useRef)(Wi);
                            Gi.current = Wi;
                            const Ii = (0, ei.useRef)(null),
                              vi = (0, ei.useRef)(null),
                              Si = (0, ei.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(ii) {
                                let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Ui = [-.5, -.5, -.5],
                                  ei = [.5, .5, .5];
                                let Ri = .5;
                                for (let Wi = 0; Wi < 40; Wi++) {
                                  const Wi = ye(ii, Ui, ei, ui),
                                    mi = Math.max(Wi.life / 30, .001);
                                  for (; oe(Wi, ii.gravity, mi);) Ri = Math.max(Ri, Math.hypot(Wi.pos[0], Wi.pos[1], Wi.pos[2]) + Wi.size / 2)
                                }
                                return Ri
                              }(ui)))), [ui]),
                              Pi = (0, ei.useRef)(Si);
                            return Pi.current = Si, (0, ei.useEffect)((() => {
                              if (Ii.current = null, !Ui) return;
                              const ii = new Image;
                              let ui = !1;
                              return ii.onload = () => {
                                ui || (Ii.current = ii)
                              }, ii.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Ui}`)
                              }, ii.src = Ui, () => {
                                ui = !0
                              }
                            }), [Ui]), (0, ei.useEffect)((() => {
                              var ii;
                              null === (ii = vi.current) || void 0 === ii || ii.call(vi)
                            }), [ui, Ri]), (0, ei.useEffect)((() => {
                              const ii = mi.current,
                                ui = null === ii || void 0 === ii ? void 0 : ii.getContext("2d");
                              if (!ii || !ui) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Ui = new LR;
                              let ei = [],
                                Ri = 0,
                                Wi = -.7,
                                Si = Pi.current,
                                Di = performance.now(),
                                Zi = 0,
                                Xi = !0,
                                Qi = null;
                              const zi = () => {
                                const ii = li.current,
                                  ui = Math.min(400, Math.max(0, Math.ceil(ii.manualEmitCount)));
                                ei = [];
                                for (let Ui = 0; Ui < ui; Ui++) ei.push(ye(ii, wR, BR, Math.random));
                                Ri = 0
                              };
                              vi.current = zi, zi();
                              const Yi = mi => {
                                Zi = requestAnimationFrame(Yi);
                                const vi = Math.min(.05, (mi - Di) / 1e3);
                                if (Di = mi, !Xi) return;
                                const di = window.devicePixelRatio || 1,
                                  si = Math.round(ii.clientWidth * di),
                                  Oi = Math.round(ii.clientHeight * di);
                                if (0 === si || 0 === Oi) return;
                                ii.width === si && ii.height === Oi || (ii.width = si, ii.height = Oi);
                                const ti = li.current;
                                null === Qi && (Wi += .18 * vi), Si += (Pi.current - Si) * Math.min(1, 4 * vi);
                                const Ti = .6 * vi;
                                ei = ei.filter((ii => oe(ii, ti.gravity, Ti))), 0 !== ei.length || Gi.current || (Ri += vi, Ri > .6 && zi());
                                const qi = function(ii, ui, Ui, ei) {
                                  const Ri = 3.2 * ei,
                                    Wi = .44 * Math.min(ii, ui) * Ri / ei,
                                    mi = Math.cos(Ui),
                                    li = Math.sin(Ui),
                                    Gi = Math.cos(.42),
                                    Ii = Math.sin(.42);
                                  return (Ui, ei, vi) => {
                                    const Si = Ui * li + vi * mi,
                                      Pi = Ri - (ei * Ii + Si * Gi);
                                    if (Pi < .05) return null;
                                    const Di = Wi / Pi;
                                    return {
                                      x: ii / 2 + (Ui * mi - vi * li) * Di,
                                      y: ui / 2 - (ei * Gi - Si * Ii) * Di,
                                      scale: Di,
                                      depth: Pi
                                    }
                                  }
                                }(si, Oi, Wi, Si);
                                ! function(ii, ui, Ui, ei, Ri) {
                                  const Wi = ii.createLinearGradient(0, 0, 0, Ui);
                                  Wi.addColorStop(0, "#23262d"), Wi.addColorStop(1, "#16181c"), ii.globalCompositeOperation = "source-over", ii.globalAlpha = 1, ii.fillStyle = Wi, ii.fillRect(0, 0, ui, Ui);
                                  const mi = (ui, Ui) => {
                                      const Ri = ei(ui[0], ui[1], ui[2]),
                                        Wi = ei(Ui[0], Ui[1], Ui[2]);
                                      Ri && Wi && (ii.beginPath(), ii.moveTo(Ri.x, Ri.y), ii.lineTo(Wi.x, Wi.y), ii.stroke())
                                    },
                                    li = Math.ceil(Ri) + 1,
                                    Gi = wR[1];
                                  ii.lineWidth = 1, ii.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let Ii = -li; Ii <= li; Ii++) mi([Ii + .5, Gi, .5 - li], [Ii + .5, Gi, li + .5]), mi([.5 - li, Gi, Ii + .5], [li + .5, Gi, Ii + .5]);
                                  ii.strokeStyle = "rgba(255, 255, 255, 0.28)", ii.setLineDash([4, 4]);
                                  for (const Ii of pR)
                                    for (const ii of pR) {
                                      const ui = [0, 1, 2].filter((ui => Ii[ui] !== ii[ui]));
                                      1 === ui.length && Ii[ui[0]] < ii[ui[0]] && mi(Ii, ii)
                                    }
                                  ii.setLineDash([])
                                }(ui, si, Oi, qi, Si);
                                const gi = Ii.current,
                                  ri = ei.map((ii => ({
                                    particle: ii,
                                    at: qi(ii.pos[0], ii.pos[1], ii.pos[2])
                                  }))).filter((ii => null !== ii.at)).sort(((ii, ui) => ui.at.depth - ii.at.depth));
                                ui.imageSmoothingEnabled = !1;
                                for (const ii of function(ii) {
                                    switch (ii) {
                                      case je.d.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case je.d.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case je.d.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case je.d.MultiplyAdd:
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
                                  }(ti.blendMode)) {
                                  ui.globalCompositeOperation = ii.operation;
                                  for (const {
                                      particle: ei,
                                      at: Ri
                                    }
                                    of ri) {
                                    const [Wi, mi, li, Gi] = ce(ei), Ii = Math.max(1, ei.size * Ri.scale);
                                    ui.globalAlpha = ii.usesAlpha ? Math.min(1, Math.max(0, Gi)) : 1, gi ? ui.drawImage(Ui.get(gi, Wi, mi, li), Ri.x - Ii / 2, Ri.y - Ii / 2, Ii, Ii) : (ui.fillStyle = `rgb(${255*Wi}, ${255*mi}, ${255*li})`, ui.fillRect(Ri.x - Ii / 2, Ri.y - Ii / 2, Ii, Ii))
                                  }
                                }
                                ui.globalCompositeOperation = "source-over", ui.globalAlpha = 1
                              };
                              Zi = requestAnimationFrame(Yi);
                              const di = new IntersectionObserver((ii => {
                                let [ui] = ii;
                                Xi = ui.isIntersecting
                              }));
                              di.observe(ii);
                              const si = ui => {
                                  Qi = ui.clientX, ii.setPointerCapture(ui.pointerId)
                                },
                                Oi = ii => {
                                  null !== Qi && (Wi += .01 * (ii.clientX - Qi), Qi = ii.clientX)
                                },
                                ti = () => {
                                  Qi = null
                                };
                              return ii.addEventListener("pointerdown", si), ii.addEventListener("pointermove", Oi), ii.addEventListener("pointerup", ti), ii.addEventListener("pointercancel", ti), () => {
                                cancelAnimationFrame(Zi), di.disconnect(), vi.current = null, ii.removeEventListener("pointerdown", si), ii.removeEventListener("pointermove", Oi), ii.removeEventListener("pointerup", ti), ii.removeEventListener("pointercancel", ti)
                              }
                            }), []), (0, Zi.jsx)("canvas", {
                              ref: mi,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${ui.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const iW = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            uW = [{
                              mode: je.d.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: je.d.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: je.d.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: je.d.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: je.d.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            UW = (0, ei.forwardRef)((function(ii, ui) {
                              var Ui, Ri;
                              let {
                                textures: mi
                              } = ii;
                              const li = (0, IR.d)(),
                                Gi = (0, ei.useRef)(null),
                                [Ii, vi] = (0, ei.useState)(Ve),
                                [Si, Pi] = (0, ei.useState)("example"),
                                [Di, Xi] = (0, ei.useState)(0),
                                [zi, Yi] = (0, ei.useState)(!1),
                                si = ii => {
                                  const ui = "example" === ii ? Ve : ne(ii);
                                  ui && (vi(ui), Pi(ii))
                                };
                              (0, ei.useImperativeHandle)(ui, (() => ({
                                preview: ii => {
                                  var ui;
                                  si(ii), null === (ui = Gi.current) || void 0 === ui || ui.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Oi = ii => {
                                  vi({
                                    ...Ii,
                                    ...ii
                                  }), Pi(null)
                                },
                                ti = function(ii, ui) {
                                  if (null !== ui) return `${Ae}    presetId: "${ui}",\n${Me}\n})`;
                                  const Ui = ii.velocityGradients.map((ii => `        {\n            timeFraction: ${Fe(ii.timeFraction)},\n            factor: ${Fe(ii.factor)},\n            factor2: ${Fe(ii.factor2)},\n        },`)),
                                    ei = [`    dir1: ${xe(ii.dir1)},`, `    dir2: ${xe(ii.dir2)},`, Me, `    texture: "${ii.texture}",`, `    minLifeTime: ${Fe(ii.minLifeTime)},`, `    maxLifeTime: ${Fe(ii.maxLifeTime)},`, `    minEmitPower: ${Fe(ii.minEmitPower)},`, `    maxEmitPower: ${Fe(ii.maxEmitPower)},`, `    minSize: ${Fe(ii.minSize)},`, `    maxSize: ${Fe(ii.maxSize)},`, `    manualEmitCount: ${Fe(ii.manualEmitCount)},`, `    gravity: ${xe(ii.gravity)},`, `    colorGradients: ${ae(ii.colorGradients,"    ")},`, `    velocityGradients: ${Ui.length>0?`[\n${Ui.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Fe(ii.blendMode)},`];
                                  return void 0 !== ii.hideDist && ei.push(`    hideDist: ${Fe(ii.hideDist)},`), `${Ae}${ei.join("\n")}\n})`
                                }(Ii, null === Si || "example" === Si ? null : Si),
                                Ti = mi.includes(Ii.texture) ? mi : [...mi, Ii.texture];
                              return (0, Zi.jsxs)("section", {
                                ref: Gi,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Zi.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Zi.jsxs)("div", {
                                    children: [(0, Zi.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Zi.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Zi.jsx)(di, {
                                    text: ti,
                                    label: "Copy code"
                                  })]
                                }), (0, Zi.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Zi.jsx)("button", {
                                    type: "button",
                                    className: Wi()("DocsVariantChip", {
                                      Active: "example" === Si
                                    }),
                                    onClick: () => {
                                      si("example")
                                    },
                                    children: "Example"
                                  }), iW.filter((ii => null !== ne(ii))).map((ii => (0, Zi.jsx)("button", {
                                    type: "button",
                                    className: Wi()("DocsVariantChip", {
                                      Active: Si === ii
                                    }),
                                    onClick: () => {
                                      si(ii)
                                    },
                                    children: ii
                                  }, ii))), (0, Zi.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== Si && void 0 !== Si ? Si : "custom",
                                    "aria-label": "Preset",
                                    onChange: ii => {
                                      si(ii.target.value)
                                    },
                                    children: [(0, Zi.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === Si && (0, Zi.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), ke.e.map((ii => (0, Zi.jsx)("option", {
                                      value: ii,
                                      children: ii
                                    }, ii)))]
                                  })]
                                }), (0, Zi.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Zi.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Zi.jsx)(CR, {
                                      opts: Ii,
                                      textureUrl: null !== (Ui = null === li || void 0 === li ? void 0 : li.getParticleTextureUrl(Ii.texture)) && void 0 !== Ui ? Ui : null,
                                      burst: Di,
                                      paused: zi
                                    }), (0, Zi.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Zi.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Xi(Di + 1)
                                        },
                                        children: [(0, Zi.jsx)(Qi, {
                                          name: "replay"
                                        }), (0, Zi.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Zi.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": zi,
                                        onClick: () => {
                                          Yi(!zi)
                                        },
                                        children: [(0, Zi.jsx)(Qi, {
                                          name: zi ? "play" : "pause"
                                        }), (0, Zi.jsx)("span", {
                                          children: zi ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Zi.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Zi.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Zi.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Zi.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Zi.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: Ii.texture
                                        })]
                                      }), (0, Zi.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Ti.map((ii => {
                                          var ui;
                                          const Ui = null !== (ui = null === li || void 0 === li ? void 0 : li.getParticleTextureUrl(ii)) && void 0 !== ui ? ui : null;
                                          return (0, Zi.jsx)("button", {
                                            type: "button",
                                            className: Wi()("DocsParticleTexture", {
                                              Active: Ii.texture === ii
                                            }),
                                            title: ii,
                                            "aria-label": ii,
                                            "aria-pressed": Ii.texture === ii,
                                            onClick: () => {
                                              Oi({
                                                texture: ii
                                              })
                                            },
                                            children: Ui ? (0, Zi.jsx)("img", {
                                              src: Ui,
                                              alt: ""
                                            }) : (0, Zi.jsx)(Qi, {
                                              name: "image"
                                            })
                                          }, ii)
                                        }))
                                      })]
                                    }), (0, Zi.jsx)(bR, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: Ii.manualEmitCount,
                                      onChange: ii => {
                                        Oi({
                                          manualEmitCount: ii
                                        })
                                      }
                                    }), (0, Zi.jsx)(MR, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: Ii.minLifeTime,
                                      high: Ii.maxLifeTime,
                                      onChange: (ii, ui) => {
                                        Oi({
                                          minLifeTime: ii,
                                          maxLifeTime: ui
                                        })
                                      }
                                    }), (0, Zi.jsx)(MR, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: Ii.minEmitPower,
                                      high: Ii.maxEmitPower,
                                      onChange: (ii, ui) => {
                                        Oi({
                                          minEmitPower: ii,
                                          maxEmitPower: ui
                                        })
                                      }
                                    }), (0, Zi.jsx)(MR, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: Ii.minSize,
                                      high: Ii.maxSize,
                                      onChange: (ii, ui) => {
                                        Oi({
                                          minSize: ii,
                                          maxSize: ui
                                        })
                                      }
                                    }), (0, Zi.jsx)(bR, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Ri = Ii.gravity[1]) && void 0 !== Ri ? Ri : 0,
                                      onChange: ii => {
                                        var ui, Ui;
                                        Oi({
                                          gravity: [null !== (ui = Ii.gravity[0]) && void 0 !== ui ? ui : 0, ii, null !== (Ui = Ii.gravity[2]) && void 0 !== Ui ? Ui : 0]
                                        })
                                      }
                                    }), (0, Zi.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Zi.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Zi.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Zi.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: Ii.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: ii => {
                                          Oi({
                                            blendMode: Number(ii.target.value)
                                          })
                                        },
                                        children: uW.map((ii => {
                                          let {
                                            mode: ui,
                                            label: Ui
                                          } = ii;
                                          return (0, Zi.jsx)("option", {
                                            value: ui,
                                            children: Ui
                                          }, ui)
                                        }))
                                      })]
                                    }), (0, Zi.jsx)(JR, {
                                      opts: Ii,
                                      onChange: ii => {
                                        Oi({
                                          colorGradients: ii
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Zi.jsx)(Vi, {
                                  code: ti,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var eW = Ui(8158),
                            RW = Ui(2579);

                          function WW(ii, ui) {
                            return ii ? eW.d.includes(ui) ? ii.getIngameIconUrl(ui) : ii.getItemIconUrl(ui) : null
                          }

                          function mW(ii) {
                            var ui, Ui, ei;
                            let {
                              part: Ri,
                              assets: mi
                            } = ii;
                            const li = WW(mi, Ri.icon),
                              Gi = null !== (ui = null === (Ui = Ri.style) || void 0 === Ui ? void 0 : Ui.fontSize) && void 0 !== ui ? ui : "1.8em",
                              Ii = (0, kU.Jc)(Ri.style);
                            return (0, Zi.jsxs)("span", {
                              className: Wi()("DocsBloxdTextIcon", {
                                Missing: !li
                              }),
                              style: {
                                width: Gi,
                                height: Gi,
                                opacity: null === (ei = Ri.style) || void 0 === ei ? void 0 : ei.opacity
                              },
                              title: li ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [li && Ii && (0, Zi.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: Ii,
                                  maskImage: `url("${li}")`,
                                  WebkitMaskImage: `url("${li}")`
                                }
                              }), li ? (0, Zi.jsx)("img", {
                                src: li,
                                alt: "",
                                className: Wi()({
                                  Tinted: Ii
                                })
                              }) : (0, Zi.jsx)(Qi, {
                                name: "image"
                              })]
                            })
                          }

                          function lW(ii) {
                            let {
                              parts: ui,
                              className: Ui
                            } = ii;
                            const ei = (0, IR.d)(),
                              Ri = [];
                            let mi = [];
                            const li = ii => {
                              mi.length > 0 && (Ri.push((0, Zi.jsx)(RW.b, {
                                text: mi
                              }, `run-${ii}`)), mi = [])
                            };
                            return ui.forEach(((ii, ui) => {
                              "icon" !== EU(ii) || nU(ii.icon) ? mi.push(ii) : (li(ui), Ri.push((0, Zi.jsx)(mW, {
                                part: ii,
                                assets: ei
                              }, `icon-${ui}`)))
                            })), li(ui.length), (0, Zi.jsx)("div", {
                              className: Wi()("DocsStyledTextPreview", Ui),
                              children: Ri
                            })
                          }
                          const GW = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let IW = null;

                          function vW(ii) {
                            if (IW ??= document.createElement("canvas").getContext("2d"), !IW) return "#000000";
                            IW.fillStyle = "#000000", IW.fillStyle = ii;
                            const ui = IW.fillStyle;
                            return ui.startsWith("#") ? ui : "#000000"
                          }

                          function SW(ii) {
                            let {
                              value: ui,
                              label: Ui,
                              onChange: ei
                            } = ii;
                            return (0, Zi.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Zi.jsx)("input", {
                                type: "color",
                                value: vW(ui),
                                "aria-label": `${Ui} picker`,
                                onChange: ii => {
                                  ei(ii.target.value)
                                }
                              }), (0, Zi.jsx)("input", {
                                type: "text",
                                value: ui,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Ui,
                                spellCheck: !1,
                                onChange: ii => {
                                  ei(ii.target.value)
                                }
                              })]
                            })
                          }

                          function PW(ii) {
                            let {
                              value: ui,
                              fontAwesomeIcons: Ui,
                              onChange: Ri
                            } = ii;
                            const mi = (0, IR.d)(),
                              [li, Gi] = (0, ei.useState)(nU(ui) ? "fontAwesome" : "bloxd"),
                              [Ii, vi] = (0, ei.useState)(""),
                              Si = Ii.trim().toLowerCase(),
                              Pi = "bloxd" === li ? eW.d : Ui,
                              Di = Si ? Pi.filter((ii => ii.toLowerCase().includes(Si))) : Pi;
                            return (0, Zi.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Zi.jsx)("input", {
                                type: "text",
                                value: ui,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: ii => {
                                  Ri(ii.target.value)
                                }
                              }), (0, Zi.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Zi.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((ii => (0, Zi.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": li === ii,
                                    className: Wi()("DocsVariantChip", {
                                      Active: li === ii
                                    }),
                                    onClick: () => {
                                      Gi(ii)
                                    },
                                    children: "bloxd" === ii ? `Bloxd icons (${eW.d.length})` : `Font Awesome (${Ui.length})`
                                  }, ii))), (0, Zi.jsx)("input", {
                                    type: "search",
                                    value: Ii,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: ii => {
                                      vi(ii.target.value)
                                    }
                                  })
                                ]
                              }), (0, Zi.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Di.map((ii => {
                                  const Ui = "bloxd" === li ? WW(mi, ii) : null;
                                  return (0, Zi.jsx)("button", {
                                    type: "button",
                                    title: ii,
                                    "aria-label": ii,
                                    "aria-pressed": ii === ui,
                                    className: Wi()("DocsIconPickerOption", {
                                      Active: ii === ui
                                    }),
                                    onClick: () => {
                                      Ri(ii)
                                    },
                                    children: "fontAwesome" === li ? (0, Zi.jsx)(Pe.e, {
                                      name: ii
                                    }) : Ui ? (0, Zi.jsx)("img", {
                                      src: Ui,
                                      alt: ""
                                    }) : (0, Zi.jsx)(Qi, {
                                      name: "image"
                                    })
                                  }, ii)
                                })), 0 === Di.length && (0, Zi.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", Ii, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function DW(ii) {
                            let {
                              property: ui,
                              value: Ui,
                              fontAwesomeIcons: ei,
                              onChange: Ri
                            } = ii;
                            const {
                              field: Wi,
                              label: mi
                            } = ui, li = ii => "" !== ii || ui.isRequired ? ii : void 0;
                            switch (Wi.kind) {
                              case "text":
                                return Wi.multiline ? (0, Zi.jsx)("textarea", {
                                  value: String(null !== Ui && void 0 !== Ui ? Ui : ""),
                                  rows: 2,
                                  "aria-label": mi,
                                  onChange: ii => {
                                    Ri(ii.target.value)
                                  }
                                }) : (0, Zi.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Ui && void 0 !== Ui ? Ui : ""),
                                  "aria-label": mi,
                                  onChange: ii => {
                                    Ri(li(ii.target.value))
                                  }
                                });
                              case "size":
                                return (0, Zi.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Ui && void 0 !== Ui ? Ui : ""),
                                  placeholder: ui.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": mi,
                                  spellCheck: !1,
                                  onChange: ii => {
                                    Ri(li(ii.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Zi.jsx)(SW, {
                                  value: String(null !== Ui && void 0 !== Ui ? Ui : ""),
                                  label: mi,
                                  onChange: ii => {
                                    Ri(li(ii))
                                  }
                                });
                              case "colours": {
                                const ii = Array.isArray(Ui) ? Ui : [],
                                  ui = ii => {
                                    Ri(ii.length > 0 ? ii : void 0)
                                  };
                                return (0, Zi.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [ii.map(((Ui, ei) => (0, Zi.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Zi.jsx)(SW, {
                                      value: Ui,
                                      label: `${mi} ${ei+1}`,
                                      onChange: Ui => {
                                        ui(ii.map(((ii, ui) => ui === ei ? Ui : ii)))
                                      }
                                    }), (0, Zi.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${ei+1}`,
                                      onClick: () => {
                                        ui(ii.filter(((ii, ui) => ui !== ei)))
                                      },
                                      children: (0, Zi.jsx)(Qi, {
                                        name: "cross"
                                      })
                                    })]
                                  }, ei))), (0, Zi.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Ui;
                                      ui([...ii, null !== (Ui = ii.at(-1)) && void 0 !== Ui ? Ui : "#ffffff"])
                                    },
                                    children: [(0, Zi.jsx)(Qi, {
                                      name: "plus"
                                    }), 0 === ii.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Gi;
                                const ii = "number" === typeof Ui ? Ui : Number(null !== (Gi = ui.defaultText) && void 0 !== Gi ? Gi : 0);
                                return (0, Zi.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Zi.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ii,
                                    "aria-label": mi,
                                    onChange: ii => {
                                      Ri(Number(ii.target.value))
                                    }
                                  }), (0, Zi.jsx)("output", {
                                    children: ii.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Zi.jsxs)("select", {
                                  value: String(null !== Ui && void 0 !== Ui ? Ui : ""),
                                  "aria-label": mi,
                                  onChange: ii => {
                                    Ri(li(ii.target.value))
                                  },
                                  children: [!ui.isRequired && (0, Zi.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", ui.defaultText, ")"]
                                  }), Wi.options.map((ii => (0, Zi.jsx)("option", {
                                    value: ii,
                                    children: ii
                                  }, ii)))]
                                });
                              case "icon":
                                return (0, Zi.jsx)(PW, {
                                  value: String(null !== Ui && void 0 !== Ui ? Ui : ""),
                                  fontAwesomeIcons: ei,
                                  onChange: Ri
                                })
                            }
                          }

                          function ZW(ii) {
                            let ui;
                            try {
                              ui = JSON.parse(ii)
                            } catch (Ui) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Ui.message}`
                              }
                            }
                            return JU(ui) ? {
                              part: ui,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function XW(ii) {
                            let {
                              parts: ui,
                              index: Ui,
                              fontAwesomeIcons: Ri,
                              onChange: Wi,
                              kN: mi,
                              onClose: li
                            } = ii;
                            const Gi = (0, ei.useContext)(mU),
                              vi = (0, ei.useRef)(null),
                              Si = ui[Ui],
                              Pi = EU(Si),
                              [Di, Xi] = (0, ei.useState)((() => JSON.stringify(Si, null, 2))),
                              zi = (0, ei.useMemo)((() => "other" === Pi ? ZW(Di).error : null), [Pi, Di]);
                            (0, ei.useEffect)((() => {
                              var ii;
                              null === (ii = vi.current) || void 0 === ii || ii.focus()
                            }), []);
                            const Yi = (0, Zi.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: ii => {
                                ii.target === ii.currentTarget && li()
                              },
                              children: (0, Zi.jsxs)("div", {
                                ref: vi,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Ui+1}: ${VU[Pi]}`,
                                tabIndex: -1,
                                onKeyDown: ii => {
                                  "Escape" === ii.key ? (ii.stopPropagation(), li()) : "Tab" === ii.key && vi.current && function(ii, ui) {
                                    const Ui = Array.from(ii.querySelectorAll(eU.d)),
                                      ei = Ui[0],
                                      Ri = Ui.at(-1);
                                    if (!ei || !Ri) return;
                                    const Wi = document.activeElement;
                                    !ui.shiftKey || Wi !== ei && Wi !== ii ? ui.shiftKey || Wi !== Ri || (ui.preventDefault(), ei.focus()) : (ui.preventDefault(), Ri.focus())
                                  }(vi.current, ii)
                                },
                                children: [(0, Zi.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Zi.jsxs)("div", {
                                    children: [(0, Zi.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Ui + 1]
                                    }), (0, Zi.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: VU[Pi]
                                    })]
                                  }), (0, Zi.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: li,
                                    children: (0, Zi.jsx)(Qi, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Zi.jsx)(lW, {
                                  parts: ui,
                                  className: "DocsTextDialogPreview"
                                }), (0, Zi.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === Pi ? (0, Zi.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Zi.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Zi.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Di,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: ii => {
                                        Xi(ii.target.value);
                                        const ui = ZW(ii.target.value);
                                        null !== ui.part && Wi(ui.part)
                                      }
                                    }), zi && (0, Zi.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: zi
                                    })]
                                  }) : NU[Pi].map((ii => {
                                    const ui = KU(Si, ii.path),
                                      Ui = ii.isRequired ? JSON.stringify(oU(Si, ii.path)) === JSON.stringify(Si) : void 0 === ui;
                                    return (0, Zi.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Zi.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Zi.jsx)("span", {
                                          children: ii.label
                                        }), (0, Zi.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Ui,
                                          "aria-label": `Reset ${ii.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Wi(oU(Si, ii.path))
                                          },
                                          children: [(0, Zi.jsx)(Qi, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Zi.jsx)(DW, {
                                        property: ii,
                                        value: ui,
                                        fontAwesomeIcons: Ri,
                                        onChange: ui => {
                                          Wi(cU(Si, ii.path, ui))
                                        }
                                      }), !ii.isRequired && (0, Zi.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", ii.defaultText]
                                      })]
                                    }, ii.path.join("."))
                                  }))
                                }), (0, Zi.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Zi.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: mi,
                                    children: [(0, Zi.jsx)(Qi, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Zi.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: li,
                                    children: "Done"
                                  })]
                                }), (0, Zi.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: GW.map((ii => (0, Zi.jsx)("option", {
                                    value: ii
                                  }, ii)))
                                })]
                              })
                            });
                            return Gi ? (0, Ii.createPortal)(Yi, Gi) : Yi
                          }
                          const QW = [{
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
                            zW = Object.keys(HU);

                          function YW(ii) {
                            let {
                              fontAwesomeIcons: ui
                            } = ii;
                            const [Ui, Ri] = (0, ei.useState)(QW[0].parts), [mi, li] = (0, ei.useState)((() => AU(QW[0].parts))), [Gi, Ii] = (0, ei.useState)(null), [vi, Si] = (0, ei.useState)(!1), [Pi, Di] = (0, ei.useState)(null), [Xi, zi] = (0, ei.useState)(!1), [Yi, di] = (0, ei.useState)(null), si = (0, ei.useRef)(null), Oi = AU(Ui);
                            (0, ei.useLayoutEffect)((() => {
                              var ii;
                              if (!Yi) return;
                              const ui = ii => {
                                  var ui;
                                  return null === (ui = si.current) || void 0 === ui ? void 0 : ui.querySelector(`[data-focus-key="${ii}"]`)
                                },
                                Ui = ui(Yi.key);
                              null === (ii = Ui && !Ui.disabled ? Ui : ui(Yi.fallback)) || void 0 === ii || ii.focus(), di(null)
                            }), [Yi]);
                            const ti = ii => {
                                Ri(ii), li(AU(ii)), Ii(null)
                              },
                              Ti = ii => {
                                ti(Ui.filter(((ui, Ui) => Ui !== ii))), di({
                                  key: `edit-${Math.min(ii,Ui.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              qi = (ii, ui) => {
                                const ei = [...Ui],
                                  [Ri] = ei.splice(ii, 1);
                                ei.splice(ii + ui, 0, Ri), ti(ei);
                                di({
                                  key: `${ui<0?"up":"down"}-${ii+ui}`,
                                  fallback: `edit-${ii+ui}`
                                })
                              };
                            return (0, Zi.jsxs)("section", {
                              ref: si,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Zi.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Zi.jsxs)("div", {
                                  children: [(0, Zi.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Zi.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Zi.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: QW.map((ii => (0, Zi.jsx)("button", {
                                  type: "button",
                                  className: Wi()("DocsVariantChip", {
                                    Active: Oi === AU(ii.parts)
                                  }),
                                  onClick: () => {
                                    ti(ii.parts)
                                  },
                                  children: ii.label
                                }, ii.label)))
                              }), (0, Zi.jsx)(lW, {
                                parts: Ui,
                                className: "DocsTextEditorPreview"
                              }), (0, Zi.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Zi.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Zi.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Zi.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Ui.map(((ii, ui) => {
                                      const ei = EU(ii);
                                      return (0, Zi.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Zi.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${ui}`,
                                          "aria-label": `Edit part ${ui+1}, ${VU[ei]}`,
                                          onClick: () => {
                                            Di(ui)
                                          },
                                          children: [(0, Zi.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: VU[ei]
                                          }), (0, Zi.jsx)(lW, {
                                            parts: [ii],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== ei && (0, Zi.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: FU(ii)
                                          })]
                                        }), (0, Zi.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Zi.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${ui+1} up`,
                                            "data-focus-key": `up-${ui}`,
                                            disabled: 0 === ui,
                                            onClick: () => {
                                              qi(ui, -1)
                                            },
                                            children: (0, Zi.jsx)(Qi, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Zi.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${ui+1} down`,
                                            "data-focus-key": `down-${ui}`,
                                            disabled: ui === Ui.length - 1,
                                            onClick: () => {
                                              qi(ui, 1)
                                            },
                                            children: (0, Zi.jsx)(Qi, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Zi.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${ui+1}`,
                                            onClick: () => {
                                              Ti(ui)
                                            },
                                            children: (0, Zi.jsx)(Qi, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, ui)
                                    })), 0 === Ui.length && (0, Zi.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Zi.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: ii => {
                                      "Escape" === ii.key && Xi && (ii.stopPropagation(), zi(!1), di({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Zi.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Xi,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        zi(!Xi)
                                      },
                                      children: [(0, Zi.jsx)(Qi, {
                                        name: "plus"
                                      }), "Add a part", (0, Zi.jsx)(Qi, {
                                        name: Xi ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Xi && (0, Zi.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: zW.map((ii => (0, Zi.jsx)("li", {
                                        children: (0, Zi.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (ii => {
                                              ti([...Ui, HU[ii]]), zi(!1), Di(Ui.length)
                                            })(ii)
                                          },
                                          children: VU[ii]
                                        })
                                      }, ii)))
                                    })]
                                  })]
                                }), (0, Zi.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Zi.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Zi.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": vi,
                                      onClick: () => {
                                        Si(!vi)
                                      },
                                      children: [(0, Zi.jsx)(Qi, {
                                        name: vi ? "check" : "pencil"
                                      }), vi ? "Done" : "Edit"]
                                    })]
                                  }), vi ? (0, Zi.jsxs)(Zi.Fragment, {
                                    children: [(0, Zi.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: mi,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: ii => {
                                        li(ii.target.value);
                                        const ui = wU(ii.target.value);
                                        Ii(ui.error), ui.parts && Ri(ui.parts)
                                      }
                                    }), Gi && (0, Zi.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Gi
                                    })]
                                  }) : (0, Zi.jsx)(Vi, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Oi})`
                                  })]
                                })]
                              }), null !== Pi && Pi < Ui.length && (0, Zi.jsx)(XW, {
                                parts: Ui,
                                index: Pi,
                                fontAwesomeIcons: ui,
                                onChange: ii => {
                                  ((ii, ui) => {
                                    ti(Ui.map(((Ui, ei) => ei === ii ? ui : Ui)))
                                  })(Pi, ii)
                                },
                                kN: () => {
                                  Ti(Pi), Di(null)
                                },
                                onClose: () => {
                                  Di(null), di({
                                    key: `edit-${Pi}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var dW = Ui(8182),
                            sW = Ui(8162),
                            OW = Ui(8176),
                            tW = Ui(8190),
                            TW = Ui(7103);
                          const qW = 40,
                            hW = 800,
                            gW = 150,
                            rW = 8e3,
                            kW = 2e3;

                          function jW(ii, ui) {
                            return 12 * Math.log2(ui / ii)
                          }

                          function nW(ii, ui) {
                            return Math.round(ii * 2 ** (ui / 12) * 10) / 10
                          }

                          function VW(ii) {
                            return `${ii} ms`
                          }

                          function HW(ii) {
                            return `${ii} st`
                          }
                          const EW = [{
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

                          function fW(ii) {
                            let {
                              synth: ui,
                              onChange: Ui
                            } = ii;
                            const ei = (0, dW.m)(ui);
                            return (0, Zi.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Zi.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Zi.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Zi.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Zi.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Zi.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Zi.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: dW.h.map((ii => (0, Zi.jsx)("button", {
                                      type: "button",
                                      className: Wi()("DocsVariantChip", {
                                        Active: ui.waveform === ii
                                      }),
                                      "aria-pressed": ui.waveform === ii,
                                      onClick: () => {
                                        Ui({
                                          waveform: ii
                                        })
                                      },
                                      children: ii
                                    }, ii)))
                                  })]
                                }), (0, Zi.jsx)(bR, {
                                  label: "Pitch",
                                  min: 0,
                                  max: jW(qW, hW),
                                  step: .1,
                                  value: jW(qW, ui.pitchHz),
                                  format: () => `${ui.pitchHz} Hz`,
                                  onChange: ii => {
                                    Ui({
                                      pitchHz: nW(qW, ii)
                                    })
                                  }
                                }), (0, Zi.jsx)(bR, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: ui.syllableMs,
                                  format: VW,
                                  onChange: ii => {
                                    Ui({
                                      syllableMs: ii
                                    })
                                  }
                                }), (0, Zi.jsx)(bR, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: ui.volume,
                                  onChange: ii => {
                                    Ui({
                                      volume: ii
                                    })
                                  }
                                })]
                              }), (0, Zi.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Zi.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Zi.jsx)(bR, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: ui.durationMs,
                                  format: VW,
                                  onChange: ii => {
                                    Ui({
                                      durationMs: ii
                                    })
                                  }
                                }), (0, Zi.jsx)(bR, {
                                  label: "Fade in",
                                  min: 0,
                                  max: ei.durationMs,
                                  step: 1,
                                  value: ei.attackMs,
                                  format: VW,
                                  onChange: ii => {
                                    Ui({
                                      attackMs: ii
                                    })
                                  }
                                }), (0, Zi.jsx)(bR, {
                                  label: "Fade out",
                                  min: 0,
                                  max: ei.durationMs - ei.attackMs,
                                  step: 1,
                                  value: ei.releaseMs,
                                  format: VW,
                                  onChange: ii => {
                                    Ui({
                                      releaseMs: ii
                                    })
                                  }
                                }), (0, Zi.jsx)(bR, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: ui.glideSemitones,
                                  format: HW,
                                  onChange: ii => {
                                    Ui({
                                      glideSemitones: ii
                                    })
                                  }
                                }), (0, Zi.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Zi.jsx)(TW.d, {
                                    checked: null !== ui.lowpassHz,
                                    onChange: ii => {
                                      Ui({
                                        lowpassHz: ii.target.checked ? kW : null
                                      })
                                    }
                                  }), (0, Zi.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== ui.lowpassHz && (0, Zi.jsx)(bR, {
                                  label: "Filter",
                                  min: 0,
                                  max: jW(gW, rW),
                                  step: .1,
                                  value: jW(gW, ui.lowpassHz),
                                  format: () => `${ui.lowpassHz} Hz`,
                                  onChange: ii => {
                                    Ui({
                                      lowpassHz: nW(gW, ii)
                                    })
                                  }
                                })]
                              }), (0, Zi.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Zi.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), EW.map((ii => {
                                  let {
                                    key: ei,
                                    label: Ri,
                                    max: Wi
                                  } = ii;
                                  return (0, Zi.jsx)(bR, {
                                    label: Ri,
                                    min: 0,
                                    max: Wi,
                                    step: .1,
                                    value: ui.intonation[ei],
                                    format: HW,
                                    onChange: ii => {
                                      Ui({
                                        intonation: {
                                          ...ui.intonation,
                                          [ei]: ii
                                        }
                                      })
                                    }
                                  }, ei)
                                }))]
                              })]
                            })
                          }
                          const NW = Object.keys(dW.l),
                            yW = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function KW(ii) {
                            var ui;
                            const Ui = JSON.stringify((0, dW.m)(ii));
                            return null !== (ui = NW.find((ii => JSON.stringify((0, dW.m)(dW.l[ii])) === Ui))) && void 0 !== ui ? ui : null
                          }

                          function cW(ii) {
                            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof ii || null === ii) return JSON.stringify(ii);
                            return `{\n${Object.entries(ii).map((ii=>{let[Ui,ei]=ii;return`${ui}    ${Ui}: ${cW(ei,`${ui}    `)},`})).join("\n")}\n${ui}}`
                          }

                          function oW(ii, ui, Ui) {
                            const ei = KW(ii),
                              Ri = [`    line: ${JSON.stringify(ui)},`];
                            return Ui && Ri.push(`    speakerName: ${JSON.stringify(Ui)},`), Ri.push("    voice,"), `const voice = ${ei?JSON.stringify(ei):cW((0,dW.m)(ii))}\n\napi.setClientOption(playerId, "dialogue", {\n${Ri.join("\n")}\n})`
                          }
                          const FW = 400,
                            xW = 90;
                          let aW = null;

                          function AW(ii, ui, Ui) {
                            return aW ??= new AudioContext, aW.resume(), (0, tW.e)(aW, aW.destination, ii, ui, Ui, (() => {}))
                          }

                          function MW() {
                            const [ii, ui] = (0, ei.useState)(dW.l.regular), [Ui, Ri] = (0, ei.useState)(yW[0]), [mi, li] = (0, ei.useState)("Innkeeper"), [Gi, Ii] = (0, ei.useState)(0), vi = UR((ii => ii.volume)), Si = (0, ei.useRef)(null), Pi = (0, ei.useRef)(0), Di = (0, ei.useRef)(0), Xi = () => {
                              var ii;
                              null === (ii = Si.current) || void 0 === ii || ii.call(Si), Si.current = null
                            };
                            (0, ei.useEffect)((() => () => {
                              var ii;
                              null === (ii = Si.current) || void 0 === ii || ii.call(Si), window.clearTimeout(Pi.current)
                            }), []);
                            const zi = (0, ei.useMemo)((() => ({
                                line: Ui,
                                speakerName: mi || void 0,
                                voice: ii
                              })), [Ui, mi, ii]),
                              Yi = (0, ei.useRef)(zi);
                            Yi.current = zi;
                            const si = KW(ii),
                              Oi = ii => {
                                window.clearTimeout(Pi.current), Xi();
                                const {
                                  plan: ui,
                                  synth: Ui
                                } = (0, OW.c)(ii);
                                Ui && (Si.current = AW(Ui, ui.blips, vi)), Ii((ii => ii + 1))
                              },
                              ti = oW(ii, Ui, mi);
                            return (0, Zi.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Zi.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Zi.jsxs)("div", {
                                  children: [(0, Zi.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Zi.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Zi.jsx)(di, {
                                  text: ti,
                                  label: "Copy code"
                                })]
                              }), (0, Zi.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [NW.map((ii => (0, Zi.jsx)("button", {
                                  type: "button",
                                  className: Wi()("DocsVariantChip", {
                                    Active: si === ii
                                  }),
                                  "aria-pressed": si === ii,
                                  onClick: () => {
                                    (ii => {
                                      const Ui = dW.l[ii];
                                      ui(Ui), Oi({
                                        ...zi,
                                        voice: Ui
                                      })
                                    })(ii)
                                  },
                                  children: ii
                                }, ii))), !si && (0, Zi.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Zi.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Zi.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Zi.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Zi.jsx)(sW.c, {
                                      display: zi
                                    }, Gi)
                                  }), (0, Zi.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: ii => {
                                      ii.preventDefault(), Oi(zi)
                                    },
                                    children: [(0, Zi.jsx)("input", {
                                      value: Ui,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: ii => {
                                        Ri(ii.target.value)
                                      }
                                    }), (0, Zi.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Zi.jsx)(Qi, {
                                        name: "play"
                                      }), (0, Zi.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Zi.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: yW.map((ii => (0, Zi.jsx)("button", {
                                      type: "button",
                                      className: Wi()("DocsVariantChip", {
                                        Active: Ui === ii
                                      }),
                                      onClick: () => {
                                        var ui;
                                        Ri(ui = ii), Oi({
                                          ...zi,
                                          line: ui
                                        })
                                      },
                                      children: ii
                                    }, ii)))
                                  }), (0, Zi.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Zi.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Zi.jsx)("input", {
                                      value: mi,
                                      placeholder: "No name",
                                      onChange: ii => {
                                        li(ii.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Zi.jsx)(fW, {
                                  synth: ii,
                                  onChange: Ui => {
                                    const ei = {
                                      ...ii,
                                      ...Ui
                                    };
                                    ui(ei);
                                    const Ri = {
                                        ...zi,
                                        voice: ei
                                      },
                                      Wi = performance.now();
                                    if (Wi - Di.current >= xW) {
                                      Di.current = Wi, Xi();
                                      const ii = (0, OW.c)(Ri).plan.blips[0];
                                      ii && (Si.current = AW((0, dW.m)(ei), [{
                                        ...ii,
                                        atMs: 0
                                      }], vi))
                                    }
                                    window.clearTimeout(Pi.current), Pi.current = window.setTimeout((() => {
                                      Oi(Yi.current)
                                    }), FW)
                                  }
                                })]
                              }), (0, Zi.jsx)(Vi, {
                                code: ti,
                                lang: "ts"
                              })]
                            })
                          }
                          var bW = Ui(8201);
                          const JW = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            wW = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            BW = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${wW}`, "g"), bW.l],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, bW.l]
                            ];

                          function pW(ii) {
                            return `${ii.pageId}#${ii.anchor}`
                          }
                          let LW, CW, im;

                          function um(ii) {
                            const ui = (0, Hi.m)(ii),
                              Ui = new Set;
                            for (const [, , ei] of ui.matchAll(Hi.g)) {
                              const ii = ei.startsWith("#") ? Vu(ei) : null,
                                ui = ii ? pW({
                                  pageId: ii.page.id,
                                  anchor: ii.anchor
                                }) : null;
                              null !== ui && (LW || (LW = new Set(hu.flatMap((ii => zu(ii.layout) ? ju(ii).sections.map((ui => pW({
                                pageId: ii.id,
                                anchor: ui.heading.anchor
                              }))) : [])))), LW).has(ui) && Ui.add(ui)
                            }
                            for (const [, , ei] of ui.matchAll(JW)) {
                              const ii = UU(ei);
                              ii && Ui.add(pW(ii))
                            }
                            return Ui
                          }

                          function Um(ii, ui) {
                            const Ui = new Set,
                              ei = function(ii) {
                                return ii.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(ii);
                            for (const [, Ri] of ei.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Ui.add(Ri);
                            for (const [Ri, Wi] of BW)
                              for (const [, ii] of(0, bW.d)(ei, Ri, Wi)) ui.has(ii) && Ui.add(ii);
                            return Ui
                          }

                          function em(ii, ui, Ui, ei) {
                            const Ri = ii.get(ui);
                            Ri ? !ei && Ri.some((ii => ii.pageId === Ui.pageId)) || Ri.push(Ui) : ii.set(ui, [Ui])
                          }
                          const Rm = /^[A-Za-z_$][\w$]*$/;

                          function Wm(ii) {
                            return Rm.test(ii.name) ? ii.name : "options"
                          }

                          function mm(ii, ui) {
                            const Ui = ii.params.map(Wm).join(", ");
                            return ui ? `${ii.name} = (${Ui}) => {\n\t\n}` : `api.${ii.name}(${Ui})`
                          }

                          function lm(ii) {
                            let {
                              method: ui,
                              isCallback: Ui
                            } = ii;
                            return (0, Zi.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Zi.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Ui ? (0, Zi.jsxs)(Zi.Fragment, {
                                  children: [(0, Zi.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: ui.name
                                  }), (0, Zi.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Zi.jsxs)(Zi.Fragment, {
                                  children: [(0, Zi.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Zi.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: ui.name
                                  }), (0, Zi.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), ui.params.map(((ii, Ui) => (0, Zi.jsxs)(ei.Fragment, {
                                  children: [Ui > 0 && (0, Zi.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Zi.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${ui.name}-${Wm(ii)}`,
                                    children: ii.name
                                  })]
                                }, ii.name))), (0, Zi.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Ui ? ") => " : ")"
                                }), Ui && !ui.returns && (0, Zi.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), ui.returns && ui.returns.type && (0, Zi.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Ui && (0, Zi.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Zi.jsx)(zU, {
                                  type: ui.returns.type
                                })]
                              })]
                            })
                          }

                          function Gm(ii) {
                            let {
                              title: ui,
                              references: Ui
                            } = ii;
                            const Ri = (0, ei.useContext)(RU);
                            return (0, Zi.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Zi.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: ui
                              }), Ui.map((ii => (0, Zi.jsx)(mi.d, {
                                to: Eu(Ri, ru(ii.pageId), ii.anchor),
                                children: ii.label
                              }, `${ii.pageId}#${ii.anchor}`)))]
                            })
                          }

                          function Im(ii) {
                            var ui, Ui;
                            let {
                              pageId: ei,
                              anchor: Ri
                            } = ii;
                            const Wi = pW({
                                pageId: ei,
                                anchor: Ri
                              }),
                              mi = null !== (ui = function() {
                                if (!im) {
                                  im = new Map;
                                  const ei = new Set(hu.filter((ii => "callbacks" === ii.layout)).flatMap((ii => ju(ii).sections.map((ii => ii.heading.text)))));
                                  for (const Ri of hu)
                                    if (("article" === Ri.layout || "snippets" === Ri.layout) && "codeApi" === Ri.section)
                                      for (const Wi of (0, Hi.w)(ju(Ri)))
                                        for (const {
                                            code: mi
                                          }
                                          of(0, Hi.n)(Wi.blocks))
                                          for (const li of Um(mi, ei)) {
                                            const ei = uU().get(li);
                                            if (ei) {
                                              var ii, ui, Ui;
                                              const mi = {
                                                pageId: Ri.id,
                                                anchor: null !== (ii = null === (ui = Wi.heading) || void 0 === ui ? void 0 : ui.anchor) && void 0 !== ii ? ii : "",
                                                label: null !== (Ui = Ri.navTitle) && void 0 !== Ui ? Ui : Ri.title
                                              };
                                              em(im, pW(ei), mi, !1)
                                            }
                                          }
                                }
                                return im
                              }().get(Wi)) && void 0 !== ui ? ui : [],
                              li = null !== (Ui = function() {
                                if (!CW) {
                                  CW = new Map;
                                  const ii = ru("changelog");
                                  for (const ui of ju(ii).sections) {
                                    const Ui = new Set(ui.blocks.flatMap((ii => [...um(ii)])));
                                    for (const ei of Ui) {
                                      const Ui = {
                                        pageId: ii.id,
                                        anchor: ui.heading.anchor,
                                        label: ui.heading.text
                                      };
                                      em(CW, ei, Ui, !0)
                                    }
                                  }
                                }
                                return CW
                              }().get(Wi)) && void 0 !== Ui ? Ui : [];
                            return 0 === mi.length && 0 === li.length ? null : (0, Zi.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [mi.length > 0 && (0, Zi.jsx)(Gm, {
                                title: "Used in",
                                references: mi
                              }), li.length > 0 && (0, Zi.jsx)(Gm, {
                                title: "Changelog",
                                references: li
                              })]
                            })
                          }

                          function Sm(ii) {
                            let {
                              method: ui,
                              pageId: Ui,
                              anchor: ei,
                              isCallback: Ri
                            } = ii;
                            const Wi = Ri ? void 0 : pu().get(ui.name),
                              mi = ui.description.length > 0 || null === Wi || void 0 === Wi || !Wi.description ? ui.description : (0, Hi.z)(Wi.description);
                            return (0, Zi.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Zi.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Zi.jsx)(ue, {
                                  level: 2,
                                  text: ui.name,
                                  anchor: ei,
                                  className: "DocsCardTitle"
                                }), (0, Zi.jsx)(di, {
                                  text: mm(ui, Ri),
                                  label: Ri ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Zi.jsx)(lm, {
                                method: ui,
                                isCallback: Ri
                              }), Wi && null !== Wi.deprecation && (0, Zi.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Zi.jsx)("strong", {
                                  children: "Deprecated"
                                }), Wi.deprecation && (0, Zi.jsxs)(Zi.Fragment, {
                                  children: [": ", (0, Zi.jsx)(ZU, {
                                    text: (li = Wi.deprecation, (0, bW.u)(li, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, bW.j)("`\\w"), (ii => {
                                      let [ui] = ii;
                                      return uU().has(ui) ? `\`${ui}\`` : ui
                                    })))
                                  })]
                                })]
                              }), mi.length > 0 && (0, Zi.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Zi.jsx)(We, {
                                  blocks: mi
                                })
                              }), ui.params.length > 0 && (0, Zi.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Zi.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Zi.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: ui.params.map((ii => (0, Zi.jsxs)("div", {
                                    id: `${ui.name}-${Wm(ii)}`,
                                    className: "DocsParam",
                                    children: [(0, Zi.jsxs)("dt", {
                                      children: [(0, Zi.jsx)("code", {
                                        className: "DocsParamName",
                                        children: ii.name
                                      }), (0, Zi.jsx)(zU, {
                                        type: ii.type
                                      })]
                                    }), ii.description && (0, Zi.jsx)("dd", {
                                      children: (0, Zi.jsx)(ZU, {
                                        text: ii.description
                                      })
                                    })]
                                  }, ii.name)))
                                })]
                              }), ui.returns && (ui.returns.type || ui.returns.description.length > 0) && (0, Zi.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Zi.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Zi.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [ui.returns.type && (0, Zi.jsx)(zU, {
                                    type: ui.returns.type
                                  }), ui.returns.description.length > 0 && (0, Zi.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Zi.jsx)(We, {
                                      blocks: ui.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Zi.jsx)(Im, {
                                pageId: Ui,
                                anchor: ei
                              })]
                            });
                            var li
                          }

                          function Pm(ii) {
                            var ui;
                            return null !== ii.defaultValue && "undefined" !== ii.defaultValue ? ii.defaultValue : null !== (ui = ii.example) && void 0 !== ui ? ui : "value"
                          }

                          function Dm(ii) {
                            let {
                              setting: ui,
                              pageId: Ui,
                              anchor: ei,
                              setterSnippet: Ri
                            } = ii;
                            const Wi = null === ui.defaultValue ? null : IU(ui.defaultValue);
                            return (0, Zi.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Zi.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Zi.jsx)(ue, {
                                  level: 2,
                                  text: ui.name,
                                  anchor: ei,
                                  className: "DocsCardTitle"
                                }), (0, Zi.jsx)(di, {
                                  text: Ri(ui.name, Pm(ui)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Zi.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Zi.jsxs)("div", {
                                  children: [(0, Zi.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Zi.jsx)("dd", {
                                    children: (0, Zi.jsx)(zU, {
                                      type: ui.type
                                    })
                                  })]
                                }), null !== ui.defaultValue && (0, Zi.jsxs)("div", {
                                  children: [(0, Zi.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Zi.jsx)("dd", {
                                    children: (0, Zi.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Wi && (0, Zi.jsx)(vU, {
                                        colour: Wi
                                      }), ui.defaultValue]
                                    })
                                  })]
                                }), null !== ui.example && (0, Zi.jsxs)("div", {
                                  children: [(0, Zi.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Zi.jsx)("dd", {
                                    children: (0, Zi.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: ui.example
                                    })
                                  })]
                                })]
                              }), ui.description.length > 0 && (0, Zi.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Zi.jsx)(We, {
                                  blocks: ui.description
                                })
                              }), (0, Zi.jsx)(Im, {
                                pageId: Ui,
                                anchor: ei
                              })]
                            })
                          }

                          function Zm(ii) {
                            let {
                              section: ui
                            } = ii;
                            return (0, Zi.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Zi.jsx)(ue, {
                                level: 2,
                                text: ui.heading.text,
                                anchor: ui.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Zi.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Zi.jsx)(We, {
                                  blocks: ui.blocks
                                })
                              })]
                            })
                          }

                          function Xm(ii) {
                            let {
                              section: ui
                            } = ii;
                            return (0, Zi.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Zi.jsx)(ue, {
                                level: ui.heading.level,
                                text: ui.heading.text,
                                anchor: ui.heading.anchor
                              }), (0, Zi.jsx)(We, {
                                blocks: ui.blocks
                              })]
                            })
                          }
                          var Qm = Ui(2373);

                          function zm(ii) {
                            let {
                              action: ui,
                              detail: Ui
                            } = ii;
                            return (0, Zi.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [ui, (0, Zi.jsx)("span", {
                                className: "DocsActionDetail",
                                children: Ui
                              })]
                            })
                          }

                          function Ym(ii) {
                            let {
                              label: ui,
                              fileName: Ui,
                              detail: ei,
                              blob: Ri
                            } = ii;
                            return (0, Zi.jsx)(zm, {
                              action: (0, Zi.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, Qm.c)(Ri(), Ui)
                                },
                                "aria-label": `Download ${Ui}`,
                                children: [(0, Zi.jsx)(Qi, {
                                  name: "layers"
                                }), (0, Zi.jsx)("span", {
                                  children: ui
                                })]
                              }),
                              detail: (0, Zi.jsxs)(Zi.Fragment, {
                                children: [(0, Zi.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: Ui
                                }), ei && (0, Zi.jsx)("span", {
                                  children: ei
                                })]
                              })
                            })
                          }

                          function dm(ii) {
                            let {
                              title: ui,
                              downloads: Ui
                            } = ii;
                            return (0, Zi.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Zi.jsx)(ue, {
                                level: 2,
                                text: ui,
                                anchor: (0, Hi.s)(ui)
                              }), Ui.map((ii => (0, Zi.jsx)(Ym, {
                                label: ii.name,
                                fileName: ii.fileName,
                                detail: ii.detail,
                                blob: ii.blob
                              }, ii.fileName)))]
                            })
                          }

                          function sm() {
                            const [ii, ui] = (0, ei.useState)(null), [Ri, Wi] = (0, ei.useState)(!1);
                            return (0, ei.useEffect)((() => {
                              let ii = !1;
                              return Ui.e(173).then((() => Ui(42973))).then((Ui => {
                                const ei = Ui.getShaderKitDownloads();
                                ii || ui(ei)
                              })).catch((ui => {
                                console.error("Could not load the shader pack downloads", ui), ii || Wi(!0)
                              })), () => {
                                ii = !0
                              }
                            }), []), Ri ? (0, Zi.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : ii ? (0, Zi.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, Zi.jsx)(dm, {
                                title: "Packs",
                                downloads: ii.packs
                              }), (0, Zi.jsx)(dm, {
                                title: "Presets",
                                downloads: ii.presets
                              }), (0, Zi.jsx)(dm, {
                                title: "API files",
                                downloads: ii.apiFiles
                              })]
                            }) : (0, Zi.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var Om = Ui(8208);

                          function tm() {
                            return (0, Zi.jsx)(zm, {
                              action: (0, Zi.jsxs)(mi.d, {
                                className: "DocsActionButton",
                                to: Om.Z,
                                children: [(0, Zi.jsx)(Qi, {
                                  name: "sparkle"
                                }), (0, Zi.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function Tm() {
                            const ii = Mi(),
                              ui = (0, IR.d)(),
                              [Ui, Ri] = (0, ei.useState)(OR),
                              mi = (0, ei.useMemo)((() => ii.map((ii => ii.name))), [ii]),
                              {
                                filter: li,
                                setFilter: Gi,
                                targetName: Ii
                              } = sR(mi, bi),
                              vi = li.trim().toLowerCase(),
                              Si = (0, ei.useMemo)((() => vi ? ii.filter((ii => [ii.name, ii.file, ii.blocks].some((ii => ii.toLowerCase().includes(vi))))) : ii), [ii, vi]);
                            return (0, Zi.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, Zi.jsx)(Ym, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([oi], {
                                  type: "text/markdown"
                                })
                              }), (0, Zi.jsx)(Se, {
                                className: "DocsFilterBar",
                                value: li,
                                placeholder: `Search ${ii.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: ii => {
                                  Gi(ii), Ri(OR)
                                },
                                count: vi ? {
                                  visible: Si.length,
                                  total: ii.length
                                } : null
                              }), (0, Zi.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: Si.slice(0, Ui).map((ii => {
                                  var Ui;
                                  const ei = null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.getBlockTextureUrl(ii.file)) && void 0 !== Ui ? Ui : null;
                                  return (0, Zi.jsxs)("div", {
                                    id: bi(ii.name),
                                    className: Wi()("DocsCatalogueTile", {
                                      Linked: ii.name === Ii
                                    }),
                                    children: [(0, Zi.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: ei && (0, Zi.jsx)(TR, {
                                        src: ei
                                      })
                                    }), (0, Zi.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: ii.name,
                                      children: [(0, Zi.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: Fi
                                      }), ii.name.slice(Fi.length)]
                                    }), (0, Zi.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [ii.file, ii.frames && ` (${ii.frames})`]
                                    }), ii.blocks && (0, Zi.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: ii.blocks
                                    }), (0, Zi.jsx)(di, {
                                      text: ii.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ii.name)
                                }))
                              }), Si.length > Ui && (0, Zi.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Ri(Si.length)
                                },
                                children: ["Show all ", Si.length]
                              }), 0 === Si.length && (0, Zi.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function qm(ii) {
                            let {
                              section: ui,
                              query: Ui
                            } = ii;
                            const {
                              intro: ei
                            } = Wu(ui);
                            return (0, Zi.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, Zi.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, Zi.jsx)(ue, {
                                  level: ui.heading.level,
                                  text: ui.heading.text,
                                  anchor: ui.heading.anchor
                                }), (!Ui || mu("", ei, Ui)) && (0, Zi.jsx)(We, {
                                  blocks: ei
                                })]
                              }), lu(ui, Ui).map((ii => (0, Zi.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, Zi.jsx)(ue, {
                                  level: 3,
                                  text: ii.heading.text,
                                  anchor: ii.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, Zi.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, Zi.jsx)(We, {
                                    blocks: ii.blocks
                                  })
                                })]
                              }, ii.heading.anchor)))]
                            })
                          }
                          const hm = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function gm(ii) {
                            var ui, Ui;
                            return null !== (ui = null === (Ui = ii.cardKind) || void 0 === Ui ? void 0 : Ui.many) && void 0 !== ui ? ui : hm[ii.layout]
                          }

                          function rm(ii, ui, Ui) {
                            return "wgsl" !== ii.layout ? ui.length : ui.reduce(((ii, ui) => ii + lu(ui, Ui).length), 0)
                          }

                          function km(ii) {
                            let {
                              page: ui,
                              section: Ui,
                              query: ei
                            } = ii;
                            if ("wgsl" === ui.layout) return (0, Zi.jsx)(qm, {
                              section: Ui,
                              query: ei
                            });
                            if ("methods" === ui.layout || "callbacks" === ui.layout) return (0, Zi.jsx)(Sm, {
                              method: Xe(Ui),
                              pageId: ui.id,
                              anchor: Ui.heading.anchor,
                              isCallback: "callbacks" === ui.layout
                            });
                            if ("settings" === ui.layout) {
                              const ii = function(ii) {
                                const ui = {
                                  name: ii.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const ei of ii.blocks) {
                                  var Ui;
                                  if (Ze(ei)) continue;
                                  const ii = "paragraph" === ei.kind ? ei.text.match(Qe) : null;
                                  if (!ii) {
                                    ui.description.push(ei);
                                    continue
                                  }
                                  const Ri = null !== (Ui = De(ii[2])) && void 0 !== Ui ? Ui : ii[2];
                                  "Type" === ii[1] ? ui.type = Ri : "Default" === ii[1] ? ui.defaultValue = Ri : "" !== Ri && (ui.example = Ri)
                                }
                                return ui.type ? ui : null
                              }(Ui);
                              if (ii) return (0, Zi.jsx)(Dm, {
                                setting: ii,
                                pageId: ui.id,
                                anchor: Ui.heading.anchor,
                                setterSnippet: ui.setterSnippet
                              })
                            }
                            return "snippets" === ui.layout ? (0, Zi.jsx)(Zm, {
                              section: Ui
                            }) : "changelog" === ui.layout ? (0, Zi.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Zi.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Zi.jsx)(ue, {
                                  level: 2,
                                  text: Ui.heading.text,
                                  anchor: Ui.heading.anchor
                                })
                              }), (0, Zi.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Zi.jsx)(We, {
                                  blocks: ze(Ui.blocks)
                                })
                              })]
                            }) : ui.gallery ? (0, Zi.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Zi.jsx)(ue, {
                                level: Ui.heading.level,
                                text: Ui.heading.text,
                                anchor: Ui.heading.anchor
                              }), (0, Zi.jsx)(zR, {
                                kind: ui.gallery,
                                content: ju(ui),
                                blocks: Ui.blocks
                              })]
                            }) : (0, Zi.jsx)(Xm, {
                              section: Ui
                            })
                          }

                          function jm(ii) {
                            var ui, Ui, Ri;
                            let {
                              page: Wi,
                              onTocChange: mi
                            } = ii;
                            const li = ju(Wi),
                              [Gi, Ii] = (0, ei.useState)(""),
                              vi = "article" !== Wi.layout,
                              Si = Ge(Wi.gallery) ? Wi.gallery : null,
                              Pi = null !== Si,
                              Di = Gi.trim().toLowerCase(),
                              Xi = (0, ei.useRef)(null),
                              Qi = (0, ei.useCallback)((ii => {
                                var ui;
                                null === (ui = Xi.current) || void 0 === ui || ui.preview(ii)
                              }), []),
                              zi = (0, ei.useMemo)((() => {
                                if (!Wi.hasParticlePlayground) return [];
                                const ii = Oe(li.intro).find((ii => "names" === ii.kind && !ii.names.some((ii => null !== ne(ii.name)))));
                                return "names" === (null === ii || void 0 === ii ? void 0 : ii.kind) ? ii.names.map((ii => ii.name)) : []
                              }), [Wi, li]),
                              Yi = (0, ei.useMemo)((() => {
                                if (!Wi.hasTextPlayground) return [];
                                const ii = li.sections.flatMap((ii => ii.blocks.flatMap((ii => {
                                  var ui;
                                  return (null !== (ui = se(ii)) && void 0 !== ui ? ui : []).flatMap((ii => nU(ii.name) ? [ii.name] : []))
                                }))));
                                return [...new Set(ii)]
                              }), [Wi, li]),
                              di = (0, ei.useMemo)((() => Di ? li.sections.filter((ii => mu(ii.heading.text, ii.blocks, Di))) : li.sections), [li, Di]),
                              si = (0, ei.useMemo)((() => function(ii, ui) {
                                let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return ii.hasTextureCatalogue ? [] : "wgsl" === ii.layout ? ui.flatMap((ii => {
                                  const ui = lu(ii, Ui).map((ii => ({
                                    anchor: ii.heading.anchor,
                                    text: ii.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: ii.heading.anchor,
                                    text: ii.heading.text,
                                    level: 2
                                  }, ...ui]
                                })) : "article" !== ii.layout ? ui.map((ii => ({
                                  anchor: ii.heading.anchor,
                                  text: ii.heading.text,
                                  level: 2
                                }))) : ui.flatMap((ii => {
                                  const ui = ii.blocks.flatMap((ii => "heading" === ii.kind && 3 === ii.level ? [{
                                    anchor: ii.anchor,
                                    text: ii.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: ii.heading.anchor,
                                    text: ii.heading.text,
                                    level: 2
                                  }, ...ui]
                                }))
                              }(Wi, di, Di)), [Wi, di, Di]),
                              Oi = rm(Wi, li.sections, ""),
                              ti = null !== (ui = Wi.childPageIds) && void 0 !== ui ? ui : Wi.cardPageIds;
                            return (0, ei.useEffect)((() => {
                              mi(si)
                            }), [si, mi]), (0, Zi.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Zi.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Zi.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [li.title || Wi.title, Wi.badge && (0, Zi.jsx)(tU, {
                                    label: Wi.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, Zi.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (Ui = null === (Ri = Wi.badge) || void 0 === Ri ? void 0 : Ri.note) && void 0 !== Ui ? Ui : Wi.summary
                                }), (0, Zi.jsx)(aR, {
                                  page: Wi
                                }), vi && (0, Zi.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Zi.jsxs)("span", {
                                    children: [(0, Zi.jsx)("strong", {
                                      children: Oi
                                    }), " ", gm(Wi)]
                                  })
                                })]
                              }), "" === Wi.slug && (0, Zi.jsx)(dR, {}), Si && (0, Zi.jsx)(qR, {
                                kind: Si
                              }, Si), Wi.hasParticlePlayground && (0, Zi.jsx)(UW, {
                                ref: Xi,
                                textures: zi
                              }), !Pi && li.intro.length > 0 && (0, Zi.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Wi.gallery ? (0, Zi.jsx)(vR.Provider, {
                                  value: Wi.hasParticlePlayground ? Qi : null,
                                  children: (0, Zi.jsx)(zR, {
                                    kind: Wi.gallery,
                                    content: li,
                                    blocks: li.intro
                                  })
                                }) : (0, Zi.jsx)(We, {
                                  blocks: ze(li.intro)
                                })
                              }), Wi.hasShaderPackBrowse && (0, Zi.jsx)(tm, {}), Wi.hasTextPlayground && (0, Zi.jsx)(YW, {
                                fontAwesomeIcons: Yi
                              }), Wi.hasVoicePlayground && (0, Zi.jsx)(MW, {}), ti && (0, Zi.jsx)(dR, {
                                cards: ti.map((ii => ({
                                  pageId: ii
                                }))),
                                label: Wi.title
                              }), Wi.hasTextureCatalogue && (0, Zi.jsx)(Tm, {}), Wi.hasShaderDownloads && (0, Zi.jsx)(sm, {}), vi && (0, Zi.jsx)(Se, {
                                className: "DocsFilterBar",
                                value: Gi,
                                placeholder: `Filter ${Oi} ${gm(Wi)}\u2026`,
                                label: `Filter ${gm(Wi)}`,
                                onChange: Ii,
                                count: Di ? {
                                  visible: rm(Wi, di, Di),
                                  total: Oi
                                } : null
                              }), !Pi && !Wi.hasTextureCatalogue && (0, Zi.jsxs)("div", {
                                className: `DocsSections Layout-${Wi.layout}`,
                                children: [di.map((ii => (0, Zi.jsx)(km, {
                                  page: Wi,
                                  section: ii,
                                  query: Di
                                }, ii.heading.anchor))), Di && 0 === di.length && (0, Zi.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", gm(Wi), " match \u201c", Gi, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const nm = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function Vm(ii) {
                            let {
                              entry: ui,
                              isActive: Ui,
                              onNavigate: ei,
                              label: Ri,
                              children: mi
                            } = ii;
                            return (0, Zi.jsx)("a", {
                              href: `#${ui.anchor}`,
                              "aria-label": Ri,
                              className: Wi()(`Level${ui.level}`, {
                                Active: Ui
                              }),
                              "aria-current": Ui ? "location" : void 0,
                              onClick: ii => {
                                ii.preventDefault(), ei(ui.anchor)
                              },
                              children: mi
                            })
                          }

                          function Hm(ii) {
                            let {
                              toc: ui,
                              activeAnchor: Ui,
                              onNavigate: Ri
                            } = ii;
                            const mi = Math.max(0, ui.findIndex((ii => ii.anchor === Ui))),
                              li = (0, ei.useRef)(null),
                              Gi = (0, ei.useRef)(!1);
                            (0, ei.useEffect)((() => {
                              var ii, Ui;
                              const ei = null === (ii = li.current) || void 0 === ii ? void 0 : ii.closest(".DocsToc"),
                                Ri = null === (Ui = li.current) || void 0 === Ui ? void 0 : Ui.querySelector(".DocsTimelineNotch.Active");
                              if (!ei || !Ri) return;
                              let Wi = 0;
                              if (mi === ui.length - 1) Wi = ei.scrollHeight;
                              else if (mi > 0) {
                                const ii = ei.getBoundingClientRect(),
                                  ui = Ri.getBoundingClientRect();
                                Wi = ei.scrollTop + ui.top + ui.height / 2 - (ii.top + ei.clientHeight / 2)
                              }
                              ei.scrollTo({
                                top: Wi,
                                behavior: Gi.current ? "smooth" : "auto"
                              }), Gi.current = !0
                            }), [mi, ui.length]);
                            const Ii = [];
                            return ui.forEach(((ii, ui) => {
                              var Ui, ei, Ri;
                              const Wi = function(ii) {
                                  const ui = ii.trim().match(nm);
                                  return ui ? {
                                    day: ui[1],
                                    month: `${ui[2]} ${ui[3]}`
                                  } : null
                                }(ii.text),
                                mi = null !== (Ui = null === Wi || void 0 === Wi ? void 0 : Wi.month) && void 0 !== Ui ? Ui : null;
                              null !== mi && (null === (ei = Ii.at(-1)) || void 0 === ei ? void 0 : ei.month) === mi || Ii.push({
                                month: mi,
                                entries: []
                              }), Ii.at(-1).entries.push({
                                entry: ii,
                                day: null !== (Ri = null === Wi || void 0 === Wi ? void 0 : Wi.day) && void 0 !== Ri ? Ri : null,
                                index: ui
                              })
                            })), (0, Zi.jsx)("ol", {
                              ref: li,
                              className: "DocsTimeline",
                              children: Ii.map((ii => {
                                let {
                                  month: ui,
                                  entries: Ui
                                } = ii;
                                return (0, Zi.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [ui && (0, Zi.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: ui
                                  }), (0, Zi.jsx)("ol", {
                                    children: Ui.map((ii => {
                                      let {
                                        entry: ui,
                                        day: Ui,
                                        index: ei
                                      } = ii;
                                      return (0, Zi.jsx)("li", {
                                        className: Wi()("DocsTimelineNotch", {
                                          Passed: ei < mi,
                                          Active: ei === mi
                                        }),
                                        children: (0, Zi.jsx)(Vm, {
                                          entry: ui,
                                          isActive: ei === mi,
                                          onNavigate: Ri,
                                          label: ui.text,
                                          children: (0, Zi.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Ui && void 0 !== Ui ? Ui : ui.text
                                          })
                                        })
                                      }, ui.anchor)
                                    }))
                                  })]
                                }, Ui[0].entry.anchor)
                              }))
                            })
                          }

                          function Em(ii) {
                            let {
                              isChangelog: ui,
                              toc: Ui,
                              activeAnchor: ei,
                              onNavigate: Ri
                            } = ii;
                            return 0 === Ui.length ? null : (0, Zi.jsxs)(Zi.Fragment, {
                              children: [(0, Zi.jsx)("div", {
                                className: "DocsTocTitle",
                                children: ui ? "Updates" : "On this page"
                              }), ui ? (0, Zi.jsx)(Hm, {
                                toc: Ui,
                                activeAnchor: ei,
                                onNavigate: Ri
                              }) : (0, Zi.jsx)("ul", {
                                children: Ui.map((ii => (0, Zi.jsx)("li", {
                                  children: (0, Zi.jsx)(Vm, {
                                    entry: ii,
                                    isActive: ii.anchor === ei,
                                    onNavigate: Ri,
                                    children: ii.text.replace(/`/g, "")
                                  })
                                }, ii.anchor)))
                              })]
                            })
                          }
                          const fm = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            Nm = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            ym = 20,
                            Km = 10,
                            cm = 40,
                            om = 120,
                            Fm = new Map;

                          function xm(ii) {
                            if (ii.hasTextureCatalogue) return Mi().map((ui => ({
                              page: ii,
                              anchor: bi(ui.name),
                              title: ui.name,
                              kind: "Texture",
                              text: ui.blocks,
                              listedUnder: ii.title
                            })));
                            const ui = ii.gallery;
                            if (!ui) return [];
                            if (Ge(ui)) return function(ii) {
                              return ve(ii).entries.map((ii => ii.name))
                            }(ui).map((Ui => ({
                              page: ii,
                              anchor: Te(ui, Ui),
                              title: Ui,
                              kind: Nm[ui],
                              text: "",
                              listedUnder: ii.title
                            })));
                            const Ui = ju(ii);
                            return (0, Hi.w)(Ui).flatMap((ei => {
                              const Ri = ei.heading ? `${ii.title} \u203a ${ei.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ii.title;
                              return he(ui, Ui, ei.blocks).flatMap((Ui => "names" !== Ui.kind ? [] : Ui.names.map((ei => {
                                const Wi = Ui.isSongs ? "Song" : Nm[ui];
                                return {
                                  page: ii,
                                  anchor: ei.anchor,
                                  title: ei.name,
                                  kind: Wi,
                                  text: "",
                                  listedUnder: Ri
                                }
                              }))))
                            }))
                          }

                          function am(ii) {
                            return ii.filter((ii => "paragraph" === ii.kind)).map(Hi.m).join(" ").replace(/[`*]/g, "")
                          }

                          function Am(ii) {
                            return ju(ii).sections.flatMap((ui => Wu(ui).cards.map((ui => {
                              var Ui, ei;
                              return {
                                page: ii,
                                anchor: ui.heading.anchor,
                                title: ui.heading.text,
                                kind: null !== (Ui = null === (ei = ii.cardKind) || void 0 === ei ? void 0 : ei.one) && void 0 !== Ui ? Ui : "Section",
                                text: am(ui.blocks)
                              }
                            }))))
                          }

                          function Mm(ii, ui, Ui) {
                            const ei = ii.title.toLowerCase();
                            let Ri = 0;
                            if (ei === ui) Ri = 100;
                            else if (ei.startsWith(ui)) Ri = 80;
                            else if (ei.includes(ui)) Ri = 60;
                            else if (Ui.every((ii => ei.includes(ii)))) Ri = 45;
                            else {
                              if (!ii.text.toLowerCase().includes(ui)) return 0;
                              Ri = 20
                            }
                            return Ri - Math.min(ei.length / 10, 9) + ("Page" === ii.kind ? 8 : "Method" === ii.kind ? 3 : 0) - (ii.listedUnder ? ym : 0)
                          }

                          function bm(ii, ui) {
                            const Ui = ii.toLowerCase().indexOf(ui),
                              ei = Math.max(0, Ui - om / 3);
                            return `${ei>0?"\u2026":""}${ii.slice(ei,ei+om)}${ei+om<ii.length?"\u2026":""}`
                          }

                          function Jm(ii) {
                            let {
                              text: ui,
                              query: Ui
                            } = ii;
                            const ei = Ui ? ui.toLowerCase().indexOf(Ui) : -1;
                            return -1 === ei ? (0, Zi.jsx)(Zi.Fragment, {
                              children: ui
                            }) : (0, Zi.jsxs)(Zi.Fragment, {
                              children: [ui.slice(0, ei), (0, Zi.jsx)("mark", {
                                children: ui.slice(ei, ei + Ui.length)
                              }), ui.slice(ei + Ui.length)]
                            })
                          }

                          function wm(ii) {
                            let {
                              basePath: ui,
                              section: Ui,
                              onClose: Ri
                            } = ii;
                            const mi = (0, li.y)(),
                              [Gi, Ii] = (0, ei.useState)(""),
                              [vi, Si] = (0, ei.useState)(0),
                              Pi = (0, ei.useRef)(null),
                              Di = (0, ei.useRef)(null),
                              Xi = Gi.trim().toLowerCase(),
                              zi = (0, ei.useMemo)((() => {
                                const ii = function(ii) {
                                  let ui = Fm.get(ii);
                                  ui || (ui = hu.filter((ui => ui.section === ii)).flatMap((ii => {
                                    const ui = ju(ii),
                                      Ui = {
                                        page: ii,
                                        anchor: "",
                                        title: ii.title,
                                        kind: "Page",
                                        text: ii.summary
                                      };
                                    if (ii.hasTextureCatalogue) return [Ui, ...xm(ii)];
                                    if ("wgsl" === ii.layout) return [Ui, ...ui.sections.map((ui => ({
                                      page: ii,
                                      anchor: ui.heading.anchor,
                                      title: ui.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...Am(ii)];
                                    const ei = ui.sections.flatMap((ui => {
                                      const Ui = {
                                          page: ii,
                                          anchor: ui.heading.anchor,
                                          title: ui.heading.text.replace(/`/g, ""),
                                          kind: fm[ii.layout],
                                          text: am(ui.blocks)
                                        },
                                        ei = ui.blocks.flatMap((ui => "article" === ii.layout && "heading" === ui.kind && 3 === ui.level ? [{
                                          page: ii,
                                          anchor: ui.anchor,
                                          title: ui.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: Ui.title
                                        }] : []));
                                      return [Ui, ...ei]
                                    }));
                                    return [Ui, ...ei, ...xm(ii)]
                                  })), Fm.set(ii, ui));
                                  return ui
                                }(Ui);
                                if (!Xi) return ii.filter((ii => "Page" === ii.kind));
                                const ui = Xi.split(/\s+/);
                                let ei = 0;
                                return ii.map((ii => ({
                                  entry: ii,
                                  score: Mm(ii, Xi, ui)
                                }))).filter((ii => ii.score > 0)).sort(((ii, ui) => ui.score - ii.score)).filter((ii => !ii.entry.listedUnder || (ei++, ei <= Km))).slice(0, cm).map((ii => ii.entry))
                              }), [Xi, Ui]);
                            (0, ei.useEffect)((() => {
                              Si(0)
                            }), [Xi]), (0, ei.useEffect)((() => {
                              const ii = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === ii || void 0 === ii || ii.focus()
                              }
                            }), []), (0, ei.useEffect)((() => {
                              var ii, ui;
                              null === (ii = Pi.current) || void 0 === ii || null === (ui = ii.querySelector(".Active")) || void 0 === ui || ui.scrollIntoView({
                                block: "nearest"
                              })
                            }), [vi]);
                            const Yi = ii => {
                              mi(Eu(ui, ii.page, ii.anchor)), Ri()
                            };
                            return (0, Zi.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: ii => {
                                ii.target === ii.currentTarget && Ri()
                              },
                              children: (0, Zi.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: ii => {
                                  ii.target !== Di.current && ii.preventDefault()
                                },
                                onKeyDown: ii => {
                                  if ("Escape" === ii.key) Ri();
                                  else if ("Tab" === ii.key) {
                                    var ui;
                                    ii.preventDefault(), null === (ui = Di.current) || void 0 === ui || ui.focus()
                                  }
                                },
                                children: [(0, Zi.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Zi.jsx)(Qi, {
                                    name: "magnifying-glass"
                                  }), (0, Zi.jsx)("input", {
                                    ref: Di,
                                    autoFocus: !0,
                                    value: Gi,
                                    placeholder: cR[Ui].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": zi.length > 0 ? `DocsSearchResult-${vi}` : void 0,
                                    onChange: ii => {
                                      Ii(ii.target.value)
                                    },
                                    onKeyDown: ii => {
                                      if ("ArrowDown" === ii.key || "ArrowUp" === ii.key) {
                                        ii.preventDefault();
                                        const ui = "ArrowDown" === ii.key ? 1 : -1;
                                        Si((vi + ui + zi.length) % Math.max(zi.length, 1))
                                      } else "Enter" === ii.key && zi[vi] && Yi(zi[vi])
                                    }
                                  }), (0, Zi.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Zi.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Pi,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Xi && (0, Zi.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), zi.map(((ii, ui) => {
                                    var Ui;
                                    return (0, Zi.jsxs)("li", {
                                      id: `DocsSearchResult-${ui}`,
                                      role: "option",
                                      "aria-selected": ui === vi,
                                      className: Wi()("DocsSearchResult", {
                                        Active: ui === vi
                                      }),
                                      onMouseMove: () => {
                                        Si(ui)
                                      },
                                      onClick: () => {
                                        Yi(ii)
                                      },
                                      children: [(0, Zi.jsx)(Qi, {
                                        name: ii.page.icon
                                      }), (0, Zi.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Zi.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, Zi.jsx)(Jm, {
                                            text: ii.title,
                                            query: Xi
                                          }), "Page" === ii.kind && ii.page.badge && (0, Zi.jsx)(tU, {
                                            label: ii.page.badge.label
                                          })]
                                        }), ii.text && (0, Zi.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Zi.jsx)(Jm, {
                                            text: bm(ii.text, Xi),
                                            query: Xi
                                          })
                                        })]
                                      }), (0, Zi.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === ii.kind ? "Page" : null !== (Ui = ii.listedUnder) && void 0 !== Ui ? Ui : `${ii.kind} \xb7 ${ii.page.title}`
                                      })]
                                    }, `${ii.page.id}#${ii.anchor}`)
                                  })), Xi && 0 === zi.length && (0, Zi.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Gi, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Bm(ii, ui) {
                            if (ui < 10) return `${ii.toFixed(1)}s`;
                            const Ui = Math.floor(ii);
                            return `${Math.floor(Ui/60)}:${String(Ui%60).padStart(2,"0")}`
                          }

                          function pm() {
                            const ii = UR((ii => ii.track)),
                              ui = UR((ii => ii.volume)),
                              [Ui, Ri] = (0, ei.useState)(0),
                              mi = (0, ei.useRef)(be);
                            if ((0, ei.useEffect)((() => {
                                if (!ii) return;
                                if (Ri(mR()), "playing" !== ii.status) return;
                                let ui = 0;
                                const Ui = () => {
                                  Ri(mR()), ui = requestAnimationFrame(Ui)
                                };
                                return ui = requestAnimationFrame(Ui), () => {
                                  cancelAnimationFrame(ui)
                                }
                              }), [ii]), !ii) return null;
                            const li = "paused" !== ii.status,
                              Gi = Math.min(Ui, ii.duration);
                            return (0, Zi.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Zi.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Zi.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": li ? `Pause ${ii.name}` : `Play ${ii.name}`,
                                  onClick: WR,
                                  children: (0, Zi.jsx)(Qi, {
                                    name: li ? "pause" : "play"
                                  })
                                }), (0, Zi.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Zi.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Zi.jsx)("code", {
                                      children: ii.name
                                    }), (0, Zi.jsx)("span", {
                                      children: ii.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Zi.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Zi.jsx)("span", {
                                      children: Bm(Gi, ii.duration)
                                    }), (0, Zi.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: ii.duration || 1,
                                      step: .01,
                                      value: Gi,
                                      disabled: 0 === ii.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Bm(Gi,ii.duration)} of ${Bm(ii.duration,ii.duration)}`,
                                      onChange: ii => {
                                        const ui = Number(ii.target.value);
                                        ! function(ii) {
                                          var ui;
                                          Le = ii, null === (ui = Be) || void 0 === ui || ui.seek(ii)
                                        }(ui), Ri(ui)
                                      }
                                    }), (0, Zi.jsx)("span", {
                                      children: ii.duration > 0 ? Bm(ii.duration, ii.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Zi.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Zi.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === ui ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === ui ? lR(mi.current) : (mi.current = ui, lR(0))
                                    },
                                    children: (0, Zi.jsx)(Qi, {
                                      name: "volume",
                                      className: Wi()({
                                        Muted: 0 === ui
                                      })
                                    })
                                  }), (0, Zi.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ui,
                                    "aria-label": "Volume",
                                    onChange: ii => {
                                      lR(Number(ii.target.value))
                                    }
                                  })]
                                }), (0, Zi.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var ui;
                                    null === (ui = document.querySelector(`[data-docs-track="${CSS.escape(Je(ii.name,ii.isSong))}"]`)) || void 0 === ui || ui.focus(), GR()
                                  },
                                  children: (0, Zi.jsx)(Qi, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Lm = Ui(45);
                          const Cm = "docsTheme",
                            il = window.matchMedia("(prefers-color-scheme: light)");

                          function ul(ii) {
                            let {
                              theme: ui,
                              onChange: Ui
                            } = ii;
                            const ei = "dark" === ui ? "light" : "dark";
                            return (0, Zi.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${ei} theme`,
                              title: `Switch to ${ei} theme`,
                              onClick: () => {
                                Ui(ei)
                              },
                              children: (0, Zi.jsx)(Qi, {
                                name: "dark" === ui ? "moon" : "sun"
                              })
                            })
                          }
                          const Ul = "https://github.com/Bloxdy/code-api",
                            el = "https://discord.gg/playbloxd",
                            Rl = 180,
                            Wl = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function ml(ii) {
                            let {
                              basePath: ui,
                              activePage: Ui,
                              embedded: ei,
                              onNavigate: Ri
                            } = ii;
                            return (0, Zi.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: oR(Ui.section, ei).map((ii => (0, Zi.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Zi.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: ii.title
                                }), ii.links.map((ii => {
                                  var ei;
                                  let {
                                    pageId: li,
                                    label: Gi
                                  } = ii;
                                  const Ii = ru(li);
                                  return (0, Zi.jsxs)(mi.d, {
                                    to: Eu(ui, Ii),
                                    className: Wi()("DocsNavLink", {
                                      Active: Ii.id === Ui.id
                                    }),
                                    "aria-current": Ii.id === Ui.id ? "page" : void 0,
                                    onClick: Ri,
                                    children: [(0, Zi.jsx)(Qi, {
                                      name: Ii.icon
                                    }), (0, Zi.jsxs)("span", {
                                      children: [null !== (ei = null !== Gi && void 0 !== Gi ? Gi : Ii.navTitle) && void 0 !== ei ? ei : Ii.title, Ii.badge && (0, Zi.jsx)(tU, {
                                        label: Ii.badge.label
                                      })]
                                    })]
                                  }, Ii.id)
                                }))]
                              }, ii.key)))
                            })
                          }

                          function ll(ii) {
                            let {
                              basePath: ui,
                              page: Ui
                            } = ii;
                            const ei = (Ri = Ui.section, gu.filter((ii => ii.section === Ri)).flatMap((ii => ii.pageIds)));
                            var Ri;
                            const Wi = ei.indexOf(Ui.id),
                              li = Wi > 0 ? ru(ei[Wi - 1]) : null,
                              Gi = Wi < ei.length - 1 ? ru(ei[Wi + 1]) : null;
                            return (0, Zi.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [li ? (0, Zi.jsxs)(mi.d, {
                                className: "DocsPagerLink Previous",
                                to: Eu(ui, li),
                                children: [(0, Zi.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Zi.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: li.title
                                })]
                              }) : (0, Zi.jsx)("span", {}), Gi && (0, Zi.jsxs)(mi.d, {
                                className: "DocsPagerLink Next",
                                to: Eu(ui, Gi),
                                children: [(0, Zi.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Zi.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Gi.title
                                })]
                              })]
                            })
                          }

                          function Gl(ii) {
                            let {
                              basePath: ui,
                              embedded: Ui = !1
                            } = ii;
                            const {
                              pageSlug: Ri = "",
                              subPageSlug: Ii
                            } = (0, li.C)(), vi = (0, li.x)(), Si = (0, li.y)(), Pi = (Di = Ii ? `${Ri}/${Ii}` : Ri, hu.find((ii => ii.slug === Di)));
                            var Di;
                            const [Xi, zi] = function() {
                              const [ii, ui] = (0, ei.useState)((() => {
                                const ii = Lm.i.getItem(Cm);
                                return "dark" === ii || "light" === ii ? ii : null
                              })), [Ui, Ri] = (0, ei.useState)(il.matches ? "light" : "dark");
                              return (0, ei.useEffect)((() => {
                                const ii = () => {
                                  Ri(il.matches ? "light" : "dark")
                                };
                                return il.addEventListener("change", ii), () => {
                                  il.removeEventListener("change", ii)
                                }
                              }), []), [null !== ii && void 0 !== ii ? ii : Ui, ii => {
                                Lm.i.setItem(Cm, ii), ui(ii)
                              }]
                            }(), [Yi, di] = (0, ei.useState)(null), [si, Oi] = (0, ei.useState)(!1), [ti, Ti] = (0, ei.useState)(!1), [qi, gi] = (0, ei.useState)([]), ri = function(ii, ui) {
                              const [Ui, Ri] = (0, ei.useState)("");
                              return (0, ei.useEffect)((() => {
                                if (!ui) return;
                                let Ui = 0;
                                const ei = () => {
                                    var ei, Wi;
                                    Ui = 0;
                                    const mi = ui.getBoundingClientRect().top + Rl;
                                    let li = null !== (ei = null === (Wi = ii[0]) || void 0 === Wi ? void 0 : Wi.anchor) && void 0 !== ei ? ei : "";
                                    for (const ui of ii) {
                                      const ii = document.getElementById(ui.anchor);
                                      ii && ii.getBoundingClientRect().top <= mi && (li = ui.anchor)
                                    }
                                    ui.scrollTop + ui.clientHeight >= ui.scrollHeight - 2 && ui.scrollTop > 0 && ii.length > 0 && (li = ii[ii.length - 1].anchor), Ri(li)
                                  },
                                  Wi = () => {
                                    Ui || (Ui = requestAnimationFrame(ei))
                                  };
                                return ei(), ui.addEventListener("scroll", Wi, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Ui), ui.removeEventListener("scroll", Wi)
                                }
                              }), [ii, ui]), Ui
                            }(qi, Yi), ki = "" === Ri && vi.hash ? function(ii) {
                              const ui = (0, Hi.q)(ii);
                              if (nu(ru("welcome"), ui)) return null;
                              const Ui = Object.hasOwn(Hu, ui) ? Hu[ui] : null;
                              if (Ui) return {
                                page: ru(Ui.pageId),
                                anchor: Ui.anchor
                              };
                              const ei = ru("readme");
                              return nu(ei, ui) ? {
                                page: ei,
                                anchor: ui
                              } : Vu(`#${ui}`)
                            }(vi.hash) : null;
                            (0, ei.useEffect)((() => (Gi.c.set({
                              musicOnFromPage: !1
                            }), () => {
                              Gi.c.set({
                                musicOnFromPage: !0
                              }), GR()
                            })), []), (0, ei.useEffect)((() => {
                              const ii = ii => {
                                const ui = ii.target;
                                if (ui.closest(".DocsTextDialog")) return;
                                const Ui = ui.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(ui.tagName);
                                "k" === ii.key && (ii.metaKey || ii.ctrlKey) || "/" === ii.key && !Ui ? (ii.preventDefault(), Ti(!0)) : "Escape" === ii.key && Oi(!1)
                              };
                              return window.addEventListener("keydown", ii), () => {
                                window.removeEventListener("keydown", ii)
                              }
                            }), []);
                            const ji = (0, ei.useRef)(null);
                            (0, ei.useLayoutEffect)((() => {
                              var ii, ui;
                              if (!Yi) return;
                              const Ui = ji.current === vi.pathname;
                              ji.current = vi.pathname;
                              const ei = (0, Hi.q)(vi.hash),
                                Ri = ei ? document.getElementById(ei) : null;
                              if (null === (ii = Yi.querySelector(".DocsTargeted")) || void 0 === ii || ii.classList.remove("DocsTargeted"), null === Ri || void 0 === Ri || null === (ui = Ri.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === ui || ui.classList.add("DocsTargeted"), Ri) {
                                var Wi;
                                const ii = Ri.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Wi = Ri.closest(".DocsChangelogEntry")) && void 0 !== Wi ? Wi : Ri).scrollIntoView({
                                  block: ii ? "center" : "start",
                                  behavior: Ui ? "smooth" : "auto"
                                })
                              } else Ui || Yi.scrollTo({
                                top: 0
                              })
                            }), [Yi, vi.pathname, vi.hash, vi.key]);
                            const ni = (0, ei.useCallback)((() => {
                                Oi(!1)
                              }), []),
                              Vi = (0, ei.useCallback)((ii => {
                                Si({
                                  hash: ii
                                })
                              }), [Si]);
                            if (ki) return (0, Zi.jsx)(li.d, {
                              replace: !0,
                              to: Eu(ui, ki.page, ki.anchor)
                            });
                            if (!Pi) return (0, Zi.jsx)(li.d, {
                              replace: !0,
                              to: ui
                            });
                            const Ei = Ui ? "div" : "main",
                              fi = cR[Pi.section];
                            return (0, Zi.jsx)(RU.Provider, {
                              value: ui,
                              children: (0, Zi.jsx)(mU.Provider, {
                                value: Yi,
                                children: (0, Zi.jsxs)("div", {
                                  ref: di,
                                  className: Wi()("DocsSite", {
                                    Embedded: Ui,
                                    NavOpen: si
                                  }),
                                  "data-theme": Xi,
                                  children: [(0, Zi.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Zi.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": si ? "Close menu" : "Open menu",
                                      "aria-expanded": si,
                                      onClick: () => {
                                        Oi(!si)
                                      },
                                      children: (0, Zi.jsx)(Qi, {
                                        name: si ? "cross" : "menu"
                                      })
                                    }), (0, Zi.jsxs)(mi.d, {
                                      to: Eu(ui, ru(fi.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, Zi.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Zi.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Zi.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: fi.name
                                      })]
                                    }), (0, Zi.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        Ti(!0)
                                      },
                                      children: [(0, Zi.jsx)(Qi, {
                                        name: "magnifying-glass"
                                      }), (0, Zi.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Zi.jsxs)("kbd", {
                                        children: [Wl ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Zi.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Zi.jsxs)("a", {
                                        href: el,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Zi.jsx)(Qi, {
                                          name: "discord"
                                        }), (0, Zi.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === Pi.section && (0, Zi.jsxs)("a", {
                                        href: Ul,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Zi.jsx)(Qi, {
                                          name: "external-link"
                                        }), (0, Zi.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Ui && (0, Zi.jsxs)(mi.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Zi.jsx)(Qi, {
                                          name: "play"
                                        }), (0, Zi.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Zi.jsx)(ul, {
                                        theme: Xi,
                                        onChange: zi
                                      })]
                                    })]
                                  }), (0, Zi.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Zi.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Zi.jsx)(ml, {
                                        basePath: ui,
                                        activePage: Pi,
                                        embedded: Ui,
                                        onNavigate: ni
                                      })
                                    }), (0, Zi.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: ni
                                    }), (0, Zi.jsxs)(Ei, {
                                      className: "DocsMain",
                                      children: [(0, Zi.jsx)(WU.Provider, {
                                        value: Pi.section,
                                        children: (0, Zi.jsx)(jm, {
                                          page: Pi,
                                          onTocChange: gi
                                        }, Pi.id)
                                      }), (0, Zi.jsx)(ll, {
                                        basePath: ui,
                                        page: Pi
                                      })]
                                    }), (0, Zi.jsx)("aside", {
                                      className: Wi()("DocsToc", {
                                        Timeline: "changelog" === Pi.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Zi.jsx)(Em, {
                                        isChangelog: "changelog" === Pi.layout,
                                        toc: qi,
                                        activeAnchor: ri,
                                        onNavigate: Vi
                                      })
                                    })]
                                  }), (0, Zi.jsx)(pm, {}), ti && (0, Zi.jsx)(wm, {
                                    basePath: ui,
                                    section: Pi.section,
                                    onClose: () => {
                                      Ti(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 8208: (ii, ui, Ui) => {
                          Ui.d(ui, {
                            D: () => Yi,
                            E: () => ji,
                            H: () => Si,
                            L: () => Vi,
                            N: () => Qi,
                            R: () => oi,
                            V: () => Ki,
                            Z: () => mi,
                            _: () => ci,
                            b: () => Gi,
                            cb: () => Ii,
                            e: () => di,
                            eb: () => li,
                            fb: () => Ni,
                            g: () => ri,
                            i: () => zi,
                            jb: () => yi,
                            l: () => Di,
                            m: () => Pi,
                            nb: () => si,
                            p: () => Hi,
                            qb: () => ni,
                            r: () => Zi,
                            u: () => Ei,
                            y: () => Fi,
                            z: () => Xi
                          });
                          var ei = Ui(8217),
                            Ri = Ui(433),
                            Wi = Ui(7320);
                          const mi = "/shader-packs",
                            li = `${mi}/publish`,
                            Gi = "/docs/shaders";

                          function Ii(ii) {
                            return `${mi}/${encodeURIComponent(ii)}`
                          }
                          let vi = null;

                          function Si(ii) {
                            vi = {
                              path: ii,
                              onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
                            }
                          }

                          function Pi() {
                            return vi
                          }

                          function Di() {
                            vi = null
                          }

                          function Zi(ii) {
                            return ii.playerHasRank("developer") || ii.playerHasRank("admin")
                          }
                          const Xi = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            Qi = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function zi(ii, ui) {
                            return ii.withFeatures.includes(ui) ? "with" : ii.withoutFeatures.includes(ui) ? "without" : null
                          }

                          function Yi(ii) {
                            return null === ii ? "with" : "with" === ii ? "without" : null
                          }

                          function di(ii) {
                            return "with" === ii ? "only" : null === ii ? "include" : void 0
                          }

                          function si(ii, ui) {
                            const Ui = zi(ii, ui),
                              ei = ii => ii.filter((ii => ii !== ui));
                            return {
                              withFeatures: null === Ui ? [...ii.withFeatures, ui] : ei(ii.withFeatures),
                              withoutFeatures: "with" === Ui ? [...ii.withoutFeatures, ui] : ei(ii.withoutFeatures)
                            }
                          }
                          const Oi = "section",
                            ti = "sort",
                            Ti = "filters",
                            qi = "q",
                            gi = "banned",
                            ri = "popular",
                            ki = "strict";

                          function ji(ii) {
                            var ui, Ui, Ri;
                            const mi = ii.get(Oi),
                              li = (null !== (ui = ii.get(Ti)) && void 0 !== ui ? ui : ki).split(","),
                              Gi = ii.get(gi);
                            return {
                              section: "favourites" === mi || "mine" === mi ? mi : "explore",
                              sort: null !== (Ui = ei.K.find((ui => ui === ii.get(ti)))) && void 0 !== Ui ? Ui : ri,
                              withFeatures: Xi.filter((ii => li.includes(ii) && !li.includes(`-${ii}`))),
                              withoutFeatures: Xi.filter((ii => li.includes(`-${ii}`))),
                              searchQuery: (null === (Ri = ii.get(qi)) || void 0 === Ri ? void 0 : Ri.slice(0, ei.U)) || null,
                              pageNumber: (0, Wi.e)(ii.get(Wi.d)),
                              banned: "only" === Gi ? "with" : "include" === Gi ? null : "without"
                            }
                          }

                          function ni(ii, ui) {
                            var Ui;
                            const ei = fi(ui);
                            (0, Wi.f)(ii, Oi, "explore" === ui.section ? null : ui.section), (0, Wi.f)(ii, ti, ui.sort === ri ? null : ui.sort), (0, Wi.f)(ii, Ti, ei === ki ? null : ei), (0, Wi.f)(ii, qi, ui.searchQuery), (0, Wi.f)(ii, gi, null !== (Ui = di(ui.banned)) && void 0 !== Ui ? Ui : null), (0, Wi.i)(ii, ui.pageNumber)
                          }

                          function Vi(ii) {
                            const ui = new URLSearchParams;
                            return ni(ui, {
                              section: "explore",
                              sort: ri,
                              withFeatures: "strict" === ii ? [ii] : [ii, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${mi}?${ui.toString()}`
                          }

                          function Hi(ii) {
                            return fi(ii) === ki
                          }

                          function Ei(ii) {
                            return null !== ii.searchQuery || "with" === ii.banned || fi(ii) !== ki
                          }

                          function fi(ii) {
                            return Xi.flatMap((ui => {
                              const Ui = zi(ii, ui);
                              return "with" === Ui ? [ui] : "without" === Ui ? [`-${ui}`] : []
                            })).join(",")
                          }
                          const Ni = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            yi = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function Ki(ii) {
                            return Math.round(100 * Math.max(0, 1 - 1 / ii))
                          }

                          function ci(ii, ui, Ui, Ri) {
                            const Wi = [];
                            ii.isBanned && Wi.push({
                              tone: "warning",
                              text: Ri("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: mi
                            } = ii;
                            if (null === ii.brokenError || mi && !mi.error || Wi.push({
                                tone: "warning",
                                text: Ri("shaderPackListing:ownerBroken"),
                                detail: ii.brokenError
                              }), null !== mi && void 0 !== mi && mi.error) Wi.push({
                              tone: "warning",
                              text: Ri(ui ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, ei.p)(mi.error) ? null : mi.error
                            });
                            else if (mi) {
                              const ii = null === mi.renderNotBefore ? 0 : mi.renderNotBefore - Ui,
                                ei = String(Math.ceil(ii / 6e4)),
                                li = Ri(ui ? ii > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ii > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: ei
                                });
                              Wi.push({
                                tone: "info",
                                text: li,
                                detail: null
                              })
                            }
                            return ii.listed || Wi.push({
                              tone: "info",
                              text: Ri("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), Wi
                          }

                          function oi(ii) {
                            return Math.max(1, Math.round(ii / 1024))
                          }

                          function Fi(ii, ui, Ui) {
                            return ii instanceof Ri.d && ii.errorMessageForUser ? ii.errorMessageForUser : ui(Ui)
                          }
                        }, 8144: (ii, ui, Ui) => {
                          Ui.d(ui, {
                            d: () => Wi
                          });
                          var ei = Ui(80);
                          let Ri = null;

                          function Wi() {
                            const [ii, ui] = (0, ei.useState)(null);
                            return (0, ei.useEffect)((() => {
                              let ii = !1;
                              return Ri ??= Promise.all([Ui.e(101), Ui.e(103), Ui.e(102), Ui.e(104), Ui.e(100), Ui.e(39), Ui.e(179)]).then((() => Ui(42965))), Ri.then((Ui => {
                                ii || ui(Ui)
                              }), (ii => {
                                console.error("Could not load the default textures", ii), Ri = null
                              })), () => {
                                ii = !0
                              }
                            }), []), ii
                          }
                        }, 8190: (ii, ui, Ui) => {
                          Ui.d(ui, {
                            e: () => vi,
                            g: () => Si
                          });
                          var ei = Ui(8195),
                            Ri = Ui(22);
                          const Wi = .25,
                            mi = .85,
                            li = .02,
                            Gi = .01;

                          function Ii(ii, ui, Ui, ei, Ri, Wi, li) {
                            const {
                              waveform: Gi,
                              pitchHz: Ii,
                              attackMs: vi,
                              releaseMs: Si,
                              lowpassHz: Pi
                            } = Ui, Di = Ri + ei.durationMs / 1e3, Zi = Ii * 2 ** (ei.semitones / 12), Xi = ii.createOscillator();
                            Xi.type = Gi, Xi.frequency.setValueAtTime(Zi, Ri), Xi.frequency.exponentialRampToValueAtTime(Zi * 2 ** (ei.glideSemitones / 12), Di);
                            const Qi = Ri + Math.min(vi, ei.durationMs) / 1e3,
                              zi = ii.createGain();
                            zi.gain.setValueAtTime(0, Ri), zi.gain.linearRampToValueAtTime(Wi, Qi), zi.gain.linearRampToValueAtTime(Wi * mi, Math.max(Qi, Di - Si / 1e3)), zi.gain.linearRampToValueAtTime(0, Di);
                            const Yi = [Xi];
                            if (null !== Pi) {
                              const ui = ii.createBiquadFilter();
                              ui.type = "lowpass", ui.frequency.value = Pi, Yi.push(ui)
                            }
                            Yi.push(zi, ui);
                            for (let mi = 1; mi < Yi.length; mi++) Yi[mi - 1].connect(Yi[mi]);
                            return Xi.onended = () => {
                              for (const ii of Yi.slice(0, -1)) ii.disconnect();
                              li()
                            }, Xi.start(Ri), Xi.stop(Di), Xi
                          }

                          function vi(ii, ui, Ui, ei, Ri, mi) {
                            if (0 === ei.length) return mi(), () => {};
                            const vi = Wi * Ui.volume * Ri,
                              Si = ii.createGain();
                            Si.connect(ui);
                            const Pi = ii.currentTime + li,
                              Di = new Set;
                            for (const Wi of ei) {
                              const ui = Ii(ii, Si, Ui, Wi, Pi + Wi.atMs / 1e3, vi * Wi.level, (() => {
                                Di.delete(ui), 0 === Di.size && (Si.disconnect(), mi())
                              }));
                              Di.add(ui)
                            }
                            return () => {
                              const ui = ii.currentTime;
                              Si.gain.setTargetAtTime(0, ui, Gi);
                              for (const ii of Di) try {
                                ii.stop(ui + 5 * Gi)
                              } catch {}
                            }
                          }

                          function Si(ii, ui) {
                            var Ui;
                            const Wi = ei.Howler.ctx,
                              mi = ei.Howler.masterGain;
                            if (!Wi || !mi || !Ri.c.get("soundOnFromAd")) return () => {};
                            const li = ei.Howler;
                            return null === (Ui = li._autoResume) || void 0 === Ui || Ui.call(li), vi(Wi, mi, ii, ui, Ri.c.get("soundVolume"), (() => {
                              var ii;
                              null === (ii = li._autoSuspend) || void 0 === ii || ii.call(li)
                            }))
                          }
                        }, 8150: (ii, ui, Ui) => {
                          Ui.d(ui, {
                            d: () => li,
                            e: () => Ri,
                            f: () => Gi,
                            i: () => mi,
                            l: () => Wi
                          });
                          var ei = Ui(2102);
                          const Ri = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Wi = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            mi = `${ei.n} lists every page of the Bloxd Code API docs.`;

                          function li(ii, ui) {
                            return `${ii.url}${encodeURIComponent(ui.toWellFormed())}`
                          }

                          function Gi(ii) {
                            const ui = li(Ri, ii);
                            return ui.length <= 3e4 ? {
                              url: ui,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Ri.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 8154: (ii, ui, Ui) => {
                          function ei(ii) {
                            return `#${[0,1,2].map((ui=>Math.round(Math.min(255,Math.max(0,ii[ui]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Ri(ii) {
                            return [parseInt(ii.slice(1, 3), 16), parseInt(ii.slice(3, 5), 16), parseInt(ii.slice(5, 7), 16)]
                          }
                          Ui.d(ui, {
                            e: () => Ri,
                            f: () => ei
                          })
                        }, 8195: (ii, ui, Ui) => {
                          Ui.r(ui), Ui.d(ui, {
                            Howl: () => Ri.Howl,
                            Howler: () => Ri.Howler,
                            howlerOutput: () => Gi,
                            howlerResumed: () => Ti,
                            musicOutput: () => si,
                            readyAudioContext: () => gi,
                            resumeHowler: () => ti,
                            whenAudioOutput: () => Qi
                          });
                          var ei, Ri = Ui(8198),
                            Wi = Ui(1153),
                            mi = Ui(7481);
                          const li = Ri.Howler,
                            Gi = li;

                          function Ii() {
                            var ii, ui;
                            if (li.ctx || !li.usingWebAudio || "undefined" === typeof AudioContext || !(0, mi.f)()) return;
                            const Ui = navigator.audioSession;
                            let ei;
                            "auto" === (null === Ui || void 0 === Ui ? void 0 : Ui.type) && (Ui.type = "ambient");
                            try {
                              ei = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Ri = ei.createGain();
                            Ri.gain.setValueAtTime(li._muted ? 0 : null !== (ii = li._volume) && void 0 !== ii ? ii : 1, ei.currentTime), Ri.connect(ei.destination), li.ctx = ei, li.masterGain = Ri, null === (ui = li._setup) || void 0 === ui || ui.call(li)
                          }
                          li._mobileUnloaded = !0;
                          const vi = li.volume.bind(Ri.Howler);
                          li.volume = function() {
                            return Ii(), vi(...arguments)
                          };
                          const Si = li.mute.bind(Ri.Howler);
                          li.mute = ii => (Ii(), Si(ii));
                          const Pi = Ri.Howl.prototype,
                            Di = Pi.init;
                          Pi.init = function(ii) {
                            return Ii(), Di.call(this, ii)
                          };
                          let Zi = [];
                          const Xi = li._setup;

                          function Qi(ii) {
                            li.ctx && li.masterGain ? ii() : Zi.push(ii)
                          }

                          function zi() {
                            for (; li._html5AudioPool.length < li.html5PoolSize;) {
                              const ii = new Audio;
                              ii._unlocked = !0, li._releaseHtml5Audio(ii)
                            }
                            for (const ui of li._howls)
                              if (!ui._webAudio)
                                for (const Ui of ui._getSoundIds()) {
                                  var ii;
                                  const ei = null === (ii = ui._soundById(Ui)) || void 0 === ii ? void 0 : ii._node;
                                  ei && !ei._unlocked && (ei._unlocked = !0, ei.load())
                                }
                          }
                          li._setup = function() {
                            if (null === Xi || void 0 === Xi || Xi.call(this), li.ctx && li.masterGain && Zi.length > 0) {
                              const ui = Zi;
                              Zi = [];
                              for (const Ui of ui) try {
                                Ui()
                              } catch (ii) {
                                console.error("Audio output waiter failed", ii)
                              }
                            }
                          }, (0, mi.f)() && (li._unlockAudio = () => {
                            const ii = li.ctx;
                            if (li._audioUnlocked || !ii) return;
                            li.autoUnlock = !1;
                            const ui = ii.createBuffer(1, 1, 22050);
                            li._scratchBuffer = ui;
                            const Ui = new AbortController;
                            let ei = "afterPaint";
                            const Ri = () => {
                                var ei;
                                if (li._audioUnlocked) return;
                                null === (ei = li._autoResume) || void 0 === ei || ei.call(li);
                                const Ri = ii.createBufferSource();
                                Ri.buffer = ui, Ri.connect(ii.destination), Ri.start(0), ii.resume().catch((() => {})), Ri.onended = () => {
                                  Ri.disconnect(0), li._audioUnlocked = !0, Ui.abort();
                                  for (const ii of li._howls) ii._emit("unlock")
                                }
                              },
                              Gi = () => {
                                zi(), Ri()
                              },
                              Ii = ui => {
                                if (zi(), "inTap" === ei) {
                                  if ("running" === ii.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Ri()
                                } else "afterPaint" === ei && (ei = "queued", (0, Wi.b)(ui.timeStamp, (() => {
                                  ei = "inTap", Ri()
                                })))
                              };
                            for (const Wi of ["touchstart", "touchend"]) document.addEventListener(Wi, Gi, {
                              capture: !0,
                              signal: Ui.signal
                            });
                            for (const Wi of mi.b) document.addEventListener(Wi, Ii, {
                              capture: !0,
                              signal: Ui.signal
                            })
                          });
                          let Yi = 0;
                          const di = null === (ei = li._autoSuspend) || void 0 === ei ? void 0 : ei.bind(Ri.Howler);

                          function si() {
                            gi();
                            const {
                              ctx: ii,
                              masterGain: ui
                            } = li;
                            return ii && ui ? {
                              ctx: ii,
                              destination: ui,
                              holdAwake: ii => {
                                var ui, Ui;
                                (Yi += ii ? 1 : -1, ii) ? null === (ui = li._autoResume) || void 0 === ui || ui.call(li): null === (Ui = li._autoSuspend) || void 0 === Ui || Ui.call(li)
                              },
                              sleep: () => {
                                var ui;
                                if (Yi > 0 || "suspending" === li.state || "running" !== ii.state) return;
                                Oi(), null === (ui = li._autoSuspend) || void 0 === ui || ui.call(li);
                                const Ui = li._suspendTimer;
                                if (null === Ui || void 0 === Ui) return;
                                clearTimeout(Ui), li._suspendTimer = null, li.state = "suspending";
                                const ei = () => {
                                  var ii, ui;
                                  (li.state = "suspended", li._resumeAfterSuspend) && (delete li._resumeAfterSuspend, null === (ii = li._autoResume) || void 0 === ii || ii.call(li), null === (ui = li._autoSuspend) || void 0 === ui || ui.call(li))
                                };
                                ii.suspend().then(ei, ei)
                              },
                              wake: ti
                            } : null
                          }

                          function Oi() {
                            li._suspendTimer && (clearTimeout(li._suspendTimer), li._suspendTimer = null)
                          }

                          function ti() {
                            const ii = li.ctx;
                            if (ii && "running" !== ii.state) {
                              if ("suspending" === li.state) return li._resumeAfterSuspend = !0, void ii.resume().catch((() => {}));
                              Oi(), ii.resume().then(qi, (() => {}))
                            }
                          }

                          function Ti() {
                            "suspending" !== li.state ? qi() : li._resumeAfterSuspend = !0
                          }

                          function qi() {
                            var ii;
                            li.state = "running";
                            for (const ui of li._howls) ui._emit("resume");
                            null === (ii = li._autoSuspend) || void 0 === ii || ii.call(li)
                          }

                          function gi() {
                            var ii;
                            (li.volume(), li.ctx && li.autoUnlock) && (null === (ii = li._unlockAudio) || void 0 === ii || ii.call(li))
                          }
                          di && (li._autoSuspend = () => Yi > 0 ? Ri.Howler : di()), Promise.all([Ui.e(262), Ui.e(261)]).then((() => Ui(13785))).catch((ii => {
                            console.error("Button click sound failed to load", ii)
                          }))
                        }, 8128: (ii, ui, Ui) => {
                          Ui.d(ui, {
                            $b: () => ri,
                            Ab: () => xi,
                            B: () => Zi,
                            Bb: () => Ai,
                            Bc: () => Ri,
                            Cb: () => Mi,
                            Dc: () => vu,
                            E: () => yi,
                            G: () => lu,
                            Gb: () => ai,
                            H: () => Qi,
                            I: () => Ni,
                            Jb: () => bi,
                            M: () => fi,
                            Mb: () => Wu,
                            O: () => mi,
                            Pb: () => eu,
                            Rb: () => iu,
                            S: () => li,
                            Ub: () => Ji,
                            W: () => ei,
                            Yb: () => Li,
                            Zb: () => wi,
                            _: () => Wi,
                            ac: () => ki,
                            b: () => Ti,
                            bb: () => Hi,
                            d: () => ti,
                            db: () => Su,
                            dc: () => Fi,
                            f: () => Oi,
                            fb: () => Pi,
                            g: () => di,
                            gb: () => Di,
                            hc: () => oi,
                            i: () => si,
                            kb: () => Si,
                            kc: () => Bi,
                            l: () => Xi,
                            mb: () => vi,
                            mc: () => Ru,
                            nc: () => Ci,
                            p: () => ni,
                            pb: () => Gi,
                            pc: () => uu,
                            q: () => ji,
                            qc: () => Uu,
                            r: () => Iu,
                            sb: () => Ei,
                            sc: () => Ki,
                            t: () => Yi,
                            tb: () => Ii,
                            w: () => zi,
                            wb: () => gi,
                            wc: () => ci,
                            x: () => Vi,
                            yc: () => mu,
                            z: () => Gu,
                            zb: () => qi
                          });
                          const ei = 38,
                            Ri = 33.333333333333336,
                            Wi = {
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
                              RenderEmitUs: 37
                            },
                            mi = {
                              NotYet: 0,
                              Drawn: 1,
                              Backstop: 2,
                              HeldBackstop: 3
                            },
                            li = {
                              NotDrawn: 0,
                              Drawn: 1,
                              Paced: 2
                            },
                            Gi = {
                              Refused: 0,
                              Drawn: 1,
                              Paced: 2,
                              NotDrawn: 3
                            },
                            Ii = {
                              AheadMask: 15,
                              Defaulted: 128,
                              LagsShift: 8,
                              CountMask: 4095
                            },
                            vi = {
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
                            Si = {
                              PlayerBound: 32,
                              JoinPreload: 64
                            },
                            Pi = 18,
                            Di = {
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
                              WorldgenReplaced: 17
                            },
                            Zi = {
                              Look: 0,
                              Remesh: 1,
                              CameraSet: 2,
                              Break: 3
                            },
                            Xi = {
                              Block: 0,
                              CanChange: 1,
                              Rule: 2,
                              Area: 3,
                              Refused: 6,
                              Capture: 12,
                              Undos: 13,
                              UndoAgeMs: 14,
                              Words: 15
                            },
                            Qi = {
                              Default: 0,
                              Cell: 1,
                              Area: 2,
                              Type: 3
                            },
                            zi = {
                              Length: 1,
                              NotFinite: 2,
                              ZeroDirection: 3,
                              OutOfRange: 4,
                              UnknownKind: 5
                            },
                            Yi = {
                              SetCamDir: 1,
                              SetCameraZoom: 2,
                              PlayerZoom: 3,
                              ForcedDirection: 4,
                              ScriptedPose: 449
                            },
                            di = {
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
                            si = {
                              Low: 0,
                              Default: 1,
                              High: 2
                            },
                            Oi = 16,
                            ti = 262144,
                            Ti = 524288,
                            qi = 8,
                            gi = 1,
                            ri = {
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
                            ki = {
                              Empty: 1,
                              OldGeneration: 2,
                              Waiting: 4,
                              KeptLast: 8
                            },
                            ji = 6,
                            ni = 1,
                            Vi = {
                              SetCamDir: 0,
                              Forced: 1,
                              ScriptedTake: 2,
                              ScriptedPose: 3,
                              ScriptedRelease: 4
                            },
                            Hi = {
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
                            Ei = {
                              Frame: 1,
                              Open: 2,
                              Close: 3
                            },
                            fi = {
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
                            Ni = {
                              EntityInfo: 1,
                              EntityTable: 2,
                              CoreErrors: 4,
                              Other: 8,
                              NetSession: 16,
                              ItemsUi: 32,
                              PlayerHud: 64,
                              GameCalls: 128
                            },
                            yi = 4,
                            Ki = 4,
                            ci = 65535,
                            oi = {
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
                            Fi = {
                              Busy: 0,
                              Range: 1,
                              OtherBody: 2,
                              TooLarge: 3,
                              Corrupt: 4,
                              Ended: 5
                            },
                            xi = 88,
                            ai = 0,
                            Ai = 24,
                            Mi = 48,
                            bi = 80,
                            Ji = {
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
                            wi = {
                              ToggleRecording: 0,
                              SaveClip: 1,
                              ViewerOpened: 2,
                              ViewerClosed: 3
                            },
                            Bi = {
                              Clip: 0,
                              Recording: 1,
                              Edited: 2
                            },
                            Li = {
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
                            Ci = {
                              Cleared: 0,
                              Text: 1,
                              Int: 2,
                              Double: 3
                            },
                            iu = 65535,
                            uu = {
                              FlyingText: 1,
                              PlayerKilled: 2,
                              Killfeed: 3
                            },
                            Uu = {
                              None: 0,
                              Paused: 1,
                              Playing: 2,
                              Cropping: 3,
                              Loading: 4
                            },
                            eu = 2,
                            Ru = {
                              UiText: 0,
                              Environment: 6,
                              Hud: 12,
                              Count: 19
                            },
                            Wu = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
                            mu = {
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
                            lu = {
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
                            Gu = {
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
                            Iu = 8,
                            vu = {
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
                            Su = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
                        }, 8104: (ii, ui, Ui) => {
                          Ui.d(ui, {
                            A: () => ri,
                            C: () => ki,
                            F: () => ji,
                            J: () => Yi,
                            L: () => mi,
                            N: () => li,
                            R: () => gi,
                            e: () => qi,
                            h: () => si,
                            j: () => Vi,
                            n: () => ni,
                            r: () => zi,
                            t: () => ti,
                            v: () => di,
                            w: () => Oi
                          });
                          var ei = Ui(8113);
                          const Ri = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let Wi = Ri;

                          function mi(ii) {
                            Wi = null !== ii && void 0 !== ii ? ii : Ri
                          }

                          function li() {
                            return Wi
                          }
                          const Gi = new Set,
                            Ii = new Set;
                          let vi = -1;
                          const Si = new Set,
                            Pi = new Set;
                          let Di = 0,
                            Zi = 0;
                          const Xi = new Set,
                            Qi = new Set;

                          function zi(ii) {
                            return Gi.add(ii), () => {
                              Gi.delete(ii)
                            }
                          }

                          function Yi(ii, ui) {
                            for (const ei of Gi) try {
                              ei(ii)
                            } catch (Ui) {
                              ui(Ui)
                            }
                          }

                          function di(ii) {
                            return Ii.add(ii), () => {
                              Ii.delete(ii)
                            }
                          }

                          function si(ii, ui) {
                            const Ui = vi < 0 ? 0 : ii - vi;
                            vi = ii;
                            for (const Ri of Ii) try {
                              Ri(Ui)
                            } catch (ei) {
                              ui(ei)
                            }
                          }

                          function Oi(ii) {
                            return Si.add(ii), () => {
                              Si.delete(ii)
                            }
                          }

                          function ti(ii) {
                            return Pi.add(ii), () => {
                              Pi.delete(ii)
                            }
                          }
                          let Ti = 0;

                          function qi(ii) {
                            Ti += ii
                          }

                          function gi() {
                            const ii = Ti;
                            return Ti = 0, ii
                          }

                          function ri(ii) {
                            return Xi.add(ii), () => {
                              Xi.delete(ii)
                            }
                          }

                          function ki(ii) {
                            return Qi.add(ii), () => {
                              Qi.delete(ii)
                            }
                          }

                          function ji() {
                            Di = 0, Zi = 0, vi = -1
                          }

                          function ni(ii, ui) {
                            if ("paced" === ii) return Zi += ui, null;
                            if ("drawn" !== ii && "skipped" !== ii) return null;
                            const Ui = ui + Zi;
                            return Zi = 0, Ui
                          }

                          function Vi(ii, ui, Ui, Ri) {
                            const Wi = (0, ei.k)(ui),
                              mi = ii > 0 ? performance.now() : 0;
                            for (let ei = 0; ei < ii; ei++)
                              for (const ii of Xi) try {
                                ii()
                              } catch (li) {
                                Ri(li)
                              }
                            if (ii > 0 && qi(performance.now() - mi), null !== Ui) {
                              for (const ii of Si) try {
                                ii(Ui)
                              } catch (li) {
                                Ri(li)
                              }
                              Di += Ui
                            }
                            if ("drawn" === ui) {
                              const ii = Di;
                              Di = 0;
                              for (const ui of Pi) try {
                                ui(ii)
                              } catch (li) {
                                Ri(li)
                              }
                            }
                            for (const ei of Qi) try {
                              ei(ii, Wi)
                            } catch (li) {
                              Ri(li)
                            }
                          }
                        }, 8131: (ii, ui, Ui) => {
                          Ui.d(ui, {
                            b: () => Gi,
                            c: () => Wi,
                            f: () => li
                          });
                          var ei = Ui(4500),
                            Ri = Ui(8140);

                          function Wi(ii) {
                            let {
                              action: ui,
                              flags: Ui
                            } = ii;
                            return "mid-fire" === ui && 0 !== (Ui & ei.b.AltLeftClick)
                          }
                          const mi = new Set;

                          function li(ii) {
                            return mi.add(ii), () => {
                              mi.delete(ii)
                            }
                          }

                          function Gi(ii) {
                            const ui = Ri.d[255 & ii];
                            if (void 0 === ui) return;
                            const Ui = ii >>> 8 & 255,
                              Wi = {
                                action: ui,
                                down: 0 !== (Ui & ei.b.Down),
                                flags: Ui,
                                press: ii >>> 16
                              };
                            for (const ei of mi) ei(Wi)
                          }
                        }, 8140: (ii, ui, Ui) => {
                          Ui.d(ui, {
                            d: () => Ri,
                            e: () => Wi,
                            g: () => mi,
                            i: () => ei,
                            l: () => li
                          });
                          const ei = {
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
                            Ri = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            Wi = {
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
                            mi = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            li = [16]
                        }, 7912: (ii, ui, Ui) => {
                          Ui.d(ui, {
                            b: () => li,
                            c: () => mi,
                            g: () => Ii
                          });
                          var ei = Ui(4500),
                            Ri = Ui(4506);
                          const Wi = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function mi(ii) {
                            return ii instanceof HTMLElement && (!!(ii.isContentEditable || ii instanceof HTMLTextAreaElement || ii instanceof HTMLSelectElement) || ii instanceof HTMLInputElement && !Wi.has(ii.type))
                          }

                          function li(ii) {
                            let ui = null;
                            const Ui = Ui => {
                                const Ri = mi(Ui);
                                Ri !== ui && (ui = Ri, ii(ei.g.UiCapture, ei.x.Keyboard, 0, 0, Ri ? ei.x.Keyboard : 0))
                              },
                              Ri = ii => {
                                Ui(ii.target)
                              },
                              Wi = ii => {
                                Ui(ii.relatedTarget)
                              },
                              li = () => {
                                Ui(document.activeElement)
                              },
                              Gi = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", Ri, Gi), document.addEventListener("focusout", Wi, Gi), document.addEventListener("keydown", li, Gi), Ui(document.activeElement), () => {
                              document.removeEventListener("focusin", Ri, Gi), document.removeEventListener("focusout", Wi, Gi), document.removeEventListener("keydown", li, Gi)
                            }
                          }
                          const Gi = new Map;

                          function Ii(ii, ui) {
                            var Ui;
                            let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            Gi.set(ei, (null !== (Ui = Gi.get(ei)) && void 0 !== Ui ? Ui : 0) & ~ii | ui & ii);
                            let Wi = 0;
                            for (const Ri of Gi.values()) Wi |= Ri;
                            return (0, Ri.w)(ii, Wi & ii)
                          }
                        }, 8201: (ii, ui, Ui) => {
                          function ei(ii) {
                            return {
                              notAfter: ii
                            }
                          }
                          Ui.d(ui, {
                            c: () => Gi,
                            d: () => Ii,
                            h: () => li,
                            j: () => ei,
                            l: () => Ri,
                            p: () => Wi,
                            r: () => mi,
                            u: () => vi,
                            y: () => Si
                          });
                          const Ri = ei("\\w$."),
                            Wi = ei("\\w.,");

                          function mi(ii) {
                            return ui => Gi(ui, ii)
                          }

                          function li(ii) {
                            return ui => !ii.test(ui.input.slice(0, ui.index))
                          }

                          function Gi(ii, ui) {
                            return ii.index > 0 && new RegExp(`[${ui}]`).test(ii.input[ii.index - 1])
                          }

                          function Ii(ii, ui, Ui) {
                            return function(ii) {
                              return void 0 !== ii && "function" !== typeof ii
                            }(Ui) ? function(ii, ui, Ui) {
                              const ei = ui.flags.replace(/[gy]/g, ""),
                                Ri = new RegExp(`[^${Ui}](?:${ui.source})`, `${ei}g`),
                                Wi = [],
                                mi = Ui => {
                                  const ei = Ui.index + Ui[0].length;
                                  return ("" === Ui[0] ? Pi(ii, ui, ei) : ei) - 1
                                },
                                li = new RegExp(`(?:${ui.source})`, `${ei}y`).exec(ii);
                              if (li) {
                                if (Wi.push(li), !ui.global) return Wi;
                                Ri.lastIndex = mi(li)
                              }
                              for (let Gi = Ri.exec(ii); Gi; Gi = Ri.exec(ii)) {
                                const Ui = Pi(ii, ui, Gi.index) - Gi.index;
                                if (Gi[0] = Gi[0].slice(Ui), Gi.index += Ui, Wi.push(Gi), !ui.global) break;
                                Ri.lastIndex = mi(Gi)
                              }
                              return Wi
                            }(ii, ui, Ui.notAfter) : function(ii, ui, Ui) {
                              const ei = new RegExp(ui.source, `${ui.flags.replace(/[gy]/g,"")}g`),
                                Ri = [];
                              for (let Wi = ei.exec(ii); Wi; Wi = ei.exec(ii))
                                if (!Ui || Ui(Wi)) {
                                  if (Ri.push(Wi), !ui.global) break;
                                  "" === Wi[0] && (ei.lastIndex = Pi(ii, ui, ei.lastIndex))
                                } else ei.lastIndex = Pi(ii, ui, Wi.index);
                              return Ri
                            }(ii, ui, Ui)
                          }

                          function vi(ii, ui, Ui, ei) {
                            let Ri = "",
                              Wi = 0;
                            for (const mi of Ii(ii, ui, Ui)) Ri += ii.slice(Wi, mi.index) + ei(mi), Wi = mi.index + mi[0].length;
                            return Ri + ii.slice(Wi)
                          }

                          function Si(ii, ui, Ui) {
                            const ei = [];
                            let Ri = 0;
                            for (const Wi of Ii(ii, ui, Ui)) ei.push(ii.slice(Ri, Wi.index)), Ri = Wi.index + Wi[0].length;
                            return [...ei, ii.slice(Ri)]
                          }

                          function Pi(ii, ui, Ui) {
                            var ei;
                            return Ui + (ui.unicode && (null !== (ei = ii.codePointAt(Ui)) && void 0 !== ei ? ei : 0) > 65535 ? 2 : 1)
                          }
                        }, 8217: (ii, ui, Ui) => {
                          Ui.d(ui, {
                            C: () => Ri,
                            G: () => ti,
                            K: () => Wi,
                            L: () => li,
                            N: () => mi,
                            Q: () => ei,
                            S: () => Pi,
                            U: () => vi,
                            Y: () => Oi,
                            Z: () => Si,
                            _: () => Ii,
                            c: () => Xi,
                            g: () => zi,
                            k: () => Qi,
                            o: () => Di,
                            p: () => si,
                            s: () => Zi,
                            v: () => Ti,
                            z: () => Gi
                          });
                          const ei = ["forest", "desert", "water", "night", "cave"];
                          const Ri = {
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
                            Wi = ["popular", "updated", "newest"],
                            mi = 3,
                            li = 32,
                            Gi = 300;

                          function Ii(ii, ui) {
                            return ii.slice(0, ui).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const vi = 64,
                            Si = 512,
                            Pi = 18e5;

                          function Di(ii) {
                            const ui = ii,
                              Ui = null === ui || void 0 === ui ? void 0 : ui.files;
                            return "number" === typeof(null === ui || void 0 === ui ? void 0 : ui.apiVersion) && "string" === typeof ui.name && (null === ui.author || "string" === typeof ui.author) && (void 0 === ui.keepCircleShadows || "boolean" === typeof ui.keepCircleShadows) && "object" === typeof Ui && null !== Ui && Object.values(Ui).every((ii => "string" === typeof ii))
                          }

                          function Zi(ii, ui) {
                            return {
                              apiVersion: ui.apiVersion,
                              name: ii.name,
                              author: ii.ownerName,
                              description: ii.description || null,
                              keepCircleShadows: !0 === ui.keepCircleShadows
                            }
                          }
                          const Xi = "Bloxdhub",
                            Qi = "https://bloxdhub.com/shaders";

                          function zi(ii) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(ii)}`
                          }
                          const Yi = "Screenshot generation failed.",
                            di = "Its screenshots couldn't be generated:";

                          function si(ii) {
                            var ui;
                            return ii === Yi || null !== (ui = null === ii || void 0 === ii ? void 0 : ii.startsWith(di)) && void 0 !== ui && ui
                          }

                          function Oi(ii, ui) {
                            return `shaderPacks/${ii}/${ui}.json`
                          }

                          function ti(ii, ui, Ui, ei) {
                            return null === ui.renderId ? Ti(ii, ui.baselineVersion, Ui, ei) : `${ii}/${function(ii,ui,Ui,ei){return`shaderPacks/${ii}/${ui}/${Ui}-${ei}.webp`}(ui.packId,ui.renderId,Ui,ei)}`
                          }

                          function Ti(ii, ui, Ui, ei) {
                            return `${ii}/${function(ii,ui,Ui){return`shaderPacks/baseline/${ii}/${ui}-${Ui}.webp`}(ui,Ui,ei)}`
                          }
                        }, 8158: (ii, ui, Ui) => {
                          Ui.d(ui, {
                            d: () => ei
                          });
                          const ei = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 8050: ii => {
                          ii.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 8061: ii => {
                          ii.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 8052: ii => {
                          ii.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const ii in modules) Object.freeze(modules[ii]);