export const id = 111;
export const ids = [111, 135];
export const modules = {
    8433: (mm, xm, Qm) => {
        Qm.r(xm), Qm.d(xm, {
          default: () => Kg
        });
        var am = Qm(54),
          Xm = Qm(1349),
          Om = Qm.n(Xm),
          nm = Qm(2012),
          gm = Qm(2014),
          Ym = Qm(16),
          cm = Qm(63),
          Km = Qm(8440),
          ym = Qm(8450),
          em = Qm(8453),
          Fm = Qm(5129),
          bm = Qm(1375);
        const Vm = "/textures/docs/icons";

        function Dm(mm) {
          let {
            name: xm,
            isTinted: Qm,
            className: am,
            style: Xm
          } = mm;
          const nm = `${Vm}/${xm}.png`;
          return Qm ? (0, bm.jsxs)("span", {
            className: Om()("DocsPixelIcon", "Tinted", am),
            "aria-hidden": "true",
            style: Xm,
            children: [(0, bm.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${nm}")`,
                WebkitMaskImage: `url("${nm}")`
              }
            }), (0, bm.jsx)("img", {
              src: nm,
              alt: ""
            })]
          }) : (0, bm.jsx)("img", {
            className: Om()("DocsPixelIcon", am),
            src: nm,
            alt: "",
            "aria-hidden": "true",
            style: Xm
          })
        }
        const um = 1500;

        function Pm() {
          const [mm, xm] = (0, am.useState)(null);
          (0, am.useEffect)((() => {
            if (null === mm) return;
            const Qm = setTimeout((() => {
              xm(null)
            }), um);
            return () => {
              clearTimeout(Qm)
            }
          }), [mm]);
          return [mm, mm => {
            (0, Fm.i)(mm).then((() => {
              xm({
                text: mm,
                failed: !1
              })
            }), (Qm => {
              console.error("Could not copy to the clipboard", Qm), xm({
                text: mm,
                failed: !0
              })
            }))
          }]
        }

        function tm(mm) {
          let {
            text: xm,
            label: Qm,
            className: am
          } = mm;
          const [Xm, nm] = Pm(), gm = !1 === (null === Xm || void 0 === Xm ? void 0 : Xm.failed);
          return (0, bm.jsxs)("button", {
            type: "button",
            className: Om()("DocsCopyButton", am, {
              Copied: gm
            }),
            title: "Copy to clipboard",
            "aria-label": Qm ? void 0 : `Copy ${xm}`,
            onClick: mm => {
              mm.stopPropagation(), nm(xm)
            },
            children: [(0, bm.jsx)(Dm, {
              name: gm ? "check" : "copy"
            }), Qm && (0, bm.jsx)("span", {
              children: gm ? "Copied" : null !== Xm && void 0 !== Xm && Xm.failed ? "Copy failed" : Qm
            })]
          })
        }
        const Jm = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          Am = new RegExp(`(?:${Jm}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function Zm(mm, xm) {
          let Qm = "",
            am = 0;
          for (; am < mm.length;) {
            var Xm;
            const Om = null !== (Xm = mm[am - 1]) && void 0 !== Xm ? Xm : " ",
              nm = !/[\w`#.]/.test(Om) ? km(mm, am, xm) : 0;
            nm > 0 ? (Qm += `\`${mm.slice(am,am+nm)}\``, am += nm) : (Qm += mm[am], am++)
          }
          return Qm
        }

        function km(mm, xm, Qm) {
          var am;
          const Xm = mm.slice(xm),
            Om = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(Xm);
          if (Om) return Om[0].length;
          const nm = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(Xm);
          if (nm) return nm[0].length;
          Am.lastIndex = 0;
          const gm = Am.exec(Xm);
          if (gm) return gm[0].length + Sm(Xm, gm[0].length);
          const Ym = /^!?([A-Za-z_]\w*)/.exec(Xm);
          if (!Ym) return 0;
          const cm = Ym[1],
            Km = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(cm);
          let ym = Ym[0].length;
          if ((Km || /^[a-z]/.test(cm)) && "*" === Xm[ym] && !/\w/.test(null !== (am = Xm[ym + 1]) && void 0 !== am ? am : "")) return ym + 1;
          const em = /^<[\w<>, ]*>/.exec(Xm.slice(ym)),
            Fm = ym + (em && Qm.has(cm) ? em[0].length : 0),
            bm = Sm(Xm, Fm);
          if (bm > 0 && (Km || Qm.has(cm))) ym = Fm + bm;
          else if (!Km && ! function(mm, xm) {
              return xm.has(mm) && !om.has(mm) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(mm)
            }(cm, Qm)) return 0;
          const Vm = /^(?:\.[A-Za-z_]\w*)+/.exec(Xm.slice(ym));
          return ym + (Vm ? Vm[0].length : 0)
        }
        const om = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function Sm(mm, xm) {
          if ("(" !== mm[xm]) return 0;
          let Qm = 0;
          for (let am = xm; am < mm.length; am++)
            if ("(" === mm[am]) Qm++;
            else if (")" === mm[am] && (Qm--, 0 === Qm)) return am - xm + 1;
          return 0
        }

        function Tm(mm, xm) {
          const Qm = [];
          let am = [],
            Xm = [],
            Om = !1;
          const nm = () => {
              am.length > 0 && (Qm.push(Zm(am.join(" "), xm)), am = [])
            },
            gm = () => {
              Xm.length > 0 && (Qm.push(Xm.map((mm => `- ${Zm(mm,xm)}`)).join("\n")), Xm = []), Om = !1
            };
          for (const Ym of mm) {
            const mm = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(Ym);
            "" === Ym.trim() ? (nm(), gm()) : Ym.startsWith("- ") ? (nm(), Xm.push(Ym.slice(2))) : mm ? (nm(), Xm.push(`**${mm[1]}**: ${mm[2]}`)) : /^\s/.test(Ym) && Xm.length > 0 ? Xm[Xm.length - 1] += ` ${Ym.trim()}` : Om ? Xm.push(Ym) : /^\w+:$/.test(Ym) && 0 === am.length ? (gm(), am.push(Ym), nm(), Om = !0) : (gm(), am.push(Ym))
          }
          return nm(), gm(), Qm.join("\n\n")
        }
        Km.d.registerLanguage("javascript", ym.e), Km.d.registerLanguage("typescript", em.c), Km.d.registerLanguage("wgsl", (function(mm) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [mm.C_LINE_COMMENT_MODE, mm.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${Jm}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const rm = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          dm = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          sm = 24;

        function Gm(mm) {
          let {
            code: xm,
            lang: Qm,
            compact: Xm = !1
          } = mm;
          const nm = (0, am.useMemo)((() => function(mm, xm) {
              const Qm = rm[xm];
              return Qm ? Km.d.highlight(mm, {
                language: Qm
              }).value : mm.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(xm, Qm)), [xm, Qm]),
            gm = xm.split("\n").length,
            Ym = !Xm && gm > sm + 6,
            [cm, ym] = (0, am.useState)(!1),
            em = rm[Qm];
          return (0, bm.jsxs)("div", {
            className: Om()("DocsCodeBlock", {
              Compact: Xm,
              Collapsed: Ym && !cm
            }),
            children: [!Xm && (0, bm.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, bm.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: em ? dm[em] : "Text"
              }), (0, bm.jsx)(tm, {
                text: xm,
                label: "Copy"
              })]
            }), (0, bm.jsx)("pre", {
              children: (0, bm.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: nm
                }
              })
            }), Ym && (0, bm.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": cm,
              onClick: () => {
                ym(!cm)
              },
              children: [(0, bm.jsx)(Dm, {
                name: cm ? "chevron-up" : "chevron-down"
              }), cm ? "Show less" : `Show all ${gm} lines`]
            })]
          })
        }
        var fm = Qm(8487);
        var hm = Qm(8462);
        const Um = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Nm(mm) {
          const xm = new Map;
          let Qm, am = [],
            Xm = !1;
          const Om = () => {
            Qm && xm.set(Qm.name, Qm.lines.join("\n").trimEnd())
          };
          for (const nm of mm.split("\n")) {
            const mm = nm.match(Um);
            Xm || nm.startsWith("/*") ? (Xm || (Om(), Qm = void 0), am.push(nm), Xm = !nm.includes("*/")) : mm ? (Om(), Qm = {
              name: mm[1],
              lines: [...am, nm]
            }, am = []) : Qm && (nm.startsWith(" ") || nm.startsWith("\t") || /^[}\])|]/.test(nm)) ? Qm.lines.push(nm) : Qm && "" !== nm.trim() && (Om(), Qm = void 0)
          }
          return Om(), xm
        }
        var wm = Qm(8479),
          Im = Qm(8481),
          Em = Qm(8485);
        const Bm = "# Block Textures\n\nThe 1034 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane, Black One Way Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane, Blue One Way Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane, Brown One Way Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane, Cyan One Way Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane, Gray One Way Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane, Green One Way Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane, Light Blue One Way Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane, Light Gray One Way Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane, Lime One Way Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane, Magenta One Way Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane, Orange One Way Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane, Pink One Way Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane, Purple One Way Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane, Red One Way Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane, White One Way Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane, Yellow One Way Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassBlack`               | `one_way_glass_black.png`                     | Black One Way Glass |\n| `bloxdTextureIdOneWayGlassBlue`                | `one_way_glass_blue.png`                      | Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassBrown`               | `one_way_glass_brown.png`                     | Brown One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOneWayGlassCyan`                | `one_way_glass_cyan.png`                      | Cyan One Way Glass |\n| `bloxdTextureIdOneWayGlassGray`                | `one_way_glass_gray.png`                      | Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassGreen`               | `one_way_glass_green.png`                     | Green One Way Glass |\n| `bloxdTextureIdOneWayGlassLightBlue`           | `one_way_glass_light_blue.png`                | Light Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassLightGray`           | `one_way_glass_light_gray.png`                | Light Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassLime`                | `one_way_glass_lime.png`                      | Lime One Way Glass |\n| `bloxdTextureIdOneWayGlassMagenta`             | `one_way_glass_magenta.png`                   | Magenta One Way Glass |\n| `bloxdTextureIdOneWayGlassOrange`              | `one_way_glass_orange.png`                    | Orange One Way Glass |\n| `bloxdTextureIdOneWayGlassPink`                | `one_way_glass_pink.png`                      | Pink One Way Glass |\n| `bloxdTextureIdOneWayGlassPurple`              | `one_way_glass_purple.png`                    | Purple One Way Glass |\n| `bloxdTextureIdOneWayGlassRed`                 | `one_way_glass_red.png`                       | Red One Way Glass |\n| `bloxdTextureIdOneWayGlassWhite`               | `one_way_glass_white.png`                     | White One Way Glass |\n| `bloxdTextureIdOneWayGlassYellow`              | `one_way_glass_yellow.png`                    | Yellow One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          pm = "bloxdTextureId",
          lm = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let Mm = null;

        function im() {
          return Mm ??= function(mm) {
            var xm, Qm;
            const am = mm.replace(/\r\n/g, "\n").split("\n"),
              Xm = am.findIndex((mm => mm.startsWith("|")));
            if (-1 === Xm) throw new Error("BLOCK_TEXTURES.md has no table");
            const Om = am.slice(0, Xm),
              nm = null === (xm = /^# (.+)$/.exec(null !== (Qm = Om[0]) && void 0 !== Qm ? Qm : "")) || void 0 === xm ? void 0 : xm[1];
            if (!nm) throw new Error("BLOCK_TEXTURES.md has no title");
            const gm = am.slice(Xm + 2).filter((mm => mm.startsWith("|"))).map((mm => {
              var xm;
              const Qm = lm.exec(mm);
              if (!Qm) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${mm}`);
              return {
                name: Qm[1],
                file: Qm[2],
                frames: null !== (xm = Qm[3]) && void 0 !== xm ? xm : Qm[4] ? `to ${Qm[4]}` : null,
                blocks: Qm[5]
              }
            }));
            return {
              title: nm,
              intro: Om.slice(1).join("\n").trim(),
              textures: gm
            }
          }(Bm), Mm
        }

        function Wm() {
          return im().textures
        }

        function jm(mm) {
          return `texture-${mm.slice(pm.length)}`
        }
        const qm = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function zm(mm) {
          return /^fn\b/.test(mm) ? "fn" : /^struct\b/.test(mm) ? "struct" : "const"
        }
        const Lm = /^fn (bloxd\w+)\(/;

        function Cm(mm) {
          return mm.replace(/^\/\/ ?/, "")
        }

        function Rm(mm) {
          const xm = mm.replace(/\r\n/g, "\n").split("\n"),
            Qm = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let am = [],
            Xm = null,
            Om = null,
            nm = -2,
            gm = 0;
          const Ym = (mm, xm, gm, Ym, cm) => {
            const Km = Qm.declarations.at(-1);
            var ym;
            "fn" !== mm || null !== Xm || 0 !== am.length || "fn" !== (null === Km || void 0 === Km ? void 0 : Km.kind) || !Km.names.includes(xm) && nm !== Ym - 1 || Km.condition !== Om ? (Qm.declarations.push({
              kind: mm,
              names: [xm],
              doc: null !== (ym = Xm) && void 0 !== ym ? ym : [],
              notes: am,
              code: gm,
              condition: Om
            }), am = []) : (Km.code.push(...nm === Ym - 1 ? [] : [""], ...gm), Km.names.includes(xm) || Km.names.push(xm));
            Xm = null, nm = cm
          };
          for (; gm < xm.length;) {
            const mm = xm[gm];
            if (mm.startsWith("//")) {
              var cm;
              const mm = gm,
                Om = [];
              for (; gm < xm.length && xm[gm].startsWith("//");) Om.push(Cm(xm[gm])), gm++;
              if (Om.every((mm => Lm.test(mm)))) {
                Om.forEach(((xm, Qm) => {
                  Ym("hook", Lm.exec(xm)[1], [xm], mm + Qm, mm + Qm)
                }));
                continue
              }
              const nm = null !== (cm = xm[gm]) && void 0 !== cm ? cm : "";
              "" === nm.trim() || nm.startsWith("#") ? 0 === Qm.declarations.length && 0 === am.length && "" === nm.trim() ? Qm.intro.push(Om) : am.push(Om) : Xm = Om;
              continue
            }
            if ("" === mm.trim()) {
              gm++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(mm)) {
              Om = mm.trim(), gm++;
              continue
            }
            if ("#endif" === mm.trim()) {
              Om = null, gm++;
              continue
            }
            const nm = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(mm);
            if (nm) {
              var Km;
              Xm = nm[2] ? [nm[2]] : null !== (Km = Xm) && void 0 !== Km ? Km : [], Ym("define", nm[1], [`#define ${nm[1]}`], gm, gm), gm++;
              continue
            }
            const ym = qm.exec(mm);
            if (!ym) throw new Error(`Unexpected line ${gm+1} of a kit .wgsl file: ${mm}`);
            const em = gm,
              Fm = [mm],
              bm = !mm.endsWith("{");
            if (!bm)
              do {
                if (gm++, gm >= xm.length) throw new Error(`${ym[1]}, from line ${em+1}, never closes`);
                Fm.push(xm[gm])
              } while ("}" !== xm[gm]);
            const Vm = bm ? [mm.replace(/\s*\{ \.\.\. \}$/, "")] : Fm;
            Ym(zm(mm), ym[1], Vm, em, gm), gm++
          }
          return Qm.endNotes = am, Qm
        }

        function Hm(mm) {
          const xm = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? mm.doc.map((mm => `// ${mm}`)) : [], ...mm.code];
          return (mm.condition ? [mm.condition, ...xm, "#endif"] : xm).join("\n")
        }

        function mx(mm) {
          var xm, Qm, am;
          const [Xm, ...Om] = mm.split(/^(?=## )/m);
          return {
            title: null !== (xm = null === (Qm = /^# (.+)$/m.exec(Xm)) || void 0 === Qm || null === (am = Qm[1]) || void 0 === am ? void 0 : am.trim()) && void 0 !== xm ? xm : "",
            intro: Xm.replace(/^# .+\n/m, "").trim(),
            groups: Om.map((mm => {
              var xm;
              const Qm = mm.indexOf("\n"),
                am = mm.slice(3, -1 === Qm ? void 0 : Qm).trim();
              let Xm = -1 === Qm ? "" : mm.slice(Qm + 1);
              const Om = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(Xm);
              return Om && (Xm = Xm.slice(Om[0].length)), {
                heading: am,
                from: Om ? null !== (xm = Om[1]) && void 0 !== xm ? xm : "end" : null,
                prose: Xm.trim()
              }
            }))
          }
        }

        function xx(mm) {
          var xm;
          const {
            guide: Qm,
            declarations: am,
            functionNames: Xm
          } = mm, Om = mm => mm.map((mm => Tm(mm, Xm))), nm = new Map;
          let gm = -1;
          for (const em of Qm.groups) {
            if (null === em.from || "end" === em.from) continue;
            const mm = am.findIndex((mm => mm.names.includes(em.from)));
            if (-1 === mm) throw new Error(`"${Qm.title}" starts its group "${em.heading}" at ${em.from}, which it doesn't show`);
            if (mm <= gm) throw new Error(`"${Qm.title}"'s group "${em.heading}" starts before the group above it`);
            nm.set(em.heading, mm), gm = mm
          }
          if (am.length > 0 && (0 === nm.size || 0 !== Math.min(...nm.values()))) throw new Error(`"${Qm.title}" has no group for ${am[0].names[0]}`);
          const Ym = [...nm.values()].sort(((mm, xm) => mm - xm)),
            cm = [];
          for (const em of Qm.groups) {
            const xm = [`## ${em.heading}`];
            var Km;
            if ("end" === em.from) xm.push(...Om(null !== (Km = mm.endNotes) && void 0 !== Km ? Km : []));
            const Qm = nm.get(em.heading),
              Xm = [];
            if (void 0 !== Qm) {
              const nm = Ym.find((mm => mm > Qm));
              am.slice(Qm, nm).forEach(((Qm, am) => {
                var nm, gm;
                0 === am && xm.push(...Om(Qm.notes), ...Om(null !== (nm = null === (gm = mm.groupNotes) || void 0 === gm ? void 0 : gm.call(mm, Qm)) && void 0 !== nm ? nm : []));
                Xm.push(Qx(Qm, 0 === am ? [] : Qm.notes, mm))
              }))
            }
            xm.push(em.prose, ...Xm), cm.push(xm.filter(Boolean).join("\n\n"))
          }
          const ym = [Qm.intro, ...Om(null !== (xm = mm.intro) && void 0 !== xm ? xm : [])];
          return [`# ${Qm.title}`, ym.filter(Boolean).join("\n\n"), ...cm].join("\n\n") + "\n"
        }

        function Qx(mm, xm, Qm) {
          var am, Xm;
          const Om = null !== (am = null === (Xm = Qm.source) || void 0 === Xm ? void 0 : Xm.call(Qm, mm)) && void 0 !== am ? am : Hm(mm),
            nm = [mm.doc, ...xm].filter((mm => mm.length > 0)).map((mm => Tm(mm, Qm.functionNames)));
          return [`### ${mm.names.join(", ")}`, `\`\`\`wgsl\n${Om}\n\`\`\``, ...nm].join("\n\n")
        }
        const ax = new WeakMap;

        function Xx(mm) {
          let xm = ax.get(mm);
          if (!xm) {
            xm = {
              intro: [],
              cards: []
            };
            for (const Qm of mm.blocks) "heading" === Qm.kind && 3 === Qm.level ? xm.cards.push({
              heading: Qm,
              blocks: []
            }) : xm.cards.length > 0 ? xm.cards[xm.cards.length - 1].blocks.push(Qm) : xm.intro.push(Qm);
            ax.set(mm, xm)
          }
          return xm
        }

        function Ox(mm, xm, Qm) {
          return mm.toLowerCase().includes(Qm) || xm.some((mm => (0, fm.j)(mm).toLowerCase().includes(Qm)))
        }

        function nx(mm, xm) {
          const {
            cards: Qm
          } = Xx(mm);
          return !xm || mm.heading.text.toLowerCase().includes(xm) ? Qm : Qm.filter((mm => Ox(mm.heading.text, mm.blocks, xm)))
        }
        const gx = "shaders",
          Yx = "shaders";
        let vx = null;

        function cx() {
          return vx ??= {
            api: Rm(wm),
            wgsl: Rm(Im),
            defaultPack: Rm(Em)
          }, vx
        }

        function Kx() {
          const {
            api: mm,
            wgsl: xm
          } = cx();
          return new Set([...mm.declarations, ...xm.declarations].filter((mm => "fn" === mm.kind || "hook" === mm.kind)).flatMap((mm => mm.names)))
        }
        const yx = {
            define: 0,
            const: 1,
            struct: 2
          },
          ex = [{
            id: gx,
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
            build: mm => {
              const {
                api: xm,
                defaultPack: Qm
              } = cx(), [am, ...Xm] = xm.declarations.filter((mm => "hook" === mm.kind)), Om = new Map(Qm.declarations.map((mm => [mm.names[0], mm])));
              return xx({
                guide: mx(mm),
                intro: am.notes,
                declarations: [{
                  ...am,
                  notes: []
                }, ...Xm],
                functionNames: Kx(),
                source: mm => {
                  const xm = Om.get(mm.names[0]);
                  return xm ? Hm(xm, !0) : Hm(mm)
                },
                groupNotes: mm => {
                  const xm = Om.get(mm.names[0]);
                  return xm && xm.notes.length > 0 ? [xm.notes[xm.notes.length - 1]] : []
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
            build: mm => {
              const {
                api: xm
              } = cx();
              return xx({
                guide: mx(mm),
                declarations: xm.declarations.filter((mm => "fn" === mm.kind)),
                intro: xm.intro,
                functionNames: Kx()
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
            build: mm => {
              const {
                api: xm
              } = cx(), Qm = xm.declarations.filter((mm => void 0 !== yx[mm.kind])).sort(((mm, xm) => yx[mm.kind] - yx[xm.kind]));
              return xx({
                guide: mx(mm),
                declarations: Qm,
                functionNames: Kx()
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
            build: mm => {
              const {
                wgsl: xm
              } = cx();
              return xx({
                guide: mx(mm),
                declarations: xm.declarations,
                intro: xm.intro,
                endNotes: xm.endNotes,
                functionNames: Kx()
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
                title: mm,
                intro: xm,
                textures: Qm
              } = im(), am = new Map;
              for (const Om of Qm) {
                var Xm;
                const mm = Om.name.charAt(pm.length).toUpperCase();
                am.set(mm, [...null !== (Xm = am.get(mm)) && void 0 !== Xm ? Xm : [], Om])
              }
              return [`# ${mm}`, xm, ...[...am].map((mm => {
                let [xm, Qm] = mm;
                return [`## ${xm}`, "| Name | File | Blocks |\n|---|---|---|\n" + Qm.map((mm => {
                  const xm = mm.frames ? ` (${mm.frames})` : "";
                  return `| \`${mm.name}\` | \`${mm.file}\`${xm} | ${mm.blocks} |`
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
          Fx = Object.fromEntries(ex.flatMap((mm => mm.file ? [
            [mm.file, mm.id]
          ] : []))),
          bx = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function Vx(mm) {
          return "methods" === mm || "callbacks" === mm || "settings" === mm
        }
        const Dx = {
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
              setterSnippet: (mm, xm) => `api.setClientOption(playerId, "${mm}", ${xm})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (mm, xm) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${mm}", ${xm})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (mm, xm) => `api.setMobSetting(mobId, "${mm}", ${xm})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (mm, xm) => `api.setVehicleSetting(vehicleId, "${mm}", ${xm})`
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
          ux = {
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

        function Px(mm) {
          return mm.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function tx(mm) {
          let xm = !1;
          return mm.split("\n").map((mm => (mm.startsWith("```") && (xm = !xm), !xm && /^#{3,} /.test(mm) ? mm.slice(1) : mm))).join("\n")
        }

        function Jx(mm, xm, Qm) {
          const am = Qm.trimStart(),
            Xm = am.search(/\n\s*\n/);
          if (-1 === Xm) throw new Error(`The "${mm}" How-To has a ${xm} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: xm,
            note: am.slice(0, Xm).replace(/\s*\n\s*/g, " ")
          }, am.slice(Xm).trimStart()]
        }

        function Ax(mm) {
          return "readme" === mm ? "getting-started" : Px(mm)
        }
        const Zx = "## Glossary of Referenced Types";
        const kx = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...hm.e.flatMap((mm => {
            const xm = {
              id: mm.id,
              slug: Ax(mm.id),
              section: "codeApi",
              title: mm.title,
              markdown: mm.content,
              ...Dx[mm.id]
            };
            if ("readme" === mm.id) return function(mm) {
              const xm = mm.markdown.indexOf(Zx),
                Qm = mm.markdown.indexOf("\n```", xm),
                am = mm.markdown.indexOf("\n```", Qm + 1);
              if (-1 === xm || -1 === Qm || -1 === am) throw new Error(`Getting started has no "${Zx}" section with a code block`);
              const Xm = mm.markdown.slice(xm + 31, Qm).trim(),
                Om = [...Nm(mm.markdown.slice(mm.markdown.indexOf("\n", Qm + 1) + 1, am))].map((mm => {
                  let [xm, Qm] = mm;
                  return `## ${xm}\n\n\`\`\`ts\n${Qm}\n\`\`\`\n`
                })),
                nm = mm.markdown.slice(mm.markdown.indexOf("\n", am + 1) + 1);
              return [{
                ...mm,
                markdown: `${mm.markdown.slice(0,xm)}${nm}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Xm}\n\n${Om.join("\n")}`
              }]
            }(xm);
            if ("howTo" === mm.id) {
              const {
                parent: mm,
                guides: Qm
              } = function(mm) {
                const [xm, ...Qm] = mm.markdown.split(/^(?=## )/m), am = [xm], Xm = [];
                for (const nm of Qm) {
                  var Om;
                  const xm = nm.indexOf("\n"),
                    Qm = nm.slice(3, xm).trim(),
                    gm = nm.slice(xm + 1);
                  if (!gm.includes("```")) {
                    am.push(nm);
                    continue
                  }
                  const {
                    badge: Ym,
                    ...cm
                  } = null !== (Om = ux[Qm]) && void 0 !== Om ? Om : {
                    icon: "lightbulb",
                    summary: `How to use ${Qm.toLowerCase()} in World Code.`
                  }, [Km, ym] = Ym ? Jx(Qm, Ym, gm) : [void 0, gm];
                  Xm.push({
                    section: mm.section,
                    id: `${mm.id}${Qm.split(/[^A-Za-z0-9]+/).map((mm=>mm.charAt(0).toUpperCase()+mm.slice(1))).join("")}`,
                    slug: `${mm.slug}-${Px(Qm)}`,
                    title: Qm,
                    layout: "article",
                    sourceAnchor: (0, fm.r)(Qm),
                    markdown: `# ${Qm}\n\n${tx(ym)}`,
                    badge: Km,
                    ...cm
                  })
                }
                return {
                  parent: {
                    ...mm,
                    markdown: am.join(""),
                    childPageIds: Xm.map((mm => mm.id))
                  },
                  guides: Xm
                }
              }(xm);
              return [mm, ...Qm]
            }
            return [xm]
          })), ... function() {
            const mm = ex.map((mm => {
              var xm, Qm;
              let {
                id: am,
                file: Xm,
                path: Om,
                source: nm,
                build: gm,
                ...Ym
              } = mm;
              const cm = function(mm) {
                  return mm.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((mm, xm, Qm) => {
                    var am;
                    const Xm = null !== (am = Fx[xm]) && void 0 !== am ? am : bx[xm];
                    if (!Xm) throw new Error(`A link to ${xm}, which isn't a docs page`);
                    return `](#${Xm}${Qm?`-${Qm}`:""})`
                  }))
                }(null !== nm && void 0 !== nm ? nm : ""),
                Km = function(mm) {
                  return mm.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${Fx["BLOCK_TEXTURES.md"]})`)
                }(gm ? gm(cm) : cm),
                ym = null === (xm = /^# (.+)$/m.exec(Km)) || void 0 === xm || null === (Qm = xm[1]) || void 0 === Qm ? void 0 : Qm.trim();
              if (!ym) throw new Error(`The shader docs page ${am} has no # title`);
              return {
                id: am,
                slug: Om ? `${Yx}/${Om}` : Yx,
                title: ym,
                markdown: Km,
                section: "shaders",
                ...Ym
              }
            }));
            return mm[0].cardPageIds = mm.slice(1).map((mm => mm.id)), mm
          }()],
          ox = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...kx.filter((mm => void 0 !== mm.sourceAnchor)).map((mm => mm.id))]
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
            pageIds: kx.filter((mm => "shaders" === mm.section)).map((mm => mm.id))
          }];

        function Sx(mm) {
          return kx.find((xm => xm.id === mm))
        }
        const Tx = new Map;

        function rx(mm) {
          let xm = Tx.get(mm.id);
          return xm || (xm = (0, fm.v)(mm.markdown, "changelog" === mm.layout ? 3 : 2), Tx.set(mm.id, xm)), xm
        }

        function dx(mm, xm) {
          return rx(mm).sections.some((mm => mm.heading.anchor === xm || mm.blocks.some((mm => "heading" === mm.kind && mm.anchor === xm))))
        }

        function sx(mm) {
          const [xm, ...Qm] = mm.replace(/^#/, "").split("-"), am = kx.find((mm => mm.id === xm));
          if (!am) return null;
          const Xm = Qm.length > 0 ? (0, fm.r)(Qm.join("-")) : "";
          for (const nm of null !== (Om = am.childPageIds) && void 0 !== Om ? Om : []) {
            var Om;
            const mm = Sx(nm);
            if (mm.sourceAnchor === Xm) return {
              page: mm,
              anchor: ""
            };
            if (dx(mm, Xm)) return {
              page: mm,
              anchor: Xm
            }
          }
          return {
            page: am,
            anchor: Xm
          }
        }
        const Gx = {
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

        function fx(mm, xm) {
          let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const am = xm.slug ? `${mm}/${xm.slug}` : mm;
          return Qm ? `${am}#${Qm}` : am
        }
        var hx = Qm(8491);
        const Ux = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Nx = new Set(["GameApi", "Console", "_TypeOf"]),
          wx = 4;

        function Ix(mm) {
          let xm = mm.length;
          for (; xm > 0 && "" === mm[xm - 1].trim();) xm--;
          return mm.slice(0, xm)
        }

        function Ex(mm) {
          var xm;
          const Qm = Ix(mm);
          if (null === (xm = Qm.at(-1)) || void 0 === xm || !xm.trimEnd().endsWith("*/")) return {
            lines: Qm,
            doc: ""
          };
          const am = Qm.findLastIndex((mm => mm.startsWith("/**")));
          return -1 === am ? {
            lines: Qm,
            doc: ""
          } : {
            lines: Ix(Qm.slice(0, am)),
            doc: Qm.slice(am).join("\n")
          }
        }

        function Bx(mm) {
          var xm;
          const Qm = mm.split("\n"),
            am = Qm.flatMap(((mm, xm) => Ux.test(mm) ? [xm] : []));
          let Xm = Ex(Qm.slice(0, null !== (xm = am[0]) && void 0 !== xm ? xm : Qm.length)).doc;
          return am.map(((mm, xm) => {
            var Om;
            const nm = Ex(Qm.slice(mm, null !== (Om = am[xm + 1]) && void 0 !== Om ? Om : Qm.length)),
              gm = {
                name: Qm[mm].match(Ux)[1],
                doc: Xm,
                lines: nm.lines
              };
            return Xm = nm.doc, gm
          }))
        }

        function px(mm) {
          var xm;
          const Qm = mm.match(/^readonly \[([\s\S]*)\]$/);
          return Qm ? null !== (xm = Qm[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== xm ? xm : [] : null
        }

        function lx(mm) {
          if (!mm.startsWith("{") || !mm.endsWith("}")) return null;
          const xm = {
              keys: [],
              values: []
            },
            Qm = mm => {
              const Qm = mm.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Qm && (xm.keys.push(Qm[1].startsWith('"') ? Qm[1] : `"${Qm[1]}"`), xm.values.push(Qm[2].trim()))
            };
          let am = 0,
            Xm = "";
          for (const Om of mm.slice(1, -1)) "{[(".includes(Om) ? am++ : "}])".includes(Om) && am--, ";" === Om && 0 === am ? (Qm(Xm), Xm = "") : Xm += Om;
          return Qm(Xm), xm
        }

        function Mx(mm) {
          return mm.length > wx ? `\n\t| ${mm.join("\n\t| ")}` : mm.join(" | ")
        }

        function ix(mm, xm) {
          const Qm = function(mm, xm) {
            return mm.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((mm, Qm) => {
              var am;
              const Xm = null === (am = xm.get(Qm)) || void 0 === am ? void 0 : am.object;
              return Xm ? Mx(Xm.values) : mm
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((mm, Qm) => {
              var am, Xm;
              const Om = null === (am = xm.get(Qm)) || void 0 === am || null === (Xm = am.object) || void 0 === Xm ? void 0 : Xm.values.map(px);
              return null !== Om && void 0 !== Om && Om.every((mm => null !== mm)) ? Mx([...new Set(Om.flat())]) : mm
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((mm, Qm) => {
              var am;
              const Xm = null === (am = xm.get(Qm)) || void 0 === am ? void 0 : am.members;
              return Xm ? Mx(Xm) : mm
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((mm, Qm) => {
              var am;
              const Xm = null === (am = xm.get(Qm)) || void 0 === am ? void 0 : am.object;
              return Xm ? Mx(Xm.keys) : mm
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((mm, Qm) => {
              var am, Xm;
              return null !== (am = null === (Xm = xm.get(Qm)) || void 0 === Xm ? void 0 : Xm.text) && void 0 !== am ? am : mm
            }))
          }(mm.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), xm);
          return [mm.doc, Qm].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function Wx(mm) {
          const xm = Bx(mm),
            Qm = function(mm) {
              const xm = new Map,
                Qm = mm.find((mm => "_TypeOf" === mm.name));
              let am = null;
              const Xm = () => {
                if (am) {
                  const mm = am.lines.join("\n");
                  xm.set(am.name, {
                    text: mm,
                    members: px(mm),
                    object: lx(mm)
                  })
                }
              };
              for (const Om of Qm.lines.slice(1, -1)) {
                const mm = Om.match(/^\t([\w$]+): (.+)$/);
                mm ? (Xm(), am = {
                  name: mm[1],
                  lines: [mm[2]]
                }) : am && am.lines.push(Om.replace(/^\t/, ""))
              }
              return Xm(), xm
            }(xm),
            am = new Map;
          for (const Xm of xm) Nx.has(Xm.name) || am.has(Xm.name) || am.set(Xm.name, ix(Xm, Qm));
          return am
        }
        let jx, qx, zx;

        function Lx() {
          return qx ??= function(mm) {
            const xm = Bx(mm).find((mm => "GameApi" === mm.name)),
              Qm = new Map,
              am = xm.lines;
            for (let Om = 0; Om < am.length; Om++) {
              var Xm;
              if (!am[Om].trimStart().startsWith("/**")) continue;
              const mm = Om;
              for (; Om < am.length && !am[Om].includes("*/");) Om++;
              const xm = null === (Xm = am[Om + 1]) || void 0 === Xm ? void 0 : Xm.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!xm) continue;
              let nm = null;
              const gm = [];
              let Ym = "description",
                cm = !1;
              for (const Qm of am.slice(mm, Om + 1).join("\n").split("\n").map((mm => mm.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const mm = Qm.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                mm ? (nm = mm[1].trim(), Ym = "deprecation") : Qm.startsWith("@") ? (Ym = "otherTag", cm = !0) : "" === Qm.trim() ? cm || (Ym = "description", gm.push(Qm)) : "deprecation" !== Ym || /^[A-Z]/.test(Qm.trim()) ? "otherTag" !== Ym && (Ym = "description", gm.push(Qm)) : nm = `${nm} ${Qm.trim()}`.trim()
              }
              Qm.set(xm[1], {
                deprecation: nm,
                description: gm.join("\n").trim()
              })
            }
            return Qm
          }(hx.default), qx
        }

        function Cx() {
          if (!zx) {
            zx = new Map;
            for (const mm of kx) {
              const xm = (0, fm.u)(rx(mm)).flatMap((mm => mm.blocks));
              for (const mm of (0, fm.k)(xm))
                if ("ts" === mm.lang || "typescript" === mm.lang)
                  for (const [xm, Qm] of Nm(mm.code)) zx.set(xm, Qm)
            }
            for (const [mm, xm] of(jx ??= Wx(hx.default), jx)) zx.has(mm) || zx.set(mm, xm)
          }
          return zx
        }
        const Rx = {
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
          Hx = new Map;

        function mQ() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            xm = Hx.get(mm);
          if (!xm) {
            xm = new Map;
            const Qm = (mm, Qm) => {
              xm.has(mm) || xm.set(mm, Qm)
            };
            for (const xm of kx)
              if (xm.section === mm)
                for (const mm of rx(xm).sections)
                  if (Vx(xm.layout)) Qm(mm.heading.text, {
                    pageId: xm.id,
                    anchor: mm.heading.anchor
                  });
                  else if ("wgsl" === xm.layout)
              for (const am of Xx(mm).cards)
                for (const mm of am.heading.text.split(", ")) Qm(mm, {
                  pageId: xm.id,
                  anchor: am.heading.anchor
                });
            Hx.set(mm, xm)
          }
          return xm
        }

        function xQ(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const Qm = "shaders" === xm ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            am = mm.trim().match(Qm);
          return am ? mQ(xm).get(am[1]) : void 0
        }
        var QQ = Qm(1550),
          aQ = Qm(1929);
        const XQ = (0, am.createContext)("/docs"),
          OQ = (0, am.createContext)("codeApi"),
          nQ = (0, am.createContext)(null),
          gQ = (0, am.createContext)(!1),
          YQ = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function vQ(mm) {
          const xm = mm.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return xm ? xm[1] : null
        }

        function cQ(mm) {
          let {
            colour: xm
          } = mm;
          return (0, bm.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: xm
            },
            "aria-hidden": "true"
          })
        }

        function KQ(mm) {
          const xm = [];
          let Qm = 0;
          for (const am of mm.matchAll(YQ)) xm.push(mm.slice(Qm, am.index), (0, bm.jsx)(cQ, {
            colour: am[0]
          }), am[0]), Qm = am.index + am[0].length;
          return xm.push(mm.slice(Qm)), xm
        }

        function yQ(mm) {
          let {
            href: xm,
            children: Qm
          } = mm;
          const Xm = (0, am.useContext)(XQ);
          if (xm.startsWith("#")) {
            const mm = sx(xm);
            if (mm) return (0, bm.jsx)(nm.d, {
              to: fx(Xm, mm.page, mm.anchor),
              children: (0, bm.jsx)(gQ.Provider, {
                value: !0,
                children: Qm
              })
            })
          }
          return (0, bm.jsx)("a", {
            href: xm,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, bm.jsx)(gQ.Provider, {
              value: !0,
              children: Qm
            })
          })
        }

        function eQ(mm) {
          let {
            code: xm
          } = mm;
          const Qm = (0, am.useContext)(XQ),
            Xm = (0, am.useContext)(OQ);
          if ((0, am.useContext)(gQ)) return (0, bm.jsx)("code", {
            className: "DocsInlineCode",
            children: xm
          });
          if ("codeApi" === Xm && Cx().has(xm)) return (0, bm.jsx)(DQ, {
            type: xm
          });
          const Om = xQ(xm, Xm);
          if (Om) return (0, bm.jsx)(nm.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: fx(Qm, Sx(Om.pageId), Om.anchor),
            children: xm
          });
          const gm = vQ(xm);
          return (0, bm.jsxs)("code", {
            className: "DocsInlineCode",
            children: [gm && (0, bm.jsx)(cQ, {
              colour: gm
            }), xm]
          })
        }

        function FQ(mm) {
          let {
            text: xm
          } = mm;
          const Qm = [];
          let Xm = 0;
          for (const am of xm.matchAll(fm.i)) {
            am.index > Xm && Qm.push(...KQ(xm.slice(Xm, am.index)));
            const [, mm, Om, nm, gm, Ym] = am;
            mm ? Qm.push((0, bm.jsx)(eQ, {
              code: (0, fm.o)(mm, Om)
            })) : nm ? Qm.push((0, bm.jsx)("strong", {
              children: (0, bm.jsx)(FQ, {
                text: nm
              })
            })) : Qm.push((0, bm.jsx)(yQ, {
              href: Ym,
              children: (0, bm.jsx)(FQ, {
                text: gm
              })
            })), Xm = am.index + am[0].length
          }
          return Xm < xm.length && Qm.push(...KQ(xm.slice(Xm))), (0, bm.jsx)(bm.Fragment, {
            children: Qm.map(((mm, xm) => (0, bm.jsx)(am.Fragment, {
              children: mm
            }, xm)))
          })
        }
        const bQ = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          VQ = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function DQ(mm) {
          let {
            type: xm
          } = mm;
          const Qm = Cx(),
            Xm = [];
          for (const am of xm.trim().matchAll(bQ)) {
            const [mm, xm, Om, nm, gm] = am;
            xm ? Xm.push((0, bm.jsx)("span", {
              className: "DocsTypeString",
              children: mm
            })) : Om && Qm.has(Om) ? Xm.push((0, bm.jsx)(JQ, {
              name: Om,
              definition: Qm.get(Om)
            })) : Om ? Xm.push((0, bm.jsx)("span", {
              className: VQ.has(Om) ? "DocsTypeKeyword" : "DocsTypeName",
              children: mm
            })) : nm ? Xm.push((0, bm.jsx)("span", {
              className: "DocsTypeNumber",
              children: mm
            })) : gm ? Xm.push(" ") : Xm.push((0, bm.jsx)("span", {
              className: "DocsTypePunctuation",
              children: mm
            }))
          }
          return (0, bm.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Xm.map(((mm, xm) => (0, bm.jsx)(am.Fragment, {
              children: mm
            }, xm)))
          })
        }
        const uQ = 480,
          PQ = 6;
        let tQ = 0;

        function JQ(mm) {
          let {
            name: xm,
            definition: Qm
          } = mm;
          const Xm = (0, am.useContext)(XQ),
            Om = Rx[xm],
            gm = (0, am.useRef)(null),
            Ym = (0, am.useRef)(null),
            Km = (0, am.useRef)(null),
            [ym, em] = (0, am.useState)(!1),
            [Fm, Vm] = (0, am.useState)(null),
            um = (0, am.useRef)(),
            Pm = (0, am.useContext)(nQ),
            [tm] = (0, am.useState)((() => "DocsTypePopover-" + tQ++)),
            Jm = () => {
              clearTimeout(um.current), em(!0)
            },
            Am = () => {
              clearTimeout(um.current), um.current = setTimeout((() => {
                em(!1)
              }), 120)
            };
          return (0, am.useEffect)((() => {
            if (!ym) return;
            const mm = mm => {
              if ("Escape" === mm.key) {
                var xm, Qm;
                if (null !== (xm = Ym.current) && void 0 !== xm && xm.contains(document.activeElement)) null === (Qm = gm.current) || void 0 === Qm || Qm.focus();
                em(!1)
              }
            };
            return document.addEventListener("keydown", mm), () => {
              document.removeEventListener("keydown", mm)
            }
          }), [ym]), (0, am.useEffect)((() => () => {
            clearTimeout(um.current)
          }), []), (0, am.useLayoutEffect)((() => {
            if (!ym || !gm.current || !Ym.current) return void Vm(null);
            const mm = gm.current.getBoundingClientRect(),
              xm = Ym.current.offsetHeight,
              Qm = Math.min(uQ, window.innerWidth - 32),
              am = Math.min(Math.max(16, mm.left), window.innerWidth - Qm - 16),
              Xm = mm.bottom + PQ + xm < window.innerHeight;
            Vm({
              left: am,
              top: Xm ? mm.bottom + PQ : Math.max(16, mm.top - PQ - xm)
            })
          }), [ym]), (0, bm.jsxs)(bm.Fragment, {
            children: [(0, bm.jsx)("button", {
              type: "button",
              ref: gm,
              className: "DocsTypeLink",
              "aria-expanded": ym,
              "aria-describedby": ym ? tm : void 0,
              onMouseEnter: Jm,
              onMouseLeave: Am,
              onFocus: Jm,
              onBlur: Am,
              onKeyDown: mm => {
                "Tab" === mm.key && !mm.shiftKey && Km.current && (mm.preventDefault(), Km.current.focus())
              },
              onClick: Jm,
              children: xm
            }), ym && (0, cm.createPortal)((0, bm.jsxs)("span", {
              ref: Ym,
              id: tm,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Fm ? {
                left: Fm.left,
                top: Fm.top,
                maxWidth: uQ
              } : {
                visibility: "hidden"
              },
              onMouseEnter: Jm,
              onMouseLeave: Am,
              onFocus: Jm,
              onBlur: Am,
              children: [(0, bm.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, bm.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: xm
                }), Om && (0, bm.jsxs)(nm.d, {
                  ref: Km,
                  className: "DocsTypePopoverLink",
                  to: fx(Xm, Sx(Om)),
                  onClick: () => {
                    em(!1)
                  },
                  onKeyDown: mm => {
                    if ("Tab" === mm.key) {
                      var xm;
                      if (mm.preventDefault(), mm.shiftKey || !gm.current || ! function(mm, xm) {
                          const Qm = [...document.querySelectorAll(QQ.c)],
                            am = Qm.slice(Qm.indexOf(mm) + 1).find((mm => mm.getClientRects().length > 0 && !(null !== xm && void 0 !== xm && xm.contains(mm))));
                          return null === am || void 0 === am || am.focus(), void 0 !== am
                        }(gm.current, Ym.current)) null === (xm = gm.current) || void 0 === xm || xm.focus();
                      mm.shiftKey || em(!1)
                    }
                  },
                  children: [Sx(Om).title, (0, bm.jsx)(Dm, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, bm.jsx)(Gm, {
                lang: "ts",
                code: Qm,
                compact: !0
              })]
            }), null !== Pm && void 0 !== Pm ? Pm : (0, aQ.g)())]
          })
        }

        function AQ(mm) {
          let {
            label: xm,
            isTitle: Qm = !1
          } = mm;
          return (0, bm.jsx)("span", {
            className: Om()("DocsBadge", {
              Title: Qm
            }),
            children: xm
          })
        }
        var ZQ = Qm(898),
          kQ = Qm(8498),
          oQ = Qm(8502),
          SQ = Qm(8510);
        const TQ = {
          progressBar: {
            qO: 30,
            zO: .075,
            LO: 5,
            CO: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            RO: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            mn: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            xn: !0,
            scale: 3,
            rotation: 15,
            Qn: !1
          },
          gravityBar: {
            qO: 30,
            nn: .25,
            gn: 3,
            Yn: .8,
            gravity: 1,
            vn: 1.5,
            cn: 8,
            Kn: 4,
            CO: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Fn: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Vn: 5,
            Dn: 1200,
            un: .15,
            Pn: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var rQ = Qm(454),
          dQ = Qm(2670);

        function sQ(mm) {
          return mm.startsWith("fa-")
        }
        const GQ = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          fQ = {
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

        function hQ(mm) {
          return "string" === typeof mm ? "text" : "entityName" in mm || "translationKey" in mm ? "other" : (0, rQ.Ub)(mm) ? "progressBar" : (0, rQ.Rb)(mm) ? "keyBinding" : "icon" in mm ? "icon" : "str" in mm && "string" === typeof mm.str ? "text" : "other"
        }
        const UQ = [{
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
          NQ = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...UQ],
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
                options: dQ.n
              },
              isRequired: !0
            }, ...UQ],
            other: []
          };

        function wQ(mm) {
          return "string" === typeof mm ? {
            str: mm
          } : mm
        }

        function IQ(mm, xm) {
          let Qm = wQ(mm);
          for (const am of xm) Qm = Qm && "object" === typeof Qm ? Qm[am] : void 0;
          return Qm
        }

        function EQ(mm, xm, Qm) {
          const am = (mm, Xm) => {
            var Om;
            const nm = xm[Xm],
              gm = {
                ...mm
              };
            if (Xm === xm.length - 1) return void 0 === Qm ? delete gm[nm] : gm[nm] = Qm, gm;
            const Ym = am(null !== (Om = mm[nm]) && void 0 !== Om ? Om : {}, Xm + 1);
            return 0 === Object.keys(Ym).length ? delete gm[nm] : gm[nm] = Ym, gm
          };
          return function(mm) {
            const xm = Object.keys(mm);
            return "string" === typeof mm.str && 1 === xm.length ? mm.str : mm
          }(am(wQ(mm), 0))
        }

        function BQ(mm, xm) {
          const Qm = hQ(mm),
            am = NQ[Qm].find((mm => mm.path.join(".") === xm.join("."))),
            Xm = null !== am && void 0 !== am && am.isRequired && "other" !== Qm ? IQ(fQ[Qm], xm) : void 0;
          return EQ(mm, xm, Xm)
        }

        function pQ(mm) {
          switch (hQ(mm)) {
            case "text":
              return String(IQ(mm, ["str"]));
            case "icon":
              return String(IQ(mm, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(IQ(mm,["progress"])))}%`;
            case "keyBinding":
              return String(IQ(mm, ["action"]));
            case "other":
              return JSON.stringify(mm)
          }
        }
        const lQ = /^[A-Za-z_$][\w$]*$/;

        function MQ(mm) {
          if (Array.isArray(mm)) return `[${mm.map(MQ).join(", ")}]`;
          if (mm && "object" === typeof mm) {
            const xm = Object.entries(mm).map((mm => {
              let [xm, Qm] = mm;
              return `${lQ.test(xm)?xm:JSON.stringify(xm)}: ${MQ(Qm)}`
            }));
            return 0 === xm.length ? "{}" : `{ ${xm.join(", ")} }`
          }
          return JSON.stringify(mm)
        }

        function iQ(mm) {
          const xm = mm.map(MQ),
            Qm = `[${xm.join(", ")}]`;
          return Qm.length <= 60 ? Qm : `[\n${xm.map((mm=>`    ${mm},`)).join("\n")}\n]`
        }
        const WQ = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function jQ(mm) {
          let xm = "";
          for (let Xm = 0; Xm < mm.length; Xm++) {
            const Om = mm[Xm];
            if ("\\" === Om) {
              var Qm;
              const am = null !== (Qm = mm[Xm + 1]) && void 0 !== Qm ? Qm : "";
              xm += "'" === am ? "'" : Om + am, Xm++
            } else if ('"' === Om) xm += '\\"';
            else {
              var am;
              xm += null !== (am = WQ[Om]) && void 0 !== am ? am : Om
            }
          }
          return `"${xm}"`
        }

        function qQ(mm) {
          if ("string" === typeof mm) return !0;
          if (!mm || "object" !== typeof mm || Array.isArray(mm)) return !1;
          const xm = mm;
          return "ProgressBar" === xm.type ? "number" === typeof xm.progress : "StyledKeyBinding" === xm.type ? dQ.n.includes(xm.action) : "string" === typeof xm.icon || "string" === typeof xm.str || "string" === typeof xm.entityName || "string" === typeof xm.translationKey
        }

        function zQ(mm) {
          let xm;
          try {
            xm = function(mm) {
              let xm = "",
                Qm = "",
                am = 0;
              const Xm = () => {
                xm += Qm.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Qm = ""
              };
              for (; am < mm.length;) {
                const Om = mm.slice(am).search(/["'`]|\/\//);
                if (-1 === Om) {
                  Qm += mm.slice(am);
                  break
                }
                Qm += mm.slice(am, am + Om);
                const nm = am + Om,
                  gm = mm[nm];
                if ("/" === gm) {
                  const xm = mm.indexOf("\n", nm);
                  am = -1 === xm ? mm.length : xm;
                  continue
                }
                if (Xm(), "`" === gm) throw new Error("Use quotes rather than template strings.");
                let Ym = nm + 1;
                for (; Ym < mm.length && mm[Ym] !== gm;) Ym += "\\" === mm[Ym] ? 2 : 1;
                if (Ym >= mm.length) throw new Error("A string is missing its closing quote.");
                const cm = mm.slice(nm + 1, Ym);
                xm += jQ(cm), am = Ym + 1
              }
              return Xm(), JSON.parse(xm)
            }(mm.trim())
          } catch (am) {
            return {
              parts: null,
              error: am instanceof SyntaxError ? "This isn't a valid array yet." : am.message
            }
          }
          if (!Array.isArray(xm)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Qm = xm.findIndex((mm => !qQ(mm)));
          return -1 !== Qm ? {
            parts: null,
            error: `Part ${Qm+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: xm,
            error: null
          }
        }
        const LQ = 1 / ZQ.g.clientTicksPerSecond,
          CQ = 700,
          RQ = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          HQ = {
            progressBar: TQ.progressBar.RO,
            timedClick: TQ.timedClick.icon,
            gravityBar: TQ.gravityBar.icon,
            precisionBar: TQ.precisionBar.icon,
            rhythmClick: TQ.rhythmClick.icon
          };

        function ma(mm) {
          let {
            type: xm
          } = mm;
          const [Qm, Xm] = (0, am.useState)("ready"), [nm, gm] = (0, am.useState)(1), [Ym, cm] = (0, am.useState)(!0), Km = (0, am.useRef)(null), ym = (0, am.useRef)(null), em = (0, am.useRef)(null), Fm = (0, am.useRef)(new Set), Vm = (0, am.useRef)(!1), um = HQ[xm], Pm = (0, am.useMemo)((() => ({
            getState: () => {
              var mm, xm;
              return null !== (mm = null === (xm = em.current) || void 0 === xm ? void 0 : xm.getState()) && void 0 !== mm ? mm : RQ
            },
            onFrame: mm => (Fm.current.add(mm), () => {
              Fm.current.delete(mm)
            })
          })), []);
          (0, am.useEffect)((() => {
            const mm = Km.current,
              xm = ym.current;
            if (!mm || !xm) return;
            const Qm = new ResizeObserver((() => {
              gm(mm.clientWidth / Math.max(1, xm.offsetWidth))
            }));
            return Qm.observe(mm), () => {
              Qm.disconnect()
            }
          }), []), (0, am.useEffect)((() => {
            var mm;
            if ("playing" !== Qm) return;
            let am = !1;
            const Om = new SQ.d[xm](TQ[xm], (mm => {
              am = !0, cm(!1), Xm(mm ? "succeeded" : "failed")
            }), (() => {}));
            em.current = Om;
            let nm = 0,
              gm = performance.now(),
              Ym = requestAnimationFrame((function mm(xm) {
                for (nm += Math.min(.25, (xm - gm) / 1e3), gm = xm; nm >= LQ && !am;) nm -= LQ, Om.handleTick(LQ);
                for (const Qm of Fm.current) Qm();
                am || (Ym = requestAnimationFrame(mm))
              }));
            return null === (mm = Km.current) || void 0 === mm || mm.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Ym), Om.tearDown(), em.current = null, Vm.current = !1
            }
          }), [Qm, xm]), (0, am.useEffect)((() => {
            if (Ym) return;
            const mm = setTimeout((() => {
              cm(!0)
            }), CQ);
            return () => {
              clearTimeout(mm)
            }
          }), [Ym]);
          const tm = mm => {
            var xm;
            "playing" === Qm && Vm.current !== mm && (Vm.current = mm, null === (xm = em.current) || void 0 === xm || xm.handleMouseInput(mm))
          };
          return (0, bm.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, bm.jsxs)("div", {
              ref: Km,
              className: Om()("DocsQteStage", {
                Playing: "playing" === Qm
              }),
              "data-click-sound": "off",
              tabIndex: "playing" === Qm ? 0 : -1,
              role: "playing" === Qm ? "button" : void 0,
              "aria-label": "playing" === Qm ? `${xm} quick time event: click or press Space` : void 0,
              onPointerDown: mm => {
                0 === mm.button && tm(!0)
              },
              onPointerUp: () => {
                tm(!1)
              },
              onPointerLeave: () => {
                tm(!1)
              },
              onPointerCancel: () => {
                tm(!1)
              },
              onKeyDown: mm => {
                "playing" !== Qm || " " !== mm.key && "Enter" !== mm.key || (mm.preventDefault(), tm(!0))
              },
              onKeyUp: mm => {
                "playing" !== Qm || " " !== mm.key && "Enter" !== mm.key || tm(!1)
              },
              children: [(0, bm.jsx)("div", {
                ref: ym,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${nm})`
                },
                children: "playing" === Qm && (0, bm.jsx)(oQ.c.Provider, {
                  value: Pm,
                  children: (0, bm.jsx)(kQ.b, {
                    qte: {
                      type: xm,
                      parameters: TQ[xm]
                    }
                  })
                })
              }), "playing" !== Qm && (0, bm.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Qm && (0, bm.jsxs)("div", {
                  className: Om()("DocsQteResult", "succeeded" === Qm ? "Succeeded" : "Failed"),
                  children: [(0, bm.jsx)(Dm, {
                    name: "succeeded" === Qm ? "check" : "cross",
                    isTinted: !0
                  }), (0, bm.jsx)("span", {
                    children: "succeeded" === Qm ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, bm.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Ym,
                  onClick: () => {
                    Xm("playing")
                  },
                  children: [(0, bm.jsx)(Dm, {
                    name: "ready" === Qm ? "play" : "replay"
                  }), (0, bm.jsx)("span", {
                    children: "ready" === Qm ? `Try ${xm}` : "Play again"
                  })]
                })]
              })]
            }), um && !sQ(um) && (0, bm.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, bm.jsx)("code", {
                children: um
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function xa(mm) {
          let {
            level: xm,
            text: Qm,
            anchor: am,
            className: Xm
          } = mm;
          const nm = `h${Math.min(xm,6)}`;
          return (0, bm.jsxs)(nm, {
                id: am,
                className: Om()("DocsHeading", Xm),
                children: [(0, bm.jsx)(FQ, {
                      text: Qm
                    }), (0, bm.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${am}`,
                        "aria-label": `Link to ${Qm.replace(/`/g,"")}`,children:"#"})]})}function Qa(mm){let{items:xm,ordered:Qm}=mm;const am=Qm?"ol":"ul";return(0,bm.jsx)(am,{className:"DocsList",children:xm.map(((mm,xm)=>(0,bm.jsxs)("li",{children:[(0,bm.jsx)(FQ,{text:mm.text}),mm.children.length>0&&(0,bm.jsx)(Qa,{items:mm.children,ordered:Qm})]},xm)))})}function aa(mm){const xm=mm[0],Qm="paragraph"===(null===xm||void 0===xm?void 0:xm.kind)?xm.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Qm)?"warning":/^\*\*(tip|prefer)/.test(Qm)?"tip":"note"}function Xa(mm){let{block:xm}=mm;switch(xm.kind){case"heading":return(0,bm.jsx)(xa,{level:xm.level,text:xm.text,anchor:xm.anchor});case"paragraph":return(0,bm.jsx)("p",{children:(0,bm.jsx)(FQ,{text:xm.text})});case"code":{const mm="ts"===xm.lang?function(mm){const xm=mm.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return xm&&Object.hasOwn(TQ,xm[1])?xm[1]:null}(xm.code):null;return(0,bm.jsxs)(bm.Fragment,{children:[(0,bm.jsx)(Gm,{code:xm.code,lang:xm.lang}),mm&&(0,bm.jsx)(ma,{type:mm})]})}case"table":return(0,bm.jsx)("div",{className:"DocsTableScroll",children:(0,bm.jsxs)("table",{className:"DocsTable",children:[(0,bm.jsx)("thead",{children:(0,bm.jsx)("tr",{children:xm.header.map(((mm,xm)=>(0,bm.jsx)("th",{children:(0,bm.jsx)(FQ,{text:mm})},xm)))})}),(0,bm.jsx)("tbody",{children:xm.rows.map(((mm,xm)=>(0,bm.jsx)("tr",{children:mm.map(((mm,xm)=>(0,bm.jsx)("td",{children:(0,bm.jsx)(FQ,{text:mm})},xm)))},xm)))})]})});case"list":return(0,bm.jsx)(Qa,{items:xm.items,ordered:xm.ordered});case"quote":return(0,bm.jsx)("aside",{className:Om()("DocsCallout",aa(xm.blocks)),children:(0,bm.jsx)(Oa,{blocks:xm.blocks})});case"image":return(0,bm.jsx)("img",{className:"DocsImage",src:xm.src,alt:xm.alt,loading:"lazy"});case"rule":return(0,bm.jsx)("hr",{className:"DocsRule"})}}function Oa(mm){let{blocks:xm}=mm;return(0,bm.jsx)(bm.Fragment,{children:xm.map(((mm,xm)=>(0,bm.jsx)(Xa,{block:mm},xm)))})}var na=Qm(8470),ga=Qm(8475);function Ya(mm){return"blocks"===mm||"items"===mm}const va=new Map;function ca(mm){let xm=va.get(mm);return xm||(xm=function(mm){const xm={entries:[],legend:[],notes:[],examples:[]};let Qm=!1;for(const Om of mm.split(/\r?\n/).slice(1)){if(Om.startsWith("#")){const mm=Om.replace(/^# ?/,""),am=mm.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);am?xm.legend.push({code:am[1],meaning:am[2],usage:am[3].trim()}):/^Examples:/.test(mm.trim())?Qm=!0:Qm&&mm.trim()?xm.examples.push(mm.trim()):mm.trim()&&!/^\s/.test(mm)&&xm.notes.push(mm.trim());continue}const mm=Om.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var am,Xm;mm&&xm.entries.push({name:mm[1],variants:null!==(am=null===(Xm=mm[2])||void 0===Xm?void 0:Xm.split(","))&&void 0!==am?am:[]})}return xm}("blocks"===mm?na:ga),va.set(mm,xm)),xm}function Ka(mm){let{className:xm,value:Qm,placeholder:am,label:Xm,onChange:Om,count:nm,children:gm}=mm;return(0,bm.jsxs)("div",{className:xm,children:[(0,bm.jsx)(Dm,{name:"magnifying-glass"}),(0,bm.jsx)("input",{type:"search",value:Qm,placeholder:am,"aria-label":Xm,onChange:mm=>{Om(mm.target.value)}}),gm,nm&&(0,bm.jsxs)("span",{className:"DocsFilterCount",children:[nm.visible," of ",nm.total]})]})}var ya=Qm(1835);function ea(mm){const xm=mm.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return xm?xm[2]:null}function Fa(mm){return"paragraph"===mm.kind&&""===mm.text.trim()}function ba(mm){const xm={name:mm.heading.text,description:[],params:[],returns:null};let Qm="description";for(const Xm of mm.blocks)if(!Fa(Xm))if("heading"===Xm.kind&&/^Parameters:?$/.test(Xm.text))Qm="params";else if("heading"===Xm.kind&&/^Returns:?$/.test(Xm.text))Qm="returns",xm.returns={type:"",description:[]};else if("params"!==Qm||"table"!==Xm.kind){if("returns"===Qm&&"paragraph"===Xm.kind&&""===xm.returns.type){const mm=ea(Xm.text);if(null!==mm){xm.returns.type=mm.replaceAll("\\|","|");continue}}"returns"===Qm?xm.returns.description.push(Xm):xm.description.push(Xm)}else for(const[mm,Qm,Om]of Xm.rows){var am;xm.params.push({name:mm,type:null!==(am=ea(Qm))&&void 0!==am?am:Qm,description:null!==Om&&void 0!==Om?Om:""})}return xm}const Va=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Da(mm){return mm.filter((mm=>!Fa(mm)))}const ua=/^[\w][\w .'&!:()-]*$/,Pa=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function ta(mm){var xm;if("code"===mm.kind&&"text"===mm.lang){const xm=mm.code.split("\n").map((mm=>mm.trim())).filter(Boolean);return xm.length>0&&xm.every((mm=>ua.test(mm)))?xm.map((mm=>({name:mm}))):null}return"paragraph"===mm.kind&&Pa.test(mm.text.trim())?[...mm.text.matchAll(/`([ ^ `]+)` / g)].flatMap((mm => mm[1].split(/,\s*/).map((mm => ({
                              name: mm.trim()
                            }))))): "table" === mm.kind && null !== (xm = mm.header[0]) && void 0 !== xm && xm.startsWith("Song") ? mm.rows.map((mm => {
                              let [xm, Qm] = mm;
                              return {
                                name: xm.replace(/`/g, ""),
                                caption: Qm
                              }
                            })) : null
                          }

                          function Ja(mm) {
                            const xm = [];
                            for (const Qm of mm) {
                              const mm = ta(Qm),
                                am = xm.at(-1),
                                Xm = "table" === Qm.kind;
                              mm ? "names" === (null === am || void 0 === am ? void 0 : am.kind) && am.isSongs === Xm ? am.names.push(...mm) : xm.push({
                                kind: "names",
                                names: mm,
                                isSongs: Xm
                              }) : xm.push({
                                kind: "block",
                                block: Qm
                              })
                            }
                            return xm
                          }
                          const Aa = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Za(mm, xm) {
                            return `${Aa[mm]}-${(0,fm.r)(xm)}`
                          }
                          const ka = new WeakMap;

                          function oa(mm, xm, Qm) {
                            let am = ka.get(xm);
                            if (!am) {
                              am = new Map;
                              const Qm = new Set;
                              for (const Xm of (0, fm.u)(xm)) {
                                const xm = Ja(Da(Xm.blocks)).map((xm => {
                                  if ("block" === xm.kind) return xm;
                                  return {
                                    kind: "names",
                                    names: xm.names.map((xm => {
                                      var am, Om;
                                      const nm = Za(mm, xm.name);
                                      let gm = nm;
                                      for (let mm = 2; Qm.has(gm); mm++) gm = `${nm}-${mm}`;
                                      return Qm.add(gm), {
                                        ...xm,
                                        anchor: gm,
                                        heading: null !== (am = null === (Om = Xm.heading) || void 0 === Om ? void 0 : Om.text) && void 0 !== am ? am : ""
                                      }
                                    })),
                                    isSongs: xm.isSongs
                                  }
                                }));
                                am.set(Xm.blocks, xm)
                              }
                              ka.set(xm, am)
                            }
                            const Xm = am.get(Qm);
                            if (!Xm) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Xm
                          }
                          const Sa = "/textures/docs/skinPreviews",
                            Ta = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var ra = Qm(4775),
                            da = Qm(4797);

                          function sa(mm) {
                            return Object.hasOwn(ra.f, mm) ? ra.f[mm] : null
                          }
                          const Ga = {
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
                            blendMode: da.d.Standard
                          };

                          function fa(mm, xm, Qm) {
                            return xm + (Qm - xm) * mm()
                          }

                          function ha(mm, xm, Qm) {
                            return mm + (xm - mm) * Qm
                          }

                          function Ua(mm) {
                            return mm.length > 0 && "timeFraction" in mm[0]
                          }

                          function Na(mm, xm) {
                            if (0 === mm.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Ua(mm.colorGradients)) {
                              const Qm = mm.colorGradients,
                                {
                                  color: am
                                } = Qm[Math.floor(xm() * Qm.length) % Qm.length];
                              return [{
                                at: 0,
                                colour: [am[0] / 255, am[1] / 255, am[2] / 255, 1]
                              }]
                            }
                            return [...mm.colorGradients].sort(((mm, xm) => mm.timeFraction - xm.timeFraction)).map((mm => {
                              var Qm, am, Xm;
                              const Om = mm.minColor,
                                nm = null !== (Qm = mm.maxColor) && void 0 !== Qm ? Qm : Om,
                                gm = xm(),
                                Ym = [ha(Om[0], nm[0], gm) / 255, ha(Om[1], nm[1], gm) / 255, ha(Om[2], nm[2], gm) / 255, ha(null !== (am = Om[3]) && void 0 !== am ? am : 1, null !== (Xm = nm[3]) && void 0 !== Xm ? Xm : 1, gm)];
                              return {
                                at: mm.timeFraction,
                                colour: Ym
                              }
                            }))
                          }

                          function wa(mm, xm, Qm, am) {
                            const Xm = fa(am, mm.minEmitPower, mm.maxEmitPower),
                              Om = xm => fa(am, Math.min(mm.dir1[xm], mm.dir2[xm]), Math.max(mm.dir1[xm], mm.dir2[xm])) * Xm,
                              nm = [...mm.velocityGradients].sort(((mm, xm) => mm.timeFraction - xm.timeFraction)).map((mm => ({
                                at: mm.timeFraction,
                                factor: fa(am, mm.factor, mm.factor2)
                              })));
                            return {
                              pos: [fa(am, xm[0], Qm[0]), fa(am, xm[1], Qm[1]), fa(am, xm[2], Qm[2])],
                              dir: [Om(0), Om(1), Om(2)],
                              age: 0,
                              life: fa(am, mm.minLifeTime, mm.maxLifeTime),
                              size: fa(am, mm.minSize, mm.maxSize),
                              colours: Na(mm, am),
                              velocityFactors: nm
                            }
                          }

                          function Ia(mm, xm, Qm, am) {
                            if (xm < mm[0].at) return Qm(Math.min(1, mm.length - 1));
                            for (let Xm = 0; Xm < mm.length - 1; Xm++)
                              if (xm <= mm[Xm + 1].at) {
                                const Om = mm[Xm + 1].at - mm[Xm].at;
                                return am(Qm(Xm), Qm(Xm + 1), Om > 0 ? (xm - mm[Xm].at) / Om : 1)
                              } return Qm(mm.length - 1)
                          }

                          function Ea(mm) {
                            return Ia(mm.colours, mm.age / mm.life, (xm => mm.colours[xm].colour), ((mm, xm, Qm) => [ha(mm[0], xm[0], Qm), ha(mm[1], xm[1], Qm), ha(mm[2], xm[2], Qm), ha(mm[3], xm[3], Qm)]))
                          }

                          function Ba(mm, xm, Qm) {
                            if (mm.age += Qm, mm.age >= mm.life) return !1;
                            const am = function(mm) {
                              return 0 === mm.velocityFactors.length ? 1 : Ia(mm.velocityFactors, mm.age / mm.life, (xm => mm.velocityFactors[xm].factor), ha)
                            }(mm) * Qm;
                            for (let Om = 0; Om < 3; Om++) {
                              var Xm;
                              mm.pos[Om] += mm.dir[Om] * am, mm.dir[Om] += (null !== (Xm = xm[Om]) && void 0 !== Xm ? Xm : 0) * Qm
                            }
                            return !0
                          }

                          function pa(mm) {
                            return String(Math.round(1e6 * mm) / 1e6)
                          }

                          function la(mm) {
                            return `[${mm.map(pa).join(", ")}]`
                          }

                          function Ma(mm, xm) {
                            const Qm = `${xm}    `;
                            return `[\n${(Ua(mm)?mm.map((mm=>{const xm=[`${Qm}    timeFraction: ${pa(mm.timeFraction)},`,`${Qm}    minColor: ${la(mm.minColor)},`];return mm.maxColor&&xm.push(`${Qm}    maxColor: ${la(mm.maxColor)},`),`${Qm}{\n${xm.join("\n")}\n${Qm}},`})):mm.map((mm=>`
                            $ {
                              Qm
                            } {
                              color: $ {
                                la(mm.color)
                              }
                            }, `))).join("\n")}\n${xm}]`
                          }
                          const ia = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Wa = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const ja = .6;

                          function qa(mm, xm) {
                            return `${xm?"song":"sound"}:${mm}`
                          }
                          let za = {
                              track: null,
                              volume: ja
                            },
                            La = null,
                            Ca = 0,
                            Ra = 0;
                          const Ha = new Set;

                          function mX(mm) {
                            za = {
                              ...za,
                              ...mm
                            }, Ha.forEach((mm => {
                              mm()
                            }))
                          }

                          function xX(mm) {
                            za.track && mX({
                              track: {
                                ...za.track,
                                ...mm
                              }
                            })
                          }

                          function QX(mm) {
                            const [xm, Qm] = (0, am.useState)((() => mm(za))), Xm = (0, am.useRef)(mm);
                            return Xm.current = mm, (0, am.useEffect)((() => {
                              const mm = () => {
                                Qm((() => Xm.current(za)))
                              };
                              return Ha.add(mm), mm(), () => {
                                Ha.delete(mm)
                              }
                            }), []), xm
                          }

                          function aX() {
                            Ca++;
                            const mm = La;
                            La = null, null === mm || void 0 === mm || mm.stop()
                          }

                          function XX(mm, xm) {
                            let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            aX();
                            const Xm = Ca,
                              {
                                track: Om
                              } = za,
                              nm = Om && Om.name === mm && Om.isSong === xm ? Om.duration : 0;
                            Ra = am, mX({
                              track: {
                                name: mm,
                                isSong: xm,
                                status: "loading",
                                duration: nm
                              }
                            }), Promise.all([Qm.e(267), Qm.e(339)]).then((() => Qm(43426))).then((Qm => {
                              let {
                                playDocsSound: Om
                              } = Qm;
                              Xm === Ca && (La = Om(mm, xm, za.volume, am, {
                                onPlay: mm => {
                                  Xm === Ca && xX({
                                    status: "playing",
                                    duration: mm
                                  })
                                },
                                onEnd: mm => {
                                  var xm, Qm;
                                  Xm === Ca && (La = null, mm ? mX({
                                    track: null
                                  }) : (Ra = null !== (xm = null === (Qm = za.track) || void 0 === Qm ? void 0 : Qm.duration) && void 0 !== xm ? xm : 0, xX({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((xm => {
                              console.error(`Could not play docs sound ${mm}`, xm), Xm === Ca && mX({
                                track: null
                              })
                            }))
                          }

                          function OX() {
                            const {
                              track: mm
                            } = za;
                            if (!mm) return;
                            if ("playing" === mm.status && La) return Ra = La.gJ(), La.pause(), void xX({
                              status: "paused"
                            });
                            if ("loading" === mm.status) return aX(), void xX({
                              status: "paused"
                            });
                            if (La) return void La.resume();
                            const xm = mm.duration > 0 && Ra >= mm.duration - .05;
                            XX(mm.name, mm.isSong, xm ? 0 : Ra)
                          }

                          function nX() {
                            var mm;
                            return La && "playing" === (null === (mm = za.track) || void 0 === mm ? void 0 : mm.status) ? La.gJ() : Ra
                          }

                          function gX(mm) {
                            var xm;
                            null === (xm = La) || void 0 === xm || xm.setVolume(mm), mX({
                              volume: mm
                            })
                          }

                          function YX() {
                            aX(), Ra = 0, mX({
                              track: null
                            })
                          }
                          var vX = Qm(8555);
                          const cX = (0, am.createContext)(null),
                            KX = 24,
                            yX = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function eX(mm, xm) {
                            const Qm = "skins" === mm ? function(mm, xm) {
                              const Qm = Ta.find((xm => mm.startsWith(xm.heading)));
                              return Qm ? function(mm, xm) {
                                return `${mm}-${xm}`
                              }(Qm.prefix, xm) : null
                            }(xm.heading, xm.name) : null;
                            return null === Qm ? null : `${Sa}/${Qm}.webp`
                          }

                          function FX(mm) {
                            let {
                              kind: xm,
                              entry: Qm,
                              assets: Xm,
                              renderedUrl: nm
                            } = mm;
                            const {
                              name: gm
                            } = Qm, [Ym, cm] = (0, am.useState)(!1);
                            if ("icons" === xm && sQ(gm)) return (0, bm.jsx)(ya.d, {
                              className: "DocsTileIcon",
                              name: gm
                            });
                            let Km = null;
                            var ym;
                            if ("icons" === xm) Km = null !== (ym = null === Xm || void 0 === Xm ? void 0 : Xm.getIngameIconUrl(gm)) && void 0 !== ym ? ym : null;
                            else if ("particles" === xm) {
                              var em, Fm, Vm;
                              Km = null !== (em = null === Xm || void 0 === Xm ? void 0 : Xm.getParticleTextureUrl(null !== (Fm = null === (Vm = sa(gm)) || void 0 === Vm ? void 0 : Vm.texture) && void 0 !== Fm ? Fm : gm)) && void 0 !== em ? em : null
                            } else "skins" === xm && (Km = null !== nm && void 0 !== nm ? nm : yX.test(gm) ? `/textures/charSkins/previews/${gm}_preview.png` : null);
                            return !Km || Ym ? (0, bm.jsx)(Dm, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === xm ? "person" : "image"
                            }) : (0, bm.jsx)("img", {
                              className: Om()("DocsTileImage", {
                                Pixelated: "skins" !== xm
                              }),
                              src: Km,
                              srcSet: Km === nm ? `${Km} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Km}`), cm(!0)
                              }
                            })
                          }

                          function bX(mm) {
                            let {
                              entry: xm,
                              isSong: Qm
                            } = mm;
                            const am = QX((mm => {
                                let {
                                  track: am
                                } = mm;
                                return (null === am || void 0 === am ? void 0 : am.name) === xm.name && am.isSong === Qm ? am.status : null
                              })),
                              Xm = null !== am && "paused" !== am;
                            return (0, bm.jsxs)("button", {
                              type: "button",
                              id: xm.anchor,
                              className: Om()("DocsSoundTile", {
                                Playing: Xm
                              }),
                              "data-docs-track": qa(xm.name, Qm),
                              "aria-label": Xm ? `Pause ${xm.name}` : `Play ${xm.name}`,
                              onClick: () => {
                                null !== am ? OX() : XX(xm.name, Qm)
                              },
                              children: [(0, bm.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, bm.jsx)(Dm, {
                                  name: Xm ? "pause" : "play"
                                })
                              }), (0, bm.jsx)("code", {
                                className: "DocsSoundName",
                                children: xm.name
                              }), xm.caption && (0, bm.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: xm.caption
                              })]
                            })
                          }

                          function VX(mm) {
                            let {
                              kind: xm,
                              names: Qm,
                              isSongs: Xm
                            } = mm;
                            const nm = (0, vX.d)(),
                              [gm, Ym] = Pm(),
                              cm = !1 === (null === gm || void 0 === gm ? void 0 : gm.failed) ? gm.text : null,
                              Km = (0, am.useContext)(cX),
                              [ym, em] = (0, am.useState)(""),
                              Fm = ym.trim().toLowerCase(),
                              Vm = Fm ? Qm.filter((mm => mm.name.toLowerCase().includes(Fm))) : Qm;
                            return (0, bm.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Qm.length > KX && (0, bm.jsx)(Ka, {
                                className: "DocsGalleryFilter",
                                value: ym,
                                placeholder: `Filter ${Qm.length} names\u2026`,
                                label: "Filter names",
                                onChange: em,
                                count: Fm ? {
                                  visible: Vm.length,
                                  total: Qm.length
                                } : null
                              }), (0, bm.jsx)("div", {
                                className: Om()("DocsGalleryGrid", `Kind-${xm}`, {
                                  Songs: Xm
                                }),
                                children: Vm.map((mm => {
                                  if ("sounds" === xm) return (0, bm.jsx)(bX, {
                                    entry: mm,
                                    isSong: Xm
                                  }, mm.anchor);
                                  if (Km && "particles" === xm && sa(mm.name)) return (0, bm.jsxs)("button", {
                                    type: "button",
                                    id: mm.anchor,
                                    className: Om()("DocsTile Previewable", {
                                      Copied: cm === mm.name
                                    }),
                                    title: `Play "${mm.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Km(mm.name), Ym(mm.name)
                                    },
                                    children: [(0, bm.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, bm.jsx)(FX, {
                                        kind: xm,
                                        entry: mm,
                                        assets: nm,
                                        renderedUrl: null
                                      }), (0, bm.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, bm.jsx)(Dm, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, bm.jsx)("span", {
                                      className: "DocsTileName",
                                      children: cm === mm.name ? "Copied!" : mm.name
                                    })]
                                  }, mm.anchor);
                                  const Qm = eX(xm, mm);
                                  return (0, bm.jsxs)("button", {
                                    type: "button",
                                    id: mm.anchor,
                                    className: Om()("DocsTile", {
                                      Copied: cm === mm.name
                                    }),
                                    title: `Copy "${mm.name}"`,
                                    onClick: () => {
                                      Ym(mm.name)
                                    },
                                    children: [(0, bm.jsx)("span", {
                                      className: Om()("DocsTilePreview", {
                                        Rendered: null !== Qm
                                      }),
                                      children: (0, bm.jsx)(FX, {
                                        kind: xm,
                                        entry: mm,
                                        assets: nm,
                                        renderedUrl: Qm
                                      })
                                    }), (0, bm.jsx)("span", {
                                      className: "DocsTileName",
                                      children: cm === mm.name ? "Copied!" : mm.name
                                    })]
                                  }, mm.anchor)
                                }))
                              })]
                            })
                          }

                          function DX(mm) {
                            let {
                              kind: xm,
                              content: Qm,
                              blocks: am
                            } = mm;
                            return (0, bm.jsx)(bm.Fragment, {
                              children: oa(xm, Qm, am).map(((mm, Qm) => "block" === mm.kind ? (0, bm.jsx)(Xa, {
                                block: mm.block
                              }, Qm) : (0, bm.jsx)(VX, {
                                kind: xm,
                                names: mm.names,
                                isSongs: mm.isSongs
                              }, Qm)))
                            })
                          }
                          const uX = [{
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

                          function PX(mm) {
                            let {
                              cards: xm = uX,
                              label: Qm = "Start here"
                            } = mm;
                            const Xm = (0, am.useContext)(XQ);
                            return (0, bm.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Qm,
                              children: xm.map((mm => {
                                let {
                                  pageId: xm,
                                  countNoun: Qm
                                } = mm;
                                const am = Sx(xm);
                                return (0, bm.jsxs)(nm.d, {
                                  to: fx(Xm, am),
                                  className: "DocsLandingCard",
                                  children: [(0, bm.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, bm.jsx)(Dm, {
                                      name: am.icon
                                    })
                                  }), (0, bm.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [am.title, am.badge && (0, bm.jsx)(AQ, {
                                      label: am.badge.label
                                    })]
                                  }), (0, bm.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: am.summary
                                  }), Qm && (0, bm.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [rx(am).sections.length, " ", Qm]
                                  })]
                                }, xm)
                              }))
                            })
                          }

                          function tX(mm, xm, Qm) {
                            const Xm = (0, gm.s)(),
                              [Om, nm] = (0, am.useState)(""),
                              [Ym, cm] = (0, am.useState)(null),
                              Km = (0, am.useRef)(null);
                            return (0, am.useEffect)((() => {
                              const am = (0, fm.p)(Xm.hash),
                                Om = mm.find((mm => xm(mm) === am));
                              if (void 0 !== Om) Km.current = Om, nm(Om), null === Qm || void 0 === Qm || Qm(), cm(Om);
                              else if (null !== Km.current) {
                                const mm = Km.current;
                                Km.current = null, nm((xm => xm === mm ? "" : xm)), cm(null)
                              }
                            }), [mm, xm, Qm, Xm.hash, Xm.key]), (0, am.useEffect)((() => {
                              var mm;
                              null !== Ym && (null === (mm = document.getElementById(xm(Ym))) || void 0 === mm || mm.scrollIntoView({
                                block: "center"
                              }))
                            }), [xm, Ym]), {
                              filter: Om,
                              setFilter: nm,
                              targetName: Ym
                            }
                          }
                          const JX = 240;

                          function AX(mm) {
                            let {
                              faces: xm
                            } = mm;
                            return (0, bm.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, bm.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${xm.top}")`
                                }
                              }), (0, bm.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${xm.left}")`
                                }
                              }), (0, bm.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${xm.right}")`
                                }
                              })]
                            })
                          }

                          function ZX(mm) {
                            let {
                              src: xm
                            } = mm;
                            const [Qm, Xm] = (0, am.useState)(!1);
                            return Qm ? null : (0, bm.jsx)("img", {
                              src: xm,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${xm}`), Xm(!0)
                              }
                            })
                          }

                          function kX(mm) {
                            let {
                              kind: xm
                            } = mm;
                            const Qm = ca(xm),
                              Xm = (0, vX.d)(),
                              [nm, gm] = (0, am.useState)(null),
                              [Ym, cm] = (0, am.useState)(JX),
                              Km = (0, am.useMemo)((() => Qm.entries.map((mm => mm.name))), [Qm]),
                              ym = (0, am.useCallback)((mm => Za(xm, mm)), [xm]),
                              em = (0, am.useCallback)((() => {
                                gm(null)
                              }), []),
                              {
                                filter: Fm,
                                setFilter: Vm,
                                targetName: um
                              } = tX(Km, ym, em),
                              Pm = Fm.trim().toLowerCase(),
                              Jm = Qm.entries.filter((mm => (!Pm || mm.name.toLowerCase().includes(Pm)) && (!nm || mm.variants.includes(nm))));
                            return (0, bm.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Qm.notes.length > 0 && (0, bm.jsx)("div", {
                                className: "DocsProse",
                                children: Qm.notes.map((mm => (0, bm.jsx)("p", {
                                  children: mm
                                }, mm)))
                              }), Qm.legend.length > 0 && (0, bm.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, bm.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, bm.jsx)("thead", {
                                    children: (0, bm.jsxs)("tr", {
                                      children: [(0, bm.jsx)("th", {
                                        children: "Code"
                                      }), (0, bm.jsx)("th", {
                                        children: "Variant"
                                      }), (0, bm.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, bm.jsx)("tbody", {
                                    children: Qm.legend.map((mm => (0, bm.jsxs)("tr", {
                                      children: [(0, bm.jsx)("td", {
                                        children: (0, bm.jsx)("button", {
                                          type: "button",
                                          className: Om()("DocsVariantChip", {
                                            Active: nm === mm.code
                                          }),
                                          "aria-pressed": nm === mm.code,
                                          title: `Show only ${xm} with ${mm.meaning} variants`,
                                          onClick: () => {
                                            gm(nm === mm.code ? null : mm.code)
                                          },
                                          children: mm.code
                                        })
                                      }), (0, bm.jsx)("td", {
                                        children: mm.meaning
                                      }), (0, bm.jsx)("td", {
                                        children: (0, bm.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: mm.usage
                                        })
                                      })]
                                    }, mm.code)))
                                  })]
                                })
                              }), Qm.examples.length > 0 && (0, bm.jsx)(Gm, {
                                lang: "text",
                                code: Qm.examples.join("\n")
                              }), (0, bm.jsx)(Ka, {
                                className: "DocsFilterBar",
                                value: Fm,
                                placeholder: `Search ${Qm.entries.length} ${xm}\u2026`,
                                label: `Search ${xm}`,
                                onChange: mm => {
                                  Vm(mm), cm(JX)
                                },
                                count: Pm || nm ? {
                                  visible: Jm.length,
                                  total: Qm.entries.length
                                } : null,
                                children: nm && (0, bm.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    gm(null)
                                  },
                                  children: [nm, " ", (0, bm.jsx)(Dm, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, bm.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: Jm.slice(0, Ym).map((mm => {
                                  const Qm = "blocks" === xm ? null === Xm || void 0 === Xm ? void 0 : Xm.getBlockFaces(mm.name) : null,
                                    am = Xm && !Qm ? Xm.getItemTextureUrl(mm.name) : null;
                                  return (0, bm.jsxs)("div", {
                                    id: Za(xm, mm.name),
                                    className: Om()("DocsCatalogueTile", {
                                      Linked: mm.name === um
                                    }),
                                    children: [(0, bm.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Qm && (0, bm.jsx)(AX, {
                                        faces: Qm
                                      }), am && (0, bm.jsx)(ZX, {
                                        src: am
                                      })]
                                    }), (0, bm.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: mm.name
                                    }), mm.variants.length > 0 && (0, bm.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: mm.variants.map((mm => (0, bm.jsx)("span", {
                                        children: mm
                                      }, mm)))
                                    }), (0, bm.jsx)(tm, {
                                      text: mm.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, mm.name)
                                }))
                              }), Jm.length > Ym && (0, bm.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  cm(Jm.length)
                                },
                                children: ["Show all ", Jm.length]
                              }), 0 === Jm.length && (0, bm.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", xm, " match."]
                              })]
                            })
                          }
                          var oX = Qm(2084),
                            SX = Qm(738);
                          const TX = .95 * oX.e;

                          function rX(mm) {
                            return /^\s*```/.test(mm)
                          }

                          function dX(mm, xm) {
                            const Qm = [
                              []
                            ];
                            let am = !1;
                            for (const Xm of mm.split("\n")) !am && xm(Xm) && Qm.at(-1).length > 0 && Qm.push([]), rX(Xm) && (am = !am), Qm.at(-1).push(Xm);
                            return Qm.map((mm => mm.join("\n").trim())).filter(Boolean)
                          }

                          function sX(mm, xm) {
                            const Qm = `${"#".repeat(xm)} `,
                              am = [];
                            let Xm = !1;
                            for (const Om of mm.split("\n")) rX(Om) ? Xm = !Xm : !Xm && Om.startsWith(Qm) && am.push(Om.slice(Qm.length).trim());
                            return am
                          }

                          function GX(mm) {
                            const xm = mm.markdown.replace(/^\s*# .*\n/, "").trim();
                            return mm.badge ? `${mm.badge.note}\n\n${xm}` : xm
                          }

                          function fX(mm) {
                            return mm.badge ? `${mm.title} (${mm.badge.label})` : mm.title
                          }
                          class hX {
                            constructor(mm, xm) {
                              this.origin = xm, this.pages = void 0, this.partPaths = new Map;
                              const Qm = mm.map((mm => {
                                const xm = xm => this.resolveLinks(mm, xm).length,
                                  Qm = function(mm, xm) {
                                    const Qm = mm.map((mm => xm(mm.markdown) + 2)),
                                      am = Qm.reduce(((mm, xm) => mm + xm), 0),
                                      Xm = am / Math.ceil(am / TX),
                                      Om = [];
                                    let nm = 0;
                                    return mm.forEach(((mm, xm) => {
                                      const am = Qm[xm];
                                      (0 === Om.length || nm + am > TX || nm + am / 2 > Xm) && (Om.push([]), nm = 0), Om.at(-1).push(mm), nm += am
                                    })), Om
                                  }(function(mm, xm) {
                                    return dX(mm, (mm => mm.startsWith("## "))).flatMap((mm => {
                                      var Qm;
                                      const am = null !== (Qm = sX(mm, 2)[0]) && void 0 !== Qm ? Qm : "";
                                      if (xm(mm) <= TX) return [{
                                        markdown: mm,
                                        section: am
                                      }];
                                      let Xm = !1,
                                        Om = "";
                                      return dX(mm, (mm => {
                                        const xm = Xm && "" !== mm.trim();
                                        return Xm = "" === mm.trim(), xm
                                      })).map((mm => {
                                        var xm;
                                        const Qm = sX(mm, 3),
                                          Xm = mm.startsWith("### ") ? Qm[0] : Om;
                                        return Om = null !== (xm = Qm.at(-1)) && void 0 !== xm ? xm : Om, {
                                          markdown: mm,
                                          section: am || Xm
                                        }
                                      }))
                                    }))
                                  }(GX(mm), xm), xm);
                                return {
                                  page: mm,
                                  groups: Qm.length > 1 ? Qm : []
                                }
                              }));
                              for (const {
                                  page: am,
                                  groups: Xm
                                }
                                of Qm) Xm.forEach(((mm, xm) => {
                                const Qm = (0, oX.x)(am.slug, xm);
                                for (const Xm of mm.flatMap((mm => [...sX(mm.markdown, 2), ...sX(mm.markdown, 3)]))) {
                                  const mm = `${am.id}#${(0,fm.r)(Xm)}`;
                                  this.partPaths.has(mm) || this.partPaths.set(mm, Qm)
                                }
                              }));
                              this.pages = Qm.map((mm => {
                                let {
                                  page: xm,
                                  groups: Qm
                                } = mm;
                                return {
                                  page: xm,
                                  path: (0, oX.w)(xm.slug),
                                  markdown: `# ${fX(xm)}\n\n${this.resolveLinks(xm,GX(xm))}\n`,
                                  parts: Qm.map(((mm, am) => this.renderPart(xm, mm, am, Qm.length)))
                                }
                              }))
                            }
                            url(mm) {
                              return `${this.origin}${mm}`
                            }
                            getPage(mm) {
                              return this.pages.find((xm => xm.page.id === mm))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((mm => (mm.parts.length > 0 ? mm.parts : [{
                                path: mm.path,
                                label: "",
                                markdown: mm.markdown
                              }]).filter((mm => mm.markdown.length > oX.e))))
                            }
                            markdownUrl(mm, xm) {
                              const Qm = xm && this.partPaths.get(`${mm.id}#${xm}`) || (0, oX.w)(mm.slug);
                              return this.url(xm ? `${Qm}#${xm}` : Qm)
                            }
                            resolveLinks(mm, xm) {
                              return xm.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((xm, Qm) => {
                                var am;
                                if (Qm.startsWith("/")) return `](${this.url(Qm)})`;
                                const Xm = null !== (am = sx(Qm)) && void 0 !== am ? am : this.samePageTarget(mm, Qm);
                                return Xm ? `](${this.markdownUrl(Xm.page,Xm.anchor)})` : xm
                              }))
                            }
                            samePageTarget(mm, xm) {
                              const Qm = (0, fm.r)(xm.slice(1));
                              return dx(mm, Qm) ? {
                                page: mm,
                                anchor: Qm
                              } : null
                            }
                            renderPart(mm, xm, Qm, am) {
                              const Xm = function(mm) {
                                  const xm = mm.map((mm => mm.section)).filter(Boolean);
                                  if (0 === xm.length) return "";
                                  const Qm = xm[0],
                                    am = xm.at(-1);
                                  return Qm === am ? Qm : `${Qm} to ${am}`
                                }(xm),
                                Om = xm.map((mm => mm.markdown)).join("\n\n"),
                                nm = Xm ? `It covers ${Xm}. ` : "",
                                gm = `Part ${Qm+1} of ${am} of [${fX(mm)}](${this.url((0,oX.w)(mm.slug))}). ${nm}[llms.txt](${this.url(oX.j)}) lists every part.`;
                              return {
                                path: (0, oX.x)(mm.slug, Qm),
                                label: Xm,
                                markdown: `# ${fX(mm)}, part ${Qm+1} of ${am}\n\n${gm}\n\n${this.resolveLinks(mm,Om)}\n`
                              }
                            }
                            llmsTxt(mm) {
                              const xm = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${UX(oX.e)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Qm of ox) {
                                xm.push("", `## ${Qm.title}`, "");
                                for (const mm of Qm.pageIds) {
                                  const Qm = this.getPage(mm),
                                    {
                                      page: am,
                                      parts: Xm
                                    } = Qm,
                                    Om = `About ${UX(Qm.markdown.length)} tokens${Xm.length>0?`, in ${Xm.length} parts:`:"."}`;
                                  xm.push(`- [${fX(am)}](${this.url(Qm.path)}): ${am.summary} ${Om}`), Xm.forEach(((mm, Qm) => {
                                    xm.push(`  - [Part ${Qm+1}${mm.label?`: ${mm.label}`:""}](${this.url(mm.path)})`)
                                  }))
                                }
                              }
                              return xm.push("", "## Optional", "", `- [Every page in one file](${this.url(oX.i)}): About ${UX(mm.length)} tokens, for a model with a large context window.`, ""), xm.join("\n")
                            }
                            llmsFullTxt() {
                              return ox.flatMap((mm => mm.pageIds.map((mm => this.getPage(mm).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const mm = this.llmsFullTxt(),
                                xm = this.llmsTxt(mm),
                                Qm = new Map([
                                  [oX.t, xm],
                                  [oX.j, xm],
                                  [oX.i, mm]
                                ]);
                              for (const am of this.pages) {
                                Qm.set(am.path, am.markdown);
                                for (const mm of am.parts) Qm.set(mm.path, mm.markdown)
                              }
                              return Qm
                            }
                          }

                          function UX(mm) {
                            return `${Math.max(1,Math.round(mm/4e3))}K`
                          }
                          let NX = null;

                          function wX() {
                            return NX ??= new hX(kx, SX.c), NX
                          }
                          var IX = Qm(8560);
                          const EX = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: IX.i
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: gx,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${oX.m} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function BX(mm, xm) {
                            const Qm = new Set;
                            return ox.flatMap((am => {
                              if (am.section === mm) return [{
                                key: am.title,
                                title: am.title,
                                links: am.pageIds.map((mm => ({
                                  pageId: mm
                                })))
                              }];
                              const Xm = EX[am.section];
                              return Qm.has(am.section) || xm && !Xm.inStudio ? [] : (Qm.add(am.section), [{
                                key: am.section,
                                title: Xm.groupTitle,
                                links: [{
                                  pageId: Xm.landingPageId,
                                  label: Xm.linkTitle
                                }]
                              }])
                            }))
                          }
                          const pX = [IX.d, IX.l];

                          function lX(mm) {
                            return wX().getPage(mm.id).parts.length > 0 ? `Read ${oX.m}, then the parts of ${EX[mm.section].promptOwner} ${mm.title} page it lists, so I can ask questions about it.` : `Read ${SX.c}${(0,oX.w)(mm.slug)} so I can ask questions about it. ${EX[mm.section].promptIndex}`
                          }

                          function MX(mm) {
                            let {
                              page: xm
                            } = mm;
                            const [Qm, am] = Pm();
                            return (0, bm.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, bm.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  am(wX().getPage(xm.id).markdown)
                                },
                                children: [(0, bm.jsx)(Dm, {
                                  name: !1 === (null === Qm || void 0 === Qm ? void 0 : Qm.failed) ? "check" : "copy"
                                }), (0, bm.jsx)("span", {
                                  children: Qm ? Qm.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), pX.map((mm => (0, bm.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, IX.c)(mm, lX(xm)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, bm.jsx)(Dm, {
                                  name: "external-link"
                                }), (0, bm.jsxs)("span", {
                                  children: ["Open in ", mm.name]
                                })]
                              }, mm.name)))]
                            })
                          }
                          var iX = Qm(8563);

                          function WX(mm) {
                            let {
                              label: xm,
                              min: Qm,
                              max: am,
                              step: Xm,
                              low: Om,
                              high: nm,
                              onChange: gm
                            } = mm;
                            return (0, bm.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, bm.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, bm.jsx)("span", {
                                  children: xm
                                }), (0, bm.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Om === nm ? Om : `${Om}\u2013${nm}`
                                })]
                              }), (0, bm.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, bm.jsx)("input", {
                                  type: "range",
                                  min: Qm,
                                  max: am,
                                  step: Xm,
                                  value: Math.min(am, Om),
                                  "aria-label": `Minimum ${xm.toLowerCase()}`,
                                  onChange: mm => {
                                    const xm = Number(mm.target.value);
                                    gm(xm, Math.max(xm, nm))
                                  }
                                }), (0, bm.jsx)("input", {
                                  type: "range",
                                  min: Qm,
                                  max: am,
                                  step: Xm,
                                  value: Math.min(am, nm),
                                  "aria-label": `Maximum ${xm.toLowerCase()}`,
                                  onChange: mm => {
                                    const xm = Number(mm.target.value);
                                    gm(Math.min(xm, Om), xm)
                                  }
                                })]
                              })]
                            })
                          }

                          function jX(mm) {
                            let {
                              label: xm,
                              min: Qm,
                              max: am,
                              step: Xm,
                              value: Om,
                              onChange: nm,
                              format: gm = String
                            } = mm;
                            return (0, bm.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, bm.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, bm.jsx)("span", {
                                  children: xm
                                }), (0, bm.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: gm(Om)
                                })]
                              }), (0, bm.jsx)("input", {
                                type: "range",
                                min: Qm,
                                max: am,
                                step: Xm,
                                value: Math.min(am, Math.max(Qm, Om)),
                                "aria-label": xm,
                                onChange: mm => {
                                  nm(Number(mm.target.value))
                                }
                              })]
                            })
                          }

                          function qX(mm) {
                            let {
                              opts: xm,
                              onChange: Qm
                            } = mm;
                            const am = xm.colorGradients;
                            if (!Ua(am)) return (0, bm.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, bm.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, bm.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, bm.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: am.map(((mm, xm) => (0, bm.jsx)("input", {
                                  type: "color",
                                  value: (0, iX.g)(mm.color),
                                  "aria-label": `Colour ${xm+1}`,
                                  onChange: mm => {
                                    const Xm = [...am];
                                    Xm[xm] = {
                                      color: (0, iX.e)(mm.target.value)
                                    }, Qm(Xm)
                                  }
                                }, xm)))
                              })]
                            });
                            const Xm = (mm, xm) => {
                              const Xm = [...am];
                              Xm[mm] = xm, Qm(Xm)
                            };
                            return (0, bm.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, bm.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, bm.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, bm.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), am.map(((mm, xm) => {
                                var Qm;
                                const am = null !== (Qm = mm.maxColor) && void 0 !== Qm ? Qm : mm.minColor;
                                return (0, bm.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, bm.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * mm.timeFraction), "%"]
                                  }), (0, bm.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,iX.g)(mm.minColor)}, ${(0,iX.g)(am)})`
                                    }
                                  }), (0, bm.jsx)("input", {
                                    type: "color",
                                    value: (0, iX.g)(mm.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*mm.timeFraction)}%`,
                                    onChange: Qm => {
                                      Xm(xm, {
                                        ...mm,
                                        minColor: [...(0, iX.e)(Qm.target.value), mm.minColor[3]]
                                      })
                                    }
                                  }), (0, bm.jsx)("input", {
                                    type: "color",
                                    value: (0, iX.g)(am),
                                    "aria-label": `Maximum colour at ${Math.round(100*mm.timeFraction)}%`,
                                    onChange: Qm => {
                                      Xm(xm, {
                                        ...mm,
                                        maxColor: [...(0, iX.e)(Qm.target.value), am[3]]
                                      })
                                    }
                                  })]
                                }, xm)
                              }))]
                            })
                          }
                          const zX = [-.5, -.5, -.5],
                            LX = [.5, .5, .5],
                            CX = [0, 1, 2, 3, 4, 5, 6, 7].map((mm => [1 & mm ? LX[0] : zX[0], 2 & mm ? LX[1] : zX[1], 4 & mm ? LX[2] : zX[2]]));class RX {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(mm, xm, Qm, am) {
                              const Xm = Math.round(31 * xm),
                                Om = Math.round(31 * Qm),
                                nm = Math.round(31 * am),
                                gm = `${Xm}|${Om}|${nm}`;
                              let Ym = this.tints.get(mm);
                              (!Ym || Ym.size > 2e3) && (Ym = new Map, this.tints.set(mm, Ym));
                              let cm = Ym.get(gm);
                              if (cm) return cm;
                              cm = document.createElement("canvas"), cm.width = mm.naturalWidth || 16, cm.height = mm.naturalHeight || 16;
                              const Km = cm.getContext("2d");
                              return Km ? (Km.imageSmoothingEnabled = !1, Km.drawImage(mm, 0, 0, cm.width, cm.height), Km.globalCompositeOperation = "multiply", Km.fillStyle = `rgb(${Xm/31*255}, ${Om/31*255}, ${nm/31*255})`, Km.fillRect(0, 0, cm.width, cm.height), Km.globalCompositeOperation = "destination-in", Km.drawImage(mm, 0, 0, cm.width, cm.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Ym.set(gm, cm), cm
                            }
                          }

                          function HX(mm) {
                            let {
                              opts: xm,
                              textureUrl: Qm,
                              burst: Xm,
                              paused: Om
                            } = mm;
                            const nm = (0, am.useRef)(null),
                              gm = (0, am.useRef)(xm);
                            gm.current = xm;
                            const Ym = (0, am.useRef)(Om);
                            Ym.current = Om;
                            const cm = (0, am.useRef)(null),
                              Km = (0, am.useRef)(null),
                              ym = (0, am.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(mm) {
                                let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Qm = [-.5, -.5, -.5],
                                  am = [.5, .5, .5];
                                let Xm = .5;
                                for (let Om = 0; Om < 40; Om++) {
                                  const Om = wa(mm, Qm, am, xm),
                                    nm = Math.max(Om.life / 30, .001);
                                  for (; Ba(Om, mm.gravity, nm);) Xm = Math.max(Xm, Math.hypot(Om.pos[0], Om.pos[1], Om.pos[2]) + Om.size / 2)
                                }
                                return Xm
                              }(xm)))), [xm]),
                              em = (0, am.useRef)(ym);
                            return em.current = ym, (0, am.useEffect)((() => {
                              if (cm.current = null, !Qm) return;
                              const mm = new Image;
                              let xm = !1;
                              return mm.onload = () => {
                                xm || (cm.current = mm)
                              }, mm.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Qm}`)
                              }, mm.src = Qm, () => {
                                xm = !0
                              }
                            }), [Qm]), (0, am.useEffect)((() => {
                              var mm;
                              null === (mm = Km.current) || void 0 === mm || mm.call(Km)
                            }), [xm, Xm]), (0, am.useEffect)((() => {
                              const mm = nm.current,
                                xm = null === mm || void 0 === mm ? void 0 : mm.getContext("2d");
                              if (!mm || !xm) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Qm = new RX;
                              let am = [],
                                Xm = 0,
                                Om = -.7,
                                ym = em.current,
                                Fm = performance.now(),
                                bm = 0,
                                Vm = !0,
                                Dm = null;
                              const um = () => {
                                const mm = gm.current,
                                  xm = Math.min(400, Math.max(0, Math.ceil(mm.manualEmitCount)));
                                am = [];
                                for (let Qm = 0; Qm < xm; Qm++) am.push(wa(mm, zX, LX, Math.random));
                                Xm = 0
                              };
                              Km.current = um, um();
                              const Pm = nm => {
                                bm = requestAnimationFrame(Pm);
                                const Km = Math.min(.05, (nm - Fm) / 1e3);
                                if (Fm = nm, !Vm) return;
                                const tm = window.devicePixelRatio || 1,
                                  Jm = Math.round(mm.clientWidth * tm),
                                  Am = Math.round(mm.clientHeight * tm);
                                if (0 === Jm || 0 === Am) return;
                                mm.width === Jm && mm.height === Am || (mm.width = Jm, mm.height = Am);
                                const Zm = gm.current;
                                null === Dm && (Om += .18 * Km), ym += (em.current - ym) * Math.min(1, 4 * Km);
                                const km = .6 * Km;
                                am = am.filter((mm => Ba(mm, Zm.gravity, km))), 0 !== am.length || Ym.current || (Xm += Km, Xm > .6 && um());
                                const om = function(mm, xm, Qm, am) {
                                  const Xm = 3.2 * am,
                                    Om = .44 * Math.min(mm, xm) * Xm / am,
                                    nm = Math.cos(Qm),
                                    gm = Math.sin(Qm),
                                    Ym = Math.cos(.42),
                                    cm = Math.sin(.42);
                                  return (Qm, am, Km) => {
                                    const ym = Qm * gm + Km * nm,
                                      em = Xm - (am * cm + ym * Ym);
                                    if (em < .05) return null;
                                    const Fm = Om / em;
                                    return {
                                      x: mm / 2 + (Qm * nm - Km * gm) * Fm,
                                      y: xm / 2 - (am * Ym - ym * cm) * Fm,
                                      scale: Fm,
                                      depth: em
                                    }
                                  }
                                }(Jm, Am, Om, ym);
                                ! function(mm, xm, Qm, am, Xm) {
                                  const Om = mm.createLinearGradient(0, 0, 0, Qm);
                                  Om.addColorStop(0, "#23262d"), Om.addColorStop(1, "#16181c"), mm.globalCompositeOperation = "source-over", mm.globalAlpha = 1, mm.fillStyle = Om, mm.fillRect(0, 0, xm, Qm);
                                  const nm = (xm, Qm) => {
                                      const Xm = am(xm[0], xm[1], xm[2]),
                                        Om = am(Qm[0], Qm[1], Qm[2]);
                                      Xm && Om && (mm.beginPath(), mm.moveTo(Xm.x, Xm.y), mm.lineTo(Om.x, Om.y), mm.stroke())
                                    },
                                    gm = Math.ceil(Xm) + 1,
                                    Ym = zX[1];
                                  mm.lineWidth = 1, mm.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let cm = -gm; cm <= gm; cm++) nm([cm + .5, Ym, .5 - gm], [cm + .5, Ym, gm + .5]), nm([.5 - gm, Ym, cm + .5], [gm + .5, Ym, cm + .5]);
                                  mm.strokeStyle = "rgba(255, 255, 255, 0.28)", mm.setLineDash([4, 4]);
                                  for (const cm of CX)
                                    for (const mm of CX) {
                                      const xm = [0, 1, 2].filter((xm => cm[xm] !== mm[xm]));
                                      1 === xm.length && cm[xm[0]] < mm[xm[0]] && nm(cm, mm)
                                    }
                                  mm.setLineDash([])
                                }(xm, Jm, Am, om, ym);
                                const Sm = cm.current,
                                  Tm = am.map((mm => ({
                                    particle: mm,
                                    at: om(mm.pos[0], mm.pos[1], mm.pos[2])
                                  }))).filter((mm => null !== mm.at)).sort(((mm, xm) => xm.at.depth - mm.at.depth));
                                xm.imageSmoothingEnabled = !1;
                                for (const mm of function(mm) {
                                    switch (mm) {
                                      case da.d.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case da.d.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case da.d.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case da.d.MultiplyAdd:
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
                                  }(Zm.blendMode)) {
                                  xm.globalCompositeOperation = mm.operation;
                                  for (const {
                                      particle: am,
                                      at: Xm
                                    }
                                    of Tm) {
                                    const [Om, nm, gm, Ym] = Ea(am), cm = Math.max(1, am.size * Xm.scale);
                                    xm.globalAlpha = mm.usesAlpha ? Math.min(1, Math.max(0, Ym)) : 1, Sm ? xm.drawImage(Qm.get(Sm, Om, nm, gm), Xm.x - cm / 2, Xm.y - cm / 2, cm, cm) : (xm.fillStyle = `rgb(${255*Om}, ${255*nm}, ${255*gm})`, xm.fillRect(Xm.x - cm / 2, Xm.y - cm / 2, cm, cm))
                                  }
                                }
                                xm.globalCompositeOperation = "source-over", xm.globalAlpha = 1
                              };
                              bm = requestAnimationFrame(Pm);
                              const tm = new IntersectionObserver((mm => {
                                let [xm] = mm;
                                Vm = xm.isIntersecting
                              }));
                              tm.observe(mm);
                              const Jm = xm => {
                                  Dm = xm.clientX, mm.setPointerCapture(xm.pointerId)
                                },
                                Am = mm => {
                                  null !== Dm && (Om += .01 * (mm.clientX - Dm), Dm = mm.clientX)
                                },
                                Zm = () => {
                                  Dm = null
                                };
                              return mm.addEventListener("pointerdown", Jm), mm.addEventListener("pointermove", Am), mm.addEventListener("pointerup", Zm), mm.addEventListener("pointercancel", Zm), () => {
                                cancelAnimationFrame(bm), tm.disconnect(), Km.current = null, mm.removeEventListener("pointerdown", Jm), mm.removeEventListener("pointermove", Am), mm.removeEventListener("pointerup", Zm), mm.removeEventListener("pointercancel", Zm)
                              }
                            }), []), (0, bm.jsx)("canvas", {
                              ref: nm,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${xm.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const mO = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            xO = [{
                              mode: da.d.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: da.d.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: da.d.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: da.d.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: da.d.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            QO = (0, am.forwardRef)((function(mm, xm) {
                              var Qm, Xm;
                              let {
                                textures: nm
                              } = mm;
                              const gm = (0, vX.d)(),
                                Ym = (0, am.useRef)(null),
                                [cm, Km] = (0, am.useState)(Ga),
                                [ym, em] = (0, am.useState)("example"),
                                [Fm, Vm] = (0, am.useState)(0),
                                [um, Pm] = (0, am.useState)(!1),
                                Jm = mm => {
                                  const xm = "example" === mm ? Ga : sa(mm);
                                  xm && (Km(xm), em(mm))
                                };
                              (0, am.useImperativeHandle)(xm, (() => ({
                                preview: mm => {
                                  var xm;
                                  Jm(mm), null === (xm = Ym.current) || void 0 === xm || xm.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Am = mm => {
                                  Km({
                                    ...cm,
                                    ...mm
                                  }), em(null)
                                },
                                Zm = function(mm, xm) {
                                  if (null !== xm) return `${ia}    presetId: "${xm}",\n${Wa}\n})`;
                                  const Qm = mm.velocityGradients.map((mm => `        {\n            timeFraction: ${pa(mm.timeFraction)},\n            factor: ${pa(mm.factor)},\n            factor2: ${pa(mm.factor2)},\n        },`)),
                                    am = [`    dir1: ${la(mm.dir1)},`, `    dir2: ${la(mm.dir2)},`, Wa, `    texture: "${mm.texture}",`, `    minLifeTime: ${pa(mm.minLifeTime)},`, `    maxLifeTime: ${pa(mm.maxLifeTime)},`, `    minEmitPower: ${pa(mm.minEmitPower)},`, `    maxEmitPower: ${pa(mm.maxEmitPower)},`, `    minSize: ${pa(mm.minSize)},`, `    maxSize: ${pa(mm.maxSize)},`, `    manualEmitCount: ${pa(mm.manualEmitCount)},`, `    gravity: ${la(mm.gravity)},`, `    colorGradients: ${Ma(mm.colorGradients,"    ")},`, `    velocityGradients: ${Qm.length>0?`[\n${Qm.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${pa(mm.blendMode)},`];
                                  return void 0 !== mm.hideDist && am.push(`    hideDist: ${pa(mm.hideDist)},`), `${ia}${am.join("\n")}\n})`
                                }(cm, null === ym || "example" === ym ? null : ym),
                                km = nm.includes(cm.texture) ? nm : [...nm, cm.texture];
                              return (0, bm.jsxs)("section", {
                                ref: Ym,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, bm.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, bm.jsxs)("div", {
                                    children: [(0, bm.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, bm.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, bm.jsx)(tm, {
                                    text: Zm,
                                    label: "Copy code"
                                  })]
                                }), (0, bm.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, bm.jsx)("button", {
                                    type: "button",
                                    className: Om()("DocsVariantChip", {
                                      Active: "example" === ym
                                    }),
                                    onClick: () => {
                                      Jm("example")
                                    },
                                    children: "Example"
                                  }), mO.filter((mm => null !== sa(mm))).map((mm => (0, bm.jsx)("button", {
                                    type: "button",
                                    className: Om()("DocsVariantChip", {
                                      Active: ym === mm
                                    }),
                                    onClick: () => {
                                      Jm(mm)
                                    },
                                    children: mm
                                  }, mm))), (0, bm.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== ym && void 0 !== ym ? ym : "custom",
                                    "aria-label": "Preset",
                                    onChange: mm => {
                                      Jm(mm.target.value)
                                    },
                                    children: [(0, bm.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === ym && (0, bm.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), ra.c.map((mm => (0, bm.jsx)("option", {
                                      value: mm,
                                      children: mm
                                    }, mm)))]
                                  })]
                                }), (0, bm.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, bm.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, bm.jsx)(HX, {
                                      opts: cm,
                                      textureUrl: null !== (Qm = null === gm || void 0 === gm ? void 0 : gm.getParticleTextureUrl(cm.texture)) && void 0 !== Qm ? Qm : null,
                                      burst: Fm,
                                      paused: um
                                    }), (0, bm.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, bm.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Vm(Fm + 1)
                                        },
                                        children: [(0, bm.jsx)(Dm, {
                                          name: "replay"
                                        }), (0, bm.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, bm.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": um,
                                        onClick: () => {
                                          Pm(!um)
                                        },
                                        children: [(0, bm.jsx)(Dm, {
                                          name: um ? "play" : "pause"
                                        }), (0, bm.jsx)("span", {
                                          children: um ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, bm.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, bm.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, bm.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, bm.jsx)("span", {
                                          children: "Texture"
                                        }), (0, bm.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: cm.texture
                                        })]
                                      }), (0, bm.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: km.map((mm => {
                                          var xm;
                                          const Qm = null !== (xm = null === gm || void 0 === gm ? void 0 : gm.getParticleTextureUrl(mm)) && void 0 !== xm ? xm : null;
                                          return (0, bm.jsx)("button", {
                                            type: "button",
                                            className: Om()("DocsParticleTexture", {
                                              Active: cm.texture === mm
                                            }),
                                            title: mm,
                                            "aria-label": mm,
                                            "aria-pressed": cm.texture === mm,
                                            onClick: () => {
                                              Am({
                                                texture: mm
                                              })
                                            },
                                            children: Qm ? (0, bm.jsx)("img", {
                                              src: Qm,
                                              alt: ""
                                            }) : (0, bm.jsx)(Dm, {
                                              name: "image"
                                            })
                                          }, mm)
                                        }))
                                      })]
                                    }), (0, bm.jsx)(jX, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: cm.manualEmitCount,
                                      onChange: mm => {
                                        Am({
                                          manualEmitCount: mm
                                        })
                                      }
                                    }), (0, bm.jsx)(WX, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: cm.minLifeTime,
                                      high: cm.maxLifeTime,
                                      onChange: (mm, xm) => {
                                        Am({
                                          minLifeTime: mm,
                                          maxLifeTime: xm
                                        })
                                      }
                                    }), (0, bm.jsx)(WX, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: cm.minEmitPower,
                                      high: cm.maxEmitPower,
                                      onChange: (mm, xm) => {
                                        Am({
                                          minEmitPower: mm,
                                          maxEmitPower: xm
                                        })
                                      }
                                    }), (0, bm.jsx)(WX, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: cm.minSize,
                                      high: cm.maxSize,
                                      onChange: (mm, xm) => {
                                        Am({
                                          minSize: mm,
                                          maxSize: xm
                                        })
                                      }
                                    }), (0, bm.jsx)(jX, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Xm = cm.gravity[1]) && void 0 !== Xm ? Xm : 0,
                                      onChange: mm => {
                                        var xm, Qm;
                                        Am({
                                          gravity: [null !== (xm = cm.gravity[0]) && void 0 !== xm ? xm : 0, mm, null !== (Qm = cm.gravity[2]) && void 0 !== Qm ? Qm : 0]
                                        })
                                      }
                                    }), (0, bm.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, bm.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, bm.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, bm.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: cm.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: mm => {
                                          Am({
                                            blendMode: Number(mm.target.value)
                                          })
                                        },
                                        children: xO.map((mm => {
                                          let {
                                            mode: xm,
                                            label: Qm
                                          } = mm;
                                          return (0, bm.jsx)("option", {
                                            value: xm,
                                            children: Qm
                                          }, xm)
                                        }))
                                      })]
                                    }), (0, bm.jsx)(qX, {
                                      opts: cm,
                                      onChange: mm => {
                                        Am({
                                          colorGradients: mm
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, bm.jsx)(Gm, {
                                  code: Zm,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var aO = Qm(8568),
                            XO = Qm(2653);

                          function OO(mm, xm) {
                            return mm ? aO.c.includes(xm) ? mm.getIngameIconUrl(xm) : mm.getItemIconUrl(xm) : null
                          }

                          function nO(mm) {
                            var xm, Qm, am;
                            let {
                              part: Xm,
                              assets: nm
                            } = mm;
                            const gm = OO(nm, Xm.icon),
                              Ym = null !== (xm = null === (Qm = Xm.style) || void 0 === Qm ? void 0 : Qm.fontSize) && void 0 !== xm ? xm : "1.8em",
                              cm = (0, rQ.Bc)(Xm.style);
                            return (0, bm.jsxs)("span", {
                              className: Om()("DocsBloxdTextIcon", {
                                Missing: !gm
                              }),
                              style: {
                                width: Ym,
                                height: Ym,
                                opacity: null === (am = Xm.style) || void 0 === am ? void 0 : am.opacity
                              },
                              title: gm ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [gm && cm && (0, bm.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: cm,
                                  maskImage: `url("${gm}")`,
                                  WebkitMaskImage: `url("${gm}")`
                                }
                              }), gm ? (0, bm.jsx)("img", {
                                src: gm,
                                alt: "",
                                className: Om()({
                                  Tinted: cm
                                })
                              }) : (0, bm.jsx)(Dm, {
                                name: "image"
                              })]
                            })
                          }

                          function gO(mm) {
                            let {
                              parts: xm,
                              className: Qm
                            } = mm;
                            const am = (0, vX.d)(),
                              Xm = [];
                            let nm = [];
                            const gm = mm => {
                              nm.length > 0 && (Xm.push((0, bm.jsx)(XO.b, {
                                text: nm
                              }, `run-${mm}`)), nm = [])
                            };
                            return xm.forEach(((mm, xm) => {
                              "icon" !== hQ(mm) || sQ(mm.icon) ? nm.push(mm) : (gm(xm), Xm.push((0, bm.jsx)(nO, {
                                part: mm,
                                assets: am
                              }, `icon-${xm}`)))
                            })), gm(xm.length), (0, bm.jsx)("div", {
                              className: Om()("DocsStyledTextPreview", Qm),
                              children: Xm
                            })
                          }
                          var YO = Qm(1557);
                          const vO = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let cO = null;

                          function KO(mm) {
                            if (cO ??= document.createElement("canvas").getContext("2d"), !cO) return "#000000";
                            cO.fillStyle = "#000000", cO.fillStyle = mm;
                            const xm = cO.fillStyle;
                            return xm.startsWith("#") ? xm : "#000000"
                          }

                          function yO(mm) {
                            let {
                              value: xm,
                              label: Qm,
                              onChange: am
                            } = mm;
                            return (0, bm.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, bm.jsx)("input", {
                                type: "color",
                                value: KO(xm),
                                "aria-label": `${Qm} picker`,
                                onChange: mm => {
                                  am(mm.target.value)
                                }
                              }), (0, bm.jsx)("input", {
                                type: "text",
                                value: xm,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Qm,
                                spellCheck: !1,
                                onChange: mm => {
                                  am(mm.target.value)
                                }
                              })]
                            })
                          }

                          function eO(mm) {
                            let {
                              value: xm,
                              fontAwesomeIcons: Qm,
                              onChange: Xm
                            } = mm;
                            const nm = (0, vX.d)(),
                              [gm, Ym] = (0, am.useState)(sQ(xm) ? "fontAwesome" : "bloxd"),
                              [cm, Km] = (0, am.useState)(""),
                              ym = cm.trim().toLowerCase(),
                              em = "bloxd" === gm ? aO.c : Qm,
                              Fm = ym ? em.filter((mm => mm.toLowerCase().includes(ym))) : em;
                            return (0, bm.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, bm.jsx)("input", {
                                type: "text",
                                value: xm,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: mm => {
                                  Xm(mm.target.value)
                                }
                              }), (0, bm.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, bm.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((mm => (0, bm.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": gm === mm,
                                    className: Om()("DocsVariantChip", {
                                      Active: gm === mm
                                    }),
                                    onClick: () => {
                                      Ym(mm)
                                    },
                                    children: "bloxd" === mm ? `Bloxd icons (${aO.c.length})` : `Font Awesome (${Qm.length})`
                                  }, mm))), (0, bm.jsx)("input", {
                                    type: "search",
                                    value: cm,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: mm => {
                                      Km(mm.target.value)
                                    }
                                  })
                                ]
                              }), (0, bm.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Fm.map((mm => {
                                  const Qm = "bloxd" === gm ? OO(nm, mm) : null;
                                  return (0, bm.jsx)("button", {
                                    type: "button",
                                    title: mm,
                                    "aria-label": mm,
                                    "aria-pressed": mm === xm,
                                    className: Om()("DocsIconPickerOption", {
                                      Active: mm === xm
                                    }),
                                    onClick: () => {
                                      Xm(mm)
                                    },
                                    children: "fontAwesome" === gm ? (0, bm.jsx)(ya.d, {
                                      name: mm
                                    }) : Qm ? (0, bm.jsx)("img", {
                                      src: Qm,
                                      alt: ""
                                    }) : (0, bm.jsx)(Dm, {
                                      name: "image"
                                    })
                                  }, mm)
                                })), 0 === Fm.length && (0, bm.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", cm, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function FO(mm) {
                            let {
                              property: xm,
                              value: Qm,
                              fontAwesomeIcons: am,
                              onChange: Xm
                            } = mm;
                            const {
                              field: Om,
                              label: nm
                            } = xm, gm = mm => "" !== mm || xm.isRequired ? mm : void 0;
                            switch (Om.kind) {
                              case "text":
                                return Om.multiline ? (0, bm.jsx)("textarea", {
                                  value: String(null !== Qm && void 0 !== Qm ? Qm : ""),
                                  rows: 2,
                                  "aria-label": nm,
                                  onChange: mm => {
                                    Xm(mm.target.value)
                                  }
                                }) : (0, bm.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Qm && void 0 !== Qm ? Qm : ""),
                                  "aria-label": nm,
                                  onChange: mm => {
                                    Xm(gm(mm.target.value))
                                  }
                                });
                              case "size":
                                return (0, bm.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Qm && void 0 !== Qm ? Qm : ""),
                                  placeholder: xm.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": nm,
                                  spellCheck: !1,
                                  onChange: mm => {
                                    Xm(gm(mm.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, bm.jsx)(yO, {
                                  value: String(null !== Qm && void 0 !== Qm ? Qm : ""),
                                  label: nm,
                                  onChange: mm => {
                                    Xm(gm(mm))
                                  }
                                });
                              case "colours": {
                                const mm = Array.isArray(Qm) ? Qm : [],
                                  xm = mm => {
                                    Xm(mm.length > 0 ? mm : void 0)
                                  };
                                return (0, bm.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [mm.map(((Qm, am) => (0, bm.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, bm.jsx)(yO, {
                                      value: Qm,
                                      label: `${nm} ${am+1}`,
                                      onChange: Qm => {
                                        xm(mm.map(((mm, xm) => xm === am ? Qm : mm)))
                                      }
                                    }), (0, bm.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${am+1}`,
                                      onClick: () => {
                                        xm(mm.filter(((mm, xm) => xm !== am)))
                                      },
                                      children: (0, bm.jsx)(Dm, {
                                        name: "cross"
                                      })
                                    })]
                                  }, am))), (0, bm.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Qm;
                                      xm([...mm, null !== (Qm = mm.at(-1)) && void 0 !== Qm ? Qm : "#ffffff"])
                                    },
                                    children: [(0, bm.jsx)(Dm, {
                                      name: "plus"
                                    }), 0 === mm.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Ym;
                                const mm = "number" === typeof Qm ? Qm : Number(null !== (Ym = xm.defaultText) && void 0 !== Ym ? Ym : 0);
                                return (0, bm.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, bm.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: mm,
                                    "aria-label": nm,
                                    onChange: mm => {
                                      Xm(Number(mm.target.value))
                                    }
                                  }), (0, bm.jsx)("output", {
                                    children: mm.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, bm.jsxs)("select", {
                                  value: String(null !== Qm && void 0 !== Qm ? Qm : ""),
                                  "aria-label": nm,
                                  onChange: mm => {
                                    Xm(gm(mm.target.value))
                                  },
                                  children: [!xm.isRequired && (0, bm.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", xm.defaultText, ")"]
                                  }), Om.options.map((mm => (0, bm.jsx)("option", {
                                    value: mm,
                                    children: mm
                                  }, mm)))]
                                });
                              case "icon":
                                return (0, bm.jsx)(eO, {
                                  value: String(null !== Qm && void 0 !== Qm ? Qm : ""),
                                  fontAwesomeIcons: am,
                                  onChange: Xm
                                })
                            }
                          }

                          function bO(mm) {
                            let xm;
                            try {
                              xm = JSON.parse(mm)
                            } catch (Qm) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Qm.message}`
                              }
                            }
                            return qQ(xm) ? {
                              part: xm,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function VO(mm) {
                            let {
                              parts: xm,
                              index: Qm,
                              fontAwesomeIcons: Xm,
                              onChange: Om,
                              rU: nm,
                              onClose: gm
                            } = mm;
                            const Ym = (0, am.useContext)(nQ),
                              Km = (0, am.useRef)(null),
                              ym = xm[Qm],
                              em = hQ(ym),
                              [Fm, Vm] = (0, am.useState)((() => JSON.stringify(ym, null, 2))),
                              um = (0, am.useMemo)((() => "other" === em ? bO(Fm).error : null), [em, Fm]);
                            (0, am.useEffect)((() => {
                              var mm;
                              null === (mm = Km.current) || void 0 === mm || mm.focus()
                            }), []);
                            const Pm = (0, bm.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: mm => {
                                mm.target === mm.currentTarget && gm()
                              },
                              children: (0, bm.jsxs)("div", {
                                ref: Km,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Qm+1}: ${GQ[em]}`,
                                tabIndex: -1,
                                onKeyDown: mm => {
                                  (0, YO.e)(mm.nativeEvent) || ("Escape" === mm.key ? (mm.stopPropagation(), gm()) : "Tab" === mm.key && Km.current && function(mm, xm) {
                                    const Qm = Array.from(mm.querySelectorAll(QQ.c)),
                                      am = Qm[0],
                                      Xm = Qm.at(-1);
                                    if (!am || !Xm) return;
                                    const Om = document.activeElement;
                                    !xm.shiftKey || Om !== am && Om !== mm ? xm.shiftKey || Om !== Xm || (xm.preventDefault(), am.focus()) : (xm.preventDefault(), Xm.focus())
                                  }(Km.current, mm))
                                },
                                children: [(0, bm.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, bm.jsxs)("div", {
                                    children: [(0, bm.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Qm + 1]
                                    }), (0, bm.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: GQ[em]
                                    })]
                                  }), (0, bm.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: gm,
                                    children: (0, bm.jsx)(Dm, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, bm.jsx)(gO, {
                                  parts: xm,
                                  className: "DocsTextDialogPreview"
                                }), (0, bm.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === em ? (0, bm.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, bm.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, bm.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Fm,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: mm => {
                                        Vm(mm.target.value);
                                        const xm = bO(mm.target.value);
                                        null !== xm.part && Om(xm.part)
                                      }
                                    }), um && (0, bm.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: um
                                    })]
                                  }) : NQ[em].map((mm => {
                                    const xm = IQ(ym, mm.path),
                                      Qm = mm.isRequired ? JSON.stringify(BQ(ym, mm.path)) === JSON.stringify(ym) : void 0 === xm;
                                    return (0, bm.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, bm.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, bm.jsx)("span", {
                                          children: mm.label
                                        }), (0, bm.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Qm,
                                          "aria-label": `Reset ${mm.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Om(BQ(ym, mm.path))
                                          },
                                          children: [(0, bm.jsx)(Dm, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, bm.jsx)(FO, {
                                        property: mm,
                                        value: xm,
                                        fontAwesomeIcons: Xm,
                                        onChange: xm => {
                                          Om(EQ(ym, mm.path, xm))
                                        }
                                      }), !mm.isRequired && (0, bm.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", mm.defaultText]
                                      })]
                                    }, mm.path.join("."))
                                  }))
                                }), (0, bm.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, bm.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: nm,
                                    children: [(0, bm.jsx)(Dm, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, bm.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: gm,
                                    children: "Done"
                                  })]
                                }), (0, bm.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: vO.map((mm => (0, bm.jsx)("option", {
                                    value: mm
                                  }, mm)))
                                })]
                              })
                            });
                            return Ym ? (0, cm.createPortal)(Pm, Ym) : Pm
                          }
                          const DO = [{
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
                            uO = Object.keys(fQ);

                          function PO(mm) {
                            let {
                              fontAwesomeIcons: xm
                            } = mm;
                            const [Qm, Xm] = (0, am.useState)(DO[0].parts), [nm, gm] = (0, am.useState)((() => iQ(DO[0].parts))), [Ym, cm] = (0, am.useState)(null), [Km, ym] = (0, am.useState)(!1), [em, Fm] = (0, am.useState)(null), [Vm, um] = (0, am.useState)(!1), [Pm, tm] = (0, am.useState)(null), Jm = (0, am.useRef)(null), Am = iQ(Qm);
                            (0, am.useLayoutEffect)((() => {
                              var mm;
                              if (!Pm) return;
                              const xm = mm => {
                                  var xm;
                                  return null === (xm = Jm.current) || void 0 === xm ? void 0 : xm.querySelector(`[data-focus-key="${mm}"]`)
                                },
                                Qm = xm(Pm.key);
                              null === (mm = Qm && !Qm.disabled ? Qm : xm(Pm.fallback)) || void 0 === mm || mm.focus(), tm(null)
                            }), [Pm]);
                            const Zm = mm => {
                                Xm(mm), gm(iQ(mm)), cm(null)
                              },
                              km = mm => {
                                Zm(Qm.filter(((xm, Qm) => Qm !== mm))), tm({
                                  key: `edit-${Math.min(mm,Qm.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              om = (mm, xm) => {
                                const am = [...Qm],
                                  [Xm] = am.splice(mm, 1);
                                am.splice(mm + xm, 0, Xm), Zm(am);
                                tm({
                                  key: `${xm<0?"up":"down"}-${mm+xm}`,
                                  fallback: `edit-${mm+xm}`
                                })
                              };
                            return (0, bm.jsxs)("section", {
                              ref: Jm,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, bm.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, bm.jsxs)("div", {
                                  children: [(0, bm.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, bm.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, bm.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: DO.map((mm => (0, bm.jsx)("button", {
                                  type: "button",
                                  className: Om()("DocsVariantChip", {
                                    Active: Am === iQ(mm.parts)
                                  }),
                                  onClick: () => {
                                    Zm(mm.parts)
                                  },
                                  children: mm.label
                                }, mm.label)))
                              }), (0, bm.jsx)(gO, {
                                parts: Qm,
                                className: "DocsTextEditorPreview"
                              }), (0, bm.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, bm.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, bm.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, bm.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Qm.map(((mm, xm) => {
                                      const am = hQ(mm);
                                      return (0, bm.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, bm.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${xm}`,
                                          "aria-label": `Edit part ${xm+1}, ${GQ[am]}`,
                                          onClick: () => {
                                            Fm(xm)
                                          },
                                          children: [(0, bm.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: GQ[am]
                                          }), (0, bm.jsx)(gO, {
                                            parts: [mm],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== am && (0, bm.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: pQ(mm)
                                          })]
                                        }), (0, bm.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, bm.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${xm+1} up`,
                                            "data-focus-key": `up-${xm}`,
                                            disabled: 0 === xm,
                                            onClick: () => {
                                              om(xm, -1)
                                            },
                                            children: (0, bm.jsx)(Dm, {
                                              name: "chevron-up"
                                            })
                                          }), (0, bm.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${xm+1} down`,
                                            "data-focus-key": `down-${xm}`,
                                            disabled: xm === Qm.length - 1,
                                            onClick: () => {
                                              om(xm, 1)
                                            },
                                            children: (0, bm.jsx)(Dm, {
                                              name: "chevron-down"
                                            })
                                          }), (0, bm.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${xm+1}`,
                                            onClick: () => {
                                              km(xm)
                                            },
                                            children: (0, bm.jsx)(Dm, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, xm)
                                    })), 0 === Qm.length && (0, bm.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, bm.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: mm => {
                                      "Escape" === mm.key && Vm && (mm.stopPropagation(), um(!1), tm({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, bm.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Vm,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        um(!Vm)
                                      },
                                      children: [(0, bm.jsx)(Dm, {
                                        name: "plus"
                                      }), "Add a part", (0, bm.jsx)(Dm, {
                                        name: Vm ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Vm && (0, bm.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: uO.map((mm => (0, bm.jsx)("li", {
                                        children: (0, bm.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (mm => {
                                              Zm([...Qm, fQ[mm]]), um(!1), Fm(Qm.length)
                                            })(mm)
                                          },
                                          children: GQ[mm]
                                        })
                                      }, mm)))
                                    })]
                                  })]
                                }), (0, bm.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, bm.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, bm.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Km,
                                      onClick: () => {
                                        ym(!Km)
                                      },
                                      children: [(0, bm.jsx)(Dm, {
                                        name: Km ? "check" : "pencil"
                                      }), Km ? "Done" : "Edit"]
                                    })]
                                  }), Km ? (0, bm.jsxs)(bm.Fragment, {
                                    children: [(0, bm.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: nm,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: mm => {
                                        gm(mm.target.value);
                                        const xm = zQ(mm.target.value);
                                        cm(xm.error), xm.parts && Xm(xm.parts)
                                      }
                                    }), Ym && (0, bm.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Ym
                                    })]
                                  }) : (0, bm.jsx)(Gm, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Am})`
                                  })]
                                })]
                              }), null !== em && em < Qm.length && (0, bm.jsx)(VO, {
                                parts: Qm,
                                index: em,
                                fontAwesomeIcons: xm,
                                onChange: mm => {
                                  ((mm, xm) => {
                                    Zm(Qm.map(((Qm, am) => am === mm ? xm : Qm)))
                                  })(em, mm)
                                },
                                rU: () => {
                                  km(em), Fm(null)
                                },
                                onClose: () => {
                                  Fm(null), tm({
                                    key: `edit-${em}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var tO = Qm(8591),
                            JO = Qm(8570),
                            AO = Qm(8583),
                            ZO = Qm(8594),
                            kO = Qm(7469);
                          const oO = 40,
                            SO = 800,
                            TO = 150,
                            rO = 8e3,
                            dO = 2e3;

                          function sO(mm, xm) {
                            return 12 * Math.log2(xm / mm)
                          }

                          function GO(mm, xm) {
                            return Math.round(mm * 2 ** (xm / 12) * 10) / 10
                          }

                          function fO(mm) {
                            return `${mm} ms`
                          }

                          function hO(mm) {
                            return `${mm} st`
                          }
                          const UO = [{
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

                          function NO(mm) {
                            let {
                              synth: xm,
                              onChange: Qm
                            } = mm;
                            const am = (0, tO.l)(xm);
                            return (0, bm.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, bm.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, bm.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, bm.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, bm.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, bm.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, bm.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: tO.g.map((mm => (0, bm.jsx)("button", {
                                      type: "button",
                                      className: Om()("DocsVariantChip", {
                                        Active: xm.waveform === mm
                                      }),
                                      "aria-pressed": xm.waveform === mm,
                                      onClick: () => {
                                        Qm({
                                          waveform: mm
                                        })
                                      },
                                      children: mm
                                    }, mm)))
                                  })]
                                }), (0, bm.jsx)(jX, {
                                  label: "Pitch",
                                  min: 0,
                                  max: sO(oO, SO),
                                  step: .1,
                                  value: sO(oO, xm.pitchHz),
                                  format: () => `${xm.pitchHz} Hz`,
                                  onChange: mm => {
                                    Qm({
                                      pitchHz: GO(oO, mm)
                                    })
                                  }
                                }), (0, bm.jsx)(jX, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: xm.syllableMs,
                                  format: fO,
                                  onChange: mm => {
                                    Qm({
                                      syllableMs: mm
                                    })
                                  }
                                }), (0, bm.jsx)(jX, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: xm.volume,
                                  onChange: mm => {
                                    Qm({
                                      volume: mm
                                    })
                                  }
                                })]
                              }), (0, bm.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, bm.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, bm.jsx)(jX, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: xm.durationMs,
                                  format: fO,
                                  onChange: mm => {
                                    Qm({
                                      durationMs: mm
                                    })
                                  }
                                }), (0, bm.jsx)(jX, {
                                  label: "Fade in",
                                  min: 0,
                                  max: am.durationMs,
                                  step: 1,
                                  value: am.attackMs,
                                  format: fO,
                                  onChange: mm => {
                                    Qm({
                                      attackMs: mm
                                    })
                                  }
                                }), (0, bm.jsx)(jX, {
                                  label: "Fade out",
                                  min: 0,
                                  max: am.durationMs - am.attackMs,
                                  step: 1,
                                  value: am.releaseMs,
                                  format: fO,
                                  onChange: mm => {
                                    Qm({
                                      releaseMs: mm
                                    })
                                  }
                                }), (0, bm.jsx)(jX, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: xm.glideSemitones,
                                  format: hO,
                                  onChange: mm => {
                                    Qm({
                                      glideSemitones: mm
                                    })
                                  }
                                }), (0, bm.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, bm.jsx)(kO.c, {
                                    checked: null !== xm.lowpassHz,
                                    onChange: mm => {
                                      Qm({
                                        lowpassHz: mm.target.checked ? dO : null
                                      })
                                    }
                                  }), (0, bm.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== xm.lowpassHz && (0, bm.jsx)(jX, {
                                  label: "Filter",
                                  min: 0,
                                  max: sO(TO, rO),
                                  step: .1,
                                  value: sO(TO, xm.lowpassHz),
                                  format: () => `${xm.lowpassHz} Hz`,
                                  onChange: mm => {
                                    Qm({
                                      lowpassHz: GO(TO, mm)
                                    })
                                  }
                                })]
                              }), (0, bm.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, bm.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), UO.map((mm => {
                                  let {
                                    key: am,
                                    label: Xm,
                                    max: Om
                                  } = mm;
                                  return (0, bm.jsx)(jX, {
                                    label: Xm,
                                    min: 0,
                                    max: Om,
                                    step: .1,
                                    value: xm.intonation[am],
                                    format: hO,
                                    onChange: mm => {
                                      Qm({
                                        intonation: {
                                          ...xm.intonation,
                                          [am]: mm
                                        }
                                      })
                                    }
                                  }, am)
                                }))]
                              })]
                            })
                          }
                          const wO = Object.keys(tO.i),
                            IO = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function EO(mm) {
                            var xm;
                            const Qm = JSON.stringify((0, tO.l)(mm));
                            return null !== (xm = wO.find((mm => JSON.stringify((0, tO.l)(tO.i[mm])) === Qm))) && void 0 !== xm ? xm : null
                          }

                          function BO(mm) {
                            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof mm || null === mm) return JSON.stringify(mm);
                            return `{\n${Object.entries(mm).map((mm=>{let[Qm,am]=mm;return`${xm}    ${Qm}: ${BO(am,`${xm}    `)},`})).join("\n")}\n${xm}}`
                          }

                          function pO(mm, xm, Qm) {
                            const am = EO(mm),
                              Xm = [`    line: ${JSON.stringify(xm)},`];
                            return Qm && Xm.push(`    speakerName: ${JSON.stringify(Qm)},`), Xm.push("    voice,"), `const voice = ${am?JSON.stringify(am):BO((0,tO.l)(mm))}\n\napi.setClientOption(playerId, "dialogue", {\n${Xm.join("\n")}\n})`
                          }
                          const lO = 400,
                            MO = 90;
                          let iO = null;

                          function WO(mm, xm, Qm) {
                            return iO ??= new AudioContext, iO.resume(), (0, ZO.d)(iO, iO.destination, mm, xm, Qm, (() => {}))
                          }

                          function jO() {
                            const [mm, xm] = (0, am.useState)(tO.i.regular), [Qm, Xm] = (0, am.useState)(IO[0]), [nm, gm] = (0, am.useState)("Innkeeper"), [Ym, cm] = (0, am.useState)(0), Km = QX((mm => mm.volume)), ym = (0, am.useRef)(null), em = (0, am.useRef)(0), Fm = (0, am.useRef)(0), Vm = () => {
                              var mm;
                              null === (mm = ym.current) || void 0 === mm || mm.call(ym), ym.current = null
                            };
                            (0, am.useEffect)((() => () => {
                              var mm;
                              null === (mm = ym.current) || void 0 === mm || mm.call(ym), window.clearTimeout(em.current)
                            }), []);
                            const um = (0, am.useMemo)((() => ({
                                line: Qm,
                                speakerName: nm || void 0,
                                voice: mm
                              })), [Qm, nm, mm]),
                              Pm = (0, am.useRef)(um);
                            Pm.current = um;
                            const Jm = EO(mm),
                              Am = mm => {
                                window.clearTimeout(em.current), Vm();
                                const {
                                  plan: xm,
                                  synth: Qm
                                } = (0, AO.i)(mm);
                                Qm && (ym.current = WO(Qm, xm.blips, Km)), cm((mm => mm + 1))
                              },
                              Zm = pO(mm, Qm, nm);
                            return (0, bm.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, bm.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, bm.jsxs)("div", {
                                  children: [(0, bm.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, bm.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, bm.jsx)(tm, {
                                  text: Zm,
                                  label: "Copy code"
                                })]
                              }), (0, bm.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [wO.map((mm => (0, bm.jsx)("button", {
                                  type: "button",
                                  className: Om()("DocsVariantChip", {
                                    Active: Jm === mm
                                  }),
                                  "aria-pressed": Jm === mm,
                                  onClick: () => {
                                    (mm => {
                                      const Qm = tO.i[mm];
                                      xm(Qm), Am({
                                        ...um,
                                        voice: Qm
                                      })
                                    })(mm)
                                  },
                                  children: mm
                                }, mm))), !Jm && (0, bm.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, bm.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, bm.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, bm.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, bm.jsx)(JO.c, {
                                      display: um
                                    }, Ym)
                                  }), (0, bm.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: mm => {
                                      mm.preventDefault(), Am(um)
                                    },
                                    children: [(0, bm.jsx)("input", {
                                      value: Qm,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: mm => {
                                        Xm(mm.target.value)
                                      }
                                    }), (0, bm.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, bm.jsx)(Dm, {
                                        name: "play"
                                      }), (0, bm.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, bm.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: IO.map((mm => (0, bm.jsx)("button", {
                                      type: "button",
                                      className: Om()("DocsVariantChip", {
                                        Active: Qm === mm
                                      }),
                                      onClick: () => {
                                        var xm;
                                        Xm(xm = mm), Am({
                                          ...um,
                                          line: xm
                                        })
                                      },
                                      children: mm
                                    }, mm)))
                                  }), (0, bm.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, bm.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, bm.jsx)("input", {
                                      value: nm,
                                      placeholder: "No name",
                                      onChange: mm => {
                                        gm(mm.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, bm.jsx)(NO, {
                                  synth: mm,
                                  onChange: Qm => {
                                    const am = {
                                      ...mm,
                                      ...Qm
                                    };
                                    xm(am);
                                    const Xm = {
                                        ...um,
                                        voice: am
                                      },
                                      Om = performance.now();
                                    if (Om - Fm.current >= MO) {
                                      Fm.current = Om, Vm();
                                      const mm = (0, AO.i)(Xm).plan.blips[0];
                                      mm && (ym.current = WO((0, tO.l)(am), [{
                                        ...mm,
                                        atMs: 0
                                      }], Km))
                                    }
                                    window.clearTimeout(em.current), em.current = window.setTimeout((() => {
                                      Am(Pm.current)
                                    }), lO)
                                  }
                                })]
                              }), (0, bm.jsx)(Gm, {
                                code: Zm,
                                lang: "ts"
                              })]
                            })
                          }
                          var qO = Qm(8612);
                          const zO = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            LO = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            CO = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${LO}`, "g"), qO.n],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, qO.n]
                            ];

                          function RO(mm) {
                            return `${mm.pageId}#${mm.anchor}`
                          }
                          let HO, mn, xn;

                          function Qn(mm) {
                            const xm = (0, fm.j)(mm),
                              Qm = new Set;
                            for (const [, , am] of xm.matchAll(fm.f)) {
                              const mm = am.startsWith("#") ? sx(am) : null,
                                xm = mm ? RO({
                                  pageId: mm.page.id,
                                  anchor: mm.anchor
                                }) : null;
                              null !== xm && (HO || (HO = new Set(kx.flatMap((mm => Vx(mm.layout) ? rx(mm).sections.map((xm => RO({
                                pageId: mm.id,
                                anchor: xm.heading.anchor
                              }))) : [])))), HO).has(xm) && Qm.add(xm)
                            }
                            for (const [, , am] of xm.matchAll(zO)) {
                              const mm = xQ(am);
                              mm && Qm.add(RO(mm))
                            }
                            return Qm
                          }

                          function an(mm, xm) {
                            const Qm = new Set,
                              am = function(mm) {
                                return mm.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(mm);
                            for (const [, Xm] of am.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Qm.add(Xm);
                            for (const [Xm, Om] of CO)
                              for (const [, mm] of(0, qO.e)(am, Xm, Om)) xm.has(mm) && Qm.add(mm);
                            return Qm
                          }

                          function Xn(mm, xm, Qm, am) {
                            const Xm = mm.get(xm);
                            Xm ? !am && Xm.some((mm => mm.pageId === Qm.pageId)) || Xm.push(Qm) : mm.set(xm, [Qm])
                          }
                          const On = /^[A-Za-z_$][\w$]*$/;

                          function nn(mm) {
                            return On.test(mm.name) ? mm.name : "options"
                          }

                          function gn(mm, xm) {
                            const Qm = mm.params.map(nn).join(", ");
                            return xm ? `${mm.name} = (${Qm}) => {\n\t\n}` : `api.${mm.name}(${Qm})`
                          }

                          function Yn(mm) {
                            let {
                              method: xm,
                              isCallback: Qm
                            } = mm;
                            return (0, bm.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, bm.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Qm ? (0, bm.jsxs)(bm.Fragment, {
                                  children: [(0, bm.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: xm.name
                                  }), (0, bm.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, bm.jsxs)(bm.Fragment, {
                                  children: [(0, bm.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, bm.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: xm.name
                                  }), (0, bm.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), xm.params.map(((mm, Qm) => (0, bm.jsxs)(am.Fragment, {
                                  children: [Qm > 0 && (0, bm.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, bm.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${xm.name}-${nn(mm)}`,
                                    children: mm.name
                                  })]
                                }, mm.name))), (0, bm.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Qm ? ") => " : ")"
                                }), Qm && !xm.returns && (0, bm.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), xm.returns && xm.returns.type && (0, bm.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Qm && (0, bm.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, bm.jsx)(DQ, {
                                  type: xm.returns.type
                                })]
                              })]
                            })
                          }

                          function vn(mm) {
                            let {
                              title: xm,
                              references: Qm
                            } = mm;
                            const Xm = (0, am.useContext)(XQ);
                            return (0, bm.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, bm.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: xm
                              }), Qm.map((mm => (0, bm.jsx)(nm.d, {
                                to: fx(Xm, Sx(mm.pageId), mm.anchor),
                                children: mm.label
                              }, `${mm.pageId}#${mm.anchor}`)))]
                            })
                          }

                          function cn(mm) {
                            var xm, Qm;
                            let {
                              pageId: am,
                              anchor: Xm
                            } = mm;
                            const Om = RO({
                                pageId: am,
                                anchor: Xm
                              }),
                              nm = null !== (xm = function() {
                                if (!xn) {
                                  xn = new Map;
                                  const am = new Set(kx.filter((mm => "callbacks" === mm.layout)).flatMap((mm => rx(mm).sections.map((mm => mm.heading.text)))));
                                  for (const Xm of kx)
                                    if (("article" === Xm.layout || "snippets" === Xm.layout) && "codeApi" === Xm.section)
                                      for (const Om of (0, fm.u)(rx(Xm)))
                                        for (const {
                                            code: nm
                                          }
                                          of(0, fm.k)(Om.blocks))
                                          for (const gm of an(nm, am)) {
                                            const am = mQ().get(gm);
                                            if (am) {
                                              var mm, xm, Qm;
                                              const nm = {
                                                pageId: Xm.id,
                                                anchor: null !== (mm = null === (xm = Om.heading) || void 0 === xm ? void 0 : xm.anchor) && void 0 !== mm ? mm : "",
                                                label: null !== (Qm = Xm.navTitle) && void 0 !== Qm ? Qm : Xm.title
                                              };
                                              Xn(xn, RO(am), nm, !1)
                                            }
                                          }
                                }
                                return xn
                              }().get(Om)) && void 0 !== xm ? xm : [],
                              gm = null !== (Qm = function() {
                                if (!mn) {
                                  mn = new Map;
                                  const mm = Sx("changelog");
                                  for (const xm of rx(mm).sections) {
                                    const Qm = new Set(xm.blocks.flatMap((mm => [...Qn(mm)])));
                                    for (const am of Qm) {
                                      const Qm = {
                                        pageId: mm.id,
                                        anchor: xm.heading.anchor,
                                        label: xm.heading.text
                                      };
                                      Xn(mn, am, Qm, !0)
                                    }
                                  }
                                }
                                return mn
                              }().get(Om)) && void 0 !== Qm ? Qm : [];
                            return 0 === nm.length && 0 === gm.length ? null : (0, bm.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [nm.length > 0 && (0, bm.jsx)(vn, {
                                title: "Used in",
                                references: nm
                              }), gm.length > 0 && (0, bm.jsx)(vn, {
                                title: "Changelog",
                                references: gm
                              })]
                            })
                          }

                          function Kn(mm) {
                            let {
                              method: xm,
                              pageId: Qm,
                              anchor: am,
                              isCallback: Xm
                            } = mm;
                            const Om = Xm ? void 0 : Lx().get(xm.name),
                              nm = xm.description.length > 0 || null === Om || void 0 === Om || !Om.description ? xm.description : (0, fm.w)(Om.description);
                            return (0, bm.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, bm.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, bm.jsx)(xa, {
                                  level: 2,
                                  text: xm.name,
                                  anchor: am,
                                  className: "DocsCardTitle"
                                }), (0, bm.jsx)(tm, {
                                  text: gn(xm, Xm),
                                  label: Xm ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, bm.jsx)(Yn, {
                                method: xm,
                                isCallback: Xm
                              }), Om && null !== Om.deprecation && (0, bm.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, bm.jsx)("strong", {
                                  children: "Deprecated"
                                }), Om.deprecation && (0, bm.jsxs)(bm.Fragment, {
                                  children: [": ", (0, bm.jsx)(FQ, {
                                    text: (gm = Om.deprecation, (0, qO.v)(gm, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, qO.k)("`\\w"), (mm => {
                                      let [xm] = mm;
                                      return mQ().has(xm) ? `\`${xm}\`` : xm
                                    })))
                                  })]
                                })]
                              }), nm.length > 0 && (0, bm.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, bm.jsx)(Oa, {
                                  blocks: nm
                                })
                              }), xm.params.length > 0 && (0, bm.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, bm.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, bm.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: xm.params.map((mm => (0, bm.jsxs)("div", {
                                    id: `${xm.name}-${nn(mm)}`,
                                    className: "DocsParam",
                                    children: [(0, bm.jsxs)("dt", {
                                      children: [(0, bm.jsx)("code", {
                                        className: "DocsParamName",
                                        children: mm.name
                                      }), (0, bm.jsx)(DQ, {
                                        type: mm.type
                                      })]
                                    }), mm.description && (0, bm.jsx)("dd", {
                                      children: (0, bm.jsx)(FQ, {
                                        text: mm.description
                                      })
                                    })]
                                  }, mm.name)))
                                })]
                              }), xm.returns && (xm.returns.type || xm.returns.description.length > 0) && (0, bm.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, bm.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, bm.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [xm.returns.type && (0, bm.jsx)(DQ, {
                                    type: xm.returns.type
                                  }), xm.returns.description.length > 0 && (0, bm.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, bm.jsx)(Oa, {
                                      blocks: xm.returns.description
                                    })
                                  })]
                                })]
                              }), (0, bm.jsx)(cn, {
                                pageId: Qm,
                                anchor: am
                              })]
                            });
                            var gm
                          }

                          function yn(mm) {
                            var xm;
                            return null !== mm.defaultValue && "undefined" !== mm.defaultValue ? mm.defaultValue : null !== (xm = mm.example) && void 0 !== xm ? xm : "value"
                          }

                          function en(mm) {
                            let {
                              setting: xm,
                              pageId: Qm,
                              anchor: am,
                              setterSnippet: Xm
                            } = mm;
                            const Om = null === xm.defaultValue ? null : vQ(xm.defaultValue);
                            return (0, bm.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, bm.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, bm.jsx)(xa, {
                                  level: 2,
                                  text: xm.name,
                                  anchor: am,
                                  className: "DocsCardTitle"
                                }), (0, bm.jsx)(tm, {
                                  text: Xm(xm.name, yn(xm)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, bm.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, bm.jsxs)("div", {
                                  children: [(0, bm.jsx)("dt", {
                                    children: "Type"
                                  }), (0, bm.jsx)("dd", {
                                    children: (0, bm.jsx)(DQ, {
                                      type: xm.type
                                    })
                                  })]
                                }), null !== xm.defaultValue && (0, bm.jsxs)("div", {
                                  children: [(0, bm.jsx)("dt", {
                                    children: "Default"
                                  }), (0, bm.jsx)("dd", {
                                    children: (0, bm.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Om && (0, bm.jsx)(cQ, {
                                        colour: Om
                                      }), xm.defaultValue]
                                    })
                                  })]
                                }), null !== xm.example && (0, bm.jsxs)("div", {
                                  children: [(0, bm.jsx)("dt", {
                                    children: "Example"
                                  }), (0, bm.jsx)("dd", {
                                    children: (0, bm.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: xm.example
                                    })
                                  })]
                                })]
                              }), xm.description.length > 0 && (0, bm.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, bm.jsx)(Oa, {
                                  blocks: xm.description
                                })
                              }), (0, bm.jsx)(cn, {
                                pageId: Qm,
                                anchor: am
                              })]
                            })
                          }

                          function Fn(mm) {
                            let {
                              section: xm
                            } = mm;
                            return (0, bm.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, bm.jsx)(xa, {
                                level: 2,
                                text: xm.heading.text,
                                anchor: xm.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, bm.jsx)("div", {
                                className: "DocsProse",
                                children: (0, bm.jsx)(Oa, {
                                  blocks: xm.blocks
                                })
                              })]
                            })
                          }

                          function bn(mm) {
                            let {
                              section: xm
                            } = mm;
                            return (0, bm.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, bm.jsx)(xa, {
                                level: xm.heading.level,
                                text: xm.heading.text,
                                anchor: xm.heading.anchor
                              }), (0, bm.jsx)(Oa, {
                                blocks: xm.blocks
                              })]
                            })
                          }
                          var Vn = Qm(2411);

                          function Dn(mm) {
                            let {
                              action: xm,
                              detail: Qm
                            } = mm;
                            return (0, bm.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [xm, (0, bm.jsx)("span", {
                                className: "DocsActionDetail",
                                children: Qm
                              })]
                            })
                          }

                          function un(mm) {
                            let {
                              label: xm,
                              fileName: Qm,
                              detail: am,
                              blob: Xm
                            } = mm;
                            return (0, bm.jsx)(Dn, {
                              action: (0, bm.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, Vn.e)(Xm(), Qm)
                                },
                                "aria-label": `Download ${Qm}`,
                                children: [(0, bm.jsx)(Dm, {
                                  name: "layers"
                                }), (0, bm.jsx)("span", {
                                  children: xm
                                })]
                              }),
                              detail: (0, bm.jsxs)(bm.Fragment, {
                                children: [(0, bm.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: Qm
                                }), am && (0, bm.jsx)("span", {
                                  children: am
                                })]
                              })
                            })
                          }

                          function Pn(mm) {
                            let {
                              title: xm,
                              downloads: Qm
                            } = mm;
                            return (0, bm.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, bm.jsx)(xa, {
                                level: 2,
                                text: xm,
                                anchor: (0, fm.r)(xm)
                              }), Qm.map((mm => (0, bm.jsx)(un, {
                                label: mm.name,
                                fileName: mm.fileName,
                                detail: mm.detail,
                                blob: mm.blob
                              }, mm.fileName)))]
                            })
                          }

                          function tn() {
                            const [mm, xm] = (0, am.useState)(null), [Xm, Om] = (0, am.useState)(!1);
                            return (0, am.useEffect)((() => {
                              let mm = !1;
                              return Qm.e(174).then((() => Qm(43437))).then((Qm => {
                                const am = Qm.getShaderKitDownloads();
                                mm || xm(am)
                              })).catch((xm => {
                                console.error("Could not load the shader pack downloads", xm), mm || Om(!0)
                              })), () => {
                                mm = !0
                              }
                            }), []), Xm ? (0, bm.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : mm ? (0, bm.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, bm.jsx)(Pn, {
                                title: "Packs",
                                downloads: mm.packs
                              }), (0, bm.jsx)(Pn, {
                                title: "Presets",
                                downloads: mm.presets
                              }), (0, bm.jsx)(Pn, {
                                title: "API files",
                                downloads: mm.apiFiles
                              })]
                            }) : (0, bm.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var Jn = Qm(7966);

                          function An() {
                            return (0, bm.jsx)(Dn, {
                              action: (0, bm.jsxs)(nm.d, {
                                className: "DocsActionButton",
                                to: Jn.f,
                                children: [(0, bm.jsx)(Dm, {
                                  name: "sparkle"
                                }), (0, bm.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function Zn() {
                            const mm = Wm(),
                              xm = (0, vX.d)(),
                              [Qm, Xm] = (0, am.useState)(JX),
                              nm = (0, am.useMemo)((() => mm.map((mm => mm.name))), [mm]),
                              {
                                filter: gm,
                                setFilter: Ym,
                                targetName: cm
                              } = tX(nm, jm),
                              Km = gm.trim().toLowerCase(),
                              ym = (0, am.useMemo)((() => Km ? mm.filter((mm => [mm.name, mm.file, mm.blocks].some((mm => mm.toLowerCase().includes(Km))))) : mm), [mm, Km]);
                            return (0, bm.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, bm.jsx)(un, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([Bm], {
                                  type: "text/markdown"
                                })
                              }), (0, bm.jsx)(Ka, {
                                className: "DocsFilterBar",
                                value: gm,
                                placeholder: `Search ${mm.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: mm => {
                                  Ym(mm), Xm(JX)
                                },
                                count: Km ? {
                                  visible: ym.length,
                                  total: mm.length
                                } : null
                              }), (0, bm.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: ym.slice(0, Qm).map((mm => {
                                  var Qm;
                                  const am = null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.getBlockTextureUrl(mm.file)) && void 0 !== Qm ? Qm : null;
                                  return (0, bm.jsxs)("div", {
                                    id: jm(mm.name),
                                    className: Om()("DocsCatalogueTile", {
                                      Linked: mm.name === cm
                                    }),
                                    children: [(0, bm.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: am && (0, bm.jsx)(ZX, {
                                        src: am
                                      })
                                    }), (0, bm.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: mm.name,
                                      children: [(0, bm.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: pm
                                      }), mm.name.slice(pm.length)]
                                    }), (0, bm.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [mm.file, mm.frames && ` (${mm.frames})`]
                                    }), mm.blocks && (0, bm.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: mm.blocks
                                    }), (0, bm.jsx)(tm, {
                                      text: mm.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, mm.name)
                                }))
                              }), ym.length > Qm && (0, bm.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Xm(ym.length)
                                },
                                children: ["Show all ", ym.length]
                              }), 0 === ym.length && (0, bm.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function kn(mm) {
                            let {
                              section: xm,
                              query: Qm
                            } = mm;
                            const {
                              intro: am
                            } = Xx(xm);
                            return (0, bm.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, bm.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, bm.jsx)(xa, {
                                  level: xm.heading.level,
                                  text: xm.heading.text,
                                  anchor: xm.heading.anchor
                                }), (!Qm || Ox("", am, Qm)) && (0, bm.jsx)(Oa, {
                                  blocks: am
                                })]
                              }), nx(xm, Qm).map((mm => (0, bm.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, bm.jsx)(xa, {
                                  level: 3,
                                  text: mm.heading.text,
                                  anchor: mm.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, bm.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, bm.jsx)(Oa, {
                                    blocks: mm.blocks
                                  })
                                })]
                              }, mm.heading.anchor)))]
                            })
                          }
                          const Sn = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function Tn(mm) {
                            var xm, Qm;
                            return null !== (xm = null === (Qm = mm.cardKind) || void 0 === Qm ? void 0 : Qm.many) && void 0 !== xm ? xm : Sn[mm.layout]
                          }

                          function rn(mm, xm, Qm) {
                            return "wgsl" !== mm.layout ? xm.length : xm.reduce(((mm, xm) => mm + nx(xm, Qm).length), 0)
                          }

                          function dn(mm) {
                            let {
                              page: xm,
                              section: Qm,
                              query: am
                            } = mm;
                            if ("wgsl" === xm.layout) return (0, bm.jsx)(kn, {
                              section: Qm,
                              query: am
                            });
                            if ("methods" === xm.layout || "callbacks" === xm.layout) return (0, bm.jsx)(Kn, {
                              method: ba(Qm),
                              pageId: xm.id,
                              anchor: Qm.heading.anchor,
                              isCallback: "callbacks" === xm.layout
                            });
                            if ("settings" === xm.layout) {
                              const mm = function(mm) {
                                const xm = {
                                  name: mm.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const am of mm.blocks) {
                                  var Qm;
                                  if (Fa(am)) continue;
                                  const mm = "paragraph" === am.kind ? am.text.match(Va) : null;
                                  if (!mm) {
                                    xm.description.push(am);
                                    continue
                                  }
                                  const Xm = null !== (Qm = ea(mm[2])) && void 0 !== Qm ? Qm : mm[2];
                                  "Type" === mm[1] ? xm.type = Xm : "Default" === mm[1] ? xm.defaultValue = Xm : "" !== Xm && (xm.example = Xm)
                                }
                                return xm.type ? xm : null
                              }(Qm);
                              if (mm) return (0, bm.jsx)(en, {
                                setting: mm,
                                pageId: xm.id,
                                anchor: Qm.heading.anchor,
                                setterSnippet: xm.setterSnippet
                              })
                            }
                            return "snippets" === xm.layout ? (0, bm.jsx)(Fn, {
                              section: Qm
                            }) : "changelog" === xm.layout ? (0, bm.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, bm.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, bm.jsx)(xa, {
                                  level: 2,
                                  text: Qm.heading.text,
                                  anchor: Qm.heading.anchor
                                })
                              }), (0, bm.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, bm.jsx)(Oa, {
                                  blocks: Da(Qm.blocks)
                                })
                              })]
                            }) : xm.gallery ? (0, bm.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, bm.jsx)(xa, {
                                level: Qm.heading.level,
                                text: Qm.heading.text,
                                anchor: Qm.heading.anchor
                              }), (0, bm.jsx)(DX, {
                                kind: xm.gallery,
                                content: rx(xm),
                                blocks: Qm.blocks
                              })]
                            }) : (0, bm.jsx)(bn, {
                              section: Qm
                            })
                          }

                          function sn(mm) {
                            var xm, Qm, Xm;
                            let {
                              page: Om,
                              onTocChange: nm
                            } = mm;
                            const gm = rx(Om),
                              [Ym, cm] = (0, am.useState)(""),
                              Km = "article" !== Om.layout,
                              ym = Ya(Om.gallery) ? Om.gallery : null,
                              em = null !== ym,
                              Fm = Ym.trim().toLowerCase(),
                              Vm = (0, am.useRef)(null),
                              Dm = (0, am.useCallback)((mm => {
                                var xm;
                                null === (xm = Vm.current) || void 0 === xm || xm.preview(mm)
                              }), []),
                              um = (0, am.useMemo)((() => {
                                if (!Om.hasParticlePlayground) return [];
                                const mm = Ja(gm.intro).find((mm => "names" === mm.kind && !mm.names.some((mm => null !== sa(mm.name)))));
                                return "names" === (null === mm || void 0 === mm ? void 0 : mm.kind) ? mm.names.map((mm => mm.name)) : []
                              }), [Om, gm]),
                              Pm = (0, am.useMemo)((() => {
                                if (!Om.hasTextPlayground) return [];
                                const mm = gm.sections.flatMap((mm => mm.blocks.flatMap((mm => {
                                  var xm;
                                  return (null !== (xm = ta(mm)) && void 0 !== xm ? xm : []).flatMap((mm => sQ(mm.name) ? [mm.name] : []))
                                }))));
                                return [...new Set(mm)]
                              }), [Om, gm]),
                              tm = (0, am.useMemo)((() => Fm ? gm.sections.filter((mm => Ox(mm.heading.text, mm.blocks, Fm))) : gm.sections), [gm, Fm]),
                              Jm = (0, am.useMemo)((() => function(mm, xm) {
                                let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return mm.hasTextureCatalogue ? [] : "wgsl" === mm.layout ? xm.flatMap((mm => {
                                  const xm = nx(mm, Qm).map((mm => ({
                                    anchor: mm.heading.anchor,
                                    text: mm.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: mm.heading.anchor,
                                    text: mm.heading.text,
                                    level: 2
                                  }, ...xm]
                                })) : "article" !== mm.layout ? xm.map((mm => ({
                                  anchor: mm.heading.anchor,
                                  text: mm.heading.text,
                                  level: 2
                                }))) : xm.flatMap((mm => {
                                  const xm = mm.blocks.flatMap((mm => "heading" === mm.kind && 3 === mm.level ? [{
                                    anchor: mm.anchor,
                                    text: mm.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: mm.heading.anchor,
                                    text: mm.heading.text,
                                    level: 2
                                  }, ...xm]
                                }))
                              }(Om, tm, Fm)), [Om, tm, Fm]),
                              Am = rn(Om, gm.sections, ""),
                              Zm = null !== (xm = Om.childPageIds) && void 0 !== xm ? xm : Om.cardPageIds;
                            return (0, am.useEffect)((() => {
                              nm(Jm)
                            }), [Jm, nm]), (0, bm.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, bm.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, bm.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [gm.title || Om.title, Om.badge && (0, bm.jsx)(AQ, {
                                    label: Om.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, bm.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (Qm = null === (Xm = Om.badge) || void 0 === Xm ? void 0 : Xm.note) && void 0 !== Qm ? Qm : Om.summary
                                }), (0, bm.jsx)(MX, {
                                  page: Om
                                }), Km && (0, bm.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, bm.jsxs)("span", {
                                    children: [(0, bm.jsx)("strong", {
                                      children: Am
                                    }), " ", Tn(Om)]
                                  })
                                })]
                              }), "" === Om.slug && (0, bm.jsx)(PX, {}), ym && (0, bm.jsx)(kX, {
                                kind: ym
                              }, ym), Om.hasParticlePlayground && (0, bm.jsx)(QO, {
                                ref: Vm,
                                textures: um
                              }), !em && gm.intro.length > 0 && (0, bm.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Om.gallery ? (0, bm.jsx)(cX.Provider, {
                                  value: Om.hasParticlePlayground ? Dm : null,
                                  children: (0, bm.jsx)(DX, {
                                    kind: Om.gallery,
                                    content: gm,
                                    blocks: gm.intro
                                  })
                                }) : (0, bm.jsx)(Oa, {
                                  blocks: Da(gm.intro)
                                })
                              }), Om.hasShaderPackBrowse && (0, bm.jsx)(An, {}), Om.hasTextPlayground && (0, bm.jsx)(PO, {
                                fontAwesomeIcons: Pm
                              }), Om.hasVoicePlayground && (0, bm.jsx)(jO, {}), Zm && (0, bm.jsx)(PX, {
                                cards: Zm.map((mm => ({
                                  pageId: mm
                                }))),
                                label: Om.title
                              }), Om.hasTextureCatalogue && (0, bm.jsx)(Zn, {}), Om.hasShaderDownloads && (0, bm.jsx)(tn, {}), Km && (0, bm.jsx)(Ka, {
                                className: "DocsFilterBar",
                                value: Ym,
                                placeholder: `Filter ${Am} ${Tn(Om)}\u2026`,
                                label: `Filter ${Tn(Om)}`,
                                onChange: cm,
                                count: Fm ? {
                                  visible: rn(Om, tm, Fm),
                                  total: Am
                                } : null
                              }), !em && !Om.hasTextureCatalogue && (0, bm.jsxs)("div", {
                                className: `DocsSections Layout-${Om.layout}`,
                                children: [tm.map((mm => (0, bm.jsx)(dn, {
                                  page: Om,
                                  section: mm,
                                  query: Fm
                                }, mm.heading.anchor))), Fm && 0 === tm.length && (0, bm.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", Tn(Om), " match \u201c", Ym, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const Gn = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function fn(mm) {
                            let {
                              entry: xm,
                              isActive: Qm,
                              onNavigate: am,
                              label: Xm,
                              children: nm
                            } = mm;
                            return (0, bm.jsx)("a", {
                              href: `#${xm.anchor}`,
                              "aria-label": Xm,
                              className: Om()(`Level${xm.level}`, {
                                Active: Qm
                              }),
                              "aria-current": Qm ? "location" : void 0,
                              onClick: mm => {
                                mm.preventDefault(), am(xm.anchor)
                              },
                              children: nm
                            })
                          }

                          function hn(mm) {
                            let {
                              toc: xm,
                              activeAnchor: Qm,
                              onNavigate: Xm
                            } = mm;
                            const nm = Math.max(0, xm.findIndex((mm => mm.anchor === Qm))),
                              gm = (0, am.useRef)(null),
                              Ym = (0, am.useRef)(!1);
                            (0, am.useEffect)((() => {
                              var mm, Qm;
                              const am = null === (mm = gm.current) || void 0 === mm ? void 0 : mm.closest(".DocsToc"),
                                Xm = null === (Qm = gm.current) || void 0 === Qm ? void 0 : Qm.querySelector(".DocsTimelineNotch.Active");
                              if (!am || !Xm) return;
                              let Om = 0;
                              if (nm === xm.length - 1) Om = am.scrollHeight;
                              else if (nm > 0) {
                                const mm = am.getBoundingClientRect(),
                                  xm = Xm.getBoundingClientRect();
                                Om = am.scrollTop + xm.top + xm.height / 2 - (mm.top + am.clientHeight / 2)
                              }
                              am.scrollTo({
                                top: Om,
                                behavior: Ym.current ? "smooth" : "auto"
                              }), Ym.current = !0
                            }), [nm, xm.length]);
                            const cm = [];
                            return xm.forEach(((mm, xm) => {
                              var Qm, am, Xm;
                              const Om = function(mm) {
                                  const xm = mm.trim().match(Gn);
                                  return xm ? {
                                    day: xm[1],
                                    month: `${xm[2]} ${xm[3]}`
                                  } : null
                                }(mm.text),
                                nm = null !== (Qm = null === Om || void 0 === Om ? void 0 : Om.month) && void 0 !== Qm ? Qm : null;
                              null !== nm && (null === (am = cm.at(-1)) || void 0 === am ? void 0 : am.month) === nm || cm.push({
                                month: nm,
                                entries: []
                              }), cm.at(-1).entries.push({
                                entry: mm,
                                day: null !== (Xm = null === Om || void 0 === Om ? void 0 : Om.day) && void 0 !== Xm ? Xm : null,
                                index: xm
                              })
                            })), (0, bm.jsx)("ol", {
                              ref: gm,
                              className: "DocsTimeline",
                              children: cm.map((mm => {
                                let {
                                  month: xm,
                                  entries: Qm
                                } = mm;
                                return (0, bm.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [xm && (0, bm.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: xm
                                  }), (0, bm.jsx)("ol", {
                                    children: Qm.map((mm => {
                                      let {
                                        entry: xm,
                                        day: Qm,
                                        index: am
                                      } = mm;
                                      return (0, bm.jsx)("li", {
                                        className: Om()("DocsTimelineNotch", {
                                          Passed: am < nm,
                                          Active: am === nm
                                        }),
                                        children: (0, bm.jsx)(fn, {
                                          entry: xm,
                                          isActive: am === nm,
                                          onNavigate: Xm,
                                          label: xm.text,
                                          children: (0, bm.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Qm && void 0 !== Qm ? Qm : xm.text
                                          })
                                        })
                                      }, xm.anchor)
                                    }))
                                  })]
                                }, Qm[0].entry.anchor)
                              }))
                            })
                          }

                          function Un(mm) {
                            let {
                              isChangelog: xm,
                              toc: Qm,
                              activeAnchor: am,
                              onNavigate: Xm
                            } = mm;
                            return 0 === Qm.length ? null : (0, bm.jsxs)(bm.Fragment, {
                              children: [(0, bm.jsx)("div", {
                                className: "DocsTocTitle",
                                children: xm ? "Updates" : "On this page"
                              }), xm ? (0, bm.jsx)(hn, {
                                toc: Qm,
                                activeAnchor: am,
                                onNavigate: Xm
                              }) : (0, bm.jsx)("ul", {
                                children: Qm.map((mm => (0, bm.jsx)("li", {
                                  children: (0, bm.jsx)(fn, {
                                    entry: mm,
                                    isActive: mm.anchor === am,
                                    onNavigate: Xm,
                                    children: mm.text.replace(/`/g, "")
                                  })
                                }, mm.anchor)))
                              })]
                            })
                          }
                          const Nn = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            wn = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            In = 20,
                            En = 10,
                            Bn = 40,
                            pn = 120,
                            Mn = new Map;

                          function Wn(mm) {
                            if (mm.hasTextureCatalogue) return Wm().map((xm => ({
                              page: mm,
                              anchor: jm(xm.name),
                              title: xm.name,
                              kind: "Texture",
                              text: xm.blocks,
                              listedUnder: mm.title
                            })));
                            const xm = mm.gallery;
                            if (!xm) return [];
                            if (Ya(xm)) return function(mm) {
                              return ca(mm).entries.map((mm => mm.name))
                            }(xm).map((Qm => ({
                              page: mm,
                              anchor: Za(xm, Qm),
                              title: Qm,
                              kind: wn[xm],
                              text: "",
                              listedUnder: mm.title
                            })));
                            const Qm = rx(mm);
                            return (0, fm.u)(Qm).flatMap((am => {
                              const Xm = am.heading ? `${mm.title} \u203a ${am.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : mm.title;
                              return oa(xm, Qm, am.blocks).flatMap((Qm => "names" !== Qm.kind ? [] : Qm.names.map((am => {
                                const Om = Qm.isSongs ? "Song" : wn[xm];
                                return {
                                  page: mm,
                                  anchor: am.anchor,
                                  title: am.name,
                                  kind: Om,
                                  text: "",
                                  listedUnder: Xm
                                }
                              }))))
                            }))
                          }

                          function jn(mm) {
                            return mm.filter((mm => "paragraph" === mm.kind)).map(fm.j).join(" ").replace(/[`*]/g, "")
                          }

                          function qn(mm) {
                            return rx(mm).sections.flatMap((xm => Xx(xm).cards.map((xm => {
                              var Qm, am;
                              return {
                                page: mm,
                                anchor: xm.heading.anchor,
                                title: xm.heading.text,
                                kind: null !== (Qm = null === (am = mm.cardKind) || void 0 === am ? void 0 : am.one) && void 0 !== Qm ? Qm : "Section",
                                text: jn(xm.blocks)
                              }
                            }))))
                          }

                          function zn(mm, xm, Qm) {
                            const am = mm.title.toLowerCase();
                            let Xm = 0;
                            if (am === xm) Xm = 100;
                            else if (am.startsWith(xm)) Xm = 80;
                            else if (am.includes(xm)) Xm = 60;
                            else if (Qm.every((mm => am.includes(mm)))) Xm = 45;
                            else {
                              if (!mm.text.toLowerCase().includes(xm)) return 0;
                              Xm = 20
                            }
                            return Xm - Math.min(am.length / 10, 9) + ("Page" === mm.kind ? 8 : "Method" === mm.kind ? 3 : 0) - (mm.listedUnder ? In : 0)
                          }

                          function Ln(mm, xm) {
                            const Qm = mm.toLowerCase().indexOf(xm),
                              am = Math.max(0, Qm - pn / 3);
                            return `${am>0?"\u2026":""}${mm.slice(am,am+pn)}${am+pn<mm.length?"\u2026":""}`
                          }

                          function Cn(mm) {
                            let {
                              text: xm,
                              query: Qm
                            } = mm;
                            const am = Qm ? xm.toLowerCase().indexOf(Qm) : -1;
                            return -1 === am ? (0, bm.jsx)(bm.Fragment, {
                              children: xm
                            }) : (0, bm.jsxs)(bm.Fragment, {
                              children: [xm.slice(0, am), (0, bm.jsx)("mark", {
                                children: xm.slice(am, am + Qm.length)
                              }), xm.slice(am + Qm.length)]
                            })
                          }

                          function Rn(mm) {
                            let {
                              basePath: xm,
                              section: Qm,
                              onClose: Xm
                            } = mm;
                            const nm = (0, gm.w)(),
                              [Ym, cm] = (0, am.useState)(""),
                              [Km, ym] = (0, am.useState)(0),
                              em = (0, am.useRef)(null),
                              Fm = (0, am.useRef)(null),
                              Vm = Ym.trim().toLowerCase(),
                              um = (0, am.useMemo)((() => {
                                const mm = function(mm) {
                                  let xm = Mn.get(mm);
                                  xm || (xm = kx.filter((xm => xm.section === mm)).flatMap((mm => {
                                    const xm = rx(mm),
                                      Qm = {
                                        page: mm,
                                        anchor: "",
                                        title: mm.title,
                                        kind: "Page",
                                        text: mm.summary
                                      };
                                    if (mm.hasTextureCatalogue) return [Qm, ...Wn(mm)];
                                    if ("wgsl" === mm.layout) return [Qm, ...xm.sections.map((xm => ({
                                      page: mm,
                                      anchor: xm.heading.anchor,
                                      title: xm.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...qn(mm)];
                                    const am = xm.sections.flatMap((xm => {
                                      const Qm = {
                                          page: mm,
                                          anchor: xm.heading.anchor,
                                          title: xm.heading.text.replace(/`/g, ""),
                                          kind: Nn[mm.layout],
                                          text: jn(xm.blocks)
                                        },
                                        am = xm.blocks.flatMap((xm => "article" === mm.layout && "heading" === xm.kind && 3 === xm.level ? [{
                                          page: mm,
                                          anchor: xm.anchor,
                                          title: xm.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: Qm.title
                                        }] : []));
                                      return [Qm, ...am]
                                    }));
                                    return [Qm, ...am, ...Wn(mm)]
                                  })), Mn.set(mm, xm));
                                  return xm
                                }(Qm);
                                if (!Vm) return mm.filter((mm => "Page" === mm.kind));
                                const xm = Vm.split(/\s+/);
                                let am = 0;
                                return mm.map((mm => ({
                                  entry: mm,
                                  score: zn(mm, Vm, xm)
                                }))).filter((mm => mm.score > 0)).sort(((mm, xm) => xm.score - mm.score)).filter((mm => !mm.entry.listedUnder || (am++, am <= En))).slice(0, Bn).map((mm => mm.entry))
                              }), [Vm, Qm]);
                            (0, am.useEffect)((() => {
                              ym(0)
                            }), [Vm]), (0, am.useEffect)((() => {
                              const mm = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === mm || void 0 === mm || mm.focus()
                              }
                            }), []), (0, am.useEffect)((() => {
                              var mm, xm;
                              null === (mm = em.current) || void 0 === mm || null === (xm = mm.querySelector(".Active")) || void 0 === xm || xm.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Km]);
                            const Pm = mm => {
                              nm(fx(xm, mm.page, mm.anchor)), Xm()
                            };
                            return (0, bm.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: mm => {
                                mm.target === mm.currentTarget && Xm()
                              },
                              children: (0, bm.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: mm => {
                                  mm.target !== Fm.current && mm.preventDefault()
                                },
                                onKeyDown: mm => {
                                  if ("Escape" === mm.key) Xm();
                                  else if ("Tab" === mm.key) {
                                    var xm;
                                    mm.preventDefault(), null === (xm = Fm.current) || void 0 === xm || xm.focus()
                                  }
                                },
                                children: [(0, bm.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, bm.jsx)(Dm, {
                                    name: "magnifying-glass"
                                  }), (0, bm.jsx)("input", {
                                    ref: Fm,
                                    autoFocus: !0,
                                    value: Ym,
                                    placeholder: EX[Qm].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": um.length > 0 ? `DocsSearchResult-${Km}` : void 0,
                                    onChange: mm => {
                                      cm(mm.target.value)
                                    },
                                    onKeyDown: mm => {
                                      if ((0, YO.e)(mm.nativeEvent)) mm.stopPropagation();
                                      else if ("ArrowDown" === mm.key || "ArrowUp" === mm.key) {
                                        mm.preventDefault();
                                        const xm = "ArrowDown" === mm.key ? 1 : -1;
                                        ym((Km + xm + um.length) % Math.max(um.length, 1))
                                      } else "Enter" === mm.key && um[Km] && Pm(um[Km])
                                    }
                                  }), (0, bm.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, bm.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: em,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Vm && (0, bm.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), um.map(((mm, xm) => {
                                    var Qm;
                                    return (0, bm.jsxs)("li", {
                                      id: `DocsSearchResult-${xm}`,
                                      role: "option",
                                      "aria-selected": xm === Km,
                                      className: Om()("DocsSearchResult", {
                                        Active: xm === Km
                                      }),
                                      onMouseMove: () => {
                                        ym(xm)
                                      },
                                      onClick: () => {
                                        Pm(mm)
                                      },
                                      children: [(0, bm.jsx)(Dm, {
                                        name: mm.page.icon
                                      }), (0, bm.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, bm.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, bm.jsx)(Cn, {
                                            text: mm.title,
                                            query: Vm
                                          }), "Page" === mm.kind && mm.page.badge && (0, bm.jsx)(AQ, {
                                            label: mm.page.badge.label
                                          })]
                                        }), mm.text && (0, bm.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, bm.jsx)(Cn, {
                                            text: Ln(mm.text, Vm),
                                            query: Vm
                                          })
                                        })]
                                      }), (0, bm.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === mm.kind ? "Page" : null !== (Qm = mm.listedUnder) && void 0 !== Qm ? Qm : `${mm.kind} \xb7 ${mm.page.title}`
                                      })]
                                    }, `${mm.page.id}#${mm.anchor}`)
                                  })), Vm && 0 === um.length && (0, bm.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Ym, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Hn(mm, xm) {
                            if (xm < 10) return `${mm.toFixed(1)}s`;
                            const Qm = Math.floor(mm);
                            return `${Math.floor(Qm/60)}:${String(Qm%60).padStart(2,"0")}`
                          }

                          function mg() {
                            const mm = QX((mm => mm.track)),
                              xm = QX((mm => mm.volume)),
                              [Qm, Xm] = (0, am.useState)(0),
                              nm = (0, am.useRef)(ja);
                            if ((0, am.useEffect)((() => {
                                if (!mm) return;
                                if (Xm(nX()), "playing" !== mm.status) return;
                                let xm = 0;
                                const Qm = () => {
                                  Xm(nX()), xm = requestAnimationFrame(Qm)
                                };
                                return xm = requestAnimationFrame(Qm), () => {
                                  cancelAnimationFrame(xm)
                                }
                              }), [mm]), !mm) return null;
                            const gm = "paused" !== mm.status,
                              Ym = Math.min(Qm, mm.duration);
                            return (0, bm.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, bm.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, bm.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": gm ? `Pause ${mm.name}` : `Play ${mm.name}`,
                                  onClick: OX,
                                  children: (0, bm.jsx)(Dm, {
                                    name: gm ? "pause" : "play"
                                  })
                                }), (0, bm.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, bm.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, bm.jsx)("code", {
                                      children: mm.name
                                    }), (0, bm.jsx)("span", {
                                      children: mm.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, bm.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, bm.jsx)("span", {
                                      children: Hn(Ym, mm.duration)
                                    }), (0, bm.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: mm.duration || 1,
                                      step: .01,
                                      value: Ym,
                                      disabled: 0 === mm.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Hn(Ym,mm.duration)} of ${Hn(mm.duration,mm.duration)}`,
                                      onChange: mm => {
                                        const xm = Number(mm.target.value);
                                        ! function(mm) {
                                          var xm;
                                          Ra = mm, null === (xm = La) || void 0 === xm || xm.seek(mm)
                                        }(xm), Xm(xm)
                                      }
                                    }), (0, bm.jsx)("span", {
                                      children: mm.duration > 0 ? Hn(mm.duration, mm.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, bm.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, bm.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === xm ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === xm ? gX(nm.current) : (nm.current = xm, gX(0))
                                    },
                                    children: (0, bm.jsx)(Dm, {
                                      name: "volume",
                                      className: Om()({
                                        Muted: 0 === xm
                                      })
                                    })
                                  }), (0, bm.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: xm,
                                    "aria-label": "Volume",
                                    onChange: mm => {
                                      gX(Number(mm.target.value))
                                    }
                                  })]
                                }), (0, bm.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var xm;
                                    null === (xm = document.querySelector(`[data-docs-track="${CSS.escape(qa(mm.name,mm.isSong))}"]`)) || void 0 === xm || xm.focus(), YX()
                                  },
                                  children: (0, bm.jsx)(Dm, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var xg = Qm(32);
                          const Qg = "docsTheme",
                            ag = window.matchMedia("(prefers-color-scheme: light)");

                          function Xg(mm) {
                            let {
                              theme: xm,
                              onChange: Qm
                            } = mm;
                            const am = "dark" === xm ? "light" : "dark";
                            return (0, bm.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${am} theme`,
                              title: `Switch to ${am} theme`,
                              onClick: () => {
                                Qm(am)
                              },
                              children: (0, bm.jsx)(Dm, {
                                name: "dark" === xm ? "moon" : "sun"
                              })
                            })
                          }
                          const Og = "https://github.com/Bloxdy/code-api",
                            ng = "https://discord.gg/playbloxd",
                            gg = 180,
                            Yg = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function vg(mm) {
                            let {
                              basePath: xm,
                              activePage: Qm,
                              embedded: am,
                              onNavigate: Xm
                            } = mm;
                            return (0, bm.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: BX(Qm.section, am).map((mm => (0, bm.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, bm.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: mm.title
                                }), mm.links.map((mm => {
                                  var am;
                                  let {
                                    pageId: gm,
                                    label: Ym
                                  } = mm;
                                  const cm = Sx(gm);
                                  return (0, bm.jsxs)(nm.d, {
                                    to: fx(xm, cm),
                                    className: Om()("DocsNavLink", {
                                      Active: cm.id === Qm.id
                                    }),
                                    "aria-current": cm.id === Qm.id ? "page" : void 0,
                                    onClick: Xm,
                                    children: [(0, bm.jsx)(Dm, {
                                      name: cm.icon
                                    }), (0, bm.jsxs)("span", {
                                      children: [null !== (am = null !== Ym && void 0 !== Ym ? Ym : cm.navTitle) && void 0 !== am ? am : cm.title, cm.badge && (0, bm.jsx)(AQ, {
                                        label: cm.badge.label
                                      })]
                                    })]
                                  }, cm.id)
                                }))]
                              }, mm.key)))
                            })
                          }

                          function cg(mm) {
                            let {
                              basePath: xm,
                              page: Qm
                            } = mm;
                            const am = (Xm = Qm.section, ox.filter((mm => mm.section === Xm)).flatMap((mm => mm.pageIds)));
                            var Xm;
                            const Om = am.indexOf(Qm.id),
                              gm = Om > 0 ? Sx(am[Om - 1]) : null,
                              Ym = Om < am.length - 1 ? Sx(am[Om + 1]) : null;
                            return (0, bm.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [gm ? (0, bm.jsxs)(nm.d, {
                                className: "DocsPagerLink Previous",
                                to: fx(xm, gm),
                                children: [(0, bm.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, bm.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: gm.title
                                })]
                              }) : (0, bm.jsx)("span", {}), Ym && (0, bm.jsxs)(nm.d, {
                                className: "DocsPagerLink Next",
                                to: fx(xm, Ym),
                                children: [(0, bm.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, bm.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Ym.title
                                })]
                              })]
                            })
                          }

                          function Kg(mm) {
                            let {
                              basePath: xm,
                              embedded: Qm = !1
                            } = mm;
                            const {
                              pageSlug: Xm = "",
                              subPageSlug: cm
                            } = (0, gm.C)(), Km = (0, gm.s)(), ym = (0, gm.w)(), em = (Fm = cm ? `${Xm}/${cm}` : Xm, kx.find((mm => mm.slug === Fm)));
                            var Fm;
                            const [Vm, um] = function() {
                              const [mm, xm] = (0, am.useState)((() => {
                                const mm = xg.f.getItem(Qg);
                                return "dark" === mm || "light" === mm ? mm : null
                              })), [Qm, Xm] = (0, am.useState)(ag.matches ? "light" : "dark");
                              return (0, am.useEffect)((() => {
                                const mm = () => {
                                  Xm(ag.matches ? "light" : "dark")
                                };
                                return ag.addEventListener("change", mm), () => {
                                  ag.removeEventListener("change", mm)
                                }
                              }), []), [null !== mm && void 0 !== mm ? mm : Qm, mm => {
                                xg.f.setItem(Qg, mm), xm(mm)
                              }]
                            }(), [Pm, tm] = (0, am.useState)(null), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(!1), [om, Sm] = (0, am.useState)([]), Tm = function(mm, xm) {
                              const [Qm, Xm] = (0, am.useState)("");
                              return (0, am.useEffect)((() => {
                                if (!xm) return;
                                let Qm = 0;
                                const am = () => {
                                    var am, Om;
                                    Qm = 0;
                                    const nm = xm.getBoundingClientRect().top + gg;
                                    let gm = null !== (am = null === (Om = mm[0]) || void 0 === Om ? void 0 : Om.anchor) && void 0 !== am ? am : "";
                                    for (const xm of mm) {
                                      const mm = document.getElementById(xm.anchor);
                                      mm && mm.getBoundingClientRect().top <= nm && (gm = xm.anchor)
                                    }
                                    xm.scrollTop + xm.clientHeight >= xm.scrollHeight - 2 && xm.scrollTop > 0 && mm.length > 0 && (gm = mm[mm.length - 1].anchor), Xm(gm)
                                  },
                                  Om = () => {
                                    Qm || (Qm = requestAnimationFrame(am))
                                  };
                                return am(), xm.addEventListener("scroll", Om, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Qm), xm.removeEventListener("scroll", Om)
                                }
                              }), [mm, xm]), Qm
                            }(om, Pm), rm = "" === Xm && Km.hash ? function(mm) {
                              const xm = (0, fm.p)(mm);
                              if (dx(Sx("welcome"), xm)) return null;
                              const Qm = Object.hasOwn(Gx, xm) ? Gx[xm] : null;
                              if (Qm) return {
                                page: Sx(Qm.pageId),
                                anchor: Qm.anchor
                              };
                              const am = Sx("readme");
                              return dx(am, xm) ? {
                                page: am,
                                anchor: xm
                              } : sx(`#${xm}`)
                            }(Km.hash) : null;
                            (0, am.useEffect)((() => (Ym.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              Ym.e.set({
                                musicOnFromPage: !0
                              }), YX()
                            })), []), (0, am.useEffect)((() => {
                              const mm = mm => {
                                const xm = mm.target;
                                if (xm.closest(".DocsTextDialog")) return;
                                const Qm = xm.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(xm.tagName);
                                "k" === mm.key && (mm.metaKey || mm.ctrlKey) || "/" === mm.key && !Qm ? (mm.preventDefault(), km(!0)) : "Escape" === mm.key && Am(!1)
                              };
                              return window.addEventListener("keydown", mm), () => {
                                window.removeEventListener("keydown", mm)
                              }
                            }), []);
                            const dm = (0, am.useRef)(null);
                            (0, am.useLayoutEffect)((() => {
                              var mm, xm;
                              if (!Pm) return;
                              const Qm = dm.current === Km.pathname;
                              dm.current = Km.pathname;
                              const am = (0, fm.p)(Km.hash),
                                Xm = am ? document.getElementById(am) : null;
                              if (null === (mm = Pm.querySelector(".DocsTargeted")) || void 0 === mm || mm.classList.remove("DocsTargeted"), null === Xm || void 0 === Xm || null === (xm = Xm.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === xm || xm.classList.add("DocsTargeted"), Xm) {
                                var Om;
                                const mm = Xm.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Om = Xm.closest(".DocsChangelogEntry")) && void 0 !== Om ? Om : Xm).scrollIntoView({
                                  block: mm ? "center" : "start",
                                  behavior: Qm ? "smooth" : "auto"
                                })
                              } else Qm || Pm.scrollTo({
                                top: 0
                              })
                            }), [Pm, Km.pathname, Km.hash, Km.key]);
                            const sm = (0, am.useCallback)((() => {
                                Am(!1)
                              }), []),
                              Gm = (0, am.useCallback)((mm => {
                                ym({
                                  hash: mm
                                })
                              }), [ym]);
                            if (rm) return (0, bm.jsx)(gm.c, {
                              replace: !0,
                              to: fx(xm, rm.page, rm.anchor)
                            });
                            if (!em) return (0, bm.jsx)(gm.c, {
                              replace: !0,
                              to: xm
                            });
                            const hm = Qm ? "div" : "main",
                              Um = EX[em.section];
                            return (0, bm.jsx)(XQ.Provider, {
                              value: xm,
                              children: (0, bm.jsx)(nQ.Provider, {
                                value: Pm,
                                children: (0, bm.jsxs)("div", {
                                  ref: tm,
                                  className: Om()("DocsSite", {
                                    Embedded: Qm,
                                    NavOpen: Jm
                                  }),
                                  "data-theme": Vm,
                                  children: [(0, bm.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, bm.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": Jm ? "Close menu" : "Open menu",
                                      "aria-expanded": Jm,
                                      onClick: () => {
                                        Am(!Jm)
                                      },
                                      children: (0, bm.jsx)(Dm, {
                                        name: Jm ? "cross" : "menu"
                                      })
                                    }), (0, bm.jsxs)(nm.d, {
                                      to: fx(xm, Sx(Um.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, bm.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, bm.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, bm.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: Um.name
                                      })]
                                    }), (0, bm.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        km(!0)
                                      },
                                      children: [(0, bm.jsx)(Dm, {
                                        name: "magnifying-glass"
                                      }), (0, bm.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, bm.jsxs)("kbd", {
                                        children: [Yg ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, bm.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, bm.jsxs)("a", {
                                        href: ng,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, bm.jsx)(Dm, {
                                          name: "discord"
                                        }), (0, bm.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === em.section && (0, bm.jsxs)("a", {
                                        href: Og,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, bm.jsx)(Dm, {
                                          name: "external-link"
                                        }), (0, bm.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Qm && (0, bm.jsxs)(nm.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, bm.jsx)(Dm, {
                                          name: "play"
                                        }), (0, bm.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, bm.jsx)(Xg, {
                                        theme: Vm,
                                        onChange: um
                                      })]
                                    })]
                                  }), (0, bm.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, bm.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, bm.jsx)(vg, {
                                        basePath: xm,
                                        activePage: em,
                                        embedded: Qm,
                                        onNavigate: sm
                                      })
                                    }), (0, bm.jsx)("div", {
                                      className: "DocsNavScrim",
                                      "data-click-sound": "off",
                                      onClick: sm
                                    }), (0, bm.jsxs)(hm, {
                                      className: "DocsMain",
                                      children: [(0, bm.jsx)(OQ.Provider, {
                                        value: em.section,
                                        children: (0, bm.jsx)(sn, {
                                          page: em,
                                          onTocChange: Sm
                                        }, em.id)
                                      }), (0, bm.jsx)(cg, {
                                        basePath: xm,
                                        page: em
                                      })]
                                    }), (0, bm.jsx)("aside", {
                                      className: Om()("DocsToc", {
                                        Timeline: "changelog" === em.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, bm.jsx)(Un, {
                                        isChangelog: "changelog" === em.layout,
                                        toc: om,
                                        activeAnchor: Tm,
                                        onNavigate: Gm
                                      })
                                    })]
                                  }), (0, bm.jsx)(mg, {}), Zm && (0, bm.jsx)(Rn, {
                                    basePath: xm,
                                    section: em.section,
                                    onClose: () => {
                                      km(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 8555: (mm, xm, Qm) => {
                          Qm.d(xm, {
                            d: () => Om
                          });
                          var am = Qm(54);
                          let Xm = null;

                          function Om() {
                            const [mm, xm] = (0, am.useState)(null);
                            return (0, am.useEffect)((() => {
                              let mm = !1;
                              return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(39), Qm.e(180)]).then((() => Qm(43434))), Xm.then((Qm => {
                                mm || xm(Qm)
                              }), (mm => {
                                console.error("Could not load the default textures", mm), Xm = null
                              })), () => {
                                mm = !0
                              }
                            }), []), mm
                          }
                        }, 8594: (mm, xm, Qm) => {
                          Qm.d(xm, {
                            d: () => Km,
                            h: () => ym
                          });
                          var am = Qm(8598),
                            Xm = Qm(16);
                          const Om = .25,
                            nm = .85,
                            gm = .02,
                            Ym = .01;

                          function cm(mm, xm, Qm, am, Xm, Om, gm) {
                            const {
                              waveform: Ym,
                              pitchHz: cm,
                              attackMs: Km,
                              releaseMs: ym,
                              lowpassHz: em
                            } = Qm, Fm = Xm + am.durationMs / 1e3, bm = cm * 2 ** (am.semitones / 12), Vm = mm.createOscillator();
                            Vm.type = Ym, Vm.frequency.setValueAtTime(bm, Xm), Vm.frequency.exponentialRampToValueAtTime(bm * 2 ** (am.glideSemitones / 12), Fm);
                            const Dm = Xm + Math.min(Km, am.durationMs) / 1e3,
                              um = mm.createGain();
                            um.gain.setValueAtTime(0, Xm), um.gain.linearRampToValueAtTime(Om, Dm), um.gain.linearRampToValueAtTime(Om * nm, Math.max(Dm, Fm - ym / 1e3)), um.gain.linearRampToValueAtTime(0, Fm);
                            const Pm = [Vm];
                            if (null !== em) {
                              const xm = mm.createBiquadFilter();
                              xm.type = "lowpass", xm.frequency.value = em, Pm.push(xm)
                            }
                            Pm.push(um, xm);
                            for (let nm = 1; nm < Pm.length; nm++) Pm[nm - 1].connect(Pm[nm]);
                            return Vm.onended = () => {
                              for (const mm of Pm.slice(0, -1)) mm.disconnect();
                              gm()
                            }, Vm.start(Xm), Vm.stop(Fm), Vm
                          }

                          function Km(mm, xm, Qm, am, Xm, nm) {
                            if (0 === am.length) return nm(), () => {};
                            const Km = Om * Qm.volume * Xm,
                              ym = mm.createGain();
                            ym.connect(xm);
                            const em = mm.currentTime + gm,
                              Fm = new Set;
                            for (const Om of am) {
                              const xm = cm(mm, ym, Qm, Om, em + Om.atMs / 1e3, Km * Om.level, (() => {
                                Fm.delete(xm), 0 === Fm.size && (ym.disconnect(), nm())
                              }));
                              Fm.add(xm)
                            }
                            return () => {
                              const xm = mm.currentTime;
                              ym.gain.setTargetAtTime(0, xm, Ym);
                              for (const mm of Fm) try {
                                mm.stop(xm + 5 * Ym)
                              } catch {}
                            }
                          }

                          function ym(mm, xm) {
                            var Qm;
                            const Om = am.Howler.ctx,
                              nm = am.Howler.masterGain;
                            if (!Om || !nm || !Xm.e.get("soundOnFromAd")) return () => {};
                            const gm = am.Howler;
                            return null === (Qm = gm._autoResume) || void 0 === Qm || Qm.call(gm), Km(Om, nm, mm, xm, Xm.e.get("soundVolume"), (() => {
                              var mm;
                              null === (mm = gm._autoSuspend) || void 0 === mm || mm.call(gm)
                            }))
                          }
                        }, 8560: (mm, xm, Qm) => {
                          Qm.d(xm, {
                            c: () => gm,
                            d: () => Xm,
                            f: () => Ym,
                            i: () => nm,
                            l: () => Om
                          });
                          var am = Qm(2084);
                          const Xm = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Om = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            nm = `${am.m} lists every page of the Bloxd Code API docs.`;

                          function gm(mm, xm) {
                            return `${mm.url}${encodeURIComponent(xm.toWellFormed())}`
                          }

                          function Ym(mm) {
                            const xm = gm(Xm, mm);
                            return xm.length <= 3e4 ? {
                              url: xm,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Xm.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 8563: (mm, xm, Qm) => {
                          function am(mm) {
                            return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Xm(mm) {
                            return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
                          }
                          Qm.d(xm, {
                            e: () => Xm,
                            g: () => am
                          })
                        }, 8598: (mm, xm, Qm) => {
                          Qm.r(xm), Qm.d(xm, {
                            Howl: () => Xm.Howl,
                            Howler: () => Xm.Howler,
                            howlerOutput: () => Ym,
                            howlerResumed: () => km,
                            musicOutput: () => Jm,
                            readyAudioContext: () => Sm,
                            resumeHowler: () => Zm,
                            whenAudioOutput: () => Dm
                          });
                          var am, Xm = Qm(8603),
                            Om = Qm(1139),
                            nm = Qm(7856);
                          const gm = Xm.Howler,
                            Ym = gm;

                          function cm() {
                            var mm, xm;
                            if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
                            const Qm = navigator.audioSession;
                            let am;
                            "auto" === (null === Qm || void 0 === Qm ? void 0 : Qm.type) && (Qm.type = "ambient");
                            try {
                              am = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Xm = am.createGain();
                            Xm.gain.setValueAtTime(gm._muted ? 0 : null !== (mm = gm._volume) && void 0 !== mm ? mm : 1, am.currentTime), Xm.connect(am.destination), gm.ctx = am, gm.masterGain = Xm, null === (xm = gm._setup) || void 0 === xm || xm.call(gm)
                          }
                          gm._mobileUnloaded = !0;
                          const Km = gm.volume.bind(Xm.Howler);
                          gm.volume = function() {
                            return cm(), Km(...arguments)
                          };
                          const ym = gm.mute.bind(Xm.Howler);
                          gm.mute = mm => (cm(), ym(mm));
                          const em = Xm.Howl.prototype,
                            Fm = em.init;
                          em.init = function(mm) {
                            return cm(), Fm.call(this, mm)
                          };
                          let bm = [];
                          const Vm = gm._setup;

                          function Dm(mm) {
                            gm.ctx && gm.masterGain ? mm() : bm.push(mm)
                          }

                          function um() {
                            for (; gm._html5AudioPool.length < gm.html5PoolSize;) {
                              const mm = new Audio;
                              mm._unlocked = !0, gm._releaseHtml5Audio(mm)
                            }
                            for (const xm of gm._howls)
                              if (!xm._webAudio)
                                for (const Qm of xm._getSoundIds()) {
                                  var mm;
                                  const am = null === (mm = xm._soundById(Qm)) || void 0 === mm ? void 0 : mm._node;
                                  am && !am._unlocked && (am._unlocked = !0, am.load())
                                }
                          }
                          gm._setup = function() {
                            if (null === Vm || void 0 === Vm || Vm.call(this), gm.ctx && gm.masterGain && bm.length > 0) {
                              const xm = bm;
                              bm = [];
                              for (const Qm of xm) try {
                                Qm()
                              } catch (mm) {
                                console.error("Audio output waiter failed", mm)
                              }
                            }
                          }, (0, nm.h)() && (gm._unlockAudio = () => {
                            const mm = gm.ctx;
                            if (gm._audioUnlocked || !mm) return;
                            gm.autoUnlock = !1;
                            const xm = mm.createBuffer(1, 1, 22050);
                            gm._scratchBuffer = xm;
                            const Qm = new AbortController;
                            let am = "afterPaint";
                            const Xm = () => {
                                var am;
                                if (gm._audioUnlocked) return;
                                null === (am = gm._autoResume) || void 0 === am || am.call(gm);
                                const Xm = mm.createBufferSource();
                                Xm.buffer = xm, Xm.connect(mm.destination), Xm.start(0), mm.resume().catch((() => {})), Xm.onended = () => {
                                  Xm.disconnect(0), gm._audioUnlocked = !0, Qm.abort();
                                  for (const mm of gm._howls) mm._emit("unlock")
                                }
                              },
                              Ym = () => {
                                um(), Xm()
                              },
                              cm = xm => {
                                if (um(), "inTap" === am) {
                                  if ("running" === mm.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Xm()
                                } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
                                  am = "inTap", Xm()
                                })))
                              };
                            for (const Om of ["touchstart", "touchend"]) document.addEventListener(Om, Ym, {
                              capture: !0,
                              signal: Qm.signal
                            });
                            for (const Om of nm.b) document.addEventListener(Om, cm, {
                              capture: !0,
                              signal: Qm.signal
                            })
                          });
                          let Pm = 0;
                          const tm = null === (am = gm._autoSuspend) || void 0 === am ? void 0 : am.bind(Xm.Howler);

                          function Jm() {
                            Sm();
                            const {
                              ctx: mm,
                              masterGain: xm
                            } = gm;
                            return mm && xm ? {
                              ctx: mm,
                              destination: xm,
                              holdAwake: mm => {
                                var xm, Qm;
                                (Pm += mm ? 1 : -1, mm) ? null === (xm = gm._autoResume) || void 0 === xm || xm.call(gm): null === (Qm = gm._autoSuspend) || void 0 === Qm || Qm.call(gm)
                              },
                              sleep: () => {
                                var xm;
                                if (Pm > 0 || "suspending" === gm.state || "running" !== mm.state) return;
                                Am(), null === (xm = gm._autoSuspend) || void 0 === xm || xm.call(gm);
                                const Qm = gm._suspendTimer;
                                if (null === Qm || void 0 === Qm) return;
                                clearTimeout(Qm), gm._suspendTimer = null, gm.state = "suspending";
                                const am = () => {
                                  var mm, xm;
                                  (gm.state = "suspended", gm._resumeAfterSuspend) && (delete gm._resumeAfterSuspend, null === (mm = gm._autoResume) || void 0 === mm || mm.call(gm), null === (xm = gm._autoSuspend) || void 0 === xm || xm.call(gm))
                                };
                                mm.suspend().then(am, am)
                              },
                              wake: Zm
                            } : null
                          }

                          function Am() {
                            gm._suspendTimer && (clearTimeout(gm._suspendTimer), gm._suspendTimer = null)
                          }

                          function Zm() {
                            const mm = gm.ctx;
                            if (mm && "running" !== mm.state) {
                              if ("suspending" === gm.state) return gm._resumeAfterSuspend = !0, void mm.resume().catch((() => {}));
                              Am(), mm.resume().then(om, (() => {}))
                            }
                          }

                          function km() {
                            "suspending" !== gm.state ? om() : gm._resumeAfterSuspend = !0
                          }

                          function om() {
                            var mm;
                            gm.state = "running";
                            for (const xm of gm._howls) xm._emit("resume");
                            null === (mm = gm._autoSuspend) || void 0 === mm || mm.call(gm)
                          }

                          function Sm() {
                            var mm;
                            (gm.volume(), gm.ctx && gm.autoUnlock) && (null === (mm = gm._unlockAudio) || void 0 === mm || mm.call(gm))
                          }
                          tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
                            console.error("Button click sound failed to load", mm)
                          }))
                        }, 8532: (mm, xm, Qm) => {
                          Qm.d(xm, {
                            $: () => nm,
                            B: () => um,
                            Bb: () => Um,
                            Cc: () => Hm,
                            Db: () => cm,
                            F: () => fm,
                            Fc: () => xx,
                            Hb: () => Tm,
                            I: () => Yx,
                            Jc: () => Qx,
                            Kc: () => Em,
                            L: () => bm,
                            Lb: () => Sm,
                            N: () => Im,
                            Nb: () => Mm,
                            Nc: () => Bm,
                            P: () => gx,
                            Qb: () => Wm,
                            R: () => Dm,
                            Rc: () => nx,
                            Sb: () => jm,
                            Tc: () => Xm,
                            V: () => wm,
                            Vb: () => im,
                            Wc: () => cx,
                            Yb: () => qm,
                            Z: () => Nm,
                            ac: () => Ox,
                            b: () => om,
                            bb: () => gm,
                            bc: () => ax,
                            e: () => km,
                            eb: () => am,
                            fc: () => mx,
                            gb: () => Om,
                            gc: () => zm,
                            h: () => Am,
                            i: () => Zm,
                            ic: () => Rm,
                            jc: () => Lm,
                            kb: () => hm,
                            m: () => tm,
                            mb: () => Kx,
                            mc: () => rm,
                            n: () => Jm,
                            nb: () => em,
                            nc: () => dm,
                            o: () => Vm,
                            oc: () => lm,
                            rb: () => Fm,
                            rc: () => pm,
                            s: () => Gm,
                            t: () => sm,
                            ub: () => ym,
                            v: () => vx,
                            vc: () => Cm,
                            wb: () => Km,
                            x: () => Pm,
                            yb: () => Ym,
                            zc: () => Xx
                          });
                          const am = 42,
                            Xm = 33.333333333333336,
                            Om = {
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
                            nm = {
                              NotYet: 0,
                              Drawn: 1,
                              Backstop: 2,
                              HeldBackstop: 3
                            },
                            gm = {
                              NotDrawn: 0,
                              Drawn: 1,
                              Paced: 2
                            },
                            Ym = {
                              Refused: 0,
                              Drawn: 1,
                              Paced: 2,
                              NotDrawn: 3
                            },
                            cm = {
                              AheadMask: 15,
                              Defaulted: 128,
                              LagsShift: 8,
                              CountMask: 4095
                            },
                            Km = {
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
                            ym = {
                              PlayerBound: 32,
                              JoinPreload: 64,
                              ProgramsAlone: 4096
                            },
                            em = 22,
                            Fm = {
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
                            bm = {
                              Look: 0,
                              Remesh: 1,
                              CameraSet: 2,
                              Break: 3
                            },
                            Vm = {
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
                            Dm = {
                              Default: 0,
                              Cell: 1,
                              Area: 2,
                              Type: 3
                            },
                            um = {
                              Length: 1,
                              NotFinite: 2,
                              ZeroDirection: 3,
                              OutOfRange: 4,
                              UnknownKind: 5
                            },
                            Pm = {
                              SetCamDir: 1,
                              SetCameraZoom: 2,
                              PlayerZoom: 3,
                              ForcedDirection: 4,
                              ScriptedPose: 449
                            },
                            tm = {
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
                            Jm = {
                              LabLow: 0,
                              Default: 1,
                              High: 2,
                              LowPack: 3,
                              Phone: 4,
                              PhoneLowPack: 5
                            },
                            Am = {
                              LowPack: 0,
                              Phone: 0,
                              PhoneLowPack: 0
                            },
                            Zm = 16,
                            km = 524288,
                            om = 1048576,
                            Sm = 8,
                            Tm = 1,
                            rm = {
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
                            dm = {
                              Empty: 1,
                              OldGeneration: 2,
                              Waiting: 4,
                              KeptLast: 8
                            },
                            sm = 6,
                            Gm = 1,
                            fm = {
                              SetCamDir: 0,
                              Forced: 1,
                              ScriptedTake: 2,
                              ScriptedPose: 3,
                              ScriptedRelease: 4
                            },
                            hm = {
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
                            Um = {
                              Frame: 1,
                              Open: 2,
                              Close: 3
                            },
                            Nm = {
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
                            wm = {
                              EntityInfo: 1,
                              EntityTable: 2,
                              CoreErrors: 4,
                              Other: 8,
                              NetSession: 16,
                              ItemsUi: 32,
                              PlayerHud: 64,
                              GameCalls: 128
                            },
                            Im = 4,
                            Em = 4,
                            Bm = 65535,
                            pm = {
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
                            lm = {
                              Busy: 0,
                              Range: 1,
                              OtherBody: 2,
                              TooLarge: 3,
                              Corrupt: 4,
                              Ended: 5
                            },
                            Mm = 88,
                            im = 0,
                            Wm = 24,
                            jm = 48,
                            qm = 80,
                            zm = {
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
                            Lm = {
                              ToggleRecording: 0,
                              SaveClip: 1,
                              ViewerOpened: 2,
                              ViewerClosed: 3
                            },
                            Cm = {
                              Clip: 0,
                              Recording: 1,
                              Edited: 2
                            },
                            Rm = {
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
                            Hm = {
                              Cleared: 0,
                              Text: 1,
                              Int: 2,
                              Double: 3
                            },
                            mx = 65535,
                            xx = {
                              FlyingText: 1,
                              PlayerKilled: 2,
                              Killfeed: 3
                            },
                            Qx = {
                              None: 0,
                              Paused: 1,
                              Playing: 2,
                              Cropping: 3,
                              Loading: 4
                            },
                            ax = 2,
                            Xx = {
                              UiText: 0,
                              Environment: 6,
                              Hud: 12,
                              Count: 19
                            },
                            Ox = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
                            nx = {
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
                            gx = {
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
                            Yx = {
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
                            vx = 8,
                            cx = {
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
                            Kx = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
                        }, 8514: (mm, xm, Qm) => {
                          Qm.d(xm, {
                            C: () => Sm,
                            b: () => om,
                            e: () => Jm,
                            f: () => Gm,
                            g: () => sm,
                            j: () => um,
                            k: () => Zm,
                            l: () => tm,
                            m: () => Am,
                            q: () => Tm,
                            r: () => rm,
                            t: () => dm,
                            v: () => Pm,
                            x: () => nm,
                            z: () => gm
                          });
                          var am = Qm(8522);
                          const Xm = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let Om = Xm;

                          function nm(mm) {
                            Om = null !== mm && void 0 !== mm ? mm : Xm
                          }

                          function gm() {
                            return Om
                          }
                          const Ym = new Set,
                            cm = new Set;
                          let Km = -1;
                          const ym = new Set,
                            em = new Set;
                          let Fm = 0,
                            bm = 0;
                          const Vm = new Set,
                            Dm = new Set;

                          function um(mm) {
                            return Ym.add(mm), () => {
                              Ym.delete(mm)
                            }
                          }

                          function Pm(mm, xm) {
                            for (const am of Ym) try {
                              am(mm)
                            } catch (Qm) {
                              xm(Qm)
                            }
                          }

                          function tm(mm) {
                            return cm.add(mm), () => {
                              cm.delete(mm)
                            }
                          }

                          function Jm(mm, xm) {
                            const Qm = Km < 0 ? 0 : mm - Km;
                            Km = mm;
                            for (const Xm of cm) try {
                              Xm(Qm)
                            } catch (am) {
                              xm(am)
                            }
                          }

                          function Am(mm) {
                            return ym.add(mm), () => {
                              ym.delete(mm)
                            }
                          }

                          function Zm(mm) {
                            return em.add(mm), () => {
                              em.delete(mm)
                            }
                          }
                          let km = 0;

                          function om(mm) {
                            km += mm
                          }

                          function Sm() {
                            const mm = km;
                            return km = 0, mm
                          }

                          function Tm(mm) {
                            return Vm.add(mm), () => {
                              Vm.delete(mm)
                            }
                          }

                          function rm(mm) {
                            return Dm.add(mm), () => {
                              Dm.delete(mm)
                            }
                          }

                          function dm() {
                            Fm = 0, bm = 0, Km = -1
                          }

                          function sm(mm, xm) {
                            if ("paced" === mm) return bm += xm, null;
                            if ("drawn" !== mm && "skipped" !== mm) return null;
                            const Qm = xm + bm;
                            return bm = 0, Qm
                          }

                          function Gm(mm, xm, Qm, Xm) {
                            const Om = (0, am.i)(xm),
                              nm = mm > 0 ? performance.now() : 0;
                            for (let am = 0; am < mm; am++)
                              for (const mm of Vm) try {
                                mm()
                              } catch (gm) {
                                Xm(gm)
                              }
                            if (mm > 0 && om(performance.now() - nm), null !== Qm) {
                              for (const mm of ym) try {
                                mm(Qm)
                              } catch (gm) {
                                Xm(gm)
                              }
                              Fm += Qm
                            }
                            if ("drawn" === xm) {
                              const mm = Fm;
                              Fm = 0;
                              for (const xm of em) try {
                                xm(mm)
                              } catch (gm) {
                                Xm(gm)
                              }
                            }
                            for (const am of Dm) try {
                              am(mm, Om)
                            } catch (gm) {
                              Xm(gm)
                            }
                          }
                        }, 8541: (mm, xm, Qm) => {
                          Qm.d(xm, {
                            b: () => Ym,
                            d: () => Om,
                            f: () => gm
                          });
                          var am = Qm(5031),
                            Xm = Qm(8546);

                          function Om(mm) {
                            let {
                              action: xm,
                              flags: Qm
                            } = mm;
                            return "mid-fire" === xm && 0 !== (Qm & am.c.AltLeftClick)
                          }
                          const nm = new Set;

                          function gm(mm) {
                            return nm.add(mm), () => {
                              nm.delete(mm)
                            }
                          }

                          function Ym(mm) {
                            const xm = Xm.e[255 & mm];
                            if (void 0 === xm) return;
                            const Qm = mm >>> 8 & 255,
                              Om = {
                                action: xm,
                                down: 0 !== (Qm & am.c.Down),
                                flags: Qm,
                                press: mm >>> 16
                              };
                            for (const am of nm) am(Om)
                          }
                        }, 8546: (mm, xm, Qm) => {
                          Qm.d(xm, {
                            e: () => Xm,
                            h: () => Om,
                            j: () => nm,
                            l: () => am,
                            n: () => gm
                          });
                          const am = {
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
                            Xm = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            Om = {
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
                            nm = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            gm = [16]
                        }, 8336: (mm, xm, Qm) => {
                          Qm.d(xm, {
                            b: () => gm,
                            d: () => nm,
                            e: () => cm
                          });
                          var am = Qm(5031),
                            Xm = Qm(5038);
                          const Om = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function nm(mm) {
                            return mm instanceof HTMLElement && (!!(mm.isContentEditable || mm instanceof HTMLTextAreaElement || mm instanceof HTMLSelectElement) || mm instanceof HTMLInputElement && !Om.has(mm.type))
                          }

                          function gm(mm) {
                            let xm = null;
                            const Qm = Qm => {
                                const Xm = nm(Qm);
                                Xm !== xm && (xm = Xm, mm(am.i.UiCapture, am.t.Keyboard, 0, 0, Xm ? am.t.Keyboard : 0))
                              },
                              Xm = mm => {
                                Qm(mm.target)
                              },
                              Om = mm => {
                                Qm(mm.relatedTarget)
                              },
                              gm = () => {
                                Qm(document.activeElement)
                              },
                              Ym = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", Xm, Ym), document.addEventListener("focusout", Om, Ym), document.addEventListener("keydown", gm, Ym), Qm(document.activeElement), () => {
                              document.removeEventListener("focusin", Xm, Ym), document.removeEventListener("focusout", Om, Ym), document.removeEventListener("keydown", gm, Ym)
                            }
                          }
                          const Ym = new Map;

                          function cm(mm, xm) {
                            var Qm;
                            let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            Ym.set(am, (null !== (Qm = Ym.get(am)) && void 0 !== Qm ? Qm : 0) & ~mm | xm & mm);
                            let Om = 0;
                            for (const Xm of Ym.values()) Om |= Xm;
                            return (0, Xm.w)(mm, Om & mm)
                          }
                        }, 8612: (mm, xm, Qm) => {
                          function am(mm) {
                            return {
                              notAfter: mm
                            }
                          }
                          Qm.d(xm, {
                            b: () => Ym,
                            e: () => cm,
                            g: () => gm,
                            k: () => am,
                            n: () => Xm,
                            r: () => Om,
                            t: () => nm,
                            v: () => Km,
                            x: () => ym
                          });
                          const Xm = am("\\w$."),
                            Om = am("\\w.,");

                          function nm(mm) {
                            return xm => Ym(xm, mm)
                          }

                          function gm(mm) {
                            return xm => !mm.test(xm.input.slice(0, xm.index))
                          }

                          function Ym(mm, xm) {
                            return mm.index > 0 && new RegExp(`[${xm}]`).test(mm.input[mm.index - 1])
                          }

                          function cm(mm, xm, Qm) {
                            return function(mm) {
                              return void 0 !== mm && "function" !== typeof mm
                            }(Qm) ? function(mm, xm, Qm) {
                              const am = xm.flags.replace(/[gy]/g, ""),
                                Xm = new RegExp(`[^${Qm}](?:${xm.source})`, `${am}g`),
                                Om = [],
                                nm = Qm => {
                                  const am = Qm.index + Qm[0].length;
                                  return ("" === Qm[0] ? em(mm, xm, am) : am) - 1
                                },
                                gm = new RegExp(`(?:${xm.source})`, `${am}y`).exec(mm);
                              if (gm) {
                                if (Om.push(gm), !xm.global) return Om;
                                Xm.lastIndex = nm(gm)
                              }
                              for (let Ym = Xm.exec(mm); Ym; Ym = Xm.exec(mm)) {
                                const Qm = em(mm, xm, Ym.index) - Ym.index;
                                if (Ym[0] = Ym[0].slice(Qm), Ym.index += Qm, Om.push(Ym), !xm.global) break;
                                Xm.lastIndex = nm(Ym)
                              }
                              return Om
                            }(mm, xm, Qm.notAfter) : function(mm, xm, Qm) {
                              const am = new RegExp(xm.source, `${xm.flags.replace(/[gy]/g,"")}g`),
                                Xm = [];
                              for (let Om = am.exec(mm); Om; Om = am.exec(mm))
                                if (!Qm || Qm(Om)) {
                                  if (Xm.push(Om), !xm.global) break;
                                  "" === Om[0] && (am.lastIndex = em(mm, xm, am.lastIndex))
                                } else am.lastIndex = em(mm, xm, Om.index);
                              return Xm
                            }(mm, xm, Qm)
                          }

                          function Km(mm, xm, Qm, am) {
                            let Xm = "",
                              Om = 0;
                            for (const nm of cm(mm, xm, Qm)) Xm += mm.slice(Om, nm.index) + am(nm), Om = nm.index + nm[0].length;
                            return Xm + mm.slice(Om)
                          }

                          function ym(mm, xm, Qm) {
                            const am = [];
                            let Xm = 0;
                            for (const Om of cm(mm, xm, Qm)) am.push(mm.slice(Xm, Om.index)), Xm = Om.index + Om[0].length;
                            return [...am, mm.slice(Xm)]
                          }

                          function em(mm, xm, Qm) {
                            var am;
                            return Qm + (xm.unicode && (null !== (am = mm.codePointAt(Qm)) && void 0 !== am ? am : 0) > 65535 ? 2 : 1)
                          }
                        }, 8568: (mm, xm, Qm) => {
                          Qm.d(xm, {
                            c: () => am
                          });
                          const am = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 8479: mm => {
                          mm.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 8485: mm => {
                          mm.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 8481: mm => {
                          mm.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const mm in modules) Object.freeze(modules[mm]);